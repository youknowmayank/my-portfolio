import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING ENVIRONMENT');
  const [isZooming, setIsZooming] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Lock scroll to top
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const statuses = [
      { at: 10, text: 'INITIALIZING RUNTIME ENGINE' },
      { at: 30, text: 'BOOTING AI/ML ARCHITECTURE' },
      { at: 55, text: 'SYNCHRONIZING REPOSITORIES' },
      { at: 80, text: 'CALIBRATING KINETIC SHADERS' },
      { at: 96, text: 'ENTERING PORTFOLIO SPACE' }
    ];

    // Smooth loading counter
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setIsZooming(true);
          setTimeout(() => {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            setIsDone(true);
            setTimeout(onComplete, 200);
          }, 1100);
          return 100;
        }

        const increment = prev > 85 ? (Math.random() > 0.4 ? 1 : 2) : (Math.random() > 0.3 ? 2 : 1);
        const next = Math.min(prev + increment, 100);

        const currentStatus = statuses.slice().reverse().find((s) => next >= s.at);
        if (currentStatus) {
          setStatusText(currentStatus.text);
        }

        return next;
      });
    }, 38);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col justify-between p-6 sm:p-10 md:p-16 bg-[#09090b] text-white select-none overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
        >
          {/* Top Header Indicator */}
          <motion.div
            animate={{ opacity: isZooming ? 0 : 1, y: isZooming ? -30 : 0 }}
            transition={{ duration: 0.25 }}
            className="flex justify-between items-center text-xs md:text-sm font-mono tracking-widest text-zinc-400 relative z-20"
          >
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-accent animate-ping" />
              <span>{personalInfo.brandName} // SYSTEM_INIT</span>
            </div>
            <span>PORTFOLIO © {personalInfo.year}</span>
          </motion.div>

          {/* Center Name: Full Width Stretched SVG Typography Zoom Portal */}
          <div className="my-auto w-full max-w-7xl mx-auto flex flex-col items-center justify-center relative z-10 px-2 sm:px-4">
            <div className="w-full h-32 sm:h-48 md:h-64 flex items-center justify-center">
              <svg
                viewBox="0 0 1200 240"
                className="w-full h-full overflow-visible"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <linearGradient id="sagarGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="50%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>

                <motion.g
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={
                    isZooming
                      ? {
                          scale: [1, 35],
                          opacity: [1, 1, 0],
                        }
                      : {
                          scale: 1,
                          opacity: 1,
                        }
                  }
                  transition={
                    isZooming
                      ? {
                          duration: 1.1,
                          times: [0, 0.7, 1],
                          ease: [0.65, 0, 0.35, 1],
                        }
                      : {
                          duration: 0.7,
                          ease: 'easeOut',
                        }
                  }
                  style={{ transformOrigin: '600px 120px' }}
                >
                  {/* Single Unified Vector Text */}
                  <text
                    x="600"
                    y="155"
                    textAnchor="middle"
                    fontSize="110"
                    fontWeight="700"
                    fontFamily="Space Grotesk, Inter, sans-serif"
                    letterSpacing="2"
                  >
                    <tspan fill="#ffffff">MAYANK </tspan>
                    <tspan fill="url(#sagarGrad)">SAGAR</tspan>
                  </text>
                </motion.g>
              </svg>
            </div>

            {/* Status Ticker Capsule */}
            <motion.div
              animate={{ opacity: isZooming ? 0 : 1, scale: isZooming ? 0.7 : 1 }}
              transition={{ duration: 0.25 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm text-zinc-300 font-mono tracking-widest uppercase mt-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span>&gt; {statusText}</span>
            </motion.div>
          </div>

          {/* Bottom Progress & Bar */}
          <motion.div
            animate={{ opacity: isZooming ? 0 : 1, y: isZooming ? 30 : 0 }}
            transition={{ duration: 0.25 }}
            className="space-y-4 max-w-7xl mx-auto w-full relative z-20"
          >
            <div className="flex justify-between items-end font-mono">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>LOADING EXPERIENCE</span>
              </div>
              <span className="text-4xl md:text-6xl font-bold tracking-tight font-display text-accent">
                {progress}%
              </span>
            </div>

            <div className="w-full h-[3px] bg-zinc-800/80 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-accent via-cyan-300 to-purple-500 rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
