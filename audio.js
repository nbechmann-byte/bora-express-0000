// BORA-EXPRESS 00:00 — Arcade Chiptune / Synthwave Audio Engine

class BoraArcadeAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.musicTimer = null;
    this.step = 0;
    this.bossMode = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) {
      this.stopMusic();
    } else {
      this.init();
      this.startMusic(this.bossMode);
      this.playCoin();
    }
    return this.enabled;
  }

  tone(freq, dur = 0.14, type = 'square', vol = 0.08, delay = 0, slideTo = null) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), now + dur);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }

  playJump() {
    this.tone(280, 0.13, 'square', 0.07, 0, 580);
  }

  playDoubleJump() {
    this.tone(440, 0.14, 'triangle', 0.09, 0, 880);
    this.tone(660, 0.12, 'sine', 0.07, 0.04, 1100);
  }

  playBounce() {
    this.tone(200, 0.22, 'sine', 0.12, 0, 740);
  }

  playPulse() {
    this.tone(720, 0.16, 'sawtooth', 0.08, 0, 190);
    this.tone(980, 0.1, 'triangle', 0.06, 0.02, 420);
  }

  playCoin() {
    this.tone(880, 0.08, 'square', 0.06, 0);
    this.tone(1318.5, 0.14, 'square', 0.06, 0.06);
  }

  playCrystal() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.tone(f, 0.2, 'triangle', 0.09, i * 0.06);
    });
  }

  playHit() {
    this.tone(180, 0.12, 'sawtooth', 0.1, 0, 70);
    this.tone(440, 0.09, 'square', 0.06, 0.03, 220);
  }

  playHurt() {
    this.tone(240, 0.18, 'sawtooth', 0.11, 0, 80);
    this.tone(150, 0.2, 'square', 0.09, 0.08, 60);
  }

  playSynthStep(idx) {
    const notes = [392, 493.88, 587.33, 783.99];
    this.tone(notes[idx % 4], 0.24, 'triangle', 0.1);
  }

  playLevelClear() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      this.tone(f, 0.26, 'square', 0.07, i * 0.08);
    });
  }

  playBossDefeat() {
    [261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.tone(f, 0.9, 'triangle', 0.09, i * 0.08);
    });
  }

  startMusic(boss = false) {
    this.bossMode = boss;
    this.stopMusic();
    if (!this.enabled) return;

    // Catchy upbeat synthwave arpeggio + bassline
    const leadNormal = [
      392, 493.88, 587.33, 783.99, 587.33, 493.88, 440, 587.33,
      329.63, 392, 493.88, 659.25, 493.88, 392, 349.23, 440
    ];
    const bassNormal = [
      196, 196, 196, 196, 146.83, 146.83, 146.83, 146.83,
      164.81, 164.81, 164.81, 164.81, 130.81, 130.81, 146.83, 146.83
    ];

    const leadBoss = [
      329.63, 392, 493.88, 659.25, 622.25, 493.88, 392, 329.63,
      293.66, 349.23, 440, 587.33, 523.25, 440, 392, 329.63
    ];
    const bassBoss = [
      164.81, 164.81, 196, 164.81, 146.83, 146.83, 164.81, 146.83,
      130.81, 130.81, 146.83, 130.81, 123.47, 123.47, 146.83, 164.81
    ];

    const intervalMs = boss ? 155 : 195;
    this.musicTimer = setInterval(() => {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const i = this.step % 16;
      const lead = this.bossMode ? leadBoss[i] : leadNormal[i];
      const bass = this.bossMode ? bassBoss[i] : bassNormal[i];

      this.tone(lead, 0.13, 'triangle', 0.032);
      if (i % 2 === 0) {
        this.tone(bass, 0.16, 'sine', 0.045);
      }
      if (i % 4 === 0) {
        // Soft kick
        this.tone(110, 0.07, 'sine', 0.05, 0, 42);
      }
      this.step++;
    }, intervalMs);
  }

  stopMusic() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

window.boraAudio = new BoraArcadeAudio();
