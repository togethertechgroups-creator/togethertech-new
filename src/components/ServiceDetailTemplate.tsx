'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Mail,
  MessageCircle,
  Phone,
  Plus,
} from 'lucide-react';

export interface ServiceDetailData {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
}

export interface RelatedServiceLink {
  slug: string;
  title: string;
  shortDescription: string;
}

interface ServiceDetailTemplateProps {
  service: ServiceDetailData;
  websiteTypes?: Array<{ name: string; desc: string }>;
  processSteps: Array<{ title: string; desc: string }>;
  faqs: Array<{ q: string; a: string }>;
  relatedServices: RelatedServiceLink[];
}

/**
 * Splits any service title into 2-3 balanced lines with bold + light + bold
 * typographic contrast matching the signature sculptural emerald hero poster.
 */
function splitHeroTitle(title: string): Array<{ text: string; weight: 'bold' | 'light' }> {
  const clean = title.trim();
  const words = clean.split(/\s+/);

  if (words.length <= 1) {
    return [{ text: `${clean}.`, weight: 'bold' }];
  }
  if (words.length === 2) {
    return [
      { text: words[0], weight: 'bold' },
      { text: `${words[1]}.`, weight: 'light' },
    ];
  }
  if (words.length === 3) {
    return [
      { text: words[0], weight: 'bold' },
      { text: words[1], weight: 'light' },
      { text: `${words[2]}.`, weight: 'bold' },
    ];
  }

  const mid = Math.ceil(words.length / 2);
  return [
    { text: words.slice(0, mid - 1).join(' '), weight: 'bold' },
    { text: words[mid - 1], weight: 'light' },
    { text: `${words.slice(mid).join(' ')}.`, weight: 'bold' },
  ];
}

const InstagramBadge = () => (
  <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shadow-sm">
    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 3.675a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
    </svg>
  </span>
);

const FacebookBadge = () => (
  <span className="w-6 h-6 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-sm">
    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.378 14.192 5 15.115 5H18V0h-3.808C10.596 0 9 1.583 9 4.615V8z" />
    </svg>
  </span>
);

const LinkedinBadge = () => (
  <span className="w-6 h-6 rounded-full bg-[#0A66C2] text-white flex items-center justify-center shadow-sm">
    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.1c.5-1 1.9-2.2 3.9-2.2 4.2 0 5 2.7 5 6.3V24h-4v-7.7c0-1.8 0-4.2-2.6-4.2s-3 2-3 4.1V24h-4V8z" />
    </svg>
  </span>
);

const YoutubeBadge = () => (
  <span className="w-6 h-6 rounded-full bg-[#FF0000] text-white flex items-center justify-center shadow-sm">
    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
    </svg>
  </span>
);

export default function ServiceDetailTemplate({
  service,
  websiteTypes,
  processSteps,
  faqs,
  relatedServices,
}: ServiceDetailTemplateProps) {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const titleLines = splitHeroTitle(service.title);
  const whatsappText = encodeURIComponent(
    `Hi Together Tech Groups, I need details about ${service.title}. Please contact me.`
  );

  return (
    <div className="bg-white text-slate-900 min-h-screen">
      {/* ====================================================================
          HERO — SIGNATURE PURE-WHITE + SCULPTURAL FOREST-EMERALD L-SHAPE + 3D ROBOT
         ==================================================================== */}
      <section className="relative bg-white pt-28 sm:pt-32 lg:pt-36 pb-10 sm:pb-14 lg:pb-0 overflow-hidden border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          {/* Top Utility Strip: Breadcrumb (Left) + Brand Social Handle (Right) */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 sm:pb-8">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-400 font-outfit"
            >
              <Link
                href="/services"
                className="hover:text-[#2F7D49] transition-colors"
              >
                Services
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
              <span className="text-[#2F7D49]">{service.title}</span>
            </nav>

            <div className="hidden sm:flex items-center gap-2.5">
              <div className="flex items-center gap-1.5">
                <InstagramBadge />
                <FacebookBadge />
                <LinkedinBadge />
                <YoutubeBadge />
              </div>
              <span className="text-xs font-semibold text-slate-700 font-outfit tracking-tight">
                /togethertechgroups
              </span>
            </div>
          </div>

          {/* Sculptural Organic L-Shape + Robot Hero Stage */}
          <div className="relative max-w-[1160px] mx-auto lg:min-h-[560px] xl:min-h-[590px]">
            {/* Desktop Organic Rounded Forest-Emerald L-Shape SVG */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-x-0 top-2 bottom-10 pointer-events-none select-none"
            >
              <svg
                viewBox="0 0 1120 530"
                fill="none"
                preserveAspectRatio="none"
                className="w-full h-full drop-shadow-[0_24px_48px_rgba(47,125,73,0.14)]"
              >
                <defs>
                  <linearGradient id="ttEmeraldShape" x1="0" y1="0" x2="1120" y2="530" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#31824B" />
                    <stop offset="55%" stopColor="#2B7543" />
                    <stop offset="100%" stopColor="#236438" />
                  </linearGradient>
                </defs>
                {/* Exact stepped rounded organic silhouette with concave bottom-left inner fillet */}
                <path
                  d="
                    M 56 0
                    H 618
                    Q 674 0 674 56
                    V 102
                    Q 674 150 722 150
                    H 960
                    Q 1016 150 1016 206
                    V 474
                    Q 1016 530 960 530
                    H 452
                    Q 396 530 396 474
                    V 416
                    Q 396 364 344 364
                    H 56
                    Q 0 364 0 308
                    V 56
                    Q 0 0 56 0
                    Z
                  "
                  fill="url(#ttEmeraldShape)"
                />
              </svg>
            </div>

            {/* Responsive Content Grid Layered Over the Organic Shape */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-0">
              {/* LEFT COLUMN: Sculptural Copy Block + Bottom-Left Pill CTA & Domain */}
              <div className="lg:col-span-7 flex flex-col justify-between lg:min-h-[560px] xl:min-h-[590px]">
                {/* Upper Emerald Typography Block (has mobile green card fallback, transparent on lg+ over SVG) */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-[34px] lg:rounded-none bg-gradient-to-br from-[#31824B] to-[#24683A] lg:bg-none p-8 sm:p-11 lg:pt-14 lg:pl-14 lg:pr-10 lg:pb-8 text-white"
                >
                  <h1 className="font-outfit text-4xl sm:text-5xl lg:text-[56px] xl:text-[62px] leading-[1.06] tracking-[-0.03em] text-white">
                    {titleLines.map((line, i) => (
                      <span
                        key={i}
                        className={`block ${
                          line.weight === 'bold' ? 'font-extrabold' : 'font-light text-white/95'
                        }`}
                      >
                        {line.text}
                      </span>
                    ))}
                  </h1>

                  {/* Signature Crisp White Accent Rule */}
                  <div className="w-16 h-[3.5px] bg-white rounded-full my-6" />

                  <p className="text-base sm:text-lg text-white/90 font-outfit font-normal leading-relaxed max-w-[440px]">
                    {service.shortDescription}
                  </p>
                </motion.div>

                {/* Bottom-Left Open White Nook: "Let's Build" Pill + Domain */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="pt-6 lg:pt-8 lg:pb-12 lg:pl-2 flex flex-col items-start gap-3.5"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="#enquire-service"
                      className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#2F7D49] hover:bg-[#1F5E34] text-white font-semibold text-base font-outfit shadow-lg shadow-[#2F7D49]/20 transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <span>Let&apos;s Build</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </a>

                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-1.5 px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-900 text-slate-800 hover:text-white font-semibold text-sm font-outfit transition-all duration-300"
                    >
                      <span>Get Quote</span>
                    </Link>
                  </div>

                  <span className="text-sm sm:text-base font-semibold text-slate-900 font-outfit tracking-tight pl-1">
                    www.togethertechgroups.in
                  </span>
                </motion.div>
              </div>

              {/* RIGHT COLUMN: 3D Futuristic White Humanoid Robot Overlapping the Sculptural Shape */}
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5 relative flex items-end justify-center lg:justify-end self-end"
              >
                <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[450px] xl:max-w-[490px] lg:-ml-6 xl:-ml-8 lg:-mb-1 pointer-events-none select-none">
                  <img
                    src="/images/services/hero-ai-robot.png"
                    alt={`${service.title} — Together Tech AI & Engineering`}
                    className="w-full h-auto object-contain object-bottom drop-shadow-[0_24px_40px_rgba(15,23,42,0.16)]"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          MAIN SERVICE CONTENT & STICKY ENQUIRY TEMPLATE
         ==================================================================== */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F7FAF8] text-slate-900">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Content Columns (8 cols) */}
          <div className="lg:col-span-8 space-y-12 sm:space-y-14">
            {/* Overview */}
            <div className="rounded-3xl bg-white border border-slate-200/80 p-7 sm:p-10 shadow-sm space-y-5">
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="h-[3px] w-9 bg-[#2F7D49] rounded-full" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2F7D49] font-outfit">
                    Overview
                  </span>
                </div>
                <h2 className="font-neogen text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                  About Our {service.title}
                </h2>
              </div>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-outfit">
                {service.fullDescription}
              </p>
            </div>

            {/* Website Types (shown on Website Development) */}
            {websiteTypes && websiteTypes.length > 0 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="h-[3px] w-9 bg-[#2F7D49] rounded-full" aria-hidden="true" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2F7D49] font-outfit">
                      Solutions
                    </span>
                  </div>
                  <h3 className="font-neogen text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                    Types of Websites We Build
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  {websiteTypes.map((type, index) => (
                    <div
                      key={type.name}
                      className="group bg-white p-6 rounded-2xl border border-slate-200/90 hover:border-[#2F7D49]/50 transition-all duration-300 hover:shadow-md"
                    >
                      <span className="text-xs font-bold tabular-nums text-[#2F7D49] font-outfit">
                        0{index + 1}
                      </span>
                      <h4 className="font-neogen font-black text-slate-950 text-lg mt-2">
                        {type.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 font-outfit mt-1.5 leading-relaxed">
                        {type.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Service Features */}
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="h-[3px] w-9 bg-[#2F7D49] rounded-full" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2F7D49] font-outfit">
                    What&apos;s Included
                  </span>
                </div>
                <h3 className="font-neogen text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                  Service Features
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                {service.features.map((feat, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3.5 bg-white px-5 py-4 rounded-2xl border border-slate-200/80 hover:border-[#2F7D49]/40 transition-colors"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#2F7D49] shrink-0" />
                    <span className="text-sm font-semibold text-slate-800 font-outfit">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Our Delivery Process */}
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="h-[3px] w-9 bg-[#2F7D49] rounded-full" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2F7D49] font-outfit">
                    Workflow
                  </span>
                </div>
                <h3 className="font-neogen text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                  Our Delivery Process
                </h3>
              </div>

              <div className="space-y-3.5">
                {processSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
                  >
                    <div className="flex items-center gap-3.5 sm:w-64 shrink-0">
                      <span className="w-9 h-9 rounded-full bg-[#2F7D49]/10 text-[#2F7D49] font-outfit font-extrabold text-xs flex items-center justify-center shrink-0">
                        0{index + 1}
                      </span>
                      <h4 className="font-outfit font-extrabold text-slate-950 text-sm sm:text-base">
                        {step.title.replace(/^\d+\.\s*/, '')}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 font-outfit leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Service FAQs Accordion */}
            {faqs.length > 0 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="h-[3px] w-9 bg-[#2F7D49] rounded-full" aria-hidden="true" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2F7D49] font-outfit">
                      FAQs
                    </span>
                  </div>
                  <h3 className="font-neogen text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                    Frequently Asked Questions
                  </h3>
                </div>

                <div className="divide-y divide-slate-200 border-y border-slate-200 bg-white rounded-2xl px-6">
                  {faqs.map((faq, index) => {
                    const isOpen = openFaq === index;
                    return (
                      <div key={faq.q} className="py-5">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaq(isOpen ? -1 : index)}
                          className="w-full text-left flex items-start justify-between gap-4 group"
                        >
                          <span className="text-sm sm:text-base font-bold text-slate-950 group-hover:text-[#2F7D49] font-outfit transition-colors">
                            {faq.q}
                          </span>
                          <span
                            className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                              isOpen
                                ? 'bg-[#2F7D49] border-[#2F7D49] text-white rotate-45'
                                : 'bg-white border-slate-300 text-slate-600 group-hover:border-[#2F7D49]'
                            }`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="pt-3 pr-8 text-xs sm:text-sm text-slate-600 font-outfit leading-relaxed">
                                {faq.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Sticky Enquiry Card (4 cols) */}
          <aside id="enquire-service" className="lg:col-span-4 lg:sticky lg:top-28 scroll-mt-28">
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-lg shadow-slate-900/[0.04] overflow-hidden">
              {/* Forest Emerald Top Accent Header */}
              <div className="bg-[#2F7D49] px-7 py-6 text-white space-y-1.5">
                <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-100 font-outfit">
                  Start Your Project
                </span>
                <h3 className="font-neogen font-black text-2xl tracking-tight">
                  Enquire For Service
                </h3>
                <p className="text-xs text-white/85 font-outfit">
                  Get a transparent custom quote &amp; free callback within 2 hours.
                </p>
              </div>

              <div className="p-7 space-y-6">
                <form action="/contact" method="GET" className="space-y-4">
                  <input type="hidden" name="service" value={service.title} />
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider font-outfit">
                      Selected Service
                    </label>
                    <input
                      type="text"
                      disabled
                      value={service.title}
                      className="w-full px-4 py-3 bg-[#F7FAF8] border border-slate-200 rounded-xl text-slate-900 font-bold text-sm font-outfit"
                    />
                  </div>
                  <button
                    type="submit"
                    className="group w-full py-3.5 px-6 rounded-full bg-[#2F7D49] hover:bg-[#1F5E34] text-white font-bold transition-all duration-300 shadow-md shadow-[#2F7D49]/20 text-sm font-outfit flex items-center justify-center gap-2"
                  >
                    <span>Let&apos;s Build Together</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </button>
                </form>

                <div className="border-t border-slate-100 pt-5 space-y-3.5">
                  <span className="block text-center text-[11px] font-bold text-slate-400 uppercase tracking-[0.16em] font-outfit">
                    Or Contact Directly
                  </span>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={`https://wa.me/918608193695?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-3 bg-[#00C261] hover:bg-[#00A853] text-white rounded-xl text-xs font-bold font-outfit flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href="tel:+918608193695"
                      className="py-3 px-3 bg-slate-900 hover:bg-[#2F7D49] text-white rounded-xl text-xs font-bold font-outfit flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call Now</span>
                    </a>
                  </div>

                  <div className="pt-2 space-y-1.5 text-xs text-slate-600 font-outfit">
                    <a
                      href="tel:+919047549682"
                      className="flex items-center gap-2 hover:text-[#2F7D49] transition-colors font-medium"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#2F7D49] shrink-0" />
                      <span>+91 8608193695 / +91 9047549682</span>
                    </a>
                    <a
                      href="mailto:info@togethertechgroups.in"
                      className="flex items-center gap-2 hover:text-[#2F7D49] transition-colors font-medium"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#2F7D49] shrink-0" />
                      <span>info@togethertechgroups.in</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ====================================================================
          RELATED SERVICES DIRECTORY — CONSISTENT TEMPLATE NAVIGATION
         ==================================================================== */}
      {relatedServices.length > 0 && (
        <section className="py-16 sm:py-20 bg-white border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="h-[3px] w-9 bg-[#2F7D49] rounded-full" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2F7D49] font-outfit">
                    More Solutions
                  </span>
                </div>
                <h2 className="font-neogen text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                  Explore Other Services
                </h2>
              </div>

              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2F7D49] hover:text-slate-950 font-outfit transition-colors"
              >
                <span>All Services</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group rounded-2xl bg-[#F7FAF8] hover:bg-[#2F7D49] border border-slate-200/80 hover:border-[#2F7D49] p-6 flex flex-col justify-between transition-all duration-300"
                >
                  <div>
                    <h3 className="font-neogen text-lg font-black text-slate-950 group-hover:text-white tracking-tight transition-colors">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-slate-600 group-hover:text-white/85 font-outfit mt-2 line-clamp-2 leading-relaxed transition-colors">
                      {rel.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#2F7D49] group-hover:text-white font-outfit transition-colors">
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
