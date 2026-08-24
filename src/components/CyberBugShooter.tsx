import React, { useState, useEffect, useRef } from 'react';
import { Gamepad2, Trophy, RotateCcw, Zap, Shield, Bomb, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BugEnemy {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  type: string;
  color: string;
  hp: number;
  maxHp: number;
  points: number;
}

interface Bullet {
  x: number;
  y: number;
  speed: number;
  color: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
}

const BUG_TYPES = [
  { name: '404 Bug', color: '#38bdf8', hp: 1, points: 50, speed: 1.8 },
  { name: 'NullPointer', color: '#a855f7', hp: 2, points: 100, speed: 1.4 },
  { name: 'MemoryLeak', color: '#34d399', hp: 2, points: 150, speed: 1.2 },
  { name: 'MergeConflict', color: '#fbbf24', hp: 3, points: 200, speed: 1.0 },
  { name: 'StackOverflow', color: '#f43f5e', hp: 5, points: 500, speed: 0.8 },
];

export const CyberBugShooter: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [wave, setWave] = useState(1);
  const [gameOver, setGameOver] = useState(false);
  const [autoFire, setAutoFire] = useState(true);

  const gameStateRef = useRef({
    player: { x: 300, y: 380, width: 44, height: 28, speed: 7 },
    bullets: [] as Bullet[],
    bugs: [] as BugEnemy[],
    particles: [] as Particle[],
    keys: {} as Record<string, boolean>,
    lastShotTime: 0,
    spawnTimer: 0,
    score: 0,
    wave: 1,
    shield: false,
    triple: false,
    active: false,
  });

  const startGame = () => {
    setIsPlaying(true);
    setGameOver(false);
    setScore(0);
    setWave(1);

    gameStateRef.current = {
      player: { x: 300, y: 380, width: 44, height: 28, speed: 7 },
      bullets: [],
      bugs: [],
      particles: [],
      keys: {},
      lastShotTime: 0,
      spawnTimer: 0,
      score: 0,
      wave: 1,
      shield: false,
      triple: false,
      active: true,
    };
  };

  const triggerBomb = () => {
    if (!gameStateRef.current.active) return;
    const { bugs, particles } = gameStateRef.current;

    bugs.forEach((b) => {
      for (let i = 0; i < 8; i++) {
        particles.push({
          x: b.x + b.width / 2,
          y: b.y + b.height / 2,
          vx: (Math.random() - 0.5) * 6,
          vy: (Math.random() - 0.5) * 6,
          color: b.color,
          size: Math.random() * 3 + 2,
          alpha: 1,
        });
      }
    });

    const gained = bugs.reduce((acc, b) => acc + b.points, 0);
    gameStateRef.current.score += gained;
    setScore(gameStateRef.current.score);
    gameStateRef.current.bugs = [];

    confetti({
      particleCount: 60,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#38bdf8', '#a855f7', '#34d399', '#f43f5e']
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      gameStateRef.current.keys[e.key.toLowerCase()] = true;
      gameStateRef.current.keys[e.code] = true;

      if (e.code === 'Space' && isPlaying) {
        e.preventDefault();
        fireBullet();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      gameStateRef.current.keys[e.key.toLowerCase()] = false;
      gameStateRef.current.keys[e.code] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isPlaying]);

  const fireBullet = () => {
    const state = gameStateRef.current;
    if (!state.active) return;

    const { player, triple } = state;
    if (triple) {
      state.bullets.push(
        { x: player.x + player.width / 2 - 12, y: player.y, speed: 9, color: '#38bdf8' },
        { x: player.x + player.width / 2, y: player.y - 4, speed: 9, color: '#22d3ee' },
        { x: player.x + player.width / 2 + 12, y: player.y, speed: 9, color: '#a855f7' }
      );
    } else {
      state.bullets.push({
        x: player.x + player.width / 2,
        y: player.y,
        speed: 9,
        color: '#38bdf8',
      });
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const gameLoop = (timestamp: number) => {
      const state = gameStateRef.current;

      // Clear Canvas
      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw Grid Lines background
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      if (state.active) {
        // Player Input
        if (state.keys['arrowleft'] || state.keys['a']) {
          state.player.x = Math.max(10, state.player.x - state.player.speed);
        }
        if (state.keys['arrowright'] || state.keys['d']) {
          state.player.x = Math.min(canvas.width - state.player.width - 10, state.player.x + state.player.speed);
        }

        // Auto Fire
        if (autoFire && timestamp - state.lastShotTime > 180) {
          fireBullet();
          state.lastShotTime = timestamp;
        }

        // Spawn Bugs
        state.spawnTimer++;
        if (state.spawnTimer > Math.max(25, 60 - state.wave * 4)) {
          state.spawnTimer = 0;
          const template = BUG_TYPES[Math.floor(Math.random() * BUG_TYPES.length)];
          const width = 80;
          const x = Math.random() * (canvas.width - width - 20) + 10;
          state.bugs.push({
            x,
            y: -30,
            width,
            height: 24,
            speed: template.speed + state.wave * 0.15,
            type: template.name,
            color: template.color,
            hp: template.hp,
            maxHp: template.hp,
            points: template.points,
          });
        }

        // Update Bullets
        for (let i = state.bullets.length - 1; i >= 0; i--) {
          const b = state.bullets[i];
          b.y -= b.speed;
          if (b.y < -10) {
            state.bullets.splice(i, 1);
            continue;
          }

          // Bullet rendering
          ctx.fillStyle = b.color;
          ctx.shadowColor = b.color;
          ctx.shadowBlur = 8;
          ctx.fillRect(b.x - 2, b.y, 4, 12);
          ctx.shadowBlur = 0;

          // Bullet vs Bug Collision
          for (let j = state.bugs.length - 1; j >= 0; j--) {
            const bug = state.bugs[j];
            if (
              b.x > bug.x &&
              b.x < bug.x + bug.width &&
              b.y > bug.y &&
              b.y < bug.y + bug.height
            ) {
              state.bullets.splice(i, 1);
              bug.hp -= 1;

              // Hit particles
              for (let p = 0; p < 4; p++) {
                state.particles.push({
                  x: b.x,
                  y: b.y,
                  vx: (Math.random() - 0.5) * 4,
                  vy: (Math.random() - 0.5) * 4,
                  color: bug.color,
                  size: Math.random() * 2 + 1,
                  alpha: 1,
                });
              }

              if (bug.hp <= 0) {
                state.score += bug.points;
                setScore(state.score);
                if (state.score > highScore) setHighScore(state.score);

                // Wave increase every 1000 pts
                const calculatedWave = Math.floor(state.score / 800) + 1;
                if (calculatedWave > state.wave) {
                  state.wave = calculatedWave;
                  setWave(calculatedWave);
                  state.triple = true;
                }

                // Explosion particles
                for (let p = 0; p < 12; p++) {
                  state.particles.push({
                    x: bug.x + bug.width / 2,
                    y: bug.y + bug.height / 2,
                    vx: (Math.random() - 0.5) * 6,
                    vy: (Math.random() - 0.5) * 6,
                    color: bug.color,
                    size: Math.random() * 3 + 2,
                    alpha: 1,
                  });
                }

                state.bugs.splice(j, 1);
              }
              break;
            }
          }
        }

        // Update & Render Bugs
        for (let i = state.bugs.length - 1; i >= 0; i--) {
          const bug = state.bugs[i];
          bug.y += bug.speed;

          // Draw Bug Pill
          ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
          ctx.strokeStyle = bug.color;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(bug.x, bug.y, bug.width, bug.height, 6);
          ctx.fill();
          ctx.stroke();

          // Bug Label
          ctx.fillStyle = bug.color;
          ctx.font = 'bold 10px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(bug.type, bug.x + bug.width / 2, bug.y + 16);

          // HP indicator dot
          if (bug.maxHp > 1) {
            ctx.fillStyle = bug.hp > 1 ? '#34d399' : '#f43f5e';
            ctx.beginPath();
            ctx.arc(bug.x + 8, bug.y + 12, 3, 0, Math.PI * 2);
            ctx.fill();
          }

          // Check if bug reached bottom (Game Over)
          if (bug.y + bug.height >= state.player.y) {
            if (
              bug.x + bug.width > state.player.x &&
              bug.x < state.player.x + state.player.width
            ) {
              state.active = false;
              setIsPlaying(false);
              setGameOver(true);
            } else if (bug.y > canvas.height) {
              state.active = false;
              setIsPlaying(false);
              setGameOver(true);
            }
          }
        }

        // Draw Player Terminal Ship
        const p = state.player;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(p.x + p.width / 2, p.y);
        ctx.lineTo(p.x + p.width, p.y + p.height);
        ctx.lineTo(p.x, p.y + p.height);
        ctx.closePath();
        ctx.fill();

        // Ship Core Engine Glow
        ctx.fillStyle = '#38bdf8';
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(p.x + p.width / 2, p.y + p.height - 4, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Update & Render Particles
      for (let i = state.particles.length - 1; i >= 0; i--) {
        const pt = state.particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.alpha -= 0.03;

        if (pt.alpha <= 0) {
          state.particles.splice(i, 1);
          continue;
        }

        ctx.fillStyle = pt.color;
        ctx.globalAlpha = pt.alpha;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      animId = requestAnimationFrame(gameLoop);
    };

    animId = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(animId);
  }, [autoFire, highScore]);

  // Touch / Mouse drag controller for player
  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!gameStateRef.current.active || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = e.clientX - rect.left;
    const scaleX = canvasRef.current.width / rect.width;
    const targetX = clientX * scaleX - gameStateRef.current.player.width / 2;
    gameStateRef.current.player.x = Math.max(10, Math.min(canvasRef.current.width - gameStateRef.current.player.width - 10, targetX));
  };

  return (
    <section id="dev-arcade" className="py-20 sm:py-36 px-4 sm:px-10 md:px-16 relative z-10 border-t border-white/10 bg-transparent text-white font-sans">
      <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-accent uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>PLAYABLE DEV ARCADE // RETRO CYBER 2D</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black font-display uppercase tracking-tight text-white">
              Cyber <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-cyan-300 to-purple-400">Bug Invaders</span>
            </h2>
          </div>

          {/* Top Score Strip */}
          <div className="flex items-center gap-4 font-mono text-xs">
            <div className="p-3 rounded-2xl bg-zinc-950/80 border border-white/10 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              <div>
                <span className="text-[10px] text-zinc-500 uppercase block">High Score</span>
                <span className="text-sm font-bold text-amber-300">{highScore} PTS</span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-zinc-950/80 border border-white/10 flex items-center gap-2">
              <Zap className="w-4 h-4 text-sky-400" />
              <div>
                <span className="text-[10px] text-zinc-500 uppercase block">Wave Level</span>
                <span className="text-sm font-bold text-sky-400">WAVE {wave}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Canvas Arcade Machine Container */}
        <div className="relative rounded-3xl bg-zinc-950 border border-white/15 overflow-hidden shadow-2xl">
          {/* Top Arcade HUD Strip */}
          <div className="px-6 py-3 bg-zinc-900/80 border-b border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
            <div className="flex items-center gap-4">
              <span className="text-white font-bold">
                SCORE: <span className="text-accent">{score}</span>
              </span>
              <span className="text-zinc-500">|</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <Shield className="w-3 h-3" /> Core Engine Active
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setAutoFire((prev) => !prev)}
                className={`px-3 py-1 rounded-lg text-[11px] border transition-colors ${
                  autoFire
                    ? 'bg-accent/20 border-accent text-accent font-bold'
                    : 'bg-white/5 border-white/10 text-zinc-400'
                }`}
                data-cursor="pointer"
              >
                Auto-Laser: {autoFire ? 'ON' : 'OFF'}
              </button>

              <button
                onClick={triggerBomb}
                disabled={!isPlaying}
                className="px-3 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 text-rose-300 text-[11px] font-bold flex items-center gap-1 transition-colors disabled:opacity-30"
                data-cursor="pointer"
              >
                <Bomb className="w-3 h-3 text-rose-400" />
                <span>Garbage Collector (Bomb)</span>
              </button>
            </div>
          </div>

          {/* Interactive 2D Canvas */}
          <div className="relative flex items-center justify-center p-2 sm:p-4 bg-[#09090b]">
            <canvas
              ref={canvasRef}
              width={640}
              height={420}
              onPointerMove={handlePointerMove}
              className="w-full max-w-[640px] h-[360px] sm:h-[420px] rounded-2xl border border-white/10 touch-none cursor-crosshair shadow-inner"
            />

            {/* Start / Game Over Overlay Modal */}
            {!isPlaying && (
              <div className="absolute inset-0 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center space-y-6">
                {gameOver ? (
                  <>
                    <div className="w-16 h-16 rounded-3xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 shadow-xl">
                      <Bomb className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl sm:text-4xl font-black font-display uppercase text-white">
                        Server Stack Overflow!
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 font-mono">
                        Bugs penetrated the production firewall. Final Score:{' '}
                        <span className="text-accent font-bold">{score} PTS</span>
                      </p>
                    </div>
                    <button
                      onClick={startGame}
                      className="px-8 py-3.5 rounded-full bg-accent text-black font-bold font-mono text-xs uppercase tracking-wider hover:bg-white transition-all shadow-xl inline-flex items-center gap-2"
                      data-cursor="pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Re-Deploy &amp; Play Again</span>
                    </button>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 rounded-3xl bg-accent/10 border border-accent/30 flex items-center justify-center text-accent shadow-xl shadow-sky-500/10">
                      <Gamepad2 className="w-8 h-8" />
                    </div>
                    <div className="space-y-2 max-w-md">
                      <h3 className="text-2xl sm:text-4xl font-black font-display uppercase text-white">
                        Eliminate The Bugs!
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
                        Pilot Mayank's Cyber Terminal Ship. Shoot down falling <span className="text-sky-400 font-mono">404s</span>, <span className="text-purple-400 font-mono">NullPointers</span>, and <span className="text-rose-400 font-mono">StackOverflows</span> before they reach the server!
                      </p>
                    </div>
                    <button
                      onClick={startGame}
                      className="px-8 py-4 rounded-full bg-gradient-to-r from-accent to-purple-500 text-black font-black font-display text-sm uppercase tracking-wider hover:scale-105 transition-all shadow-2xl inline-flex items-center gap-2"
                      data-cursor="pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Launch Cyber Arcade</span>
                    </button>

                    <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-mono text-zinc-500 pt-2">
                      <span>Controls: Drag / A &amp; D / Left-Right Arrows</span>
                      <span>•</span>
                      <span>Shoot: Space / Auto-Fire</span>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
