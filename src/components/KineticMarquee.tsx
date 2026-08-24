import React from 'react';
import { motion } from 'framer-motion';

export const KineticMarquee: React.FC = () => {
  const topItems = [
    'AI/ML ARCHITECT',
    'AGENTIC WORKFLOWS',
    '60 FPS KINETIC UI',
    'NEURAL INTERFACES',
    'DISTRIBUTED SYSTEMS',
    'FULL-STACK SYSTEMS',
    'DEEP LEARNING',
  ];

  const bottomItems = [
    'REACT & NEXT.JS',
    'PYTORCH & TENSORFLOW',
    'REAL-TIME WEBSOCKETS',
    'WEBGL & CANVAS',
    'FASTAPI MICROSERVICES',
    'SYSTEM DESIGN',
  ];

  // Quadruple items to guarantee seamless infinite loop
  const duplicatedTop = [...topItems, ...topItems, ...topItems, ...topItems];
  const duplicatedBottom = [...bottomItems, ...bottomItems, ...bottomItems, ...bottomItems];

  return (
    <div className="relative py-14 sm:py-20 overflow-hidden border-y border-white/10 select-none bg-[#09090b]">
      {/* Background Soft Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-purple-500/5 to-transparent pointer-events-none" />

      {/* Row 1: Smooth Ultra-Slow Leftward Marquee (Filled Bold Typography) */}
      <div className="flex whitespace-nowrap overflow-hidden py-2.5">
        <motion.div
          className="flex gap-8 sm:gap-12 items-center shrink-0"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            ease: 'linear',
            duration: 90,
            repeat: Infinity,
          }}
        >
          {duplicatedTop.map((item, idx) => (
            <div key={idx} className="flex items-center gap-8 sm:gap-12 shrink-0">
              <span className="text-3xl sm:text-5xl md:text-6xl font-black font-display uppercase tracking-tight text-white/90 hover:text-accent transition-colors">
                {item}
              </span>
              <span className="text-accent text-xl sm:text-2xl">✦</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Row 2: Smooth Ultra-Slow Rightward Marquee (Outlined Stroke Typography) */}
      <div className="flex whitespace-nowrap overflow-hidden py-2.5">
        <motion.div
          className="flex gap-8 sm:gap-12 items-center shrink-0"
          animate={{ x: ['-50%', '0%'] }}
          transition={{
            ease: 'linear',
            duration: 95,
            repeat: Infinity,
          }}
        >
          {duplicatedBottom.map((item, idx) => (
            <div key={idx} className="flex items-center gap-8 sm:gap-12 shrink-0">
              <span
                className="text-3xl sm:text-5xl md:text-6xl font-black font-display uppercase tracking-tight text-transparent transition-all hover:text-white"
                style={{
                  WebkitTextStroke: '1.2px rgba(255, 255, 255, 0.4)',
                }}
              >
                {item}
              </span>
              <span className="text-zinc-600 font-mono text-lg">//</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
