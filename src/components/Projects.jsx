import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import { FiX, FiGithub, FiExternalLink, FiCheckCircle, FiLayers } from 'react-icons/fi';

const Projects = () => {
  const [activeModalProject, setActiveModalProject] = useState(null);

  return (
    <section 
      id="projects" 
      className="py-32 px-6 md:px-12 lg:px-16 relative bg-[#06070b] border-t border-white/5"
      aria-label="Featured Engineering Projects"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-4"
          >
            <span className="w-8 h-[1px] bg-cyan-400" />
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              03 // Featured Implementations
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05]"
          >
            Engineered systems. <br />
            <span className="font-serif italic font-normal text-slate-300">Verified Outcomes.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base font-light leading-relaxed mt-4 max-w-2xl"
          >
            End-to-end architectures spanning live packet intrusion detection, time-series e-commerce demand forecasting, and retrieval-augmented documentation intelligence.
          </motion.p>
        </div>

        {/* Stack of Architectural Projects */}
        <div className="flex flex-col gap-16 lg:gap-20">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelectProject={setActiveModalProject}
            />
          ))}
        </div>

      </div>

      {/* Interactive Project Architecture Inspection Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] liquid-glass border border-white/20 p-6 sm:p-10 bg-[#0a0d18] shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModalProject(null)}
                aria-label="Close project modal"
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-slate-300 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <FiX className="text-xl" />
              </button>

              {/* Modal Header */}
              <div className="mb-6 pr-10">
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-2">
                  <span>PROJECT {activeModalProject.number}</span>
                  <span className="text-slate-600">/</span>
                  <span>{activeModalProject.category}</span>
                </div>
                <h3 id="modal-title" className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tight">
                  {activeModalProject.title}
                </h3>
                <p className="text-xs sm:text-sm font-mono text-slate-400 mt-1">
                  {activeModalProject.subtitle}
                </p>
              </div>

              {/* Image Preview */}
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 mb-6 bg-black/40">
                <img
                  src={activeModalProject.image}
                  alt={activeModalProject.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Architecture & Evaluation Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {activeModalProject.metrics.map((m, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                    <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-0.5">
                      {m.label}
                    </span>
                    <span className="text-xs font-semibold text-slate-200">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Core Features Breakdown */}
              <div className="mb-6 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono flex items-center gap-2">
                  <FiLayers className="text-cyan-400" />
                  <span>Key Architecture & Features</span>
                </h4>
                <ul className="space-y-2">
                  {activeModalProject.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 font-light">
                      <FiCheckCircle className="text-cyan-400 text-sm shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies Applied */}
              <div className="mb-8">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono mb-2">
                  Technologies Applied
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeModalProject.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono text-cyan-300 bg-cyan-950/40 border border-cyan-500/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
                {activeModalProject.githubUrl && (
                  <a
                    href={activeModalProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-full bg-white hover:bg-slate-200 text-[#06070b] text-xs font-semibold tracking-wider uppercase flex items-center gap-2 shadow-lg shadow-white/10 transition-all cursor-pointer"
                  >
                    <FiGithub />
                    <span>View Repository</span>
                    <FiExternalLink />
                  </a>
                )}
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="px-5 py-2.5 rounded-full liquid-glass text-slate-300 hover:text-white text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Close Inspection
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Projects;
