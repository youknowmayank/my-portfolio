import { useCallback, useState } from 'react';

export function useAudioFx() {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);

  const playTone = useCallback((frequency: number, type: OscillatorType, duration: number, volume: number = 0.05) => {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;
      
      const ctx = new AudioContextClass();
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);

      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Audio context might fail on un-interacted pages
    }
  }, [soundEnabled]);

  const playClick = useCallback(() => {
    playTone(800, 'sine', 0.04, 0.03);
  }, [playTone]);

  const playHover = useCallback(() => {
    playTone(440, 'triangle', 0.03, 0.015);
  }, [playTone]);

  const playSuccess = useCallback(() => {
    playTone(587.33, 'sine', 0.08, 0.04);
    setTimeout(() => playTone(880, 'sine', 0.12, 0.04), 60);
  }, [playTone]);

  const playWhoosh = useCallback(() => {
    playTone(220, 'sine', 0.1, 0.03);
  }, [playTone]);

  const toggleSound = () => {
    setSoundEnabled((prev) => !prev);
  };

  return {
    soundEnabled,
    toggleSound,
    playClick,
    playHover,
    playSuccess,
    playWhoosh
  };
}
