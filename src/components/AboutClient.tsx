'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import AboutReasonsBoard from './AboutReasonsBoard';
import AboutMissionVisionFlyer from './AboutMissionVisionFlyer';
import AboutImpactWheel from './AboutImpactWheel';
import {
  ArrowRight,
  FileText,
  Plus,
  Lightbulb,
  TrendingUp,
  Headphones,
  ShieldCheck,
  HeartHandshake,
  Target,
  Briefcase,
  Users,
  Trophy,
  ChevronRight,
  Compass,
  Sparkles,
  CheckCircle2,
  Code2,
  Layers,
  Clock,
  ShieldAlert,
  ArrowUpRight,
  Star
} from 'lucide-react';

interface AboutClientProps {
  teamMembers?: any[];
}

export default function AboutClient({ teamMembers = [] }: AboutClientProps) {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#1540B7] selection:text-white">
      {/* =========================================================================
          1. HERO SECTION (Exact 3:1 Panoramic Cinematic "Rising Together" Banner)
      ========================================================================= */}
      <section className="relative w-full bg-[#020001] pt-[78px] md:pt-[86px] overflow-hidden border-b border-white/10">
        {/* Exact Native 2000x666 (3:1) Panoramic Stage on Tablet/Desktop */}
        <div className="relative w-full md:aspect-[2000/666] flex flex-col md:flex-row md:items-center">
          {/* Desktop/Tablet Full-Bleed Exact-Ratio Background Artwork */}
          <div className="hidden md:block absolute inset-0 z-0">
            <Image
              src="/images/about-hero-together.jpg"
              alt="Together Tech — Lifting Businesses Higher Together"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center select-none"
            />
            {/* Seamless Top Fade into Navbar Black Band + Soft Left Text Readability Wash */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#020001] to-transparent pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#020001]/85 via-[#020001]/35 via-45% to-transparent pointer-events-none"
            />
          </div>

          {/* Mobile Uncropped 3:1 Visual Banner */}
          <div className="relative w-full aspect-[2000/666] md:hidden">
            <Image
              src="/images/about-hero-together.jpg"
              alt="Together Tech — Lifting Businesses Higher Together"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center select-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#020001] to-transparent pointer-events-none"
            />
          </div>

          {/* Left Editorial Hero Typography & Executive CTAs */}
          <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full py-10 md:py-0">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-lg lg:max-w-[540px] space-y-4 lg:space-y-5 text-left"
            >
              {/* Single-Line Bold Editorial Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-[48px] xl:text-[56px] font-black tracking-tight leading-[1.06] text-white font-neogen sm:whitespace-nowrap">
                About{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF9D4D] via-[#F66818] to-[#FF7B2E]">
                  Together Tech
                </span>
              </h1>

              {/* Executive Subtitle */}
              <p className="text-sm sm:text-[15px] lg:text-base text-stone-300/90 font-normal leading-relaxed max-w-md lg:max-w-lg font-outfit">
                Turning bold concepts into scalable websites, custom software, and mobile products — partnering with you at every step to lift your business higher.
              </p>

              {/* Refined Dual Pill CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#F66818] hover:bg-[#FF7D34] text-white font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-[#F66818]/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] font-outfit"
                >
                  <span>Our Services</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white/[0.08] hover:bg-white text-white hover:text-slate-950 border border-white/20 hover:border-white font-semibold text-xs sm:text-sm tracking-wide backdrop-blur-md transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] font-outfit"
                >
                  <FileText className="w-4 h-4 text-[#FF8C42]" />
                  <span>Get a Quote</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. OUR STORY — 5 PINNED STICKY NOTES BOARD & VERIFIED STATS
      ========================================================================= */}
      <AboutReasonsBoard />

      {/* =========================================================================
          3. MISSION & VISION — INTERACTIVE ORANGE TEAR-OFF FLYER POSTER
      ========================================================================= */}
      <AboutMissionVisionFlyer />

      {/* =========================================================================
          4. ENGINEERED FOR REAL BUSINESS IMPACT — RADIAL FAN WHEEL UI
      ========================================================================= */}
      <AboutImpactWheel />

      {/* =========================================================================
          5. BOTTOM CALL TO ACTION
      ========================================================================= */}
      <section className="py-20 bg-gradient-to-br from-slate-950 via-slate-900 to-[#0B1D52] text-white relative overflow-hidden">
        {/* Subtle decorative glowing mesh */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#1540B7]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1540B7]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-6">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight font-neogen">
            Ready to Build Something Extraordinary Together?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-outfit">
            From high-converting web applications to custom ERP engines, we help you launch fast and scale sustainably.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#1540B7] hover:bg-[#0F3296] text-white font-bold text-sm tracking-wide shadow-xl shadow-[#1540B7]/30 transition-all hover:scale-105 active:scale-95 font-outfit"
            >
              <span>Get Free Project Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/packages"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm tracking-wide backdrop-blur-sm transition-all hover:scale-105 active:scale-95"
            >
              <span>View Packages</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
