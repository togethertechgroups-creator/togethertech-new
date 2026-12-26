'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Lightbulb,
  Users,
  Settings,
  Timer,
  Briefcase,
  Trophy,
  Globe,
  Phone,
} from 'lucide-react';

interface PushPinProps {
  color: 'yellow' | 'teal';
}

/** Realistic 3D Glossy Studio Pushpin — Stays Fixed While the Paper Swings Around It */
function PushPin({ color }: PushPinProps) {
  const headBg =
    color === 'yellow'
      ? 'bg-[radial-gradient(circle_at_32%_28%,#FFF3A1_0%,#FACC15_45%,#B45309_100%)]'
      : 'bg-[radial-gradient(circle_at_32%_28%,#5EEAD4_0%,#008B94_48%,#004B52_100%)]';

  const baseBg =
    color === 'yellow'
      ? 'bg-gradient-to-b from-[#D97706] to-[#92400E]'
      : 'bg-gradient-to-b from-[#006B72] to-[#003E44]';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center"
    >
      {/* Pin hole cast shadow on paper */}
      <span className="absolute top-6 left-2 w-6 h-3 rounded-full bg-black/25 blur-[3px] rotate-12" />
      {/* Glossy spherical head */}
      <span className={`relative z-20 w-6 h-6 rounded-full ${headBg} shadow-[0_3px_6px_rgba(0,0,0,0.32)]`} />
      {/* Short tapered pin neck */}
      <span className={`relative z-10 -mt-1 w-2.5 h-3 rounded-b-full ${baseBg} shadow-sm`} />
    </div>
  );
}

interface StickyNoteCardProps {
  title: string;
  subtitle: string;
  variant: 'teal' | 'white' | 'yellow';
  pinColor: 'yellow' | 'teal';
  baseRotate: number;
  swayDelta: number;
  swayDuration: number;
  swayDelay: number;
  Icon: React.ComponentType<{ className?: string }>;
  entranceDelay?: number;
  className?: string;
}

function StickyNoteCard({
  title,
  subtitle,
  variant,
  pinColor,
  baseRotate,
  swayDelta,
  swayDuration,
  swayDelay,
  Icon,
  entranceDelay = 0,
  className = '',
}: StickyNoteCardProps) {
  const surfaceStyles =
    variant === 'teal'
      ? 'bg-gradient-to-br from-[#008C94] via-[#007C84] to-[#00646B] text-white'
      : variant === 'yellow'
      ? 'bg-gradient-to-br from-[#FFEB61] via-[#FFE033] to-[#F3CA12] text-[#082436]'
      : 'bg-gradient-to-br from-[#FFFFFF] via-[#FFFFFF] to-[#F2F5F8] text-[#082436] border border-slate-200/80';

  const iconWrapStyles =
    variant === 'teal'
      ? 'text-white'
      : variant === 'yellow'
      ? 'text-[#006D75]'
      : 'text-[#007C84]';

  const subTextStyles =
    variant === 'teal'
      ? 'text-teal-50/85'
      : variant === 'yellow'
      ? 'text-[#082436]/80'
      : 'text-slate-500';

  const paperShadowBase =
    variant === 'teal'
      ? '0 22px 38px -12px rgba(0, 92, 99, 0.36), 0 8px 16px -6px rgba(0, 0, 0, 0.14)'
      : variant === 'yellow'
      ? '0 24px 42px -12px rgba(176, 128, 0, 0.30), 0 8px 18px -6px rgba(0, 0, 0, 0.12)'
      : '0 22px 40px -12px rgba(15, 23, 42, 0.16), 0 6px 14px -4px rgba(15, 23, 42, 0.08)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: entranceDelay, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 950 }}
      className={`group relative w-full max-w-[224px] mx-auto ${className}`}
    >
      {/* Fixed 3D Pushpin Anchored at Top Center */}
      <PushPin color={pinColor} />

      {/* Dynamic Soft Wall Shadow Underneath the Swinging Paper */}
      <motion.div
        aria-hidden="true"
        animate={{
          rotate: [baseRotate, baseRotate + swayDelta, baseRotate - swayDelta * 0.7, baseRotate],
          scaleX: [0.96, 1.03, 0.98, 0.96],
          opacity: [0.32, 0.48, 0.36, 0.32],
        }}
        transition={{
          duration: swayDuration,
          delay: swayDelay,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ transformOrigin: '50% 10px' }}
        className="pointer-events-none absolute inset-x-3 top-6 -bottom-3 rounded-lg bg-slate-900/20 blur-xl -z-10"
      />

      {/* Swinging & Fluttering Paper Sheet Pivoted Right on the Pushpin (50% 10px) */}
      <motion.div
        animate={{
          rotateZ: [baseRotate, baseRotate + swayDelta, baseRotate - swayDelta * 0.75, baseRotate],
          rotateX: [0, 7.5, 2.5, 0],
          rotateY: [0, swayDelta > 0 ? -3.5 : 3.5, swayDelta > 0 ? 2 : -2, 0],
        }}
        whileHover={{
          rotateZ: baseRotate * 0.2,
          rotateX: 16,
          rotateY: 0,
          scale: 1.035,
          transition: { type: 'spring', stiffness: 220, damping: 18 },
        }}
        transition={{
          duration: swayDuration,
          delay: swayDelay,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          transformOrigin: '50% 10px',
          transformStyle: 'preserve-3d',
          boxShadow: paperShadowBase,
        }}
        className={`relative aspect-square w-full rounded-[4px] p-6 flex flex-col items-center justify-center text-center cursor-pointer will-change-transform ${surfaceStyles}`}
      >
        {/* Subtle Paper Fold Sheen & Bottom-Edge Soft Lift Lighting */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[4px] bg-[linear-gradient(155deg,rgba(255,255,255,0.22)_0%,transparent_42%,rgba(0,0,0,0.06)_100%)]"
        />
        {/* Subtle Paper Bottom Curl Highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-5 rounded-b-[4px] bg-gradient-to-t from-black/[0.08] to-transparent"
        />

        <div className="relative z-10 space-y-2.5 pt-2">
          <div className={`mx-auto w-11 h-11 flex items-center justify-center ${iconWrapStyles}`}>
            <Icon className="w-9 h-9 stroke-[1.9]" />
          </div>

          <h3 className="font-outfit font-extrabold text-[17px] leading-snug tracking-tight">
            {title}
          </h3>

          <p className={`text-[11px] sm:text-xs font-medium font-outfit leading-relaxed ${subTextStyles}`}>
            {subtitle}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function AboutReasonsBoard() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-[#FBFDFE] text-[#082436] overflow-hidden border-t border-slate-100">
      {/* Subtle Pastel Studio Circles Matching Reference Artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-12 w-56 h-56 rounded-full bg-[#FFE033]/35 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-24 w-64 h-64 rounded-full bg-[#008A92]/12 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 -right-24 w-64 h-64 rounded-full bg-[#008A92]/15 z-0"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {/* Top Playful Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
          {/* Playful "5 REASONS TO CHOOSE US" Badge Header + Paper Plane SVG */}
          <div className="relative inline-flex items-center justify-center gap-3 sm:gap-4">
            {/* Decorative 3 Burst Dashes Left of "5" */}
            <svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              fill="none"
              className="w-7 h-7 sm:w-8 sm:h-8 -mr-1 -mt-8 text-[#007C84] shrink-0"
            >
              <line x1="26" y1="6" x2="31" y2="15" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="12" y1="12" x2="21" y2="19" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="6" y1="25" x2="16" y2="27" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
            </svg>

            <span className="font-neogen font-black text-6xl sm:text-7xl lg:text-[84px] leading-none text-[#007C84] tracking-tighter select-none">
              5
            </span>

            <div className="text-left">
              <div className="font-neogen font-black text-2xl sm:text-4xl lg:text-[42px] leading-[0.95] text-[#082436] tracking-tight uppercase">
                REASONS
              </div>
              <div className="font-neogen font-black text-lg sm:text-2xl lg:text-[26px] leading-[1.05] text-[#082436] tracking-tight uppercase">
                TO CHOOSE US
              </div>
            </div>

            {/* Paper Airplane + Looped Dashed Flight Path (Right Side) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 110 72"
              fill="none"
              className="hidden sm:block w-24 lg:w-28 h-auto -mt-6 text-[#007C84] shrink-0"
            >
              <path
                d="M6 62 C32 58, 36 28, 22 26 C11 24, 14 44, 34 42 C56 40, 68 24, 82 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
              <polygon points="80,15 106,6 91,30 85,20" fill="#FACC15" />
              <polygon points="85,20 106,6 88,24" fill="#D97706" />
            </svg>
          </div>

          {/* Centered Warm Yellow Accent Rule */}
          <div
            aria-hidden="true"
            className="mx-auto w-20 h-1.5 rounded-full bg-[#FACC15]"
          />

          {/* Section Title + Concise Story Copy */}
          <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-black text-[#082436] font-neogen tracking-tight leading-tight pt-1">
            We Build Solutions That Fuel Your{' '}
            <span className="text-[#1540B7]">Business Expansion.</span>
          </h2>

          <p className="text-sm sm:text-[15px] text-slate-600 font-outfit leading-relaxed max-w-2xl mx-auto">
            Together Tech combines transparent pricing with Next.js, React, Flutter, and digital strategy to ship fast websites, custom software, and mobile apps that drive real results.
          </p>
        </div>

        {/* 5 Pinned Paper Notes — Spacious Clean Gaps Around Every Note + Organic Wind Sway */}
        <div className="relative max-w-[860px] mx-auto pt-4 pb-8">
          {/* 4 Outer Corner Notes with Generous Horizontal & Vertical Gaps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-12 sm:gap-y-14 md:gap-y-16 md:gap-x-[320px] lg:gap-x-[380px]">
            {/* Top-Left (Deep Teal Note + Yellow Pin) */}
            <StickyNoteCard
              title="Result-Driven Strategies"
              subtitle="Engineered around leads, conversions & speed"
              variant="teal"
              pinColor="yellow"
              baseRotate={-5.5}
              swayDelta={2.4}
              swayDuration={5.0}
              swayDelay={0}
              Icon={TrendingUp}
              entranceDelay={0.04}
            />

            {/* Top-Right (White Note + Teal Pin) */}
            <StickyNoteCard
              title="Customized Solutions for Every Business"
              subtitle="Bespoke websites, ERP, CRM & mobile apps"
              variant="white"
              pinColor="teal"
              baseRotate={5.2}
              swayDelta={-2.2}
              swayDuration={5.7}
              swayDelay={0.6}
              Icon={Lightbulb}
              entranceDelay={0.1}
            />

            {/* Mobile Center Yellow Card (Shown in flow on <md) */}
            <div className="sm:col-span-2 md:hidden">
              <StickyNoteCard
                title="Experienced & Dedicated Team"
                subtitle="Direct collaboration with skilled engineers"
                variant="yellow"
                pinColor="teal"
                baseRotate={-2}
                swayDelta={2.1}
                swayDuration={5.3}
                swayDelay={0.3}
                Icon={Users}
                entranceDelay={0.14}
              />
            </div>

            {/* Bottom-Left (White Note + Teal Pin) */}
            <StickyNoteCard
              title="End-to-End Digital Services"
              subtitle="Design, development, SEO & Meta Ads"
              variant="white"
              pinColor="teal"
              baseRotate={-4.8}
              swayDelta={2.5}
              swayDuration={6.2}
              swayDelay={1.1}
              Icon={Settings}
              entranceDelay={0.18}
            />

            {/* Bottom-Right (Deep Teal Note + Teal Pin) */}
            <StickyNoteCard
              title="Focus on Growth & Long-Term Success"
              subtitle="Dependable support & scaling after launch"
              variant="teal"
              pinColor="teal"
              baseRotate={5.8}
              swayDelta={-2.3}
              swayDuration={5.4}
              swayDelay={0.8}
              Icon={Timer}
              entranceDelay={0.24}
            />
          </div>

          {/* Desktop Center Sunshine-Yellow Note (Clear Breathing Space From All 4 Outer Notes) */}
          <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[224px] z-20">
            <StickyNoteCard
              title="Experienced & Dedicated Team"
              subtitle="Direct collaboration with skilled engineers"
              variant="yellow"
              pinColor="teal"
              baseRotate={-2.2}
              swayDelta={2.3}
              swayDuration={5.3}
              swayDelay={0.35}
              Icon={Users}
              entranceDelay={0.14}
            />
          </div>
        </div>

        {/* Verified Compact Stats Ribbon (26 Projects | 20 Happy Customers | 2 Years Experience) */}
        <div className="max-w-3xl mx-auto mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-center justify-center sm:justify-start gap-3.5 px-5 py-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-[#007C84]/10 text-[#007C84] flex items-center justify-center shrink-0">
              <Briefcase className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-2xl font-black text-[#082436] font-neogen leading-none">26</div>
              <div className="text-xs font-semibold text-slate-500 font-outfit mt-1">Projects Delivered</div>
            </div>
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-3.5 px-5 py-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-[#FFE033]/30 text-[#B45309] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-2xl font-black text-[#082436] font-neogen leading-none">20</div>
              <div className="text-xs font-semibold text-slate-500 font-outfit mt-1">Happy Customers</div>
            </div>
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-3.5 px-5 py-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-[#1540B7]/10 text-[#1540B7] flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-2xl font-black text-[#082436] font-neogen leading-none">2 Years</div>
              <div className="text-xs font-semibold text-slate-500 font-outfit mt-1">Experience</div>
            </div>
          </div>
        </div>

        {/* Bottom Teal Highlight Banner Pill + Contact Strip */}
        <div className="mt-8 sm:mt-10 flex flex-col items-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-[#00767E] hover:bg-[#006269] text-white font-bold text-sm sm:text-base lg:text-lg font-outfit shadow-lg shadow-[#00767E]/25 transition-all duration-300 hover:scale-[1.02]"
          >
            <span>
              Let&apos;s Create Strategies That Drive{' '}
              <span className="text-[#FFE033]">Real Growth.</span>
            </span>
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#082436]/80 font-outfit">
            <span className="inline-flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#007C84]" />
              <span>www.togethertechgroups.in</span>
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <a
              href="tel:+918608193695"
              className="inline-flex items-center gap-2 hover:text-[#007C84] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#007C84]" />
              <span>+91 8608193695</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
