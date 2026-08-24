import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { ArcReactorCore } from './ArcReactorCore';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onOpenContact: () => void;
}

const roles = [
  'CSE Student • Sharda Univ',
  'AI & Generative AI Builder',
  'Full-Stack Developer',
  'DSA & Java Explorer',
  'RAG & Agentic Systems'
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProjects,
  onOpenContact,
}) => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  // Rotating roles interval
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const textVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="relative min-h-[90vh] lg:min-h-screen flex flex-col justify-between pt-28 sm:pt-32 lg:pt-36 pb-8 sm:pb-12 px-4 sm:px-8 md:px-12 lg:px-16 overflow-hidden">
      {/* Background Soft Glow Spotlight */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] lg:w-[750px] h-[300px] sm:h-[450px] bg-gradient-to-tr from-sky-500/10 via-purple-500/10 to-transparent rounded-full blur-[140px] pointer-events-none" />

      {/* Editorial Meta Kicker */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4 sm:mb-6"
      >
        {/* Left Side: Animated Rotating Role Indicator */}
        <div className="overflow-hidden min-w-0">
          <motion.div
            variants={textVariants}
            className="flex items-center gap-2.5 font-mono text-xs sm:text-sm tracking-wider uppercase text-zinc-400"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
            </span>

            <AnimatePresence mode="wait">
              <motion.span
                key={roles[currentRoleIndex]}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="text-white font-bold tracking-wide truncate"
              >
                {roles[currentRoleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Right Side: Editorial Telemetry Metadata */}
        <div className="overflow-hidden min-w-0 shrink-0">
          <motion.div
            variants={textVariants}
            className="font-mono text-xs text-zinc-500 uppercase tracking-widest flex items-center gap-2"
          >
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              ONLINE
            </span>
            <span>//</span>
            <span>60 FPS</span>
            <span>//</span>
            <span>© {personalInfo.year}</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Main Responsive Kinetic Title & Pure Moving Tony Stark Arc Reactor */}
      <div className="max-w-7xl mx-auto w-full my-auto py-4 sm:py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
          {/* Left Column: Big Kinetic Bold Title */}
          <div className="lg:col-span-8 overflow-visible min-w-0">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-2 w-full"
            >
              <div className="overflow-visible w-full">
                <motion.h1
                  variants={textVariants}
                  className="font-black font-display uppercase select-none drop-shadow-2xl max-w-full text-6xl sm:text-8xl md:text-9xl lg:text-[6.5rem] xl:text-[7.75rem] leading-[0.88] tracking-[-0.04em] w-fit"
                >
                  <span className="text-white block whitespace-nowrap">YOU KNOW</span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-cyan-300 to-purple-400 block mt-1 whitespace-nowrap pb-1">
                    MAYANK
                  </span>
                </motion.h1>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Pure Moving Arc Reactor Core (Clean, Celestial, No Clutter) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="hidden lg:flex lg:col-span-4 justify-center lg:justify-end min-w-0"
          >
            <ArcReactorCore />
          </motion.div>
        </div>
      </div>

      {/* Bottom Grid: Responsive Multi-Column Layout (Stack on Mobile/Tablet, 3 Non-Overlapping Columns on Desktop) */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end pt-6 sm:pt-8 border-t border-white/10"
      >
        {/* Left: Scroll to explore */}
        <motion.div
          variants={textVariants}
          onClick={onExploreProjects}
          className="lg:col-span-3 min-w-0 flex items-center gap-3 sm:gap-4 cursor-pointer group"
          data-cursor="pointer"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl border border-white/20 flex items-center justify-center group-hover:border-accent group-hover:bg-accent/10 transition-all shadow-md shrink-0">
            <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-400 group-hover:text-accent group-hover:translate-y-0.5 transition-transform" />
          </div>
          <div className="font-mono text-xs sm:text-sm uppercase tracking-widest text-zinc-400 group-hover:text-white transition-colors">
            <p className="font-bold">scroll</p>
            <p className="text-zinc-500 text-[10px] sm:text-[11px]">to explore</p>
          </div>
        </motion.div>

        {/* Center: Description */}
        <motion.div variants={textVariants} className="lg:col-span-5 min-w-0 space-y-1">
          <p className="text-base sm:text-xl lg:text-2xl font-light text-zinc-300 leading-snug tracking-tight font-sans max-w-xl">
            Computer Science student exploring <br className="hidden sm:inline" />
            <span className="text-white font-semibold">core fundamentals, AI experiments</span>, <br className="hidden sm:inline" />
            and responsive web systems.
          </p>
        </motion.div>

        {/* Right: Dual CTA Buttons */}
        <motion.div variants={textVariants} className="lg:col-span-4 min-w-0 flex flex-col sm:flex-row lg:justify-end gap-3 w-full">
          <button
            onClick={onExploreProjects}
            className="w-full sm:w-auto group relative overflow-hidden px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white text-black font-display font-black text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 hover:bg-accent hover:text-black flex items-center justify-center gap-2 shadow-2xl active:scale-95 shrink-0"
            data-cursor="pointer"
          >
            <span className="flex items-center gap-2">
              <span>View projects</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </button>

          <button
            onClick={onOpenContact}
            className="w-full sm:w-auto px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 active:scale-95 shrink-0"
            data-cursor="pointer"
          >
            <Mail className="w-4 h-4 text-accent" />
            <span>Connect</span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};
