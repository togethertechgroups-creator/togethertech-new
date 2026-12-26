'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Layers,
  Mail,
  MessageCircle,
  Phone,
  Plus,
  Rocket,
  Server,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import { SERVICE_PAGE_FAQS } from '@/lib/seoFaqs';

const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Discovery & Architecture',
    bar: '#F66818',
    summary:
      'We map your business goals, user journeys, database schema, and exact feature scope before writing a line of code.',
    outputs: ['Fixed Milestone Quote', 'Technical Blueprint', 'Clear Delivery Dates'],
  },
  {
    step: '02',
    title: 'Figma UI & Prototyping',
    bar: '#1540B7',
    summary:
      'Interactive high-fidelity layouts let you see and approve every desktop and mobile screen up front—zero guesswork.',
    outputs: ['Clickable Figma Flows', 'Brand-Matched Visuals', 'Mobile-First Layouts'],
  },
  {
    step: '03',
    title: 'Weekly Sprint Engineering',
    bar: '#00C261',
    summary:
      'Clean Next.js, Node, or Flutter development shipped to a live staging link every week so you test progress directly.',
    outputs: ['Live Staging Previews', 'Clean Modular Code', 'API & Payment Wiring'],
  },
  {
    step: '04',
    title: 'QA, Launch & Care',
    bar: '#FFFFFF',
    summary:
      'We handle Core Web Vitals speed tuning, SEO tags, SSL certificates, domain DNS, and provide dependable post-launch care.',
    outputs: ['SEO & Speed Verified', 'Domain + SSL Configured', 'Dedicated Tech Support'],
  },
];

const SECTORS = [
  {
    num: '01',
    title: 'Healthcare & Clinics',
    desc: 'Appointment portals, diagnostic dashboards, doctor profiles & automated WhatsApp reminders.',
    example: 'Patient Portals & Booking Systems',
    Icon: Stethoscope,
  },
  {
    num: '02',
    title: 'Retail & D2C eCommerce',
    desc: 'Fast custom storefronts, UPI/Razorpay checkout, inventory sync & automated GST invoicing.',
    example: 'Online Stores & Billing Apps',
    Icon: ShoppingBag,
  },
  {
    num: '03',
    title: 'Restaurants & Cafes',
    desc: 'Touch POS billing, QR table ordering, kitchen order tickets (KOT) & daily branch profit tracking.',
    example: 'POS & QR Menu Platforms',
    Icon: UtensilsCrossed,
  },
  {
    num: '04',
    title: 'Industrial & Manufacturing',
    desc: 'B2B product catalogs, machinery specs, dealer inquiry workflows & nationwide Google SEO.',
    example: 'B2B Portals & Lead Engines',
    Icon: Building2,
  },
  {
    num: '05',
    title: 'Local Services & Real Estate',
    desc: 'High-converting property showcases, Meta/Google lead funnels & instant CRM follow-up sync.',
    example: 'Lead Funnels & CRM Suites',
    Icon: Store,
  },
  {
    num: '06',
    title: 'Startups & SaaS Founders',
    desc: 'Rapid MVP web apps, role-based admin dashboards & cross-platform Flutter mobile launches.',
    example: 'MVPs & Scalable SaaS Builds',
    Icon: Rocket,
  },
];

const ENGAGEMENT_MODELS = [
  {
    index: '01',
    title: 'Fixed-Scope Launch',
    subtitle: 'Best for business websites, landing pages & brand identity kits',
    featured: false,
    accent: '#F66818',
    points: [
      'Upfront transparent fixed quote with zero hidden costs',
      'Fast 5–15 day delivery with live staging checkpoints',
      '100% custom Figma-to-code layout—no recycled themes',
      'Free domain DNS, SSL & on-page SEO setup at launch',
    ],
    cta: 'Plan a Website Launch',
    href: '/contact?model=fixed-scope',
  },
  {
    index: '02',
    title: 'Custom Product Build',
    subtitle: 'Best for ERP, CRM, POS software, dashboards & Flutter mobile apps',
    featured: true,
    accent: '#1540B7',
    points: [
      'Tailored database architecture & role-based staff workflows',
      'Weekly live sprint demos so you steer every milestone',
      'Full source code, database & Play/App Store ownership',
      'Direct WhatsApp & call access to your engineering team',
    ],
    cta: 'Scope Your Software',
    href: '/contact?model=custom-product',
  },
  {
    index: '03',
    title: 'Monthly Growth & Care',
    subtitle: 'Best for SEO ranking, Meta/Google Ads & ongoing tech support',
    featured: false,
    accent: '#00C261',
    points: [
      'Continuous technical SEO, local GBP & speed improvements',
      'Fresh ad creatives, funnel testing & conversion tracking',
      'Clear monthly ROI, traffic & cost-per-lead reports',
      'Priority hosting care, backups & feature updates',
    ],
    cta: 'Start Growing Monthly',
    href: '/contact?model=growth-retainer',
  },
];


export default function ServicesPageContent() {
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <>
      {/* ====================================================================
          SECTION 1: EXECUTION ARCHITECTURE (MIDNIGHT GRAPHITE CONTRAST BAND)
         ==================================================================== */}
      <section className="relative bg-[#090D16] text-white py-20 sm:py-24 lg:py-28 overflow-hidden border-t border-white/[0.08]">
        {/* Subtle Single Royal-Blue Radial Atmospheric Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[960px] h-[360px] bg-[radial-gradient(ellipse_at_top,rgba(21,64,183,0.22),transparent_70%)]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-14 border-b border-white/10">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#F66818]" aria-hidden="true" />
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400 font-outfit">
                  Execution Architecture
                </span>
              </div>
              <h2 className="font-neogen text-3xl sm:text-4xl lg:text-[46px] font-black text-white tracking-tight leading-[1.08]">
                Built With Discipline.{' '}
                <span className="text-slate-400">Shipped On Schedule.</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-400 font-outfit leading-relaxed max-w-md">
              Every project follows our four-stage sprint cadence—so you see live staging progress weekly with zero launch-day surprises.
            </p>
          </div>

          {/* 4-Stage Pipeline */}
          <div className="py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
            {DELIVERY_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative pt-6 border-t-2 flex flex-col justify-between"
                style={{ borderColor: item.bar }}
              >
                <div>
                  <span className="font-playfair italic text-4xl sm:text-5xl text-white/25 group-hover:text-white/60 transition-colors block leading-none">
                    {item.step}
                  </span>
                  <h3 className="font-neogen text-xl font-black text-white tracking-tight mt-5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 font-outfit leading-relaxed mt-3">
                    {item.summary}
                  </p>
                </div>

                <ul className="mt-6 pt-5 border-t border-white/10 space-y-2">
                  {item.outputs.map((out) => (
                    <li
                      key={out}
                      className="flex items-center gap-2 text-xs font-medium text-slate-300 font-outfit"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.bar }}
                      />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Verified Track Record Bar */}
          <div className="pt-10 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="space-y-1">
              <span className="font-neogen text-3xl sm:text-4xl font-black text-white tracking-tight block">
                26<span className="text-[#F66818]">+</span>
              </span>
              <span className="text-xs sm:text-sm text-slate-400 font-outfit">
                Projects Delivered
              </span>
            </div>
            <div className="space-y-1">
              <span className="font-neogen text-3xl sm:text-4xl font-black text-white tracking-tight block">
                20<span className="text-[#00C261]">+</span>
              </span>
              <span className="text-xs sm:text-sm text-slate-400 font-outfit">
                Happy Customers
              </span>
            </div>
            <div className="space-y-1">
              <span className="font-neogen text-3xl sm:text-4xl font-black text-white tracking-tight block">
                2 <span className="text-xl sm:text-2xl text-slate-300">Years</span>
              </span>
              <span className="text-xs sm:text-sm text-slate-400 font-outfit">
                Focused Studio Experience
              </span>
            </div>
            <div className="space-y-1">
              <span className="font-neogen text-3xl sm:text-4xl font-black text-white tracking-tight block">
                100<span className="text-[#1540B7]">%</span>
              </span>
              <span className="text-xs sm:text-sm text-slate-400 font-outfit">
                Custom Source Ownership
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 2: DOMAIN FOCUS (INDUSTRIES WE BUILD FOR)
         ==================================================================== */}
      <section className="relative bg-[#F8FAFC] py-20 sm:py-24 lg:py-28 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#00C261]" aria-hidden="true" />
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500 font-outfit">
                  Domain Focus
                </span>
              </div>
              <h2 className="font-neogen text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-950 tracking-tight leading-[1.08]">
                Tailored for{' '}
                <span className="text-[#1540B7]">Real Business Operations.</span>
              </h2>
            </div>

            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-[#1540B7] font-outfit transition-colors shrink-0"
            >
              <span>Inspect Live Case Studies</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {SECTORS.map((sec, idx) => {
              const Icon = sec.Icon;
              return (
                <motion.div
                  key={sec.num}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="group relative rounded-2xl bg-white border border-slate-200/90 hover:border-[#1540B7]/40 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold tabular-nums text-slate-400 font-outfit">
                        {sec.num}
                      </span>
                      <Icon className="w-5 h-5 text-slate-400 group-hover:text-[#1540B7] transition-colors" />
                    </div>
                    <h3 className="font-neogen text-xl font-black text-slate-950 tracking-tight mt-4">
                      {sec.title}
                    </h3>
                    <p className="text-sm text-slate-600 font-outfit leading-relaxed mt-2.5">
                      {sec.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500 group-hover:text-slate-900 font-outfit transition-colors">
                    <span>{sec.example}</span>
                    <Link
                      href={`/contact?industry=${encodeURIComponent(sec.title)}`}
                      aria-label={`Enquire for ${sec.title}`}
                      className="inline-flex items-center gap-1 text-[#1540B7] hover:text-[#F66818] transition-colors"
                    >
                      <span>Discuss</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3: ENGAGEMENT MODELS, GUARANTEES & SERVICES FAQ
         ==================================================================== */}
      <section className="relative bg-white py-20 sm:py-24 lg:py-28 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 space-y-20">
          {/* Part A: 3 Engagement Models */}
          <div className="space-y-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-8 bg-[#F66818]" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500 font-outfit">
                    Engagement Models
                  </span>
                </div>
                <h2 className="font-neogen text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-950 tracking-tight leading-[1.08]">
                  Flexible Ways to{' '}
                  <span className="text-[#1540B7]">Work Together.</span>
                </h2>
              </div>

              <Link
                href="/packages"
                className="group inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-[#1540B7] font-outfit transition-colors shrink-0"
              >
                <span>View Detailed Packages</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
              {ENGAGEMENT_MODELS.map((model) => (
                <div
                  key={model.index}
                  className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                    model.featured
                      ? 'bg-[#090D16] text-white border border-[#1540B7]/60 shadow-xl'
                      : 'bg-[#F8FAFC] text-slate-900 border border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  {/* Crisp Top Accent Line */}
                  <span
                    className="block h-1 w-14 rounded-full mb-6"
                    style={{ backgroundColor: model.accent }}
                  />

                  <div className="space-y-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3
                        className={`font-neogen text-2xl font-black tracking-tight ${
                          model.featured ? 'text-white' : 'text-slate-950'
                        }`}
                      >
                        {model.title}
                      </h3>
                      <span className="text-xs font-bold tabular-nums font-outfit text-slate-400">
                        {model.index}
                      </span>
                    </div>

                    <p
                      className={`text-sm font-outfit leading-relaxed ${
                        model.featured ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {model.subtitle}
                    </p>

                    <ul
                      className={`pt-5 border-t space-y-3 ${
                        model.featured ? 'border-white/10' : 'border-slate-200/80'
                      }`}
                    >
                      {model.points.map((pt) => (
                        <li
                          key={pt}
                          className={`flex items-start gap-2.5 text-xs sm:text-sm font-outfit ${
                            model.featured ? 'text-slate-200' : 'text-slate-700'
                          }`}
                        >
                          <Check className="w-4 h-4 text-[#00C261] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8">
                    <Link
                      href={model.href}
                      className={`group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-xs sm:text-sm font-outfit transition-all duration-300 ${
                        model.featured
                          ? 'bg-[#1540B7] hover:bg-white text-white hover:text-slate-950'
                          : 'bg-slate-900 hover:bg-[#1540B7] text-white'
                      }`}
                    >
                      <span>{model.cta}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Part B: Core Service Guarantees Strip (Upgraded Trust Banner) */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 rounded-3xl bg-[#F8FAFC] border border-slate-200/90">
            <div className="p-7 sm:p-8 space-y-2.5">
              <div className="flex items-center gap-2.5 text-[#1540B7]">
                <Layers className="w-5 h-5" />
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] font-outfit">
                  Zero Templates
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-950 font-neogen">100% Custom</h3>
              <p className="text-xs sm:text-sm text-slate-600 font-outfit leading-relaxed">
                Every interface and database schema is engineered from scratch using approved Figma layouts.
              </p>
            </div>

            <div className="p-7 sm:p-8 space-y-2.5">
              <div className="flex items-center gap-2.5 text-[#00C261]">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] font-outfit">
                  Search Ready
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-950 font-neogen">SEO Setup</h3>
              <p className="text-xs sm:text-sm text-slate-600 font-outfit leading-relaxed">
                Semantic HTML, structured metadata, fast Core Web Vitals, and sitemap configuration included by default.
              </p>
            </div>

            <div className="p-7 sm:p-8 space-y-2.5">
              <div className="flex items-center gap-2.5 text-[#F66818]">
                <Server className="w-5 h-5" />
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] font-outfit">
                  End-to-End Launch
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-950 font-neogen">Free Hosting Support</h3>
              <p className="text-xs sm:text-sm text-slate-600 font-outfit leading-relaxed">
                We configure your server domains, SSL encryption, and business email routing smoothly at go-live.
              </p>
            </div>
          </div>

          {/* Part C: Services FAQ + Direct Consultation Split */}
          <div className="pt-4 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Left Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-8 bg-[#1540B7]" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500 font-outfit">
                    Service Questions
                  </span>
                </div>
                <h2 className="font-neogen text-3xl sm:text-4xl font-black text-slate-950 tracking-tight leading-[1.1]">
                  Clear Answers Before You Commit.
                </h2>
                <p className="text-sm sm:text-[15px] text-slate-600 font-outfit leading-relaxed">
                  Have a custom requirement or want a realistic estimate for your project? Talk directly with our engineers in Chennai.
                </p>
              </div>

              {/* Direct Consultation Card */}
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-6 space-y-4">
                <div className="space-y-2.5 text-xs sm:text-sm font-outfit text-slate-700">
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

                <div className="pt-2 flex flex-wrap gap-2.5">
                  <a
                    href="https://wa.me/918608193695?text=Hi%20Together%20Tech,%20I%20would%20like%20to%20discuss%20a%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00C261] hover:bg-[#00A853] text-white font-semibold text-xs font-outfit transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Chat on WhatsApp</span>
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

            {/* Right Interactive FAQ Accordion */}
            <div className="lg:col-span-7 divide-y divide-slate-200 border-y border-slate-200">
              {SERVICE_PAGE_FAQS.map((item, idx) => {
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
    </>
  );
}
