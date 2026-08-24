import React from 'react';
import { motion } from 'framer-motion';

export const TypographicEditorial: React.FC = () => {
  return (
    <section className="py-32 sm:py-48 px-6 sm:px-12 md:px-16 relative z-10 border-t border-white/10 overflow-hidden bg-[#09090b]">
      <div className="max-w-7xl mx-auto space-y-24">
        {/* Top Header */}
        <div className="flex items-center justify-between font-mono text-xs text-zinc-500 uppercase tracking-widest pb-6 border-b border-white/10">
          <span>// CREATIVE SYNTHESIS</span>
          <span>EST. 2026</span>
        </div>

        {/* Giant Kinetic Typographic Statement with Editorial Serif Contrast */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="space-y-6 max-w-5xl"
        >
          <h2 className="text-4xl sm:text-6xl md:text-8xl font-black font-display uppercase tracking-[-0.03em] leading-[0.95] text-white">
            Transforming <br />
            <span className="font-serif italic font-normal lowercase text-accent text-5xl sm:text-7xl md:text-9xl pr-2">
              algorithmic
            </span>
            complexity <br />
            into <span className="font-serif italic font-normal lowercase text-purple-400 text-5xl sm:text-7xl md:text-9xl px-2">intuitive</span>
            digital craft.
          </h2>

          <p className="text-lg sm:text-2xl text-zinc-400 font-light font-sans max-w-2xl pt-4 leading-relaxed">
            Every interface is engineered as an interconnected symphony of low-latency computation, mathematical precision, and tactile human design.
          </p>
        </motion.div>

        {/* 3-Column Typographic Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-12 border-t border-white/10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-3 group"
          >
            <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs text-accent font-bold">01 / ARCHITECTURE</span>
              <span className="font-serif italic text-zinc-500 text-sm">Resilient</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white group-hover:text-accent transition-colors">
              Scalable Core
            </h3>
            <p className="text-sm text-zinc-400 font-sans leading-relaxed">
              Engineered with asynchronous microservices, resilient distributed databases, and fault-tolerant caching pipelines.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-3 group"
          >
            <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs text-accent-purple font-bold">02 / INTELLIGENCE</span>
              <span className="font-serif italic text-zinc-500 text-sm">Adaptive</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white group-hover:text-accent-purple transition-colors">
              Neural Workflows
            </h3>
            <p className="text-sm text-zinc-400 font-sans leading-relaxed">
              Autonomous multi-agent swarms, RAG context vectors, and fine-tuned LLMs running with real-time streaming output.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-3 group"
          >
            <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
              <span className="font-mono text-xs text-emerald-400 font-bold">03 / AESTHETICS</span>
              <span className="font-serif italic text-zinc-500 text-sm">Fluid</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white group-hover:text-emerald-400 transition-colors">
              Kinetic UI
            </h3>
            <p className="text-sm text-zinc-400 font-sans leading-relaxed">
              60 FPS hardware-accelerated animations, custom WebGL canvas shaders, and butter-smooth momentum scrolling.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
