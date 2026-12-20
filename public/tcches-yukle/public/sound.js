// Synthesized Lichess-style wooden tap sound effects via Web Audio API

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  _ensureCtx() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _tone(freq, duration, type = 'triangle', volume = 0.16, freqEnd = null) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);
    }
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  move() {
    this._tone(190, 0.065, 'triangle', 0.18, 95);
  }

  capture() {
    this._tone(260, 0.085, 'sawtooth', 0.14, 80);
    setTimeout(() => this._tone(140, 0.06, 'triangle', 0.15, 70), 20);
  }

  check() {
    this._tone(520, 0.11, 'sine', 0.18, 390);
    setTimeout(() => this._tone(660, 0.13, 'sine', 0.15, 480), 75);
  }

  castle() {
    this._tone(180, 0.055, 'triangle', 0.16, 100);
    setTimeout(() => this._tone(230, 0.065, 'triangle', 0.16, 110), 80);
  }

  gameStart() {
    this._tone(330, 0.09, 'sine', 0.14);
    setTimeout(() => this._tone(440, 0.12, 'sine', 0.14), 85);
  }

  gameEnd() {
    this._tone(440, 0.12, 'sine', 0.14);
    setTimeout(() => this._tone(349, 0.14, 'sine', 0.14), 110);
    setTimeout(() => this._tone(262, 0.22, 'sine', 0.14), 220);
  }
}

export const sound = new SoundEngine();
