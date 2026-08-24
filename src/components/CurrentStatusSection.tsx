import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Award, GitPullRequest, Users, Code, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { openOpportunities } from '../data/portfolioData';

const iconMap: Record<string, React.ElementType> = {
  briefcase: Briefcase,
  award: Award,
  'git-pull-request': GitPullRequest,
  users: Users,
  code: Code,
};

export const CurrentStatusSection: React.FC<{ onOpenContact: () => void }> = ({ onOpenContact }) => {
  return (
    <section id="status" className="py-24 sm:py-36 px-6 sm:px-12 md:px-16 relative z-10 border-t border-white/10 bg-transparent text-white font-sans">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20 font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>15 // STUDENT AVAILABILITY</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black font-display uppercase tracking-tight text-white">
              Current <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400">Status</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 font-light font-sans leading-relaxed">
              Currently focused on learning, building, and growing as a Computer Science &amp; Engineering student at Sharda University.
            </p>
          </div>

          <button
            onClick={onOpenContact}
            className="px-6 py-3 rounded-2xl bg-white text-black font-display font-black text-xs uppercase tracking-wider hover:bg-accent transition-colors flex items-center gap-2 shadow-lg shrink-0"
            data-cursor="pointer"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Opportunity Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {openOpportunities.map((opp, idx) => {
            const IconComp = iconMap[opp.icon] || Briefcase;
            return (
              <motion.div
                key={opp.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-7 rounded-3xl bg-zinc-950/80 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between space-y-4 shadow-xl group hover:-translate-y-1"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent group-hover:border-accent/40 transition-colors">
                      <IconComp className="w-5 h-5" />
                    </div>

                    <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {opp.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-display text-white group-hover:text-accent transition-colors">
                    {opp.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
                    {opp.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center gap-2 font-mono text-[11px] text-zinc-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Available for 2026</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
