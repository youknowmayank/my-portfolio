import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useCustomCursor } from '../hooks/useCustomCursor';

export const CustomCursor: React.FC = () => {
  const { x, y, hovered, cursorType, label } = useCustomCursor();
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true);
    }
  }, []);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    mouseX.set(x);
    mouseY.set(y);
  }, [x, y, mouseX, mouseY]);

  if (isTouch) return null;

  const isView = cursorType === 'view';
  const isCopy = cursorType === 'copy';

  return (
    <>
      {/* Small precise center dot (highest z-index so it shows over modals & palettes) */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[999999] rounded-full bg-white mix-blend-difference"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovered ? (isView || isCopy ? 0 : 6) : 6,
          height: hovered ? (isView || isCopy ? 0 : 6) : 6,
          opacity: x > 0 ? 1 : 0,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Smooth magnetic follower ring / badge */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[999998] rounded-full flex items-center justify-center font-mono font-bold text-[10px] uppercase tracking-wider mix-blend-difference border border-white/40"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isView || isCopy || label ? 74 : hovered ? 46 : 28,
          height: isView || isCopy || label ? 74 : hovered ? 46 : 28,
          backgroundColor: isView || isCopy || label ? 'rgba(255, 255, 255, 0.95)' : hovered ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
          color: isView || isCopy || label ? '#000000' : '#ffffff',
          opacity: x > 0 ? 1 : 0,
          scale: hovered ? 1.05 : 1,
        }}
        transition={{ duration: 0.2 }}
      >
        {(isView || isCopy || label) && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-black font-semibold text-[11px]"
          >
            {label || (isView ? 'VIEW' : isCopy ? 'COPY' : '')}
          </motion.span>
        )}
      </motion.div>
    </>
  );
};
