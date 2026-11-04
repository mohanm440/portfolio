import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiGithub, FiExternalLink, FiCheckCircle, FiLayers, FiCpu } from 'react-icons/fi';
import { projects } from '../data/projects';

const ProjectShowcase = () => {
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 bg-[#07070a] text-slate-100">
        <div className="text-center p-8 rounded-3xl glass-panel border border-white/10 max-w-md">
          <h2 className="text-2xl font-bold uppercase mb-4 text-white">Project Not Found</h2>
          <Link to="/#projects" className="text-indigo-400 hover:text-indigo-300 font-mono text-sm underline">
            Return to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 md:px-12 lg:px-24 max-w-6xl mx-auto bg-[#07070a] text-slate-100">
      
      <Link 
        to="/#projects" 
        className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-400 hover:text-indigo-300 transition-colors mb-10 px-4 py-2 rounded-full glass-panel border border-white/10"
      >
        <FiArrowLeft />
        <span>Back to All Projects</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Category & Index */}
        <div className="flex items-center gap-3 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-3">
          <span>PROJECT {project.number}</span>
          <span>•</span>
          <span>{project.category}</span>
          <span>•</span>
          <span className="text-slate-500">{project.year}</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight uppercase leading-tight mb-3">
          {project.title}
        </h1>

        <p className="text-sm sm:text-base font-mono text-indigo-400 mb-8">
          {project.subtitle}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-10">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-xl text-xs font-mono text-indigo-300 bg-indigo-950/40 border border-indigo-500/20"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap gap-4 mb-12">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-mono uppercase tracking-wider shadow-lg shadow-indigo-600/30 transition-all"
            >
              <FiGithub />
              <span>Verified Repository</span>
              <FiExternalLink />
            </a>
          )}
        </div>

        {/* Hero Visual */}
        <div className="relative aspect-video w-full rounded-3xl overflow-hidden border border-white/10 mb-12 bg-black/60 shadow-2xl">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Architecture Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {project.metrics.map((metric, idx) => (
            <div key={idx} className="p-4 rounded-2xl glass-panel border border-white/5">
              <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1">
                {metric.label}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-200">
                {metric.value}
              </span>
            </div>
          ))}
        </div>

        {/* Problem & Solution Detail */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="p-6 rounded-3xl glass-panel border border-white/10">
            <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              <span>The Problem Space</span>
            </h3>
            <p className="text-sm text-slate-300 font-light leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="p-6 rounded-3xl glass-panel border border-white/10">
            <h3 className="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              <span>The Engineered Solution</span>
            </h3>
            <p className="text-sm text-slate-300 font-light leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Features Checklist */}
        <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-white/10">
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-300 mb-4 flex items-center gap-2">
            <FiLayers className="text-indigo-400" />
            <span>Implemented Pipeline & Features</span>
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.features.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                <FiCheckCircle className="text-cyan-400 text-sm shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

      </motion.div>
    </div>
  );
};

export default ProjectShowcase;
