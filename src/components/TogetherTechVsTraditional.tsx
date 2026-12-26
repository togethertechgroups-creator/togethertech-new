'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { Zap, Coins, Target, Clock } from 'lucide-react';

const TOGETHER_TECH_POINTS = [
  {
    label: 'FASTER DELIVERY',
    Icon: Zap,
  },
  {
    label: 'TRANSPARENT COST',
    Icon: Coins,
  },
  {
    label: 'CUSTOM SCALABLE CODE',
    Icon: Target,
  },
];

const TRADITIONAL_POINTS = [
  {
    label: 'SLOWER DELIVERY',
    Icon: Clock,
  },
  {
    label: 'HIGHER COST',
    Icon: Coins,
  },
  {
    label: 'GENERIC TEMPLATES',
    Icon: Target,
  },
];

function ComparisonCards({
  leftCardOpacity,
  leftCardX,
  leftCardY,
  rightCardOpacity,
  rightCardX,
  rightCardY,
  footerOpacity,
  footerY,
}: {
  leftCardOpacity: MotionValue<number>;
  leftCardX: MotionValue<number>;
  leftCardY: MotionValue<number>;
  rightCardOpacity: MotionValue<number>;
  rightCardX: MotionValue<number>;
  rightCardY: MotionValue<number>;
  footerOpacity: MotionValue<number>;
  footerY: MotionValue<number>;
}) {
  return (
    <div className="relative z-20 max-w-[860px] w-full mx-auto px-5 sm:px-6 -mt-2 md:-mt-10 lg:-mt-14 xl:-mt-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
        {/* Left Card: TOGETHER TECH (Brand Vibrant Orange #F66818) */}
        <motion.div
          style={{ opacity: leftCardOpacity, x: leftCardX, y: leftCardY }}
          className="rounded-2xl bg-gradient-to-br from-[#FF7B2E] via-[#F66818] to-[#D44E06] text-white px-6 sm:px-7 py-4 sm:py-5 shadow-[0_20px_46px_rgba(246,104,24,0.28)] border border-[#FF914D]/45"
        >
          <h3 className="text-center text-lg sm:text-[22px] font-bold tracking-[0.06em] uppercase font-outfit mb-2.5 sm:mb-3">
            TOGETHER TECH
          </h3>

          <div className="divide-y divide-white/25">
            {TOGETHER_TECH_POINTS.map(({ label, Icon }) => (
              <div
                key={label}
                className="flex items-center gap-4 py-2.5 sm:py-3 first:pt-1.5 last:pb-0.5"
              >
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/20 shadow-inner ring-1 ring-white/25 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-white stroke-[2.2]" />
                </span>
                <span className="text-xs sm:text-[14px] font-bold tracking-[0.06em] uppercase font-outfit text-white">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Card: TRADITIONAL (Clean Matte Gray) */}
        <motion.div
          style={{ opacity: rightCardOpacity, x: rightCardX, y: rightCardY }}
          className="rounded-2xl bg-gradient-to-br from-[#F2F1EF] via-[#EAE9E7] to-[#E3E2E0] text-[#1D1D1D] px-6 sm:px-7 py-4 sm:py-5 shadow-[0_20px_42px_rgba(15,23,42,0.08)] border border-black/[0.08]"
        >
          <h3 className="text-center text-lg sm:text-[22px] font-bold tracking-[0.06em] uppercase font-outfit text-[#1D1D1D] mb-2.5 sm:mb-3">
            TRADITIONAL
          </h3>

          <div className="divide-y divide-black/15">
            {TRADITIONAL_POINTS.map(({ label, Icon }) => (
              <div
                key={label}
                className="flex items-center gap-4 py-2.5 sm:py-3 first:pt-1.5 last:pb-0.5"
              >
                <span className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 sm:w-[26px] sm:h-[26px] text-[#222222] stroke-[1.9]" />
                </span>
                <span className="text-xs sm:text-[14px] font-bold tracking-[0.06em] uppercase font-outfit text-[#1D1D1D]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Orange Rule + Tagline */}
      <motion.div
        style={{ opacity: footerOpacity, y: footerY }}
        className="mt-4 sm:mt-5 text-center"
      >
        <div
          aria-hidden="true"
          className="mx-auto mb-2 h-[3px] w-10 bg-[#F66818] rounded-full"
        />
        <p className="text-[11px] sm:text-xs lg:text-[13px] font-medium tracking-[0.26em] uppercase text-neutral-900 font-outfit">
          SMARTER ENGINEERING. BETTER RESULTS.
        </p>
      </motion.div>
    </div>
  );
}

/** Desktop & Tablet Sticky Scroll-to-Touch Cinema */
function DesktopScrollTouchStage() {
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 35%', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
  });

  // 1. Two hands glide smoothly inward from left & right edges until fingertips touch at 0.50
  const leftHandX = useTransform(smooth, [0, 0.5], ['-38%', '0.35%']);
  const rightHandX = useTransform(smooth, [0, 0.5], ['38%', '-0.35%']);

  // Subtle decorative background rings breathing into place as hands approach
  const leftRingX = useTransform(smooth, [0, 0.5], [-36, 0]);
  const rightRingX = useTransform(smooth, [0, 0.5], [36, 0]);

  // Subtle prompt before touch that fades away right before contact
  const hintOpacity = useTransform(smooth, [0, 0.25, 0.42], [0.85, 0.7, 0]);

  // 2. Contact energy spark & ripple right at fingertip touchpoint (0.47 -> 0.56)
  const sparkOpacity = useTransform(smooth, [0.45, 0.51, 0.62, 0.8], [0, 1, 0.55, 0.28]);
  const sparkScale = useTransform(smooth, [0.45, 0.52, 0.68], [0.25, 1.35, 1.0]);
  const ringRippleOpacity = useTransform(smooth, [0.47, 0.52, 0.64], [0, 0.85, 0]);
  const ringRippleScale = useTransform(smooth, [0.47, 0.64], [0.2, 2.6]);

  // 3. Section headline + cards + tagline reveal right AFTER fingers touch (0.50 -> 0.72)
  const headlineOpacity = useTransform(smooth, [0.5, 0.66], [0, 1]);
  const headlineY = useTransform(smooth, [0.5, 0.66], [-26, 0]);

  const leftCardOpacity = useTransform(smooth, [0.53, 0.7], [0, 1]);
  const leftCardX = useTransform(smooth, [0.53, 0.7], [-24, 0]);
  const leftCardY = useTransform(smooth, [0.53, 0.7], [38, 0]);

  const rightCardOpacity = useTransform(smooth, [0.55, 0.72], [0, 1]);
  const rightCardX = useTransform(smooth, [0.55, 0.72], [24, 0]);
  const rightCardY = useTransform(smooth, [0.55, 0.72], [38, 0]);

  const footerOpacity = useTransform(smooth, [0.6, 0.75], [0, 1]);
  const footerY = useTransform(smooth, [0.6, 0.75], [16, 0]);

  return (
    <div ref={trackRef} className="hidden md:block relative h-[220vh]">
      <div className="sticky top-0 h-screen flex flex-col justify-start overflow-hidden bg-[#FDF8F4] pt-[104px] lg:pt-[110px] pb-4 border-t border-stone-200/70">
        {/* Decorative Side Rings Matching Reference Artwork */}
        <motion.div
          aria-hidden="true"
          style={{ x: leftRingX }}
          className="pointer-events-none absolute -left-[220px] lg:-left-[240px] top-1/2 -translate-y-1/2 w-[420px] h-[420px] lg:w-[500px] lg:h-[500px] rounded-full border-[38px] lg:border-[46px] border-[#F66818]/25 z-0"
        />
        <motion.div
          aria-hidden="true"
          style={{ x: rightRingX }}
          className="pointer-events-none absolute -right-[220px] lg:-right-[240px] top-1/2 -translate-y-1/2 w-[420px] h-[420px] lg:w-[500px] lg:h-[500px] rounded-full border-[38px] lg:border-[46px] border-[#E8E2DC]/80 z-0"
        />

        {/* Subtle Pre-Touch Scroll Cue */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="pointer-events-none absolute top-[124px] inset-x-0 flex justify-center z-20"
        >
          <span className="text-[11px] font-bold tracking-[0.28em] uppercase text-[#F66818]/85 font-outfit">
            Scroll to connect
          </span>
        </motion.div>

        {/* Centered Vertical Stack Below Navbar Safe Zone */}
        <div className="relative z-10 flex-1 flex flex-col justify-center w-full">
          {/* Top Editorial Serif Headline (Reveals on Touch) */}
          <motion.div
            style={{ opacity: headlineOpacity, y: headlineY }}
            className="relative z-20 max-w-6xl mx-auto px-6 text-center"
          >
            <h2 className="font-playfair font-bold tracking-[-0.02em] leading-[1.06] text-3xl lg:text-[42px] xl:text-[50px]">
              <span className="text-[#F66818]">Together Tech</span>{' '}
              <span className="text-[0.58em] font-semibold tracking-wide text-neutral-950 align-baseline">
                VS
              </span>{' '}
              <span className="text-neutral-950">Traditional</span>{' '}
              <span className="italic text-[#F66818]">Agencies</span>
            </h2>

            <p className="mt-1.5 text-[11px] lg:text-xs font-medium tracking-[0.26em] uppercase text-neutral-900 font-outfit">
              SAME GOAL. SMARTER ENGINEERING.
            </p>

            <div
              aria-hidden="true"
              className="mx-auto mt-2.5 h-[3px] w-14 bg-[#F66818] rounded-full"
            />
          </motion.div>

          {/* Scroll-Scrubbed Two Hands Approaching & Touching in Exact Center */}
          <div className="relative z-10 w-full flex items-center justify-center pointer-events-none select-none -mt-2 lg:-mt-4">
            <div className="relative flex items-center w-full">
              {/* Left Robotic Hand (Glides from Left -> Center; LED joints shifted to #F66818 orange) */}
              <motion.div
                style={{ x: leftHandX }}
                className="w-[50.5%] shrink-0 will-change-transform"
              >
                <img
                  src="/images/hand-robot-left.png"
                  alt="Robotic hand reaching from the left"
                  draggable={false}
                  style={{ filter: 'hue-rotate(22deg) saturate(1.15)' }}
                  className="w-full h-auto block object-contain"
                />
              </motion.div>

              {/* Right Human Hand (Glides from Right -> Center) */}
              <motion.div
                style={{ x: rightHandX }}
                className="w-[49.5%] shrink-0 will-change-transform"
              >
                <img
                  src="/images/hand-human-right.png"
                  alt="Human hand reaching from the right"
                  draggable={false}
                  className="w-full h-auto block object-contain"
                />
              </motion.div>

              {/* Contact Point Energy Glow & Ripple (Exact Fingertip Coordinate: 50.5%, 29.7%) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[50.5%] top-[29.7%] -translate-x-1/2 -translate-y-1/2 z-30"
              >
                <motion.div
                  style={{ opacity: sparkOpacity, scale: sparkScale }}
                  className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.96)_0%,rgba(246,104,24,0.72)_38%,rgba(246,104,24,0)_74%)] blur-[2px]"
                />
                <motion.div
                  style={{ opacity: ringRippleOpacity, scale: ringRippleScale }}
                  className="absolute inset-0 m-auto w-14 h-14 rounded-full border-2 border-[#F66818]/75"
                />
              </div>
            </div>
          </div>

          {/* Comparison Cards + Footer Tagline (Reveals on Touch) */}
          <ComparisonCards
            leftCardOpacity={leftCardOpacity}
            leftCardX={leftCardX}
            leftCardY={leftCardY}
            rightCardOpacity={rightCardOpacity}
            rightCardX={rightCardX}
            rightCardY={rightCardY}
            footerOpacity={footerOpacity}
            footerY={footerY}
          />
        </div>
      </div>
    </div>
  );
}

/** Mobile Scroll-to-Touch Stage (Natural Flow, Zero Sticky Clipping) */
function MobileScrollTouchStage() {
  const mobileRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: mobileRef,
    offset: ['start 85%', 'center 48%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });

  const leftHandX = useTransform(smooth, [0, 0.72], ['-34%', '0.35%']);
  const rightHandX = useTransform(smooth, [0, 0.72], ['34%', '-0.35%']);

  const sparkOpacity = useTransform(smooth, [0.64, 0.76, 1], [0, 1, 0.35]);
  const sparkScale = useTransform(smooth, [0.64, 0.78, 1], [0.3, 1.3, 1]);

  const headlineOpacity = useTransform(smooth, [0.65, 0.9], [0, 1]);
  const headlineY = useTransform(smooth, [0.65, 0.9], [-16, 0]);

  const leftCardOpacity = useTransform(smooth, [0.68, 0.95], [0, 1]);
  const leftCardX = useTransform(smooth, [0.68, 0.95], [-16, 0]);
  const leftCardY = useTransform(smooth, [0.68, 0.95], [24, 0]);

  const rightCardOpacity = useTransform(smooth, [0.72, 1], [0, 1]);
  const rightCardX = useTransform(smooth, [0.72, 1], [16, 0]);
  const rightCardY = useTransform(smooth, [0.72, 1], [24, 0]);

  const footerOpacity = useTransform(smooth, [0.78, 1], [0, 1]);
  const footerY = useTransform(smooth, [0.78, 1], [12, 0]);

  return (
    <div
      ref={mobileRef}
      className="md:hidden relative bg-[#FDF8F4] overflow-hidden py-14 border-t border-stone-200/70"
    >
      {/* Decorative Side Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[120px] top-28 w-[220px] h-[220px] rounded-full border-[24px] border-[#F66818]/25 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[120px] top-28 w-[220px] h-[220px] rounded-full border-[24px] border-[#E8E2DC]/80 z-0"
      />

      {/* Top Headline */}
      <motion.div
        style={{ opacity: headlineOpacity, y: headlineY }}
        className="relative z-20 px-4 text-center mb-5"
      >
        <h2 className="font-playfair font-bold tracking-[-0.02em] leading-[1.1] text-3xl sm:text-4xl">
          <span className="text-[#F66818]">Together Tech</span>{' '}
          <span className="text-[0.6em] font-semibold text-neutral-950">VS</span>{' '}
          <span className="text-neutral-950">Traditional</span>{' '}
          <span className="italic text-[#F66818]">Agencies</span>
        </h2>

        <p className="mt-2 text-[10px] sm:text-xs font-medium tracking-[0.22em] uppercase text-neutral-900 font-outfit">
          SAME GOAL. SMARTER ENGINEERING.
        </p>

        <div
          aria-hidden="true"
          className="mx-auto mt-3 h-[3px] w-12 bg-[#F66818] rounded-full"
        />
      </motion.div>

      {/* Reaching Hands */}
      <div className="relative z-10 w-full flex items-center pointer-events-none select-none my-4">
        <motion.div style={{ x: leftHandX }} className="w-[50.5%] shrink-0">
          <img
            src="/images/hand-robot-left.png"
            alt="Robotic hand reaching from the left"
            draggable={false}
            style={{ filter: 'hue-rotate(22deg) saturate(1.15)' }}
            className="w-full h-auto block object-contain"
          />
        </motion.div>
        <motion.div style={{ x: rightHandX }} className="w-[49.5%] shrink-0">
          <img
            src="/images/hand-human-right.png"
            alt="Human hand reaching from the right"
            draggable={false}
            className="w-full h-auto block object-contain"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[50.5%] top-[29.7%] -translate-x-1/2 -translate-y-1/2 z-30"
        >
          <motion.div
            style={{ opacity: sparkOpacity, scale: sparkScale }}
            className="w-12 h-12 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.96)_0%,rgba(246,104,24,0.72)_40%,rgba(246,104,24,0)_74%)] blur-[2px]"
          />
        </div>
      </div>

      {/* Cards + Footer */}
      <ComparisonCards
        leftCardOpacity={leftCardOpacity}
        leftCardX={leftCardX}
        leftCardY={leftCardY}
        rightCardOpacity={rightCardOpacity}
        rightCardX={rightCardX}
        rightCardY={rightCardY}
        footerOpacity={footerOpacity}
        footerY={footerY}
      />
    </div>
  );
}

export default function TogetherTechVsTraditional() {
  return (
    <section id="togethertech-vs-traditional" className="relative bg-[#FDF8F4] text-neutral-950">
      <DesktopScrollTouchStage />
      <MobileScrollTouchStage />
    </section>
  );
}
