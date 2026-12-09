// Pure Web Audio API romantic music-box / warm pad melody + UI sound effects

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private stepIndex = 0;

  private getContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    volume = 0.08,
    type: OscillatorType = "sine",
    delay = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  // Gentle romantic music-box progression (F major / D minor warm feel)
  private readonly melodyNotes: Array<{ f: number; bass?: number; d: number }> =
    [
      { f: 523.25, bass: 174.61, d: 0.7 }, // C5 + F3
      { f: 587.33, d: 0.7 }, // D5
      { f: 659.25, d: 0.9 }, // E5
      { f: 587.33, d: 0.6 }, // D5
      { f: 523.25, bass: 146.83, d: 0.8 }, // C5 + D3
      { f: 440.0, d: 0.7 }, // A4
      { f: 523.25, d: 1.1 }, // C5
      { f: 587.33, bass: 196.0, d: 0.7 }, // D5 + G3
      { f: 659.25, d: 0.7 }, // E5
      { f: 698.46, d: 0.9 }, // F5
      { f: 659.25, d: 0.6 }, // E5
      { f: 587.33, bass: 130.81, d: 0.8 }, // D5 + C3
      { f: 523.25, d: 0.7 }, // C5
      { f: 440.0, d: 1.2 }, // A4
      { f: 392.0, bass: 174.61, d: 0.7 }, // G4 + F3
      { f: 440.0, d: 0.7 }, // A4
      { f: 523.25, d: 0.9 }, // C5
      { f: 659.25, d: 0.9 }, // E5
      { f: 587.33, bass: 196.0, d: 0.8 }, // D5 + G3
      { f: 523.25, d: 1.4 }, // C5
    ];

  private scheduleNextNote() {
    if (!this.isPlaying) return;
    const note = this.melodyNotes[this.stepIndex % this.melodyNotes.length];
    this.playTone(note.f, note.d * 1.4, 0.055, "sine");
    this.playTone(note.f * 2, note.d * 0.9, 0.015, "triangle");
    if (note.bass) {
      this.playTone(note.bass, 1.8, 0.035, "sine");
    }
    this.stepIndex++;
    this.timerId = window.setTimeout(
      () => this.scheduleNextNote(),
      note.d * 620
    );
  }

  public startMusic() {
    if (this.isPlaying) return;
    this.getContext();
    this.isPlaying = true;
    this.scheduleNextNote();
  }

  public stopMusic() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public toggleMusic(): boolean {
    if (this.isPlaying) {
      this.stopMusic();
      return false;
    }
    this.startMusic();
    return true;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public playPopSound() {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  public playChimeSound() {
    this.playTone(587.33, 0.35, 0.06, "sine", 0);
    this.playTone(783.99, 0.45, 0.06, "sine", 0.08);
    this.playTone(1046.5, 0.65, 0.05, "triangle", 0.16);
  }
}

export const soundEngine = new SoundEngine();
