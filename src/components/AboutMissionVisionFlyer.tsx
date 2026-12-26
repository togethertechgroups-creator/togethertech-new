'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Target } from 'lucide-react';

interface TearStrip {
  id: string;
  label: string;
  href: string;
  note: string;
}

const TEAR_STRIPS: TearStrip[] = [
  {
    id: 'web',
    label: 'Web Development',
    href: '/services/website-development',
    note: 'Fast Next.js & eCommerce platforms built cleanly from scratch.',
  },
  {
    id: 'software',
    label: 'Custom Software',
    href: '/services/software-development',
    note: 'Tailored ERP, CRM, and billing automation for daily operations.',
  },
  {
    id: 'branding',
    label: 'UI/UX & Branding',
    href: '/services/ui-ux-design',
    note: 'Memorable brand identities, Figma design systems & prototypes.',
  },
  {
    id: 'marketing',
    label: 'Digital Marketing',
    href: '/services/digital-marketing',
    note: 'High-ROAS Meta Ads, SEO & lead funnels that multiply revenue.',
  },
  {
    id: 'mobile',
    label: 'Mobile Apps',
    href: '/services/mobile-app-development',
    note: 'Native-feel Android & iOS applications engineered with Flutter.',
  },
  {
    id: 'seo',
    label: 'SEO & Growth',
    href: '/services/seo-services',
    note: 'Technical SEO & Google visibility engineered for long-term scale.',
  },
];

export default function AboutMissionVisionFlyer() {
  const [tornIdx, setTornIdx] = useState<number>(3);
  const activeStrip = TEAR_STRIPS[tornIdx];

  return (
    <section
      id="mission-vision-section"
      className="relative py-10 sm:py-12 lg:py-14 bg-white overflow-hidden select-none border-t border-slate-100"
    >
      {/* Subtle Pale Orange Geometric Watermark Rings on Clean White Background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 900 560"
        fill="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.07] text-[#F66818]"
      >
        <circle cx="80" cy="310" r="135" stroke="currentColor" strokeWidth="32" />
        <circle cx="80" cy="310" r="48" stroke="currentColor" strokeWidth="22" />
        <circle cx="835" cy="410" r="105" stroke="currentColor" strokeWidth="22" />
      </svg>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ===============================================================
            COMPACT CREAM TEAR-OFF PAPER FLYER
        =============================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* UPPER COMPACT SOLID CREAM PAPER FLYER BODY */}
          <div className="relative rounded-t-[24px] bg-[#FCEAD9] text-[#0A0A0A] border border-b-0 border-[#F66818]/20 px-6 sm:px-9 lg:px-11 pt-6 sm:pt-7 pb-5 sm:pb-6 shadow-[0_18px_45px_rgba(15,23,42,0.08)] overflow-hidden">
            {/* Organic Hand-Drawn Orange Ribbon Squiggle — Top Left */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 210"
              fill="none"
              className="pointer-events-none absolute -top-2 -left-2 w-20 sm:w-28 lg:w-32 h-auto text-[#F66818]"
            >
              <path
                d="M155 0 C142 36, 86 24, 66 56 C44 92, 92 132, 62 168 C42 192, 14 190, 0 194"
                stroke="currentColor"
                strokeWidth="6.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Organic Hand-Drawn Orange Loop Squiggle — Right Edge */}
            <svg
              aria-hidden="true"
              viewBox="0 0 110 170"
              fill="none"
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 -right-2 w-14 sm:w-20 h-auto text-[#F66818]"
            >
              <path
                d="M110 18 C58 26, 20 64, 24 102 C28 140, 68 156, 110 148"
                stroke="currentColor"
                strokeWidth="6.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Single-Line Two-Tone Display Headline */}
            <div className="relative z-10 text-center space-y-1">
              <h2 className="font-neogen font-black text-2xl sm:text-4xl lg:text-[44px] leading-tight tracking-[-0.025em] sm:whitespace-nowrap">
                <span className="text-[#F66818]">Our</span>{' '}
                <span className="text-[#0A0A0A]">Mission &amp;</span>{' '}
                <span className="text-[#F66818]">Vision</span>
              </h2>
              <p className="text-xs sm:text-[13px] font-semibold text-neutral-700/85 font-outfit">
                Take what your business needs — click any strip below to tear it off.
              </p>
            </div>

            {/* Compact Two-Column Mission & Vision Copy */}
            <div className="relative z-10 mt-5 pt-4 border-t border-dashed border-[#0A0A0A]/20 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7 text-left">
              {/* Mission */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#F66818]/15 text-[#F66818] flex items-center justify-center shrink-0">
                    <Compass className="w-3.5 h-3.5 stroke-[2.2]" />
                  </span>
                  <div>
                    <span className="block text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#F66818] font-outfit">
                      Our Mission
                    </span>
                    <h3 className="font-outfit font-extrabold text-sm sm:text-base text-[#0A0A0A] leading-tight">
                      Empowering Modern Businesses
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-neutral-700 font-outfit leading-relaxed">
                  Empowering startups and enterprises with fast websites, custom ERP/CRM software, and digital identities that automate billing and accelerate leads.
                </p>
              </div>

              {/* Vision */}
              <div className="space-y-1.5 md:border-l md:border-dashed md:border-[#0A0A0A]/20 md:pl-7">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-[#0A0A0A]/10 text-[#0A0A0A] flex items-center justify-center shrink-0">
                    <Target className="w-3.5 h-3.5 stroke-[2.2]" />
                  </span>
                  <div>
                    <span className="block text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#0A0A0A]/70 font-outfit">
                      Our Vision
                    </span>
                    <h3 className="font-outfit font-extrabold text-sm sm:text-base text-[#0A0A0A] leading-tight">
                      Global Engineering Standard
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-neutral-700 font-outfit leading-relaxed">
                  Becoming a trusted global tech partner known for full-stack web architectures, silky Flutter apps, and high-ROAS growth strategies.
                </p>
              </div>
            </div>
          </div>

          {/* LOWER COMPACT PERFORATED TEAR-OFF PAPER STRIPS ROW */}
          <div className="relative grid grid-cols-3 sm:grid-cols-6 pb-10 sm:pb-12">
            {TEAR_STRIPS.map((strip, idx) => {
              const isTorn = tornIdx === idx;
              const isFirst = idx === 0;
              const isLast = idx === TEAR_STRIPS.length - 1;

              return (
                <div
                  key={strip.id}
                  style={{ perspective: 700 }}
                  className="relative h-[126px] sm:h-[144px]"
                >
                  {/* Exposed White Perforated Cutout Space When Torn Off */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
                      isTorn ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <div className="w-full h-full border-t-2 border-dashed border-[#F66818]/35 bg-[#F66818]/[0.04]" />
                  </div>

                  {/* Interactive Perforated Paper Tab */}
                  <motion.button
                    type="button"
                    onClick={() => setTornIdx(idx)}
                    aria-pressed={isTorn}
                    initial={false}
                    animate={
                      isTorn
                        ? {
                            y: 34,
                            rotateZ: idx % 2 === 0 ? 6.5 : -6.5,
                            rotateX: 6,
                            scale: 1.02,
                            boxShadow: '0 18px 30px -8px rgba(15, 23, 42, 0.22)',
                          }
                        : {
                            y: 0,
                            rotateZ: 0,
                            rotateX: 0,
                            scale: 1,
                            boxShadow: '0 10px 20px -12px rgba(15, 23, 42, 0.14)',
                          }
                    }
                    whileHover={
                      isTorn
                        ? { y: 38, scale: 1.04 }
                        : {
                            y: 6,
                            rotateX: 10,
                            transition: { type: 'spring', stiffness: 260, damping: 18 },
                          }
                    }
                    transition={{ type: 'spring', stiffness: 230, damping: 20 }}
                    style={{ transformOrigin: '50% 0%' }}
                    className={`relative w-full h-full bg-[#FCEAD9] hover:bg-[#FFF3E6] text-[#0A0A0A] flex items-center justify-center cursor-pointer transition-colors border-t-2 border-dashed border-[#0A0A0A]/25 border-b border-[#F66818]/20 ${
                      isFirst && !isTorn ? 'border-l border-[#F66818]/20 rounded-bl-[20px]' : ''
                    } ${
                      isLast && !isTorn ? 'border-r border-[#F66818]/20 rounded-br-[20px]' : ''
                    } ${!isLast && !isTorn ? 'border-r border-dashed border-[#0A0A0A]/25' : ''} ${
                      isTorn ? 'z-30 rounded-[3px] border-t-0 border border-[#F66818]/25' : 'z-10'
                    }`}
                  >
                    {/* Serrated Perforation Sawtooth Edge Shown on Top When Torn Off */}
                    {isTorn && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-[5px] inset-x-0 h-[6px]"
                        style={{
                          backgroundImage:
                            'radial-gradient(circle at 5px 0px, transparent 3.5px, #FCEAD9 4px)',
                          backgroundSize: '10px 6px',
                          backgroundRepeat: 'repeat-x',
                        }}
                      />
                    )}

                    {/* Vertical Rotated Paper Strip Label */}
                    <span className="[writing-mode:vertical-rl] rotate-180 font-outfit font-bold text-[11px] sm:text-[13px] tracking-wide text-[#0A0A0A] px-1.5 py-2 whitespace-nowrap">
                      {strip.label}
                    </span>
                  </motion.button>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Compact Bottom Preview Caption + Orange Pill Link */}
        <div className="mt-2 flex flex-col items-center gap-3 text-center">
          <p className="text-xs sm:text-[13px] font-medium text-slate-600 font-outfit max-w-lg">
            <span className="font-extrabold text-slate-900">{activeStrip.label}:</span> {activeStrip.note}
          </p>

          <Link
            href={`/contact?service=${encodeURIComponent(activeStrip.label)}`}
            className="group inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-[#F66818] hover:bg-[#0A0A0A] text-white font-bold text-xs sm:text-sm font-outfit shadow-md shadow-[#F66818]/25 transition-all duration-300"
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
