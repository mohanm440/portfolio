import React from 'react';
import { motion } from 'framer-motion';
import { education } from '../data/education';
import { certifications } from '../data/certifications';
import { FiBookOpen, FiAward, FiCalendar, FiMapPin, FiCheckCircle } from 'react-icons/fi';

const Education = () => {
  return (
    <section 
      id="education" 
      className="py-32 px-6 md:px-12 lg:px-16 relative bg-[#06070b] border-t border-white/5"
      aria-label="Education and Certified Coursework"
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
              05 // Academic Heritage & Credentials
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05]"
          >
            Academic grounding. <br />
            <span className="font-serif italic font-normal text-slate-300">Continuous Mastery.</span>
          </motion.h2>
        </div>

        {/* 2-Column Editorial Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column (6 cols): Formal Education Timeline */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2 mb-6">
              <FiBookOpen className="text-cyan-400" />
              <span>Formal Degree Programs</span>
            </h3>

            <div className="space-y-4">
              {education.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-6 sm:p-7 rounded-[2rem] liquid-glass border border-white/10 hover:border-white/20 transition-all duration-300 group"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="px-3 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                      {item.score}
                    </span>
                    <span className="text-xs font-mono text-slate-500 flex items-center gap-1.5">
                      <FiCalendar className="text-[11px]" />
                      <span>{item.period}</span>
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white uppercase tracking-tight mb-1 group-hover:text-cyan-300 transition-colors">
                    {item.degree}
                  </h4>

                  <p className="text-xs text-slate-400 font-mono flex items-center gap-1.5 mb-3">
                    <FiMapPin className="text-slate-500 text-[11px]" />
                    <span>{item.college}</span>
                  </p>

                  {item.description && (
                    <p className="text-xs text-slate-400 leading-relaxed font-light border-t border-white/5 pt-3">
                      {item.description}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column (6 cols): Verified Training & Certifications */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2 mb-6">
              <FiAward className="text-purple-400" />
              <span>Verified Courses & Certifications</span>
            </h3>

            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-5 sm:p-6 rounded-[2rem] bg-[#090b14]/70 hover:bg-[#0f1322] border border-white/5 hover:border-white/15 transition-all duration-300 flex items-start gap-4 group"
                >
                  <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                    <FiCheckCircle className="text-xl" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
                        {cert.provider}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500">
                        {cert.date}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-white tracking-tight mb-1">
                      {cert.name}
                    </h4>

                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;
