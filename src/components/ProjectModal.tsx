import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Cpu,
  Layers,
  ArrowRight,
  ShieldAlert,
  GraduationCap
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { Project } from '../types/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  React.useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
      if (window.__lenis) window.__lenis.stop();
    } else {
      document.body.style.overflow = '';
      if (window.__lenis) window.__lenis.start();
    }
    return () => {
      document.body.style.overflow = '';
      if (window.__lenis) window.__lenis.start();
    };
  }, [project]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[11000] flex items-center justify-center p-3 sm:p-6 overflow-hidden font-sans"
        data-lenis-prevent="true"
      >
        {/* Cinematic Frosted Glass Blur Backdrop */}
        <motion.div
          initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
          animate={{ opacity: 1, backdropFilter: 'blur(24px)' }}
          exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-2xl z-0"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[88vh] bg-[#0c0c0e]/90 border border-white/20 rounded-3xl shadow-[0_20px_70px_rgba(0,0,0,0.8)] backdrop-blur-2xl overflow-hidden z-10 flex flex-col my-auto text-white"
          data-lenis-prevent="true"
          onWheel={(e) => e.stopPropagation()}
        >
          {/* Top Header Bar */}
          <div className="p-6 border-b border-white/10 flex items-start justify-between gap-4 bg-zinc-950/80 sticky top-0 z-20 backdrop-blur-xl shrink-0">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-mono uppercase tracking-wider text-accent px-3 py-1 rounded-full bg-accent/10 border border-accent/20 font-bold">
                  {project.category}
                </span>

                {project.status && (
                  <span className={`text-[11px] font-mono uppercase px-2.5 py-0.5 rounded-full font-bold border ${
                    project.status === 'COMPLETED'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      : project.status === 'BUILDING'
                      ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      : 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                  }`}>
                    STATUS: {project.status}
                  </span>
                )}
              </div>

              <h2 className="text-2xl sm:text-4xl font-bold font-display text-white mt-2 tracking-tight">
                {project.title}
              </h2>
              <p className="text-zinc-400 text-xs sm:text-sm font-medium mt-1">
                {project.subtitle}
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors shrink-0"
              data-cursor="pointer"
              aria-label="Close Project Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content Body with smooth native wheel scroll */}
          <div
            className="p-6 sm:p-10 overflow-y-auto space-y-8 text-sm flex-1 overscroll-contain"
            data-lenis-prevent="true"
          >
            {/* 01 / OVERVIEW */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-accent">
                <span>01 / OVERVIEW</span>
              </div>
              <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed">
                {project.overview || project.longDescription || project.description}
              </p>
            </div>

            {/* 02 / PROBLEM & 03 / SOLUTION Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Problem */}
              <div className="p-5 rounded-2xl bg-rose-500/5 border border-rose-500/15 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-rose-400">
                  <AlertCircle className="w-4 h-4" />
                  <span>02 / THE PROBLEM</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
                  {project.problem || "Addressing developer friction and performance bottlenecks in existing traditional workflows."}
                </p>
              </div>

              {/* Solution */}
              <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/15 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                  <Lightbulb className="w-4 h-4" />
                  <span>03 / THE SOLUTION</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
                  {project.solution || "An architectural approach combining modular pipelines, low-latency execution, and intuitive interfaces."}
                </p>
              </div>
            </div>

            {/* 04 / FEATURES */}
            {project.features && project.features.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-sky-400">
                  <Layers className="w-4 h-4" />
                  <span>04 / KEY FEATURES &amp; CAPABILITIES</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-white/5 border border-white/5 flex items-start gap-3 text-xs text-zinc-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 05 / TECH STACK */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-purple-400">
                <Cpu className="w-4 h-4" />
                <span>05 / TECHNICAL STACK</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-zinc-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* 06 / WORKFLOW ARCHITECTURE */}
            {project.howItWorks && project.howItWorks.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-cyan-400">
                  <Cpu className="w-4 h-4" />
                  <span>06 / SYSTEM WORKFLOW ARCHITECTURE</span>
                </div>
                <div className="p-4 sm:p-6 rounded-2xl bg-white/5 border border-white/10 overflow-x-auto">
                  <div className="flex items-center gap-2 min-w-max">
                    {project.howItWorks.map((step, idx) => (
                      <React.Fragment key={idx}>
                        <div className="p-3 rounded-xl bg-black/60 border border-white/10 text-center space-y-1">
                          <span className="text-[10px] font-mono text-accent font-bold block">
                            STEP 0{idx + 1}
                          </span>
                          <span className="text-xs font-mono text-white font-bold block">
                            {step}
                          </span>
                        </div>
                        {idx < (project.howItWorks?.length || 0) - 1 && (
                          <ArrowRight className="w-4 h-4 text-zinc-600 shrink-0" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 07 / CHALLENGES SOLVED */}
            {project.challenges && project.challenges.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-amber-400">
                  <ShieldAlert className="w-4 h-4" />
                  <span>07 / TECHNICAL CHALLENGES &amp; ENGINEERING DECISIONS</span>
                </div>
                <div className="space-y-2">
                  {project.challenges.map((chal, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-white/5 border border-white/5 flex items-start gap-3 text-xs text-zinc-300"
                    >
                      <span className="text-accent font-mono font-bold">0{idx + 1}.</span>
                      <span>{chal}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 08 / WHAT I LEARNED */}
            {project.learnings && project.learnings.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-indigo-400">
                  <GraduationCap className="w-4 h-4" />
                  <span>08 / KEY ENGINEERING LEARNINGS</span>
                </div>
                <div className="space-y-2">
                  {project.learnings.map((learn, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-white/5 border border-white/5 flex items-start gap-3 text-xs text-zinc-300"
                    >
                      <span className="text-emerald-400 font-mono font-bold">✦</span>
                      <span>{learn}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Action Footer */}
          <div className="p-4 sm:p-6 border-t border-white/10 bg-zinc-900/80 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="text-xs font-mono text-zinc-400 flex items-center gap-2">
              <span>Source Repository:</span>
              <span className="text-white font-bold">{project.title.toLowerCase().replace(/\s+/g, '-')}</span>
            </div>

            <div className="flex items-center gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white font-mono text-xs flex items-center gap-2 transition-all"
                  data-cursor="pointer"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub Repo</span>
                </a>
              )}

              {project.hasLiveDemo ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2 rounded-xl bg-accent text-black font-display font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all hover:bg-white"
                  data-cursor="pointer"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <span className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-zinc-500 font-mono text-xs uppercase">
                  Live Demo Coming Soon
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
