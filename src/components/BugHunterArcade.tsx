import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bug, CheckCircle2, RotateCcw, Flame, ShieldAlert, Terminal, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BugChallenge {
  id: number;
  language: string;
  filename: string;
  description: string;
  lines: { code: string; isBug: boolean; fix?: string }[];
  bugExplanation: string;
}

const challenges: BugChallenge[] = [
  {
    id: 1,
    language: 'JavaScript',
    filename: 'arrayUtils.js',
    description: 'Find the Off-By-One Boundary Crash in this array iterator',
    lines: [
      { code: 'function printNumbers(arr) {', isBug: false },
      { code: '  let results = [];', isBug: false },
      { code: '  for (let i = 0; i <= arr.length; i++) {', isBug: true, fix: '  for (let i = 0; i < arr.length; i++) {' },
      { code: '    results.push(arr[i] * 2);', isBug: false },
      { code: '  }', isBug: false },
      { code: '  return results;', isBug: false },
      { code: '}', isBug: false },
    ],
    bugExplanation: "Line 3 uses `i <= arr.length` which accesses `arr[arr.length]` (undefined), causing out-of-bounds index errors. Fix is `i < arr.length`."
  },
  {
    id: 2,
    language: 'Python',
    filename: 'neural_loss.py',
    description: 'Find the Mutable Default Parameter trap in this Python training function',
    lines: [
      { code: 'import numpy as np', isBug: false },
      { code: '', isBug: false },
      { code: 'def train_epoch(data, weights=[]):', isBug: true, fix: 'def train_epoch(data, weights=None):' },
      { code: '    if weights is None: weights = []', isBug: false },
      { code: '    loss = np.mean(data) * 0.05', isBug: false },
      { code: '    weights.append(loss)', isBug: false },
      { code: '    return weights', isBug: false },
    ],
    bugExplanation: "In Python, mutable default arguments like `weights=[]` persist state across function calls! Fix is `weights=None`."
  },
  {
    id: 3,
    language: 'TypeScript / React',
    filename: 'UserStream.tsx',
    description: 'Find the Infinite Re-Render Loop trap in this React Hook',
    lines: [
      { code: 'export const UserStream = () => {', isBug: false },
      { code: '  const [count, setCount] = useState(0);', isBug: false },
      { code: '  useEffect(() => {', isBug: false },
      { code: '    setCount(count + 1);', isBug: true, fix: '    // setCount inside useEffect without dependency will loop!' },
      { code: '  }); // Missing dependency array', isBug: false },
      { code: '  return <div>{count}</div>;', isBug: false },
      { code: '};', isBug: false },
    ],
    bugExplanation: "Updating state `setCount` inside `useEffect` with no dependency array causes an immediate infinite re-render loop!"
  },
  {
    id: 4,
    language: 'SQL',
    filename: 'userQuery.sql',
    description: 'Find the Syntax Typo in this SQL selection query',
    lines: [
      { code: 'SELECT user_id, email, created_at', isBug: false },
      { code: 'FORM users_database', isBug: true, fix: 'FROM users_database' },
      { code: 'WHERE is_active = true', isBug: false },
      { code: 'ORDER BY created_at DESC', isBug: false },
      { code: 'LIMIT 50;', isBug: false },
    ],
    bugExplanation: "Line 2 has a typo `FORM` instead of `FROM`, which crashes the SQL parser engine."
  },
  {
    id: 5,
    language: 'TypeScript',
    filename: 'asyncHandler.ts',
    description: 'Find the Missing Await in this critical asynchronous database transaction',
    lines: [
      { code: 'async function saveTransaction(txData) {', isBug: false },
      { code: '  const db = await connectDB();', isBug: false },
      { code: '  const receipt = db.executeTransaction(txData); // Missing await', isBug: true, fix: '  const receipt = await db.executeTransaction(txData);' },
      { code: '  return receipt.transactionHash;', isBug: false },
      { code: '}', isBug: false },
    ],
    bugExplanation: "Line 3 calls an async method without `await`, returning an unresolved Promise where `.transactionHash` becomes undefined!"
  }
];

export const BugHunterArcade: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [isFixed, setIsFixed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [isGameOver, setIsGameOver] = useState(false);

  const challenge = challenges[currentIdx];

  // Timer countdown
  useEffect(() => {
    if (isFixed || isGameOver) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIdx, isFixed, isGameOver]);

  const handleLineClick = (idx: number) => {
    if (isFixed || isGameOver) return;
    setSelectedLine(idx);

    if (challenge.lines[idx].isBug) {
      setIsFixed(true);
      const points = 150 + streak * 30 + timeLeft * 5;
      setScore((s) => s + points);
      setStreak((st) => st + 1);

      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#38bdf8', '#34d399', '#a855f7']
      });
    } else {
      setStreak(0);
    }
  };

  const handleNextChallenge = () => {
    if (currentIdx + 1 < challenges.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedLine(null);
      setIsFixed(false);
      setTimeLeft(20);
    } else {
      setIsGameOver(true);
      confetti({
        particleCount: 180,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#38bdf8', '#34d399', '#fbbf24', '#f43f5e']
      });
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedLine(null);
    setIsFixed(false);
    setTimeLeft(20);
    setScore(0);
    setStreak(0);
    setIsGameOver(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Arcade Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-zinc-950/80 border border-white/10 font-mono text-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 font-bold">
            <Bug className="w-3.5 h-3.5" />
            <span>BUG HUNTER // LEVEL {currentIdx + 1}/{challenges.length}</span>
          </div>
          <span className="text-zinc-400 hidden sm:inline">{challenge.filename}</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-zinc-300">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Time: <span className={`font-bold ${timeLeft <= 5 ? 'text-rose-400 animate-ping' : 'text-white'}`}>{timeLeft}s</span></span>
          </div>

          <div className="flex items-center gap-1.5 text-zinc-300">
            <Flame className="w-3.5 h-3.5 text-orange-400" />
            <span>Streak: <span className="text-orange-400 font-bold">{streak}x</span></span>
          </div>

          <div className="px-3 py-1 rounded-xl bg-accent/10 border border-accent/20 text-accent font-bold">
            {score} PTS
          </div>
        </div>
      </div>

      {/* Main Interactive IDE Window */}
      {!isGameOver ? (
        <div className="rounded-3xl bg-[#0d1117] border border-white/15 overflow-hidden shadow-2xl font-mono text-xs sm:text-sm">
          {/* IDE Window Titlebar */}
          <div className="px-4 py-3 bg-[#161b22] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs text-zinc-400 ml-2 font-mono">{challenge.filename} ({challenge.language})</span>
            </div>

            <span className="text-[11px] text-zinc-400 flex items-center gap-1">
              <Terminal className="w-3 h-3 text-accent" />
              Click the line with the bug to patch!
            </span>
          </div>

          {/* Code Lines with Clickable Line Numbers */}
          <div className="p-4 sm:p-6 space-y-1 overflow-x-auto">
            {challenge.lines.map((line, idx) => {
              const isSelected = selectedLine === idx;
              const isBugLine = line.isBug;

              let lineStyle = 'hover:bg-white/5 text-zinc-300';
              if (isSelected) {
                if (isBugLine) {
                  lineStyle = 'bg-emerald-500/20 text-emerald-300 border-l-4 border-emerald-400 font-bold';
                } else {
                  lineStyle = 'bg-rose-500/20 text-rose-300 border-l-4 border-rose-400';
                }
              } else if (isFixed && isBugLine) {
                lineStyle = 'bg-emerald-500/20 text-emerald-300 border-l-4 border-emerald-400 font-bold';
              }

              return (
                <div
                  key={idx}
                  onClick={() => handleLineClick(idx)}
                  className={`flex items-center gap-4 px-3 py-1.5 rounded-lg transition-colors cursor-pointer select-none ${lineStyle}`}
                  data-cursor="pointer"
                >
                  <span className="w-6 text-zinc-600 select-none text-right shrink-0">{idx + 1}</span>
                  <pre className="font-mono text-xs sm:text-sm">{line.code}</pre>
                  {isFixed && isBugLine && (
                    <span className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500 text-black uppercase shrink-0">
                      PATCHED
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Success Banner & Explanation when Patched */}
          <AnimatePresence>
            {isFixed && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="p-5 bg-emerald-950/40 border-t border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>BUG ELIMINATED SUCCESSFULLY!</span>
                  </div>
                  <p className="text-xs text-zinc-300 font-sans">
                    {challenge.bugExplanation}
                  </p>
                </div>

                <button
                  onClick={handleNextChallenge}
                  className="px-6 py-2.5 rounded-xl bg-emerald-400 text-black font-bold font-mono text-xs uppercase tracking-wider hover:bg-white transition-all shrink-0 shadow-lg"
                  data-cursor="pointer"
                >
                  {currentIdx + 1 === challenges.length ? 'Finish Mission' : 'Next Bug Level →'}
                </button>
              </motion.div>
            )}

            {selectedLine !== null && !challenge.lines[selectedLine].isBug && !isFixed && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="p-3 bg-rose-950/40 border-t border-rose-500/30 text-xs text-rose-300 font-sans flex items-center gap-2"
              >
                <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
                <span>Line {selectedLine + 1} is clean! Look closely at variable bounds, mutability, or async promises.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        /* Game Over Victory Screen */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-8 sm:p-12 rounded-3xl bg-zinc-950/90 border border-white/15 backdrop-blur-xl shadow-2xl space-y-6"
        >
          <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h3 className="text-3xl sm:text-4xl font-black font-display uppercase text-white">
              Codebase Fully Secured!
            </h3>
            <p className="text-sm text-zinc-400 font-sans max-w-md mx-auto">
              You debugged all {challenges.length} vulnerabilities and earned{' '}
              <span className="text-emerald-400 font-bold">{score} Points</span> with ranking <span className="text-accent font-bold">"Principal Architect"</span>!
            </p>
          </div>

          <button
            onClick={handleRestart}
            className="px-8 py-3.5 rounded-full bg-white text-black font-bold font-mono text-xs uppercase tracking-wider hover:bg-accent transition-all inline-flex items-center gap-2 shadow-xl"
            data-cursor="pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Hunt Again</span>
          </button>
        </motion.div>
      )}
    </div>
  );
};
