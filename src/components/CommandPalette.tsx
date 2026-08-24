import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, FolderGit2, Terminal, Mail, Copy, Check, Palette, ArrowRight, X } from 'lucide-react';
import { personalInfo, projects } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
  onOpenTerminal: () => void;
  onSelectColor: (color: string) => void;
  activeColor: string;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenContact,
  onOpenTerminal,
  onSelectColor,
  activeColor
}) => {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -60 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
      onClose();
    }
  };

  const themes = [
    { name: 'Cyber Sky', hex: '#38bdf8' },
    { name: 'Neon Violet', hex: '#a855f7' },
    { name: 'Matrix Emerald', hex: '#34d399' },
    { name: 'Solar Amber', hex: '#fbbf24' },
    { name: 'Crimson Glow', hex: '#f43f5e' },
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[11000] flex items-start justify-center pt-24 px-4 sm:px-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Palette Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl bg-zinc-950 border border-white/15 rounded-3xl shadow-2xl overflow-hidden z-10 font-sans"
        >
          {/* Search Input Bar */}
          <div className="flex items-center gap-3 px-6 py-4 border-b border-white/10">
            <Search className="w-5 h-5 text-accent" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command or search projects (e.g. 'SynapseFlow', 'Contact', 'Theme')..."
              className="w-full bg-transparent text-white text-sm sm:text-base outline-none placeholder-zinc-500 font-mono"
            />
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Actions List */}
          <div className="p-4 max-h-[420px] overflow-y-auto space-y-4">
            {/* Quick Navigation Section */}
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 px-3">
                Navigation
              </span>
              <button
                onClick={() => scrollTo('projects')}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/5 text-zinc-300 hover:text-white transition-colors group text-left"
                data-cursor="pointer"
              >
                <div className="flex items-center gap-3">
                  <FolderGit2 className="w-4 h-4 text-accent" />
                  <span className="text-sm font-medium">Explore Projects Directory</span>
                </div>
                <span className="text-xs font-mono text-zinc-500 group-hover:text-white flex items-center gap-1">
                  Jump <ArrowRight className="w-3 h-3" />
                </span>
              </button>

              <button
                onClick={() => {
                  onOpenTerminal();
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/5 text-zinc-300 hover:text-white transition-colors group text-left"
                data-cursor="pointer"
              >
                <div className="flex items-center gap-3">
                  <Terminal className="w-4 h-4 text-accent-purple" />
                  <span className="text-sm font-medium">Open Developer CLI Shell</span>
                </div>
                <span className="text-xs font-mono text-zinc-500 group-hover:text-white flex items-center gap-1">
                  Run <ArrowRight className="w-3 h-3" />
                </span>
              </button>

              <button
                onClick={() => {
                  onOpenContact();
                  onClose();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/5 text-zinc-300 hover:text-white transition-colors group text-left"
                data-cursor="pointer"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-medium">Send Message / Hire Me</span>
                </div>
                <span className="text-xs font-mono text-zinc-500 group-hover:text-white flex items-center gap-1">
                  Contact <ArrowRight className="w-3 h-3" />
                </span>
              </button>
            </div>

            {/* Theme Glow Selector */}
            <div className="space-y-2 pt-2 border-t border-white/5">
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 px-3 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-accent" />
                Interactive Canvas Theme Glow
              </span>
              <div className="flex flex-wrap gap-2 px-3">
                {themes.map((t) => (
                  <button
                    key={t.hex}
                    onClick={() => onSelectColor(t.hex)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono border transition-all ${
                      activeColor === t.hex
                        ? 'border-white bg-white/15 text-white font-bold'
                        : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'
                    }`}
                    data-cursor="pointer"
                  >
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.hex }} />
                    <span>{t.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Filtered Projects Section */}
            {query.length > 0 && (
              <div className="space-y-1 pt-2 border-t border-white/5">
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 px-3">
                  Matching Projects
                </span>
                {projects
                  .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()) || p.tags.some(t => t.toLowerCase().includes(query.toLowerCase())))
                  .slice(0, 5)
                  .map((p) => (
                    <a
                      key={p.id}
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/5 text-zinc-300 hover:text-white transition-colors group"
                      data-cursor="pointer"
                    >
                      <div className="flex items-center gap-3">
                        <Sparkles className="w-3.5 h-3.5 text-accent" />
                        <div>
                          <p className="text-sm font-semibold text-white">{p.title}</p>
                          <p className="text-xs text-zinc-500">{p.subtitle}</p>
                        </div>
                      </div>
                      <span className="text-xs font-mono text-zinc-400 group-hover:text-accent">
                        Launch ↗
                      </span>
                    </a>
                  ))}
              </div>
            )}

            {/* Direct Email Clipboard */}
            <div className="p-3 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-between gap-2">
              <span className="text-xs font-mono text-zinc-400 truncate">{personalInfo.email}</span>
              <button
                onClick={handleCopyEmail}
                className="px-3 py-1 bg-white/10 hover:bg-white/20 text-xs font-mono text-white rounded-lg flex items-center gap-1.5"
                data-cursor="copy"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Footer Shortcuts */}
          <div className="px-6 py-2.5 bg-zinc-900/60 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <span>Press ESC to exit</span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-zinc-300">Ctrl</kbd>
              <span>+</span>
              <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-zinc-300">K</kbd>
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
