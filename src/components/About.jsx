import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { FiShield, FiCpu, FiEye, FiCheckCircle, FiAward, FiActivity, FiLayers } from 'react-icons/fi';

const About = () => {
  const [activeTab, setActiveTab] = useState('anomaly'); // 'anomaly' | 'forecasting'

  return (
    <section 
      id="about" 
      className="py-32 px-6 md:px-12 lg:px-16 relative bg-[#06070b] border-t border-white/5"
      aria-label="About Mohan M."
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Section Header */}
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
              02 // Philosophical Foundation
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05]"
          >
            Security rigor meets <br />
            <span className="font-serif italic font-normal text-slate-300">Algorithmic Intelligence.</span>
          </motion.h2>
        </div>

        {/* 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column (6 cols): Deep Narrative & Academic Heritage */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6 text-slate-300 text-base sm:text-lg leading-relaxed font-light"
          >
            <p className="text-slate-200 font-normal">
              Most machine learning models fail in production not because of algorithmic limits, but because they are treated as fragile black boxes unable to explain their decisions under adversarial pressure.
            </p>

            <p>
              Holding a <strong>Bachelor of Engineering in Cyber Security</strong> from <strong>Paavai Engineering College</strong> (graduated with an <strong>82% CGPA</strong>), I approach AI from a defensive, systems-level perspective: every neural architecture must be resilient, validated against leakage, and mathematically interpretable by human operators.
            </p>

            <p>
              My hands-on research unites unsupervised <strong>Autoencoders</strong> with <strong>XGBoost</strong> classifiers and <strong>TreeSHAP</strong> attribution to detect zero-day network traffic intrusions in real time. Rather than relying on simple heuristics, my models analyze high-dimensional packet flows and output human-readable security rationale.
            </p>

            {/* Academic Heritage Card */}
            <div className="p-6 rounded-2xl liquid-glass border border-white/10 mt-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                  <FiAward className="text-xl" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-base font-bold text-white uppercase tracking-wider">
                      Paavai Engineering College
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-cyan-400/10 text-cyan-300 border border-cyan-400/20">
                      82% CGPA
                    </span>
                  </div>
                  <p className="text-xs font-mono text-slate-400 mb-2">
                    BE Cyber Security · Nov 2022 – May 2026
                  </p>
                  <p className="text-xs text-slate-400 font-light">
                    Specialized coursework in Network Security Protocols, Deep Neural Networks, Intrusion Detection Architectures, and Statistical Machine Learning.
                  </p>
                </div>
              </div>
            </div>

            {/* NoviTech Internship Callout */}
            <div className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-slate-400 font-light">
              <FiCheckCircle className="text-cyan-400 shrink-0 text-sm" />
              <span>
                Applied commercial ETL and predictive regression models on multi-source datasets during my internship at <strong>NoviTech R&D</strong>.
              </span>
            </div>

          </motion.div>

          {/* Right Column (6 cols): Interactive Technical Attribution Visualizer */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <div className="p-6 sm:p-8 rounded-3xl liquid-glass border border-white/10 space-y-6 shadow-2xl">
              
              {/* Header with Live Switcher */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-300">
                  <FiActivity className="text-cyan-400" />
                  <span>XAI Attribution Engine</span>
                </div>
                <div className="flex rounded-lg p-1 bg-black/40 border border-white/10 text-[11px] font-mono">
                  <button
                    onClick={() => setActiveTab('anomaly')}
                    className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                      activeTab === 'anomaly' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Flow Anomaly
                  </button>
                  <button
                    onClick={() => setActiveTab('forecasting')}
                    className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                      activeTab === 'forecasting' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-semibold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Sales Forecast
                  </button>
                </div>
              </div>

              {activeTab === 'anomaly' ? (
                /* Interactive Model Diagram for Project 1 */
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span>Target: UNSW-NB15 Packet Flow #8921</span>
                    <span className="text-red-400 font-semibold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-ping" />
                      Zero-Day Threat (Autoencoder Score: 0.94)
                    </span>
                  </div>

                  {/* SHAP Feature Contribution Bars */}
                  <div className="space-y-3 pt-2">
                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1">
                        <span className="text-slate-300">Reconstruction Error (Autoencoder)</span>
                        <span className="text-cyan-400">+0.48 SHAP</span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full w-[88%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1">
                        <span className="text-slate-300">SYN Packet Burst Rate / s</span>
                        <span className="text-cyan-400">+0.32 SHAP</span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full w-[74%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1">
                        <span className="text-slate-300">Inter-Arrival Time Variance</span>
                        <span className="text-cyan-400">+0.21 SHAP</span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full w-[56%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1">
                        <span className="text-slate-400">Payload Entropy Delta</span>
                        <span className="text-slate-400">+0.11 SHAP</span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-slate-600 rounded-full w-[32%]" />
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/50 border border-white/5 text-[11px] font-mono text-slate-400 leading-normal">
                    <strong className="text-white">Explanation: </strong>
                    Autoencoder reconstruction loss spiked above threshold <code className="text-cyan-300">&theta; = 0.042</code> alongside anomalous SYN burst velocities, triggering XGBoost threat confirmation.
                  </div>
                </div>
              ) : (
                /* Interactive Model Diagram for Project 2 */
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span>Target: Meesho SKU Demand Horizon</span>
                    <span className="text-emerald-400 font-semibold">Validation: TimeSeriesSplit CV</span>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1">
                        <span className="text-slate-300">7-Day Rolling Order Velocity</span>
                        <span className="text-indigo-400">Weight: 38%</span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 rounded-full w-[82%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1">
                        <span className="text-slate-300">Festival Season Indicator Flag</span>
                        <span className="text-indigo-400">Weight: 26%</span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 rounded-full w-[64%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-mono mb-1">
                        <span className="text-slate-300">Historical Cancellation Ratio</span>
                        <span className="text-indigo-400">Weight: 22%</span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500 rounded-full w-[54%]" />
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/50 border border-white/5 text-[11px] font-mono text-slate-400 leading-normal">
                    <strong className="text-white">Decision Logic: </strong>
                    Automated triage categorizes inventory velocity into <span className="text-emerald-300 font-semibold">Reorder</span>, <span className="text-amber-300 font-semibold">Monitor</span>, or <span className="text-slate-400 font-semibold">Deprioritize</span> without lookahead leakage.
                  </div>
                </div>
              )}

              {/* Four Pillar Micro Tags */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-2.5">
                  <FiShield className="text-cyan-400 text-sm" />
                  <span className="text-xs text-slate-300 font-mono">Zero-Day Anomaly</span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 flex items-center gap-2.5">
                  <FiEye className="text-purple-400 text-sm" />
                  <span className="text-xs text-slate-300 font-mono">TreeSHAP Explainability</span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;
