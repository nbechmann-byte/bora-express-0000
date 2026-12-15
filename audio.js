// Web Audio Synthesizer for BORA-EXPRESS 00:00
// Produces dream-pop ambient pads, gentle chimes, UI feedback & Paris synth notes

class BoraAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.ambientTimer = null;
    this.chordIndex = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) {
      this.stopAmbient();
    } else {
      this.init();
      this.startAmbient();
      this.playClick();
    }
    return this.enabled;
  }

  playTone(freq, duration = 0.25, type = 'sine', volume = 0.12, delay = 0) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  playClick() {
    this.playTone(660, 0.08, 'triangle', 0.07);
  }

  playClue() {
    this.playTone(523.25, 0.16, 'sine', 0.1, 0);
    this.playTone(659.25, 0.18, 'sine', 0.1, 0.08);
    this.playTone(783.99, 0.26, 'triangle', 0.09, 0.16);
  }

  playError() {
    this.playTone(220, 0.16, 'sawtooth', 0.07, 0);
    this.playTone(185, 0.22, 'sawtooth', 0.07, 0.11);
  }

  playSuccess() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.35, 'triangle', 0.11, i * 0.09);
    });
  }

  playFinale() {
    const chord = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 1046.5];
    chord.forEach((n, i) => {
      this.playTone(n, 1.2, 'sine', 0.09, i * 0.07);
    });
  }

  playSynthPad(index) {
    // Dreamy pentatonic frequencies for Wagon 3 (Paris)
    const freqs = [392.0, 493.88, 587.33, 783.99]; // G4, B4, D5, G5
    this.playTone(freqs[index] || 440, 0.38, 'triangle', 0.15);
  }

  startAmbient() {
    if (!this.enabled || this.ambientTimer) return;
    const chords = [
      [196.0, 246.94, 293.66], // G maj
      [164.81, 246.94, 293.66], // Em7
      [130.81, 196.0, 246.94], // Cmaj7
      [146.83, 220.0, 293.66]  // D sus
    ];

    const playNextChord = () => {
      if (!this.enabled) return;
      const notes = chords[this.chordIndex % chords.length];
      notes.forEach((f) => this.playTone(f, 3.6, 'sine', 0.022));
      this.chordIndex++;
    };

    playNextChord();
    this.ambientTimer = setInterval(playNextChord, 4200);
  }

  stopAmbient() {
    if (this.ambientTimer) {
      clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
  }
}

window.boraAudio = new BoraAudio();
