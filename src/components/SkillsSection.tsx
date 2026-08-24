import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Laptop, Globe, Sparkles, Binary, Database, Wrench, Brain, Cloud, Bot, Palette } from 'lucide-react';
import { skillDomains } from '../data/portfolioData';

const getDomainIcon = (iconName: string) => {
  switch (iconName) {
    case 'laptop':
      return <Laptop className="w-5 h-5 text-emerald-400" />;
    case 'globe':
      return <Globe className="w-5 h-5 text-sky-400" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5 text-purple-400" />;
    case 'bot':
      return <Bot className="w-5 h-5 text-cyan-400" />;
    case 'binary':
      return <Binary className="w-5 h-5 text-amber-400" />;
    case 'database':
      return <Database className="w-5 h-5 text-rose-400" />;
    case 'cloud':
      return <Cloud className="w-5 h-5 text-blue-400" />;
    case 'tools':
      return <Wrench className="w-5 h-5 text-teal-400" />;
    case 'palette':
      return <Palette className="w-5 h-5 text-fuchsia-400" />;
    case 'brain':
      return <Brain className="w-5 h-5 text-pink-400" />;
    default:
      return <Sparkles className="w-5 h-5 text-accent" />;
  }
};

export const SkillsSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <section id="skills" className="py-20 sm:py-36 md:py-48 px-4 sm:px-10 md:px-16 relative z-10 border-t border-white/10 bg-transparent text-white">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="font-mono text-xs text-accent uppercase tracking-widest block">
              // TECHNICAL EXPERTISE &amp; ARSENAL
            </span>
            <h2 className="text-3xl sm:text-6xl md:text-7xl font-black font-display uppercase tracking-[-0.03em] text-white leading-none">
              Skills &amp; Expertise
            </h2>
          </div>

          <p className="text-zinc-400 text-sm max-w-sm font-sans leading-relaxed">
            Specialized toolkit spanning programming paradigms, modern web systems, deep learning algorithms, databases, and foundational computer science.
          </p>
        </div>

        {/* Interactive Timeline Progress Track with Luminous Dot */}
        <div className="relative w-full h-[2px] bg-white/10 rounded-full my-6 hidden lg:block">
          <motion.div
            className="absolute -top-[5px] w-3 h-3 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/80 ring-4 ring-emerald-400/20"
            animate={{
              left: `${(activeIdx / (skillDomains.length - 1)) * 96}%`,
            }}
            transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          />
        </div>

        {/* Skills Cards Grid (Matching Reference Design from Image 2) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {skillDomains.map((domain, idx) => {
            const isActive = activeIdx === idx;

            return (
              <motion.div
                key={domain.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={`group relative p-5 sm:p-7 rounded-2xl transition-all duration-300 flex flex-col justify-between space-y-6 cursor-pointer overflow-hidden border ${
                  isActive
                    ? 'bg-[#101016] border-emerald-400/60 shadow-2xl shadow-emerald-500/10 scale-[1.02]'
                    : 'bg-zinc-950/60 border-white/10 hover:border-white/25 hover:bg-zinc-900/60'
                }`}
                data-cursor="pointer"
              >
                {/* Top Active Beacon Indicator */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getDomainIcon(domain.icon)}
                  </div>

                  {isActive && (
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-md shadow-emerald-400/80 animate-pulse" />
                  )}
                </div>

                {/* Domain Title & Description */}
                <div className="space-y-2.5">
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-white group-hover:text-emerald-300 transition-colors tracking-tight">
                    {domain.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
                    {domain.description}
                  </p>
                </div>

                {/* Monospace Tag Chips */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                  {domain.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-[11px] font-mono text-zinc-300 bg-white/5 border border-white/10 rounded-md group-hover:border-white/20 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
