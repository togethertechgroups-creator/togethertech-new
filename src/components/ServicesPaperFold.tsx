'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import './ServicesPaperFold.css';

interface ServiceGroup {
  label: string;
  slug: string;
  summary: string;
  iconSvg: string;
  items: string[];
}

const FOLD_IMG = '/images/services/paper-fold-landscape.webp';

const SERVICE_GROUPS: ServiceGroup[] = [
  {
    label: 'Website|Development',
    slug: 'website-development',
    summary: 'Custom high-speed Next.js websites, eCommerce stores, and tailored web applications.',
    iconSvg:
      '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 8h20M5 6h.1M8 6h.1M9 11l-3 3 3 3m6-6 3 3-3 3m-2-6-2 6"/>',
    items: ['Business Website', 'E-commerce Store', 'Landing Page', 'Custom Web App'],
  },
  {
    label: 'Software &|Mobile Apps',
    slug: 'software-development',
    summary: 'Bespoke ERP, CRM, billing portals, and 60 FPS cross-platform Flutter mobile apps.',
    iconSvg:
      '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01M9 7l-2 2 2 2m6-4 2 2-2 2"/>',
    items: ['Custom ERP & CRM', 'Billing Software', 'Flutter Mobile App', 'Admin Dashboard'],
  },
  {
    label: 'SEO &|Marketing',
    slug: 'seo-services',
    summary: 'Technical audits, on-page optimization, and local SEO engineered for organic rank.',
    iconSvg: '<circle cx="10" cy="10" r="8"/><path d="m16 16 6 6M5 12l4-4 3 3 4-5"/>',
    items: ['Keyword Research', 'On-page SEO', 'Technical SEO', 'Local SEO'],
  },
  {
    label: 'Paid Ads &|Social Media',
    slug: 'digital-marketing',
    summary: 'High-ROAS Meta & Google ad funnels, creative reels, and full social management.',
    iconSvg:
      '<path d="M4 9h5l10-5v15L9 14H4a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2ZM9 9v5m-4 0 2 6h3l-2-6m14-5v5"/>',
    items: ['Meta Ads', 'Google Search Ads', 'Reels & Creatives', 'Social Management'],
  },
];

const WEBSITE_SUB_PATHS = [
  'M3 21h18M5 21V3h10v18m0-13h5v13M8 7h1m3 0h.1M8 11h1m3 0h.1M9 21v-5h3v5',
  'M3 7h18l-1 14H4L3 7Zm5 2V6a4 4 0 0 1 8 0v3',
  'M3 3h18v18H3zM3 8h18M6 5.5h.1M7 12h10M7 16h6',
  'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM17.5 14v7M14 17.5h7',
];

const GRIP_EDGE: [number, number][] = [
  [0, 0],
  [62, 0],
  [62, 6],
  [71, 39],
  [71, 73],
  [86, 75],
  [95, 100],
  [0, 100],
];

const WING_EDGE: [number, number][] = [
  [61, 0],
  [100, 0],
  [100, 100],
  [81, 100],
  [75, 74],
  [62.6, 72.5],
  [68.5, 39],
  [62.2, 6],
];

function buildPolygon(points: [number, number][], mirror = false) {
  return `polygon(${points.map(([x, y]) => `${mirror ? 100 - x : x}% ${y}%`).join(',')})`;
}

const LEFT_GRIP_CLIP = buildPolygon(GRIP_EDGE, false);
const RIGHT_GRIP_CLIP = buildPolygon(GRIP_EDGE, true);
const LEFT_WING_CLIP = buildPolygon(WING_EDGE, false);
const RIGHT_WING_CLIP = buildPolygon(WING_EDGE, true);

const TOP_FLAP_CLIP = 'polygon(31.1% 6%,68.6% 6%,65.6% 39%,50% 40%,34.3% 39%)';
const BOTTOM_FLAP_CLIP = 'polygon(34.3% 39%,50% 40%,65.6% 39%,68.4% 72.5%,31.4% 72.5%)';

function renderSvgMarkup(body: string) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
}

export default function ServicesPaperFold() {
  const [group, setGroup] = useState<number>(-1);
  const [selectedSub, setSelectedSub] = useState<number | null>(null);

  const figRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gripRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wingRefs = useRef<(HTMLDivElement | null)[]>([]);
  const flapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const backRef = useRef<HTMLButtonElement>(null);
  const movingRef = useRef<boolean>(false);
  const rafRef = useRef<number | null>(null);

  const drawInterior = useCallback((gap: number, depth: number, vertical: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(12, 0, 0, 12, 0, 0);
    ctx.clearRect(0, 0, 100, 100);
    if (gap < 0.01) return;

    ctx.save();
    if (!vertical) {
      ctx.translate(50, 47);
      ctx.scale(1, 0.94);
      ctx.translate(-50, -47);
    } else {
      ctx.translate(50, 47);
      ctx.rotate(Math.PI / 2);
      ctx.scale(1, 1.06);
      ctx.translate(-50, -47);
    }

    const x = 50 - gap - 0.13;
    const y = 50 + gap + 0.13;
    const a: [number, number] = [x, 20.8];
    const b: [number, number] = [y, 20.8];
    const c: [number, number] = [y, 73.5];
    const d: [number, number] = [x, 73.5];
    const l: [number, number] = [x, 47];
    const r: [number, number] = [y, 47];
    const m: [number, number] = [50, 47];
    const t: [number, number] = [50, 21 + 6 * depth];
    const u: [number, number] = [50, 73.2 - 6 * depth];

    const face = (
      points: [number, number][],
      from: [number, number],
      to: [number, number],
      light: string,
      dark: string
    ) => {
      const g = ctx.createLinearGradient(from[0], from[1], to[0], to[1]);
      g.addColorStop(0, light);
      g.addColorStop(1, dark);
      ctx.beginPath();
      for (const p of points) ctx.lineTo(p[0], p[1]);
      ctx.closePath();
      ctx.fillStyle = g;
      ctx.strokeStyle = g;
      ctx.lineWidth = 0.09;
      ctx.fill();
      ctx.stroke();
    };

    face([a, t, b, c, u, d], a, b, '#b2d419', '#aace15');
    face([a, t, m], a, m, '#d7f558', '#abcf14');
    face([b, t, m], b, m, '#b6d82c', '#98bf0b');
    face([a, l, m], a, l, '#c1e129', '#a1c508');
    face([b, r, m], b, r, '#b5d91a', '#95bd0d');
    face([l, d, m], l, d, '#a6cb11', '#c3df32');
    face([r, c, m], r, c, '#9cc209', '#c0de23');
    face([d, u, m], d, m, '#bee028', '#a2c70b');
    face([c, u, m], c, m, '#bbdc1d', '#98bd08');

    ctx.restore();
  }, []);

  const turn = useCallback(
    (onMidpoint: () => void, small = false) => {
      const fig = figRef.current;
      if (!fig || movingRef.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        onMidpoint();
        return;
      }

      movingRef.current = true;
      fig.classList.add('tt-pf-moving');
      const start = performance.now();
      const duration = small ? 720 : 1320;
      let swapped = false;

      const frame = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / duration));
        const vertical = t >= 0.5;
        fig.classList.toggle('tt-pf-vertical', vertical);

        const bend = Math.sin(2 * Math.PI * t) ** 2;
        const angle = bend * (small ? 32 : vertical ? 49 : 58);
        const cos = Math.cos((angle * Math.PI) / 180);
        const squeeze = 8 * (1 - cos);
        const gap = 30 * (1 - cos) - squeeze;

        drawInterior(vertical ? 34 * (1 - cos) : gap, bend, vertical);

        flapRefs.current.forEach((flap, i) => {
          if (!flap) return;
          flap.style.transform = `rotateX(${(i ? -1 : 1) * angle}deg)`;
        });

        if (!swapped && t >= 0.5) {
          swapped = true;
          onMidpoint();
        }

        wingRefs.current.forEach((w, i) => {
          const grip = gripRefs.current[i];
          const side = i ? 1 : -1;
          if (vertical) {
            if (w) w.style.transform = 'none';
            if (grip) grip.style.transform = `rotate(${-side * bend * 1.4}deg)`;
            return;
          }
          if (grip) grip.style.transform = `rotate(${-side * squeeze * 1.03}deg)`;
          if (w) {
            w.style.transform = `translateX(${-side * squeeze * 1.1256}%) rotateY(${side * angle}deg)`;
          }
        });

        btnRefs.current.forEach((b, i) => {
          if (!b) return;
          const side = i % 2 ? 1 : -1;
          b.style.transform = vertical
            ? `translateY(${(((i < 2 ? -1 : 1) * 19.5 * (1 - cos)) / 29) * 100}%) rotateX(${
                (i < 2 ? -1 : 1) * angle
              }deg)`
            : `translateX(${((side * (15 * (1 - cos) - squeeze)) / 30) * 100}%) rotateY(${
                side * angle
              }deg)`;
          b.style.opacity = String(
            small ? 1 - bend * 0.22 : Math.max(0, Math.min(1, (Math.abs(t - 0.5) - 0.13) * 4.5))
          );
        });

        if (backRef.current) {
          backRef.current.style.opacity = String(
            small ? 1 - bend : Math.max(0, (Math.abs(t - 0.5) - 0.3) * 5)
          );
        }

        if (t < 1) {
          rafRef.current = requestAnimationFrame(frame);
          return;
        }

        [
          ...gripRefs.current,
          ...wingRefs.current,
          ...flapRefs.current,
          ...btnRefs.current,
          backRef.current,
        ].forEach((node) => {
          if (!node) return;
          node.style.removeProperty('transform');
          node.style.removeProperty('opacity');
        });

        drawInterior(0, 0, false);
        movingRef.current = false;
        fig.classList.remove('tt-pf-moving', 'tt-pf-vertical');
        rafRef.current = null;
      };

      rafRef.current = requestAnimationFrame(frame);
    },
    [drawInterior]
  );

  const handleBack = useCallback(() => {
    if (group < 0) return;
    const oldGroup = group;
    turn(() => {
      setGroup(-1);
      setSelectedSub(null);
      setTimeout(() => btnRefs.current[oldGroup]?.focus({ preventScroll: true }), 0);
    });
  }, [group, turn]);

  // Cancel any in-flight fold animation ONLY on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && group >= 0) {
        handleBack();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [group, handleBack]);

  const handleQuadrantClick = (idx: number) => {
    if (group < 0) {
      turn(() => {
        setGroup(idx);
        setSelectedSub(null);
        setTimeout(() => btnRefs.current[0]?.focus({ preventScroll: true }), 0);
      });
      return;
    }

    turn(() => {
      setSelectedSub(idx);
    }, true);
  };

  const activeGroup = group >= 0 ? SERVICE_GROUPS[group] : null;
  const activeSubLabel =
    activeGroup && selectedSub !== null ? activeGroup.items[selectedSub] : null;

  return (
    <section
      id="interactive-paper-fold"
      className="relative py-8 sm:py-10 lg:py-12 bg-[#f2fcfc] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto relative">
        {/* Mobile & Tablet Header (<lg) */}
        <div className="lg:hidden px-5 sm:px-7 pt-2 pb-4 text-left space-y-2">
          <div className="w-8 h-[3px] bg-[#5F8A00] rounded-full" />
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-neogen tracking-tight leading-tight">
            Pick a Fold.{' '}
            <span className="text-[#5F8A00]">Explore Solutions.</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-outfit leading-relaxed">
            {activeGroup
              ? activeGroup.summary
              : 'Tap any of the 4 folds below to unfold our specialized capabilities.'}
          </p>
        </div>

        {/* Seamless Full-Bleed Origami Stage + Left/Right Floating Content Cards */}
        <div className="tt-pf-stage relative">
          {/* LEFT FLOATING WHITE EDITORIAL CARD (Desktop lg+) */}
          <div className="hidden lg:flex flex-col items-start text-left absolute left-6 xl:left-10 top-6 xl:top-10 w-[25%] max-w-[320px] z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-white shadow-[0_14px_34px_rgba(17,29,9,0.07)] p-5 xl:p-6 space-y-3.5">
            <div className="w-9 h-[3px] bg-[#5F8A00] rounded-full" />

            <h2 className="font-neogen font-black text-xl xl:text-[26px] leading-[1.1] tracking-tight text-slate-900">
              <span className="block">Pick a Fold.</span>
              <span className="block text-[#5F8A00]">Explore Solutions.</span>
            </h2>

            <p className="text-xs xl:text-[13px] text-slate-600 font-outfit leading-relaxed">
              {activeGroup
                ? activeGroup.summary
                : 'Click any fold on the origami to discover our websites, custom software, mobile apps, and growth marketing.'}
            </p>

            {activeGroup ? (
              <div className="pt-3 w-full border-t border-slate-200/80 space-y-3">
                <div>
                  <span className="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#5F8A00] font-outfit">
                    {activeSubLabel ? 'Selected Solution' : 'Active Category'}
                  </span>
                  <span className="block text-sm xl:text-[15px] font-extrabold text-slate-900 font-outfit mt-0.5">
                    {activeSubLabel || activeGroup.label.replace('|', ' ')}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      activeSubLabel || activeGroup.label.replace('|', ' ')
                    )}`}
                    className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111d09] hover:bg-[#5F8A00] text-white text-xs font-bold font-outfit shadow-sm transition-all duration-300"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  <Link
                    href={`/services/${activeGroup.slug}`}
                    className="inline-flex items-center px-3.5 py-2 rounded-full bg-[#ebffad] hover:bg-[#daf682] text-[#111d09] border border-[#709908]/35 text-xs font-bold font-outfit transition-colors"
                  >
                    <span>Details</span>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="pt-2.5 border-t border-slate-200/80 w-full">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500 font-outfit">
                  Tap any green fold →
                </span>
              </div>
            )}
          </div>

          {/* RIGHT FLOATING WHITE QUICK-INDEX / HIGHLIGHTS CARD (Desktop lg+) */}
          <div className="hidden lg:flex flex-col items-start text-left absolute right-6 xl:right-10 top-6 xl:top-10 w-[23%] max-w-[290px] z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-white shadow-[0_14px_34px_rgba(17,29,9,0.07)] p-5 space-y-3">
            {activeGroup ? (
              <>
                <div className="flex items-center justify-between w-full">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#5F8A00] font-outfit">
                    Included Standards
                  </span>
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-slate-900 font-outfit cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Back</span>
                  </button>
                </div>

                <ul className="space-y-2 w-full">
                  {[
                    '100% Custom Engineered Code',
                    'Fast 5–15 Days Sprint Delivery',
                    'SEO & Mobile-First Architecture',
                    'Dedicated Post-Launch Support',
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-xs font-semibold text-slate-700 font-outfit"
                    >
                      <span className="w-4 h-4 rounded-full bg-[#ebffad] text-[#3a5c00] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#5F8A00] font-outfit">
                  4 Core Capabilities
                </span>
                <div className="space-y-1.5 w-full">
                  {SERVICE_GROUPS.map((g, gIdx) => (
                    <button
                      key={g.slug}
                      type="button"
                      onClick={() => handleQuadrantClick(gIdx)}
                      className="group w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#ebffad]/65 text-left transition-colors cursor-pointer"
                    >
                      <span className="text-xs font-bold text-slate-800 font-outfit">
                        0{gIdx + 1}. {g.label.replace('|', ' ')}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#3a5c00] group-hover:translate-x-0.5 transition-all" />
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Interactive 3D Origami Figure */}
          <figure ref={figRef} className="tt-pf-figure" aria-label="Choose a service">
            <canvas
              ref={canvasRef}
              width={1200}
              height={1200}
              aria-hidden="true"
              className="tt-pf-canvas"
            />

            {/* Left Grip */}
            <div
              ref={(el) => {
                gripRefs.current[0] = el;
              }}
              className="tt-pf-wing tt-pf-grip"
              style={{ transformOrigin: '26% 100%', clipPath: LEFT_GRIP_CLIP }}
            >
              <img src={FOLD_IMG} alt="" draggable={false} />
            </div>

            {/* Left Wing */}
            <div
              ref={(el) => {
                wingRefs.current[0] = el;
              }}
              className="tt-pf-wing"
              style={{ clipPath: LEFT_WING_CLIP }}
            >
              <img src={FOLD_IMG} alt="" draggable={false} />
            </div>

            {/* Right Grip */}
            <div
              ref={(el) => {
                gripRefs.current[1] = el;
              }}
              className="tt-pf-wing tt-pf-right tt-pf-grip"
              style={{ transformOrigin: '74% 100%', clipPath: RIGHT_GRIP_CLIP }}
            >
              <img src={FOLD_IMG} alt="" draggable={false} />
            </div>

            {/* Right Wing */}
            <div
              ref={(el) => {
                wingRefs.current[1] = el;
              }}
              className="tt-pf-wing tt-pf-right"
              style={{ clipPath: RIGHT_WING_CLIP }}
            >
              <img src={FOLD_IMG} alt="" draggable={false} />
            </div>

            {/* Top Vertical Flap */}
            <div
              ref={(el) => {
                flapRefs.current[0] = el;
              }}
              className="tt-pf-flap"
              style={{ transformOrigin: '50% 6%', clipPath: TOP_FLAP_CLIP }}
            >
              <img src={FOLD_IMG} alt="" draggable={false} />
            </div>

            {/* Bottom Vertical Flap */}
            <div
              ref={(el) => {
                flapRefs.current[1] = el;
              }}
              className="tt-pf-flap"
              style={{ transformOrigin: '50% 74%', clipPath: BOTTOM_FLAP_CLIP }}
            >
              <img src={FOLD_IMG} alt="" draggable={false} />
            </div>

            {/* 4 Interactive Origami Quadrant Buttons */}
            {SERVICE_GROUPS.map((grp, i) => {
              const name = group < 0 ? grp.label.replace('|', ' ') : SERVICE_GROUPS[group].items[i];
              const iconMarkup =
                group === 0
                  ? `<path d="${WEBSITE_SUB_PATHS[i]}"/>`
                  : SERVICE_GROUPS[group < 0 ? i : group].iconSvg;
              const lines =
                group < 0
                  ? grp.label.split('|')
                  : (() => {
                      const lastSpace = name.lastIndexOf(' ');
                      return lastSpace > 0 ? [name.slice(0, lastSpace), name.slice(lastSpace + 1)] : [name];
                    })();

              return (
                <button
                  key={i}
                  ref={(el) => {
                    btnRefs.current[i] = el;
                  }}
                  type="button"
                  className="tt-pf-btn"
                  aria-label={name}
                  aria-pressed={group >= 0 ? selectedSub === i : undefined}
                  style={{ fontSize: name.length > 16 ? '1.576cqw' : undefined }}
                  onClick={() => handleQuadrantClick(i)}
                >
                  <span
                    className="contents"
                    dangerouslySetInnerHTML={{ __html: renderSvgMarkup(iconMarkup) }}
                  />
                  <span>
                    {lines[0]}
                    {lines[1] ? (
                      <>
                        <br />
                        {lines[1]}
                      </>
                    ) : null}
                  </span>
                </button>
              );
            })}

            {/* Center Back Button to Fold Back */}
            <button
              ref={backRef}
              type="button"
              className="tt-pf-back"
              hidden={group < 0}
              aria-label="Back to services"
              onClick={handleBack}
              dangerouslySetInnerHTML={{
                __html: renderSvgMarkup('<path d="M20 12H4m7-7-7 7 7 7"/>'),
              }}
            />
          </figure>
        </div>

        {/* Mobile & Tablet Bottom Action Strip (<lg) */}
        {activeGroup && (
          <div className="lg:hidden px-5 pb-4 pt-3 mt-2 border-t border-teal-200/60 bg-white/80 flex flex-wrap items-center justify-between gap-3">
            <div className="text-left">
              <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#5F8A00] font-outfit">
                {activeSubLabel ? 'Selected Solution' : 'Active Category'}
              </span>
              <span className="block text-sm font-extrabold text-slate-900 font-outfit">
                {activeSubLabel || activeGroup.label.replace('|', ' ')}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href={`/contact?service=${encodeURIComponent(
                  activeSubLabel || activeGroup.label.replace('|', ' ')
                )}`}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#111d09] hover:bg-[#5F8A00] text-white text-xs font-bold font-outfit shadow-sm transition-colors"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href={`/services/${activeGroup.slug}`}
                className="inline-flex items-center px-4 py-2.5 rounded-full bg-[#ebffad] text-[#111d09] border border-[#709908]/35 text-xs font-bold font-outfit"
              >
                <span>Details</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
