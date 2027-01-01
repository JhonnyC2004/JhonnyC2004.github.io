/**
 * Cozy procedural Lo-Fi Chillhop ambient music engine using the Web Audio API.
 * Zero external audio dependencies, instant playback on user gesture, smooth fade in/out,
 * and synced state subscription for both the Header button and the 3D desk speaker.
 */

type AudioListener = (playing: boolean) => void;

// Warm jazz seventh chord progression (Cmaj9 -> Am9 -> Dm9 -> G13) in Hz
const CHORDS: number[][] = [
  [261.63, 329.63, 392.0, 493.88, 587.33], // Cmaj9
  [220.0, 261.63, 329.63, 392.0, 493.88], // Am9
  [293.66, 349.23, 440.0, 523.25, 659.25], // Dm9
  [196.0, 246.94, 349.23, 440.0, 659.25], // G13
];

const BASS_NOTES = [130.81, 110.0, 146.83, 98.0]; // C3, A2, D3, G2
const MELODY_POOL = [523.25, 587.33, 659.25, 783.99, 880.0, 987.77]; // C pentatonic + B

const BPM = 76;
const BEAT_SEC = 60 / BPM; // ~0.789s per quarter note
const STEP_SEC = BEAT_SEC / 2; // Eighth-note step

class AmbientAudioController {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicBus: BiquadFilterNode | null = null;
  private vinylSource: AudioBufferSourceNode | null = null;
  private vinylGain: GainNode | null = null;
  private schedulerId: number | null = null;
  private nextStepTime = 0;
  private currentStep = 0;
  private playing = false;
  private listeners = new Set<AudioListener>();

  public isPlaying(): boolean {
    return this.playing;
  }

  public subscribe(listener: AudioListener): () => void {
    this.listeners.add(listener);
    listener(this.playing);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((fn) => fn(this.playing));
  }

  private ensureContext(): AudioContext | null {
    if (this.ctx) return this.ctx;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(ctx.destination);

    // Warm lo-fi tape low-pass filter
    const musicBus = ctx.createBiquadFilter();
    musicBus.type = 'lowpass';
    musicBus.frequency.value = 1750;
    musicBus.Q.value = 0.7;
    musicBus.connect(masterGain);

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.musicBus = musicBus;
    return ctx;
  }

  private startVinylDust(ctx: AudioContext) {
    if (this.vinylSource || !this.masterGain) return;
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      // Soft pink-ish hiss + sparse warm vinyl crackles
      const base = (Math.random() * 2 - 1) * 0.012;
      const pop = Math.random() > 0.99935 ? (Math.random() * 2 - 1) * 0.16 : 0;
      data[i] = base + pop;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2400;
    filter.Q.value = 0.6;

    const gain = ctx.createGain();
    gain.gain.value = 0.22;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start();

    this.vinylSource = src;
    this.vinylGain = gain;
  }

  private triggerChord(time: number, chordIdx: number) {
    if (!this.ctx || !this.musicBus) return;
    const ctx = this.ctx;
    const notes = CHORDS[chordIdx % CHORDS.length];
    const duration = STEP_SEC * 7.6;

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const oscDetune = ctx.createOscillator();
      const noteGain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);
      oscDetune.type = 'sine';
      oscDetune.frequency.setValueAtTime(freq * 1.003, time);

      // Gentle Rhodes-like bell attack and warm decay
      const stagger = i * 0.018;
      const peak = 0.045 / (1 + i * 0.12);
      noteGain.gain.setValueAtTime(0.0001, time + stagger);
      noteGain.gain.linearRampToValueAtTime(peak, time + stagger + 0.045);
      noteGain.gain.exponentialRampToValueAtTime(peak * 0.45, time + stagger + 0.6);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(noteGain);
      oscDetune.connect(noteGain);
      noteGain.connect(this.musicBus!);

      osc.start(time + stagger);
      oscDetune.start(time + stagger);
      osc.stop(time + duration + 0.05);
      oscDetune.stop(time + duration + 0.05);
    });
  }

  private triggerBass(time: number, chordIdx: number) {
    if (!this.ctx || !this.musicBus) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(BASS_NOTES[chordIdx % BASS_NOTES.length], time);

    const dur = STEP_SEC * 3.6;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.16, time + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(gain);
    gain.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + dur + 0.04);
  }

  private triggerKick(time: number) {
    if (!this.ctx || !this.musicBus) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.13);

    gain.gain.setValueAtTime(0.24, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.24);

    osc.connect(gain);
    gain.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + 0.26);
  }

  private triggerBrushSnare(time: number) {
    if (!this.ctx || !this.musicBus) return;
    const ctx = this.ctx;
    const length = Math.floor(ctx.sampleRate * 0.11);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.32));
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1450;
    filter.Q.value = 0.8;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.075, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.11);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicBus);
    src.start(time);
  }

  private triggerPluck(time: number, step: number) {
    if (!this.ctx || !this.musicBus) return;
    const ctx = this.ctx;
    const freq = MELODY_POOL[(step * 3 + Math.floor(step / 8)) % MELODY_POOL.length];
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.032, time + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.62);

    osc.connect(gain);
    gain.connect(this.musicBus);
    osc.start(time);
    osc.stop(time + 0.65);
  }

  private scheduleStep(step: number, time: number) {
    const stepInBar = step % 8; // 8 eighth-notes per 4/4 bar
    const chordIdx = Math.floor(step / 8) % CHORDS.length;

    if (stepInBar === 0) {
      this.triggerChord(time, chordIdx);
      this.triggerBass(time, chordIdx);
      this.triggerKick(time);
    }

    if (stepInBar === 2 || stepInBar === 6) {
      this.triggerBrushSnare(time);
    }

    if (stepInBar === 4) {
      this.triggerBass(time, chordIdx);
    }

    if (stepInBar === 5) {
      this.triggerKick(time + 0.015); // Subtle lo-fi swing
    }

    if (stepInBar === 3 || stepInBar === 7) {
      this.triggerPluck(time + 0.01, step);
    }
  }

  private runScheduler() {
    if (!this.ctx || !this.playing) return;
    const lookahead = 0.18;
    while (this.nextStepTime < this.ctx.currentTime + lookahead) {
      this.scheduleStep(this.currentStep, this.nextStepTime);
      this.nextStepTime += STEP_SEC;
      this.currentStep = (this.currentStep + 1) % 32;
    }
  }

  public playToggleClick(turningOn: boolean) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(turningOn ? 520 : 390, now);
    osc.frequency.exponentialRampToValueAtTime(turningOn ? 780 : 260, now + 0.075);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  public start() {
    if (this.playing) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    this.playing = true;
    this.playToggleClick(true);
    this.startVinylDust(ctx);

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.55, now + 0.55);

    if (this.vinylGain) {
      this.vinylGain.gain.setValueAtTime(0.22, now);
    }

    this.nextStepTime = now + 0.06;
    this.schedulerId = window.setInterval(() => this.runScheduler(), 50);
    this.notify();
  }

  public stop() {
    if (!this.playing) return;
    this.playing = false;
    this.playToggleClick(false);

    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    }

    this.notify();
  }

  public toggle(): boolean {
    if (this.playing) {
      this.stop();
    } else {
      this.start();
    }
    return this.playing;
  }
}

export const ambientAudio = new AmbientAudioController();
