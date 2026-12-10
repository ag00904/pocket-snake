// Living soundscape synthesised with Web Audio (no audio files): ambience that follows time of day, region and
// weather, scale-sliding sounds driven by the snake's speed and surface, and spatial animal calls.
export class Soundscape {
  constructor(ac) {
    this.ac = ac; const n = ac.sampleRate * 2, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
    let last = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; last = (last + .02 * w) / 1.02; d[i] = w * .5 + last * 3; }
    this.noise = b; this.out = ac.createGain(); this.out.gain.value = .9; this.out.connect(ac.destination);
    this.loops = {}; this.t = 0; this.nextBird = 1; this.nextFrog = 1; this.nextCricket = .5;
    // continuous beds: wind, insects (cicadas), stream, rain, scale sliding
    this.bed('wind', 'lowpass', 500, .6, 0);
    this.bed('cicada', 'bandpass', 4600, 12, 0, 90);
    this.bed('stream', 'bandpass', 1400, .7, 0);
    this.bed('rain', 'highpass', 1800, .5, 0);
    this.bed('slide', 'bandpass', 2500, 1.4, 0);
  }
  bed(name, type, freq, q, vol, amHz = 0) {
    const ac = this.ac, src = ac.createBufferSource(); src.buffer = this.noise; src.loop = true; src.playbackRate.value = .9 + Math.random() * .2;
    const f = ac.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ac.createGain(); g.gain.value = vol; src.connect(f); f.connect(g);
    if (amHz) { // amplitude-modulated buzz for cicadas
      const am = ac.createGain(), lfo = ac.createOscillator(), depth = ac.createGain(); lfo.frequency.value = amHz; depth.gain.value = .5; am.gain.value = .5;
      lfo.connect(depth).connect(am.gain); lfo.start(); g.connect(am).connect(this.out);
    } else g.connect(this.out);
    src.start(); this.loops[name] = { g, f };
  }
  set(name, vol, freq) { const l = this.loops[name], t = this.ac.currentTime; l.g.gain.setTargetAtTime(vol, t, .4); if (freq) l.f.frequency.setTargetAtTime(freq, t, .2); }
  // a short tonal call; pan in -1..1, vol 0..1
  tone(f1, f2, dur, { type = 'sine', vol = .1, pan = 0, at = 0, vib = 0 } = {}) {
    const ac = this.ac, t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null;
    o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
    if (vib) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = vib; lg.gain.value = f1 * .04; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + dur + .02); }
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.02, dur / 4)); g.gain.exponentialRampToValueAtTime(.0008, t + dur);
    o.connect(g); if (p) { p.pan.value = Math.max(-1, Math.min(1, pan)); g.connect(p).connect(this.out); } else g.connect(this.out);
    o.start(t); o.stop(t + dur + .03);
  }
  // animal calls, placed by distance and direction from the listener
  call(kind, dist = 10, pan = 0) {
    const v = Math.max(0, 1 - dist / 60), o = { pan };
    if (v <= 0) return;
    if (kind === 'mouse' || kind === 'rat') { for (let i = 0; i < 3; i++) this.tone(4200 + Math.random() * 900, 5200, .06, { ...o, vol: .05 * v, at: i * .09, type: 'triangle' }); }
    if (kind === 'rabbit') this.tone(1800, 900, .12, { ...o, vol: .05 * v, type: 'triangle' });
    if (kind === 'babbler') { for (let i = 0; i < 6; i++) this.tone(2200 + Math.random() * 900, 1500 + Math.random() * 600, .07, { ...o, vol: .06 * v, at: i * .08 + Math.random() * .03, type: 'sawtooth' }); }
    if (kind === 'rat') { for (let i = 0; i < 2; i++) this.tone(3200, 4100, .09, { ...o, vol: .06 * v, at: i * .12, type: 'triangle' }); }
    if (kind === 'quail' || kind === 'bird') { this.tone(2400, 3600, .1, { ...o, vol: .07 * v }); this.tone(3600, 2200, .14, { ...o, vol: .07 * v, at: .12 }); this.tone(2600, 3900, .18, { ...o, vol: .06 * v, at: .3 }); }
    if (kind === 'frog') for (let i = 0; i < 2; i++) this.tone(320, 260, .09, { ...o, vol: .09 * v, at: i * .13, type: 'square', vib: 40 });
    if (kind === 'deer') this.tone(700, 380, .3, { ...o, vol: .1 * v, type: 'sawtooth' });
    if (kind === 'fox' || kind === 'mongoose') { for (let i = 0; i < 4; i++) this.tone(1400, 1900, .05, { ...o, vol: .07 * v, at: i * .07, type: 'square' }); }
    if (kind === 'wolf') this.tone(380, 520, 1.6, { ...o, vol: .1 * v, vib: 5 });
    if (kind === 'eagle') { this.tone(2900, 1700, .5, { ...o, vol: .12 * v, vib: 12 }); this.tone(2700, 1500, .4, { ...o, vol: .1 * v, at: .55, vib: 12 }); }
  }
  // env: { tod 0..1, biome 0 forest 1 desert 2 savanna 3 wetland, speed, surface 'grass'|'sand'|'water'|'rock', water 0..1 nearness, rain 0..1, height }
  update(dt, env) {
    this.t += dt; const sun = Math.sin(env.tod * Math.PI * 2 - Math.PI / 2), day = Math.max(0, Math.min(1, sun * 3 + .3)), night = 1 - day;
    this.set('wind', .05 + Math.min(.12, Math.max(0, env.height) * .006) + env.rain * .05 + (env.biome === 1 ? .04 : 0), 380 + env.rain * 300);
    this.set('cicada', (env.biome === 1 ? .015 : .05) * (night * .9 + (day > .5 && env.biome !== 1 ? .3 : 0)) * (1 - env.rain * .8));
    this.set('stream', .1 * env.water);
    this.set('rain', .14 * env.rain);
    const sp = Math.min(1, env.speed / 9), surf = { grass: [2600, 1], sand: [5200, 1.2], water: [900, 1.3], rock: [3400, .7] }[env.surface] || [2600, 1];
    this.set('slide', sp * .075 * surf[1], surf[0] * (.8 + sp * .4));
    // scheduled wildlife: birds by day, frogs and crickets at night (more in the wetlands)
    this.nextBird -= dt; if (this.nextBird < 0) { this.nextBird = 1.5 + Math.random() * 4 / Math.max(.2, day); if (day > .3 && env.rain < .5 && env.biome !== 1) this.call('bird', 15 + Math.random() * 35, Math.random() * 2 - 1); }
    this.nextFrog -= dt; if (this.nextFrog < 0) { this.nextFrog = .6 + Math.random() * 2.5; if ((night > .4 || env.rain > .3) && (env.biome === 3 || env.water > .2)) this.call('frog', 8 + Math.random() * 30, Math.random() * 2 - 1); }
    this.nextCricket -= dt; if (this.nextCricket < 0) { this.nextCricket = .25 + Math.random() * .4; if (night > .5 && env.rain < .3) this.tone(4800, 4700, .05, { vol: .012, pan: Math.random() * 2 - 1, type: 'triangle' }); }
  }
}
