"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, Check, ChevronLeft, ChevronRight, Sparkles,
  Code, Smartphone, Cpu, Layers, Palette, Search,
  Terminal, BarChart, Database, Award, Users, Zap
} from 'lucide-react';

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

interface ServiceData {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  features: string;
}

interface ServicesSectionStackProps {
  services: ServiceData[];
}

export default function ServicesSectionStack({ services }: ServicesSectionStackProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const total = services.length;
  if (total === 0) return null;

  const currentService = services[currentIndex] || services[0];

  const featuresList = currentService.features
    ? currentService.features.split(',').map((f) => f.trim()).slice(0, 4)
    : [];

  // Auto-advance timer (7 seconds), pauses on hover
  useEffect(() => {
    if (isPaused || total <= 1) return;

    timerRef.current = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 6000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, isPaused, total]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  const handleSelect = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  return (
    <div 
      className="w-full max-w-6xl mx-auto py-6 relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* 1. Interactive Service Tab Pills */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-10 px-2">
        {services.map((service, idx) => {
          const ServiceIcon = getServiceIcon(service.slug);
          const isActive = idx === currentIndex;
          return (
            <button
              key={service.id}
              onClick={() => handleSelect(idx)}
              className={`relative px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold font-outfit transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                isActive 
                  ? 'text-white shadow-lg shadow-[#1540B7]/25' 
                  : 'text-slate-600 hover:text-slate-900 bg-white/70 hover:bg-white border border-slate-200/80 shadow-xs'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeServicePill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2557D6] via-[#1540B7] to-[#0F3296] z-0"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">
                <ServiceIcon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
              </span>
              <span className="relative z-10 truncate max-w-[120px] sm:max-w-none">
                {service.title.split(' ')[0]} {service.title.split(' ')[1] || ''}
              </span>
            </button>
          );
        })}
      </div>

      {/* 2. Showcase Container */}
      <div className="relative w-full flex items-center justify-center">
        
        {/* Active Foreground Showcase Card */}
        <div className="relative w-full z-10">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentService.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 50, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -direction * 50, scale: 0.97 }}
              transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
              className="relative w-full rounded-[32px] sm:rounded-[40px] bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-2xl shadow-slate-900/10 p-6 sm:p-10 lg:p-12 overflow-hidden"
            >
              {/* Subtle Ambient Blue Glow Accent */}
              <div className="absolute -top-24 -left-24 w-72 h-72 bg-[#1540B7]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                
                {/* Left Side: Content & Features */}
                <div className="lg:col-span-6 flex flex-col justify-between space-y-6 text-left">
                  
                  {/* Top Counter */}
                  <div className="flex items-center justify-end">
                    <span className="text-xs font-bold text-slate-400 font-neogen tracking-widest uppercase">
                      0{currentIndex + 1} <span className="text-slate-300">/</span> 0{total}
                    </span>
                  </div>

                  {/* Heading */}
                  <div className="space-y-2.5">
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black font-neogen text-slate-900 leading-tight tracking-tight">
                      {currentService.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 font-outfit font-normal leading-relaxed">
                      {currentService.shortDescription}
                    </p>
                  </div>

                  {/* Dynamic Feature Checklist Chips */}
                  {featuresList.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      {featuresList.map((feature, idx) => (
                        <div 
                          key={idx} 
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-50 hover:bg-blue-50/50 border border-slate-100 transition-colors"
                        >
                          <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-emerald-600" />
                          </div>
                          <span className="text-xs font-semibold text-slate-700 truncate font-outfit">{feature}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Action CTA & Learn More */}
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/services/${currentService.slug}`}
                      className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-slate-950 hover:bg-[#1540B7] text-white font-bold text-xs uppercase tracking-wider font-outfit shadow-xl hover:shadow-2xl hover:shadow-[#1540B7]/25 transition-all duration-300"
                    >
                      <span>Explore Service Details</span>
                      <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                        <ArrowRight className="w-3.5 h-3.5 text-white" />
                      </span>
                    </Link>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#1540B7] transition-colors font-outfit px-3 py-2"
                    >
                      <span>Request Proposal</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                </div>

                {/* Right Side: Interactive Mockup Showcase */}
                <div className="lg:col-span-6 relative">
                  <div className="relative w-full h-[260px] sm:h-[320px] lg:h-[380px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 bg-slate-950 group/img">
                    
                    {/* Mockup Frame Header / Topbar */}
                    <div className="absolute top-0 inset-x-0 h-9 bg-slate-900/90 backdrop-blur-md z-20 flex items-center px-4 justify-between border-b border-white/10">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 font-semibold tracking-wider">
                        togethertech.io/{currentService.slug}
                      </span>
                      <div className="w-8" />
                    </div>

                    {/* Image with subtle zoom on hover */}
                    <div className="relative w-full h-full pt-9">
                      <picture>
                        <source
                          srcSet={currentService.image.replace(/\.jpg$/, '.webp')}
                          type="image/webp"
                        />
                        <img
                          src={currentService.image}
                          alt={currentService.title}
                          className="w-full h-full object-cover transform group-hover/img:scale-105 transition-transform duration-700 ease-out"
                          loading="eager"
                          decoding="async"
                        />
                      </picture>
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                    </div>

                    {/* Floating Bottom Pill Badge */}
                    <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
                      <div className="px-3.5 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/15 text-white flex items-center gap-2 text-[11px] font-bold font-outfit shadow-lg">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Ready For Production Deployment</span>
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* 3. Navigation Controls & Animated Progress */}
      <div className="flex items-center justify-between mt-8 px-4">
        
        {/* Dot Pagination */}
        <div className="flex items-center gap-2">
          {services.map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex 
                  ? 'w-8 bg-[#1540B7]' 
                  : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Prev / Next Action Arrows */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrev}
            className="w-11 h-11 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 hover:text-[#1540B7] shadow-md hover:shadow-lg flex items-center justify-center transition-all duration-300 active:scale-95 cursor-pointer"
            aria-label="Previous Service"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="w-11 h-11 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 hover:text-[#1540B7] shadow-md hover:shadow-lg flex items-center justify-center transition-all duration-300 active:scale-95 cursor-pointer"
            aria-label="Next Service"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>

    </div>
  );
}
