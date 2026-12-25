// STARLIGHT SPIRITS — Cozy RPG Town & Turn-Based Battle Web Audio Engine

class SpiritRPGAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.timer = null;
    this.mode = 'town'; // 'town' | 'battle'
    this.step = 0;
  }

  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) {
      this.stopMusic();
    } else {
      this.init();
      this.startMusic(this.mode);
      this.playClick();
    }
    return this.enabled;
  }

  tone(freq, dur = 0.2, type = 'sine', vol = 0.07, delay = 0, slide = null) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, slide), now + dur);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.04);
  }

  playClick() { this.tone(660, 0.07, 'triangle', 0.06); }
  playHeal() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, 0.24, 'sine', 0.08, i * 0.08));
  }
  playHit() { this.tone(240, 0.12, 'sawtooth', 0.08, 0, 95); }
  playCrit() {
    this.tone(587.33, 0.1, 'triangle', 0.1, 0, 880);
    this.tone(880, 0.18, 'triangle', 0.09, 0.05, 1174);
  }
  playCapture() {
    [523.25, 659.25, 783.99, 987.77, 1046.5].forEach((f, i) => this.tone(f, 0.3, 'triangle', 0.09, i * 0.09));
  }
  playLevelUp() {
    [440, 554.37, 659.25, 880].forEach((f, i) => this.tone(f, 0.28, 'square', 0.06, i * 0.07));
  }
  playEncore() {
    [392, 493.88, 587.33, 783.99, 987.77, 1174.66].forEach((f, i) => this.tone(f, 0.5, 'triangle', 0.09, i * 0.06));
  }
  playError() { this.tone(200, 0.18, 'sawtooth', 0.07, 0, 120); }

  startMusic(mode = 'town') {
    if (this.timer && this.mode === mode) return;
    this.mode = mode;
    this.stopMusic();
    if (!this.enabled) return;

    if (mode === 'town') {
      // Cozy lo-fi chill RPG town melody
      const chords = [
        [261.63, 329.63, 392.0, 493.88],
        [220.0, 261.63, 329.63, 392.0],
        [174.61, 220.0, 261.63, 329.63],
        [196.0, 246.94, 293.66, 392.0]
      ];
      this.timer = setInterval(() => {
        if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
        const c = chords[Math.floor(this.step / 4) % chords.length];
        const note = c[this.step % 4];
        this.tone(note, 0.75, 'sine', 0.025);
        if (this.step % 4 === 0) this.tone(c[0] * 0.5, 1.4, 'sine', 0.022);
        this.step++;
      }, 420);
    } else {
      // Energetic turn-based RPG battle theme
      const lead = [392, 493.88, 587.33, 783.99, 659.25, 587.33, 493.88, 587.33];
      this.timer = setInterval(() => {
        if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
        const i = this.step % lead.length;
        this.tone(lead[i], 0.14, 'triangle', 0.032);
        if (i % 2 === 0) this.tone(196, 0.16, 'sine', 0.036);
        this.step++;
      }, 190);
    }
  }

  stopMusic() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
}

window.rpgAudio = new SpiritRPGAudio();
