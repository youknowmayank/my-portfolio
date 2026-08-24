import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Trophy, RotateCcw, Check, X, Sparkles, Brain, Award, ArrowRight, Bug } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BugHunterArcade } from './BugHunterArcade';

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  tag: string;
}

const quizQuestions: Question[] = [
  {
    id: 1,
    question: "What is the time complexity of searching in a balanced Binary Search Tree (AVL / Red-Black)?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
    correct: 2,
    explanation: "Because height is balanced at log₂(n), lookup, insertion, and deletion operate in O(log n).",
    tag: "DSA & Algorithms"
  },
  {
    id: 2,
    question: "In Transformer neural networks, what mechanism allows tokens to attend to other tokens in parallel?",
    options: ["Recurrent Hidden States", "Multi-Head Self-Attention", "Backpropagation through Time", "Gradient Clipping"],
    correct: 1,
    explanation: "Multi-Head Self-Attention calculates Query-Key-Value matrices allowing full sequence context in parallel.",
    tag: "AI / Deep Learning"
  },
  {
    id: 3,
    question: "Which database indexing structure is standard for relational databases (PostgreSQL/MySQL) disk lookups?",
    options: ["B+ Tree", "Splay Tree", "Trie", "Hash Table Only"],
    correct: 0,
    explanation: "B+ Trees store sequential records in leaf nodes with high fan-out, minimizing expensive disk I/O operations.",
    tag: "Databases & Storage"
  },
  {
    id: 4,
    question: "In LangChain & Multi-Agent systems, what does 'RAG' stand for?",
    options: ["Recursive Autonomous Graph", "Retrieval-Augmented Generation", "Realtime Asynchronous Gateway", "Randomized Array Generator"],
    correct: 1,
    explanation: "Retrieval-Augmented Generation enriches LLM context with relevant semantic documents from vector stores.",
    tag: "Agentic AI"
  },
  {
    id: 5,
    question: "What is the primary benefit of React Server Components (RSC) in modern full-stack web architectures?",
    options: ["Automatic CSS prefixing", "Zero client-side JS bundle for server-only logic", "Replacing all database drivers", "Removing WebSockets"],
    correct: 1,
    explanation: "RSC renders non-interactive components on the server, eliminating server-side dependencies from the client bundle.",
    tag: "Full-Stack Web"
  }
];

export const SynapseLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'trivia' | 'bughunter'>('bughunter');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = quizQuestions[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === currentQ.correct) {
      const nextScore = score + 100 + streak * 20;
      const nextStreak = streak + 1;
      setScore(nextScore);
      setStreak(nextStreak);

      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#38bdf8', '#a855f7', '#34d399']
      });
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < quizQuestions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#38bdf8', '#a855f7', '#34d399', '#fbbf24', '#f43f5e']
      });
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setStreak(0);
    setIsFinished(false);
  };

  return (
    <section id="synapse-lab" className="py-20 sm:py-36 px-4 sm:px-10 md:px-16 relative z-10 border-t border-white/10 bg-transparent text-white">
      <div className="max-w-5xl mx-auto space-y-8 sm:space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-accent uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>SYNAPSE LAB // INTERACTIVE ARCADE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-display uppercase tracking-tight text-white">
              Developer <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-cyan-300 to-purple-400">Playground</span>
            </h2>
          </div>

          {/* Interactive Game Mode Selector Tabs */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-zinc-950/80 border border-white/15 backdrop-blur-xl shrink-0">
            <button
              onClick={() => setActiveTab('bughunter')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                activeTab === 'bughunter'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow-lg'
                  : 'text-zinc-400 hover:text-white'
              }`}
              data-cursor="pointer"
            >
              <Bug className="w-3.5 h-3.5" />
              <span>Bug Hunter Arcade</span>
            </button>

            <button
              onClick={() => setActiveTab('trivia')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                activeTab === 'trivia'
                  ? 'bg-accent/20 text-white border border-accent/30 shadow-lg'
                  : 'text-zinc-400 hover:text-white'
              }`}
              data-cursor="pointer"
            >
              <Brain className="w-3.5 h-3.5" />
              <span>Tech &amp; AI Quiz</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Bug Hunter Arcade */}
        {activeTab === 'bughunter' && <BugHunterArcade />}

        {/* Tab 2: Tech & AI Trivia Challenge */}
        {activeTab === 'trivia' && (
          <div className="p-6 sm:p-10 rounded-3xl bg-zinc-950/80 border border-white/15 backdrop-blur-xl shadow-2xl space-y-6">
            {/* Live Score Counter in Trivia */}
            <div className="flex items-center justify-between font-mono text-xs border-b border-white/10 pb-4">
              <div className="flex items-center gap-4">
                <span className="text-zinc-400">
                  Question <span className="text-white font-bold">{currentIdx + 1}</span> / {quizQuestions.length}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-accent font-bold">
                  {currentQ.tag}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                  <Trophy className="w-4 h-4" />
                  <span>{score} PTS</span>
                </div>
                <div className="flex items-center gap-1.5 text-sky-400 font-bold">
                  <Sparkles className="w-4 h-4" />
                  <span>{streak} 🔥</span>
                </div>
              </div>
            </div>

            {!isFinished ? (
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQ.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  {/* Question Prompt */}
                  <h3 className="text-lg sm:text-2xl font-bold font-sans text-white leading-snug">
                    {currentQ.question}
                  </h3>

                  {/* 4 Options Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {currentQ.options.map((opt, idx) => {
                      const isSelected = selectedOption === idx;
                      const isCorrect = idx === currentQ.correct;

                      let btnStyle = 'bg-white/5 border-white/10 hover:border-white/20 text-zinc-200';
                      if (isAnswered) {
                        if (isCorrect) {
                          btnStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold';
                        } else if (isSelected) {
                          btnStyle = 'bg-rose-500/20 border-rose-500 text-rose-300';
                        } else {
                          btnStyle = 'bg-white/5 border-white/5 opacity-50';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(idx)}
                          className={`p-4 rounded-2xl border text-left font-mono text-xs sm:text-sm transition-all flex items-center justify-between gap-3 ${btnStyle}`}
                          data-cursor="pointer"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center text-xs font-bold text-zinc-400 shrink-0">
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span>{opt}</span>
                          </div>

                          {isAnswered && isCorrect && <Check className="w-4 h-4 text-emerald-400 shrink-0" />}
                          {isAnswered && isSelected && !isCorrect && <X className="w-4 h-4 text-rose-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation Drawer when Answered */}
                  {isAnswered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-accent flex items-center gap-1.5">
                          <Brain className="w-3.5 h-3.5" /> Concept Breakdown
                        </span>
                        <p className="text-xs sm:text-sm text-zinc-300 font-sans">
                          {currentQ.explanation}
                        </p>
                      </div>

                      <button
                        onClick={handleNext}
                        className="px-6 py-2.5 rounded-xl bg-accent text-black font-bold font-mono text-xs tracking-wider uppercase hover:bg-white transition-all flex items-center justify-center gap-2 shrink-0"
                        data-cursor="pointer"
                      >
                        <span>{currentIdx + 1 === quizQuestions.length ? 'See Results' : 'Next Question'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>
            ) : (
              /* Finished Victory Screen */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-6"
              >
                <div className="w-16 h-16 rounded-3xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-400 shadow-xl shadow-amber-500/10">
                  <Award className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-4xl font-black font-display uppercase text-white">
                    Challenge Completed!
                  </h3>
                  <p className="text-sm text-zinc-400 font-sans max-w-md mx-auto">
                    You scored <span className="text-accent font-bold">{score} Points</span> testing your CS &amp; AI foundations against Mayank's stack!
                  </p>
                </div>

                <button
                  onClick={handleRestart}
                  className="px-8 py-3.5 rounded-full bg-white text-black font-bold font-mono text-xs uppercase tracking-wider hover:bg-accent transition-all inline-flex items-center gap-2 shadow-xl"
                  data-cursor="pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Again</span>
                </button>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
