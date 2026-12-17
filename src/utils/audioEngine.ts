export type AudioSourceMode = 'mp3' | 'melody';

export interface AudioStatus {
  isPlaying: boolean;
  sourceMode: AudioSourceMode;
  isLoading: boolean;
}

type AudioListener = (status: AudioStatus) => void;

// Soft romantic chord progression in F major / D minor (frequencies in Hz)
const ROMANTIC_CHORDS: number[][] = [
  [349.23, 440.0, 523.25, 659.25], // Fmaj7: F4, A4, C5, E5
  [293.66, 349.23, 440.0, 523.25], // Dm7: D4, F4, A4, C5
  [233.08, 293.66, 349.23, 440.0], // Bbmaj7: Bb3, D4, F4, A4
  [261.63, 329.63, 392.0, 440.0],  // C6: C4, E4, G4, A4
];

class RomanticAudioEngine {
  private audioEl: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private melodyTimer: number | null = null;
  private chordIndex = 0;
  private noteStep = 0;
  private checkedMp3 = false;
  private mp3Available = false;
  private musicUrl = './music/our-song.mp3';

  private status: AudioStatus = {
    isPlaying: false,
    sourceMode: 'melody',
    isLoading: false,
  };

  private listeners = new Set<AudioListener>();

  subscribe(listener: AudioListener): () => void {
    this.listeners.add(listener);
    listener({ ...this.status });
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(): void {
    const snapshot = { ...this.status };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  configure(musicUrl: string): void {
    if (this.musicUrl !== musicUrl) {
      this.musicUrl = musicUrl;
      this.checkedMp3 = false;
      this.mp3Available = false;
      if (this.audioEl) {
        this.audioEl.pause();
        this.audioEl.src = '';
        this.audioEl = null;
      }
    }
    void this.verifyMp3Availability();
  }

  private async verifyMp3Availability(): Promise<boolean> {
    if (this.checkedMp3) {
      return this.mp3Available;
    }
    try {
      const response = await fetch(this.musicUrl, { method: 'HEAD' });
      const contentType = (response.headers.get('content-type') || '').toLowerCase();
      // Guard against SPA static hosts returning index.html with 200 OK
      const isAudioContent =
        contentType.includes('audio') ||
        contentType.includes('mpeg') ||
        contentType.includes('mp3') ||
        contentType.includes('ogg') ||
        contentType.includes('octet-stream');

      this.mp3Available = response.ok && isAudioContent;
    } catch {
      this.mp3Available = false;
    }
    this.checkedMp3 = true;
    return this.mp3Available;
  }

  private ensureAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextCtor) return null;
      this.audioCtx = new AudioContextCtor();
      this.masterGain = this.audioCtx.createGain();
      this.masterGain.gain.value = 0.22;
      this.masterGain.connect(this.audioCtx.destination);
    }
    if (this.audioCtx.state === 'suspended') {
      void this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  private triggerSoftNote(freq: number, durationSec: number, volume = 0.16): void {
    const ctx = this.ensureAudioContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    subOsc.type = 'triangle';
    subOsc.frequency.setValueAtTime(freq * 0.5, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(volume, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    const subGain = ctx.createGain();
    subGain.gain.value = 0.25;

    osc.connect(filter);
    subOsc.connect(subGain);
    subGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + durationSec + 0.05);
    subOsc.stop(now + durationSec + 0.05);
  }

  private startBuiltInMelody(): void {
    this.stopBuiltInMelody();
    const ctx = this.ensureAudioContext();
    if (!ctx) return;

    const playStep = () => {
      if (!this.status.isPlaying || this.status.sourceMode !== 'melody') return;

      const chord = ROMANTIC_CHORDS[this.chordIndex % ROMANTIC_CHORDS.length];
      const pattern = [0, 1, 2, 3, 2, 1];
      const noteFreq = chord[pattern[this.noteStep % pattern.length]];

      // On the start of each bar, gently play the warm bass root note too
      if (this.noteStep % pattern.length === 0) {
        this.triggerSoftNote(chord[0] * 0.5, 2.8, 0.12);
      }

      this.triggerSoftNote(noteFreq, 1.85, 0.15);

      this.noteStep += 1;
      if (this.noteStep % pattern.length === 0) {
        this.chordIndex = (this.chordIndex + 1) % ROMANTIC_CHORDS.length;
      }
    };

    playStep();
    this.melodyTimer = window.setInterval(playStep, 620);
  }

  private stopBuiltInMelody(): void {
    if (this.melodyTimer !== null) {
      window.clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }
  }

  async play(): Promise<void> {
    if (this.status.isPlaying) return;

    this.status.isLoading = true;
    this.emit();

    const hasMp3 = await this.verifyMp3Availability();

    if (hasMp3) {
      try {
        if (!this.audioEl) {
          this.audioEl = new Audio(this.musicUrl);
          this.audioEl.loop = true;
          this.audioEl.volume = 0.45;
          this.audioEl.addEventListener('error', () => {
            // Fallback gracefully to built-in melody if playback fails
            this.mp3Available = false;
            if (this.status.isPlaying) {
              this.status.sourceMode = 'melody';
              this.startBuiltInMelody();
              this.emit();
            }
          });
        }
        await this.audioEl.play();
        this.status = {
          isPlaying: true,
          sourceMode: 'mp3',
          isLoading: false,
        };
        this.emit();
        return;
      } catch {
        // Fallback to Web Audio melody if MP3 failed to start
      }
    }

    this.status = {
      isPlaying: true,
      sourceMode: 'melody',
      isLoading: false,
    };
    this.startBuiltInMelody();
    this.emit();
  }

  pause(): void {
    this.status.isPlaying = false;
    this.status.isLoading = false;
    this.stopBuiltInMelody();
    if (this.audioEl && !this.audioEl.paused) {
      this.audioEl.pause();
    }
    this.emit();
  }

  async toggle(): Promise<void> {
    if (this.status.isPlaying) {
      this.pause();
    } else {
      await this.play();
    }
  }

  playAnswerChime(isCorrect: boolean): void {
    if (!this.status.isPlaying) return;
    if (isCorrect) {
      this.triggerSoftNote(523.25, 0.65, 0.14);
      window.setTimeout(() => this.triggerSoftNote(659.25, 0.85, 0.14), 110);
    } else {
      this.triggerSoftNote(392.0, 0.6, 0.1);
    }
  }

  playCelebration(): void {
    if (!this.status.isPlaying) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      window.setTimeout(() => {
        this.triggerSoftNote(freq, 1.2, 0.14);
      }, idx * 120);
    });
  }
}

export const audioEngine = new RomanticAudioEngine();
