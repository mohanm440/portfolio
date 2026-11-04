import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiDownload } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Show floating navbar only when scrolled past the hero opening
      setScrolled(window.scrollY > 150);

      const sections = ['home', 'about', 'projects', 'skills', 'education', 'contact'];
      const scrollPos = window.scrollY + 180;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 px-4 sm:px-6 lg:px-12 pt-4 pointer-events-none transition-all duration-500 ${
        scrolled ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        {/* Brand Monogram */}
        <div className="pointer-events-auto">
          <a 
            href="#home" 
            className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full liquid-glass border border-white/10 hover:border-white/30 transition-all duration-300 group"
          >
            <span className="w-5 h-5 rounded-full bg-cyan-400 text-[#040406] flex items-center justify-center text-[10px] font-black">
              M
            </span>
            <span className="text-[11px] font-bold tracking-wider text-slate-100 uppercase font-mono">
              Mohan M.
            </span>
          </a>
        </div>

        {/* Center Floating Pill Menu (Desktop) */}
        <nav 
          aria-label="Main Navigation"
          className="pointer-events-auto hidden md:flex items-center gap-1 px-4 py-1.5 rounded-full liquid-glass border border-white/10 shadow-2xl backdrop-blur-2xl"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-3.5 py-1 text-xs font-mono uppercase tracking-wider transition-colors rounded-full ${
                  isActive ? 'text-cyan-400 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-pill"
                    transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
                    className="absolute inset-0 bg-white/10 rounded-full border border-white/10 -z-10"
                  />
                )}
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right Action Button & Mobile Toggle */}
        <div className="pointer-events-auto flex items-center gap-3">
          <a
            href={personalInfo.resumeUrl}
            download="Mohan_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-1.5 rounded-full liquid-glass text-xs font-mono font-semibold uppercase tracking-wider text-slate-200 hover:text-white border border-white/10 transition-all duration-300"
          >
            <FiDownload className="text-cyan-400" />
            <span>Resume</span>
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-full liquid-glass text-slate-200 hover:text-white focus:outline-none"
          >
            {isOpen ? <FiX className="text-base" /> : <FiMenu className="text-base" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto md:hidden max-w-sm mx-auto mt-3 p-4 rounded-3xl liquid-glass border border-white/15 shadow-2xl backdrop-blur-2xl flex flex-col gap-1.5 bg-[#080910]/95"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-colors ${
                    isActive ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30' : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <div className="pt-2 border-t border-white/10 mt-1">
              <a
                href={personalInfo.resumeUrl}
                download="Mohan_Resume.pdf"
                onClick={() => setIsOpen(false)}
                className="w-full py-2.5 px-4 rounded-full bg-white text-[#040406] font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <FiDownload />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
