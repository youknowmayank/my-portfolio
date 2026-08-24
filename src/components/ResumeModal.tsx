import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Copy, Check, GraduationCap, Briefcase, Sparkles, ExternalLink, Mail } from 'lucide-react';
import { personalInfo, skillDomains, projects } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  onOpenContact
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyMarkdown = () => {
    const md = `# ${personalInfo.name} - Resume
${personalInfo.role} | ${personalInfo.email} | ${personalInfo.location}
GitHub: https://github.com/youknowmayank | LinkedIn: https://www.linkedin.com/in/youknowmayank/ | Instagram: @YOUKNOWMAYANK

## Education
- B.Tech in Computer Science & Engineering (Lateral Entry), Sharda University, Agra (2026 - 2029)
- Diploma in Computer Science & Engineering, Eshan College of Engineering, Agra (2021 - 2024)

## Core Technical Skills
- Programming Languages: C, C++, Python, Java, JavaScript, TypeScript, SQL
- AI/ML & GenAI: PyTorch, TensorFlow, LangChain, Multi-Agent Systems, RAG Pipelines, Vector DBs (Chroma, Pinecone)
- Web Development: React.js, Next.js, Node.js, FastAPI, Tailwind CSS, WebSockets, Canvas API
- Core Fundamentals: DSA, Operating Systems, Computer Networks, DBMS, System Design

## Featured Projects
- SynapseFlow: Autonomous Multi-Agent AI Workflow Engine (Python, LangChain, FastAPI)
- Veloce UI: Real-Time Collaborative Canvas & Design Workspace (Next.js, WebSockets, Canvas)
- CodeMorph AI: Multi-Language AST Code Refactoring & Migration Tool (TypeScript, Babel AST)
- GhostMail: Ephemeral Privacy-First Disposable Email Gateway (Node.js, SSE)
`;
    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      if (window.__lenis) window.__lenis.stop();
    } else {
      document.body.style.overflow = '';
      if (window.__lenis) window.__lenis.start();
    }
    return () => {
      document.body.style.overflow = '';
      if (window.__lenis) window.__lenis.start();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[11000] flex items-center justify-center p-3 sm:p-6 overflow-hidden font-sans"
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

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl max-h-[88vh] bg-[#0c0c0e]/90 border border-white/20 rounded-3xl shadow-[0_20px_70px_rgba(0,0,0,0.8)] backdrop-blur-2xl overflow-hidden z-10 flex flex-col font-sans text-white my-auto"
          data-lenis-prevent="true"
          onWheel={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between gap-4 bg-zinc-950/80 backdrop-blur-xl shrink-0">
            <div className="flex items-center gap-3">
              <img
                src="/mayank-photo.jpg"
                alt="Mayank Sagar"
                className="w-11 h-11 rounded-2xl object-cover border border-white/20 shadow-md"
              />
              <div>
                <h3 className="text-lg font-bold font-display text-white">{personalInfo.name} — Curriculum Vitae</h3>
                <p className="text-xs text-zinc-400 font-mono">{personalInfo.role} • {personalInfo.location}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyMarkdown}
                className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-zinc-300 flex items-center gap-1.5 transition-colors"
                data-cursor="pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">Copied MD</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Markdown</span>
                  </>
                )}
              </button>

              <a
                href="/resume.pdf"
                download="Mayank_Sagar_Resume.pdf"
                className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-accent text-black font-display font-bold text-xs uppercase tracking-wider transition-all hover:bg-white"
                data-cursor="pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </a>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors ml-2"
                data-cursor="pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Content */}
          <div
            className="p-6 sm:p-10 overflow-y-auto space-y-8 text-sm flex-1 overscroll-contain"
            data-lenis-prevent="true"
          >
            {/* Header Contact Strip */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-zinc-300">
              <span>📧 {personalInfo.email}</span>
              <a href="https://github.com/youknowmayank" target="_blank" rel="noreferrer" className="text-accent hover:underline flex items-center gap-1">
                GitHub: youknowmayank <ExternalLink className="w-3 h-3" />
              </a>
              <a href="https://www.linkedin.com/in/youknowmayank/" target="_blank" rel="noreferrer" className="text-accent hover:underline flex items-center gap-1">
                LinkedIn: youknowmayank <ExternalLink className="w-3 h-3" />
              </a>
              <span>📸 Instagram: @YOUKNOWMAYANK</span>
            </div>

            {/* Education Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-sky-400">
                <GraduationCap className="w-4 h-4" />
                <span>Education &amp; Qualifications</span>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="font-bold text-white">B.Tech in Computer Science &amp; Engineering (Lateral Entry)</span>
                    <span className="text-sky-400">2026 — 2029 • IN PROGRESS</span>
                  </div>
                  <p className="text-xs text-zinc-400 font-sans">Sharda University, Agra</p>
                  <p className="text-xs text-zinc-300 pt-1 font-sans">
                    Focus: Advanced Algorithms, AI/ML Architectures, Distributed Systems, Software Engineering.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="font-bold text-white">Diploma in Computer Science &amp; Engineering</span>
                    <span className="text-emerald-400">2021 — 2024 • COMPLETED</span>
                  </div>
                  <p className="text-xs text-zinc-400 font-sans">Eshan College of Engineering, Agra</p>
                  <p className="text-xs text-zinc-300 pt-1 font-sans">
                    Core CS foundations, C/C++ programming, Data Structures, Web Technologies, DBMS.
                  </p>
                </div>
              </div>
            </div>

            {/* Technical Arsenal */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-purple-400">
                <Sparkles className="w-4 h-4" />
                <span>Technical Skills &amp; Domain Expertise</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {skillDomains.slice(0, 6).map((d) => (
                  <div key={d.id} className="p-3.5 rounded-2xl bg-white/5 border border-white/5 space-y-1.5">
                    <p className="text-xs font-bold font-mono text-white">{d.title}</p>
                    <p className="text-xs text-zinc-400 font-mono">{d.tags.join(', ')}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Projects Highlight */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-emerald-400">
                <Briefcase className="w-4 h-4" />
                <span>Featured Open-Source Innovations</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {projects.slice(0, 4).map((p) => (
                  <div key={p.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold font-display text-white text-sm">{p.title}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-accent">{p.category}</span>
                    </div>
                    <p className="text-xs text-zinc-400 font-sans leading-relaxed">{p.description}</p>
                    <p className="text-[11px] font-mono text-zinc-500 pt-1">Tech: {p.tags.join(', ')}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="p-4 sm:p-6 border-t border-white/10 bg-zinc-900/60 flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-400">Looking for full-time / internship opportunities</span>
            <button
              onClick={() => {
                onClose();
                onOpenContact();
              }}
              className="px-5 py-2.5 rounded-xl bg-white text-black font-bold font-mono text-xs uppercase hover:bg-accent transition-colors flex items-center gap-2"
              data-cursor="pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact Mayank</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
