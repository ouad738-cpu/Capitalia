import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, Music, Disc3, SkipForward, SkipBack, ChevronUp, ChevronDown } from 'lucide-react';

export interface ClassicalTrack {
  id: string;
  title: string;
  composer: string;
  vibe: string;
  description: string;
  tempo: number; // BPM
}

export const CLASSICAL_TRACKS: ClassicalTrack[] = [
  {
    id: 'strauss-zarathustra',
    title: 'Also sprach Zarathustra',
    composer: 'Richard Strauss',
    vibe: 'Grandesa, Poder i Èxit',
    description: 'La cèlebre fanfàrria d’obertura: trompetes imperials, timbales solemnes i l’acord triomfal del poder.',
    tempo: 68,
  },
  {
    id: 'joplin-entertainer',
    title: 'The Entertainer',
    composer: 'Scott Joplin',
    vibe: 'Casino & Època Daurada',
    description: 'El clàssic ragtime sincopat: ritme de piano stride, ambient de saló aristocràtic i prosperitat daurada.',
    tempo: 96,
  },
  {
    id: 'offenbach-cancan',
    title: 'Can-Can (Galop Infernal)',
    composer: 'Jacques Offenbach',
    vibe: 'Festa, Malbaratament i Luxe',
    description: 'L’eufòria del galop triomfant: energia vibrant, celebració de la victòria i alegria desbordant.',
    tempo: 138,
  },
  {
    id: 'wagner-rheingold',
    title: 'El Oro del Rin (Das Rheingold)',
    composer: 'Richard Wagner',
    vibe: 'L’Or Pur & Entrada al Valhalla',
    description: 'El solemne leitmotiu de l’or del riu Rin i la marxa majestuosa dels déus cap a la glòria eterna.',
    tempo: 62,
  },
];

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export const ClassicalWealthMusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [playbackBeat, setPlaybackBeat] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const compressorRef = useRef<DynamicsCompressorNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef<number>(0);

  const currentTrack = CLASSICAL_TRACKS[currentTrackIndex];

  // Initialize Web Audio Context with Limiter & Warmth Filter
  const getAudioContext = () => {
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();

      // Dynamics compressor prevents clipping and gives mastering polish
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-18, ctx.currentTime);
      compressor.knee.setValueAtTime(12, ctx.currentTime);
      compressor.ratio.setValueAtTime(4, ctx.currentTime);
      compressor.attack.setValueAtTime(0.005, ctx.currentTime);
      compressor.release.setValueAtTime(0.1, ctx.currentTime);

      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(volume, ctx.currentTime);

      compressor.connect(gainNode);
      gainNode.connect(ctx.destination);

      audioCtxRef.current = ctx;
      compressorRef.current = compressor;
      masterGainRef.current = gainNode;
    }

    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  // 1. STRAUSS: Also sprach Zarathustra (Sunrise Fanfare & Timpani)
  const playStraussStep = (ctx: AudioContext, step: number) => {
    const comp = compressorRef.current;
    if (!comp) return;

    const t = ctx.currentTime;
    const cycleStep = step % 40;

    // Continuous low pedal drone (C1 + C2) with rich organ body
    if (cycleStep === 0) {
      const pedalOsc1 = ctx.createOscillator();
      const pedalOsc2 = ctx.createOscillator();
      const pedalGain = ctx.createGain();
      const pedalFilter = ctx.createBiquadFilter();

      pedalOsc1.type = 'sawtooth';
      pedalOsc1.frequency.setValueAtTime(32.7, t); // C1
      pedalOsc2.type = 'triangle';
      pedalOsc2.frequency.setValueAtTime(65.41, t); // C2

      pedalFilter.type = 'lowpass';
      pedalFilter.frequency.setValueAtTime(180, t);

      pedalGain.gain.setValueAtTime(0.001, t);
      pedalGain.gain.linearRampToValueAtTime(0.35, t + 1.5);
      pedalGain.gain.setValueAtTime(0.35, t + 14);
      pedalGain.gain.linearRampToValueAtTime(0.001, t + 16);

      pedalOsc1.connect(pedalFilter);
      pedalOsc2.connect(pedalFilter);
      pedalFilter.connect(pedalGain);
      pedalGain.connect(comp);

      pedalOsc1.start(t);
      pedalOsc2.start(t);
      pedalOsc1.stop(t + 16.5);
      pedalOsc2.stop(t + 16.5);
    }

    // Trumpet Fanfare: C4 (step 2) -> G4 (step 5) -> C5 (step 8)
    const playBrassNote = (freq: number, startTime: number, duration: number, vol = 0.4) => {
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, startTime);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 1.002, startTime); // slight detune for grandeur

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(freq * 2.5, startTime);
      filter.frequency.exponentialRampToValueAtTime(freq * 1.8, startTime + duration);

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.linearRampToValueAtTime(vol, startTime + 0.08);
      gain.gain.setValueAtTime(vol * 0.9, startTime + duration - 0.1);
      gain.gain.linearRampToValueAtTime(0.001, startTime + duration);

      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(comp);

      osc.start(startTime);
      osc2.start(startTime);
      osc.stop(startTime + duration + 0.1);
      osc2.stop(startTime + duration + 0.1);
    };

    // Fanfare Notes sequence
    if (cycleStep === 2) {
      playBrassNote(midiToFreq(60), t, 1.2, 0.45); // C4
    } else if (cycleStep === 5) {
      playBrassNote(midiToFreq(67), t, 1.2, 0.5); // G4
    } else if (cycleStep === 8) {
      playBrassNote(midiToFreq(72), t, 2.8, 0.6); // C5 triumphant
    }

    // Thunderous Timpani Thumps (C2 - G1 - C2 - G1)
    const playTimpani = (midiNote: number, startTime: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const freq = midiToFreq(midiNote);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * 1.4, startTime);
      osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.06);

      gain.gain.setValueAtTime(0.8, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.9);

      osc.connect(gain);
      gain.connect(comp);

      osc.start(startTime);
      osc.stop(startTime + 0.95);
    };

    if (cycleStep === 12) playTimpani(48, t); // C2
    if (cycleStep === 14) playTimpani(43, t); // G1
    if (cycleStep === 16) playTimpani(48, t); // C2
    if (cycleStep === 18) playTimpani(43, t); // G1
    if (cycleStep === 19) playTimpani(48, t); // C2

    // Grand Orchestral Chords: C Major (step 20-23) -> C Minor (step 24-27) -> Triumphant C Major Organ Blast (step 28-36)
    const playOrchestraChord = (notes: number[], startTime: number, duration: number, vol = 0.35) => {
      notes.forEach((midi, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = i % 2 === 0 ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(midiToFreq(midi), startTime);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(midiToFreq(midi) * 3, startTime);

        gain.gain.setValueAtTime(0.001, startTime);
        gain.gain.linearRampToValueAtTime(vol / notes.length, startTime + 0.15);
        gain.gain.setValueAtTime((vol / notes.length) * 0.85, startTime + duration - 0.2);
        gain.gain.linearRampToValueAtTime(0.001, startTime + duration);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(comp);

        osc.start(startTime);
        osc.stop(startTime + duration + 0.1);
      });
    };

    if (cycleStep === 21) {
      // C Major chord (C3, G3, C4, E4, G4)
      playOrchestraChord([48, 55, 60, 64, 67], t, 1.8, 0.45);
    } else if (cycleStep === 25) {
      // C Minor shift (C3, G3, C4, Eb4, G4)
      playOrchestraChord([48, 55, 60, 63, 67], t, 2.0, 0.5);
    } else if (cycleStep === 29) {
      // Glorious Full Organ / Full Tutti Blast (C2, C3, G3, C4, E4, G4, C5)
      playOrchestraChord([36, 48, 55, 60, 64, 67, 72], t, 3.8, 0.65);
    }
  };

  // 2. SCOTT JOPLIN: The Entertainer (Ragtime Stride Piano)
  const playJoplinStep = (ctx: AudioContext, step: number) => {
    const comp = compressorRef.current;
    if (!comp) return;

    const t = ctx.currentTime;
    const cycleStep = step % 32;

    // Realistic Ragtime Piano Tone
    const playPianoNote = (midi: number, startTime: number, duration: number, velocity = 0.4) => {
      const osc = ctx.createOscillator();
      const oscHarmonic = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      const freq = midiToFreq(midi);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);

      oscHarmonic.type = 'sine';
      oscHarmonic.frequency.setValueAtTime(freq * 2, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.min(freq * 4, 3500), startTime);

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.linearRampToValueAtTime(velocity, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc.connect(filter);
      oscHarmonic.connect(filter);
      filter.connect(gain);
      gain.connect(comp);

      osc.start(startTime);
      oscHarmonic.start(startTime);
      osc.stop(startTime + duration + 0.05);
      oscHarmonic.stop(startTime + duration + 0.05);
    };

    // Stride Piano Left Hand Accompaniment:
    // Beat 0: Low Root Bass (C2) -> Beat 1: Mid Staccato Chord (E3-G3-C4) -> Beat 2: Fifth Bass (G1) -> Beat 3: Chord
    const isOdd = cycleStep % 2 === 1;
    if (cycleStep % 4 === 0) {
      playPianoNote(36, t, 0.25, 0.35); // Low C2
    } else if (cycleStep % 4 === 2) {
      playPianoNote(43, t, 0.25, 0.35); // Low G2
    } else if (isOdd) {
      // Crisp ragtime chord stabs
      playPianoNote(52, t, 0.16, 0.2); // E3
      playPianoNote(55, t, 0.16, 0.2); // G3
      playPianoNote(60, t, 0.16, 0.2); // C4
    }

    // The Entertainer Signature Melody Notes:
    // D - D# - E - C ... D - E - C - D - E
    const melodyMap: { [key: number]: number } = {
      0: 62, // D4
      1: 63, // D#4
      2: 64, // E4
      3: 72, // C5
      5: 72, // C5
      7: 72, // C5
      8: 62, // D4
      9: 63, // D#4
      10: 64, // E4
      11: 72, // C5
      12: 62, // D4
      13: 64, // E4
      15: 60, // C4
      16: 62, // D4
      17: 64, // E4
      19: 60, // C4
      20: 62, // D4
      21: 60, // C4
      24: 67, // G4
      25: 69, // A4
      26: 71, // B4
      27: 72, // C5
      28: 74, // D5
      29: 76, // E5
      30: 72, // C5
    };

    if (melodyMap[cycleStep] !== undefined) {
      playPianoNote(melodyMap[cycleStep], t, 0.3, 0.45);
    }
  };

  // 3. JACQUES OFFENBACH: Can-Can / Galop Infernal (Fiesta, Derroche y Lujo)
  const playOffenbachStep = (ctx: AudioContext, step: number) => {
    const comp = compressorRef.current;
    if (!comp) return;

    const t = ctx.currentTime;
    const cycleStep = step % 32;

    const playCanCanLead = (midi: number, startTime: number, duration: number, vol = 0.4) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      const freq = midiToFreq(midi);
      osc.frequency.setValueAtTime(freq, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(freq * 3, startTime);

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.linearRampToValueAtTime(vol, startTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(comp);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.05);
    };

    // Fast Galop Bass: Alternating driving Root and Fifth with snare snap
    if (cycleStep % 2 === 0) {
      const bassNote = cycleStep < 16 ? 45 : 40; // A1 or E1
      const bassOsc = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bassOsc.type = 'triangle';
      bassOsc.frequency.setValueAtTime(midiToFreq(bassNote), t);

      bassGain.gain.setValueAtTime(0.4, t);
      bassGain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);

      bassOsc.connect(bassGain);
      bassGain.connect(comp);
      bassOsc.start(t);
      bassOsc.stop(t + 0.2);
    } else {
      // Snare / high hat champagne sizzle
      const noiseNode = ctx.createBufferSource();
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.05, ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < buffer.length; i++) {
        output[i] = Math.random() * 2 - 1;
      }
      noiseNode.buffer = buffer;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'highpass';
      noiseFilter.frequency.setValueAtTime(4000, t);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.12, t);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);

      noiseNode.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(comp);

      noiseNode.start(t);
      noiseNode.stop(t + 0.06);
    }

    // World Famous Can-Can Theme A:
    // A - A - B - A - G# - A - F# - D ...
    const canCanTheme: { [key: number]: number } = {
      0: 69, // A4
      1: 69, // A4
      2: 71, // B4
      3: 69, // A4
      4: 68, // G#4
      5: 69, // A4
      6: 66, // F#4
      7: 62, // D4
      8: 71, // B4
      9: 71, // B4
      10: 72, // C5
      11: 71, // B4
      12: 70, // A#4
      13: 71, // B4
      14: 67, // G4
      15: 64, // E4
      16: 69, // A4
      17: 69, // A4
      18: 71, // B4
      19: 69, // A4
      20: 68, // G#4
      21: 69, // A4
      22: 74, // D5
      23: 74, // D5
      24: 73, // C#5
      25: 71, // B4
      26: 69, // A4
      27: 67, // G4
      28: 66, // F#4
      29: 64, // E4
      30: 62, // D4
      31: 74, // D5!
    };

    if (canCanTheme[cycleStep] !== undefined) {
      playCanCanLead(canCanTheme[cycleStep], t, 0.18, 0.45);
    }
  };

  // 4. RICHARD WAGNER: El oro del Rin (Das Rheingold - Rhine Gold Motif & Valhalla)
  const playWagnerStep = (ctx: AudioContext, step: number) => {
    const comp = compressorRef.current;
    if (!comp) return;

    const t = ctx.currentTime;
    const cycleStep = step % 32;

    // Soaring French Horn / Brass Tone
    const playHornNote = (midi: number, startTime: number, duration: number, vol = 0.38) => {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      const freq = midiToFreq(midi);
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(freq, startTime);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 0.999, startTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(freq * 2.2, startTime);

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.linearRampToValueAtTime(vol, startTime + 0.12);
      gain.gain.setValueAtTime(vol * 0.85, startTime + duration - 0.2);
      gain.gain.linearRampToValueAtTime(0.001, startTime + duration);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(comp);

      osc1.start(startTime);
      osc2.start(startTime);
      osc1.stop(startTime + duration + 0.1);
      osc2.stop(startTime + duration + 0.1);
    };

    // Deep primordial Eb river drone (Eb1: 38.89 Hz)
    if (cycleStep === 0) {
      const riverOsc = ctx.createOscillator();
      const riverGain = ctx.createGain();
      riverOsc.type = 'sawtooth';
      riverOsc.frequency.setValueAtTime(38.89, t); // Eb1

      const riverFilter = ctx.createBiquadFilter();
      riverFilter.type = 'lowpass';
      riverFilter.frequency.setValueAtTime(140, t);

      riverGain.gain.setValueAtTime(0.001, t);
      riverGain.gain.linearRampToValueAtTime(0.3, t + 2);
      riverGain.gain.setValueAtTime(0.3, t + 14);
      riverGain.gain.linearRampToValueAtTime(0.001, t + 16);

      riverOsc.connect(riverFilter);
      riverFilter.connect(riverGain);
      riverGain.connect(comp);

      riverOsc.start(t);
      riverOsc.stop(t + 16.5);
    }

    // The Gold Motif Arpeggios (Eb - Bb - Eb - G - Bb - Eb - G)
    const wagnerArp: { [key: number]: number } = {
      0: 39, // Eb2
      2: 46, // Bb2
      4: 51, // Eb3
      6: 55, // G3
      8: 58, // Bb3
      10: 63, // Eb4
      12: 67, // G4
      14: 70, // Bb4
      16: 67, // G4
      18: 63, // Eb4
      20: 58, // Bb3
      22: 55, // G3
      24: 51, // Eb3
      26: 46, // Bb2
      28: 39, // Eb2
    };

    if (wagnerArp[cycleStep] !== undefined) {
      playHornNote(wagnerArp[cycleStep], t, 0.9, 0.35);
    }

    // Shimmering Golden Harp Glissando on special beats
    if (cycleStep === 14 || cycleStep === 30) {
      const harpNotes = [63, 67, 70, 75, 79, 82]; // Eb Major triad cascading
      harpNotes.forEach((midi, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(midiToFreq(midi), t + idx * 0.05);

        gain.gain.setValueAtTime(0.15, t + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.05 + 0.6);

        osc.connect(gain);
        gain.connect(comp);
        osc.start(t + idx * 0.05);
        osc.stop(t + idx * 0.05 + 0.65);
      });
    }
  };

  // Main Sequencer Tick
  const tick = () => {
    const ctx = getAudioContext();
    if (!ctx) return;

    const step = stepRef.current;
    setPlaybackBeat(step % 32);

    if (currentTrackIndex === 0) {
      playStraussStep(ctx, step);
    } else if (currentTrackIndex === 1) {
      playJoplinStep(ctx, step);
    } else if (currentTrackIndex === 2) {
      playOffenbachStep(ctx, step);
    } else if (currentTrackIndex === 3) {
      playWagnerStep(ctx, step);
    }

    stepRef.current = step + 1;
  };

  // Play / Stop controller
  useEffect(() => {
    if (isPlaying) {
      const ctx = getAudioContext();
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Compute step interval based on tempo (16th notes / 8th notes)
      const tempo = currentTrack.tempo;
      const intervalMs = (60 / tempo / (currentTrackIndex === 2 ? 4 : 2)) * 1000;

      stepRef.current = 0;
      tick(); // immediate first note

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
    }
  }, [isPlaying, currentTrackIndex]);

  // Volume & Mute listener
  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      const effectiveVolume = isMuted ? 0 : volume;
      masterGainRef.current.gain.setValueAtTime(
        effectiveVolume,
        audioCtxRef.current.currentTime
      );
    }
  }, [volume, isMuted]);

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
      {/* Expanded Collapsible Drawer Panel */}
      {expanded && (
        <div className="mb-2.5 w-[calc(100vw-2rem)] sm:w-[370px] max-h-[75vh] overflow-y-auto rounded-xl border border-[#A682FF]/45 bg-[#1F1C2E] p-3.5 sm:p-4 text-white shadow-xl">
          {/* Drawer Header with Collapse ("Plegar") button */}
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/15">
            <div className="flex items-center gap-2 min-w-0">
              <Music className="h-4 w-4 text-[#A682FF] shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#F5F2F8] truncate">
                Música Clàssica d’Èxit
              </span>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-[#171423] px-2 py-1 text-[11px] font-semibold text-[#EAE6F3] hover:border-[#A682FF] hover:text-white transition-colors cursor-pointer shrink-0"
              aria-label="Plegar reproductor musical"
            >
              <span>Plegar</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Active Track & Transport Controls */}
          <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-white/15 bg-[#171423] p-2.5">
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#A682FF] truncate">
                {currentTrack.composer} · {currentTrack.vibe}
              </div>
              <div className="text-xs font-bold text-white truncate mt-0.5">
                {currentTrack.title}
              </div>
            </div>

            {isPlaying && (
              <div className="flex items-center gap-0.5 px-1 shrink-0" aria-hidden="true">
                {[40, 90, 60, 100, 75].map((h, i) => (
                  <span
                    key={i}
                    className="w-0.5 rounded-full bg-[#A682FF] animate-pulse"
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
                className="flex h-7 w-7 items-center justify-center rounded-lg text-[#EAE6F3] hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                title="Peça anterior"
                aria-label="Peça anterior"
              >
                <SkipBack className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleTogglePlay}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#A682FF] text-[#181526] hover:bg-[#936BFF] transition-colors cursor-pointer font-bold"
                title={isPlaying ? 'Pausar música' : 'Reproduzir música'}
                aria-label={isPlaying ? 'Pausar música' : 'Reproduir música'}
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={handleNextTrack}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-[#EAE6F3] hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                title="Següent peça"
                aria-label="Següent peça"
              >
                <SkipForward className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* 4 Iconic Tracks List */}
          <div className="mt-3 space-y-2">
            {CLASSICAL_TRACKS.map((track, idx) => {
              const isCurrent = idx === currentTrackIndex;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleSelectTrack(idx)}
                  className={`w-full rounded-lg p-2.5 text-left transition-colors cursor-pointer flex items-start gap-2.5 ${
                    isCurrent
                      ? 'border border-[#A682FF] bg-[#282438] text-white'
                      : 'border border-white/10 bg-[#171423] hover:border-[#A682FF]/50 text-[#EAE6F3]'
                  }`}
                >
                  <div
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md mt-0.5 text-[11px] font-bold ${
                      isCurrent
                        ? 'bg-[#A682FF] text-[#181526]'
                        : 'bg-[#282438] text-[#EAE6F3]'
                    }`}
                  >
                    {idx + 1}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white truncate">
                        {track.title}
                      </span>
                      <span className="text-[10px] text-[#E08D79] font-semibold shrink-0">
                        {track.composer}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#A682FF] font-medium mt-0.5">
                      {track.vibe}
                    </div>
                    <p className="text-[10px] text-[#EAE6F3]/75 mt-1 leading-tight line-clamp-1">
                      {track.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Volume and Audio Controls */}
          <div className="mt-3.5 pt-3 border-t border-white/15 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setIsMuted(!isMuted)}
              className="flex items-center gap-1.5 text-xs text-[#EAE6F3] hover:text-[#A682FF] transition-colors cursor-pointer"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-4 w-4 text-[#E08D79]" />
              ) : (
                <Volume2 className="h-4 w-4 text-[#A682FF]" />
              )}
              <span>{isMuted ? 'Silenciat' : `${Math.round(volume * 100)}%`}</span>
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
              className="h-1.5 w-32 cursor-pointer accent-[#A682FF] bg-[#171423] rounded-lg"
              title="Volum de reproducció"
            />
          </div>
        </div>
      )}

      {/* Compact Collapsible Trigger Pill */}
      <div className="inline-flex items-center gap-1.5 rounded-full border border-[#A682FF]/50 bg-[#1F1C2E] p-1.5 pl-2.5 pr-2 text-white shadow-lg transition-colors hover:border-[#A682FF]">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex items-center gap-2 text-left cursor-pointer pr-1"
          aria-expanded={expanded}
          aria-label={expanded ? 'Plegar reproductor musical' : 'Desplegar reproductor musical'}
        >
          <Disc3
            className={`h-4 w-4 text-[#A682FF] shrink-0 ${
              isPlaying ? 'animate-spin' : ''
            }`}
          />
          <span className="text-xs font-semibold text-[#F5F2F8] whitespace-nowrap">
            {isPlaying ? currentTrack.title : 'Música'}
          </span>
          {expanded ? (
            <ChevronDown className="h-3.5 w-3.5 text-[#A682FF] shrink-0" />
          ) : (
            <ChevronUp className="h-3.5 w-3.5 text-[#A682FF] shrink-0" />
          )}
        </button>

        <button
          type="button"
          onClick={handleTogglePlay}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#A682FF] text-[#181526] hover:bg-[#936BFF] transition-colors cursor-pointer shrink-0"
          title={isPlaying ? 'Pausar música' : 'Reproduzir música'}
          aria-label={isPlaying ? 'Pausar música' : 'Reproduzir música'}
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
        </button>
      </div>
    </div>
  );
};
