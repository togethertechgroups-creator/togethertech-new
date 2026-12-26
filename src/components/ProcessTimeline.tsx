"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, Palette, Code2, ShieldCheck, Rocket, 
  CheckCircle2, ArrowRight
} from 'lucide-react';

const steps = [
  {
    step: '01',
    title: 'Discovery & Plan',
    phase: 'Architecture',
    icon: Search,
    color: 'from-[#1540B7] to-[#2557D6]',
    lightBg: 'bg-blue-50 text-[#1540B7]',
    desc: 'Align on product requirements, target audience, and wireframe prototypes.',
    deliverable: 'Scope & Wireframe Flow',
  },
  {
    step: '02',
    title: 'UI/UX Design',
    phase: 'Prototyping',
    icon: Palette,
    color: 'from-[#1540B7] to-blue-600',
    lightBg: 'bg-blue-50 text-[#1540B7]',
    desc: 'High-fidelity Figma mockups, design tokens, and clickable prototypes.',
    deliverable: 'Figma Interactive Mockup',
  },
  {
    step: '03',
    title: 'Development',
    phase: 'Engineering',
    icon: Code2,
    color: 'from-indigo-600 to-cyan-600',
    lightBg: 'bg-indigo-50 text-indigo-700',
    desc: 'Clean scalable code, secure database structures, and high-speed APIs.',
    deliverable: 'Full-Stack Code & APIs',
  },
  {
    step: '04',
    title: 'QA & Testing',
    phase: 'Validation',
    icon: ShieldCheck,
    color: 'from-emerald-600 to-teal-600',
    lightBg: 'bg-emerald-50 text-emerald-700',
    desc: 'Lighthouse 95+ speed checks, cross-device testing, and bug audits.',
    deliverable: '95+ Speed & Bug-Free',
  },
  {
    step: '05',
    title: 'Deployment',
    phase: 'Go Live',
    icon: Rocket,
    color: 'from-amber-600 to-orange-600',
    lightBg: 'bg-amber-50 text-amber-700',
    desc: 'Cloud deployment, DNS routing, SSL certificates, and final hand-over.',
    deliverable: 'Domain Live & Handover',
  },
];

export default function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <div className="relative w-full max-w-7xl mx-auto pt-2 pb-0">
      
      {/* Background Connecting Line (Desktop) */}
      <div className="hidden lg:block absolute top-[44px] left-[6%] right-[6%] h-[2px] bg-slate-200/80 z-0" />

      {/* 5 Compact Process Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 relative z-10">
        {steps.map((item, idx) => {
          const Icon = item.icon;
          const isHovered = activeStep === idx;

          return (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              onMouseEnter={() => setActiveStep(idx)}
              onMouseLeave={() => setActiveStep(null)}
              className="relative group rounded-2xl p-5 bg-white border border-slate-200/80 hover:border-[#1540B7]/40 shadow-md hover:shadow-xl hover:shadow-[#1540B7]/10 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer"
            >
              {/* Sleek Top Colored Indicator Bar */}
              <div 
                className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${item.color} opacity-80 group-hover:opacity-100 transition-opacity`} 
              />

              {/* Header Row: Step Number & Icon */}
              <div className="flex items-center justify-between mb-3.5">
                <span className={`w-8 h-8 rounded-xl ${item.lightBg} font-black text-xs font-neogen flex items-center justify-center shadow-xs`}>
                  {item.step}
                </span>

                <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-[#1540B7] group-hover:text-white transition-colors duration-300">
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              {/* Body Content */}
              <div className="space-y-1.5 text-left mb-3">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#1540B7] font-outfit block">
                  {item.phase}
                </span>
                
                <h3 className="text-base font-black font-neogen text-slate-900 leading-snug group-hover:text-[#1540B7] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-600 font-outfit leading-relaxed line-clamp-2">
                  {item.desc}
                </p>
              </div>

              {/* Bottom Deliverable Chip */}
              <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 text-left">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span className="truncate">{item.deliverable}</span>
              </div>

              {/* Hover Ambient Sheen */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#1540B7]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          );
        })}
      </div>

    </div>
  );
}
