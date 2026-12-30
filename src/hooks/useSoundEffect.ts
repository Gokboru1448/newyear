import { useCallback, useEffect, useRef } from 'react';

/**
 * Rich synthesized festive audio using Web Audio API (zero external asset failures).
 * Automatically runs on user interaction with no intrusive toggle clutter in the UI.
 */
export function useSoundEffect() {
  const ctxRef = useRef<AudioContext | null>(null);
  const noiseBufferRef = useRef<AudioBuffer | null>(null);

  const ensureContext = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === 'suspended') {
      void ctxRef.current.resume().catch(() => undefined);
    }
    if (!noiseBufferRef.current) {
      const sr = ctxRef.current.sampleRate;
      const buf = ctxRef.current.createBuffer(1, Math.floor(sr * 0.9), sr);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
      noiseBufferRef.current = buf;
    }
    return ctxRef.current;
  }, []);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        void ctxRef.current.close().catch(() => undefined);
        ctxRef.current = null;
      }
    };
  }, []);

  /**
   * Realistic firework sound: soft whistle launch -> deep chest boom -> crackling golden sparkles.
   */
  const playFireworkBurst = useCallback(
    (delaySec = 0) => {
      const ctx = ensureContext();
      if (!ctx || !noiseBufferRef.current) return;

      const t0 = ctx.currentTime + delaySec;

      // 1. Deep warm boom
      const boomOsc = ctx.createOscillator();
      const boomGain = ctx.createGain();
      boomOsc.type = 'sine';
      boomOsc.frequency.setValueAtTime(145, t0);
      boomOsc.frequency.exponentialRampToValueAtTime(36, t0 + 0.34);

      boomGain.gain.setValueAtTime(0.0001, t0);
      boomGain.gain.exponentialRampToValueAtTime(0.22, t0 + 0.018);
      boomGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.42);

      boomOsc.connect(boomGain);
      boomGain.connect(ctx.destination);
      boomOsc.start(t0);
      boomOsc.stop(t0 + 0.44);

      // 2. Crisp airburst crackle (bandpass filtered noise)
      const noiseSrc = ctx.createBufferSource();
      noiseSrc.buffer = noiseBufferRef.current;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(1900, t0);
      bandpass.frequency.exponentialRampToValueAtTime(750, t0 + 0.55);
      bandpass.Q.value = 0.85;

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.0001, t0);
      noiseGain.gain.exponentialRampToValueAtTime(0.18, t0 + 0.02);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.58);

      noiseSrc.connect(bandpass);
      bandpass.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noiseSrc.start(t0);
      noiseSrc.stop(t0 + 0.62);

      // 3. Secondary glitter crackle pops
      const popOffsets = [0.11, 0.19, 0.27, 0.36];
      popOffsets.forEach((offset, idx) => {
        const popOsc = ctx.createOscillator();
        const popGain = ctx.createGain();
        popOsc.type = 'triangle';
        popOsc.frequency.setValueAtTime(1600 + idx * 380, t0 + offset);
        popOsc.frequency.exponentialRampToValueAtTime(600, t0 + offset + 0.06);

        popGain.gain.setValueAtTime(0.0001, t0 + offset);
        popGain.gain.exponentialRampToValueAtTime(0.055, t0 + offset + 0.008);
        popGain.gain.exponentialRampToValueAtTime(0.0001, t0 + offset + 0.075);

        popOsc.connect(popGain);
        popGain.connect(ctx.destination);
        popOsc.start(t0 + offset);
        popOsc.stop(t0 + offset + 0.09);
      });
    },
    [ensureContext],
  );

  /**
   * Grand celebration sequence: ascending festive chime + multi-firework volley.
   */
  const playGrandFireworks = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.065, now + idx * 0.06 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.6);
    });

    playFireworkBurst(0.05);
    playFireworkBurst(0.24);
    playFireworkBurst(0.46);
  }, [ensureContext, playFireworkBurst]);

  /**
   * Lush golden chime when generating / sharing a personalized New Year link.
   */
  const playShareSuccessChime = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const chord = [587.33, 739.99, 880.0, 1174.66, 1479.98];
    chord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      const start = now + idx * 0.055;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.075, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.72);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.76);
    });
  }, [ensureContext]);

  /**
   * Gentle sparkle chord for quote changes.
   */
  const playSparkleChime = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [659.25, 880.0, 1174.66];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const start = now + idx * 0.05;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.05, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.5);
    });
  }, [ensureContext]);

  return {
    playFireworkBurst,
    playGrandFireworks,
    playShareSuccessChime,
    playSparkleChime,
  };
}
