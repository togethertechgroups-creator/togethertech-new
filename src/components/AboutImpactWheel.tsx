'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface ImpactPetal {
  id: string;
  angleDeg: number;
  lines: { text: string; bold?: boolean }[];
  title: string;
  description: string;
}

const IMPACT_PETALS: ImpactPetal[] = [
  {
    id: 'fullstack',
    angleDeg: -62,
    lines: [
      { text: 'FULL-STACK', bold: true },
      { text: 'ENGINEERING', bold: true },
      { text: 'NEXT.JS, REACT' },
      { text: '& FLUTTER' },
    ],
    title: 'Full-Stack Fluency',
    description:
      'Specialized in Next.js, React, Node.js, and Flutter for fast websites, custom software, and cross-platform mobile apps.',
  },
  {
    id: 'pricing',
    angleDeg: -31,
    lines: [
      { text: 'TRANSPARENT', bold: true },
      { text: 'FIXED PRICING', bold: true },
      { text: 'ZERO HIDDEN' },
      { text: 'SURPRISES' },
    ],
    title: 'Transparent Pricing',
    description:
      'No hidden setup surprises. Clear milestone-based scopes with upfront breakdowns tailored to your business stage.',
  },
  {
    id: 'delivery',
    angleDeg: 0,
    lines: [
      { text: 'SPRINT-BASED', bold: true },
      { text: 'FAST DELIVERY', bold: true },
      { text: 'WEEKLY DEMOS' },
      { text: 'ON SCHEDULE' },
    ],
    title: 'Sprint-Based Delivery',
    description:
      'Strict timelines with weekly progress demos and live staging previews so you stay in full control from day one.',
  },
  {
    id: 'security',
    angleDeg: 31,
    lines: [
      { text: 'ENTERPRISE', bold: true },
      { text: 'SECURITY', bold: true },
      { text: 'HARDENED CLOUD' },
      { text: '& ROLE AUTH' },
    ],
    title: 'Enterprise Security',
    description:
      'Hardened database schemas, role-based authentication, SSL encryption, and reliable high-availability cloud setups.',
  },
  {
    id: 'growth',
    angleDeg: 62,
    lines: [
      { text: 'SCALABLE', bold: true },
      { text: 'REAL GROWTH', bold: true },
      { text: 'SEO, SPEED &' },
      { text: 'LONG SUPPORT' },
    ],
    title: 'Real Business Impact',
    description:
      'Built for speed, Google visibility, lead conversion, and dependable long-term engineering support after launch.',
  },
];

// Wider geometry shifted right so headline sits completely clear on the left and logo fills the center white hub
const VB_W = 1160;
const VB_H = 740;
const CX = 640;
const CY = 370;
const R_HUB = 116;
const R_ARC = 154;
const R_IN = 178;
const R_OUT = 362;
// Placed slightly past geometric midpoint toward the wider outer arc so centered text sits squarely inside every petal
const R_TEXT = (R_IN + R_OUT) / 2 + 10;
const HALF_SPAN = 13.4;

const toRad = (deg: number) => (deg * Math.PI) / 180;

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = toRad(angleDeg);
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

/** Smoothly rounded annular-sector fan petal SVG path */
function buildRoundedPetalPath(
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  centerAngle: number,
  halfSpan: number,
  cornerR = 18
) {
  const a1 = centerAngle - halfSpan;
  const a2 = centerAngle + halfSpan;

  const dAngIn = (cornerR / rIn) * (180 / Math.PI);
  const dAngOut = (cornerR / rOut) * (180 / Math.PI);

  const pInStart = polar(cx, cy, rIn, a1 + dAngIn);
  const pInCorner1 = polar(cx, cy, rIn, a1);
  const pSide1In = polar(cx, cy, rIn + cornerR, a1);
  const pSide1Out = polar(cx, cy, rOut - cornerR, a1);
  const pOutCorner1 = polar(cx, cy, rOut, a1);
  const pOutStart = polar(cx, cy, rOut, a1 + dAngOut);

  const pOutEnd = polar(cx, cy, rOut, a2 - dAngOut);
  const pOutCorner2 = polar(cx, cy, rOut, a2);
  const pSide2Out = polar(cx, cy, rOut - cornerR, a2);
  const pSide2In = polar(cx, cy, rIn + cornerR, a2);
  const pInCorner2 = polar(cx, cy, rIn, a2);
  const pInEnd = polar(cx, cy, rIn, a2 - dAngIn);

  const f = (n: number) => n.toFixed(2);

  return [
    `M ${f(pSide1In.x)} ${f(pSide1In.y)}`,
    `L ${f(pSide1Out.x)} ${f(pSide1Out.y)}`,
    `Q ${f(pOutCorner1.x)} ${f(pOutCorner1.y)} ${f(pOutStart.x)} ${f(pOutStart.y)}`,
    `A ${f(rOut)} ${f(rOut)} 0 0 1 ${f(pOutEnd.x)} ${f(pOutEnd.y)}`,
    `Q ${f(pOutCorner2.x)} ${f(pOutCorner2.y)} ${f(pSide2Out.x)} ${f(pSide2Out.y)}`,
    `L ${f(pSide2In.x)} ${f(pSide2In.y)}`,
    `Q ${f(pInCorner2.x)} ${f(pInCorner2.y)} ${f(pInEnd.x)} ${f(pInEnd.y)}`,
    `A ${f(rIn)} ${f(rIn)} 0 0 0 ${f(pInStart.x)} ${f(pInStart.y)}`,
    `Q ${f(pInCorner1.x)} ${f(pInCorner1.y)} ${f(pSide1In.x)} ${f(pSide1In.y)}`,
    'Z',
  ].join(' ');
}

function buildArcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
  const s = polar(cx, cy, r, startDeg);
  const e = polar(cx, cy, r, endDeg);
  return `M ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 0 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)}`;
}

export default function AboutImpactWheel() {
  const [activeIdx, setActiveIdx] = useState<number>(2);
  const activePetal = IMPACT_PETALS[activeIdx];

  return (
    <section
      id="business-impact-section"
      className="relative py-14 sm:py-16 lg:py-20 bg-[#F2F4F8] text-slate-900 overflow-hidden border-t border-slate-200/70"
    >
      {/* Subtle Bottom-Left Upward Arrow Motif Matching Reference */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 220"
        fill="none"
        className="pointer-events-none absolute -bottom-6 -left-6 w-52 sm:w-64 h-auto text-[#F66818]/[0.11] z-0"
      >
        <polygon points="130,10 250,145 190,145 190,220 70,220 70,145 10,145" fill="currentColor" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* ===============================================================
            DESKTOP & TABLET: RIGHT-SHIFTED RADIAL WHEEL + FULL-SIZE LOGO HUB
        =============================================================== */}
        <div className="hidden md:block relative w-full max-w-[1220px] mx-auto aspect-[1160/740]">
          {/* Vector Radial Geometry: Hub Circle + Gradient Arc + 5 Rounded Annular Fan Petals */}
          <svg
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            className="w-full h-full overflow-visible"
            role="img"
            aria-label="Engineered for Real Business Impact radial diagram"
          >
            <defs>
              <linearGradient id="impactArcGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FF9E66" />
                <stop offset="45%" stopColor="#F66818" />
                <stop offset="80%" stopColor="#B93207" />
                <stop offset="100%" stopColor="#5C1400" />
              </linearGradient>

              <filter id="hubShadow" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="4" dy="14" stdDeviation="16" floodColor="#0F172A" floodOpacity="0.11" />
              </filter>

              <filter id="petalShadow" x="-25%" y="-25%" width="150%" height="150%">
                <feDropShadow dx="4" dy="10" stdDeviation="11" floodColor="#0F172A" floodOpacity="0.10" />
              </filter>

              <filter id="petalActiveShadow" x="-25%" y="-25%" width="150%" height="150%">
                <feDropShadow dx="6" dy="14" stdDeviation="15" floodColor="#F66818" floodOpacity="0.22" />
              </filter>
            </defs>

            {/* Tapered Semicircular Gradient Arc Track */}
            <path
              d={buildArcPath(CX, CY, R_ARC, -84, 84)}
              fill="none"
              stroke="url(#impactArcGrad)"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d={buildArcPath(CX, CY, R_ARC, -62, 62)}
              fill="none"
              stroke="url(#impactArcGrad)"
              strokeWidth="10"
              strokeLinecap="round"
              opacity="0.92"
            />

            {/* End Caps on Top & Bottom of Arc */}
            {(() => {
              const topCap = polar(CX, CY, R_ARC, -84);
              const botCap = polar(CX, CY, R_ARC, 84);
              return (
                <>
                  <circle cx={topCap.x} cy={topCap.y} r="5" fill="#F2F4F8" stroke="#F66818" strokeWidth="2.2" />
                  <circle cx={botCap.x} cy={botCap.y} r="5" fill="#5C1400" />
                </>
              );
            })()}

            {/* Center Floating Pure White Hub Circle */}
            <circle cx={CX} cy={CY} r={R_HUB} fill="#FFFFFF" filter="url(#hubShadow)" />

            {/* 5 Interactive Fan-Shaped Rounded White Petals + Arc Nodes */}
            {IMPACT_PETALS.map((petal, idx) => {
              const isActive = activeIdx === idx;
              const pathD = buildRoundedPetalPath(CX, CY, R_IN, R_OUT, petal.angleDeg, HALF_SPAN, 18);
              const nodePos = polar(CX, CY, R_ARC, petal.angleDeg);
              const shift = isActive ? 11 : 0;
              const rad = toRad(petal.angleDeg);
              const dx = Math.cos(rad) * shift;
              const dy = Math.sin(rad) * shift;

              return (
                <g
                  key={petal.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className="cursor-pointer"
                >
                  {/* Animated Radially-Expanding Fan Petal */}
                  <motion.path
                    d={pathD}
                    fill="#FFFFFF"
                    stroke={isActive ? '#F66818' : 'rgba(15,23,42,0.04)'}
                    strokeWidth={isActive ? 2.2 : 1}
                    filter={isActive ? 'url(#petalActiveShadow)' : 'url(#petalShadow)'}
                    animate={{ x: dx, y: dy }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  />

                  {/* Circular Arc Node Dot */}
                  <circle
                    cx={nodePos.x}
                    cy={nodePos.y}
                    r={isActive ? 8.5 : 6.5}
                    fill="#FFFFFF"
                    stroke={isActive ? '#F66818' : '#A82A04'}
                    strokeWidth={isActive ? 3.5 : 2.5}
                  />
                </g>
              );
            })}
          </svg>

          {/* Center-Aligned Bold HTML Text Overlays Inside Each Petal */}
          {IMPACT_PETALS.map((petal, idx) => {
            const isActive = activeIdx === idx;
            const shift = isActive ? 11 : 0;
            const pos = polar(CX, CY, R_TEXT + shift, petal.angleDeg);
            const leftPct = (pos.x / VB_W) * 100;
            const topPct = (pos.y / VB_H) * 100;

            return (
              <button
                key={petal.id}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-[14.5%] text-center cursor-pointer focus:outline-none transition-all duration-300"
              >
                <div className="space-y-0.5 leading-[1.24] font-outfit uppercase tracking-[0.03em]">
                  {petal.lines.map((line, lIdx) => (
                    <span
                      key={lIdx}
                      className={`block transition-colors ${
                        line.bold
                          ? isActive
                            ? 'text-[11px] lg:text-[13px] font-black text-[#F66818]'
                            : 'text-[11px] lg:text-[13px] font-black text-[#C23B0A]'
                          : isActive
                          ? 'text-[10px] lg:text-[11.5px] font-bold text-slate-900'
                          : 'text-[10px] lg:text-[11.5px] font-bold text-[#9A3412]/85'
                      }`}
                    >
                      {line.text}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}

          {/* Full-Size Together Tech Logo Centered Inside the White Hub Circle */}
          <div
            style={{
              left: `${(CX / VB_W) * 100}%`,
              top: `${(CY / VB_H) * 100}%`,
              width: `${((R_HUB * 2) / VB_W) * 100}%`,
              height: `${((R_HUB * 2) / VB_H) * 100}%`,
            }}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center p-3 lg:p-4 overflow-hidden z-20"
          >
            <img
              src="/images/logo.webp"
              alt="Together Tech Logo"
              draggable={false}
              className="w-full h-full object-contain scale-[1.03] -translate-y-[2%] drop-shadow-[0_6px_14px_rgba(15,23,42,0.10)]"
            />
          </div>

          {/* Left Bold Two-Tone Headline Sitting Completely Clear Left of the Hub Circle */}
          <div className="pointer-events-none absolute left-[1%] lg:left-[2%] top-1/2 -translate-y-1/2 w-[41%] text-left z-20">
            <h2 className="font-outfit uppercase tracking-[-0.015em] leading-[1.08] text-2xl lg:text-[36px] xl:text-[42px]">
              <span className="block">
                <span className="font-semibold text-slate-800">ENGINEERED </span>
                <span className="font-black text-[#F66818]">FOR REAL</span>
              </span>
              <span className="block">
                <span className="font-black text-[#F66818]">BUSINESS </span>
                <span className="font-black text-slate-950">IMPACT</span>
              </span>
            </h2>

            {/* Live Active Petal Readout Below Headline */}
            <motion.div
              key={activePetal.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-4 max-w-[340px] lg:max-w-[380px]"
            >
              <span className="block text-xs font-black uppercase tracking-[0.16em] text-[#F66818] font-outfit">
                0{activeIdx + 1} · {activePetal.title}
              </span>
              <p className="mt-1.5 text-xs lg:text-sm font-semibold text-slate-700 font-outfit leading-relaxed">
                {activePetal.description}
              </p>
            </motion.div>
          </div>

          {/* Bottom-Left Contact Numbers + Email */}
          <div className="absolute left-[2%] lg:left-[3%] bottom-4 z-20 text-left text-xs sm:text-[13px] font-bold text-slate-800 font-outfit leading-relaxed space-y-0.5">
            <div className="flex items-center gap-2">
              <a href="tel:+918608193695" className="hover:text-[#F66818] transition-colors">
                +91 8608193695
              </a>
              <span className="text-slate-400">|</span>
              <a href="tel:+919047549682" className="hover:text-[#F66818] transition-colors">
                +91 9047549682
              </a>
            </div>
            <a
              href="mailto:info@togethertechgroups.in"
              className="block text-slate-600 hover:text-[#F66818] transition-colors"
            >
              info@togethertechgroups.in
            </a>
          </div>
        </div>

        {/* ===============================================================
            MOBILE FALLBACK (<md): CLEAN INTERACTIVE ARC-ACCENT LIST
        =============================================================== */}
        <div className="md:hidden space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-outfit uppercase tracking-[-0.01em] leading-[1.1] text-2xl sm:text-3xl">
              <span className="font-semibold text-slate-800">ENGINEERED </span>
              <span className="font-black text-[#F66818]">FOR REAL </span>
              <span className="block">
                <span className="font-black text-[#F66818]">BUSINESS </span>
                <span className="font-black text-slate-950">IMPACT</span>
              </span>
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-slate-600 font-outfit leading-relaxed">
              We eliminate guesswork with agile engineering, transparent pricing, and clean architectures.
            </p>
          </div>

          <div className="space-y-3">
            {IMPACT_PETALS.map((petal, idx) => (
              <div
                key={petal.id}
                className="rounded-2xl bg-white p-5 shadow-sm border border-slate-200/80 text-center space-y-1.5"
              >
                <span className="inline-flex w-8 h-8 rounded-full bg-[#F66818]/12 text-[#F66818] font-black text-xs font-outfit items-center justify-center">
                  0{idx + 1}
                </span>
                <h3 className="font-black text-sm uppercase tracking-wide text-[#C23B0A] font-outfit">
                  {petal.title}
                </h3>
                <p className="text-xs font-semibold text-slate-600 font-outfit leading-relaxed">
                  {petal.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center text-xs font-bold text-slate-700 font-outfit space-y-1 pt-2">
            <div>
              <a href="tel:+918608193695">+91 8608193695</a> · <a href="tel:+919047549682">+91 9047549682</a>
            </div>
            <a href="mailto:info@togethertechgroups.in" className="block text-[#F66818]">
              info@togethertechgroups.in
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
