import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { FiGithub, FiLinkedin, FiMail, FiGlobe, FiArrowUp } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#06070b] py-14 px-6 md:px-12 lg:px-16 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand Monogram & Focus */}
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2.5 mb-2">
            <span className="w-6 h-6 rounded-full bg-cyan-400 text-[#06070b] flex items-center justify-center text-xs font-black">
              M
            </span>
            <span className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Mohan M.
            </span>
            <span className="text-slate-600">/</span>
            <span className="text-xs text-slate-400 font-mono">
              AI / ML Engineer
            </span>
          </div>
          <p className="text-xs text-slate-500 font-light max-w-sm">
            Intelligent architectures, explainable network anomaly detection, and real-time machine learning pipelines.
          </p>
        </div>

        {/* Social Actions & Return to Top */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex items-center space-x-2.5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-slate-400 hover:text-white border border-white/10 transition-colors"
            >
              <FiGithub size={16} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-slate-400 hover:text-cyan-400 border border-white/10 transition-colors"
            >
              <FiLinkedin size={16} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-slate-400 hover:text-purple-400 border border-white/10 transition-colors"
            >
              <FiMail size={16} />
            </a>
            <a
              href={personalInfo.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Portfolio"
              className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-slate-400 hover:text-blue-400 border border-white/10 transition-colors"
            >
              <FiGlobe size={16} />
            </a>
            <button
              onClick={scrollToTop}
              aria-label="Return to top"
              className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-slate-400 hover:text-white border border-white/10 transition-colors cursor-pointer"
              title="Return to top"
            >
              <FiArrowUp size={16} />
            </button>
          </div>

          <p className="text-[11px] font-mono text-slate-600">
            &copy; {currentYear} Mohan M. · Paavai Engineering College (82% CGPA)
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
