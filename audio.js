// BORA-EXPRESS : STARLIGHT TOUR — Dynamic Synthwave & Roguelite SFX Engine

class StarlightAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.musicTimer = null;
    this.step = 0;
    this.musicState = 'normal'; // 'normal' | 'boss' | 'fever'
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) {
      this.stopMusic();
    } else {
      this.init();
      this.startMusic(this.musicState);
      this.playGem();
    }
    return this.enabled;
  }

  tone(freq, dur = 0.12, type = 'triangle', vol = 0.07, delay = 0, slideTo = null) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), now + dur);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }

  playShoot() { this.tone(640, 0.07, 'triangle', 0.05, 0, 340); }
  playHit() { this.tone(210, 0.08, 'sawtooth', 0.06, 0, 90); }
  playKill() {
    this.tone(420, 0.09, 'square', 0.05, 0, 680);
    this.tone(840, 0.1, 'triangle', 0.05, 0.04, 1080);
  }
  playDash() { this.tone(520, 0.14, 'sine', 0.09, 0, 180); }
  playPerfectDodge() {
    this.tone(784, 0.14, 'triangle', 0.1, 0, 1174);
    this.tone(1174, 0.2, 'sine', 0.08, 0.05);
  }
  playLightning() { this.tone(1200, 0.11, 'sawtooth', 0.05, 0, 320); }
  playMeteor() { this.tone(190, 0.22, 'sawtooth', 0.08, 0, 55); }
  playGem() {
    this.tone(987, 0.07, 'triangle', 0.055, 0);
    this.tone(1318, 0.11, 'triangle', 0.055, 0.045);
  }
  playHurt() {
    this.tone(220, 0.18, 'sawtooth', 0.11, 0, 75);
    this.tone(140, 0.2, 'square', 0.08, 0.06, 55);
  }
  playFever() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      this.tone(f, 0.28, 'triangle', 0.1, i * 0.05);
    });
  }
  playCardPick() {
    this.tone(587.33, 0.12, 'triangle', 0.09, 0);
    this.tone(880, 0.22, 'triangle', 0.09, 0.08);
  }
  playBossWarn() {
    this.tone(165, 0.24, 'sawtooth', 0.1, 0, 130);
    this.tone(165, 0.28, 'sawtooth', 0.1, 0.26, 110);
  }
  playVictory() {
    [261.63, 329.63, 392, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.tone(f, 0.85, 'triangle', 0.09, i * 0.08);
    });
  }

  startMusic(state = 'normal') {
    if (this.musicTimer && this.musicState === state) return;
    this.musicState = state;
    this.stopMusic();
    if (!this.enabled) return;

    const normalLead = [392, 493.88, 587.33, 783.99, 587.33, 493.88, 440, 587.33, 329.63, 392, 493.88, 659.25, 493.88, 392, 349.23, 440];
    const bossLead = [329.63, 392, 493.88, 659.25, 622.25, 493.88, 392, 329.63, 293.66, 349.23, 440, 587.33, 523.25, 440, 392, 329.63];
    const feverLead = [523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 783.99, 587.33, 783.99, 880, 1174.66, 1046.5, 880, 783.99, 659.25];
    const bass = [196, 196, 196, 196, 146.83, 146.83, 146.83, 146.83, 164.81, 164.81, 164.81, 164.81, 130.81, 130.81, 146.83, 146.83];

    const ms = state === 'fever' ? 135 : state === 'boss' ? 155 : 185;
    this.musicTimer = setInterval(() => {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const i = this.step % 16;
      const seq = this.musicState === 'fever' ? feverLead : this.musicState === 'boss' ? bossLead : normalLead;
      this.tone(seq[i], 0.12, this.musicState === 'fever' ? 'square' : 'triangle', 0.028);
      if (i % 2 === 0) this.tone(bass[i], 0.14, 'sine', 0.042);
      if (i % 4 === 0) this.tone(110, 0.06, 'sine', 0.045, 0, 42);
      this.step++;
    }, ms);
  }

  stopMusic() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

window.boraAudio = new StarlightAudio();
