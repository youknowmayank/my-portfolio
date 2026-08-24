import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MapPin, Code2, Compass } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const ZoomBanner: React.FC = () => {
  return (
    <section className="relative py-32 sm:py-48 px-6 sm:px-12 md:px-16 overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto space-y-24 sm:space-y-36">
        {/* Tier 1: Building the future */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="overflow-hidden"
        >
          <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block mb-2">
            // PHILOSOPHY &amp; VISION
          </span>
          <h2 className="text-5xl sm:text-7xl md:text-9xl font-black font-display uppercase tracking-[-0.03em] leading-[0.92] text-zinc-600">
            Building the <br />
            <span className="text-white">future</span>
          </h2>
        </motion.div>

        {/* Tier 2: Editorial Portrait Spotlight Showcase (MEET MAYANK) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center"
        >
          {/* Left / Editorial Typography */}
          <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent font-mono text-xs uppercase tracking-widest font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>MEET THE CREATOR // {personalInfo.brandName}</span>
            </div>

            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black font-display uppercase tracking-tight text-white leading-none">
              Mayank <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-cyan-300 to-purple-400">
                Sagar
              </span>
            </h2>

            <p className="text-base sm:text-xl text-zinc-300 font-light font-sans leading-relaxed max-w-xl">
              Computer Science engineer, AI/ML systems builder, and creative technologist who believes in engineering digital products that combine mathematical rigor with human elegance.
            </p>

            {/* Quick Badges */}
            <div className="flex flex-wrap gap-3 pt-2 font-mono text-xs">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-2 text-zinc-300">
                <MapPin className="w-4 h-4 text-sky-400" />
                <span>Agra, India</span>
              </div>

              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-2 text-zinc-300">
                <Code2 className="w-4 h-4 text-emerald-400" />
                <span>AI/ML + Full-Stack</span>
              </div>

              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-2 text-zinc-300">
                <Compass className="w-4 h-4 text-purple-400" />
                <span>Explorer &amp; Builder</span>
              </div>
            </div>
          </div>

          {/* Right / Luxury Editorial Photo Card */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end order-1 lg:order-2">
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
              className="relative w-full max-w-md aspect-[3/4] rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-zinc-950 group"
              data-cursor="pointer"
            >
              {/* Actual High-Res User Photo */}
              <img
                src="/mayank-photo.jpg"
                alt="Mayank Sagar"
                className="w-full h-full object-cover object-center filter grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />

              {/* Gradient Scrim Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

              {/* Ambient Cyber Light Spill on Edge */}
              <div className="absolute inset-0 border border-white/15 rounded-3xl pointer-events-none group-hover:border-accent/50 transition-colors" />

              {/* Floating Bottom Card Pill */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/70 backdrop-blur-xl border border-white/15 flex items-center justify-between text-white">
                <div>
                  <p className="font-display font-black text-base uppercase tracking-wide">MAYANK SAGAR</p>
                  <p className="font-mono text-[11px] text-zinc-400">Software Engineer &amp; AI Builder</p>
                </div>

                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-lg shadow-emerald-400/80" />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Tier 3: One project at a time */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="overflow-hidden pt-12 border-t border-white/10"
        >
          <h2 className="text-4xl sm:text-6xl md:text-8xl font-black font-display uppercase tracking-tight text-zinc-500 leading-none">
            One project <br className="hidden sm:inline" />
            <span className="text-white">at a time.</span>
          </h2>
        </motion.div>
      </div>
    </section>
  );
};
