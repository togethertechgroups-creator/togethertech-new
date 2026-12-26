'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code,
  Cpu,
  Smartphone,
  Target,
  Search,
  Megaphone,
  PenTool,
  Scissors,
} from 'lucide-react';

export interface TearServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
}

interface ServicesTearFlyerProps {
  services: TearServiceItem[];
}

interface StripConfig {
  key: string;
  label: string;
  fallbackSlug: string;
  fallbackDesc: string;
  matchSlugs: string[];
  Icon: React.ComponentType<{ className?: string }>;
  restCurl: number;
  swayDuration: number;
  swayDelay: number;
}

const SEVEN_STRIPS: StripConfig[] = [
  {
    key: 'website',
    label: 'Website Development',
    fallbackSlug: 'website-development',
    fallbackDesc: 'Custom high-speed Next.js websites, corporate portals, and eCommerce stores built from scratch.',
    matchSlugs: ['website-development'],
    Icon: Code,
    restCurl: 1.4,
    swayDuration: 5.2,
    swayDelay: 0,
  },
  {
    key: 'software',
    label: 'Software Development',
    fallbackSlug: 'software-development',
    fallbackDesc: 'Tailored ERP, CRM, billing portals, and business automation software engineered for scale.',
    matchSlugs: ['software-development', 'crm-admin-dashboard', 'restaurant-software'],
    Icon: Cpu,
    restCurl: -0.9,
    swayDuration: 5.8,
    swayDelay: 0.4,
  },
  {
    key: 'mobile',
    label: 'Mobile App Development',
    fallbackSlug: 'mobile-app-development',
    fallbackDesc: 'Silky 60 FPS cross-platform Android & iOS applications built with Flutter and clean APIs.',
    matchSlugs: ['mobile-app-development', 'flutter-app-development'],
    Icon: Smartphone,
    restCurl: 1.1,
    swayDuration: 5.5,
    swayDelay: 0.8,
  },
  {
    key: 'marketing',
    label: 'Digital Marketing',
    fallbackSlug: 'digital-marketing',
    fallbackDesc: 'Full-funnel performance marketing, social campaigns, and measurable lead generation.',
    matchSlugs: ['digital-marketing'],
    Icon: Target,
    restCurl: -0.6,
    swayDuration: 6.1,
    swayDelay: 0.2,
  },
  {
    key: 'seo',
    label: 'SEO Services',
    fallbackSlug: 'seo-services',
    fallbackDesc: 'Technical, on-page, and local SEO crafted to rank higher on Google and AI search.',
    matchSlugs: ['seo-services', 'seo'],
    Icon: Search,
    restCurl: 0.9,
    swayDuration: 5.3,
    swayDelay: 1.0,
  },
  {
    key: 'ads',
    label: 'Meta & Google Ads',
    fallbackSlug: 'meta-ads-management',
    fallbackDesc: 'High-ROAS Instagram, Facebook, and Google ad funnels optimized for daily qualified leads.',
    matchSlugs: ['meta-ads-management', 'meta-google-ads'],
    Icon: Megaphone,
    restCurl: -1.1,
    swayDuration: 5.9,
    swayDelay: 0.6,
  },
  {
    key: 'design',
    label: 'UI/UX & Branding',
    fallbackSlug: 'ui-ux-design',
    fallbackDesc: 'Pixel-perfect Figma prototypes, logos, brand systems, and visual marketing creatives.',
    matchSlugs: ['ui-ux-design', 'branding-graphic-design', 'logo-design'],
    Icon: PenTool,
    restCurl: 1.5,
    swayDuration: 5.4,
    swayDelay: 1.2,
  },
];

export default function ServicesTearFlyer({ services }: ServicesTearFlyerProps) {
  const [selectedIdx, setSelectedIdx] = useState<number>(3);

  const resolvedStrips = SEVEN_STRIPS.map((cfg) => {
    const matched = services.find((s) => cfg.matchSlugs.includes(s.slug));
    return {
      ...cfg,
      slug: matched?.slug || cfg.fallbackSlug,
      description: matched?.shortDescription || cfg.fallbackDesc,
    };
  });

  const activeStrip = resolvedStrips[selectedIdx];

  return (
    <section
      id="services-flyer-hero"
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 bg-gradient-to-br from-[#F6EFE7] via-[#F2EAE0] to-[#EAE0D5] overflow-hidden select-none"
    >
      {/* Subtle Sunlit Warm Wall Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_70%_25%,rgba(255,252,247,0.7),transparent_72%)]"
      />

      {/* Realistic Soft Palm-Leaf Sunlight Shadow Across Left Wall & Edge (Matching Reference) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 560 760"
        fill="none"
        className="pointer-events-none absolute -top-10 -left-16 w-[300px] sm:w-[440px] lg:w-[540px] h-auto text-[#594430]/[0.13] blur-[5px] z-20"
      >
        <path
          d="M-30 -20 C60 120, 120 260, 210 420 C240 475, 290 610, 340 760"
          stroke="currentColor"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path d="M55 70 C150 90, 250 160, 330 250 C235 205, 145 160, 65 110 Z" fill="currentColor" />
        <path d="M95 165 C205 200, 305 280, 380 375 C280 315, 190 260, 105 205 Z" fill="currentColor" />
        <path d="M135 275 C245 320, 335 405, 405 505 C305 435, 220 370, 140 315 Z" fill="currentColor" />
        <path d="M175 395 C270 450, 345 535, 405 630 C315 555, 240 485, 175 435 Z" fill="currentColor" />
        <path d="M20 185 C-20 280, 10 385, 95 470 C40 370, 25 280, 45 205 Z" fill="currentColor" />
        <path d="M60 320 C15 430, 50 545, 140 645 C80 535, 60 435, 85 345 Z" fill="currentColor" />
      </svg>

      {/* Soft Right Ambient Floor Shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 right-[8%] w-[420px] h-[220px] rounded-full bg-[#6B533B]/10 blur-3xl z-0"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ===============================================================
            THE SUNLIT TAPED PAPER FLYER POSTER
        =============================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-[780px] mx-auto"
        >
          {/* Realistic Textured Beige Masking Tape Holding the Flyer Top-Center */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-30 mx-auto -mb-5 w-32 sm:w-40 h-9 sm:h-10 -rotate-[0.8deg] bg-gradient-to-b from-[#EAE1CE] via-[#E1D6BE] to-[#D6C9AD] shadow-[0_3px_8px_rgba(70,50,30,0.18)] border-x border-[#CBBBA0]/60 opacity-95"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.18) 2px, transparent 2px, transparent 5px), linear-gradient(180deg, #EAE1CE 0%, #DFD3BA 55%, #D3C5A7 100%)',
              clipPath:
                'polygon(1% 4%, 99% 0%, 100% 18%, 98.5% 42%, 100% 72%, 99% 98%, 1% 100%, 0% 74%, 1.5% 44%, 0% 18%)',
            }}
          />

          {/* UPPER SOLID PAPER POSTER HEADER */}
          <div
            className="relative z-10 bg-gradient-to-b from-[#FEFCF9] via-[#FBF8F3] to-[#F7F3EC] px-6 sm:px-10 pt-10 sm:pt-11 pb-7 sm:pb-8 text-center border border-b-0 border-stone-200/70"
            style={{
              boxShadow: '12px 18px 36px -10px rgba(72, 52, 32, 0.16), -2px 8px 18px -10px rgba(72, 52, 32, 0.08)',
            }}
          >
            {/* Subtle Fine Paper Grain */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.045]"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)'/%3E%3C/svg%3E\")",
                backgroundSize: '160px 160px',
              }}
            />

            <div className="relative z-10 space-y-2">
              <h1 className="font-neogen font-black tracking-[-0.03em] leading-none uppercase text-3xl sm:text-5xl lg:text-[62px] sm:whitespace-nowrap">
                <span className="text-[#141414]">OUR</span>{' '}
                <span className="text-[#F66818]">SERVICES</span>
              </h1>

              {/* Crisp Horizontal Orange Hairline */}
              <div
                aria-hidden="true"
                className="mx-auto w-28 sm:w-44 h-[2px] bg-[#F66818]/80 rounded-full my-3.5"
              />

              <p className="text-xs sm:text-sm font-semibold tracking-[0.28em] text-neutral-800 font-outfit">
                Take What You Need
              </p>
            </div>

            {/* Perforated Cut Line + Crisp Scissors Icon on Left Edge (Exact Reference Detail) */}
            <div className="absolute inset-x-0 bottom-0 flex items-center pointer-events-none z-20">
              <span className="pl-2.5 sm:pl-3.5 pr-1.5 bg-[#F7F3EC] text-neutral-900 translate-y-1/2">
                <Scissors className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2]" />
              </span>
              <span className="flex-1 border-b-2 border-dashed border-neutral-500/55 translate-y-1/2" />
            </div>
          </div>

          {/* LOWER 7 VERTICAL HANGING TEAR-OFF PAPER STRIPS */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-x-[2px] md:gap-x-[3px] pb-8 sm:pb-10">
            {resolvedStrips.map((strip, idx) => {
              const isSelected = selectedIdx === idx;
              const Icon = strip.Icon;

              return (
                <div
                  key={strip.key}
                  style={{ perspective: 850 }}
                  className="relative h-[185px] sm:h-[220px] md:h-[245px]"
                >
                  {/* Warm Wall Recessed Cutout Shadow Behind Pulled Strip */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 bg-[#D8CBB9]/45 transition-opacity duration-300 ${
                      isSelected ? 'opacity-100' : 'opacity-35'
                    }`}
                  />

                  {/* Interactive Tearable Paper Strip (Still Until Hovered or Clicked) */}
                  <motion.button
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    aria-pressed={isSelected}
                    initial={false}
                    animate={
                      isSelected
                        ? {
                            y: 26,
                            rotateZ: idx % 2 === 0 ? 3.5 : -3.5,
                            rotateX: 10,
                            scale: 1.02,
                          }
                        : {
                            y: 0,
                            rotateZ: 0,
                            rotateX: 0,
                            scale: 1,
                          }
                    }
                    whileHover={
                      isSelected
                        ? { y: 30, scale: 1.03 }
                        : {
                            y: 8,
                            rotateX: 12,
                            rotateZ: strip.restCurl,
                            transition: { type: 'spring', stiffness: 260, damping: 18 },
                          }
                    }
                    transition={{ type: 'spring', stiffness: 230, damping: 20 }}
                    style={{
                      transformOrigin: '50% 0%',
                      boxShadow: isSelected
                        ? '8px 22px 28px -8px rgba(72, 52, 32, 0.28)'
                        : '6px 14px 20px -10px rgba(72, 52, 32, 0.18)',
                    }}
                    className={`group relative w-full h-full flex flex-col items-center justify-start pt-5 sm:pt-6 pb-4 px-2 cursor-pointer transition-colors border-x border-dashed border-neutral-400/45 ${
                      isSelected
                        ? 'z-30 bg-[#FFFDF9] ring-1 ring-[#F66818]/45'
                        : 'z-10 bg-gradient-to-b from-[#F9F6F0] via-[#FCF9F4] to-[#F5F0E8] hover:bg-[#FFFDF9]'
                    }`}
                  >
                    {/* Top Serrated Tear Edge When Selected / Pulled Down */}
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-[5px] inset-x-0 h-[6px]"
                        style={{
                          backgroundImage:
                            'radial-gradient(circle at 5px 0px, transparent 3.5px, #FFFDF9 4px)',
                          backgroundSize: '10px 6px',
                          backgroundRepeat: 'repeat-x',
                        }}
                      />
                    )}

                    {/* Orange Outline Service Icon (Exact Reference Placement) */}
                    <span
                      className={`mb-4 transition-transform duration-300 group-hover:scale-110 ${
                        isSelected ? 'text-[#F66818] scale-110' : 'text-[#F66818]/90'
                      }`}
                    >
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 stroke-[1.75]" />
                    </span>

                    {/* Vertical Service Title Reading Bottom-to-Top */}
                    <span className="[writing-mode:vertical-rl] rotate-180 font-outfit font-bold text-xs sm:text-[13px] tracking-wide text-[#1A1A1A] leading-tight text-center flex-1 flex items-center justify-center">
                      {strip.label}
                    </span>

                    {/* Subtle Torn Bottom Edge Texture */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-gradient-to-t from-stone-300/35 to-transparent"
                    />
                  </motion.button>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Clean Interactive Spotlight Bar For the Selected / Torn Service Strip */}
        <motion.div
          key={activeStrip.key}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="mt-6 max-w-[780px] mx-auto rounded-2xl bg-white/90 backdrop-blur-md border border-stone-200/80 shadow-[0_14px_34px_rgba(72,52,32,0.08)] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left"
        >
          <div className="space-y-1 max-w-lg">
            <span className="block text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F66818] font-outfit">
              {activeStrip.label}
            </span>
            <p className="text-xs sm:text-sm font-medium text-slate-600 font-outfit leading-relaxed">
              {activeStrip.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href={`/services/${activeStrip.slug}`}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F66818] hover:bg-[#141414] text-white font-bold text-xs uppercase tracking-wider font-outfit shadow-sm transition-all duration-300"
            >
              <span>Explore</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              href={`/contact?service=${encodeURIComponent(activeStrip.label)}`}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-stone-100 hover:bg-stone-200 text-slate-900 font-bold text-xs uppercase tracking-wider font-outfit transition-colors"
            >
              <span>Get a Quote</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
