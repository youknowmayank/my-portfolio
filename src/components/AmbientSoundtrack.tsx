import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music, Sparkles, Sliders, Disc3, ExternalLink } from 'lucide-react';

type SoundscapeMode = 'interstellar-yt' | 'first-step' | 'deep-space' | 'cyber-matrix';

interface TrackInfo {
  id: SoundscapeMode;
  name: string;
  composer: string;
  description: string;
  accent: string;
  youtubeId?: string;
}

const TRACKS: TrackInfo[] = [
  {
    id: 'interstellar-yt',
    name: 'Hans Zimmer — Cornfield Chase (Original)',
    composer: 'Hans Zimmer (Interstellar OST)',
    description: 'Official master recording from Interstellar soundtrack',
    accent: '#38bdf8',
    youtubeId: 'nNlgn7yZD-I',
  },
  {
    id: 'first-step',
    name: 'Interstellar — First Step (Piano Swell)',
    composer: 'Hans Zimmer',
    description: 'Gentle melancholic space piano & swelling orchestral pads',
    accent: '#a855f7',
  },
  {
    id: 'deep-space',
    name: 'Gargantua Deep Space Drone',
    composer: 'Ambient Soundscape',
    description: 'Low-frequency sub-bass spatial gravity hum',
    accent: '#34d399',
  },
  {
    id: 'cyber-matrix',
    name: 'Cyberpunk Neural Flow',
    composer: '432Hz Binaural',
    description: 'Binaural synthesizer chords for deep coding focus',
    accent: '#fbbf24',
  },
];

// Note Frequencies in Hz for procedural fallbacks
const NOTES = {
  A1: 55.0,
  F1: 43.65,
  C2: 65.41,
  G1: 49.0,
  E2: 82.41,
  F2: 87.31,
  G2: 98.0,
  A2: 110.0,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

declare global {
  interface Window {
    onYouTubeIframeAPIReady?: () => void;
    YT?: {
      Player: new (
        elementId: string | HTMLElement,
        options: {
          videoId?: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number }) => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState?: {
        PLAYING: number;
        PAUSED: number;
        ENDED: number;
      };
    };
  }
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  setVolume: (volume: number) => void;
  loadVideoById: (videoId: string) => void;
}

export const AmbientSoundtrack: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState<SoundscapeMode>('interstellar-yt');
  const [isOpen, setIsOpen] = useState(false);
  const [volume, setVolume] = useState<number>(0.08);

  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const sequenceTimerRef = useRef<number | null>(null);
  const activeNodesRef = useRef<(OscillatorNode | GainNode)[]>([]);

  // Load YouTube IFrame API once
  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        initYTPlayer();
      };
    } else {
      initYTPlayer();
    }

    function initYTPlayer() {
      if (!window.YT) return;
      try {
        ytPlayerRef.current = new window.YT.Player('yt-ambient-player', {
          videoId: 'nNlgn7yZD-I',
          playerVars: {
            autoplay: 0,
            controls: 0,
            loop: 1,
            playlist: 'nNlgn7yZD-I',
            playsinline: 1,
            modestbranding: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              event.target.setVolume(volume * 500);
            },
            onStateChange: (event) => {
              if (event.data === 1) {
                setIsPlaying(true);
              } else if (event.data === 2 || event.data === 0) {
                // paused or ended
              }
            },
          },
        });
      } catch (e) {
        console.warn('YouTube Player initialization fallback:', e);
      }
    }

    return () => {
      stopAudio();
    };
  }, []);

  const clearActiveNodes = () => {
    activeNodesRef.current.forEach((node) => {
      try {
        if ('stop' in node) {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // ignore
      }
    });
    activeNodesRef.current = [];
  };

  const stopAudio = () => {
    if (ytPlayerRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // ignore
      }
    }

    if (sequenceTimerRef.current !== null) {
      window.clearInterval(sequenceTimerRef.current);
      sequenceTimerRef.current = null;
    }
    clearActiveNodes();
    setIsPlaying(false);
  };

  // Procedural synthesizer helper for other modes
  const playTone = (
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainMultiplier = 0.5,
    detune = 0
  ) => {
    if (!audioCtxRef.current || !masterGainRef.current) return;
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    try {
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      if (detune !== 0) {
        osc.detune.setValueAtTime(detune, ctx.currentTime);
      }

      const now = ctx.currentTime;
      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(volume * gainMultiplier, now + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(noteGain);
      noteGain.connect(masterGainRef.current);

      osc.start(now);
      osc.stop(now + duration + 0.05);

      activeNodesRef.current.push(osc, noteGain);

      window.setTimeout(() => {
        try {
          osc.disconnect();
          noteGain.disconnect();
        } catch {
          // ignore
        }
      }, (duration + 0.1) * 1000);
    } catch {
      // ignore
    }
  };

  const playDrone = (freq1: number, freq2: number, type: OscillatorType = 'sine') => {
    if (!audioCtxRef.current || !masterGainRef.current) return;
    const ctx = audioCtxRef.current;

    try {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const droneGain = ctx.createGain();

      osc1.type = type;
      osc2.type = 'triangle';

      osc1.frequency.setValueAtTime(freq1, ctx.currentTime);
      osc2.frequency.setValueAtTime(freq2, ctx.currentTime);

      droneGain.gain.setValueAtTime(volume * 0.4, ctx.currentTime);

      osc1.connect(droneGain);
      osc2.connect(droneGain);
      droneGain.connect(masterGainRef.current);

      osc1.start();
      osc2.start();

      activeNodesRef.current.push(osc1, osc2, droneGain);
    } catch {
      // ignore
    }
  };

  const startAudio = (soundMode: SoundscapeMode) => {
    stopAudio();

    if (soundMode === 'interstellar-yt') {
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.setVolume(Math.min(100, Math.round(volume * 600)));
          ytPlayerRef.current.playVideo();
          setIsPlaying(true);
          return;
        } catch (e) {
          console.warn('YT Play error:', e);
        }
      }
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }

      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      const ctx = audioCtxRef.current;
      const master = ctx.createGain();
      master.gain.setValueAtTime(1.0, ctx.currentTime);
      master.connect(ctx.destination);
      masterGainRef.current = master;

      if (soundMode === 'first-step') {
        const pianoMotif = [
          NOTES.A3, NOTES.C4, NOTES.B3, NOTES.E3,
          NOTES.F3, NOTES.A3, NOTES.G3, NOTES.C3,
          NOTES.A4, NOTES.C5, NOTES.B4, NOTES.E4,
          NOTES.F4, NOTES.A4, NOTES.G4, NOTES.C4,
        ];

        let step = 0;
        playDrone(NOTES.A2, NOTES.E3, 'sine');

        sequenceTimerRef.current = window.setInterval(() => {
          const noteFreq = pianoMotif[step % pianoMotif.length];
          playTone(noteFreq, 0.9, 'sine', 0.7);
          playTone(noteFreq * 1.5, 0.7, 'triangle', 0.25, -2);
          playTone(noteFreq * 2, 0.5, 'sine', 0.15, 3);
          step++;
        }, 700);
      } else if (soundMode === 'deep-space') {
        playDrone(NOTES.C2, NOTES.G1, 'sine');

        sequenceTimerRef.current = window.setInterval(() => {
          const spaceEchoes = [NOTES.C4, NOTES.G4, NOTES.D5, NOTES.A4, NOTES.E4];
          const randomNote = spaceEchoes[Math.floor(Math.random() * spaceEchoes.length)];
          playTone(randomNote, 2.5, 'sine', 0.3, 5);
        }, 2200);
      } else if (soundMode === 'cyber-matrix') {
        playDrone(NOTES.A2, NOTES.D3, 'triangle');

        const matrixScale = [NOTES.A3, NOTES.C4, NOTES.D4, NOTES.E4, NOTES.G4, NOTES.A4];
        let step = 0;

        sequenceTimerRef.current = window.setInterval(() => {
          const note = matrixScale[step % matrixScale.length];
          playTone(note, 0.4, 'sawtooth' as OscillatorType, 0.2, -5);
          step++;
        }, 320);
      }

      setIsPlaying(true);
    } catch (err) {
      console.warn('Web Audio synthesis error:', err);
    }
  };

  const togglePlayback = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio(mode);
    }
  };

  const changeMode = (newMode: SoundscapeMode) => {
    setMode(newMode);
    if (isPlaying) {
      startAudio(newMode);
    }
  };

  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    if (ytPlayerRef.current) {
      try {
        ytPlayerRef.current.setVolume(Math.min(100, Math.round(newVol * 600)));
      } catch {
        // ignore
      }
    }
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setValueAtTime(newVol / 0.08, audioCtxRef.current.currentTime);
    }
  };

  const currentTrack = TRACKS.find((t) => t.id === mode) || TRACKS[0];

  return (
    <div className="relative font-mono text-xs">
      {/* Hidden YouTube Audio IFrame Node */}
      <div className="hidden pointer-events-none fixed -top-96 -left-96 w-1 h-1 overflow-hidden opacity-0">
        <div id="yt-ambient-player" />
      </div>

      {/* Mini Toggle Button in Bar */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${
          isPlaying
            ? 'bg-sky-500/20 border-sky-400 text-white shadow-lg shadow-sky-500/20'
            : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
        }`}
        data-cursor="pointer"
        title="Hans Zimmer & Ambient Soundscape Player"
      >
        {isPlaying ? (
          <>
            <div className="flex items-end gap-0.5 h-3">
              <span className="w-0.5 h-full bg-accent animate-pulse" />
              <span className="w-0.5 h-2/3 bg-purple-400 animate-bounce" />
              <span className="w-0.5 h-4/5 bg-accent animate-pulse" />
            </div>
            <span className="text-[11px] font-bold text-accent">
              {mode === 'interstellar-yt' ? 'CORNFIELD CHASE 🎵' : 'SOUNDSCAPE ON'}
            </span>
          </>
        ) : (
          <>
            <Disc3 className="w-3.5 h-3.5 text-accent animate-spin-slow" />
            <span className="text-[11px]">SOUNDTRACK</span>
          </>
        )}
      </button>

      {/* Floating Audio Soundscape Studio Card */}
      {isOpen && (
        <>
          {/* Transparent Backdrop to close when clicking outside */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute top-12 right-0 w-80 p-4 rounded-3xl bg-[#0c0c0e]/95 border border-white/15 backdrop-blur-2xl shadow-2xl space-y-4 z-50 text-white animate-in fade-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                <span className="text-[11px] uppercase tracking-wider font-bold text-white">
                  Cinematic Soundscape
                </span>
              </div>

            <button
              onClick={togglePlayback}
              className={`p-1.5 rounded-xl transition-all flex items-center gap-1.5 text-[11px] font-bold ${
                isPlaying
                  ? 'bg-sky-500 text-black shadow-lg shadow-sky-500/20'
                  : 'bg-white/10 hover:bg-white/20 text-zinc-300'
              }`}
              data-cursor="pointer"
            >
              {isPlaying ? (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>PAUSE</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span>PLAY</span>
                </>
              )}
            </button>
          </div>

          {/* Active Track Banner */}
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
            <div className="flex items-center justify-between text-[10px] text-zinc-400">
              <span className="text-accent font-bold uppercase">{currentTrack.composer}</span>
              <span className="flex items-center gap-1">
                {isPlaying && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />}
                {isPlaying ? 'PLAYING ORIGINAL' : 'PAUSED'}
              </span>
            </div>
            <p className="text-xs font-bold text-white leading-tight font-display">
              {currentTrack.name}
            </p>
            <p className="text-[10px] text-zinc-400 font-sans">
              {currentTrack.description}
            </p>

            {currentTrack.youtubeId && (
              <a
                href={`https://youtu.be/${currentTrack.youtubeId}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[10px] text-accent hover:underline pt-1"
              >
                <span>Official Track on YouTube</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            )}
          </div>

          {/* Track Selection List */}
          <div className="space-y-1.5">
            <span className="text-[10px] uppercase text-zinc-500 font-bold block px-1">
              Select Soundtrack Theme:
            </span>

            {TRACKS.map((track) => (
              <button
                key={track.id}
                onClick={() => {
                  changeMode(track.id);
                  if (!isPlaying) startAudio(track.id);
                }}
                className={`w-full p-2.5 rounded-2xl text-left transition-all flex items-center justify-between ${
                  mode === track.id && isPlaying
                    ? 'bg-accent/20 border border-accent/40 text-white font-bold shadow-md'
                    : 'bg-white/5 hover:bg-white/10 text-zinc-300 border border-transparent'
                }`}
                data-cursor="pointer"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <Music className="w-3 h-3 text-accent shrink-0" />
                    <span className="text-xs font-medium text-white">{track.name}</span>
                  </div>
                  <span className="text-[10px] text-zinc-400 block pl-5">{track.composer}</span>
                </div>

                {mode === track.id && isPlaying && (
                  <span className="w-2 h-2 rounded-full bg-accent animate-ping shrink-0" />
                )}
              </button>
            ))}
          </div>

          {/* Volume Control */}
          <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3 text-xs text-zinc-400">
            <Sliders className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
            <span className="text-[10px] uppercase">Volume</span>
            <input
              type="range"
              min={0.01}
              max={0.2}
              step={0.01}
              value={volume}
              onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
              className="w-full accent-accent bg-zinc-800 rounded-lg cursor-pointer h-1.5"
            />
            <span className="text-[10px] font-mono w-8 text-right text-white">
              {Math.round((volume / 0.2) * 100)}%
            </span>
          </div>
        </div>
      </>
    )}
  </div>
  );
};
