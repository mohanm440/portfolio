import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import ThreeHeroCanvas from './ThreeHeroCanvas';

const Hero = () => {
  const [localTime, setLocalTime] = useState('');

  // Live IST local time clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format time in Indian Standard Time (IST)
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      };
      const timeStr = now.toLocaleTimeString('en-US', options).toLowerCase();
      setLocalTime(`IST ${timeStr}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full flex flex-col justify-between p-6 sm:p-10 lg:p-12 overflow-hidden bg-[#040406] text-white select-none"
      aria-label="Mohan M. — Creative AI / ML Engineer Portfolio"
    >
      {/* 3D Iridescent Fluid Pearl & Reflective Floor Canvas */}
      <ThreeHeroCanvas />

      {/* TOP HEADER BAR (Exact 4-column layout as reference image) */}
      <header className="relative z-20 w-full grid grid-cols-2 md:grid-cols-4 gap-6 text-[12px] font-mono leading-relaxed">
        
        {/* Col 1: Brand Monogram */}
        <div>
          <span className="font-black text-sm tracking-widest uppercase block text-white font-sans">
            MOHAN<br />M.
          </span>
        </div>

        {/* Col 2: Availability & Email Link */}
        <div className="text-slate-400">
          <span className="block text-slate-500 mb-0.5">Available for AI/ML roles:</span>
          <a 
            href={`mailto:${personalInfo.email}`}
            className="text-white hover:text-cyan-400 underline decoration-slate-600 underline-offset-4 transition-colors"
          >
            {personalInfo.email}
          </a>
        </div>

        {/* Col 3: Core Disciplines / Credentials */}
        <div className="hidden md:block text-slate-400">
          <span className="text-white font-semibold block">Paavai Eng. (82% CGPA)</span>
          <span>Python, TensorFlow, PyTorch</span><br />
          <span>Autoencoders, XGBoost, SHAP</span><br />
          <span>Streamlit, FastAPI, RAG</span>
        </div>

        {/* Col 4: Top-Right Navigation Links */}
        <nav className="flex flex-col items-end text-right space-y-1 text-slate-400">
          <button 
            onClick={() => scrollToSection('home')}
            className="text-white hover:text-cyan-400 transition-colors cursor-pointer flex items-center gap-1"
          >
            <span>Home</span>
            <span className="text-cyan-400">&lt;</span>
          </button>
          <button 
            onClick={() => scrollToSection('projects')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Projects
          </button>
          <button 
            onClick={() => scrollToSection('skills')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Skills
          </button>
          <button 
            onClick={() => scrollToSection('education')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Education
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Contact
          </button>
        </nav>

      </header>

      {/* CENTER STAGE: Left Big Typography & Right Intro Statement */}
      <div className="relative z-10 w-full my-auto py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pointer-events-none">
        
        {/* Left Side: "Creative AI ENGINEER." */}
        <div className="lg:col-span-5 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Elegant Script / Italic Serif Top Word */}
            <span className="font-italic-serif text-5xl sm:text-7xl lg:text-[7.5rem] text-white block leading-[0.95] drop-shadow-2xl">
              Creative
            </span>
            {/* Massive Bold Industrial Condensed Sans Bottom Word */}
            <h1 className="font-display-condensed text-6xl sm:text-8xl lg:text-[10.5rem] tracking-tight text-white block leading-[0.88] drop-shadow-2xl">
              AI ENGINEER.
            </h1>
          </motion.div>
        </div>

        {/* Center Gap for 3D Floating Iridescent Sphere */}
        <div className="lg:col-span-3 hidden lg:block" aria-hidden="true" />

        {/* Right Side: Editorial Statement */}
        <div className="lg:col-span-4 lg:pl-4 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-[13px] font-mono leading-relaxed text-slate-300 space-y-4 max-w-md"
          >
            <p>
              Hi! I'm Mohan M., an India-based <strong className="text-white font-bold">AI / ML Engineer</strong> and <strong className="text-white font-bold">Cyber Security graduate</strong>.
            </p>
            <p>
              Graduated with an <strong className="text-cyan-400 font-bold">82% CGPA</strong> from Paavai Engineering College. My focus lies in creating <strong className="text-white font-bold">explainable AI architectures</strong>, real-time intrusion anomaly detection with <strong className="text-white font-bold">Autoencoders &amp; XGBoost</strong>, and scalable machine learning applications.
            </p>
            <div className="pt-2 flex items-center gap-4">
              <a 
                href={personalInfo.resumeUrl}
                download="Mohan_Resume.pdf"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-white underline underline-offset-4 transition-colors"
              >
                Download Resume (PDF) &rarr;
              </a>
            </div>
          </motion.div>
        </div>

      </div>

      {/* BOTTOM FOOTER BAR (Exact layout as reference image) */}
      <footer className="relative z-20 w-full grid grid-cols-2 md:grid-cols-4 gap-6 items-end text-[11px] font-mono text-slate-400">
        
        {/* Col 1: Dynamic Local Time */}
        <div>
          <span className="block text-slate-500 uppercase tracking-wider text-[10px]">Local time</span>
          <span className="text-white font-semibold">{localTime || 'IST 4:45 p.m.'}</span>
        </div>

        {/* Col 2: Social Links */}
        <div className="flex flex-col space-y-0.5">
          <a 
            href={personalInfo.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors"
          >
            Github
          </a>
          <a 
            href={personalInfo.linkedin} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors"
          >
            LinkedIn
          </a>
          <a 
            href={personalInfo.portfolioUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors"
          >
            Portfolio
          </a>
        </div>

        {/* Col 3: Technical Signature Tag */}
        <div className="hidden md:block text-slate-500 text-[10px]">
          <span>THREE.JS GLSL SHADER</span><br />
          <span>IRIDESCENT FLUID CORE</span>
        </div>

        {/* Col 4: Copyright & Brand */}
        <div className="text-right">
          <span className="text-slate-500 block text-[10px]">&copy; 2026</span>
          <span className="text-white font-bold tracking-widest uppercase font-sans">
            MOHAN M.
          </span>
        </div>

      </footer>

    </section>
  );
};

export default Hero;
