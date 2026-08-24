import React from 'react';
import { motion } from 'framer-motion';
import { Compass, MapPin } from 'lucide-react';
import { techRoadmapTiers } from '../data/portfolioData';

export const TechRoadmapSection: React.FC = () => {
  return (
    <section id="roadmap" className="py-24 sm:py-36 px-6 sm:px-12 md:px-16 relative z-10 border-t border-white/10 bg-transparent text-white font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full border border-accent/20 font-bold">
              <Compass className="w-3.5 h-3.5" />
              <span>11 // ACADEMIC &amp; ENGINEERING ROADMAP</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black font-display uppercase tracking-tight text-white">
              My Tech <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-cyan-300 to-purple-400">Journey</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 font-light font-sans leading-relaxed">
              From low-level computer science foundations to modern software systems and artificial intelligence engineering.
            </p>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-zinc-950/80 border border-white/10 font-mono text-xs text-zinc-400">
            <MapPin className="w-4 h-4 text-accent" />
            <span>Structured Multi-Tier Curriculum</span>
          </div>
        </div>

        {/* Vertical Stepper Roadmap Timeline */}
        <div className="space-y-6 relative before:absolute before:inset-0 before:left-6 md:before:left-8 before:w-[2px] before:bg-white/10 before:z-0">
          {techRoadmapTiers.map((tier, idx) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative z-10 pl-14 md:pl-20"
            >
              {/* Stepper Node Marker */}
              <div className="absolute left-3.5 md:left-5.5 top-6 -translate-x-1/2 w-6 h-6 rounded-full bg-zinc-950 border-2 border-accent flex items-center justify-center text-[10px] font-bold text-accent shadow-lg shadow-sky-500/20">
                {idx + 1}
              </div>

              {/* Tier Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-zinc-950/90 border border-white/10 hover:border-white/20 transition-all space-y-4 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-zinc-500">TIER {tier.number}</span>
                    <h3 className="text-lg sm:text-2xl font-black font-display text-white">
                      {tier.title}
                    </h3>
                  </div>

                  <span className={`text-[11px] font-mono uppercase px-3 py-1 rounded-full font-bold border ${
                    tier.status === 'CURRENTLY LEARNING'
                      ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                      : tier.status === 'EXPLORING'
                      ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                      : 'bg-purple-500/15 text-purple-400 border-purple-500/30'
                  }`}>
                    {tier.status}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
                  {tier.subtitle}
                </p>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {tier.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs font-mono text-zinc-200 bg-white/5 border border-white/10 rounded-xl"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-white/5 font-mono text-xs text-accent/90">
                  <span className="text-zinc-500">// FOCUS: </span>
                  <span>{tier.highlight}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
