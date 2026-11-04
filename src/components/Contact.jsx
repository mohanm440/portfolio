import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { FiMail, FiGithub, FiLinkedin, FiGlobe, FiDownload, FiSend, FiCheck, FiArrowUpRight } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const subjectLine = formData.subject || `Inquiry from ${formData.name} via Portfolio`;
    const bodyContent = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyContent)}`;
    
    window.location.href = mailtoUrl;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const directChannels = [
    {
      label: "Direct Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: <FiMail className="text-cyan-400" />
    },
    {
      label: "LinkedIn Network",
      value: "linkedin.com/in/mohansakthi",
      href: personalInfo.linkedin,
      icon: <FiLinkedin className="text-blue-400" />
    },
    {
      label: "Open Source Repositories",
      value: "github.com/mohanm440",
      href: personalInfo.github,
      icon: <FiGithub className="text-slate-200" />
    },
    {
      label: "Production Portfolio",
      value: "portfolio-mohanms.vercel.app",
      href: personalInfo.portfolioUrl,
      icon: <FiGlobe className="text-purple-400" />
    }
  ];

  return (
    <section 
      id="contact" 
      className="py-32 px-6 md:px-12 lg:px-16 relative bg-[#06070b] border-t border-white/5 overflow-hidden"
      aria-label="Initiate Collaboration"
    >
      {/* Background Soft Environmental Glow */}
      <div 
        className="absolute bottom-0 right-1/4 w-[600px] h-[400px] bg-gradient-to-t from-cyan-950/15 via-indigo-950/10 to-transparent rounded-full blur-[140px] pointer-events-none -z-1" 
        aria-hidden="true" 
      />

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
              06 // Transmissions
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight text-white uppercase leading-[0.96]"
          >
            Let's build <br />
            <span className="font-serif italic font-normal text-slate-300 normal-case">something intelligent.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base font-light leading-relaxed mt-4 max-w-2xl"
          >
            Open for full-time AI/ML Engineer, Data Science, and ML Ops opportunities. Whether you are solving zero-day anomalies or training high-throughput predictive models, let's connect.
          </motion.p>
        </div>

        {/* 2-Column Grid: Direct Channels & Interactive Dispatch Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column (5 cols): Verified Direct Channels & Resume Action */}
          <div className="lg:col-span-5 space-y-4">
            
            {directChannels.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                target={item.label !== "Direct Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="p-5 rounded-[1.8rem] liquid-glass border border-white/10 flex items-center justify-between group block transition-all duration-300 hover:border-white/20"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-0.5">
                      {item.label}
                    </span>
                    <span className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors truncate block">
                      {item.value}
                    </span>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:bg-cyan-500/20 transition-all">
                  <FiArrowUpRight className="text-sm group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </a>
            ))}

            {/* Resume Download Action Banner */}
            <div className="p-6 rounded-[2rem] bg-gradient-to-br from-cyan-950/30 to-indigo-950/30 border border-cyan-500/20 flex flex-col justify-between gap-4 mt-6">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400">
                  Curriculum Vitae
                </span>
                <h4 className="text-base font-bold text-white mt-1">
                  Candidate Dossier &amp; Resume (PDF)
                </h4>
                <p className="text-xs text-slate-400 font-light mt-1">
                  Full academic coursework, machine learning pipelines, and verified certifications.
                </p>
              </div>
              <a
                href={personalInfo.resumeUrl}
                download="Mohan_Resume.pdf"
                className="w-full py-3 px-6 rounded-full bg-white hover:bg-slate-200 text-[#06070b] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-white/10 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
              >
                <FiDownload />
                <span>Download Resume (PDF)</span>
              </a>
            </div>

          </div>

          {/* Right Column (7 cols): Direct Transmission Dispatch Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 p-6 sm:p-10 rounded-[2.5rem] liquid-glass border border-white/10 shadow-2xl"
          >
            <h3 className="text-sm font-mono uppercase tracking-wider text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>Direct Transmission Dispatch</span>
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Name / Lead *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Recruiter or Engineering Lead"
                    className="w-full px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                  Subject / Opportunity
                </label>
                <input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="AI/ML Engineer Opportunity / Technical Interview"
                  className="w-full px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about the engineering challenges or role requirements..."
                  className="w-full px-4 py-3.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-slate-600 text-xs focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-full bg-white hover:bg-slate-200 text-[#06070b] font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-white/10 transition-all cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
              >
                {submitted ? (
                  <>
                    <FiCheck className="text-base text-emerald-600" />
                    <span>Transmission Client Opened</span>
                  </>
                ) : (
                  <>
                    <FiSend className="text-sm" />
                    <span>Send Message (Email Client)</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
