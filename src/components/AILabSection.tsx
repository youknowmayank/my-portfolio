import React from 'react';
import { motion } from 'framer-motion';
import { Bot, FileText, Brain, Cpu, Eye, Mic, Sparkles, GitBranch } from 'lucide-react';
import { aiExperiments } from '../data/portfolioData';
import { GithubIcon } from './Icons';

const iconMap: Record<string, React.ElementType> = {
  bot: Bot,
  'file-text': FileText,
  brain: Brain,
  cpu: Cpu,
  eye: Eye,
  mic: Mic,
  sparkles: Sparkles,
  'git-branch': GitBranch,
};

export const AILabSection: React.FC = () => {
  return (
    <section id="ai-lab" className="py-24 sm:py-36 px-6 sm:px-12 md:px-16 relative z-10 border-t border-white/10 bg-transparent text-white font-sans">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full border border-accent/20">
              <Sparkles className="w-3.5 h-3.5" />
              <span>05 // NEURAL EXPLORATIONS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black font-display uppercase tracking-tight text-white">
              AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-cyan-300 to-purple-400">Lab</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 font-light font-sans leading-relaxed">
              Experiments, prototypes, and explorations in artificial intelligence, RAG memory systems, and autonomous agent workflows.
            </p>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-zinc-400 shrink-0">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span>8 Active Concept Tracks</span>
          </div>
        </div>

        {/* 8 AI Experiment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {aiExperiments.map((exp, idx) => {
            const IconComp = iconMap[exp.icon] || Bot;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="p-6 rounded-3xl bg-zinc-950/80 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between space-y-6 group hover:-translate-y-1 shadow-lg"
              >
                <div className="space-y-4">
                  {/* Top Bar: Number & Status Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-zinc-500">{exp.number}</span>
                    <span className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full font-bold border ${
                      exp.status === 'EXPERIMENT'
                        ? 'bg-purple-500/10 text-purple-300 border-purple-500/25'
                        : exp.status === 'BUILDING'
                        ? 'bg-amber-500/10 text-amber-300 border-amber-500/25'
                        : 'bg-zinc-800 text-zinc-400 border-white/10'
                    }`}>
                      {exp.status}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent group-hover:border-accent/30 transition-colors">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold font-display text-white group-hover:text-accent transition-colors leading-tight">
                      {exp.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                    {exp.description}
                  </p>
                </div>

                {/* Bottom Tech Tags & GitHub Button */}
                <div className="space-y-4 pt-4 border-t border-white/5">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((t) => (
                      <span key={t} className="px-2 py-0.5 text-[10px] font-mono text-zinc-400 bg-white/5 border border-white/5 rounded-md">
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={exp.githubUrl || "https://github.com/youknowmayank"}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white font-mono text-xs flex items-center justify-center gap-2 transition-colors"
                    data-cursor="pointer"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>View Repository</span>
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
