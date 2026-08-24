import React from 'react';
import { motion } from 'framer-motion';
import { Layers, ShieldCheck } from 'lucide-react';
import { systemArchitectures } from '../data/portfolioData';

export const SystemArchitectureSection: React.FC = () => {
  return (
    <section id="how-i-build" className="py-24 sm:py-36 px-6 sm:px-12 md:px-16 relative z-10 border-t border-white/10 bg-transparent text-white font-sans">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-purple-400 uppercase tracking-widest bg-purple-500/10 px-3.5 py-1.5 rounded-full border border-purple-500/20 font-bold">
              <Layers className="w-3.5 h-3.5" />
              <span>09 // SYSTEM ARCHITECTURE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black font-display uppercase tracking-tight text-white">
              How I <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300">Build</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 font-light font-sans leading-relaxed">
              Clean, modular architecture diagrams showing how data and intelligence flow through client interfaces, backend services, and vector pipelines.
            </p>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-zinc-950/80 border border-white/10 font-mono text-xs text-zinc-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Deterministic &amp; Modular Architectures</span>
          </div>
        </div>

        {/* 2 Architecture Diagram Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {systemArchitectures.map((arch, idx) => (
            <motion.div
              key={arch.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="p-8 sm:p-10 rounded-3xl bg-zinc-950/80 border border-white/10 hover:border-white/20 transition-all space-y-6 shadow-2xl flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase px-3 py-1 rounded-full bg-white/5 border border-white/10 text-accent font-bold">
                    {arch.project}
                  </span>
                  <span className="text-xs font-mono text-zinc-500">SYSTEM FLOW 0{idx + 1}</span>
                </div>

                <h3 className="text-2xl font-bold font-display text-white">
                  {arch.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
                  {arch.description}
                </p>
              </div>

              {/* Sequential Steps Flow Container */}
              <div className="space-y-2.5 pt-2">
                {arch.flow.map((step, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-3.5 rounded-2xl bg-zinc-900/80 border border-white/5 flex items-center justify-between gap-4 font-mono text-xs group hover:border-accent/30 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-bold text-accent shrink-0">
                        {sIdx + 1}
                      </span>
                      <span className="font-bold text-white group-hover:text-accent transition-colors">{step.step}</span>
                    </div>

                    <span className="text-[11px] text-zinc-400 text-right font-sans hidden sm:inline">
                      {step.detail}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
