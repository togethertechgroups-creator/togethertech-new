'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowRight, Check, Sparkles } from 'lucide-react';

interface ServicesScrollShowcaseProps {
  services: any[];
}

interface ScrollServiceItem {
  step: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  isCutout?: boolean;
  imageClassName?: string;
  features: string[];
  deliverableLabel: string;
  inputRange: number[];
  opacityRange: number[];
  cardYRange: number[];
  imgYRange: number[];
  imgScaleRange: number[];
}

interface ServiceSlideProps {
  item: ScrollServiceItem;
  isActive: boolean;
  progress: MotionValue<number>;
  prefersReducedMotion: boolean;
}

/**
 * Single scroll-scrubbed service slide stacked in the shared stage grid cell.
 * Keeping all slides mounted in the same grid cell eliminates layout height shifts
 * and image decode stalls, creating a fluid cross-dissolve linked directly to scroll.
 */
function ServiceSlide({ item, isActive, progress, prefersReducedMotion }: ServiceSlideProps) {
  const opacity = useTransform(progress, item.inputRange, item.opacityRange);
  const cardY = useTransform(progress, item.inputRange, item.cardYRange);
  const imgY = useTransform(progress, item.inputRange, item.imgYRange);
  const imgScale = useTransform(progress, item.inputRange, item.imgScaleRange);

  return (
    <motion.div
      aria-hidden={!isActive}
      style={prefersReducedMotion ? undefined : { opacity }}
      className={`col-start-1 row-start-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center px-5 sm:px-8 lg:px-10 pt-6 sm:pt-8 pb-0 will-change-[opacity] ${
        prefersReducedMotion && !isActive ? 'hidden' : ''
      } ${isActive ? 'relative z-20 pointer-events-auto' : 'relative z-10 pointer-events-none'}`}
    >
      {/* LEFT TEXT BLOCK */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: cardY }}
        className="lg:col-span-3 relative z-20 order-2 lg:order-1 pb-2 lg:pb-10 will-change-transform"
      >
        <div className="rounded-2xl bg-white/95 border border-slate-200/80 shadow-lg shadow-slate-900/5 p-5 sm:p-6 space-y-4 text-left">
          <div className="space-y-2.5">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-neogen leading-tight">
              {item.title}
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-600 font-outfit leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="pt-1">
            <Link
              href={`/services/${item.slug}`}
              tabIndex={isActive ? 0 : -1}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1540B7] hover:bg-[#0F3296] text-white font-bold text-[11px] uppercase tracking-wider font-outfit shadow-md shadow-[#1540B7]/25 transition-all hover:scale-[1.03]"
            >
              <span>Explore {item.title.split(' ')[0]}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </motion.div>

      {/* CENTER IMAGE BLOCK: Pop-Out Cutout Anchored at Bottom Edge */}
      <div
        className="lg:col-span-6 relative z-10 order-1 lg:order-2 flex items-end justify-center self-end lg:-mx-10 xl:-mx-14"
        style={{ clipPath: 'inset(-320px -48px 0 -48px)' }}
      >
        {item.isCutout ? (
          <motion.img
            src={item.image}
            alt={item.title}
            loading="eager"
            decoding="async"
            style={
              prefersReducedMotion
                ? undefined
                : { y: imgY, scale: imgScale, transformOrigin: '50% 100%' }
            }
            className={`w-full h-auto object-contain object-bottom drop-shadow-[0_24px_48px_rgba(21,64,183,0.18)] select-none will-change-transform ${
              item.imageClassName ||
              'max-w-[600px] lg:max-w-[660px] xl:max-w-[740px] max-h-[420px] sm:max-h-[500px] lg:max-h-[560px] xl:max-h-[620px] -mt-10 sm:-mt-16 lg:-mt-28 xl:-mt-32'
            }`}
          />
        ) : (
          <motion.div
            style={prefersReducedMotion ? undefined : { y: imgY, scale: imgScale }}
            className="w-full max-w-[580px] lg:max-w-[620px] xl:max-w-[660px] pb-6 sm:pb-8 lg:pb-10 lg:-mt-16 flex items-end justify-center will-change-transform"
          >
            <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border-4 border-white shadow-2xl shadow-[#1540B7]/20 bg-slate-900">
              <img
                src={item.image}
                alt={item.title}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>
        )}
      </div>

      {/* RIGHT TEXT BLOCK */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: cardY }}
        className="lg:col-span-3 relative z-20 order-3 pb-6 lg:pb-10 will-change-transform"
      >
        <div className="rounded-2xl bg-white/95 border border-slate-200/80 shadow-lg shadow-slate-900/5 p-5 sm:p-6 space-y-4 text-left">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#1540B7] block font-outfit">
            {item.deliverableLabel}
          </span>

          <div className="space-y-2.5">
            {item.features.map((feat, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs font-semibold text-slate-700 font-outfit">
                <span className="w-4 h-4 mt-0.5 rounded-full bg-emerald-100 text-[#00C261] flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </span>
                <span className="leading-snug">{feat}</span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
            <Link
              href="/contact"
              tabIndex={isActive ? 0 : -1}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1540B7] hover:text-[#0F3296] font-outfit transition-colors"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <Link
              href="/services"
              tabIndex={isActive ? 0 : -1}
              className="text-[11px] font-bold text-slate-500 hover:text-slate-900 font-outfit transition-colors"
            >
              All Services →
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ServicesScrollShowcase({ services }: ServicesScrollShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState(0);

  const findService = (slug: string, fallbackTitle: string) =>
    services.find((s) => s.slug === slug || s.title?.toLowerCase() === fallbackTitle.toLowerCase());

  const webSvc = findService('website-development', 'Website Development');
  const softSvc = findService('software-development', 'Software Development');
  const mobSvc = findService('mobile-app-development', 'Mobile App Development');

  const items: ScrollServiceItem[] = [
    {
      step: '01',
      slug: webSvc?.slug || 'website-development',
      title: webSvc?.title || 'Website Development',
      description:
        webSvc?.shortDescription ||
        'We build ultra-fast, responsive, and SEO-optimized websites using Next.js and React engineered to turn visitors into customers.',
      image: '/images/services/web-showcase.png',
      isCutout: true,
      deliverableLabel: 'What You Get',
      features: webSvc?.features
        ? webSvc.features.split(',').map((f: string) => f.trim()).slice(0, 4)
        : [
            'Responsive Website Development',
            'Business Website Design',
            'Corporate Website Development',
            'Ecommerce Website Development',
          ],
      inputRange: [0, 0.21, 0.34, 1],
      opacityRange: [1, 1, 0, 0],
      cardYRange: [0, 0, -18, -18],
      imgYRange: [0, 0, 24, 24],
      imgScaleRange: [1, 1.015, 0.96, 0.96],
    },
    {
      step: '02',
      slug: softSvc?.slug || 'software-development',
      title: softSvc?.title || 'Software Development',
      description:
        softSvc?.shortDescription ||
        'Tailored business software, cloud dashboards, GST billing systems, and automated portals built cleanly around your exact operations.',
      image: '/images/services/software-showcase-v2.png',
      isCutout: true,
      imageClassName:
        'max-w-[445px] sm:max-w-[485px] lg:max-w-[510px] xl:max-w-[570px] max-h-[360px] sm:max-h-[405px] lg:max-h-[435px] xl:max-h-[480px] -mt-7 sm:-mt-12 lg:-mt-20 xl:-mt-24',
      deliverableLabel: 'Core Capabilities',
      features: softSvc?.features
        ? softSvc.features.split(',').map((f: string) => f.trim()).slice(0, 4)
        : [
            'Custom CRM & ERP Workflows',
            'Real-Time Analytics & Reports',
            'Role-Based Secure Access',
            'Cloud APIs & Database Scaling',
          ],
      inputRange: [0, 0.23, 0.37, 0.60, 0.74, 1],
      opacityRange: [0, 0, 1, 1, 0, 0],
      cardYRange: [20, 20, 0, 0, -18, -18],
      imgYRange: [34, 34, 0, 0, 24, 24],
      imgScaleRange: [0.96, 0.96, 1, 1.015, 0.96, 0.96],
    },
    {
      step: '03',
      slug: mobSvc?.slug || 'mobile-app-development',
      title: mobSvc?.title || 'Mobile App Development',
      description:
        mobSvc?.shortDescription ||
        'Native-feel mobile applications engineered with Flutter featuring instant push alerts, clean UX, and seamless backend sync.',
      image: '/images/services/mobile-showcase.png',
      isCutout: true,
      deliverableLabel: 'App Features',
      features: mobSvc?.features
        ? mobSvc.features.split(',').map((f: string) => f.trim()).slice(0, 4)
        : [
            'Android & iOS with Flutter',
            '60 FPS Native Performance',
            'Play Store & App Store Launch',
            'Live Push & API Integration',
          ],
      inputRange: [0, 0.62, 0.76, 1],
      opacityRange: [0, 0, 1, 1],
      cardYRange: [20, 20, 0, 0],
      imgYRange: [34, 34, 0, -4],
      imgScaleRange: [0.96, 0.96, 1, 1.01],
    },
  ];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Spring smoothing damps discrete mouse-wheel notches into liquid-smooth progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
    restDelta: 0.0002,
  });

  const progressBarWidth = useTransform(smoothProgress, [0, 1], ['33.33%', '100%']);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const nextIdx = latest < 0.29 ? 0 : latest < 0.68 ? 1 : 2;
    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const handleStepClick = (idx: number) => {
    setActiveIndex(idx);
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const scrollTop = window.scrollY || window.pageYOffset;
    const sectionStart = scrollTop + rect.top;
    const scrollableDistance = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetProgress = idx === 0 ? 0.05 : idx === 1 ? 0.48 : 0.9;
    const targetY = sectionStart + scrollableDistance * targetProgress;

    const lenis = (window as unknown as { lenis?: { scrollTo: (y: number) => void } }).lenis;
    if (lenis && typeof lenis.scrollTo === 'function') {
      lenis.scrollTo(targetY);
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      id="services-scroll-section"
      className="relative bg-white"
      style={{ height: prefersReducedMotion ? 'auto' : '255vh' }}
    >
      <div
        className={`${
          prefersReducedMotion ? 'py-16' : 'sticky top-0 min-h-screen flex flex-col justify-center pt-20 pb-8 sm:pt-24 sm:pb-10'
        } max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12`}
      >
        {/* Clean Left Section Header */}
        <div className="mb-10 sm:mb-12 lg:mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-5xl font-black text-slate-900 font-neogen tracking-tight whitespace-nowrap">
            Services We{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2557D6] via-[#1540B7] to-[#0F3296]">
              Offer
            </span>
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500 font-outfit max-w-sm">
            Scroll to explore our core engineering solutions — websites, software, and mobile apps.
          </p>
        </div>

        {/* Locked-Height Symmetrical 3-Column Stage Card */}
        <div className="relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[#F7FAFF] via-white to-[#EEF4FF] border border-[#1540B7]/15 shadow-[0_24px_75px_rgba(21,64,183,0.12)] overflow-visible">
          {/* Inner Rounded Clip Layer for Soft Background Glows */}
          <div className="pointer-events-none absolute inset-0 rounded-[28px] sm:rounded-[36px] overflow-hidden" aria-hidden="true">
            <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#1540B7]/10 blur-3xl" />
            <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-emerald-400/10 blur-3xl" />
          </div>

          {/* All 3 slides share the same grid cell so card height never jumps during scroll */}
          <div className="grid grid-cols-1 grid-rows-1">
            {items.map((item, idx) => (
              <ServiceSlide
                key={item.slug}
                item={item}
                isActive={idx === activeIndex}
                progress={smoothProgress}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </div>

        {/* Smooth Scroll Progress Footer Below Card */}
        <div className="mt-4 px-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500 font-outfit">
            <Sparkles className="w-3.5 h-3.5 text-[#1540B7]" />
            <span>
              {activeIndex < 2
                ? `Scroll down for ${items[activeIndex + 1].title}`
                : 'All 3 core services explored — scroll to continue'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {!prefersReducedMotion && (
              <div className="hidden sm:block w-24 h-1 rounded-full bg-slate-200 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-[#1540B7]"
                  style={{ width: progressBarWidth }}
                />
              </div>
            )}
            <div className="flex items-center gap-1.5">
              {items.map((item, idx) => (
                <button
                  key={item.step}
                  type="button"
                  aria-label={`Jump to ${item.title}`}
                  onClick={() => handleStepClick(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex ? 'w-8 bg-[#1540B7]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
