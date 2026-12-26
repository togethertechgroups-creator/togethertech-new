'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

export interface ProjectCardProps {
  id: string;
  projectName: string;
  clientName: string;
  category: string;
  image: string;
  description: string;
  technologies: string;
}

export const ProjectCard: React.FC<{ project: ProjectCardProps }> = ({ project }) => {
  const techList = project.technologies 
    ? project.technologies.split(',').map((t) => t.trim()).filter(Boolean)
    : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="w-full h-full"
    >
      <Link 
        href={`/portfolio/${project.id}`}
        className="group relative h-full rounded-3xl bg-white border border-slate-200/80 hover:border-[#1540B7]/40 shadow-md hover:shadow-2xl hover:shadow-[#1540B7]/15 hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col justify-between block cursor-pointer"
        aria-label={`View details for ${project.projectName}`}
      >
        {/* Top Media Image Container */}
        <div className="relative w-full h-52 sm:h-56 overflow-hidden bg-slate-100">
          <Image 
            src={project.image} 
            alt={project.projectName} 
            fill
            className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />

          {/* Floating Category Badge */}
          <div className="absolute top-4 left-4 z-10">
            <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-white/40 text-slate-900 font-extrabold text-[10px] uppercase tracking-wider font-outfit shadow-xs">
              {project.category}
            </span>
          </div>

          {/* Floating Top-Right Action Arrow */}
          <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md border border-white/40 flex items-center justify-center text-slate-800 group-hover:bg-[#1540B7] group-hover:text-white transition-all duration-300 shadow-xs">
            <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
          </div>
        </div>

        {/* Card Body Content */}
        <div className="p-6 flex flex-col justify-between flex-grow space-y-4 text-left">
          
          <div className="space-y-2">
            {project.clientName && project.clientName.toLowerCase() !== project.projectName.toLowerCase() && (
              <span className="text-[11px] font-bold text-[#1540B7] uppercase tracking-wider font-outfit block">
                {project.clientName}
              </span>
            )}

            <h3 className="text-xl font-black font-neogen text-slate-900 group-hover:text-[#1540B7] transition-colors leading-snug">
              {project.projectName}
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 font-outfit leading-relaxed line-clamp-2">
              {project.description}
            </p>
          </div>

          {/* Technologies Chips */}
          {techList.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {techList.slice(0, 3).map((tech, i) => (
                <span 
                  key={i} 
                  className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/70 text-slate-700 font-bold text-[10px] uppercase tracking-wider font-outfit"
                >
                  {tech}
                </span>
              ))}
              {techList.length > 3 && (
                <span className="px-2 py-1 rounded-lg bg-slate-50 border border-slate-200/70 text-slate-500 font-bold text-[10px] font-outfit">
                  +{techList.length - 3}
                </span>
              )}
            </div>
          )}

          {/* Bottom Action Footer */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-800 group-hover:text-[#1540B7] transition-colors font-outfit">
              Explore Project
            </span>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#1540B7] group-hover:translate-x-1.5 transition-all" />
          </div>

        </div>
      </Link>
    </motion.div>
  );
};

export default ProjectCard;
