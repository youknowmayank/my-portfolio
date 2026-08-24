import React, { useState, useEffect } from 'react';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { CanvasBackground } from './components/CanvasBackground';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { HeroSection } from './components/HeroSection';
import { KineticMarquee } from './components/KineticMarquee';
import { PhilosophySection } from './components/PhilosophySection';
import { TypographicEditorial } from './components/TypographicEditorial';
import { ZoomBanner } from './components/ZoomBanner';
import { ProjectsSection } from './components/ProjectsSection';
import { AILabSection } from './components/AILabSection';
import { CurrentlyBuildingSection } from './components/CurrentlyBuildingSection';
import { SkillsSection } from './components/SkillsSection';
import { SkillsConnectionMap } from './components/SkillsConnectionMap';
import { SystemArchitectureSection } from './components/SystemArchitectureSection';
import { InteractiveJourney } from './components/InteractiveJourney';
import { TechRoadmapSection } from './components/TechRoadmapSection';
import { CodingProfilesHub } from './components/CodingProfilesHub';
import { NotesSection } from './components/NotesSection';
import { CurrentStatusSection } from './components/CurrentStatusSection';
import { CyberBugShooter } from './components/CyberBugShooter';
import { TerminalSection } from './components/TerminalSection';
import { ConnectHub } from './components/ConnectHub';
import { ContactModal } from './components/ContactModal';
import { ResumeModal } from './components/ResumeModal';
import { LivePulseWidget } from './components/LivePulseWidget';
import { AIChatAssistant } from './components/AIChatAssistant';
import { FooterSection } from './components/FooterSection';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useAudioFx } from './hooks/useAudioFx';

const themeColors = ['#38bdf8', '#a855f7', '#34d399', '#fbbf24', '#f43f5e'];

export const App: React.FC = () => {
  const [loaded, setLoaded] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [activeColor, setActiveColor] = useState(themeColors[0]);
  const { soundEnabled, toggleSound, playSuccess, playClick } = useAudioFx();

  // Initialize Lenis smooth scroll
  useSmoothScroll();

  // Keyboard shortcut listener for Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCycleColor = () => {
    playClick();
    const currentIndex = themeColors.indexOf(activeColor);
    const nextColor = themeColors[(currentIndex + 1) % themeColors.length];
    setActiveColor(nextColor);
  };

  const handleExploreProjects = () => {
    playClick();
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      if (window.__lenis) {
        window.__lenis.scrollTo(projectsEl, { offset: -40 });
      } else {
        projectsEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleOpenTerminal = () => {
    playClick();
    const terminalEl = document.getElementById('terminal');
    if (terminalEl) {
      if (window.__lenis) {
        window.__lenis.scrollTo(terminalEl, { offset: -40 });
      } else {
        terminalEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleOpenContact = () => {
    playClick();
    setContactOpen(true);
  };

  const handleOpenResume = () => {
    playClick();
    setResumeOpen(true);
  };

  const handlePreloaderComplete = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    }
    setLoaded(true);
  };

  return (
    <div className="relative min-h-screen bg-[#09090b] text-[#f4f4f5] font-sans selection:bg-accent selection:text-black">
      {/* 0% to 100% Preloader */}
      {!loaded && <Preloader onComplete={handlePreloaderComplete} />}

      {/* Interactive Custom Cursor */}
      <CustomCursor />

      {/* 60fps Interactive WebGL/Canvas Particle Background with Dynamic Theme */}
      <CanvasBackground accentColor={activeColor} />

      {/* Fixed Navigation Bar */}
      <Navbar
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onOpenContact={handleOpenContact}
        onOpenTerminal={handleOpenTerminal}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenResume={handleOpenResume}
        activeColor={activeColor}
        onCycleColor={handleCycleColor}
      />

      {/* Main Portfolio Content Flow (Exact 19-Section Blueprint) */}
      <main className="relative z-10">
        {/* 01 — HERO & MARQUEE */}
        <HeroSection
          onExploreProjects={handleExploreProjects}
          onOpenContact={handleOpenContact}
        />
        <KineticMarquee />

        {/* 02 — ABOUT / PHILOSOPHY */}
        <PhilosophySection />

        {/* 03 — CAPABILITIES & EDITORIAL SPOTLIGHT */}
        <TypographicEditorial />
        <ZoomBanner />

        {/* 04 — PROJECTS (With 10-Point Technical Detail Modal) */}
        <ProjectsSection />

        {/* 05 — AI LAB (8 AI Experiments) */}
        <AILabSection />

        {/* 06 — CURRENTLY BUILDING (Active Learning Workstreams) */}
        <CurrentlyBuildingSection />

        {/* 07 — SKILLS & EXPERTISE (11 Technical Domains) */}
        <SkillsSection />

        {/* 08 — HOW MY SKILLS CONNECT (Interactive Relational Synapse Graph) */}
        <SkillsConnectionMap />

        {/* 09 — HOW I BUILD (System Architecture & Pipeline Flow Diagrams) */}
        <SystemArchitectureSection />

        {/* 10 — EDUCATION & HACKATHONS (B.Tech Sharda + Diploma Eshan + Hackathons Trajectory) */}
        <InteractiveJourney />

        {/* 11 — MY TECH JOURNEY (6-Tier Learning Roadmap) */}
        <TechRoadmapSection />

        {/* 12 — CODING PROFILES (GitHub, LeetCode, Codeforces, HackerRank, CodeChef, Kaggle) */}
        <CodingProfilesHub />

        {/* 13 — NOTES / THOUGHTS (Student Technical Logs & Articles) */}
        <NotesSection />

        {/* 14 — CURRENT STATUS (Student Opportunities Availability) */}
        <CurrentStatusSection onOpenContact={handleOpenContact} />

        {/* 15 — PLAYABLE RETRO ARCADE (Cyber Bug Invaders) */}
        <CyberBugShooter />

        {/* 16 — INTERACTIVE DEVELOPER CLI (18+ Shell Commands) */}
        <TerminalSection onOpenContact={handleOpenContact} />

        {/* 17 — CONNECT & SOCIALS NEXUS */}
        <ConnectHub onOpenContact={handleOpenContact} />
      </main>

      {/* 18 — EDITORIAL FOOTER */}
      <FooterSection onOpenContact={handleOpenContact} />

      {/* 19 — PERSISTENT FLOATING APPS & MODALS */}
      <LivePulseWidget />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        onSuccessSound={playSuccess}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onOpenContact={handleOpenContact}
      />

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenContact={handleOpenContact}
        onOpenTerminal={handleOpenTerminal}
        onSelectColor={(hex) => setActiveColor(hex)}
        activeColor={activeColor}
      />

      <AIChatAssistant onOpenContact={handleOpenContact} />
    </div>
  );
};

export default App;
