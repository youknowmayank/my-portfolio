import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, Sparkles, X, User, ExternalLink, Volume2, VolumeX } from 'lucide-react';
import { personalInfo, projects, skillDomains } from '../data/portfolioData';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  actionLink?: { label: string; url: string };
}

export const AIChatAssistant: React.FC<{ onOpenContact: () => void }> = ({ onOpenContact }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: `Hey! I'm Mayank's AI Digital Twin. Ask me anything about his B.Tech at Sharda, Diploma, projects, AI/ML tech stack, or hiring availability!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const speakText = (text: string) => {
    if (!voiceEnabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.05;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Speech not supported
    }
  };

  const quickPrompts = [
    "What are Mayank's top projects?",
    "Tell me about Mayank's education",
    "What is Mayank's tech stack?",
    "Is Mayank open for hire?"
  ];

  const generateAnswer = (userQuestion: string): { text: string; actionLink?: { label: string; url: string } } => {
    const q = userQuestion.toLowerCase();

    if (q.includes('education') || q.includes('btech') || q.includes('sharda') || q.includes('diploma') || q.includes('college') || q.includes('degree')) {
      return {
        text: `Mayank is pursuing B.Tech in Computer Science & Engineering (Lateral Entry) at Sharda University, Agra (2026-2029). Prior to this, he completed his Diploma in CSE at Eshan College of Engineering (2021-2024)!`,
        actionLink: { label: "View Education Timeline", url: "#journey" }
      };
    }

    if (q.includes('project') || q.includes('work') || q.includes('built') || q.includes('synapseflow')) {
      return {
        text: `Mayank has built ${projects.length}+ production systems! His flagship project is SynapseFlow (Autonomous Multi-Agent AI Workflow Engine), followed by Veloce UI (Real-time collaborative canvas), CodeMorph AI, and GhostMail (Privacy email gateway).`,
        actionLink: { label: "Explore Projects Section", url: "#projects" }
      };
    }

    if (q.includes('stack') || q.includes('skill') || q.includes('python') || q.includes('react') || q.includes('tech')) {
      const topSkills = skillDomains.map(d => d.title).slice(0, 4).join(', ');
      return {
        text: `Mayank specializes in: Python, PyTorch, LangChain, React, Next.js, Node.js, TypeScript, FastAPI, and Distributed Systems (${topSkills}).`,
        actionLink: { label: "View Skills Radar", url: "#skills" }
      };
    }

    if (q.includes('hire') || q.includes('available') || q.includes('intern') || q.includes('job') || q.includes('status')) {
      return {
        text: `Yes! Mayank is actively available for high-impact AI/ML engineering roles, full-stack development, and technical consulting. You can reach out directly via email at ${personalInfo.email}.`,
        actionLink: { label: "Open Contact Drawer", url: "#contact" }
      };
    }

    if (q.includes('contact') || q.includes('email') || q.includes('github') || q.includes('linkedin') || q.includes('instagram') || q.includes('reach')) {
      return {
        text: `You can reach Mayank directly at ${personalInfo.email}, or connect via LinkedIn (${personalInfo.linkedin}), GitHub (${personalInfo.github}), and Instagram (${personalInfo.instagram}).`,
        actionLink: { label: "GitHub Profile", url: personalInfo.github }
      };
    }

    return {
      text: `Mayank Sagar is a passionate AI/ML developer & Full-Stack engineer from Agra, building autonomous agent systems, neural interfaces, and responsive web products. Feel free to explore his portfolio or ask about his projects!`,
      actionLink: { label: "Contact Mayank", url: "#contact" }
    };
  };

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const resp = generateAnswer(query);
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: resp.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actionLink: resp.actionLink
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
      speakText(resp.text);
    }, 700);
  };

  return (
    <>
      {/* Floating Trigger Capsule */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 p-3 sm:p-4 rounded-full bg-gradient-to-tr from-accent to-purple-500 text-black font-bold shadow-2xl hover:scale-105 transition-transform flex items-center gap-2 sm:gap-2.5 group"
        data-cursor="pointer"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="relative">
          <Bot className="w-5 h-5" />
          <span className="w-2 h-2 rounded-full bg-emerald-400 absolute -top-1 -right-1 animate-ping" />
        </div>
        <span className="text-xs font-mono font-bold tracking-wider uppercase pr-1 hidden sm:inline">
          Ask Mayank AI
        </span>
      </motion.button>

      {/* Interactive AI Chat Dialog */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-[11000] flex items-end sm:items-center justify-center p-2 sm:p-6 font-sans"
            data-lenis-prevent="true"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-zinc-950 border border-white/15 rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col h-[520px] max-h-[85vh] text-white mb-2 sm:mb-0"
              data-lenis-prevent="true"
              onWheel={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="p-4 px-6 border-b border-white/10 flex items-center justify-between bg-zinc-900/60">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold font-display text-white">Mayank AI Digital Twin</h3>
                    <p className="text-[11px] text-emerald-400 font-mono flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Neural Knowledge Base Active
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      const next = !voiceEnabled;
                      setVoiceEnabled(next);
                      if (!next && 'speechSynthesis' in window) window.speechSynthesis.cancel();
                    }}
                    className={`p-2 rounded-xl transition-colors ${voiceEnabled ? 'bg-accent/20 text-accent border border-accent/30' : 'bg-white/5 text-zinc-400 hover:text-white'}`}
                    title={voiceEnabled ? "Voice On" : "Voice Off"}
                  >
                    {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Chat Stream */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs font-sans">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex items-start gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {m.sender === 'ai' && (
                      <div className="w-6 h-6 rounded-lg bg-accent/20 text-accent flex items-center justify-center shrink-0 mt-0.5">
                        <Bot className="w-3.5 h-3.5" />
                      </div>
                    )}

                    <div
                      className={`p-3.5 rounded-2xl max-w-[80%] leading-relaxed ${
                        m.sender === 'user'
                          ? 'bg-accent text-black font-medium rounded-tr-sm'
                          : 'bg-white/5 border border-white/10 text-zinc-200 rounded-tl-sm'
                      }`}
                    >
                      <p>{m.text}</p>

                      {m.actionLink && (
                        <div className="pt-2 mt-2 border-t border-white/10">
                          {m.actionLink.url === '#contact' ? (
                            <button
                              onClick={() => {
                                setIsOpen(false);
                                onOpenContact();
                              }}
                              className="text-[11px] font-mono text-accent hover:underline flex items-center gap-1 font-bold"
                            >
                              <span>{m.actionLink.label}</span>
                              <ExternalLink className="w-3 h-3" />
                            </button>
                          ) : (
                            <a
                              href={m.actionLink.url}
                              target={m.actionLink.url.startsWith('http') ? '_blank' : undefined}
                              rel="noreferrer"
                              onClick={() => {
                                if (!m.actionLink?.url.startsWith('http')) setIsOpen(false);
                              }}
                              className="text-[11px] font-mono text-accent hover:underline flex items-center gap-1 font-bold"
                            >
                              <span>{m.actionLink.label}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      )}

                      <span className="text-[9px] font-mono opacity-50 block mt-1 text-right">
                        {m.timestamp}
                      </span>
                    </div>

                    {m.sender === 'user' && (
                      <div className="w-6 h-6 rounded-lg bg-white/10 text-white flex items-center justify-center shrink-0 mt-0.5">
                        <User className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex items-center gap-2 text-zinc-400 font-mono text-[11px]">
                    <div className="w-6 h-6 rounded-lg bg-accent/20 text-accent flex items-center justify-center">
                      <Sparkles className="w-3.5 h-3.5 animate-spin" />
                    </div>
                    <span>Thinking...</span>
                  </div>
                )}
                <div ref={bottomRef} />
              </div>

              {/* Quick Prompts Chips */}
              <div className="p-3 border-t border-white/5 bg-zinc-950/60 overflow-x-auto flex gap-2 no-scrollbar">
                {quickPrompts.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(p)}
                    className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-zinc-300 hover:text-white whitespace-nowrap transition-colors"
                    data-cursor="pointer"
                  >
                    {p}
                  </button>
                ))}
              </div>

              {/* Chat Input Bar */}
              <div className="p-3 border-t border-white/10 flex items-center gap-2 bg-zinc-900/60">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask Mayank anything..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 outline-none font-mono focus:border-accent"
                />
                <button
                  onClick={() => handleSend()}
                  className="p-2.5 rounded-xl bg-accent text-black hover:bg-white transition-colors"
                  data-cursor="pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
