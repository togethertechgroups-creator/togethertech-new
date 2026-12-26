'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  Smartphone,
  TrendingUp,
  RotateCcw,
} from 'lucide-react';

interface WhatWeDoSlide {
  id: string;
  number: string;
  line1: string;
  highlight: string;
  line3: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  imageClass: string;
  icon: React.ComponentType<{ className?: string }>;
  stickerBg: string;
  circleBg: string;
  ringStroke: string;
  badgeGradient: string;
  badgeShadow: string;
  numberColor: string;
  lineColor: string;
  activeDotBg: string;
}

const SLIDES: WhatWeDoSlide[] = [
  {
    id: 'websites',
    number: '01',
    line1: 'Custom',
    highlight: 'Web',
    line3: 'Platforms',
    description:
      'High-speed Next.js websites, eCommerce stores, and corporate portals built cleanly from scratch — zero bloated templates.',
    ctaLabel: 'Explore Websites',
    ctaHref: '/services/website-development',
    image: '/images/what-we-do-web.png',
    imageAlt: 'Custom eCommerce laptop and mobile website showcase built by Together Tech',
    imageClass: 'w-full max-w-[660px] lg:max-w-[680px] xl:max-w-[740px]',
    icon: Code2,
    stickerBg: 'bg-[#00875A]',
    circleBg: 'bg-[#00875A]',
    ringStroke: '#00875A',
    badgeGradient: 'from-[#18B878] via-[#00875A] to-[#005E3E]',
    badgeShadow: 'shadow-[0_14px_28px_rgba(0,135,90,0.34)]',
    numberColor: 'text-[#00875A]',
    lineColor: 'bg-[#00875A]/35',
    activeDotBg: 'bg-[#00875A]',
  },
  {
    id: 'software',
    number: '02',
    line1: 'Smart',
    highlight: 'Software',
    line3: 'Systems',
    description:
      'Tailored ERP, CRM, GST billing portals, and cloud automation dashboards engineered around your exact daily operations.',
    ctaLabel: 'Explore Software',
    ctaHref: '/services/software-development',
    image: '/images/services/software-showcase-v2.png',
    imageAlt: 'Custom CRM, ERP, and project management software showcase',
    imageClass: 'w-full max-w-[540px] lg:max-w-[560px] xl:max-w-[610px]',
    icon: Database,
    stickerBg: 'bg-[#1540B7]',
    circleBg: 'bg-[#1540B7]',
    ringStroke: '#1540B7',
    badgeGradient: 'from-[#3B6AF0] via-[#1540B7] to-[#0C297D]',
    badgeShadow: 'shadow-[0_14px_28px_rgba(21,64,183,0.34)]',
    numberColor: 'text-[#1540B7]',
    lineColor: 'bg-[#1540B7]/35',
    activeDotBg: 'bg-[#1540B7]',
  },
  {
    id: 'mobile-apps',
    number: '03',
    line1: 'Flutter',
    highlight: 'Mobile',
    line3: 'Apps',
    description:
      'Native-feel Android and iOS mobile applications delivering silky 60 FPS UX, instant push alerts, and seamless API sync.',
    ctaLabel: 'Explore Mobile Apps',
    ctaHref: '/services/mobile-app-development',
    image: '/images/services/mobile-showcase.png',
    imageAlt: 'Flutter Android and iOS mobile applications showcase',
    imageClass: 'w-full max-w-[440px] lg:max-w-[470px] xl:max-w-[500px]',
    icon: Smartphone,
    stickerBg: 'bg-[#00875A]',
    circleBg: 'bg-[#00875A]',
    ringStroke: '#00875A',
    badgeGradient: 'from-[#18B878] via-[#00875A] to-[#005E3E]',
    badgeShadow: 'shadow-[0_14px_28px_rgba(0,135,90,0.34)]',
    numberColor: 'text-[#00875A]',
    lineColor: 'bg-[#00875A]/35',
    activeDotBg: 'bg-[#00875A]',
  },
  {
    id: 'growth',
    number: '04',
    line1: 'Growth',
    highlight: '& Scale',
    line3: 'Partner',
    description:
      'From pixel-perfect Figma UI/UX and branding to SEO, Meta Ads, and dedicated long-term engineering support across India.',
    ctaLabel: 'Start Your Project',
    ctaHref: '/contact',
    image: '/images/what-we-do-growth-robot.png',
    imageAlt: 'Together Tech 3D coding robot representing full-stack engineering and growth',
    imageClass: 'w-full max-w-[390px] lg:max-w-[430px] xl:max-w-[460px]',
    icon: TrendingUp,
    stickerBg: 'bg-[#00875A]',
    circleBg: 'bg-[#00875A]',
    ringStroke: '#00875A',
    badgeGradient: 'from-[#18B878] via-[#00875A] to-[#005E3E]',
    badgeShadow: 'shadow-[0_14px_28px_rgba(0,135,90,0.34)]',
    numberColor: 'text-[#00875A]',
    lineColor: 'bg-[#00875A]/35',
    activeDotBg: 'bg-[#00875A]',
  },
];

const TOTAL_SLIDES = SLIDES.length + 1; // 0 = "What we Do?" Cover, 1..4 = Visual Showcase Slides

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 72 : -72,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -72 : 72,
    opacity: 0,
  }),
};

export default function WhatWeDoShowcase() {
  const [[activeSlide, direction], setSlideState] = useState<[number, number]>([0, 1]);

  const goTo = (nextIndex: number) => {
    const bounded = ((nextIndex % TOTAL_SLIDES) + TOTAL_SLIDES) % TOTAL_SLIDES;
    const dir = nextIndex > activeSlide ? 1 : -1;
    setSlideState([bounded, dir]);
  };

  const handleNext = () => goTo(activeSlide + 1);
  const handlePrev = () => goTo(activeSlide - 1);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  const currentDetail = activeSlide > 0 ? SLIDES[activeSlide - 1] : null;
  const activeDotColor = currentDetail ? currentDetail.activeDotBg : 'bg-[#00875A]';

  return (
    <section
      id="what-we-do-section"
      className="relative bg-[#FEFBF6] text-black overflow-hidden border-y border-stone-200/70 select-none"
    >
      {/* Signature Top-Left Emerald Asterisk */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-10 sm:-top-16 sm:-left-12 w-36 h-36 sm:w-52 sm:h-52 lg:w-64 lg:h-64 text-[#00875A] z-0"
      >
        <svg viewBox="0 0 200 200" fill="currentColor" className="w-full h-full">
          <g transform="translate(100 100)">
            <rect x="-18" y="-92" width="36" height="184" rx="2" transform="rotate(14)" />
            <rect x="-18" y="-92" width="36" height="184" rx="2" transform="rotate(74)" />
            <rect x="-18" y="-92" width="36" height="184" rx="2" transform="rotate(134)" />
          </g>
        </svg>
      </div>

      <div
        className={`relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-16 sm:pt-20 lg:pt-24 ${
          activeSlide === 0 ? 'pb-0' : 'pb-10 sm:pb-12'
        }`}
      >
        <div className="min-h-[520px] sm:min-h-[560px] lg:min-h-[600px] flex flex-col justify-between">
          {/* Interactive Swipeable Stage */}
          <AnimatePresence mode="wait" custom={direction}>
            {activeSlide === 0 ? (
              <motion.div
                key="cover-what-we-do"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={handleDragEnd}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end flex-1 cursor-grab active:cursor-grabbing"
              >
                {/* Left Editorial Typography + Black Swipe Pill + Minimal Progress Dots */}
                <div className="lg:col-span-6 text-left self-center pt-4 sm:pt-8 lg:pt-2 pb-4 lg:pb-16 lg:pl-6 space-y-8 sm:space-y-10">
                  <h2 className="font-outfit font-bold tracking-[-0.03em] leading-[1.0] text-black">
                    <span className="block text-6xl sm:text-7xl lg:text-[98px] xl:text-[108px]">
                      What
                    </span>
                    <span className="inline-block -rotate-[4deg] bg-[#00875A] text-white px-5 sm:px-7 py-1 sm:py-1.5 my-2.5 sm:my-3.5 text-6xl sm:text-7xl lg:text-[98px] xl:text-[108px] leading-[0.94] shadow-sm">
                      we
                    </span>
                    <span className="block text-6xl sm:text-7xl lg:text-[98px] xl:text-[108px]">
                      Do ?
                    </span>
                  </h2>

                  <div className="flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="group inline-flex items-center gap-2.5 bg-black hover:bg-[#00875A] text-white font-semibold font-outfit text-base sm:text-lg px-7 sm:px-8 py-3 sm:py-3.5 rounded-full shadow-lg shadow-black/15 transition-all duration-300 hover:scale-[1.04] active:scale-95 cursor-pointer"
                    >
                      <span>Swipe</span>
                      <ChevronRight className="w-5 h-5 stroke-[2.75] transition-transform duration-300 group-hover:translate-x-1" />
                    </button>

                    {/* Clean Inline Slide Indicators */}
                    <div className="flex items-center gap-2">
                      {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => goTo(idx)}
                          aria-label={idx === 0 ? 'Cover slide: What we Do?' : `Slide ${idx}`}
                          className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                            idx === activeSlide
                              ? 'w-8 bg-[#00875A]'
                              : 'w-2.5 bg-stone-300 hover:bg-stone-400'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right 3D Thinking Robot Artwork (Flush-Grounded on Section Floor) */}
                <div className="lg:col-span-6 flex items-end justify-center lg:justify-end self-end">
                  <motion.img
                    src="/images/what-we-do-robot.png"
                    alt="Thinking 3D Together Tech robot assistant"
                    draggable={false}
                    animate={{ scale: [1, 1.018, 1], rotate: [0, -0.8, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ transformOrigin: 'bottom center' }}
                    className="block w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[470px] xl:max-w-[520px] h-auto object-contain object-bottom pointer-events-none"
                  />
                </div>
              </motion.div>
            ) : currentDetail ? (
              <motion.div
                key={currentDetail.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={handleDragEnd}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-4 items-center flex-1 cursor-grab active:cursor-grabbing py-2 sm:py-4"
              >
                {/* Left Stacked Editorial Headline + Copy + Dual Pill CTAs */}
                <div className="lg:col-span-5 text-left lg:pl-6 space-y-6 sm:space-y-7 relative z-20">
                  <div
                    className={`flex items-center gap-3 text-xs sm:text-sm font-black font-neogen tracking-widest ${currentDetail.numberColor}`}
                  >
                    <span>{currentDetail.number}</span>
                    <span className={`h-[1.5px] w-10 ${currentDetail.lineColor}`} />
                    <span className="text-slate-400">0{SLIDES.length}</span>
                  </div>

                  <h3 className="font-outfit font-extrabold tracking-[-0.03em] leading-[1.0] text-black">
                    <span className="block text-5xl sm:text-6xl lg:text-[70px] xl:text-[78px]">
                      {currentDetail.line1}
                    </span>
                    <span
                      className={`inline-block -rotate-[3deg] ${currentDetail.stickerBg} text-white px-4 sm:px-6 py-1 my-2 text-5xl sm:text-6xl lg:text-[70px] xl:text-[78px] leading-[0.94] shadow-sm`}
                    >
                      {currentDetail.highlight}
                    </span>
                    <span className="block text-5xl sm:text-6xl lg:text-[70px] xl:text-[78px]">
                      {currentDetail.line3}
                    </span>
                  </h3>

                  <p className="text-sm sm:text-[15px] text-slate-600 font-outfit leading-relaxed max-w-[430px]">
                    {currentDetail.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3.5 pt-1">
                    <Link
                      href={currentDetail.ctaHref}
                      className="group inline-flex items-center gap-2.5 bg-black hover:bg-[#00875A] text-white font-bold font-outfit text-xs sm:text-[13px] uppercase tracking-wider px-6 sm:px-7 py-3.5 rounded-full shadow-lg shadow-black/15 transition-all duration-300 hover:scale-[1.03]"
                    >
                      <span>{currentDetail.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={activeSlide === TOTAL_SLIDES - 1 ? () => goTo(0) : handleNext}
                      className="inline-flex items-center gap-2 bg-white hover:bg-stone-50 text-slate-900 border border-stone-300/90 font-semibold font-outfit text-xs sm:text-sm px-5 sm:px-6 py-3.5 rounded-full shadow-sm transition-all hover:border-slate-400 cursor-pointer"
                    >
                      {activeSlide === TOTAL_SLIDES - 1 ? (
                        <>
                          <RotateCcw className="w-4 h-4" />
                          <span>Back to Cover</span>
                        </>
                      ) : (
                        <>
                          <span>Swipe Next</span>
                          <ChevronRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Right Editorial Floating 3D Mockup Stage (Exact Reference Composition) */}
                <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-end min-h-[300px] sm:min-h-[420px] lg:min-h-[470px]">
                  {/* Decorative Solid Accent Circle behind Upper-Right */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className={`pointer-events-none absolute -top-2 sm:top-0 right-4 sm:right-8 lg:right-4 w-48 h-48 sm:w-64 sm:h-64 lg:w-[290px] lg:h-[290px] rounded-full ${currentDetail.circleBg} z-0`}
                  />

                  {/* Decorative Thin Orbital Ellipse Sweeping Behind Mockup */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 760 360"
                    fill="none"
                    className="pointer-events-none absolute inset-0 m-auto w-[105%] max-w-[740px] h-auto z-[1]"
                  >
                    <ellipse
                      cx="380"
                      cy="185"
                      rx="345"
                      ry="108"
                      transform="rotate(-14 380 185)"
                      stroke={currentDetail.ringStroke}
                      strokeOpacity="0.34"
                      strokeWidth="1.6"
                    />
                  </svg>

                  {/* Floating 3D Glossy Accent Tile Badge (Top-Left of Device) */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ scale: 0.7, opacity: 0, rotate: -20 }}
                    animate={{ scale: 1, opacity: 1, rotate: -12, y: [0, -7, 0] }}
                    transition={{
                      scale: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                      opacity: { duration: 0.35 },
                      rotate: { duration: 0.45 },
                      y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className={`pointer-events-none absolute top-4 left-4 sm:top-8 sm:left-10 lg:top-10 lg:left-6 z-20 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${currentDetail.badgeGradient} ${currentDetail.badgeShadow} ring-1 ring-white/30 flex items-center justify-center text-white`}
                  >
                    <span className="pointer-events-none absolute inset-[2px] rounded-[14px] bg-gradient-to-b from-white/30 via-transparent to-transparent" />
                    <currentDetail.icon className="relative z-10 w-6 h-6 sm:w-7 sm:h-7 stroke-[2.4]" />
                  </motion.div>

                  {/* Soft Grounded Studio Contact Shadow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 w-[82%] h-12 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0.18)_0%,rgba(15,23,42,0.06)_48%,transparent_75%)] blur-md z-[2]"
                  />

                  {/* Hero Transparent PNG Device / 3D Visual Mockup */}
                  <motion.img
                    src={currentDetail.image}
                    alt={currentDetail.imageAlt}
                    draggable={false}
                    initial={{ opacity: 0, y: 18, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className={`relative z-10 h-auto object-contain pointer-events-none drop-shadow-[0_18px_26px_rgba(15,23,42,0.13)] ${currentDetail.imageClass}`}
                  />
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Clean Borderless Bottom Swipe Controls (Detail Slides 1-4) */}
          {activeSlide > 0 && (
            <div className="relative z-20 mt-6 sm:mt-8 pt-2 flex items-center justify-between gap-4 lg:pl-6">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous slide"
                  className="w-10 h-10 rounded-full bg-white hover:bg-black text-slate-700 hover:text-white border border-stone-200/90 flex items-center justify-center transition-all cursor-pointer shadow-sm"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next slide"
                  className="w-10 h-10 rounded-full bg-black hover:bg-[#00875A] text-white flex items-center justify-center transition-all cursor-pointer shadow-sm"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={idx === 0 ? 'Cover slide: What we Do?' : `Slide ${idx}`}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeSlide
                        ? `w-8 ${activeDotColor}`
                        : 'w-2.5 bg-stone-300/90 hover:bg-stone-400'
                    }`}
                  />
                ))}
              </div>

              <span className="text-xs sm:text-sm font-bold text-slate-500 font-outfit tracking-wider">
                0{activeSlide} / 0{SLIDES.length}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
