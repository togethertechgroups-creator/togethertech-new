'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface CyberProwlerModelProps {
  className?: string;
}

export default function CyberProwlerModel({ className = '' }: CyberProwlerModelProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [loadingProgress, setLoadingProgress] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 260;
    const height = container.clientHeight || 500;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 4.2);

    // 3. Renderer with antialiasing and alpha
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // 4. Orbit Controls (Rotation enabled, page scroll preserved)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false; // keep false so user can still scroll page
    controls.enablePan = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 2.4;
    controls.minPolarAngle = Math.PI / 3.5;
    controls.maxPolarAngle = Math.PI / 1.7;

    // 5. Dynamic Cyberpunk Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    // Emerald & Cyber Green Key light (matches Together Tech brand)
    const brandGreenLight = new THREE.DirectionalLight(0x70b33f, 3.5);
    brandGreenLight.position.set(4, 5, 4);
    scene.add(brandGreenLight);

    // Electric Cyan & Blue Rim light
    const cyanRimLight = new THREE.DirectionalLight(0x00d2ff, 4.0);
    cyanRimLight.position.set(-4, -2, -3);
    scene.add(cyanRimLight);

    // Top subtle overhead light
    const overheadLight = new THREE.PointLight(0xffffff, 2.5, 10);
    overheadLight.position.set(0, 4, 1);
    scene.add(overheadLight);

    // Bottom glow light
    const bottomGlow = new THREE.PointLight(0x70b33f, 2, 8);
    bottomGlow.position.set(0, -3, 0);
    scene.add(bottomGlow);

    // 6. Load Compressed GLB Model
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);

    let animationFrameId: number;
    let modelRoot: THREE.Group | null = null;

    // Load the optimized model
    loader.load(
      '/models/cybernetic_prowler_v2_opt.glb',
      (gltf) => {
        modelRoot = gltf.scene;

        // Auto-center and normalize scale to fit cleanly inside phone view
        const box = new THREE.Box3().setFromObject(modelRoot);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        modelRoot.position.x = -center.x;
        modelRoot.position.y = -center.y - 0.15; // slightly lower center for balanced perspective
        modelRoot.position.z = -center.z;

        const maxDim = Math.max(size.x, size.y, size.z);
        const targetScale = 2.4 / maxDim; // scaled down to fit comfortably in the phone screen
        modelRoot.scale.set(targetScale, targetScale, targetScale);

        // Enhance metallic materials
        modelRoot.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            if (mesh.material) {
              const mat = mesh.material as THREE.MeshStandardMaterial;
              mat.roughness = Math.max(0.2, (mat.roughness || 0.4) * 0.85);
              mat.metalness = Math.min(1.0, (mat.metalness || 0.6) * 1.15);
              mat.needsUpdate = true;
            }
          }
        });

        scene.add(modelRoot);
        setIsLoaded(true);
      },
      (xhr) => {
        if (xhr.total > 0) {
          const percent = Math.round((xhr.loaded / xhr.total) * 100);
          setLoadingProgress(percent);
        }
      },
      (error) => {
        console.error('Error loading Cybernetic Prowler 3D model:', error);
        setLoadError('Failed to load 3D model');
      }
    );

    // 7. Animation Loop
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // 8. Handle Resize
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // 9. Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      controls.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className={`relative w-full h-full flex flex-col items-center justify-center ${className}`}>
      {/* 3D Canvas Mount Point */}
      <div
        ref={mountRef}
        className="w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
      />

      {/* Cyberpunk Top HUD Badge */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center pointer-events-none z-20">
        <div className="flex flex-col">
          <div className="flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-brandGreen shadow-[0_0_8px_#70B33F] animate-pulse" />
            <span className="text-[10px] font-mono tracking-widest text-brandGreen uppercase font-bold">
              ONLINE
            </span>
          </div>
          <span className="text-xs font-bold font-neogen tracking-tight text-white drop-shadow-md">
            CYBER PROWLER 3D
          </span>
        </div>
        <div className="px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-[9px] font-mono text-neutral-300">
          v2.4
        </div>
      </div>

      {/* Loading Overlay */}
      {!isLoaded && !loadError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#050914]/90 backdrop-blur-sm z-30 px-6">
          <div className="w-12 h-12 relative flex items-center justify-center mb-3">
            <div className="absolute inset-0 rounded-full border-2 border-brandGreen/20" />
            <div className="absolute inset-0 rounded-full border-2 border-brandGreen border-t-transparent animate-spin" />
            <span className="text-[11px] font-mono font-bold text-white">{loadingProgress}%</span>
          </div>
          <p className="text-[11px] font-mono text-brandGreen uppercase tracking-widest text-center animate-pulse">
            LOADING 3D CORE...
          </p>
        </div>
      )}

      {/* Error Fallback */}
      {loadError && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-30 px-4 text-center">
          <p className="text-xs text-red-400 font-mono">{loadError}</p>
        </div>
      )}

      {/* Cyberpunk Bottom HUD Instruction */}
      <div className="absolute bottom-4 left-0 right-0 flex flex-col items-center pointer-events-none z-20 space-y-1">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-black/60 border border-brandGreen/30 shadow-[0_0_12px_rgba(112,179,63,0.2)] backdrop-blur-md">
          <svg className="w-3.5 h-3.5 text-brandGreen animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span className="text-[9px] font-mono tracking-wider text-neutral-300 font-semibold uppercase">
            Drag to Rotate 360°
          </span>
        </div>
      </div>
    </div>
  );
}
