(() => {
  const AudioSys = {
    ctx: null,
    muted: false,
    master: null,

    unlock() {
      if (this.ctx) {
        if (this.ctx.state === "suspended") this.ctx.resume();
        return;
      }
      const Ctx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new Ctx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.22;
      this.master.connect(this.ctx.destination);
    },

    setMuted(muted) {
      this.muted = muted;
      if (this.master) this.master.gain.value = muted ? 0 : 0.22;
    },

    env(gain, now, a, d, peak) {
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + a);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + a + d);
    },

    tone(freq, dur, type, peak, slide) {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slide) osc.frequency.exponentialRampToValueAtTime(slide, now + dur);
      this.env(gain, now, 0.008, dur, peak);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(now);
      osc.stop(now + dur + 0.03);
    },

    noise(dur, peak, hp) {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime;
      const len = Math.floor(this.ctx.sampleRate * dur);
      const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = this.ctx.createBufferSource();
      src.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = hp;
      const gain = this.ctx.createGain();
      this.env(gain, now, 0.004, dur, peak);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      src.start(now);
    },

    flick(power) {
      this.noise(0.08, 0.28 + power * 0.22, 500);
      this.tone(160 + power * 80, 0.1, "square", 0.16, 70);
    },

    miss() {
      this.tone(220, 0.08, "triangle", 0.08, 140);
    },

    clink(speed) {
      const f = 780 + Math.min(speed, 18) * 40 + Math.random() * 80;
      this.tone(f, 0.07, "triangle", 0.08 + Math.min(speed, 12) * 0.01, f * 1.4);
      this.tone(f * 2.1, 0.04, "sine", 0.04);
    },

    thud() {
      this.tone(90, 0.12, "sine", 0.2, 45);
      this.noise(0.08, 0.18, 180);
    },

    fall() {
      this.tone(180, 0.16, "sawtooth", 0.08, 70);
      this.noise(0.12, 0.16, 300);
    },

    combo(n) {
      this.tone(420 + n * 40, 0.12, "square", 0.1, 640 + n * 50);
    },

    clear() {
      [523, 659, 784, 1046].forEach((f, i) => {
        setTimeout(() => this.tone(f, 0.16, "triangle", 0.12), i * 90);
      });
    },

    fail() {
      this.tone(196, 0.18, "square", 0.1, 110);
      setTimeout(() => this.tone(146, 0.22, "square", 0.1, 90), 120);
    },
  };

  window.AudioSys = AudioSys;
})();
