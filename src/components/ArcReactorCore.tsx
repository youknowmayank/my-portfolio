import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export const ArcReactorCore: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // 3D Parallax Tilt based on mouse movement
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 200 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-15, 15]);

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

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex items-center justify-center w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 select-none group cursor-pointer"
      data-cursor="pointer"
      title="Tony Stark Arc Reactor // Quantum Celestial Core"
    >
      {/* 3D Perspective Card Wrapper */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* Ambient Radial Energy Bloom (Tony Stark Arc Blue) */}
        <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-sky-500/25 via-cyan-400/20 to-purple-500/15 blur-2xl group-hover:scale-125 transition-transform duration-700 pointer-events-none" />

        {/* Central Pure White Cyan Flare Pulse */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.6, 0.9, 0.6],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute w-28 h-28 rounded-full bg-cyan-400/30 blur-xl pointer-events-none"
        />

        {/* Outer Planetary Orbit Ring (Clockwise Celestial Rotation) */}
        <motion.svg
          viewBox="0 0 300 300"
          className="absolute inset-0 w-full h-full pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 45, ease: 'linear', repeat: Infinity }}
        >
          {/* Faint Outer Guide Track */}
          <circle
            cx="150"
            cy="150"
            r="138"
            fill="none"
            stroke="rgba(56, 189, 248, 0.15)"
            strokeWidth="1"
          />

          {/* Orbiting Satellite Particle (Earth/Planetary feel) */}
          <circle cx="150" cy="12" r="3.5" fill="#38bdf8" className="drop-shadow-[0_0_8px_#38bdf8]" />
          <circle cx="288" cy="150" r="2" fill="rgba(255,255,255,0.7)" />
          <circle cx="12" cy="150" r="2" fill="rgba(255,255,255,0.7)" />

          {/* Segmented HUD Ticks on Outer Orbit */}
          <circle
            cx="150"
            cy="150"
            r="128"
            fill="none"
            stroke="rgba(56, 189, 248, 0.4)"
            strokeWidth="1.5"
            strokeDasharray="4 16"
          />
        </motion.svg>

        {/* Middle Ring: Counter-Rotating Arc Reactor Segments */}
        <motion.svg
          viewBox="0 0 300 300"
          className="absolute inset-0 w-full h-full pointer-events-none"
          animate={{ rotate: -360 }}
          transition={{ duration: 24, ease: 'linear', repeat: Infinity }}
        >
          {/* Arc Reactor 10 Electromagnetic Coil Segments */}
          {Array.from({ length: 10 }).map((_, i) => {
            const angle = (i * 36) * (Math.PI / 180);
            const cx = 150 + 95 * Math.cos(angle);
            const cy = 150 + 95 * Math.sin(angle);
            return (
              <g key={i}>
                {/* Copper/Titanium Core Node */}
                <rect
                  x={cx - 5}
                  y={cy - 10}
                  width="10"
                  height="20"
                  rx="3"
                  transform={`rotate(${(i * 36) + 90} ${cx} ${cy})`}
                  fill="#0c0c0e"
                  stroke="rgba(56, 189, 248, 0.7)"
                  strokeWidth="1.8"
                  className="drop-shadow-[0_0_6px_rgba(56,189,248,0.5)]"
                />
                {/* Internal Luminous Energy Strip */}
                <circle cx={cx} cy={cy} r="2" fill="#38bdf8" />
              </g>
            );
          })}

          {/* Middle Inner Structural Ring */}
          <circle
            cx="150"
            cy="150"
            r="78"
            fill="none"
            stroke="rgba(255, 255, 255, 0.3)"
            strokeWidth="1.5"
            strokeDasharray="12 8"
          />
        </motion.svg>

        {/* Inner Fast Gyroscope Conduit Ring */}
        <motion.svg
          viewBox="0 0 300 300"
          className="absolute inset-0 w-full h-full pointer-events-none"
          animate={{ rotate: 360 }}
          transition={{ duration: 12, ease: 'linear', repeat: Infinity }}
        >
          {/* Geometric Triangular Energy Nodes */}
          <circle
            cx="150"
            cy="150"
            r="60"
            fill="none"
            stroke="rgba(56, 189, 248, 0.8)"
            strokeWidth="2"
          />
          <polygon
            points="150,96 196,177 104,177"
            fill="none"
            stroke="rgba(56, 189, 248, 0.5)"
            strokeWidth="1.5"
          />
          <polygon
            points="150,204 104,123 196,123"
            fill="none"
            stroke="rgba(168, 85, 247, 0.5)"
            strokeWidth="1.5"
          />
        </motion.svg>

        {/* Center Palladium Core (Tony Stark Arc Heart) */}
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            boxShadow: [
              '0 0 25px rgba(56, 189, 248, 0.6), inset 0 0 15px rgba(255, 255, 255, 0.8)',
              '0 0 45px rgba(56, 189, 248, 0.9), inset 0 0 25px rgba(255, 255, 255, 1)',
              '0 0 25px rgba(56, 189, 248, 0.6), inset 0 0 15px rgba(255, 255, 255, 0.8)',
            ],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative w-20 h-20 rounded-full bg-gradient-to-tr from-sky-400 via-cyan-200 to-white flex items-center justify-center border-2 border-white shadow-2xl z-10"
        >
          {/* Inner Cyber Core Aperture */}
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

        {/* Subtle Bottom Holographic Label */}
        <div className="absolute -bottom-2 sm:bottom-0 text-center font-mono text-[9px] sm:text-[10px] tracking-[0.25em] uppercase text-cyan-400/80 group-hover:text-cyan-300 transition-colors">
          <span>ARC REACTOR // MK-I</span>
        </div>
      </motion.div>
    </div>
  );
};
