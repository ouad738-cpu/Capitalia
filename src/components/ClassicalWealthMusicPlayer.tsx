import React, { useState, useEffect, useRef } from 'react';
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  Music,
  Disc3,
  SkipForward,
  SkipBack,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { CORE_TRANSLATIONS } from '../i18n/translationsCore.ts';

export interface ClassicalTrack {
  id: string;
  title: string;
  composer: string;
  vibe: string;
  description: string;
  tempo: number;
  subdivision: number;
}

export const CLASSICAL_TRACKS: ClassicalTrack[] = [
  {
    id: 'diagonal-private-suite',
    title: 'Diagonal Private Suite',
    composer: 'Piano & Corda de Cambra',
    vibe: 'Poder, Criteri i Llegat',
    description:
      'Motiu neoclàssic en Re menor amb violoncels profunds i piano de feltre, inspirat en la sobrietat dels grans patrimonis.',
    tempo: 76,
    subdivision: 2,
  },
  {
    id: 'zurich-sovereign-lounge',
    title: 'Zurich Sovereign Lounge',
    composer: 'Rhodes & Contrabaix',
    vibe: 'Banca Privada & Discreció',
    description:
      'Acords càlids de piano elèctric (maj9), contrabaix acústic i percussió suau amb escombretes de sala privada.',
    tempo: 82,
    subdivision: 2,
  },
  {
    id: 'interes-compost-minimal',
    title: 'Interès Compost',
    composer: 'Minimalisme Financer',
    vibe: 'Mercats Globals & Precisió',
    description:
      'Arpegis geomètrics constants i harmonia ascendent que evoquen disciplina, liquiditat i creixement sostingut.',
    tempo: 92,
    subdivision: 4,
  },
  {
    id: 'family-office-nocturne',
    title: 'Nocturn de Family Office',
    composer: 'Ambient Executiu',
    vibe: 'Solidesa & Tranquil·litat',
    description:
      'Coixins harmònics de baixa freqüència i notes espaiades de piano per a lectura d’informes i anàlisi serena.',
    tempo: 68,
    subdivision: 2,
  },
];

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function createRoomImpulse(ctx: AudioContext, durationSec = 2.4, decay = 2.8): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const impulse = ctx.createBuffer(2, length, sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < length; i++) {
      const n = i / length;
      const env = Math.pow(1 - n, decay);
      const fadeIn = Math.min(1, i / (sampleRate * 0.025));
      data[i] = (Math.random() * 2 - 1) * env * fadeIn;
    }
  }
  return impulse;
}

export const ClassicalWealthMusicPlayer: React.FC = () => {
  const { language } = useLanguage();
  const t = CORE_TRANSLATIONS[language].music;

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [playbackBeat, setPlaybackBeat] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const dryBusRef = useRef<GainNode | null>(null);
  const wetBusRef = useRef<GainNode | null>(null);
  const noiseBufferRef = useRef<AudioBuffer | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef<number>(0);

  const currentTrack = CLASSICAL_TRACKS[currentTrackIndex];
  const currentTrackLocalized = t.tracks[currentTrackIndex] ?? currentTrack;

  const getAudioContext = () => {
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-20, ctx.currentTime);
      compressor.knee.setValueAtTime(16, ctx.currentTime);
      compressor.ratio.setValueAtTime(3.5, ctx.currentTime);
      compressor.attack.setValueAtTime(0.01, ctx.currentTime);
      compressor.release.setValueAtTime(0.22, ctx.currentTime);

      const masterTone = ctx.createBiquadFilter();
      masterTone.type = 'lowpass';
      masterTone.frequency.setValueAtTime(7500, ctx.currentTime);
      masterTone.Q.setValueAtTime(0.5, ctx.currentTime);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(isMuted ? 0 : volume, ctx.currentTime);

      const dryBus = ctx.createGain();
      dryBus.gain.setValueAtTime(0.78, ctx.currentTime);

      const wetBus = ctx.createGain();
      wetBus.gain.setValueAtTime(0.36, ctx.currentTime);

      const convolver = ctx.createConvolver();
      convolver.buffer = createRoomImpulse(ctx, 2.3, 2.7);

      const reverbDamp = ctx.createBiquadFilter();
      reverbDamp.type = 'lowpass';
      reverbDamp.frequency.setValueAtTime(2400, ctx.currentTime);

      dryBus.connect(compressor);
      wetBus.connect(convolver);
      convolver.connect(reverbDamp);
      reverbDamp.connect(compressor);

      compressor.connect(masterTone);
      masterTone.connect(masterGain);
      masterGain.connect(ctx.destination);

      const nBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.25), ctx.sampleRate);
      const nData = nBuf.getChannelData(0);
      for (let i = 0; i < nData.length; i++) {
        nData[i] = Math.random() * 2 - 1;
      }

      audioCtxRef.current = ctx;
      masterGainRef.current = masterGain;
      dryBusRef.current = dryBus;
      wetBusRef.current = wetBus;
      noiseBufferRef.current = nBuf;
    }

    if (audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  const playFeltPiano = (
    ctx: AudioContext,
    midi: number,
    startTime: number,
    duration: number,
    velocity = 0.22
  ) => {
    const dry = dryBusRef.current;
    const wet = wetBusRef.current;
    if (!dry || !wet) return;

    const freq = midiToFreq(midi);

    const oscFund = ctx.createOscillator();
    oscFund.type = 'sine';
    oscFund.frequency.setValueAtTime(freq, startTime);

    const oscWarm = ctx.createOscillator();
    oscWarm.type = 'triangle';
    oscWarm.frequency.setValueAtTime(freq, startTime);
    oscWarm.detune.setValueAtTime(3, startTime);

    const warmMix = ctx.createGain();
    warmMix.gain.setValueAtTime(0.32, startTime);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(freq * 4.2, 2200), startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.25, 220), startTime + duration);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(velocity, startTime + 0.018);
    env.gain.exponentialRampToValueAtTime(velocity * 0.45, startTime + duration * 0.35);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const reverbSend = ctx.createGain();
    reverbSend.gain.setValueAtTime(0.65, startTime);

    oscFund.connect(filter);
    oscWarm.connect(warmMix);
    warmMix.connect(filter);
    filter.connect(env);
    env.connect(dry);
    env.connect(reverbSend);
    reverbSend.connect(wet);

    oscFund.start(startTime);
    oscWarm.start(startTime);
    oscFund.stop(startTime + duration + 0.06);
    oscWarm.stop(startTime + duration + 0.06);
  };

  const playRhodes = (
    ctx: AudioContext,
    midi: number,
    startTime: number,
    duration: number,
    velocity = 0.16
  ) => {
    const dry = dryBusRef.current;
    const wet = wetBusRef.current;
    if (!dry || !wet) return;

    const freq = midiToFreq(midi);

    const oscBody = ctx.createOscillator();
    oscBody.type = 'sine';
    oscBody.frequency.setValueAtTime(freq, startTime);

    const oscTine = ctx.createOscillator();
    oscTine.type = 'sine';
    oscTine.frequency.setValueAtTime(freq * 2, startTime);

    const tineEnv = ctx.createGain();
    tineEnv.gain.setValueAtTime(0.0001, startTime);
    tineEnv.gain.linearRampToValueAtTime(velocity * 0.25, startTime + 0.01);
    tineEnv.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.28);

    const bodyEnv = ctx.createGain();
    bodyEnv.gain.setValueAtTime(0.0001, startTime);
    bodyEnv.gain.linearRampToValueAtTime(velocity, startTime + 0.02);
    bodyEnv.gain.exponentialRampToValueAtTime(velocity * 0.5, startTime + duration * 0.45);
    bodyEnv.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const reverbSend = ctx.createGain();
    reverbSend.gain.setValueAtTime(0.75, startTime);

    oscBody.connect(bodyEnv);
    oscTine.connect(tineEnv);
    tineEnv.connect(dry);
    bodyEnv.connect(dry);
    bodyEnv.connect(reverbSend);
    reverbSend.connect(wet);

    oscBody.start(startTime);
    oscTine.start(startTime);
    oscBody.stop(startTime + duration + 0.06);
    oscTine.stop(startTime + 0.35);
  };

  const playChamberStrings = (
    ctx: AudioContext,
    notes: number[],
    startTime: number,
    duration: number,
    velocity = 0.15
  ) => {
    const dry = dryBusRef.current;
    const wet = wetBusRef.current;
    if (!dry || !wet) return;

    const perVoice = velocity / Math.max(1, notes.length);

    notes.forEach((midi) => {
      const freq = midiToFreq(midi);
      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator();

      oscA.type = 'sawtooth';
      oscA.frequency.setValueAtTime(freq, startTime);
      oscA.detune.setValueAtTime(-6, startTime);

      oscB.type = 'triangle';
      oscB.frequency.setValueAtTime(freq, startTime);
      oscB.detune.setValueAtTime(6, startTime);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, startTime);
      filter.frequency.linearRampToValueAtTime(780, startTime + duration * 0.45);
      filter.frequency.linearRampToValueAtTime(460, startTime + duration);

      const env = ctx.createGain();
      const attack = Math.min(0.55, duration * 0.32);
      const release = Math.min(0.9, duration * 0.35);
      env.gain.setValueAtTime(0.0001, startTime);
      env.gain.linearRampToValueAtTime(perVoice, startTime + attack);
      env.gain.setValueAtTime(perVoice * 0.9, Math.max(startTime + attack, startTime + duration - release));
      env.gain.linearRampToValueAtTime(0.0001, startTime + duration);

      const reverbSend = ctx.createGain();
      reverbSend.gain.setValueAtTime(0.85, startTime);

      oscA.connect(filter);
      oscB.connect(filter);
      filter.connect(env);
      env.connect(dry);
      env.connect(reverbSend);
      reverbSend.connect(wet);

      oscA.start(startTime);
      oscB.start(startTime);
      oscA.stop(startTime + duration + 0.08);
      oscB.stop(startTime + duration + 0.08);
    });
  };

  const playUprightBass = (
    ctx: AudioContext,
    midi: number,
    startTime: number,
    duration: number,
    velocity = 0.28
  ) => {
    const dry = dryBusRef.current;
    if (!dry) return;

    const freq = midiToFreq(midi);
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(freq, startTime);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(320, startTime);
    filter.frequency.exponentialRampToValueAtTime(140, startTime + duration);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(velocity, startTime + 0.022);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    sub.connect(filter);
    filter.connect(env);
    env.connect(dry);

    osc.start(startTime);
    sub.start(startTime);
    osc.stop(startTime + duration + 0.05);
    sub.stop(startTime + duration + 0.05);
  };

  const playBrushTouch = (ctx: AudioContext, startTime: number, accent = false) => {
    const dry = dryBusRef.current;
    const wet = wetBusRef.current;
    const nBuf = noiseBufferRef.current;
    if (!dry || !wet || !nBuf) return;

    const src = ctx.createBufferSource();
    src.buffer = nBuf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(accent ? 4400 : 3200, startTime);
    filter.Q.setValueAtTime(1.4, startTime);

    const env = ctx.createGain();
    const peak = accent ? 0.045 : 0.024;
    const len = accent ? 0.09 : 0.055;
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peak, startTime + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + len);

    src.connect(filter);
    filter.connect(env);
    env.connect(dry);
    env.connect(wet);

    src.start(startTime);
    src.stop(startTime + len + 0.02);
  };

  const playDiagonalSuiteStep = (ctx: AudioContext, step: number) => {
    const t = ctx.currentTime + 0.03;
    const s = step % 32;
    const bar = Math.floor(s / 8);

    if (s % 8 === 0) {
      const chords: number[][] = [
        [38, 50, 57, 60, 64],
        [46, 53, 58, 62, 65],
        [43, 50, 55, 58, 65],
        [45, 52, 57, 62, 64],
      ];
      playChamberStrings(ctx, chords[bar], t, 2.95, 0.24);
      playUprightBass(ctx, chords[bar][0], t, 1.8, 0.24);
    }

    if (s === 28) {
      playChamberStrings(ctx, [45, 52, 57, 61, 64], t, 1.4, 0.2);
    }

    const motif: Record<number, { note: number; dur: number; vel: number }> = {
      0: { note: 74, dur: 1.4, vel: 0.19 },
      3: { note: 72, dur: 0.9, vel: 0.16 },
      4: { note: 69, dur: 1.5, vel: 0.18 },
      6: { note: 72, dur: 0.8, vel: 0.14 },
      8: { note: 74, dur: 1.4, vel: 0.19 },
      11: { note: 77, dur: 1.0, vel: 0.17 },
      12: { note: 74, dur: 1.6, vel: 0.18 },
      16: { note: 70, dur: 1.3, vel: 0.18 },
      19: { note: 69, dur: 0.9, vel: 0.15 },
      20: { note: 67, dur: 1.5, vel: 0.17 },
      22: { note: 69, dur: 0.8, vel: 0.14 },
      24: { note: 69, dur: 1.4, vel: 0.18 },
      27: { note: 64, dur: 0.9, vel: 0.15 },
      28: { note: 61, dur: 1.4, vel: 0.17 },
      30: { note: 64, dur: 0.7, vel: 0.14 },
    };

    const m = motif[s];
    if (m) {
      playFeltPiano(ctx, m.note, t, m.dur, m.vel);
    }

    if (s % 8 === 4) {
      const fifths = [57, 53, 55, 52];
      playFeltPiano(ctx, fifths[bar], t, 1.1, 0.11);
    }
  };

  const playZurichLoungeStep = (ctx: AudioContext, step: number) => {
    const t = ctx.currentTime + 0.03;
    const s = step % 32;
    const bar = Math.floor(s / 8);

    const bassRoots = [41, 38, 46, 48];
    const bassFifths = [48, 45, 53, 43];

    if (s % 8 === 0) {
      playUprightBass(ctx, bassRoots[bar], t, 1.2, 0.27);
    } else if (s % 8 === 3) {
      playUprightBass(ctx, bassFifths[bar], t, 0.75, 0.2);
    } else if (s % 8 === 6) {
      playUprightBass(ctx, bassRoots[bar] + 12, t, 0.55, 0.17);
    }

    const chords: number[][] = [
      [57, 60, 64, 67],
      [53, 57, 60, 64],
      [57, 58, 62, 65],
      [58, 62, 64, 69],
    ];

    if (s % 8 === 0 || s % 8 === 5) {
      const vel = s % 8 === 0 ? 0.13 : 0.095;
      const dur = s % 8 === 0 ? 1.9 : 1.05;
      chords[bar].forEach((midi, idx) => {
        playRhodes(ctx, midi, t + idx * 0.025, dur, vel);
      });
    }

    const lead: Record<number, { note: number; dur: number }> = {
      2: { note: 72, dur: 0.8 },
      4: { note: 76, dur: 0.9 },
      10: { note: 74, dur: 0.85 },
      12: { note: 72, dur: 1.0 },
      18: { note: 70, dur: 0.8 },
      20: { note: 74, dur: 1.1 },
      26: { note: 72, dur: 0.8 },
      28: { note: 69, dur: 1.1 },
    };
    if (lead[s]) {
      playRhodes(ctx, lead[s].note, t, lead[s].dur, 0.14);
    }

    if (s % 4 === 2) {
      playBrushTouch(ctx, t, true);
    } else if (s % 2 === 1) {
      playBrushTouch(ctx, t, false);
    }
  };

  const playMinimalistCompoundStep = (ctx: AudioContext, step: number) => {
    const t = ctx.currentTime + 0.03;
    const s = step % 64;
    const bar = Math.floor(s / 16);

    const patterns: number[][] = [
      [57, 64, 69, 72, 69, 64, 71, 64],
      [53, 60, 64, 69, 64, 60, 67, 60],
      [60, 64, 67, 71, 67, 64, 74, 64],
      [55, 62, 67, 71, 67, 62, 69, 62],
    ];

    if (s % 2 === 0) {
      const idx = Math.floor((s % 16) / 2);
      const note = patterns[bar][idx];
      const accent = idx === 0 || idx === 4 ? 0.19 : 0.135;
      playFeltPiano(ctx, note, t, 0.72, accent);
    }

    if (s % 16 === 6 || s % 16 === 14) {
      const highNote = patterns[bar][3] + 12;
      playFeltPiano(ctx, highNote, t, 0.85, 0.085);
    }

    if (s % 16 === 0) {
      const padBases: number[][] = [
        [45, 57, 64],
        [41, 53, 60],
        [48, 60, 67],
        [43, 55, 62],
      ];
      playChamberStrings(ctx, padBases[bar], t, 2.5, 0.17);
      playUprightBass(ctx, padBases[bar][0], t, 1.5, 0.22);
    }
  };

  const playNocturneStep = (ctx: AudioContext, step: number) => {
    const t = ctx.currentTime + 0.03;
    const s = step % 32;
    const bar = Math.floor(s / 8);

    if (s % 8 === 0) {
      const pads: number[][] = [
        [39, 51, 55, 58, 62, 65],
        [36, 48, 55, 58, 63, 65],
        [44, 51, 56, 60, 63, 67],
        [46, 53, 58, 62, 67, 72],
      ];
      playChamberStrings(ctx, pads[bar], t, 3.45, 0.21);
      playUprightBass(ctx, pads[bar][0], t, 2.6, 0.24);
    }

    const melody: Record<number, { note: number; dur: number }> = {
      1: { note: 79, dur: 2.2 },
      4: { note: 77, dur: 1.8 },
      9: { note: 75, dur: 2.2 },
      13: { note: 72, dur: 1.8 },
      17: { note: 79, dur: 2.0 },
      20: { note: 75, dur: 2.0 },
      25: { note: 74, dur: 2.2 },
      29: { note: 72, dur: 1.9 },
    };
    if (melody[s]) {
      playFeltPiano(ctx, melody[s].note, t, melody[s].dur, 0.16);
    }
  };

  const tick = () => {
    const ctx = getAudioContext();
    if (!ctx) return;

    const step = stepRef.current;
    setPlaybackBeat(step % 32);

    if (currentTrackIndex === 0) {
      playDiagonalSuiteStep(ctx, step);
    } else if (currentTrackIndex === 1) {
      playZurichLoungeStep(ctx, step);
    } else if (currentTrackIndex === 2) {
      playMinimalistCompoundStep(ctx, step);
    } else {
      playNocturneStep(ctx, step);
    }

    stepRef.current = step + 1;
  };

  useEffect(() => {
    if (isPlaying) {
      const ctx = getAudioContext();
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      if (masterGainRef.current) {
        masterGainRef.current.gain.setTargetAtTime(isMuted ? 0 : volume, ctx.currentTime, 0.04);
      }

      const intervalMs = (60 / currentTrack.tempo / currentTrack.subdivision) * 1000;
      stepRef.current = 0;
      tick();

      const intervalId = window.setInterval(tick, intervalMs);
      timerRef.current = intervalId;

      return () => {
        clearInterval(intervalId);
      };
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (masterGainRef.current && audioCtxRef.current) {
        masterGainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.05);
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current && isPlaying) {
      const effectiveVolume = isMuted ? 0 : volume;
      masterGainRef.current.gain.setTargetAtTime(
        effectiveVolume,
        audioCtxRef.current.currentTime,
        0.03
      );
    }
  }, [volume, isMuted, isPlaying]);

  const handleTogglePlay = () => {
    getAudioContext();
    setIsPlaying((prev) => !prev);
  };

  const handleNextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % CLASSICAL_TRACKS.length);
    stepRef.current = 0;
  };

  const handlePrevTrack = () => {
    setCurrentTrackIndex(
      (prev) => (prev - 1 + CLASSICAL_TRACKS.length) % CLASSICAL_TRACKS.length
    );
    stepRef.current = 0;
  };

  const handleSelectTrack = (index: number) => {
    setCurrentTrackIndex(index);
    stepRef.current = 0;
    if (!isPlaying) {
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end">
      {expanded && (
        <div className="mb-2.5 w-[calc(100vw-2rem)] sm:w-[375px] max-h-[75vh] overflow-y-auto rounded-md border border-[#7C3AED]/45 bg-[#2E1065] p-3.5 sm:p-4 text-white shadow-xl">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/15">
            <div className="flex items-center gap-2 min-w-0">
              <Music className="h-4 w-4 text-[#60A5FA] shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#F8FAFC] truncate">
                {t.headerTitle}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="inline-flex items-center gap-1 rounded border border-white/20 bg-[#1E0A45] px-2 py-1 text-[11px] font-semibold text-[#E2E8F0] hover:border-[#2563EB] hover:text-white transition-colors cursor-pointer shrink-0"
              aria-label={t.collapseAria}
            >
              <span>{t.collapse}</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 rounded border border-white/15 bg-[#1E0A45] p-2.5">
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#93C5FD] truncate">
                {currentTrackLocalized.composer} · {currentTrackLocalized.vibe}
              </div>
              <div className="text-xs font-bold text-white truncate mt-0.5">
                {currentTrackLocalized.title}
              </div>
            </div>

            {isPlaying && (
              <div className="flex items-center gap-0.5 px-1 shrink-0" aria-hidden="true">
                {[40, 90, 60, 100, 75].map((h, i) => (
                  <span
                    key={i}
                    className="w-0.5 rounded-full bg-[#60A5FA] animate-pulse"
                    style={{
                      height: `${(h * ((playbackBeat % 5) + 1)) / 5}%`,
                      minHeight: '4px',
                      maxHeight: '14px',
                      animationDelay: `${i * 120}ms`,
                    }}
                  />
                ))}
              </div>
            )}

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handlePrevTrack}
                className="flex h-7 w-7 items-center justify-center rounded text-[#E2E8F0] hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                title={t.prevTitle}
                aria-label={t.prevTitle}
              >
                <SkipBack className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleTogglePlay}
                className="flex h-8 w-8 items-center justify-center rounded bg-[#7C3AED] text-white hover:bg-[#6D28D9] transition-colors cursor-pointer font-bold"
                title={isPlaying ? t.pauseTitle : t.playTitle}
                aria-label={isPlaying ? t.pauseTitle : t.playTitle}
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={handleNextTrack}
                className="flex h-7 w-7 items-center justify-center rounded text-[#E2E8F0] hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                title={t.nextTitle}
                aria-label={t.nextTitle}
              >
                <SkipForward className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="mt-3 space-y-2">
            {CLASSICAL_TRACKS.map((track, idx) => {
              const isCurrent = idx === currentTrackIndex;
              const locTrack = t.tracks[idx] ?? track;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleSelectTrack(idx)}
                  className={`w-full rounded p-2.5 text-left transition-colors cursor-pointer flex items-start gap-2.5 ${
                    isCurrent
                      ? 'border border-[#2563EB] bg-[#1E0A45] text-white'
                      : 'border border-white/10 bg-[#1E0A45]/75 hover:border-[#7C3AED]/70 text-[#E2E8F0]'
                  }`}
                >
                  <div
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded mt-0.5 text-[11px] font-bold font-display ${
                      isCurrent
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-[#2E1065] text-[#F8FAFC]'
                    }`}
                  >
                    0{idx + 1}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white truncate">
                        {locTrack.title}
                      </span>
                      <span className="text-[10px] text-[#CBD5E1] font-semibold shrink-0">
                        {locTrack.composer}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#93C5FD] font-medium mt-0.5">
                      {locTrack.vibe}
                    </div>
                    <p className="text-[10px] text-[#E2E8F0]/80 mt-1 leading-tight line-clamp-2">
                      {locTrack.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-3.5 pt-3 border-t border-white/15 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setIsMuted(!isMuted)}
              className="flex items-center gap-1.5 text-xs text-[#E2E8F0] hover:text-[#93C5FD] transition-colors cursor-pointer"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-4 w-4 text-[#CBD5E1]" />
              ) : (
                <Volume2 className="h-4 w-4 text-[#60A5FA]" />
              )}
              <span className="font-display tabular-nums">{isMuted ? t.muted : `${Math.round(volume * 100)}%`}</span>
            </button>

            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setVolume(parseFloat(e.target.value));
                if (isMuted) setIsMuted(false);
              }}
              className="h-1.5 w-32 cursor-pointer accent-[#60A5FA] bg-[#1E0A45] rounded-lg"
              title={t.volumeTitle}
            />
          </div>
        </div>
      )}

      {/* Compact Collapsible Trigger Bar */}
      <div className="inline-flex items-center gap-1.5 rounded-md border border-[#7C3AED]/60 bg-[#2E1065] p-1.5 pl-2.5 pr-1.5 text-white shadow-lg transition-colors hover:border-[#2563EB]">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex items-center gap-2 text-left cursor-pointer pr-1"
          aria-expanded={expanded}
          aria-label={expanded ? t.collapseAria : t.expandAria}
        >
          <Disc3
            className={`h-4 w-4 text-[#60A5FA] shrink-0 ${
              isPlaying ? 'animate-spin' : ''
            }`}
          />
          <span className="text-xs font-semibold text-[#F8FAFC] whitespace-nowrap">
            {isPlaying ? currentTrackLocalized.title : t.compactLabel}
          </span>
          {expanded ? (
            <ChevronDown className="h-3.5 w-3.5 text-[#93C5FD] shrink-0" />
          ) : (
            <ChevronUp className="h-3.5 w-3.5 text-[#93C5FD] shrink-0" />
          )}
        </button>

        <button
          type="button"
          onClick={handleTogglePlay}
          className="flex h-7 w-7 items-center justify-center rounded bg-[#7C3AED] text-white hover:bg-[#6D28D9] transition-colors cursor-pointer shrink-0"
          title={isPlaying ? t.pauseTitle : t.playTitle}
          aria-label={isPlaying ? t.pauseTitle : t.playTitle}
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
        </button>
      </div>
    </div>
  );
};
