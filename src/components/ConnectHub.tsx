import React, { useState } from 'react';
import { Copy, Check, ExternalLink, Mail, FileDown, Sparkles, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './Icons';
import { personalInfo, socialLinks } from '../data/portfolioData';

interface ConnectHubProps {
  onOpenContact: () => void;
}

export const ConnectHub: React.FC<ConnectHubProps> = ({ onOpenContact }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [downloadingResume, setDownloadingResume] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#38bdf8', '#a855f7', '#34d399']
    });
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleDownloadResume = () => {
    setDownloadingResume(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.8 }
    });
    setTimeout(() => {
      setDownloadingResume(false);
      // Open simulated resume or trigger download
      window.open(personalInfo.github, '_blank');
    }, 1200);
  };

  return (
    <section id="connect" className="py-20 sm:py-36 md:py-48 px-4 sm:px-10 md:px-16 relative z-10 border-t border-white/10 bg-transparent text-white">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="font-mono text-xs text-accent uppercase tracking-widest block">
              // INTERACTIVE COMMUNICATIONS NEXUS
            </span>
            <h2 className="text-3xl sm:text-6xl md:text-7xl font-black font-display uppercase tracking-tight text-white leading-none">
              Connect &amp; Socials
            </h2>
          </div>

          <p className="text-zinc-400 text-sm max-w-sm font-sans leading-relaxed">
            Direct access to source repositories, professional networks, direct email channel, and technical publications.
          </p>
        </div>

        {/* 4-Card Interactive Social & Action Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Card 1: GitHub Nexus */}
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="group p-6 sm:p-8 rounded-3xl bg-zinc-950 border border-white/10 hover:border-accent hover:bg-zinc-900 transition-all duration-300 flex flex-col justify-between space-y-6 shadow-xl"
            data-cursor="pointer"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <GithubIcon className="w-6 h-6 text-white" />
              </div>
              <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-mono text-accent font-bold uppercase">Open Source Core</span>
              <h3 className="text-2xl font-bold font-display text-white group-hover:text-accent transition-colors">
                GitHub
              </h3>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                Explore 10+ public repositories, neural agents, WebAssembly tools, and commits.
              </p>
            </div>

            <div className="pt-3 border-t border-white/5 font-mono text-xs text-zinc-400 group-hover:text-white flex items-center justify-between">
              <span>{socialLinks[0].handle}</span>
              <span className="text-accent font-bold">Follow ↗</span>
            </div>
          </a>

          {/* Card 2: LinkedIn Nexus */}
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="group p-8 rounded-3xl bg-zinc-950 border border-white/10 hover:border-purple-400 hover:bg-zinc-900 transition-all duration-300 flex flex-col justify-between space-y-6 shadow-xl"
            data-cursor="pointer"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <LinkedinIcon className="w-6 h-6 text-purple-400" />
              </div>
              <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-purple-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-mono text-purple-400 font-bold uppercase">Career &amp; Network</span>
              <h3 className="text-2xl font-bold font-display text-white group-hover:text-purple-300 transition-colors">
                LinkedIn
              </h3>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                Connect professionally, view verified credentials, endorsements, and project updates.
              </p>
            </div>

            <div className="pt-3 border-t border-white/5 font-mono text-xs text-zinc-400 group-hover:text-white flex items-center justify-between">
              <span>{socialLinks[1].handle}</span>
              <span className="text-purple-400 font-bold">Connect ↗</span>
            </div>
          </a>

          {/* Card 3: 1-Click Interactive Email Copy */}
          <div
            onClick={handleCopyEmail}
            className="group p-8 rounded-3xl bg-zinc-950 border border-white/10 hover:border-emerald-400 hover:bg-zinc-900 transition-all duration-300 flex flex-col justify-between space-y-6 shadow-xl cursor-pointer"
            data-cursor="copy"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6 text-emerald-400" />
              </div>
              {copiedEmail ? (
                <Check className="w-5 h-5 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4 text-zinc-500 group-hover:text-emerald-400 transition-colors" />
              )}
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-mono text-emerald-400 font-bold uppercase">
                {copiedEmail ? "Copied to Clipboard! 🎉" : "Direct Transmission"}
              </span>
              <h3 className="text-2xl font-bold font-display text-white group-hover:text-emerald-300 transition-colors">
                Email
              </h3>
              <p className="text-xs text-zinc-400 font-mono truncate">
                {personalInfo.email}
              </p>
            </div>

            <div className="pt-3 border-t border-white/5 font-mono text-xs text-zinc-400 group-hover:text-white flex items-center justify-between">
              <span>Click to Copy</span>
              <span className="text-emerald-400 font-bold">
                {copiedEmail ? "Done ✓" : "Copy 📋"}
              </span>
            </div>
          </div>

          {/* Card 4: Instagram */}
          <a
            href={personalInfo.instagram}
            target="_blank"
            rel="noreferrer"
            className="group p-8 rounded-3xl bg-zinc-950 border border-white/10 hover:border-pink-500 hover:bg-zinc-900 transition-all duration-300 flex flex-col justify-between space-y-6 shadow-xl"
            data-cursor="pointer"
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <InstagramIcon className="w-6 h-6 text-pink-400" />
              </div>
              <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-pink-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-mono text-pink-400 font-bold uppercase">Creative &amp; Visuals</span>
              <h3 className="text-2xl font-bold font-display text-white group-hover:text-pink-300 transition-colors">
                Instagram
              </h3>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                Follow behind-the-scenes engineering, AI experiments, and visual builds.
              </p>
            </div>

            <div className="pt-3 border-t border-white/5 font-mono text-xs text-zinc-400 group-hover:text-white flex items-center justify-between">
              <span>{socialLinks[2].handle}</span>
              <span className="text-pink-400 font-bold">Follow ↗</span>
            </div>
          </a>
        </div>

        {/* Large Direct Message & Resume Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-zinc-900 via-zinc-900 to-zinc-950 border border-white/15 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-mono text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>READY FOR NEW CHALLENGES</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black font-display text-white">
              Have an ambitious vision or project?
            </h3>
            <p className="text-sm text-zinc-400 font-sans leading-relaxed">
              Whether you need AI agent architectures, full-stack web platforms, or technical advisory, let's schedule a conversation.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenContact}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-accent to-purple-500 text-black font-display font-black text-xs sm:text-sm uppercase tracking-wider hover:scale-105 transition-transform flex items-center gap-2 shadow-xl"
              data-cursor="pointer"
            >
              <Send className="w-4 h-4" />
              <span>Open Contact Form</span>
            </button>

            <button
              onClick={handleDownloadResume}
              disabled={downloadingResume}
              className="px-6 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white font-mono text-xs sm:text-sm uppercase tracking-wider transition-colors flex items-center gap-2"
              data-cursor="pointer"
            >
              <FileDown className="w-4 h-4 text-accent" />
              <span>{downloadingResume ? "Accessing Resume..." : "Download Resume"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
