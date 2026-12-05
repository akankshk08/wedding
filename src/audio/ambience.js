/*
 * Generative Rajasthani-style ambience, made entirely with the Web Audio API (no files).
 *  • Tanpura drone: Pa – Sa – Sa – low Sa, plucked in a slow cycle.
 *  • Santoor-like melody: Karplus–Strong plucked strings wandering through raag Yaman
 *    (Sa Re Ga Ma♯ Pa Dha Ni), in short phrases with rests and soft double strikes.
 *  • A generated reverb tail for a palace-courtyard feel.
 */

const SA = 146.83; // D3
const YAMAN = [0, 2, 4, 6, 7, 9, 11]; // semitones from Sa
const hz = (semi, octave = 0) => SA * 2 ** (semi / 12 + octave);

function makeImpulse(ctx, seconds = 3.2) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch += 1) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i += 1) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2.6;
  }
  return buf;
}

// Karplus–Strong plucked string rendered once per pitch, then reused.
function makePluck(ctx, freq, seconds = 2.6) {
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * seconds);
  const buf = ctx.createBuffer(1, len, sr);
  const d = buf.getChannelData(0);
  const period = Math.max(2, Math.round(sr / freq));
  const ring = new Float32Array(period);
  for (let i = 0; i < period; i += 1) ring[i] = Math.random() * 2 - 1;
  let idx = 0;
  for (let i = 0; i < len; i += 1) {
    const next = (idx + 1) % period;
    const v = 0.4985 * (ring[idx] + ring[next]);
    d[i] = ring[idx];
    ring[idx] = v;
    idx = next;
  }
  return buf;
}

export class Ambience {
  constructor(volume = 0.7) {
    this.volume = volume;
    this.ctx = null;
    this.timer = 0;
    this.nextDrone = 0;
    this.droneStep = 0;
    this.nextNote = 0;
    this.degree = 0;
    this.phraseLeft = 0;
    this.plucks = new Map();
  }

  start() {
    this.wanted = true;
    if (this.ctx) return this.resume();
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return Promise.resolve();
    const ctx = new AC();
    this.ctx = ctx;

    this.master = ctx.createGain();
    this.master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    this.master.connect(comp).connect(ctx.destination);

    const reverb = ctx.createConvolver();
    reverb.buffer = makeImpulse(ctx);
    this.wet = ctx.createGain();
    this.wet.gain.value = 0.55;
    this.dry = ctx.createGain();
    this.dry.gain.value = 0.8;
    this.wet.connect(reverb).connect(this.master);
    this.dry.connect(this.master);

    for (const s of YAMAN) {
      for (const o of [1, 2]) this.plucks.set(`${s}:${o}`, makePluck(ctx, hz(s, o)));
    }
    this.plucks.set('0:3', makePluck(ctx, hz(0, 3)));

    this.nextDrone = ctx.currentTime + 0.1;
    this.nextNote = ctx.currentTime + 2.2;
    this.timer = window.setInterval(() => this.schedule(), 120);
    this.fadeTo(this.volume, 2.5);
    return ctx.resume();
  }

  out(node) {
    node.connect(this.dry);
    node.connect(this.wet);
  }

  drone(freq, t) {
    const { ctx } = this;
    const g = ctx.createGain();
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(2400, t);
    f.frequency.exponentialRampToValueAtTime(700, t + 3.5);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.09, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 4.6);
    for (const [type, detune] of [
      ['sawtooth', 0],
      ['triangle', 6],
    ]) {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = freq;
      o.detune.value = detune;
      o.connect(f);
      o.start(t);
      o.stop(t + 4.7);
    }
    f.connect(g);
    this.out(g);
  }

  pluck(key, t, gain) {
    const buf = this.plucks.get(key);
    if (!buf) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const g = this.ctx.createGain();
    g.gain.value = gain;
    const pan = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    if (pan) {
      pan.pan.value = Math.random() * 0.8 - 0.4;
      src.connect(g).connect(pan);
      this.out(pan);
    } else {
      src.connect(g);
      this.out(g);
    }
    src.start(t);
  }

  schedule() {
    const { ctx } = this;
    if (!ctx || ctx.state !== 'running') return;
    const horizon = ctx.currentTime + 0.4;
    const cycle = [hz(7, -1), hz(0), hz(0), hz(0, -1)];
    while (this.nextDrone < horizon) {
      this.drone(cycle[this.droneStep % 4], this.nextDrone);
      this.droneStep += 1;
      this.nextDrone += this.droneStep % 4 === 0 ? 1.6 : 1.1;
    }
    while (this.nextNote < horizon) {
      if (this.phraseLeft <= 0) {
        this.phraseLeft = 4 + Math.floor(Math.random() * 6);
        this.nextNote += 1.8 + Math.random() * 2.2; // breathe between phrases
        continue;
      }
      const step = [-2, -1, -1, 1, 1, 2, 0][Math.floor(Math.random() * 7)];
      this.degree = Math.max(0, Math.min(13, this.degree + step));
      const octave = this.degree >= 7 ? 2 : 1;
      const key = `${YAMAN[this.degree % 7]}:${octave}`;
      const t = this.nextNote;
      this.pluck(key, t, 0.32);
      if (Math.random() < 0.3) this.pluck(key, t + 0.11, 0.16); // santoor double strike
      this.phraseLeft -= 1;
      if (this.phraseLeft === 0 && Math.random() < 0.5) this.pluck('0:3', t + 0.5, 0.18);
      this.nextNote += [0.36, 0.36, 0.54, 0.72, 1.08][Math.floor(Math.random() * 5)];
    }
  }

  fadeTo(value, seconds = 0.8) {
    if (!this.ctx) return;
    const g = this.master.gain;
    const now = this.ctx.currentTime;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(value, now + seconds);
  }

  resume() {
    this.wanted = true;
    if (!this.ctx) return Promise.resolve();
    const ctx = this.ctx;
    this.nextDrone = Math.max(this.nextDrone, ctx.currentTime + 0.05);
    this.nextNote = Math.max(this.nextNote, ctx.currentTime + 0.6);
    return ctx.resume().then(() => this.fadeTo(this.volume, 1.2));
  }

  pause() {
    this.wanted = false;
    if (!this.ctx) return Promise.resolve();
    this.fadeTo(0, 0.5);
    // Suspend after the fade, unless music was switched back on in the meantime.
    return new Promise((r) => setTimeout(r, 520)).then(() => {
      if (this.ctx && !this.wanted) return this.ctx.suspend();
      return undefined;
    });
  }

  dispose() {
    window.clearInterval(this.timer);
    if (this.ctx) this.ctx.close();
    this.ctx = null;
  }
}
