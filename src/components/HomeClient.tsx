'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ArcRevealHero from './ArcRevealHero';
import { PerspectiveFlipCard } from './ui/PerspectiveFlipCard';
import ServicesScrollShowcase from './ServicesScrollShowcase';
import WhatWeDoShowcase from './WhatWeDoShowcase';
import TogetherTechVsTraditional from './TogetherTechVsTraditional';
import {
  ArrowRight, ArrowUpRight, Check, MessageCircle, Phone, Star,
  HelpCircle, ChevronDown, Award, Users, ShieldCheck,
  Zap, Code, Smartphone, Cpu, Layers, Palette, Search,
  Terminal, BarChart, Database, Tag, TrendingUp, Heart, Sparkles,
  Plus, Clock, Mail, MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCard from './ui/ProjectCard';
import PricingShowcase from './PricingShowcase';

// Helper to map icons by service slug
const getServiceIcon = (slug: string) => {
  const iconMap: { [key: string]: any } = {
    'website-development': Code,
    'mobile-app-development': Smartphone,
    'flutter-app-development': Cpu,
    'restaurant-software': Layers,
    'crm-admin-dashboard': BarChart,
    'ui-ux-design': Palette,
    'logo-design': Award,
    'poster-design': Palette,
    'seo': Search,
    'meta-google-ads': Zap,
    'digital-marketing': Users,
  };
  return iconMap[slug] || Code;
};

const getServicePrice = (slug: string): string => {
  const priceMap: { [key: string]: string } = {
    'website-development': '₹7,000',
    'mobile-app-development': '₹15,000',
    'flutter-app-development': '₹20,000',
    'restaurant-software': '₹13,000',
    'crm-admin-dashboard': '₹15,000',
    'ui-ux-design': '₹3,000',
    'logo-design': '₹1,000',
    'poster-design': '₹1,000',
    'seo': '₹5,000',
    'meta-google-ads': '₹5,000',
    'digital-marketing': '₹8,000',
  };
  return priceMap[slug] || 'Contact Us';
};

const serviceImageMap: { [key: string]: string } = {
  'website-development': '/images/services/web-dev.webp',
  'software-development': '/images/services/custom-software.webp',
  'mobile-app-development': '/images/services/mobile-dev.webp',
  'flutter-app-development': '/images/services/flutter-dev.webp',
  'restaurant-software': '/images/services/restaurant-software.webp',
  'crm-admin-dashboard': '/images/services/crm-dashboard.webp',
  'ui-ux-design': '/images/services/ui-ux.webp',
  'logo-design': '/images/services/logo-design.webp',
  'poster-design': '/images/services/poster-design.webp',
  'seo': '/images/services/seo.webp',
  'seo-services': '/images/services/seo.webp',
  'meta-google-ads': '/images/services/ads.webp',
  'meta-ads-management': '/images/services/ads.webp',
  'digital-marketing': '/images/services/digital-marketing.webp',
};

const getServiceBadges = (slug: string) => {
  const badgeMap: { [key: string]: Array<{ icon: any; top: string; bottom: string }> } = {
    'website-development': [
      { icon: Zap, top: 'Fast', bottom: 'Performance' },
      { icon: ShieldCheck, top: 'SEO', bottom: 'Optimized' },
      { icon: Smartphone, top: 'Responsive', bottom: 'Design' },
    ],
    'software-development': [
      { icon: Cpu, top: 'Cloud', bottom: 'Scalable' },
      { icon: ShieldCheck, top: 'Enterprise', bottom: 'Secure' },
      { icon: Zap, top: 'Custom', bottom: 'Logic' },
    ],
    'mobile-app-development': [
      { icon: Smartphone, top: 'iOS &', bottom: 'Android' },
      { icon: Zap, top: '60 FPS', bottom: 'Speed' },
      { icon: Layers, top: 'Native', bottom: 'Builds' },
    ],
    'flutter-app-development': [
      { icon: Smartphone, top: 'Cross', bottom: 'Platform' },
      { icon: Zap, top: 'Fast', bottom: 'Builds' },
      { icon: ShieldCheck, top: 'Secure', bottom: 'Storage' },
    ],
    'digital-marketing': [
      { icon: TrendingUp, top: 'High', bottom: 'ROI' },
      { icon: Users, top: 'Lead', bottom: 'Growth' },
      { icon: BarChart, top: 'Live', bottom: 'Analytics' },
    ],
    'seo': [
      { icon: Search, top: 'Google', bottom: 'Rank #1' },
      { icon: TrendingUp, top: 'Organic', bottom: 'Traffic' },
      { icon: ShieldCheck, top: 'Technical', bottom: 'Audit' },
    ],
    'seo-services': [
      { icon: Search, top: 'Google', bottom: 'Rank #1' },
      { icon: TrendingUp, top: 'Organic', bottom: 'Traffic' },
      { icon: ShieldCheck, top: 'Technical', bottom: 'Audit' },
    ],
    'meta-ads-management': [
      { icon: Zap, top: 'Meta', bottom: 'Pixel' },
      { icon: Users, top: 'Target', bottom: 'Audience' },
      { icon: TrendingUp, top: 'Max', bottom: 'ROAS' },
    ],
    'meta-google-ads': [
      { icon: Zap, top: 'Instant', bottom: 'Leads' },
      { icon: Users, top: 'Target', bottom: 'Reach' },
      { icon: TrendingUp, top: 'High', bottom: 'ROAS' },
    ],
    'ui-ux-design': [
      { icon: Palette, top: 'Modern', bottom: 'Figma' },
      { icon: Users, top: 'User', bottom: 'Testing' },
      { icon: Sparkles, top: 'Design', bottom: 'System' },
    ],
  };

  return badgeMap[slug] || [
    { icon: Zap, top: 'Fast', bottom: 'Delivery' },
    { icon: ShieldCheck, top: '100%', bottom: 'Custom' },
    { icon: Sparkles, top: '24/7', bottom: 'Support' },
  ];
};

// Animation path order for the jumping ball:
// Down the left column first: 0 (Experienced Team), 2 (Proven Track Record), 4 (Professional Design), 6 (SEO-Ready Setup)
// Then down the right column: 1 (Customized Solutions), 3 (Full-Service Support), 5 (Mobile-Friendly Grid), 7 (Instant Chat Integrations)
const ANIMATION_PATH = [0, 2, 4, 6, 1, 3, 5, 7];

const CLIENT_LOGOS = [
  { name: 'Booshnam Associates', logo: '/images/clients/booshnam.png' },
  { name: 'Evygo', logo: '/images/clients/evygo.png' },
  { name: 'Lympia Fitness Unisex', logo: '/images/clients/lympia.png' },
  { name: 'BTX Productions', logo: '/images/clients/btx.png' },
  { name: 'Seyol', logo: '/images/clients/seyol.png' },
];
const CLIENT_MARQUEE_TRACK = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS];

interface HomeClientProps {
  services: any[];
  portfolios: any[];
  packages: any[];
  teamMembers: any[];
  testimonials: any[];
}

export default function HomeClient({
  services,
  portfolios,
  packages,
  teamMembers,
  testimonials,
}: HomeClientProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [portfolioFilter, setPortfolioFilter] = useState('All');



  const faqs = [
    {
      q: 'What services does Together Tech provide?',
      a: 'Together Tech provides Website Development, Software Development, Mobile App Development, Digital Marketing, SEO Services, Meta Ads Management, UI/UX Design, Branding, and Custom IT Solutions.',
    },
    {
      q: 'Why choose Together Tech?',
      a: 'Together Tech delivers scalable software, modern websites, high-performance mobile applications, and data-driven digital marketing solutions tailored to your business goals.',
    },
    {
      q: 'Who needs website development?',
      a: 'Startups, small businesses, enterprises, restaurants, healthcare providers, educational institutions, eCommerce businesses, and service-based companies.',
    },
    {
      q: 'How much does website development cost?',
      a: 'Website development costs vary depending on the number of pages, required features, integrations, and custom functionality.',
    },
    {
      q: 'How many days will it take to complete a website?',
      a: 'Basic websites are completed within 5-7 days. Semi-custom websites with admin panels take around 10-15 days. Fully custom platforms or mobile apps take between 20-40 days depending on complexity.',
    },
    {
      q: 'Do you provide an admin panel?',
      a: 'Yes! For our Semi-Custom and Fully Custom packages, we provide a secure, easy-to-use admin panel where you can manage services, portfolios, team details, blogs, and view customer enquiries in real-time.',
    },
    {
      q: 'Do you provide SEO?',
      a: 'Yes, all our websites include basic SEO configuration. For our Semi-Custom and Custom plans, we implement advanced on-page SEO, sitemaps, structured schemas, and connect Google Search Console to rank you higher on search results.',
    },
    {
      q: 'Do you provide mobile app development?',
      a: 'Absolutely! We build high-performance mobile applications for Android and iOS using cross-platform frameworks like Flutter, ensuring smooth native-feel rendering, push alerts, and secure databases.',
    },
    {
      q: 'Do you provide digital marketing?',
      a: 'Yes, we manage Google Ads, Meta Ads (Facebook/Instagram), brand identity campaigns, lead generation funnels, and search rankings to scale your customer base and drive conversions.',
    },
  ];

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const filteredPortfolios = portfolioFilter === 'All'
    ? portfolios
    : portfolios.filter(p => p.category === portfolioFilter);

  const categories = ['All', ...Array.from(new Set(portfolios.map((p: any) => p.category).filter(Boolean)))];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  return (
    <ArcRevealHero storageKey="togethertech-splash-done" skipIntro={true}>
      <div className="space-y-0">
        {/* 1. ORGANIC SPLIT HERO SECTION (Tight Gaps, Rich Content & Interactive GIF Overlay) */}
        <section
          id="hero-section"
          className="relative overflow-hidden bg-gradient-to-b from-white via-[#EEF3FF] to-[#D4E2FD] pt-24 sm:pt-28 lg:pt-28"
        >
          {/* Smooth full-bleed radial ambient glow behind the right media card (no hard vertical seam) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 bg-[radial-gradient(ellipse_55%_75%_at_76%_42%,rgba(21,64,183,0.16),transparent_72%)] pointer-events-none"
          />

          <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pb-6 sm:pb-8 lg:pb-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Column: Larger Headline, Rich Copy, Feature Grid, Dual CTAs & Mini Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-5 text-left space-y-4 sm:space-y-5"
              >
                <div>
                  <span className="block font-dantene text-3xl sm:text-4xl lg:text-[46px] text-slate-800 tracking-tight leading-[1.06]">
                    Define Your
                  </span>
                  <span className="block font-neogen font-black text-6xl sm:text-7xl lg:text-[90px] xl:text-[102px] tracking-tight bg-gradient-to-r from-[#0B2D8A] via-[#1540B7] to-[#2557D6] bg-clip-text text-transparent leading-[0.92] mt-1">
                    FUTURE
                  </span>
                </div>

                <h1 className="text-2xl sm:text-[28px] lg:text-[32px] font-black text-slate-900 font-neogen leading-tight tracking-tight">
                  Where Quality Meets Scale
                </h1>

                <p className="text-sm sm:text-base text-slate-600 font-outfit leading-relaxed max-w-xl text-balance">
                  Together Tech partners with startups and enterprises across India to craft high-speed websites, custom ERP &amp; CRM software, Flutter mobile apps, and ROI-driven SEO campaigns.
                </p>

                {/* Crisp 2x2 Capability Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 pt-0.5 text-xs sm:text-[13px] font-semibold text-slate-700 font-outfit">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#00C261] shrink-0" />
                    <span>Next.js &amp; eCommerce Websites</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#00C261] shrink-0" />
                    <span>Custom CRM, ERP &amp; Billing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#00C261] shrink-0" />
                    <span>Flutter Android &amp; iOS Apps</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#00C261] shrink-0" />
                    <span>SEO, Meta &amp; Google Ads</span>
                  </div>
                </div>

                {/* Primary & Secondary CTAs */}
                <div className="pt-1 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-slate-950 hover:bg-[#1540B7] text-white font-bold text-xs sm:text-sm uppercase tracking-wider font-outfit shadow-xl shadow-slate-900/15 hover:shadow-[#1540B7]/25 transition-all duration-300"
                  >
                    <span>Explore Now</span>
                    <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                      <ArrowRight className="w-3.5 h-3.5 text-white" />
                    </span>
                  </Link>

                  <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-blue-50 text-[#1540B7] border border-[#1540B7]/25 font-bold text-xs sm:text-sm uppercase tracking-wider font-outfit shadow-sm transition-all duration-300"
                  >
                    <span>View Our Work</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>

              {/* Right Column: Organic Rounded Card with Animated GIF + Frosted In-Frame Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.15 }}
                className="lg:col-span-7"
              >
                <div className="relative w-full min-h-[260px] sm:min-h-0 aspect-[16/9] rounded-[28px] sm:rounded-[36px] lg:rounded-tl-[56px] lg:rounded-br-[56px] lg:rounded-tr-[28px] lg:rounded-bl-[28px] overflow-hidden bg-sky-50 border-4 border-white shadow-2xl shadow-[#1540B7]/12">
                  <Image
                    src="/images/hero-bg.gif"
                    alt="Human and AI robot fist bump animation symbolizing collaboration at Together Tech"
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center select-none pointer-events-none"
                  />

                  {/* Clean bold headline + concise description over open upper-left sky */}
                  <div className="absolute top-4 left-4 sm:top-6 sm:left-8 z-20 max-w-[230px] sm:max-w-[330px] lg:max-w-[360px] text-left pointer-events-none">
                    <h3 className="text-lg sm:text-2xl lg:text-[28px] xl:text-[32px] font-black text-slate-900 font-neogen leading-[1.12] tracking-tight">
                      Human Vision{' '}
                      <span className="block text-[#1540B7]">Digital Precision</span>
                    </h3>
                    <p className="hidden sm:block mt-2 text-xs sm:text-[13px] lg:text-sm text-slate-700 font-outfit font-medium leading-relaxed max-w-[310px]">
                      Fast Next.js websites, custom software, and smart automation built cleanly to elevate your business.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Aligned Symmetrical Darker Layered Curve Divider into Our Clients */}
          <div aria-hidden="true" className="relative z-10 w-full leading-none -mb-px select-none">
            <svg
              viewBox="0 0 1440 96"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-12 sm:h-16 lg:h-20 block"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="heroWaveOuter" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0F2D85" stopOpacity="0.32" />
                  <stop offset="50%" stopColor="#1540B7" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#0F2D85" stopOpacity="0.32" />
                </linearGradient>
                <linearGradient id="heroWaveInner" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0B2265" stopOpacity="0.62" />
                  <stop offset="50%" stopColor="#1540B7" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#0B2265" stopOpacity="0.62" />
                </linearGradient>
              </defs>
              {/* Soft outer shadow arc */}
              <path
                d="M0,12 C340,72 520,76 720,76 C920,76 1100,72 1440,12 L1440,96 L0,96 Z"
                fill="url(#heroWaveOuter)"
              />
              {/* Darker aligned inner royal-blue curve ribbon */}
              <path
                d="M0,25 C340,81 520,84 720,84 C920,84 1100,81 1440,25 L1440,96 L0,96 Z"
                fill="url(#heroWaveInner)"
              />
              {/* Clean white foreground curve flowing seamlessly into Our Clients */}
              <path
                d="M0,38 C340,90 520,92 720,92 C920,92 1100,90 1440,38 L1440,96 L0,96 Z"
                fill="#ffffff"
              />
            </svg>
          </div>
        </section>

        {/* 2. OUR CLIENTS FULL-WIDTH EDGE-TO-EDGE MARQUEE SECTION */}
        <section className="w-full pt-4 pb-12 sm:pt-6 sm:pb-12 bg-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 text-center mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 font-neogen tracking-tight">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2557D6] via-[#1540B7] to-[#0F3296]">Clients</span>
            </h2>
          </div>

          {/* Full-bleed edge-to-edge running logo strip — no left/right container gaps, no cards */}
          <div className="w-full overflow-hidden py-2">
            <div className="flex w-max animate-client-marquee hover:[animation-play-state:paused]">
              {[0, 1].map((copyIdx) => (
                <div
                  key={copyIdx}
                  aria-hidden={copyIdx === 1}
                  className="flex shrink-0 items-center gap-14 sm:gap-20 lg:gap-24 pr-14 sm:pr-20 lg:pr-24"
                >
                  {CLIENT_MARQUEE_TRACK.map((client, idx) => (
                    <div
                      key={`${copyIdx}-${idx}-${client.name}`}
                      className="shrink-0 flex items-center justify-center"
                    >
                      <img
                        src={client.logo}
                        alt={client.name}
                        loading="eager"
                        decoding="async"
                        className="h-12 sm:h-14 md:h-16 w-auto max-w-[180px] sm:max-w-[230px] object-contain mix-blend-multiply transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. LOCKED SCROLL SERVICES SHOWCASE: WEBSITE -> SOFTWARE -> MOBILE APP */}
        <ServicesScrollShowcase services={services} />

        {/* 4. WIDE ROUNDED STORY SPLIT BANNER (Reference Layout, Existing Slate/Green Colors) */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="rounded-[32px] bg-slate-50 border border-slate-200/80 overflow-hidden shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Content */}
                <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 space-y-5 text-left">
                  <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-neogen leading-tight">
                    Crafted for Speed &amp; Growth
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 font-outfit leading-relaxed max-w-lg">
                    We partner with startups, SMEs, and enterprise teams to design custom platforms, mobile apps, and growth funnels with zero rigid templates.
                  </p>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <Link
                      href="/about"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#00C261] hover:bg-[#00A853] text-white font-bold text-xs uppercase tracking-wider font-outfit shadow-md shadow-emerald-500/20 transition-all hover:scale-[1.03]"
                    >
                      <span>About Our Team</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <div className="flex items-center gap-5">
                      <div className="flex flex-col items-center text-center gap-1">
                        <Code className="w-5 h-5 text-[#1540B7]" />
                        <span className="text-[10px] font-bold text-slate-700 font-outfit">Clean Code</span>
                      </div>
                      <div className="flex flex-col items-center text-center gap-1">
                        <Search className="w-5 h-5 text-[#00C261]" />
                        <span className="text-[10px] font-bold text-slate-700 font-outfit">SEO Ready</span>
                      </div>
                      <div className="flex flex-col items-center text-center gap-1">
                        <TrendingUp className="w-5 h-5 text-[#0038BD]" />
                        <span className="text-[10px] font-bold text-slate-700 font-outfit">Scalable</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Image */}
                <div className="lg:col-span-6 h-64 sm:h-80 lg:h-full min-h-[280px] relative">
                  <Image
                    src="/images/about-team.jpg"
                    alt="Together Tech team collaborating"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE EXPERTISE (H2 headings for each service) */}
        <section className="py-24 bg-white text-brandDark relative overflow-hidden md:hidden">
          <div className="max-w-7xl mx-auto px-6 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <h2 className="text-3xl md:text-5xl text-brandDark font-rustic">Our Service Verticals</h2>
              <p className="text-brandGray font-medium leading-relaxed font-biooris">We specialize in these 8 core divisions to deliver premium digital systems for your business.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'Website Development Services', slug: 'website-development', desc: 'Custom responsive designs, eCommerce sites, corporate portals, and landing pages with Next.js.', icon: Code },
                { title: 'Software Development Services', slug: 'software-development', desc: 'Bespoke CRM, ERP software, inventory systems, and business automation software for startups.', icon: Database },
                { title: 'Mobile App Development', slug: 'mobile-app-development', desc: 'High-performance cross-platform Android and iOS mobile app development using Flutter.', icon: Smartphone },
                { title: 'Digital Marketing Services', slug: 'digital-marketing', desc: 'Social media marketing, performance marketing, brand campaigns, and conversions.', icon: Users },
                { title: 'SEO Services', slug: 'seo-services', desc: 'On-page audits, local SEO, technical SEO, and schema configuration to rank in Google & AI search.', icon: Search },
                { title: 'Meta Ads Management', slug: 'meta-ads-management', desc: 'Targeted lead generation campaigns on Facebook and Instagram with pixel optimization.', icon: Zap },
                { title: 'UI UX Design', slug: 'ui-ux-design', desc: 'High-fidelity Figma prototypes, design systems, wireframes, and intuitive user experiences.', icon: Palette },
                { title: 'Branding & Graphic Design', slug: 'branding-graphic-design', desc: 'Logo design, corporate identity guides, visual graphics, and marketing creatives.', icon: Award },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="p-6 rounded-3xl bg-slate-50 border border-slate-200 hover:border-brandGreen/35 hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="w-10 h-10 rounded-xl bg-brandGreen/10 border border-brandGreen/25 flex items-center justify-center text-brandGreenDark">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-extrabold font-outfit text-brandDark">
                        {item.title}
                      </h3>
                      <p className="text-xs text-brandGray leading-relaxed font-biooris">{item.desc}</p>
                    </div>
                    <Link 
                      href={`/services/${item.slug}`} 
                      className="text-xs font-bold text-brandGreenDark hover:text-brandGreen flex items-center space-x-1.5 pt-2"
                      aria-label={`Learn more about ${item.title}`}
                    >
                      <span>Learn more <span className="sr-only">about {item.title}</span></span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. WHAT WE DO — INTERACTIVE SWIPE SHOWCASE (REPLACES WHY CHOOSE TOGETHER TECH) */}
        <WhatWeDoShowcase />

        {/* TOGETHER TECH VS TRADITIONAL AGENCIES (REPLACES OUR PROCESS) */}
        <TogetherTechVsTraditional />

        {/* 5. ARCHITECTURAL PRICING PACKAGES SHOWCASE */}
        <PricingShowcase packages={packages} />

        {/* 6. EXECUTIVE SPLIT FAQ SECTION */}
        <section className="py-16 sm:py-20 lg:py-24 bg-white text-slate-900 border-t border-slate-200/70">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              {/* Left Sticky Editorial Column */}
              <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6 text-left">
                <div className="space-y-3">
                  <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-950 font-neogen tracking-tight leading-[1.08]">
                    Frequently Asked{' '}
                    <span className="text-[#1540B7]">Questions</span>
                  </h2>
                  <p className="text-sm sm:text-[15px] text-slate-500 font-outfit leading-relaxed">
                    Clear answers on timelines, custom engineering, admin panels, mobile apps, and ongoing post-launch support.
                  </p>
                </div>

                <div className="pt-5 border-t border-slate-200/80 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400 font-outfit">
                    Still have questions?
                  </p>
                  <p className="text-sm text-slate-600 font-outfit leading-relaxed">
                    Speak directly with our senior engineering team for tailored technical guidance.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <Link
                      href="/contact"
                      className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-950 hover:text-[#1540B7] font-outfit transition-colors"
                    >
                      <span>Schedule a Call</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <span className="text-slate-300">|</span>
                    <a
                      href="tel:+918608193695"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-950 font-outfit transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#1540B7]" />
                      <span>+91 8608193695</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Crisp Hairline Editorial Accordion */}
              <div className="lg:col-span-8 border-t border-slate-200 divide-y divide-slate-200">
                {faqs.map((faq, index) => {
                  const isOpen = activeFaq === index;
                  return (
                    <div key={index} className="group">
                      <button
                        type="button"
                        onClick={() => toggleFaq(index)}
                        className="w-full py-5 sm:py-6 text-left flex items-center justify-between gap-6 cursor-pointer"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-5">
                          <span
                            className={`text-xs font-bold tabular-nums font-outfit transition-colors ${
                              isOpen ? 'text-[#1540B7]' : 'text-slate-400 group-hover:text-slate-600'
                            }`}
                          >
                            0{index + 1}
                          </span>
                          <span
                            className={`font-semibold text-base sm:text-[17px] font-outfit leading-snug transition-colors ${
                              isOpen ? 'text-[#1540B7]' : 'text-slate-900 group-hover:text-slate-950'
                            }`}
                          >
                            {faq.q}
                          </span>
                        </div>
                        <span
                          className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isOpen
                              ? 'border-[#1540B7] bg-[#1540B7] text-white rotate-45'
                              : 'border-slate-300 text-slate-500 group-hover:border-slate-900 group-hover:text-slate-900'
                          }`}
                        >
                          <Plus className="w-3.5 h-3.5 stroke-[2.2]" />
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
                            <div className="pb-6 pl-9 sm:pl-10 pr-8 text-sm sm:text-[15px] text-slate-600 font-outfit leading-relaxed">
                              {faq.a}
                            </div>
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </div>
    </ArcRevealHero>
  );
}
