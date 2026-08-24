import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  VolumeX,
  Terminal as TerminalIcon,
  Sparkles,
  Command,
  Palette,
  Menu,
  X,
  ArrowRight,
  FileText,
  Gamepad2
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';
import { AmbientSoundtrack } from './AmbientSoundtrack';

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenContact: () => void;
  onOpenTerminal: () => void;
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
  activeColor: string;
  onCycleColor: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  soundEnabled,
  onToggleSound,
  onOpenContact,
  onOpenTerminal,
  onOpenCommandPalette,
  onOpenResume,
  activeColor,
  onCycleColor
}) => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      if (window.__lenis) {
        window.__lenis.scrollTo(element, { offset: -80 });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 sm:px-6 md:px-8 w-full max-w-full overflow-visible ${
          scrolled
            ? 'py-3 bg-black/85 backdrop-blur-2xl border-b border-white/10 shadow-2xl'
            : 'py-4 sm:py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4 w-full">
          {/* Left: Brand Identity Mark */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-2.5 sm:gap-3 text-left focus:outline-none shrink-0"
            data-cursor="pointer"
          >
            <BrandLogo color={activeColor} className="w-8 h-8 sm:w-9 sm:h-9" />

            <div className="flex flex-col">
              <span className="font-display font-black text-xs sm:text-sm tracking-wider uppercase whitespace-nowrap text-white leading-none">
                YOU KNOW <span style={{ color: activeColor }}>MAYANK</span>
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono text-zinc-400 mt-0.5 whitespace-nowrap">
                {personalInfo.name}
              </span>
            </div>
          </button>

          {/* Center: Luxury Floating Glass Navigation Capsule */}
          <nav className="hidden xl:flex items-center gap-1 bg-zinc-950/70 backdrop-blur-2xl px-3.5 py-1.5 rounded-full border border-white/10 shadow-2xl shrink-0">
            <button
              onClick={() => scrollToSection('philosophy')}
              className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-zinc-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
              data-cursor="pointer"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-zinc-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
              data-cursor="pointer"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection('ai-lab')}
              className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-purple-400 hover:text-white hover:bg-purple-500/20 rounded-full transition-all"
              data-cursor="pointer"
            >
              AI Lab
            </button>
            <button
              onClick={() => scrollToSection('skills')}
              className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-zinc-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
              data-cursor="pointer"
            >
              Tech Radar
            </button>
            <button
              onClick={() => scrollToSection('journey')}
              className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-zinc-300 hover:text-white hover:bg-white/10 rounded-full transition-all"
              data-cursor="pointer"
            >
              Education
            </button>
            <button
              onClick={() => scrollToSection('roadmap')}
              className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-sky-400 hover:text-white hover:bg-sky-500/20 rounded-full transition-all"
              data-cursor="pointer"
            >
              Roadmap
            </button>
            <button
              onClick={() => scrollToSection('dev-arcade')}
              className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-amber-400 hover:text-white hover:bg-amber-500/20 rounded-full transition-all flex items-center gap-1"
              data-cursor="pointer"
            >
              <Gamepad2 className="w-3 h-3" />
              Arcade
            </button>
            <button
              onClick={onOpenTerminal}
              className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-accent hover:text-white hover:bg-accent/20 rounded-full transition-all flex items-center gap-1 font-bold"
              data-cursor="pointer"
            >
              <TerminalIcon className="w-3 h-3" />
              CLI
            </button>
          </nav>

          {/* Right: Refined Action Group */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Ambient Soundscape Synthesizer */}
            <div className="hidden md:block shrink-0 relative z-50">
              <AmbientSoundtrack />
            </div>

            {/* Resume / CV Previewer */}
            <button
              onClick={onOpenResume}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-all shadow-sm"
              title="View & Download Resume"
              data-cursor="pointer"
            >
              <FileText className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-[10px] font-mono font-bold">CV</span>
            </button>

            {/* Quick Search Palette Keycap */}
            <button
              onClick={onOpenCommandPalette}
              className="hidden lg:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 hover:text-white transition-all shadow-sm"
              title="Quick Search & Actions (Ctrl+K)"
              data-cursor="pointer"
            >
              <Command className="w-3 h-3 text-accent" />
              <span className="text-[10px] text-zinc-400 font-mono">Ctrl+K</span>
            </button>

            {/* Canvas Theme Glow Cycler */}
            <button
              onClick={onCycleColor}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white transition-all flex items-center justify-center shadow-sm"
              title="Change Canvas Theme Color"
              data-cursor="pointer"
            >
              <Palette className="w-3.5 h-3.5" style={{ color: activeColor }} />
            </button>

            {/* Audio FX Toggle */}
            <button
              onClick={onToggleSound}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white transition-all flex items-center justify-center shadow-sm"
              title={soundEnabled ? 'Disable Audio FX' : 'Enable Audio FX'}
              data-cursor="pointer"
            >
              {soundEnabled ? (
                <div className="flex items-center gap-0.5 h-3.5 px-0.5">
                  <span className="w-0.5 h-2.5 bg-accent animate-pulse" />
                  <span className="w-0.5 h-3.5 bg-accent animate-bounce" />
                  <span className="w-0.5 h-2 bg-accent animate-pulse" />
                </div>
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
            </button>

            {/* High-Contrast Luxury Connect CTA */}
            <button
              onClick={onOpenContact}
              className="hidden sm:inline-flex relative group overflow-hidden px-4 py-2 rounded-full bg-gradient-to-r from-accent via-indigo-400 to-purple-500 text-black font-display font-black text-xs uppercase tracking-wider hover:shadow-xl hover:shadow-sky-500/25 hover:scale-105 transition-all items-center gap-1.5 shadow-lg shrink-0"
              data-cursor="pointer"
            >
              <Sparkles className="w-3 h-3" />
              <span>Connect</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="xl:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all"
              data-cursor="pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[60px] z-40 p-6 bg-zinc-950/95 backdrop-blur-2xl border-b border-white/10 xl:hidden space-y-6 shadow-2xl"
          >
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'philosophy', label: '01 // About' },
                { id: 'projects', label: '02 // Projects' },
                { id: 'ai-lab', label: '03 // AI Lab' },
                { id: 'skills', label: '04 // Tech Radar' },
                { id: 'architecture', label: '05 // How I Build' },
                { id: 'journey', label: '06 // Education' },
                { id: 'roadmap', label: '07 // Roadmap' },
                { id: 'coding-profiles', label: '08 // Profiles' },
                { id: 'dev-arcade', label: '09 // Arcade' },
                { id: 'terminal', label: '10 // CLI Shell' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="p-3 text-left font-mono text-xs text-zinc-300 hover:text-accent hover:bg-white/5 rounded-xl border border-white/5 transition-all"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full py-3 rounded-2xl bg-white/5 border border-white/10 text-white font-mono text-xs flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4 text-purple-400" />
                <span>View Full Resume Dossier (PDF)</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full py-3 rounded-2xl bg-accent text-black font-display font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Initiate Contact</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
