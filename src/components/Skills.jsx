import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories, skillsMarquee } from '../data/skills';
import { FiDatabase, FiCpu, FiCode, FiCloud, FiCheckCircle, FiInfo } from 'react-icons/fi';

const categoryIcons = {
  "programming-data": <FiDatabase className="text-cyan-400" />,
  "machine-learning": <FiCpu className="text-indigo-400" />,
  "deep-learning-ai": <FiCode className="text-violet-400" />,
  "deployment-apps": <FiCloud className="text-blue-400" />
};

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredCategories = selectedCategory === 'all' 
    ? skillCategories 
    : skillCategories.filter(c => c.id === selectedCategory);

  return (
    <section 
      id="skills" 
      className="py-32 px-6 md:px-12 lg:px-16 relative bg-[#06070b] border-t border-white/5 overflow-hidden"
      aria-label="Technical Skills Matrix"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-4"
          >
            <span className="w-8 h-[1px] bg-cyan-400" />
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              04 // Technical Competency
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05]"
          >
            Verified domain matrix. <br />
            <span className="font-serif italic font-normal text-slate-300">Measured Depth.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base font-light leading-relaxed mt-4 max-w-2xl"
          >
            Rigorous classification separating production-tested proficiencies from academic studies to preserve absolute engineering integrity.
          </motion.p>
        </div>

        {/* Filter Navigation Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-white text-[#06070b] font-bold shadow-md shadow-white/10'
                : 'liquid-glass text-slate-400 hover:text-white border border-white/10'
            }`}
          >
            All Disciplines ({skillCategories.length})
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all cursor-pointer flex items-center gap-2 ${
                selectedCategory === cat.id
                  ? 'bg-white text-[#06070b] font-bold shadow-md shadow-white/10'
                  : 'liquid-glass text-slate-400 hover:text-white border border-white/10'
              }`}
            >
              <span>{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Categories Matrix Grid */}
        <div className="space-y-10">
          <AnimatePresence mode="wait">
            {filteredCategories.map((cat) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="p-6 sm:p-10 rounded-[2.2rem] liquid-glass border border-white/10"
              >
                {/* Discipline Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-5 border-b border-white/10">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                      {categoryIcons[cat.id]}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white uppercase tracking-tight">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-slate-400 font-light mt-0.5">
                        {cat.tagline}
                      </p>
                    </div>
                  </div>
                  <span className="px-3.5 py-1 rounded-full text-[11px] font-mono text-cyan-300 bg-cyan-950/30 border border-cyan-500/20">
                    {cat.badge}
                  </span>
                </div>

                {/* Structured Skill Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {cat.skills.map((skill, sIdx) => {
                    const isVerified = skill.level.includes("Proficient") || skill.level.includes("Implemented") || skill.level.includes("Shipped") || skill.level.includes("Applied");

                    return (
                      <div
                        key={sIdx}
                        className="p-5 rounded-2xl bg-[#090b14]/70 hover:bg-[#0f1322] border border-white/5 hover:border-cyan-500/30 transition-all duration-300 group flex flex-col justify-between space-y-3"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                            {skill.name}
                          </h4>
                          <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-md border ${
                            isVerified 
                              ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20' 
                              : 'bg-slate-500/10 text-slate-400 border-slate-500/20'
                          }`}>
                            {skill.level}
                          </span>
                        </div>

                        <p className="text-xs text-slate-400 font-light leading-relaxed">
                          {skill.note}
                        </p>

                        {/* Discrete Signal Ticks (Depth of Practice) */}
                        <div className="flex items-center gap-1 pt-1">
                          {[1, 2, 3, 4, 5].map((tick) => {
                            const isFilled = isVerified 
                              ? (skill.level === "Proficient" ? tick <= 5 : tick <= 4)
                              : tick <= 3;
                            return (
                              <div
                                key={tick}
                                className={`h-1 flex-1 rounded-full ${
                                  isFilled 
                                    ? (isVerified ? 'bg-cyan-400' : 'bg-slate-400') 
                                    : 'bg-white/10'
                                }`}
                              />
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Quiet Ticker Strip */}
        <div className="mt-16 w-full overflow-hidden fade-edges py-3 border-y border-white/5 select-none">
          <div className="flex w-max space-x-8 animate-ticker">
            {[...skillsMarquee, ...skillsMarquee].map((tool, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs font-mono text-slate-500 uppercase tracking-widest">
                <span className="text-cyan-400">/</span>
                <span>{tool}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
