'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import gsap from 'gsap';

interface HeroProwler3DProps {
  className?: string;
}

export default function HeroProwler3D({ className = '' }: HeroProwler3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [loadingProgress, setLoadingProgress] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || 550;
    let height = container.clientHeight || 650;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Mathematical Fit Calculation for grand, prominent center hero display
    const fov = 45;
    const meshRadius = 1.1; // Full reach spanning outstretched limbs
    const maxDim = 1.89; // Native model dimension
    const targetScale = 3.35 / maxDim; // Grand prominent scale matching reference image
    const worldRadius = meshRadius * targetScale;

    const calcFitDistance = (w: number, h: number) => {
      const asp = Math.max(w / h, 0.2);
      const tanHalfFov = Math.tan((fov * Math.PI) / 360);
      const distV = worldRadius / tanHalfFov;
      const distH = worldRadius / (tanHalfFov * asp);
      // Safe multiplier ensures fingertips never clip while model stays bold and prominent
      return Math.max(distV, distH) * 1.06;
    };

    let initialDist = calcFitDistance(width, height);

    // Perspective Camera
    const camera = new THREE.PerspectiveCamera(fov, width / height, 0.1, 100);
    camera.position.set(0, 0.1, initialDist);

    // 3. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.outline = 'none';
    renderer.domElement.style.border = 'none';
    container.appendChild(renderer.domElement);

    // 4. Orbit Controls (Auto-rotate disabled as requested)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = false; // Strictly NO auto-rotation
    controls.minPolarAngle = Math.PI / 4;
    controls.maxPolarAngle = Math.PI / 1.7;
    controls.target.set(0, 0.1, 0);

    // Track user drag so manual 360 drag doesn't fight hover lerp
    let isDragging = false;
    controls.addEventListener('start', () => {
      isDragging = true;
    });
    controls.addEventListener('end', () => {
      isDragging = false;
    });

    // 5. Studio Neutral White Lighting (Preserves 100% authentic model textures)
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.0);
    scene.add(ambientLight);

    const mainKeyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    mainKeyLight.position.set(5, 8, 5);
    scene.add(mainKeyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 1.8);
    fillLight.position.set(-5, 3, -3);
    scene.add(fillLight);

    const frontLight = new THREE.DirectionalLight(0xffffff, 1.5);
    frontLight.position.set(0, 2, 6);
    scene.add(frontLight);

    const topSoftLight = new THREE.PointLight(0xffffff, 1.5, 15);
    topSoftLight.position.set(0, 6, 0);
    scene.add(topSoftLight);

    // Soft realistic radial contact shadow on floor beneath robot
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const shadowCtx = shadowCanvas.getContext('2d');
    if (shadowCtx) {
      const grad = shadowCtx.createRadialGradient(128, 128, 0, 128, 128, 128);
      grad.addColorStop(0, 'rgba(15, 23, 42, 0.18)');
      grad.addColorStop(0.35, 'rgba(15, 23, 42, 0.09)');
      grad.addColorStop(0.7, 'rgba(15, 23, 42, 0.02)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      shadowCtx.fillStyle = grad;
      shadowCtx.fillRect(0, 0, 256, 256);
    }
    const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
    const shadowGeo = new THREE.PlaneGeometry(3.6, 3.6);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -1.02, 0);
    scene.add(shadowPlane);

    // 6. Model Pivot & GLTF Loader
    const pivot = new THREE.Group();
    scene.add(pivot);

    const loader = new GLTFLoader();
    let animationFrameId: number;
    let modelLoaded = false;

    // Rotation Targets:
    // Image 1 (Resting Pose): rotation.y = 0
    // Image 2 (Hover/Focus Pose): rotation.y = 0.72 (~41° facing directly forward at viewer)
    let targetRotY = 0;
    let targetRotX = 0;

    const yOffset = 0.18; // Elevated starting position without clipping top

    // Diffuse texture loader for reliable color reproduction
    const textureLoader = new THREE.TextureLoader();
    const diffuseMap = textureLoader.load('/models/prowler_diffuse.jpg');
    diffuseMap.colorSpace = THREE.SRGBColorSpace;
    diffuseMap.flipY = false;

    const loadModel = async () => {
      try {
        if (MeshoptDecoder && MeshoptDecoder.ready) {
          await MeshoptDecoder.ready;
          loader.setMeshoptDecoder(MeshoptDecoder);
        }

        loader.load(
          '/models/prowler_hero.glb?v=3',
          (gltf) => {
            const root = gltf.scene;

            // Compute bounds and center mesh inside pivot group
            const box = new THREE.Box3().setFromObject(root);
            const center = box.getCenter(new THREE.Vector3());

            root.position.set(-center.x, -center.y, -center.z);
            pivot.add(root);

            // Apply texture color map and metallic finish
            root.traverse((child) => {
              if ((child as THREE.Mesh).isMesh) {
                const mesh = child as THREE.Mesh;
                if (mesh.material) {
                  const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
                  materials.forEach((m) => {
                    const mat = m as THREE.MeshStandardMaterial;
                    mat.map = diffuseMap;
                    mat.roughness = 0.45;
                    mat.metalness = 0.6;
                    mat.needsUpdate = true;
                  });
                }
              }
            });

            // Initial deep-space zoom state
            pivot.scale.set(0.001, 0.001, 0.001);
            pivot.position.set(0, yOffset, -14);
            pivot.rotation.set(0, 0, 0); // Aligned to Image 1 pose

            setIsLoaded(true);

            // Cinematic Zoom-In Entrance: Lands directly in Image 1 pose
            const enterTl = gsap.timeline({
              delay: 0.15,
              onComplete: () => {
                modelLoaded = true;
                controls.autoRotate = false;
              }
            });

            enterTl.to(pivot.scale, {
              x: targetScale,
              y: targetScale,
              z: targetScale,
              duration: 1.35,
              ease: 'power3.out',
            }, 0);

            enterTl.to(pivot.position, {
              x: 0,
              y: yOffset,
              z: 0,
              duration: 1.35,
              ease: 'power3.out',
            }, 0);

            enterTl.to(pivot.rotation, {
              x: 0,
              y: 0,
              z: 0,
              duration: 1.35,
              ease: 'power3.out',
            }, 0);
          },
          (xhr) => {
            if (xhr.total > 0) {
              const percent = Math.round((xhr.loaded / xhr.total) * 100);
              setLoadingProgress(percent);
            }
          },
          (error: any) => {
            console.error('Error loading Cybernetic Prowler 3D model:', error);
            setLoadError(error?.message || 'Failed to load 3D model');
          }
        );
      } catch (err: any) {
        console.error('Decoder init error:', err);
        setLoadError(err?.message || 'Failed to initialize decoder');
      }
    };

    loadModel();

    // 7. Interactive Hover / Mouse Move Handlers
    // Turns model smoothly from Image 1 pose (y: 0) to Image 2 frontal pose (y: 0.72)
    const handleMouseMove = (e: MouseEvent) => {
      if (!container || !modelLoaded) return;
      const rect = container.getBoundingClientRect();
      const normX = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
      const normY = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);

      // In Image 2, the robot faces directly forward (~0.72 rad / ~41°)
      targetRotY = 0.72 + (normX - 0.5) * 0.35;
      targetRotX = (normY - 0.5) * 0.12;
    };

    const handleMouseEnter = () => {
      if (!modelLoaded) return;
      targetRotY = 0.72; // Turn to Image 2 pose
    };

    const handleMouseLeave = () => {
      if (!modelLoaded) return;
      targetRotY = 0; // Return smoothly to Image 1 starting pose
      targetRotX = 0;
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);

    // 8. Render Loop with Smooth Lerping
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (modelLoaded && !isDragging) {
        pivot.rotation.y += (targetRotY - pivot.rotation.y) * 0.055;
        pivot.rotation.x += (targetRotX - pivot.rotation.x) * 0.055;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // 9. Responsive Resizing with dynamic fit distance
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.position.z = calcFitDistance(width, height);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // 10. Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
      controls.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className={`relative w-full h-full flex items-center justify-center select-none overflow-visible border-0 outline-none ${className}`}>
      {/* 100% Seamless 3D Canvas Mount - Zero Borders, Zero Clipping */}
      <div
        ref={mountRef}
        className="relative z-10 w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing border-0 outline-none overflow-visible"
      />

      {/* Loading State */}
      {!isLoaded && !loadError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-transparent z-30">
          <div className="w-12 h-12 relative flex items-center justify-center mb-2">
            <div className="absolute inset-0 rounded-full border-2 border-brandGreen/20" />
            <div className="absolute inset-0 rounded-full border-2 border-brandGreen border-t-transparent animate-spin" />
            <span className="text-[11px] font-mono font-bold text-brandDark">{loadingProgress}%</span>
          </div>
          <p className="text-[11px] font-mono text-brandGreenDark font-bold uppercase tracking-widest animate-pulse">
            LOADING 3D PROWLER...
          </p>
        </div>
      )}

      {/* Error Fallback */}
      {loadError && (
        <div className="absolute inset-0 flex items-center justify-center z-30 px-4 text-center">
          <p className="text-xs text-red-500 font-mono">{loadError}</p>
        </div>
      )}
    </div>
  );
}
