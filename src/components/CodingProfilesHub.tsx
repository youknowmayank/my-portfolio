import React from 'react';
import { motion } from 'framer-motion';
import { Code, Terminal, Zap, Award, Database, ExternalLink, Activity, BookOpen, Bot } from 'lucide-react';
import { codingProfiles } from '../data/portfolioData';
import { GithubIcon } from './Icons';

const iconMap: Record<string, React.ElementType> = {
  github: GithubIcon,
  code: Code,
  terminal: Terminal,
  zap: Zap,
  award: Award,
  database: Database,
  book: BookOpen,
  bot: Bot,
};

export const CodingProfilesHub: React.FC = () => {
  return (
    <section id="coding-profiles" className="py-24 sm:py-36 px-6 sm:px-12 md:px-16 relative z-10 border-t border-white/10 bg-transparent text-white font-sans">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-amber-400 uppercase tracking-widest bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20 font-bold">
              <Code className="w-3.5 h-3.5" />
              <span>12 // COMPETITIVE CODING &amp; AI HUBS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black font-display uppercase tracking-tight text-white">
              Coding &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-400 to-emerald-400">AI Profiles</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 font-light font-sans leading-relaxed">
              Verified problem-solving profiles, competitive programming ratings, open-source repositories, and machine learning hubs.
            </p>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-zinc-950/80 border border-white/10 font-mono text-xs text-zinc-400">
            <Activity className="w-4 h-4 text-emerald-400" />
            <span>7 Active Verified Tracks</span>
          </div>
        </div>

        {/* Coding Profile Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {codingProfiles.map((prof, idx) => {
            const IconComp = iconMap[prof.icon] || Code;
            return (
              <motion.div
                key={prof.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="p-7 rounded-3xl bg-zinc-950/80 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between space-y-6 shadow-xl group hover:-translate-y-1"
              >
                <div className="space-y-4">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:border-accent/40 transition-colors">
                      <IconComp className="w-5 h-5" />
                    </div>

                    <span className="text-[10px] font-mono uppercase px-3 py-1 rounded-full font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      {prof.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold font-display text-white">
                      {prof.platform}
                    </h3>
                    {prof.subtitle && (
                      <p className="text-xs font-mono text-accent font-semibold mt-0.5">
                        {prof.subtitle}
                      </p>
                    )}
                    <p className="text-xs font-mono text-zinc-500 mt-0.5">
                      @{prof.handle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
                    {prof.description}
                  </p>
                </div>

                {/* Footer Action Strip */}
                <div className="pt-4 border-t border-white/5 space-y-3">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/5 font-mono text-[11px] text-zinc-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    <span>{prof.metricsPlaceholder}</span>
                  </div>

                  {prof.url && (
                    <a
                      href={prof.url}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-2.5 rounded-xl bg-accent text-black font-bold font-mono text-xs flex items-center justify-center gap-2 hover:bg-white transition-colors shadow-md"
                      data-cursor="pointer"
                    >
                      <span>Visit {prof.platform}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
