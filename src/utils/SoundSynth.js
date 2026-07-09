// AI Facial Expression Challenge - Sound Synthesizer (Web Audio API)

class SoundSynth {
  constructor() {
    this.audioCtx = null;
    this.isMuted = false; // Enabled by default to ensure sound is present immediately
  }

  // Lazy-init AudioContext to comply with browser autoplay policies
  init() {
    if (!this.audioCtx) {
      this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (!muted) {
      this.init();
    }
  }

  toggleMute() {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  // Play a soft UI click sound
  playClick() {
    if (this.isMuted) return;
    this.init();
    try {
      const ctx = this.audioCtx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch (e) {
      console.warn("Audio error:", e);
    }
  }

  // Play a correct expression "ding" (high chime arpeggio chord)
  playCorrect() {
    if (this.isMuted) return;
    this.init();
    try {
      const ctx = this.audioCtx;
      const playChime = (freq, delay, vol) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
        
        gain.gain.setValueAtTime(0, ctx.currentTime + delay);
        gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + delay + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.5);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + 0.5);
      };

      // Play positive arpeggio: C5 (523Hz), E5 (659Hz), and G5 (784Hz)
      playChime(523.25, 0, 0.12);
      playChime(659.25, 0.05, 0.10);
      playChime(783.99, 0.10, 0.08);
    } catch (e) {
      console.warn("Audio error:", e);
    }
  }

  // Play a wrong expression "buzz" (low, slightly abrasive sawtooth decay)
  playWrong() {
    if (this.isMuted) return;
    this.init();
    try {
      const ctx = this.audioCtx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(130, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(90, ctx.currentTime + 0.25);

      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch (e) {
      console.warn("Audio error:", e);
    }
  }

  // Play a timer tick
  playTick() {
    if (this.isMuted) return;
    this.init();
    try {
      const ctx = this.audioCtx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(900, ctx.currentTime);
      osc.frequency.setValueAtTime(450, ctx.currentTime + 0.01);

      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.02);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.02);
    } catch (e) {
      console.warn("Audio error:", e);
    }
  }

  // Play an upbeat celebratory victory arpeggio fanfare
  playVictory() {
    if (this.isMuted) return;
    this.init();
    try {
      const ctx = this.audioCtx;
      const playTone = (freq, start, duration, vol) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
        gain.gain.setValueAtTime(0, ctx.currentTime + start);
        gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + start + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + start);
        osc.stop(ctx.currentTime + start + duration);
      };
      
      // Upbeat major arpeggio fanfare: C5, E5, G5, C6
      playTone(523.25, 0, 0.25, 0.12);
      playTone(659.25, 0.12, 0.25, 0.10);
      playTone(783.99, 0.24, 0.25, 0.08);
      playTone(1046.50, 0.36, 0.60, 0.15);
    } catch (e) {
      console.warn("Audio error:", e);
    }
  }
}

export const soundSynth = new SoundSynth();
