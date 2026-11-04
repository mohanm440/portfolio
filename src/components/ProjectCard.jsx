import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiMaximize2, FiArrowUpRight, FiLayers } from 'react-icons/fi';

const ProjectCard = ({ project, index, onSelectProject }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-[2rem] liquid-glass border border-white/10 hover:border-white/20 transition-all duration-500 overflow-hidden shadow-2xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 lg:p-10">
        
        {/* Media / Visual Showcase Column (6 cols) */}
        <div className={`lg:col-span-6 relative overflow-hidden rounded-2xl border border-white/10 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
          <div 
            onClick={() => onSelectProject(project)}
            className="relative aspect-video w-full overflow-hidden bg-[#0a0d18] cursor-pointer"
          >
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
            />
            {/* Subtle gradient vignette to protect text and indicators */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#06070b]/90 via-transparent to-transparent pointer-events-none" />

            {/* Index Badge */}
            <div className="absolute top-3 left-3 px-3 py-1 rounded-full liquid-glass border border-white/10 text-[11px] font-mono font-bold text-white tracking-widest uppercase">
              PROJECT {project.number}
            </div>

            {/* MotionSites Signature Media-Card Hover Pill (Expanding 38px -> 154px) */}
            <div className="absolute bottom-4 right-4 mcard-pill pointer-events-none shadow-xl">
              <span className="mcard-label text-[#06070b]">View Details</span>
              <div className="mcard-icon text-[#06070b]">
                <FiArrowUpRight className="text-base" />
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specification & Architectural Solution (6 cols) */}
        <div className={`lg:col-span-6 flex flex-col justify-between space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
          
          <div>
            {/* Category Eyebrow & Timeline */}
            <div className="flex items-center gap-2.5 text-xs font-mono text-cyan-400 tracking-wider uppercase mb-2">
              <span>{project.category}</span>
              <span className="text-slate-600">/</span>
              <span className="text-slate-400">{project.year}</span>
            </div>

            {/* Main Title */}
            <h3 
              onClick={() => onSelectProject(project)}
              className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase leading-snug mb-2 cursor-pointer hover:text-cyan-300 transition-colors"
            >
              {project.title}
            </h3>

            {/* Subtitle Architecture */}
            <p className="text-xs sm:text-sm font-mono text-slate-400 mb-4">
              {project.subtitle}
            </p>

            {/* Problem & Solution */}
            <div className="space-y-3 text-slate-300 text-xs sm:text-sm leading-relaxed font-light">
              <p>
                <strong className="text-slate-100 font-semibold">The Problem: </strong>
                {project.problem}
              </p>
              <p>
                <strong className="text-slate-100 font-semibold">Engineered Solution: </strong>
                {project.solution}
              </p>
            </div>
          </div>

          {/* Key Metrics Chips */}
          <div className="grid grid-cols-2 gap-2.5 py-2.5 border-y border-white/5">
            {project.metrics.slice(0, 2).map((m, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                <span className="block text-[10px] uppercase font-mono tracking-wider text-slate-500 mb-0.5">
                  {m.label}
                </span>
                <span className="text-xs font-semibold text-slate-200">
                  {m.value}
                </span>
              </div>
            ))}
          </div>

          {/* Technologies Badges */}
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-slate-300 bg-white/[0.03] border border-white/5"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Explicit Actions: Inspect Architecture & GitHub */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => onSelectProject(project)}
              className="px-5 py-2.5 rounded-full bg-white hover:bg-slate-200 text-[#06070b] text-xs font-semibold tracking-wider uppercase flex items-center gap-2 transition-all cursor-pointer shadow-md shadow-white/10 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Inspect Architecture</span>
              <FiMaximize2 />
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full liquid-glass text-slate-300 hover:text-white text-xs font-semibold tracking-wider uppercase flex items-center gap-2 border border-white/10 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                title="View GitHub Repository"
              >
                <FiGithub className="text-sm text-cyan-400" />
                <span>GitHub</span>
                <FiArrowUpRight className="text-xs text-slate-500" />
              </a>
            )}
          </div>

        </div>

      </div>
    </motion.article>
  );
};

export default ProjectCard;
