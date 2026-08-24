import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Maximize2, Minimize2, CornerDownLeft } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo, projects, skillDomains, currentlyBuilding } from '../data/portfolioData';

interface TerminalSectionProps {
  onOpenContact: () => void;
}

interface CommandOutput {
  command: string;
  response: React.ReactNode;
  timestamp: string;
}

const QUICK_COMMANDS = [
  'help',
  'about',
  'education',
  'learning',
  'projects',
  'skills',
  'ai',
  'github',
  'matrix',
  'easteregg',
  'clear'
];

export const TerminalSection: React.FC<TerminalSectionProps> = ({ onOpenContact }) => {
  const [input, setInput] = useState<string>('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [matrixMode, setMatrixMode] = useState<boolean>(false);

  const [outputs, setOutputs] = useState<CommandOutput[]>([
    {
      command: 'welcome',
      response: (
        <div className="space-y-1.5 text-zinc-300">
          <p className="text-accent font-bold">
            ⚡ Welcome to {personalInfo.brandName} Developer Shell v3.0
          </p>
          <p className="text-xs text-zinc-400">
            Type <span className="text-amber-400 font-bold">'help'</span> or click any quick command below to execute.
          </p>
        </div>
      ),
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);

  const terminalBodyRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [outputs]);

  const handleCommand = (cmdStr: string) => {
    let trimmed = cmdStr.trim().toLowerCase();
    const ts = new Date().toLocaleTimeString();

    if (!trimmed) return;

    // Sanitize common shell prefixes
    if (trimmed.startsWith('$ ')) trimmed = trimmed.slice(2).trim();
    if (trimmed.startsWith('> ')) trimmed = trimmed.slice(2).trim();
    if (trimmed.startsWith('cat ')) trimmed = trimmed.slice(4).trim();
    if (trimmed.startsWith('open ')) trimmed = trimmed.slice(5).trim();

    setHistory((prev) => [...prev, cmdStr]);
    setHistoryIndex(-1);

    let respNode: React.ReactNode = null;

    switch (trimmed) {
      case 'help':
      case 'commands':
      case 'ls':
      case 'dir':
        respNode = (
          <div className="space-y-1.5 text-xs sm:text-sm">
            <p className="text-zinc-400 font-bold">Available Commands:</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 py-1">
              <div><button onClick={() => handleCommand('about')} className="text-accent hover:underline font-bold text-left">about</button> - Student bio</div>
              <div><button onClick={() => handleCommand('education')} className="text-accent hover:underline font-bold text-left">education</button> - Degrees &amp; college</div>
              <div><button onClick={() => handleCommand('projects')} className="text-accent hover:underline font-bold text-left">projects</button> - Deployed systems</div>
              <div><button onClick={() => handleCommand('skills')} className="text-accent hover:underline font-bold text-left">skills</button> - Tech stack</div>
              <div><button onClick={() => handleCommand('learning')} className="text-accent hover:underline font-bold text-left">learning</button> - Active topics</div>
              <div><button onClick={() => handleCommand('currently')} className="text-accent hover:underline font-bold text-left">currently</button> - Building work</div>
              <div><button onClick={() => handleCommand('ai')} className="text-accent hover:underline font-bold text-left">ai</button> - AI/ML direction</div>
              <div><button onClick={() => handleCommand('achievements')} className="text-accent hover:underline font-bold text-left">achievements</button> - Milestones</div>
              <div><button onClick={() => handleCommand('github')} className="text-accent hover:underline font-bold text-left">github</button> - GitHub profile</div>
              <div><button onClick={() => handleCommand('leetcode')} className="text-accent hover:underline font-bold text-left">leetcode</button> - LeetCode practice</div>
              <div><button onClick={() => handleCommand('resume')} className="text-accent hover:underline font-bold text-left">resume</button> - View CV info</div>
              <div><button onClick={() => handleCommand('contact')} className="text-accent hover:underline font-bold text-left">contact</button> - Email &amp; socials</div>
              <div><button onClick={() => handleCommand('whoami')} className="text-accent hover:underline font-bold text-left">whoami</button> - User identity</div>
              <div><button onClick={() => handleCommand('coffee')} className="text-accent hover:underline font-bold text-left">coffee</button> - Fuel system</div>
              <div><button onClick={() => handleCommand('future')} className="text-accent hover:underline font-bold text-left">future</button> - Roadmap</div>
              <div><button onClick={() => handleCommand('matrix')} className="text-accent hover:underline font-bold text-left">matrix</button> - Matrix glow</div>
              <div><button onClick={() => handleCommand('easteregg')} className="text-accent hover:underline font-bold text-left">easteregg</button> - Confetti blast</div>
              <div><button onClick={() => handleCommand('clear')} className="text-accent hover:underline font-bold text-left">clear</button> - Clear shell</div>
            </div>
          </div>
        );
        break;

      case 'about':
      case 'bio':
      case 'info':
        respNode = (
          <div className="space-y-1.5 text-xs sm:text-sm text-zinc-300">
            <p className="font-bold text-white">{personalInfo.name} ({personalInfo.brandName})</p>
            <p className="text-accent">{personalInfo.role}</p>
            <p className="text-zinc-400 leading-relaxed">{personalInfo.fullBio}</p>
            <p className="text-xs text-zinc-500 pt-1">📍 {personalInfo.location} • 🟢 {personalInfo.status}</p>
          </div>
        );
        break;

      case 'education':
      case 'college':
      case 'btech':
      case 'diploma':
      case 'sharda':
        respNode = (
          <div className="space-y-3 text-xs sm:text-sm text-zinc-300">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <p className="font-bold text-white">🎓 B.Tech in Computer Science &amp; Engineering (Lateral Entry)</p>
              <p className="text-zinc-400">Sharda University, Agra (2026 — 2029)</p>
              <p className="text-accent text-xs font-bold">Status: IN PROGRESS</p>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <p className="font-bold text-white">📜 Diploma in Computer Science &amp; Engineering</p>
              <p className="text-zinc-400">Eshan College of Engineering, Agra (2021 — 2024)</p>
              <p className="text-emerald-400 text-xs font-bold">Status: COMPLETED</p>
            </div>
          </div>
        );
        break;

      case 'learning':
      case 'dsa':
        respNode = (
          <div className="space-y-1.5 text-xs sm:text-sm text-zinc-300">
            <p className="text-amber-400 font-bold">Currently Focusing On:</p>
            <ul className="list-disc list-inside space-y-0.5 text-zinc-300">
              <li>Programming Fundamentals &amp; Memory Allocation (C)</li>
              <li>Data Structures &amp; Algorithms (Arrays, Trees, Graphs, DP)</li>
              <li>Object-Oriented Programming (Java OOP, Concurrency)</li>
              <li>Database Design &amp; SQL Queries (PostgreSQL, DBMS)</li>
              <li>Python AI Stack &amp; Generative AI Fundamentals</li>
            </ul>
          </div>
        );
        break;

      case 'currently':
      case 'building':
        respNode = (
          <div className="space-y-2 text-xs sm:text-sm text-zinc-300">
            <p className="text-amber-400 font-bold">Active Development Workstreams:</p>
            {currentlyBuilding.map((b) => (
              <div key={b.id} className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-white font-bold">{b.title}</span> — <span className="text-accent font-bold">[{b.status}]</span>
                <p className="text-zinc-400 text-xs mt-0.5">{b.description}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'ai':
      case 'genai':
      case 'llm':
      case 'rag':
        respNode = (
          <div className="space-y-1.5 text-xs sm:text-sm text-zinc-300">
            <p className="text-purple-400 font-bold">Current AI Direction &amp; Research:</p>
            <ul className="list-disc list-inside space-y-0.5 text-zinc-300">
              <li>Generative AI &amp; Large Language Models (LLMs)</li>
              <li>Retrieval-Augmented Generation (RAG) &amp; Vector Databases</li>
              <li>Multi-Agent Autonomous Workflow Swarms (LangChain / LangGraph)</li>
              <li>Tool-Calling &amp; Deterministic JSON Schema Parsing</li>
            </ul>
          </div>
        );
        break;

      case 'projects':
      case 'work':
        respNode = (
          <div className="space-y-2 text-xs sm:text-sm">
            <p className="text-zinc-400">Featured Systems ({projects.length} Total):</p>
            <div className="space-y-1.5">
              {projects.map((p) => (
                <div key={p.id} className="flex items-center justify-between text-zinc-300">
                  <span>
                    <span className="text-accent font-semibold">{p.title}</span> - {p.subtitle}
                  </span>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-accent hover:underline ml-2"
                  >
                    repo ↗
                  </a>
                </div>
              ))}
            </div>
          </div>
        );
        break;

      case 'skills':
      case 'stack':
      case 'tech':
        respNode = (
          <div className="space-y-2 text-xs sm:text-sm">
            {skillDomains.slice(0, 6).map((c) => (
              <div key={c.id}>
                <p className="text-emerald-400 font-bold">[{c.title}]</p>
                <p className="text-zinc-400 text-xs">
                  {c.tags.join(' • ')}
                </p>
              </div>
            ))}
          </div>
        );
        break;

      case 'achievements':
      case 'experience':
        respNode = (
          <div className="space-y-2 text-xs sm:text-sm text-zinc-300">
            <p className="font-bold text-white">Academic Milestones &amp; Trajectory:</p>
            <p>• Diploma in CSE (Eshan College of Engineering, Agra) — COMPLETED (2021-2024)</p>
            <p>• B.Tech in CSE Core (Sharda University, Agra) — IN PROGRESS (2026-2029)</p>
            <p>• Hackathons &amp; Coding Competitions — EXPLORING &amp; PARTICIPATING (2026+)</p>
            <p>• Open Source Contributions — FUTURE GOAL</p>
          </div>
        );
        break;

      case 'github':
        respNode = (
          <p className="text-xs sm:text-sm text-zinc-300">
            GitHub: <a href="https://github.com/youknowmayank" target="_blank" rel="noreferrer" className="text-accent underline font-bold">https://github.com/youknowmayank</a>
          </p>
        );
        break;

      case 'leetcode':
        respNode = (
          <p className="text-xs sm:text-sm text-zinc-300">
            LeetCode: <a href="https://leetcode.com/u/YOUKNOWMAYANK/" target="_blank" rel="noreferrer" className="text-amber-400 underline font-bold">https://leetcode.com/u/YOUKNOWMAYANK/</a>
          </p>
        );
        break;

      case 'codechef':
        respNode = (
          <p className="text-xs sm:text-sm text-zinc-300">
            CodeChef: <a href="https://www.codechef.com/users/youknowmayank" target="_blank" rel="noreferrer" className="text-purple-400 underline font-bold">https://www.codechef.com/users/youknowmayank</a>
          </p>
        );
        break;

      case 'hackerrank':
        respNode = (
          <p className="text-xs sm:text-sm text-zinc-300">
            HackerRank: <a href="https://www.hackerrank.com/profile/youknowmayank_in" target="_blank" rel="noreferrer" className="text-emerald-400 underline font-bold">https://www.hackerrank.com/profile/youknowmayank_in</a>
          </p>
        );
        break;

      case 'geeksforgeeks':
      case 'gfg':
        respNode = (
          <p className="text-xs sm:text-sm text-zinc-300">
            GeeksforGeeks: <a href="https://www.geeksforgeeks.org/profile/youknowmayank" target="_blank" rel="noreferrer" className="text-green-400 underline font-bold">https://www.geeksforgeeks.org/profile/youknowmayank</a>
          </p>
        );
        break;

      case 'kaggle':
        respNode = (
          <p className="text-xs sm:text-sm text-zinc-300">
            Kaggle: <a href="https://www.kaggle.com/youknowmayank" target="_blank" rel="noreferrer" className="text-cyan-400 underline font-bold">https://www.kaggle.com/youknowmayank</a>
          </p>
        );
        break;

      case 'huggingface':
      case 'hf':
        respNode = (
          <p className="text-xs sm:text-sm text-zinc-300">
            Hugging Face: <a href="https://huggingface.co/youknowmayank" target="_blank" rel="noreferrer" className="text-yellow-400 underline font-bold">https://huggingface.co/youknowmayank</a>
          </p>
        );
        break;

      case 'resume':
      case 'cv':
        respNode = (
          <div className="space-y-1 text-xs sm:text-sm text-zinc-300">
            <p className="font-bold text-white">{personalInfo.name} — Resume Dossier</p>
            <p>B.Tech CSE Student • Sharda University, Agra</p>
            <p className="text-xs text-zinc-400">Click the 'CV' button in the top navigation bar to preview or print to PDF.</p>
          </div>
        );
        break;

      case 'contact':
      case 'email':
        respNode = (
          <div className="space-y-1.5 text-xs sm:text-sm text-zinc-300">
            <p>Direct Email: <a href={`mailto:${personalInfo.email}`} className="text-accent underline">{personalInfo.email}</a></p>
            <p>GitHub: <a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-accent underline">{personalInfo.github}</a></p>
            <p>LinkedIn: <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-accent underline">{personalInfo.linkedin}</a></p>
            <button
              onClick={onOpenContact}
              className="mt-2 px-3 py-1.5 bg-accent text-black font-bold text-xs rounded-xl hover:bg-white transition-colors"
            >
              Open Direct Contact Form
            </button>
          </div>
        );
        break;

      case 'whoami':
      case 'mayank':
        respNode = <p className="text-accent font-bold">Mayank Sagar — Computer Science Student, Explorer, and Software Builder.</p>;
        break;

      case 'coffee':
        respNode = <p className="text-amber-400 font-mono">☕ Brewing freshly roasted algorithmic espresso... System fueled at 100%!</p>;
        break;

      case 'future':
      case 'roadmap':
        respNode = (
          <div className="space-y-1 text-xs sm:text-sm text-zinc-300">
            <p className="text-sky-400 font-bold">Future Engineering Trajectory:</p>
            <p>DIPLOMA ➔ B.TECH CSE ➔ LEARNING ➔ BUILDING ➔ HACKATHONS ➔ INTERNSHIPS ➔ SOFTWARE / AI ENGINEERING</p>
          </div>
        );
        break;

      case 'matrix':
        setMatrixMode((prev) => !prev);
        respNode = <p className="text-emerald-400 font-mono">Matrix green phosphor mode toggled.</p>;
        break;

      case 'easteregg':
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#38bdf8', '#a855f7', '#34d399', '#f43f5e']
        });
        respNode = <p className="text-yellow-400 font-bold">🎉 Achievement Unlocked: Terminal Explorer! You found the Easter egg!</p>;
        break;

      case 'clear':
      case 'cls':
        setOutputs([]);
        setInput('');
        return;

      case 'date':
      case 'time':
        respNode = <p className="text-zinc-300">{new Date().toString()}</p>;
        break;

      case 'hi':
      case 'hello':
      case 'hey':
        respNode = <p className="text-accent">Hey there! Welcome to Mayank's shell. Type <span className="text-white font-bold">'help'</span> to see what you can explore!</p>;
        break;

      case 'sudo':
        respNode = <p className="text-rose-400 font-mono">Permission denied: Developer has locked master root privileges.</p>;
        break;

      default:
        respNode = (
          <p className="text-rose-400 text-xs">
            Command not recognized: '{trimmed}'. Type <span className="text-white font-bold">'help'</span> for available commands.
          </p>
        );
        break;
    }

    setOutputs((prev) => [...prev, { command: cmdStr, response: respNode, timestamp: ts }]);
    setInput('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      handleCommand(input);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = historyIndex + 1 < history.length ? historyIndex + 1 : historyIndex;
        setHistoryIndex(nextIdx);
        setInput(history[history.length - 1 - nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[history.length - 1 - nextIdx]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  return (
    <section id="terminal" className="py-24 sm:py-36 px-6 md:px-14 relative z-10 border-t border-white/10 bg-transparent font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Terminal Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-accent uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full border border-accent/20 font-bold">
              <TerminalIcon className="w-3.5 h-3.5" />
              <span>16 // DEVELOPER SHELL</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-display uppercase tracking-tight text-white">
              Interactive Terminal
            </h2>
          </div>

          <p className="text-zinc-400 text-xs sm:text-sm font-mono">
            Execute commands directly inside the developer sandbox.
          </p>
        </div>

        {/* Terminal Box Container */}
        <div
          onClick={() => inputRef.current?.focus()}
          className={`rounded-3xl border ${
            matrixMode ? 'border-emerald-500/50 shadow-2xl shadow-emerald-500/20' : 'border-white/10 shadow-2xl'
          } bg-zinc-950 overflow-hidden backdrop-blur-2xl transition-all duration-300 font-mono scanlines cursor-text`}
        >
          {/* Top Titlebar */}
          <div className="flex items-center justify-between px-6 py-4 bg-zinc-900/80 border-b border-white/5">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="text-xs text-zinc-400 ml-2 font-medium">
                {personalInfo.brandName.toLowerCase()}@portfolio-engine: ~
              </span>
            </div>

            <div className="flex items-center gap-2 text-zinc-400">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExpanded((prev) => !prev);
                }}
                className="p-1 hover:text-white transition-colors"
                title={isExpanded ? 'Minimize' : 'Maximize'}
              >
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Quick Clickable Commands Chips */}
          <div className="px-6 py-2.5 bg-zinc-900/40 border-b border-white/5 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[10px] uppercase text-zinc-500 font-bold shrink-0">Quick Run:</span>
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCommand(cmd);
                }}
                className="px-2.5 py-0.5 rounded-lg bg-white/5 hover:bg-accent/20 hover:text-accent border border-white/10 text-[11px] font-mono text-zinc-300 transition-colors whitespace-nowrap"
                data-cursor="pointer"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Terminal Output Scroll Body */}
          <div
            ref={terminalBodyRef}
            className={`p-6 overflow-y-auto space-y-4 text-xs sm:text-sm transition-all duration-300 ${
              isExpanded ? 'h-[500px]' : 'h-[320px]'
            }`}
          >
            {outputs.map((out, index) => (
              <div key={index} className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <span className="text-accent font-bold">$</span>
                  <span className="text-zinc-200 font-bold">{out.command}</span>
                  <span className="text-zinc-600 text-[10px] ml-auto">{out.timestamp}</span>
                </div>
                <div className={matrixMode ? 'text-emerald-400' : 'text-zinc-200'}>
                  {out.response}
                </div>
              </div>
            ))}
          </div>

          {/* Terminal Input Form with Enter & Click Submit */}
          <form
            onSubmit={handleFormSubmit}
            className="flex items-center gap-2 px-6 py-4 bg-zinc-900/60 border-t border-white/5"
          >
            <span className="text-accent text-sm font-bold">&gt;</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a command (e.g. 'help', 'education', 'learning', 'projects', 'ai')..."
              className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder-zinc-600 focus:outline-none font-mono"
            />
            <button
              type="submit"
              className="p-1.5 rounded-lg bg-white/5 hover:bg-accent hover:text-black text-zinc-400 transition-colors"
              title="Execute command"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
