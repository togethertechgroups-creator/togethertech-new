'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Layers,
  Mail,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Server,
  ShieldCheck,
} from 'lucide-react';
import PricingShowcase from '@/components/PricingShowcase';
import { PRICING_FAQS } from '@/lib/seoFaqs';

export interface PackageRecord {
  id: string;
  packageName: string;
  price: string;
  description: string;
  features: string;
  isRecommended: boolean;
}

interface PackagesPageClientProps {
  packages: PackageRecord[];
}

interface ComparisonRow {
  category: string;
  feature: string;
  basic: string | boolean;
  semi: string | boolean;
  custom: string | boolean;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  { category: 'Architecture', feature: 'Number of Pages', basic: 'Up to 5', semi: 'Up to 10', custom: 'Unlimited' },
  { category: 'Architecture', feature: 'Estimated Delivery Time', basic: '5–7 Days', semi: '10–15 Days', custom: '20–35 Days' },
  { category: 'Architecture', feature: 'Mobile-First Responsive Design', basic: true, semi: true, custom: true },
  { category: 'Architecture', feature: 'Bespoke Figma UI/UX System', basic: false, semi: true, custom: true },
  { category: 'Capabilities', feature: 'Lead Contact & Enquiry Forms', basic: true, semi: true, custom: true },
  { category: 'Capabilities', feature: 'Direct WhatsApp Chat Integration', basic: true, semi: true, custom: true },
  { category: 'Capabilities', feature: 'Secure Admin Control Panel', basic: false, semi: true, custom: true },
  { category: 'Capabilities', feature: 'Dynamic Gallery / Portfolio CMS', basic: false, semi: true, custom: true },
  { category: 'Capabilities', feature: 'Blog & Articles Engine', basic: false, semi: false, custom: true },
  { category: 'Capabilities', feature: 'Razorpay / UPI Payment Gateway', basic: false, semi: false, custom: true },
  { category: 'Capabilities', feature: 'Custom Booking / CRM Workflows', basic: false, semi: false, custom: true },
  { category: 'Capabilities', feature: 'External REST API Integrations', basic: false, semi: false, custom: true },
  { category: 'Launch & Care', feature: 'Technical & On-Page SEO Setup', basic: 'Basic', semi: 'Advanced', custom: 'Enterprise' },
  { category: 'Launch & Care', feature: 'Corporate Business Emails', basic: '1 Email', semi: '3 Emails', custom: 'Custom Setup' },
  { category: 'Launch & Care', feature: 'Domain, SSL & Hosting Support', basic: true, semi: true, custom: true },
  { category: 'Launch & Care', feature: '100% Full Source Code Ownership', basic: true, semi: true, custom: true },
];

const OPTIONAL_ADDONS = [
  { id: 'brand-kit', label: 'Logo & Brand Identity Kit', note: 'Vector SVG + color system' },
  { id: 'seo-monthly', label: 'Monthly Local & Google SEO', note: 'Keyword + GBP growth' },
  { id: 'meta-ads', label: 'Meta & Google Ads Funnel', note: 'Pixel + lead campaigns' },
  { id: 'payments', label: 'Razorpay / UPI Checkout', note: 'Instant payment routing' },
  { id: 'whatsapp-api', label: 'Automated WhatsApp API', note: 'Invoices & lead alerts' },
  { id: 'flutter-app', label: 'Flutter Mobile App Add-On', note: 'Android & iOS companion' },
];

const MILESTONES = [
  {
    pct: '30%',
    step: '01',
    title: 'Kickoff & Design Lock',
    accent: '#1540B7',
    desc: 'We finalize your sitemap, deliverables, and clickable homepage direction before development begins.',
  },
  {
    pct: '40%',
    step: '02',
    title: 'Live Staging Preview',
    accent: '#F66818',
    desc: 'Review your real interactive website or software on a private staging URL across desktop and mobile.',
  },
  {
    pct: '30%',
    step: '03',
    title: 'Launch & Full Handover',
    accent: '#00C261',
    desc: 'Speed & SEO QA, SSL + domain routing, corporate email setup, and 100% source-code transfer.',
  },
];


export default function PackagesPageClient({ packages }: PackagesPageClientProps) {
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [openFaq, setOpenFaq] = useState<number>(0);

  // Match Home page descending stair order: 01 Enterprise (Fully Custom) -> 02 Most Popular (Semi-Custom) -> 03 Starter (Basic)
  const stairPackages = useMemo(() => {
    const rank = (p: PackageRecord) => {
      const name = p.packageName.toLowerCase();
      if (name.includes('fully')) return 1;
      if (p.isRecommended || name.includes('semi')) return 2;
      return 3;
    };
    return [...packages].sort((a, b) => rank(a) - rank(b));
  }, [packages]);

  const toggleAddon = (label: string) => {
    setSelectedAddons((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const addonQuoteHref = selectedAddons.length
    ? `/contact?package=${encodeURIComponent(`Custom Bundle (${selectedAddons.join(', ')})`)}`
    : '/contact?package=Custom+Bundle';

  return (
    <div className="bg-white text-slate-900 min-h-screen">
      {/* ====================================================================
          HERO — COMPACT ROYAL-BLUE PAGE-PEEL PANORAMIC HERO BANNER
         ==================================================================== */}
      <section className="relative bg-[#02218C] text-white overflow-hidden">
        {/* Compact Full-Bleed Panoramic Page-Peel Artwork */}
        <div className="relative w-full min-h-[380px] sm:min-h-[410px] lg:min-h-[430px] xl:min-h-[460px] flex items-center">
          <img
            src="/images/packages-hero-peel.jpg"
            alt="Together Tech Development Packages — Peel Back Transparent Pricing"
            className="absolute inset-0 w-full h-full object-cover object-[80%_55%] sm:object-[76%_55%] lg:object-[right_55%] select-none pointer-events-none"
          />

          {/* Subtle Left-Only Legibility Scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#021C78]/85 via-[#03269A]/45 to-transparent lg:from-[#021C78]/50 lg:via-[#03269A]/15 lg:to-transparent pointer-events-none"
          />

          {/* Left-Aligned Compact Hero Content */}
          <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10 pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-28 lg:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl lg:max-w-[58%] space-y-4"
            >
              {/* Crisp Horizontal Rule + Micro Label */}
              <div className="flex items-center gap-3">
                <span className="h-[2.5px] w-10 bg-white rounded-full" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.24em] text-blue-100/90 font-outfit">
                  Transparent Pricing
                </span>
              </div>

              {/* Single-Line Editorial Hero Display */}
              <h1 className="font-neogen text-3xl sm:text-4xl lg:text-[42px] xl:text-[48px] font-black text-white tracking-[-0.025em] leading-[1.08] sm:whitespace-nowrap">
                Development Packages.
              </h1>

              <p className="text-sm sm:text-base text-blue-50/90 font-outfit leading-relaxed max-w-lg">
                Peel back agency guesswork. Fixed-milestone websites, custom portals, and enterprise software—engineered cleanly from scratch with zero hidden costs.
              </p>

              {/* Action Row */}
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href="#pricing-section"
                  className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white hover:bg-[#F66818] text-[#03238F] hover:text-white font-bold text-xs sm:text-sm font-outfit shadow-xl shadow-black/15 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Explore Plans</span>
                  <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>

                <Link
                  href="/contact?package=Custom+Quote"
                  className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold text-xs sm:text-sm font-outfit transition-all duration-300"
                >
                  <span>Request Custom Quote</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>

              {/* Minimal Spec Strip */}
              <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-medium text-blue-100/85 font-outfit border-t border-white/15 max-w-lg">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#00E07A]" />
                  Starts from ₹7,000
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#00E07A]" />
                  100% Source Ownership
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#00E07A]" />
                  Free SSL &amp; Launch Setup
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 2: HOME PAGE SIGNATURE STAIR-STEP PRICING SHOWCASE (NO DUPLICATE HEADER)
         ==================================================================== */}
      <PricingShowcase packages={stairPackages} hideHeader />

      {/* ====================================================================
          SECTION 2B: INTERACTIVE OPTIONAL POWER ADD-ONS BUILDER
         ==================================================================== */}
      <section className="relative bg-white py-14 sm:py-16 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          {/* Interactive Optional Add-Ons Builder */}
          <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200/90 p-7 sm:p-10 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <h3 className="font-neogen text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                  Optional Power Add-Ons
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-outfit">
                  Select any add-ons below to combine with your package for a tailored bundle quote.
                </p>
              </div>

              <Link
                href={addonQuoteHref}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#1540B7] hover:bg-[#0D2E89] text-white font-bold text-xs sm:text-sm font-outfit shadow-sm transition-all shrink-0"
              >
                <span>
                  {selectedAddons.length > 0
                    ? `Get Quote (${selectedAddons.length} Selected)`
                    : 'Request Custom Bundle'}
                </span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {OPTIONAL_ADDONS.map((addon) => {
                const active = selectedAddons.includes(addon.label);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleAddon(addon.label)}
                    className={`text-left rounded-2xl p-4 border transition-all duration-200 flex items-center justify-between gap-3 ${
                      active
                        ? 'bg-[#1540B7] text-white border-[#1540B7] shadow-md shadow-[#1540B7]/20'
                        : 'bg-white text-slate-900 border-slate-200/90 hover:border-[#1540B7]/50'
                    }`}
                  >
                    <div>
                      <span className="block text-sm font-bold font-outfit">{addon.label}</span>
                      <span
                        className={`block text-xs font-outfit mt-0.5 ${
                          active ? 'text-blue-100' : 'text-slate-500'
                        }`}
                      >
                        {addon.note}
                      </span>
                    </div>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? 'bg-white text-[#1540B7]'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {active ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3: EXECUTIVE FEATURE COMPARISON MATRIX (LIGHT ARCHITECTURAL)
         ==================================================================== */}
      <section className="relative bg-[#F8FAFC] py-20 sm:py-24 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="h-[2.5px] w-8 bg-[#00C261] rounded-full" aria-hidden="true" />
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500 font-outfit">
                  Side-by-Side Breakdown
                </span>
              </div>
              <h2 className="font-neogen text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
                Compare Every Deliverable
              </h2>
            </div>
            <p className="text-sm text-slate-600 font-outfit max-w-md">
              Zero ambiguity—inspect exactly what ships with each development tier.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-200/90 bg-white shadow-sm">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-5 px-6 text-xs font-bold uppercase tracking-[0.16em] text-slate-500 font-outfit w-[37%]">
                    Core Deliverables
                  </th>
                  <th className="py-5 px-5 text-center w-[21%]">
                    <span className="block text-sm font-black text-slate-950 font-neogen">Basic</span>
                    <span className="block text-xs font-bold text-[#00A853] font-outfit mt-0.5">₹7,000</span>
                  </th>
                  <th className="py-5 px-5 text-center w-[21%] bg-[#1540B7]/[0.05] border-x border-[#1540B7]/15">
                    <span className="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#1540B7] font-outfit">
                      Recommended
                    </span>
                    <span className="block text-sm font-black text-slate-950 font-neogen mt-0.5">
                      Semi-Custom
                    </span>
                    <span className="block text-xs font-bold text-[#1540B7] font-outfit mt-0.5">
                      ₹12,000
                    </span>
                  </th>
                  <th className="py-5 px-5 text-center w-[21%]">
                    <span className="block text-sm font-black text-slate-950 font-neogen">Fully Custom</span>
                    <span className="block text-xs font-bold text-[#F66818] font-outfit mt-0.5">₹20,000+</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-outfit">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 px-6 font-semibold text-slate-800">{row.feature}</td>

                    {/* Basic Cell */}
                    <td className="py-4 px-5 text-center">
                      {typeof row.basic === 'boolean' ? (
                        row.basic ? (
                          <span className="inline-flex w-6 h-6 rounded-full bg-[#00C261]/12 text-[#00A853] items-center justify-center">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        ) : (
                          <Minus className="w-4 h-4 text-slate-300 mx-auto" />
                        )
                      ) : (
                        <span className="text-xs font-bold text-slate-900">{row.basic}</span>
                      )}
                    </td>

                    {/* Semi-Custom Highlighted Column */}
                    <td className="py-4 px-5 text-center bg-[#1540B7]/[0.03] border-x border-[#1540B7]/10">
                      {typeof row.semi === 'boolean' ? (
                        row.semi ? (
                          <span className="inline-flex w-6 h-6 rounded-full bg-[#1540B7]/12 text-[#1540B7] items-center justify-center">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        ) : (
                          <Minus className="w-4 h-4 text-slate-300 mx-auto" />
                        )
                      ) : (
                        <span className="text-xs font-bold text-[#1540B7]">{row.semi}</span>
                      )}
                    </td>

                    {/* Fully Custom Cell */}
                    <td className="py-4 px-5 text-center">
                      {typeof row.custom === 'boolean' ? (
                        row.custom ? (
                          <span className="inline-flex w-6 h-6 rounded-full bg-[#F66818]/12 text-[#F66818] items-center justify-center">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        ) : (
                          <Minus className="w-4 h-4 text-slate-300 mx-auto" />
                        )
                      ) : (
                        <span className="text-xs font-bold text-slate-900">{row.custom}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 4: TRANSPARENT PAYMENT MILESTONES (MIDNIGHT GRAPHITE BAND)
         ==================================================================== */}
      <section className="relative bg-[#090D16] text-white py-20 sm:py-24 overflow-hidden border-t border-white/[0.08]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] bg-[radial-gradient(ellipse_at_top,rgba(21,64,183,0.24),transparent_70%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-[2.5px] w-8 bg-[#F66818] rounded-full" aria-hidden="true" />
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400 font-outfit">
                  Safe Milestone Billing
                </span>
              </div>
              <h2 className="font-neogen text-3xl sm:text-4xl lg:text-[44px] font-black text-white tracking-tight leading-[1.08]">
                Pay As You See{' '}
                <span className="text-slate-400">Real Progress.</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-400 font-outfit max-w-md leading-relaxed">
              No 100% upfront lock-in. Payments align directly with approved design and live staging milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {MILESTONES.map((m) => (
              <div
                key={m.step}
                className="rounded-3xl bg-white/[0.03] border border-white/10 p-7 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between">
                    <span
                      className="font-neogen text-4xl sm:text-5xl font-black tracking-tight"
                      style={{ color: m.accent }}
                    >
                      {m.pct}
                    </span>
                    <span className="text-xs font-bold tabular-nums text-slate-500 font-outfit">
                      STAGE {m.step}
                    </span>
                  </div>
                  <h3 className="font-neogen text-xl font-black text-white tracking-tight">
                    {m.title}
                  </h3>
                  <p className="text-sm text-slate-400 font-outfit leading-relaxed">{m.desc}</p>
                </div>
                <div className="h-[2px] w-12 rounded-full" style={{ backgroundColor: m.accent }} />
              </div>
            ))}
          </div>

          {/* Verified Track Record */}
          <div className="pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <span className="font-neogen text-3xl font-black text-white block">
                26<span className="text-[#F66818]">+</span>
              </span>
              <span className="text-xs text-slate-400 font-outfit">Projects Delivered</span>
            </div>
            <div>
              <span className="font-neogen text-3xl font-black text-white block">
                20<span className="text-[#00C261]">+</span>
              </span>
              <span className="text-xs text-slate-400 font-outfit">Happy Customers</span>
            </div>
            <div>
              <span className="font-neogen text-3xl font-black text-white block">
                2 <span className="text-xl text-slate-300">Years</span>
              </span>
              <span className="text-xs text-slate-400 font-outfit">Studio Experience</span>
            </div>
            <div>
              <span className="font-neogen text-3xl font-black text-white block">
                0<span className="text-[#1540B7]">%</span>
              </span>
              <span className="text-xs text-slate-400 font-outfit">Hidden Costs</span>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 5: INCLUDED GUARANTEES + PRICING FAQ SPLIT
         ==================================================================== */}
      <section className="relative bg-white py-20 sm:py-24 lg:py-28 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-20">
          {/* Guarantees Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 rounded-3xl bg-[#F8FAFC] border border-slate-200/90">
            <div className="p-7 space-y-2">
              <Layers className="w-5 h-5 text-[#1540B7]" />
              <h3 className="font-neogen text-xl font-black text-slate-950 pt-1">
                100% Custom Code
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-outfit leading-relaxed">
                Hand-crafted Next.js &amp; Tailwind builds designed for blazing speed and clean maintainability.
              </p>
            </div>
            <div className="p-7 space-y-2">
              <ShieldCheck className="w-5 h-5 text-[#00C261]" />
              <h3 className="font-neogen text-xl font-black text-slate-950 pt-1">
                SEO &amp; Speed Ready
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-outfit leading-relaxed">
                Optimized meta tags, sitemaps, mobile responsiveness, and structured schema baked in.
              </p>
            </div>
            <div className="p-7 space-y-2">
              <Server className="w-5 h-5 text-[#F66818]" />
              <h3 className="font-neogen text-xl font-black text-slate-950 pt-1">
                Free Hosting &amp; SSL Setup
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-outfit leading-relaxed">
                Domain routing, HTTPS security certificates, and business email setup handled end to end.
              </p>
            </div>
          </div>

          {/* Pricing FAQ 2-Column Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="h-[2.5px] w-8 bg-[#1540B7] rounded-full" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500 font-outfit">
                    Pricing FAQs
                  </span>
                </div>
                <h2 className="font-neogen text-3xl sm:text-4xl font-black text-slate-950 tracking-tight leading-[1.1]">
                  Not Sure Which Package Fits Best?
                </h2>
                <p className="text-sm sm:text-[15px] text-slate-600 font-outfit leading-relaxed">
                  Share your business goals in a 10-minute call and we will recommend the cleanest, most cost-effective plan for you.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-6 space-y-4">
                <div className="space-y-2 text-xs sm:text-sm font-outfit text-slate-700">
                  <a
                    href="tel:+918608193695"
                    className="flex items-center gap-2.5 hover:text-[#1540B7] transition-colors font-semibold"
                  >
                    <Phone className="w-4 h-4 text-[#1540B7] shrink-0" />
                    <span>+91 8608193695 / +91 9047549682</span>
                  </a>
                  <a
                    href="mailto:info@togethertechgroups.in"
                    className="flex items-center gap-2.5 hover:text-[#1540B7] transition-colors font-medium"
                  >
                    <Mail className="w-4 h-4 text-[#F66818] shrink-0" />
                    <span>info@togethertechgroups.in</span>
                  </a>
                </div>

                <div className="pt-1 flex flex-wrap gap-2.5">
                  <a
                    href="https://wa.me/918608193695?text=Hi%20Together%20Tech,%20please%20help%20me%20choose%20the%20right%20development%20package."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00C261] hover:bg-[#00A853] text-white font-semibold text-xs font-outfit transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Now</span>
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white hover:bg-slate-900 text-slate-900 hover:text-white border border-slate-300 hover:border-slate-900 font-semibold text-xs font-outfit transition-colors"
                  >
                    <span>Book Free Call</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200">
              {PRICING_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full text-left flex items-start justify-between gap-4 group"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="text-xs font-bold tabular-nums text-slate-400 font-outfit shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="text-base sm:text-lg font-bold text-slate-950 group-hover:text-[#1540B7] font-outfit transition-colors">
                          {item.q}
                        </span>
                      </div>
                      <span
                        className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-all duration-300 ${
                          isOpen
                            ? 'bg-[#1540B7] border-[#1540B7] text-white rotate-45'
                            : 'bg-white border-slate-300 text-slate-600 group-hover:border-slate-900'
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
                          <p className="pl-8 pr-6 pt-3 text-sm sm:text-[15px] text-slate-600 font-outfit leading-relaxed">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
