import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';

type CoreMode = 'arc-reactor' | 'earth-orbit' | 'gargantua' | 'tesseract';

export const QuantumCelestialCore: React.FC = () => {
  const [mode, setMode] = useState<CoreMode>('arc-reactor');
  const containerRef = useRef<HTMLDivElement | null>(null);

  // 3D Parallax Tilt based on mouse movement
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 200 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [16, -16]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const modes: { id: CoreMode; label: string; icon: string }[] = [
    { id: 'arc-reactor', label: 'Arc Reactor', icon: '⚡' },
    { id: 'earth-orbit', label: 'Celestial Earth', icon: '🌍' },
    { id: 'gargantua', label: 'Gargantua', icon: '🌌' },
    { id: 'tesseract', label: '4D Tesseract', icon: '🔷' },
  ];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex flex-col items-center justify-center select-none group cursor-pointer"
      data-cursor="pointer"
    >
      {/* 3D Perspective Card Wrapper */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 flex items-center justify-center"
      >
        {/* Ambient Radial Energy Bloom */}
        <div
          className={`absolute inset-4 rounded-full blur-3xl transition-all duration-700 pointer-events-none ${
            mode === 'arc-reactor'
              ? 'bg-gradient-to-tr from-sky-500/30 via-cyan-400/20 to-purple-500/15'
              : mode === 'earth-orbit'
              ? 'bg-gradient-to-tr from-emerald-500/25 via-sky-400/20 to-indigo-500/15'
              : mode === 'gargantua'
              ? 'bg-gradient-to-tr from-amber-500/30 via-orange-500/20 to-purple-600/20'
              : 'bg-gradient-to-tr from-purple-500/30 via-pink-500/20 to-cyan-400/15'
          }`}
        />

        {/* Central Core Switcher Rendering */}
        <AnimatePresence mode="wait">
          {/* MODE 1: TONY STARK ARC REACTOR */}
          {mode === 'arc-reactor' && (
            <motion.div
              key="arc-reactor"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {/* Outer Planetary Orbit Ring (Clockwise) */}
              <motion.svg
                viewBox="0 0 300 300"
                className="absolute inset-0 w-full h-full pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
              >
                <circle cx="150" cy="150" r="136" fill="none" stroke="rgba(56, 189, 248, 0.2)" strokeWidth="1" />
                <circle cx="150" cy="14" r="4" fill="#38bdf8" className="drop-shadow-[0_0_8px_#38bdf8]" />
                <circle cx="286" cy="150" r="2" fill="rgba(255,255,255,0.7)" />
                <circle cx="14" cy="150" r="2" fill="rgba(255,255,255,0.7)" />
                <circle
                  cx="150"
                  cy="150"
                  r="126"
                  fill="none"
                  stroke="rgba(56, 189, 248, 0.4)"
                  strokeWidth="1.5"
                  strokeDasharray="4 14"
                />
              </motion.svg>

              {/* Middle 10 Electromagnetic Coils (Counter-Clockwise) */}
              <motion.svg
                viewBox="0 0 300 300"
                className="absolute inset-0 w-full h-full pointer-events-none"
                animate={{ rotate: -360 }}
                transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
              >
                {Array.from({ length: 10 }).map((_, i) => {
                  const angle = (i * 36) * (Math.PI / 180);
                  const cx = 150 + 94 * Math.cos(angle);
                  const cy = 150 + 94 * Math.sin(angle);
                  return (
                    <g key={i}>
                      <rect
                        x={cx - 5}
                        y={cy - 10}
                        width="10"
                        height="20"
                        rx="3"
                        transform={`rotate(${(i * 36) + 90} ${cx} ${cy})`}
                        fill="#09090b"
                        stroke="rgba(56, 189, 248, 0.8)"
                        strokeWidth="1.8"
                        className="drop-shadow-[0_0_6px_rgba(56,189,248,0.6)]"
                      />
                      <circle cx={cx} cy={cy} r="2" fill="#38bdf8" />
                    </g>
                  );
                })}
                <circle cx="150" cy="150" r="76" fill="none" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1.5" strokeDasharray="10 6" />
              </motion.svg>

              {/* Inner Gyroscope Triangles */}
              <motion.svg
                viewBox="0 0 300 300"
                className="absolute inset-0 w-full h-full pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, ease: 'linear', repeat: Infinity }}
              >
                <circle cx="150" cy="150" r="58" fill="none" stroke="rgba(56, 189, 248, 0.8)" strokeWidth="2" />
                <polygon points="150,98 194,175 106,175" fill="none" stroke="rgba(56, 189, 248, 0.6)" strokeWidth="1.5" />
                <polygon points="150,202 106,125 194,125" fill="none" stroke="rgba(168, 85, 247, 0.6)" strokeWidth="1.5" />
              </motion.svg>

              {/* Glowing Heart Core */}
              <motion.div
                animate={{
                  scale: [1, 1.08, 1],
                  boxShadow: [
                    '0 0 25px rgba(56, 189, 248, 0.6), inset 0 0 15px rgba(255, 255, 255, 0.8)',
                    '0 0 45px rgba(56, 189, 248, 0.9), inset 0 0 25px rgba(255, 255, 255, 1)',
                    '0 0 25px rgba(56, 189, 248, 0.6), inset 0 0 15px rgba(255, 255, 255, 0.8)',
                  ],
                }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-20 h-20 rounded-full bg-gradient-to-tr from-sky-400 via-cyan-200 to-white flex items-center justify-center border-2 border-white shadow-2xl z-10"
              >
                <div className="w-10 h-10 rounded-full bg-[#09090b] border border-cyan-300/80 flex items-center justify-center shadow-inner">
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 6, ease: 'linear', repeat: Infinity }}
                    className="w-4 h-4 rounded-full border-2 border-dashed border-cyan-400 flex items-center justify-center"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* MODE 2: CELESTIAL ROTATING EARTH GLOBE & SATELLITE ORBIT */}
          {mode === 'earth-orbit' && (
            <motion.div
              key="earth-orbit"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {/* Outer Orbital Inclination Ring */}
              <motion.svg
                viewBox="0 0 300 300"
                className="absolute inset-0 w-full h-full pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
              >
                <ellipse cx="150" cy="150" rx="135" ry="55" fill="none" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="1.5" strokeDasharray="6 8" transform="rotate(-25 150 150)" />
                {/* Orbiting Moon Satellite */}
                <g transform="rotate(-25 150 150)">
                  <circle cx="285" cy="150" r="5" fill="#38bdf8" className="drop-shadow-[0_0_10px_#38bdf8]" />
                  <circle cx="285" cy="150" r="1.5" fill="#ffffff" />
                </g>
              </motion.svg>

              {/* 3D Wireframe Earth Sphere */}
              <div className="relative w-36 h-36 rounded-full border-2 border-sky-400/60 shadow-[0_0_35px_rgba(56,189,248,0.5)] overflow-hidden flex items-center justify-center bg-gradient-to-tr from-sky-950 via-zinc-950 to-blue-900/60">
                {/* Latitude Lines */}
                <div className="absolute inset-x-0 top-1/4 h-[1px] bg-sky-400/30" />
                <div className="absolute inset-x-0 top-2/4 h-[1px] bg-sky-400/50" />
                <div className="absolute inset-x-0 top-3/4 h-[1px] bg-sky-400/30" />

                {/* Rotating Longitudinal Grids */}
                <motion.div
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 8, ease: 'linear', repeat: Infinity }}
                  className="absolute inset-0 flex items-center justify-around opacity-60"
                >
                  <div className="w-16 h-full rounded-full border border-emerald-400/50" />
                  <div className="w-24 h-full rounded-full border border-sky-400/50" />
                  <div className="w-32 h-full rounded-full border border-cyan-400/50" />
                </motion.div>

                {/* Night-Day Atmospheric Terminator Glow */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-black/80 via-transparent to-sky-400/30 pointer-events-none" />

                {/* Inner Core Pulse */}
                <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
              </div>
            </motion.div>
          )}

          {/* MODE 3: INTERSTELLAR GARGANTUA BLACK HOLE */}
          {mode === 'gargantua' && (
            <motion.div
              key="gargantua"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {/* Outer Relativistic Accretion Disk (Lensing Glow) */}
              <motion.svg
                viewBox="0 0 300 300"
                className="absolute inset-0 w-full h-full pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, ease: 'linear', repeat: Infinity }}
              >
                <ellipse cx="150" cy="150" rx="140" ry="42" fill="none" stroke="url(#gargantuaGrad)" strokeWidth="8" className="blur-[2px] opacity-80" />
                <ellipse cx="150" cy="150" rx="138" ry="40" fill="none" stroke="#fbbf24" strokeWidth="2" className="drop-shadow-[0_0_12px_#f59e0b]" />

                <defs>
                  <linearGradient id="gargantuaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="50%" stopColor="#fbbf24" />
                    <stop offset="100%" stopColor="#f43f5e" />
                  </linearGradient>
                </defs>
              </motion.svg>

              {/* Vertical Lensing Halo (Gravitational Lensing Light Arch) */}
              <motion.svg
                viewBox="0 0 300 300"
                className="absolute inset-0 w-full h-full pointer-events-none"
                animate={{ rotate: -360 }}
                transition={{ duration: 32, ease: 'linear', repeat: Infinity }}
              >
                <circle cx="150" cy="150" r="82" fill="none" stroke="#f59e0b" strokeWidth="3" className="drop-shadow-[0_0_20px_#f59e0b]" />
                <circle cx="150" cy="150" r="92" fill="none" stroke="rgba(251, 191, 36, 0.4)" strokeWidth="1.5" strokeDasharray="8 12" />
              </motion.svg>

              {/* Event Horizon Shadow Sphere */}
              <div className="relative w-28 h-28 rounded-full bg-black border-2 border-amber-400/80 shadow-[0_0_40px_rgba(245,158,11,0.8)] flex items-center justify-center z-10">
                <div className="w-20 h-20 rounded-full bg-[#050507] shadow-inner flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-amber-300 animate-pulse" />
                </div>
              </div>
            </motion.div>
          )}

          {/* MODE 4: 4D QUANTUM TESSERACT HYPERCUBE */}
          {mode === 'tesseract' && (
            <motion.div
              key="tesseract"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {/* Outer Rotating Cyber Ring */}
              <motion.svg
                viewBox="0 0 300 300"
                className="absolute inset-0 w-full h-full pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{ duration: 25, ease: 'linear', repeat: Infinity }}
              >
                <polygon
                  points="150,18 265,84 265,216 150,282 35,216 35,84"
                  fill="none"
                  stroke="rgba(168, 85, 247, 0.4)"
                  strokeWidth="1.5"
                />
                <circle cx="150" cy="18" r="3" fill="#a855f7" className="drop-shadow-[0_0_8px_#a855f7]" />
                <circle cx="265" cy="216" r="3" fill="#38bdf8" />
                <circle cx="35,216" r="3" fill="#34d399" />
              </motion.svg>

              {/* Middle Hypercube Wireframe (Counter-Rotating) */}
              <motion.div
                animate={{
                  rotate: -360,
                  scale: [0.9, 1.05, 0.9],
                }}
                transition={{
                  rotate: { duration: 16, ease: 'linear', repeat: Infinity },
                  scale: { duration: 4, ease: 'easeInOut', repeat: Infinity },
                }}
                className="relative w-32 h-32 border-2 border-purple-400/80 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.5)]"
              >
                {/* Inner Tesseract Box */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, ease: 'linear', repeat: Infinity }}
                  className="w-16 h-16 border-2 border-cyan-400 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.7)]"
                >
                  <div className="w-3 h-3 rounded-full bg-white animate-ping" />
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Interactive Mode Switcher Capsule below the Core */}
      <div className="mt-2 flex items-center gap-1.5 p-1 rounded-full bg-zinc-950/80 border border-white/15 backdrop-blur-xl shadow-xl z-20">
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={(e) => {
              e.stopPropagation();
              setMode(m.id);
            }}
            className={`px-2.5 py-1 rounded-full font-mono text-[10px] uppercase font-bold tracking-wider transition-all flex items-center gap-1 ${
              mode === m.id
                ? 'bg-accent text-black shadow-md scale-105'
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
            }`}
            data-cursor="pointer"
            title={`Switch to ${m.label}`}
          >
            <span>{m.icon}</span>
            <span className="hidden sm:inline">{m.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
