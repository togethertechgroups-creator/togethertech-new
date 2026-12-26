'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Check,
} from 'lucide-react';
import type { PackageSkewCardProps } from './ui/PackageSkewCard';

interface PricingShowcaseProps {
  packages: PackageSkewCardProps[];
  hideHeader?: boolean;
}

interface TierVisualTheme {
  indexLabel: string;
  category: string;
  slabGradient: string;
  slabGlow: string;
  accentHex: string;
  checkBg: string;
  checkText: string;
  ctaHover: string;
  headerTextDark?: boolean;
  crownHeightClass: string;
  bodyPadClass: string;
  bodyGapClass: string;
  listSpaceClass: string;
  ctaSpaceClass: string;
  metrics?: { label: string; value: string; barWidth: string }[];
}

function getTierTheme(pkg: PackageSkewCardProps, idx: number): TierVisualTheme {
  const name = pkg.packageName.toLowerCase();

  // Step 1 (Tallest) — Vibrant Orange (#F66818) architectural slab
  if (name.includes('fully') || idx === 0) {
    return {
      indexLabel: '01',
      category: 'ENTERPRISE',
      slabGradient: 'from-[#FF823A] via-[#F66818] to-[#DE4D08]',
      slabGlow: 'rgba(246, 104, 24, 0.28)',
      accentHex: '#F66818',
      checkBg: 'bg-[#F66818]/12',
      checkText: 'text-[#F66818]',
      ctaHover: 'hover:bg-[#F66818] hover:border-[#F66818]',
      crownHeightClass: 'pt-6 pb-10',
      bodyPadClass: 'p-6 sm:p-7',
      bodyGapClass: 'space-y-4',
      listSpaceClass: 'space-y-2.5',
      ctaSpaceClass: 'pt-6',
      metrics: [
        { label: 'SCALABILITY', value: '100%', barWidth: 'w-16' },
        { label: 'ARCHITECTURE', value: 'CUSTOM', barWidth: 'w-12' },
      ],
    };
  }

  // Step 2 (Middle Stair) — Vibrant Royal Blue (#1540B7) architectural slab
  if (pkg.isRecommended || name.includes('semi') || idx === 1) {
    return {
      indexLabel: '02',
      category: 'MOST POPULAR',
      slabGradient: 'from-[#3666F4] via-[#1540B7] to-[#0D2B82]',
      slabGlow: 'rgba(21, 64, 183, 0.28)',
      accentHex: '#1540B7',
      checkBg: 'bg-[#1540B7]/12',
      checkText: 'text-[#1540B7]',
      ctaHover: 'hover:bg-[#1540B7] hover:border-[#1540B7]',
      crownHeightClass: 'pt-5 pb-9',
      bodyPadClass: 'p-5 sm:p-6',
      bodyGapClass: 'space-y-3',
      listSpaceClass: 'space-y-1.5',
      ctaSpaceClass: 'pt-5',
    };
  }

  // Step 3 (Lowest Stair) — Vibrant Mint/Emerald (#00D69F) architectural slab
  return {
    indexLabel: `0${idx + 1}`,
    category: 'STARTER',
    slabGradient: 'from-[#3BF5C9] via-[#00D9A3] to-[#00B285]',
    slabGlow: 'rgba(0, 217, 163, 0.26)',
    accentHex: '#00A87E',
    checkBg: 'bg-[#00C261]/12',
    checkText: 'text-[#00A87E]',
    ctaHover: 'hover:bg-[#00A87E] hover:border-[#00A87E]',
    headerTextDark: true,
    crownHeightClass: 'pt-4 pb-8',
    bodyPadClass: 'p-4 sm:p-5',
    bodyGapClass: 'space-y-2.5',
    listSpaceClass: 'space-y-1',
    ctaSpaceClass: 'pt-4',
  };
}

export default function PricingShowcase({
  packages,
  hideHeader = false,
}: PricingShowcaseProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (!packages || packages.length === 0) return null;

  return (
    <section
      id="pricing-section"
      className={`relative ${
        hideHeader ? 'pt-10 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-16' : 'py-14 sm:py-16 lg:py-20'
      } bg-[#EAECEF] text-slate-900 overflow-hidden border-t border-slate-300/60`}
    >
      {/* Architectural Diagonal Light/Shadow Facet Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="w-full h-full opacity-90"
        >
          <polygon points="0,0 520,0 780,900 0,900" fill="#E1E4E9" />
          <polygon points="520,0 1440,0 1440,460 720,900" fill="#F2F4F7" fillOpacity="0.82" />
          <polygon points="0,580 390,900 0,900" fill="#D8DCE3" fillOpacity="0.65" />
        </svg>

        {/* Soft Sculptural Coral-Orange Sphere Glow (Upper-Right Reference Accent) */}
        <div
          className="absolute -top-12 right-[12%] w-64 h-64 sm:w-80 sm:h-80 rounded-full opacity-75 blur-[2px]"
          style={{
            background:
              'radial-gradient(circle at 35% 35%, rgba(255,214,186,0.95) 0%, rgba(246,104,24,0.45) 45%, rgba(246,104,24,0.06) 72%, transparent 80%)',
          }}
        />

        {/* Delicate Organic Topographic Contour Lines (Upper-Right) */}
        <svg
          viewBox="0 0 700 500"
          fill="none"
          className="absolute -top-8 right-0 w-[420px] sm:w-[580px] lg:w-[680px] h-auto text-slate-500/35"
        >
          <path
            d="M120 40 C260 120, 320 10, 470 70 C590 120, 620 260, 710 210"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M80 110 C230 190, 330 65, 485 135 C600 185, 635 315, 720 280"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <path
            d="M40 185 C195 250, 345 135, 510 205 C620 250, 650 370, 725 340"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M190 25 C280 155, 405 180, 560 110 C645 72, 680 140, 720 120"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="3 5"
          />
          <circle cx="385" cy="145" r="5" fill="#1540B7" fillOpacity="0.28" />
          <circle cx="532" cy="192" r="3.5" fill="#F66818" fillOpacity="0.55" />
          <circle cx="268" cy="180" r="3" fill="#00C261" fillOpacity="0.55" />
        </svg>
      </div>

      {/* Minimal Swiss Left-Edge Index Rail (Desktop xl+) */}
      <div
        aria-hidden="true"
        className="hidden xl:flex flex-col items-center justify-between absolute left-7 top-28 bottom-24 z-20 text-slate-400 select-none"
      >
        <ArrowUp className="w-3.5 h-3.5 text-slate-500" />
        <div className="flex flex-col items-center gap-6 text-[11px] font-bold font-outfit tracking-wider">
          {packages.map((p, i) => (
            <span
              key={p.id}
              className={`transition-all duration-300 ${
                hoveredIdx === i ? 'text-slate-950 scale-125 font-black' : 'text-slate-400'
              }`}
            >
              0{i + 1}
            </span>
          ))}
        </div>
        <ArrowDown className="w-3.5 h-3.5 text-slate-500" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Swiss Editorial Header (hidden on /packages when Hero already introduces Development Packages) */}
        {!hideHeader && (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div className="flex items-start gap-5 sm:gap-6">
              {/* Signature Vertical 3-Color Spectrum Accent Bar */}
              <div
                aria-hidden="true"
                className="flex flex-col w-1.5 sm:w-2 h-16 sm:h-20 rounded-full overflow-hidden shrink-0 mt-1 shadow-sm"
              >
                <span className="flex-1 bg-[#1BE8BF]" />
                <span className="flex-1 bg-[#1540B7]" />
                <span className="flex-1 bg-[#F66818]" />
              </div>

              <div className="flex items-start gap-4 sm:gap-5">
                <span
                  aria-hidden="true"
                  className="font-outfit font-light italic text-4xl sm:text-5xl lg:text-6xl leading-none text-slate-800 tracking-tighter select-none"
                >
                  0{packages.length}
                </span>

                <div className="text-left space-y-2">
                  <h2 className="font-outfit font-light text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] leading-[1.05] tracking-[-0.03em] text-slate-900 sm:whitespace-nowrap">
                    Development{' '}
                    <span className="font-semibold text-slate-950">Packages</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 font-outfit max-w-lg leading-relaxed">
                    Select a clear predefined tier or reach out for a custom-engineered architecture tailored to your workflow.
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              className="group self-start lg:self-end inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-slate-950 hover:bg-[#1540B7] text-white text-xs font-bold uppercase tracking-wider font-outfit shadow-md transition-all duration-300"
            >
              <span>Need Custom Quote</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        )}

        {/* 3 Sculptural Two-Layer Slanted Cards (Descending Stair-Step Architecture: Step 1 -> Step 2 -> Step 3) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-7 items-end">
          {packages.map((pkg, idx) => {
            const theme = getTierTheme(pkg, idx);
            const featuresList = pkg.features
              .split(',')
              .map((f) => f.trim())
              .filter(Boolean);

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="group relative flex flex-col pt-1 pb-5"
              >
                {/* LAYER 1: Back Vibrant Slanted Architectural Slab (True Rounded Corners + Diagonal Top & Right Peek) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-1 bottom-7 rounded-[26px] bg-gradient-to-br ${theme.slabGradient} origin-top-left skew-y-[5deg] transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:skew-y-[3.8deg]`}
                  style={{
                    boxShadow: `0 28px 54px -18px ${theme.slabGlow}`,
                  }}
                />

                {/* Upright Price + Index + Telemetry Header Sitting Inside the Slanted Colored Crown */}
                <div
                  className={`relative z-20 px-6 sm:px-7 ${theme.crownHeightClass} ${
                    theme.headerTextDark ? 'text-slate-950' : 'text-white'
                  } transition-transform duration-500 ease-out group-hover:-translate-y-1`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1 text-left">
                      <span
                        className={`block text-[10px] font-extrabold tracking-[0.22em] uppercase font-outfit ${
                          theme.headerTextDark ? 'text-slate-900/75' : 'text-white/80'
                        }`}
                      >
                        {theme.category}
                      </span>
                      <div className="font-outfit font-extrabold text-2xl sm:text-[28px] tracking-tight leading-tight">
                        {pkg.price}
                      </div>
                    </div>

                    <span
                      className={`mt-3 font-outfit font-light italic text-2xl sm:text-3xl leading-none tracking-tight ${
                        theme.headerTextDark ? 'text-slate-950/85' : 'text-white/95'
                      }`}
                    >
                      {theme.indexLabel}
                    </span>
                  </div>

                  {/* Signature Reference Mini Telemetry Bars on Left Orange Slab */}
                  {theme.metrics && (
                    <div className="mt-3.5 grid grid-cols-2 gap-4 pt-3 border-t border-white/20">
                      {theme.metrics.map((m) => (
                        <div key={m.label} className="space-y-1 text-left">
                          <span className="block text-[9px] font-bold tracking-[0.18em] uppercase text-white/75 font-outfit">
                            {m.label}
                          </span>
                          <div className="flex items-end gap-2">
                            <span className="text-sm font-extrabold italic tracking-tight text-white font-outfit leading-none">
                              {m.value}
                            </span>
                            <span
                              aria-hidden="true"
                              className={`h-1.5 ${m.barWidth} rounded-full bg-[#66FFE0]/90`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* LAYER 2: Crisp Floating White Foreground Card (Offset Left so Slanted Color Peeks Along Right Edge) */}
                <div className="relative z-20 flex flex-col mr-4 sm:mr-5 -mt-5">
                  <div
                    className={`relative z-20 rounded-[22px] bg-gradient-to-b from-white via-white to-[#F7F8FA] ${theme.bodyPadClass} shadow-[0_22px_50px_rgba(15,23,42,0.11)] border border-white flex flex-col justify-between transition-all duration-500 group-hover:shadow-[0_28px_62px_rgba(15,23,42,0.16)]`}
                  >
                    <div className={`${theme.bodyGapClass} text-left`}>
                      {/* Clean Title + Description (Zero Cluttered Icons) */}
                      <div className="space-y-1.5">
                        <span className="block text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 font-outfit">
                          {theme.category}
                        </span>

                        <h3 className="font-outfit font-bold text-xl sm:text-2xl text-slate-950 tracking-tight leading-snug">
                          {pkg.packageName}
                        </h3>

                        <p className="text-xs sm:text-[13px] text-slate-500 font-outfit leading-relaxed">
                          {pkg.description}
                        </p>
                      </div>

                      {/* Divider */}
                      <div className="h-px w-full bg-slate-200/80" />

                      {/* Clean Scannable Deliverables Checklist */}
                      <ul className={theme.listSpaceClass}>
                        {featuresList.map((feat, fIdx) => (
                          <li
                            key={fIdx}
                            className="flex items-start gap-2.5 text-xs sm:text-[13px] font-medium text-slate-700 font-outfit leading-snug"
                          >
                            <span
                              className={`w-4 h-4 mt-0.5 rounded-full ${theme.checkBg} ${theme.checkText} flex items-center justify-center shrink-0`}
                            >
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Crisp Architectural Action CTA */}
                    <div className={theme.ctaSpaceClass}>
                      <Link
                        href={`/contact?package=${encodeURIComponent(pkg.packageName)}`}
                        className={`group/btn w-full inline-flex items-center justify-between px-5 py-3 rounded-xl bg-slate-950 text-white border border-slate-950 ${theme.ctaHover} text-xs font-bold uppercase tracking-[0.12em] font-outfit shadow-sm transition-all duration-300`}
                      >
                        <span>Enquire Now</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
