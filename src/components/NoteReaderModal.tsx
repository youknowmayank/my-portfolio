import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, Calendar, Check, Copy, Sparkles, CheckCircle2 } from 'lucide-react';
import { StudentNote } from '../types/portfolio';

interface NoteReaderModalProps {
  note: StudentNote | null;
  onClose: () => void;
}

export const NoteReaderModal: React.FC<NoteReaderModalProps> = ({ note, onClose }) => {
  const [copied, setCopied] = useState(false);

  // Lock background scroll and pause Lenis when modal is open
  useEffect(() => {
    if (note) {
      document.body.style.overflow = 'hidden';
      if (window.__lenis) {
        window.__lenis.stop();
      }
    } else {
      document.body.style.overflow = '';
      if (window.__lenis) {
        window.__lenis.start();
      }
    }

    return () => {
      document.body.style.overflow = '';
      if (window.__lenis) {
        window.__lenis.start();
      }
    };
  }, [note]);

  if (!note) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.origin + '#notes-' + note.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[12000] flex items-center justify-center p-3 sm:p-6 overflow-hidden font-sans"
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

        {/* Floating Glass Reader Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl max-h-[88vh] bg-[#0c0c0e]/90 border border-white/20 rounded-3xl shadow-[0_20px_70px_rgba(0,0,0,0.8)] backdrop-blur-2xl overflow-hidden z-10 flex flex-col text-white"
          data-lenis-prevent="true"
          onWheel={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-6 sm:p-8 border-b border-white/10 flex items-start justify-between gap-4 bg-zinc-950/80 sticky top-0 z-20 backdrop-blur-xl shrink-0">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-purple-400 px-3 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 font-bold">
                  {note.category}
                </span>

                <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                  <Clock className="w-3.5 h-3.5 text-purple-400" />
                  <span>{note.readTime}</span>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                  <Calendar className="w-3.5 h-3.5 text-sky-400" />
                  <span>{note.date}</span>
                </div>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold font-display text-white tracking-tight leading-snug">
                {note.title}
              </h2>
            </div>

            <button
              onClick={onClose}
              className="p-2.5 rounded-2xl bg-white/5 hover:bg-white/15 border border-white/10 text-zinc-400 hover:text-white transition-colors shrink-0"
              data-cursor="pointer"
              aria-label="Close Note Reader"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Reading Body */}
          <div
            className="p-6 sm:p-10 overflow-y-auto space-y-8 text-sm bg-black/30 backdrop-blur-md flex-1 overscroll-contain"
            data-lenis-prevent="true"
          >
            {/* Executive Summary */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2 backdrop-blur-lg">
              <div className="flex items-center gap-2 text-xs font-mono text-accent font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Executive Summary</span>
              </div>
              <p className="text-sm sm:text-base text-zinc-200 font-sans leading-relaxed">
                {note.summary}
              </p>
            </div>

            {/* Note Structured Content */}
            {note.content && note.content.length > 0 ? (
              <div className="space-y-6 text-zinc-300 font-sans leading-relaxed text-sm sm:text-base">
                {note.content.map((sec, idx) => (
                  <div key={idx} className="space-y-2 pt-2 border-t border-white/5 first:border-0 first:pt-0">
                    <h3 className="text-lg sm:text-xl font-bold font-display text-white">
                      {sec.heading}
                    </h3>
                    <p className="text-zinc-300">
                      {sec.body}
                    </p>
                    {sec.code && (
                      <pre className="p-4 rounded-xl bg-black/60 border border-white/10 font-mono text-xs text-sky-300 overflow-x-auto">
                        <code>{sec.code}</code>
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            ) : null}

            {/* Key Takeaways */}
            {note.takeaways && note.takeaways.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-white/10">
                <span className="text-xs font-mono text-accent font-bold uppercase tracking-wider block">
                  Key Engineering Takeaways:
                </span>
                <ul className="space-y-2 pl-1">
                  {note.takeaways.map((takeaway, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-zinc-300 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Footer Action Bar */}
          <div className="p-4 sm:p-6 border-t border-white/10 bg-zinc-950/80 backdrop-blur-xl flex items-center justify-between gap-4 shrink-0">
            <div className="text-xs font-mono text-zinc-400">
              Author: <span className="text-white font-bold">Mayank Sagar</span>
            </div>

            <button
              onClick={handleCopyLink}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white flex items-center gap-2 transition-all"
              data-cursor="pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Article Link Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Share Note</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
