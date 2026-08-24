import React from 'react';
import { motion } from 'framer-motion';
import { Hammer } from 'lucide-react';
import { currentlyBuilding } from '../data/portfolioData';

export const CurrentlyBuildingSection: React.FC = () => {
  return (
    <section id="currently-building" className="py-24 sm:py-36 px-6 sm:px-12 md:px-16 relative z-10 border-t border-white/10 bg-transparent text-white font-sans">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-amber-400 uppercase tracking-widest bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20 font-bold">
              <Hammer className="w-3.5 h-3.5" />
              <span>06 // ACTIVE DEV FOCUS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black font-display uppercase tracking-tight text-white">
              Currently <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400">Building</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 font-light font-sans leading-relaxed">
              Things I'm actively learning, experimenting with, and engineering daily as a Computer Science student.
            </p>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-zinc-950/80 border border-white/10 font-mono text-xs text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>3 Active Learning Workstreams</span>
          </div>
        </div>

        {/* 3 Active Focus Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {currentlyBuilding.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-zinc-950/80 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between space-y-6 group hover:-translate-y-1 shadow-xl"
            >
              <div className="space-y-4">
                {/* Header Strip */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-zinc-500">{item.number} // TRACK</span>
                  <span className={`text-[11px] font-mono uppercase px-3 py-1 rounded-full font-bold border ${
                    item.status === 'BUILDING'
                      ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                      : item.status === 'EXPLORING'
                      ? 'bg-sky-500/15 text-sky-300 border-sky-500/30'
                      : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  }`}>
                    {item.status}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold font-display text-white group-hover:text-accent transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Technologies & Focus */}
              <div className="space-y-4 pt-4 border-t border-white/5 font-mono text-xs">
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase text-zinc-400 font-bold block">Current Focus:</span>
                  <p className="text-zinc-300 text-xs font-sans leading-relaxed">
                    {item.focus}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[11px] font-mono text-zinc-300 bg-white/5 border border-white/10 rounded-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
