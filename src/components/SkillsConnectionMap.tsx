import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Network, ArrowRight } from 'lucide-react';
import { techConnectionGroups } from '../data/portfolioData';

export const SkillsConnectionMap: React.FC = () => {
  const [activeGroup, setActiveGroup] = useState<string>('ai-pipeline');

  return (
    <section id="skills-map" className="py-24 sm:py-36 px-6 sm:px-12 md:px-16 relative z-10 border-t border-white/10 bg-transparent text-white font-sans">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-sky-400 uppercase tracking-widest bg-sky-500/10 px-3.5 py-1.5 rounded-full border border-sky-500/20 font-bold">
              <Network className="w-3.5 h-3.5" />
              <span>08 // SKILL SYNAPSE MAP</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black font-display uppercase tracking-tight text-white">
              How My Skills <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-300 to-purple-400">Connect</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 font-light font-sans leading-relaxed">
              How theoretical computer science fundamentals, programming languages, backend architectures, and AI models interconnect into unified engineering workflows.
            </p>
          </div>

          {/* Group Switcher Tabs */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-zinc-950/80 border border-white/15 backdrop-blur-xl shrink-0 font-mono text-xs">
            {techConnectionGroups.map((group) => (
              <button
                key={group.id}
                onClick={() => setActiveGroup(group.id)}
                className={`px-4 py-2 rounded-xl transition-all font-bold ${
                  activeGroup === group.id
                    ? 'bg-accent text-black shadow-lg'
                    : 'text-zinc-400 hover:text-white'
                }`}
                data-cursor="pointer"
              >
                {group.id === 'ai-pipeline' ? 'AI & Systems Pipeline' : 'CS Fundamentals Flow'}
              </button>
            ))}
          </div>
        </div>

        {/* Active Flow Graph Visualizer Container */}
        {techConnectionGroups
          .filter((g) => g.id === activeGroup)
          .map((g) => (
            <motion.div
              key={g.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="p-8 sm:p-12 rounded-3xl bg-zinc-950/80 border border-white/15 backdrop-blur-xl shadow-2xl space-y-8"
            >
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                  {g.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed max-w-3xl">
                  {g.description}
                </p>
              </div>

              {/* Sequential Relational Node Graph */}
              <div className="p-6 rounded-2xl bg-zinc-900/60 border border-white/10 overflow-x-auto">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs sm:text-sm">
                  {g.flow.map((node, idx) => (
                    <React.Fragment key={idx}>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 hover:border-accent/40 text-white font-bold flex items-center gap-2 shadow-md group transition-all"
                      >
                        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                        <span className="group-hover:text-accent transition-colors">{node}</span>
                      </motion.div>

                      {idx < g.flow.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-zinc-600 shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Insights Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10 font-mono text-xs text-zinc-400">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <span className="text-accent font-bold block">01 / Foundation</span>
                  <p className="text-zinc-300 text-xs font-sans">Strong low-level semantics (C/Java) inform clean higher-level software design.</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <span className="text-purple-400 font-bold block">02 / Backend &amp; APIs</span>
                  <p className="text-zinc-300 text-xs font-sans">FastAPI and Node provide asynchronous high-concurrency plumbing.</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <span className="text-emerald-400 font-bold block">03 / AI Synthesis</span>
                  <p className="text-zinc-300 text-xs font-sans">RAG and Vector DBs ground modern LLM outputs in verified real-time data.</p>
                </div>
              </div>
            </motion.div>
          ))}
      </div>
    </section>
  );
};
