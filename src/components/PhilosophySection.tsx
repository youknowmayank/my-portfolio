import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo, philosophyPillars } from '../data/portfolioData';

export const PhilosophySection: React.FC = () => {
  return (
    <section id="philosophy" className="py-24 sm:py-32 px-6 sm:px-12 md:px-16 relative z-10 border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto w-full">
        {/* Two-Column Responsive Layout with Explicit min-w-0 to prevent horizontal grid overlap */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start w-full">
          {/* Left Column: Sticky Section Marker & Heading */}
          <div className="lg:col-span-5 xl:col-span-4 min-w-0 w-full">
            <div className="lg:sticky lg:top-28 space-y-4 max-w-full">
              <span className="font-mono text-xs text-accent uppercase tracking-widest block font-bold">
                02 // ABOUT &amp; PHILOSOPHY
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-4xl xl:text-5xl font-display font-black uppercase text-white tracking-tight leading-[1.05] max-w-full">
                Engineering <br />
                Intelligent <br />
                <span className="text-zinc-500">Solutions</span>
              </h2>
            </div>
          </div>

          {/* Right Column: Editorial Bio & Pillars */}
          <div className="lg:col-span-7 xl:col-span-8 min-w-0 w-full space-y-10 sm:space-y-14">
            {/* Main Bio Statement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="space-y-6 max-w-2xl w-full min-w-0"
            >
              <p className="text-base sm:text-xl md:text-2xl font-light font-sans text-zinc-200 leading-relaxed tracking-tight max-w-full">
                {personalInfo.fullBio}
              </p>

              {/* Compact Academic & Focus Badges */}
              <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs max-w-full">
                <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300">
                  🎓 B.Tech CSE (Lateral Entry) • Sharda Univ
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300">
                  📜 Diploma in CSE • Eshan College
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-accent font-bold">
                  ⚡ Focus: Core DSA • Java OOP • GenAI
                </span>
              </div>
            </motion.div>

            {/* Individual Feature Highlights */}
            <div className="space-y-8 sm:space-y-10 border-t border-white/10 pt-8 sm:pt-10 max-w-2xl w-full min-w-0">
              {philosophyPillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: 'easeOut' }}
                  className="space-y-2.5 max-w-full w-full min-w-0"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs sm:text-sm text-accent font-bold">
                      {pillar.number}
                    </span>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-display font-bold text-white uppercase tracking-tight">
                      {pillar.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm md:text-base text-zinc-400 font-sans leading-relaxed pl-6 sm:pl-8">
                    {pillar.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pl-6 sm:pl-8 pt-1">
                    {pillar.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 text-[11px] font-mono text-zinc-300 bg-white/5 border border-white/5 rounded-md"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
