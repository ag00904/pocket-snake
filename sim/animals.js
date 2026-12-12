// Seven species: five prey (mouse, frog, rabbit, quail, deer) and two predators (fox, eagle), with simple behaviour AI.
import * as THREE from '../three.module.min.js';
import { furTex } from './textures.js';
import { height, landPoint, HALF, rnd } from './world.js';
import { clone as skClone } from './lib/SkeletonUtils.js';
import * as PREY from './prey.js';

const fur = furTex();
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, map: fur, roughness: .88, ...o });
const EYE = new THREE.MeshPhysicalMaterial({ color: 0x080808, roughness: .05, clearcoat: 1 });
const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 14).rotateX(Math.PI / 2);
const sph = r => new THREE.SphereGeometry(r, 18, 12);
const cone = (r, h) => new THREE.ConeGeometry(r, h, 10).rotateX(Math.PI / 2);
function add(g, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.scale.set(sx, sy, sz); g.add(m); return m;
}
function leg(g, mat, x, y, z, len, r) {
  const p = new THREE.Group(); p.position.set(x, y, z);
  p.add(new THREE.Mesh(new THREE.CylinderGeometry(r, r * .65, len, 7).translate(0, -len / 2, 0), mat));
  g.add(p); (g.legs || (g.legs = [])).push(p); return p;
}
const eyes = (g, x, y, z, r) => { for (const s of [-1, 1]) add(g, sph(r), EYE, s * x, y, z); };

function mouse() {
  const g = new THREE.Group(), b = M(0x6c6258), p = M(0xd9a3a0, { side: THREE.DoubleSide });
  add(g, cap(.07, .12), b, 0, .08, 0); add(g, sph(.058), b, 0, .1, .13, 0, 0, 0, 1, .9, 1.25); add(g, cone(.03, .07), b, 0, .095, .2);
  add(g, sph(.012), EYE, 0, .1, .235);
  for (const s of [-1, 1]) add(g, new THREE.CircleGeometry(.032, 12), p, s * .045, .155, .1, 0, s * .5, 0);
  eyes(g, .033, .12, .17, .012);
  add(g, new THREE.CylinderGeometry(.008, .003, .24, 5), p, 0, .05, -.2, 1.35);
  for (const [x, z] of [[-.04, .07], [.04, .07], [-.045, -.06], [.045, -.06]]) leg(g, p, x, .05, z, .05, .012);
  return g;
}
function rabbit() {
  const g = new THREE.Group(), b = M(0x8a7258), l = M(0xd8c8b0), p = M(0xc9a090, { side: THREE.DoubleSide });
  add(g, cap(.12, .16), b, 0, .17, 0, -.2); add(g, sph(.13), b, 0, .15, -.1); add(g, sph(.09), b, 0, .3, .17, 0, 0, 0, 1, 1, 1.15);
  add(g, sph(.06), l, 0, .12, .1, 0, 0, 0, 1, .7, 1.4);
  for (const s of [-1, 1]) { add(g, new THREE.CapsuleGeometry(.028, .15, 4, 8), b, s * .035, .44, .13, -.2, 0, s * .15, 1, 1, .5); add(g, new THREE.CapsuleGeometry(.018, .12, 4, 8), p, s * .036, .44, .136, -.2, 0, s * .15, 1, 1, .3); }
  eyes(g, .052, .33, .23, .016); add(g, sph(.012), M(0x6b3b3b), 0, .29, .27);
  add(g, sph(.045), l, 0, .2, -.23);
  for (const [x, z, h] of [[-.05, .12, .1], [.05, .12, .1], [-.08, -.12, .09], [.08, -.12, .09]]) leg(g, b, x, h, z, h, .022);
  return g;
}
function frog() {
  const g = new THREE.Group(), b = M(0x4f7a2b, { roughness: .4 }), l = M(0xc8c890, { roughness: .5 }), y = M(0xd8c040, { roughness: .2 });
  add(g, sph(.1), b, 0, .07, 0, 0, 0, 0, 1, .55, 1.2); add(g, sph(.08), l, 0, .05, .02, 0, 0, 0, 1, .4, 1.1);
  for (const s of [-1, 1]) { add(g, sph(.032), y, s * .05, .125, .07); add(g, sph(.016), EYE, s * .062, .135, .09); }
  for (const s of [-1, 1]) { add(g, cap(.024, .1), b, s * .09, .035, -.07, 0, s * .5, 0); add(g, cap(.018, .08), b, s * .11, .02, -.01, 0, -s * .3, 0); }
  for (const s of [-1, 1]) leg(g, b, s * .06, .05, .09, .05, .012);
  return g;
}
function quail() {
  const g = new THREE.Group(), b = M(0x7a5a3a), l = M(0xcab08a), d = M(0x2a2018);
  add(g, sph(.1), b, 0, .15, 0, 0, 0, 0, 1, .9, 1.3); add(g, sph(.08), l, 0, .12, .04, 0, 0, 0, 1, .8, 1.2);
  add(g, sph(.055), b, 0, .25, .11); add(g, cone(.016, .045), d, 0, .245, .17); eyes(g, .035, .26, .14, .01);
  add(g, new THREE.BoxGeometry(.012, .06, .03), d, 0, .31, .1, -.4);
  add(g, new THREE.BoxGeometry(.1, .02, .09), b, 0, .17, -.15, .3);
  g.wings = [];
  for (const s of [-1, 1]) { const p = new THREE.Group(); p.position.set(s * .08, .17, 0); add(p, sph(.08), b, s * .04, 0, 0, 0, 0, 0, .5, .25, 1.1); g.add(p); g.wings.push(p); }
  for (const x of [-.03, .03]) leg(g, M(0xc89060), x, .07, 0, .07, .006);
  return g;
}
function deer(i) {
  const g = new THREE.Group(), b = M(0x8b5a2b), l = M(0xdcc6a2), k = M(0x1a120a), a = M(0xd8ccb0);
  add(g, cap(.27, .72), b, 0, 1.05, 0); add(g, sph(.25), l, 0, .93, .05, 0, 0, 0, .85, .55, 1.6);
  add(g, cap(.1, .42), b, 0, 1.4, .55, -.95); add(g, cap(.09, .2), b, 0, 1.68, .76, .45);
  add(g, sph(.045), k, 0, 1.6, .93); eyes(g, .075, 1.73, .78, .022);
  for (const s of [-1, 1]) add(g, sph(.07), b, s * .1, 1.84, .7, 0, 0, s * .5, .45, 1, .25);
  if (i % 2 === 0) for (const s of [-1, 1]) {
    add(g, new THREE.CylinderGeometry(.018, .025, .45, 6), a, s * .08, 2, .7, -.2, 0, s * .45);
    add(g, new THREE.CylinderGeometry(.012, .018, .22, 6), a, s * .17, 2.1, .78, .6, 0, s * .2);
    add(g, new THREE.CylinderGeometry(.012, .018, .2, 6), a, s * .2, 2.22, .62, -.5, 0, s * .1);
  }
  add(g, sph(.07), l, 0, 1.2, -.6, 0, 0, 0, 1, 1.3, .7);
  for (const [x, z] of [[-.16, .4], [.16, .4], [-.16, -.42], [.16, -.42]]) { const p = leg(g, b, x, .98, z, .95, .045); add(p, new THREE.CylinderGeometry(.04, .04, .06, 6), k, 0, -.95, 0); }
  return g;
}
function fox() {
  const g = new THREE.Group(), o = M(0xc0602a), w = M(0xefe6da), d = M(0x24170e);
  add(g, cap(.14, .44), o, 0, .42, 0); add(g, sph(.13), w, 0, .4, .26, 0, 0, 0, .9, 1, 1);
  add(g, sph(.11), o, 0, .55, .42, 0, 0, 0, 1, .9, 1.1); add(g, cone(.065, .17), o, 0, .52, .57); add(g, cone(.04, .1), w, 0, .49, .58);
  add(g, sph(.022), d, 0, .53, .655); eyes(g, .05, .58, .5, .016);
  for (const s of [-1, 1]) { add(g, new THREE.ConeGeometry(.05, .13, 8), o, s * .065, .68, .4); add(g, new THREE.ConeGeometry(.03, .08, 8), d, s * .065, .71, .405); }
  add(g, cap(.085, .38), o, 0, .38, -.5, .55); add(g, sph(.075), w, 0, .24, -.74);
  for (const [x, z] of [[-.08, .2], [.08, .2], [-.08, -.2], [.08, -.2]]) leg(g, d, x, .33, z, .33, .03);
  return g;
}
function eagle() {
  const g = new THREE.Group(), b = M(0x3a2716), w = M(0xf2efe6), y = M(0xe8b020, { roughness: .4, map: null });
  add(g, cap(.14, .36), b, 0, 0, 0); add(g, sph(.11), w, 0, .05, .33); add(g, cone(.04, .12), y, 0, .02, .46); eyes(g, .06, .08, .39, .015);
  add(g, new THREE.BoxGeometry(.32, .02, .3), w, 0, 0, -.38);
  g.wings = [];
  for (const s of [-1, 1]) {
    const p = new THREE.Group(); p.position.set(s * .12, .04, 0);
    add(p, new THREE.BoxGeometry(1.1, .035, .46), b, s * .55, 0, 0); add(p, new THREE.BoxGeometry(.45, .025, .34), M(0x1f150c), s * 1.3, 0, -.03);
    g.add(p); g.wings.push(p);
  }
  for (const x of [-.06, .06]) add(g, new THREE.CylinderGeometry(.02, .015, .14, 6), y, x, -.14, .05);
  return g;
}

export const SPECIES = {
  mouse: { n: 24, size: .3, spd: 4.8, flee: 8, grow: .3, food: 10, min: 0, kind: 'prey', build: PREY.mouse, label: 'mouse' },
  frog: { n: 14, size: .3, spd: 3.6, flee: 6, grow: .3, food: 10, min: 0, kind: 'prey', shore: true, hop: .5, build: PREY.frog, label: 'frog' },
  rabbit: { n: 16, size: .5, spd: 8, flee: 12, grow: .6, food: 20, min: 0, kind: 'prey', hop: .6, build: PREY.rabbit, label: 'rabbit' },
  rat: { n: 14, size: .45, spd: 5.6, flee: 9, grow: .4, food: 15, min: 0, kind: 'prey', build: PREY.rat, label: 'field rat' },
  babbler: { n: 14, size: .3, spd: 5, flee: 7, grow: .3, food: 9, min: 0, kind: 'prey', fly: true, build: PREY.babbler, label: 'jungle babbler' },
  quail: { n: 14, size: .35, spd: 6, flee: 9, grow: .4, food: 14, min: 0, kind: 'prey', fly: true, build: PREY.quail, label: 'quail' },
  deer: { n: 9, size: 1.2, spd: 9.5, flee: 22, grow: 2, food: 55, min: 2, kind: 'prey', build: deer, label: 'deer' },
  fox: { n: 5, size: .8, spd: 7.8, hp: 3, kind: 'pred', build: fox, label: 'fox', dmg: 14, huntRank: 1, fearRank: 4 },
  mongoose: { n: 4, size: .7, spd: 8.6, hp: 3, kind: 'pred', build: PREY.mongoose, label: 'mongoose', dmg: 12, huntRank: 3, fearRank: 9 },
  wolf: { n: 3, size: 1, spd: 9, hp: 4, kind: 'pred', build: fox, label: 'wolf', dmg: 22, huntRank: 2, fearRank: 5 },
  eagle: { n: 2, size: 1, spd: 15, hp: 2, kind: 'pred', air: true, build: PREY.serpentEagle, label: 'serpent eagle', dmg: 18, huntRank: 1 },
};

export class Fauna {
  constructor(scene) {
    this.scene = scene; this.list = [];
    for (const k in SPECIES) {
      const S = SPECIES[k];
      for (let i = 0; i < S.n; i++) {
        const g = S.build(i); g.traverse(o => { if (o.isMesh) o.castShadow = k === 'deer' || k === 'fox' || k === 'eagle' || k === 'rabbit'; });
        scene.add(g); this.list.push({ i, k, S, g, x: 0, z: 0, y: 0, dir: rnd(0, 6.28), v: 0, ph: rnd(0, 9), idle: 0, st: 'roam', t: rnd(2, 6), hp: S.hp || 1, air: 0 });
      }
    }
  }
  spawn(a, px, pz, near = 40) {
    for (let k = 0; k < 60; k++) {
      const hs = this.hot && this.hot[a.k], hp = hs && k < 30 && Math.random() < hs.p ? hs.at[Math.random() * hs.at.length | 0] : null; // favourite places
      const pt = a.S.shore ? landPoint(.05, 2.2, .8, hp, hp ? hp.r : 0) : landPoint(a.S.air ? 1.1 : 1.1, a.S.air ? 45 : 16, a.S.air ? 9 : .9, hp, hp ? hp.r : 0); if (!pt) continue;
      if (hp && Math.hypot(pt[0] - px, pt[1] - pz) < near * .4) continue;
      if (!hp && Math.hypot(pt[0] - px, pt[1] - pz) < near) continue;
      a.x = pt[0]; a.z = pt[1]; a.y = 0; a.hp = a.S.hp || 1; a.st = 'roam'; a.dead = false; a.held = 0; a.aw = 0; a.wind = 0; a.air = 0; a.t = rnd(3, 8);
      if (a.S.air) { a.cx = a.x; a.cz = a.z; a.ang = rnd(0, 6.28); a.y = 26; }
      return;
    }
  }
  spawnAll(px, pz) { for (const a of this.list) this.spawn(a, px, pz, 30); }
  hit(a) {
    a.hp--; a.t = 9; a.st = a.S.air ? 'climb' : 'flee';
    if (a.hp <= 0) { a.dead = true; a.respawn = 45; if (a.model && a.act.death) { a.dying = 2.5; this.play(a, 'death', true); } else a.g.visible = false; }
  }
  // Swap code-built animals for Quaternius animated models (CC0) once they have loaded.
  useModels(G) {
    if (G.eagle) G.eagle.scene.traverse(o => { if (o.isMesh) for (const m of [].concat(o.material)) { const c = { Wings: 0x3a2716, Head: 0xf2efe6, Beak: 0xe8b020, Claws: 0xe8b020 }[m.name]; if (c !== undefined) m.color.setHex(c); } });
    const SPEC = { deer: { f: ['deer', 'stag'], h: 1.55 }, fox: { f: ['fox'], h: .62 }, wolf: { f: ['wolf'], h: .95 } }; // the eagle is our own crested serpent eagle
    const box = new THREE.Box3(), sz = new THREE.Vector3();
    for (const a of this.list) {
      const sp = SPEC[a.k]; if (!sp) continue; const gl = G[sp.f[a.i % sp.f.length]]; if (!gl) continue;
      const obj = skClone(gl.scene); obj.updateMatrixWorld(true); box.setFromObject(obj); box.getSize(sz);
      const sc = sp.span ? sp.span / Math.max(sz.x, sz.z) : (sp.h * (a.i % 2 && a.k === 'deer' ? 1 : 1.12)) / sz.y;
      obj.scale.setScalar(sc); obj.position.set(-(box.min.x + box.max.x) / 2 * sc, -box.min.y * sc - (sp.span ? sz.y * sc / 2 : 0), -(box.min.z + box.max.z) / 2 * sc);
      obj.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
      const holder = new THREE.Group(); holder.add(obj); holder.visible = a.g.visible;
      this.scene.remove(a.g); this.scene.add(holder); a.g = holder; a.model = true;
      a.mixer = new THREE.AnimationMixer(obj); const clips = gl.animations;
      const find = (...ns) => { for (const n of ns) { const c = clips.find(c => c.name.split('|').pop().toLowerCase() === n.toLowerCase()); if (c) return a.mixer.clipAction(c); } return null; };
      a.act = { idle: find('Idle', 'Idle_2'), walk: find('Walk'), run: find('Gallop', 'Run'), eat: find('Eating'), death: find('Death'), attack: find('Attack', 'Attack_Headbutt'), fly: find('Flying') };
      a.cur = null; a.mixer.setTime(Math.random() * 3); this.play(a, a.S.air ? 'fly' : 'idle');
    }
  }
  play(a, name, once = false) {
    if (a.cur === name) return; const next = a.act[name] || a.act.idle || a.act.fly; if (!next) return;
    next.reset(); if (once) { next.setLoop(THREE.LoopOnce, 1); next.clampWhenFinished = true; } next.fadeIn(.25).play();
    if (a.curAct && a.curAct !== next) a.curAct.fadeOut(.25); a.curAct = next; a.cur = name;
  }
  // ctx: {px,pz,rank,player,targets:[{x,z,alive,kind}],take(t,a),hurt(d,a)}
  update(dt, now, ctx) {
    this.px = ctx.px; this.pz = ctx.pz;
    for (const a of this.list) {
      if (a.dead) { if (a.dying > 0) { a.dying -= dt; a.mixer.update(dt); if (a.dying <= 0) a.g.visible = false; } a.respawn -= dt; if (a.respawn < 0) { this.spawn(a, ctx.px, ctx.pz, 70); a.g.visible = true; if (a.model) { a.cur = null; this.play(a, a.S.air ? 'fly' : 'idle'); } } continue; }
      if (a.held > 0) { this.pose(a, 0, dt, now); continue; } // being constricted: the game moves it
      const S = a.S, dpx = a.x - ctx.px, dpz = a.z - ctx.pz, dp = Math.hypot(dpx, dpz);
      if (dp > 170 && !S.air) { if (dp > 230) this.spawn(a, ctx.px, ctx.pz, 60); a.g.visible = false; continue; }
      a.g.visible = dp < (S.kind === 'pred' ? 140 : a.k === 'deer' ? 110 : 45) * (this.vis || 1); let sp = 0;
      if (S.kind === 'prey') {
        // awareness: sight in a wide forward cone, hearing scaled by how noisy the snake is (ctx.noise 0..1.5)
        const facing = (-dpx * Math.sin(a.dir) - dpz * Math.cos(a.dir)) / (dp || 1), range = S.flee * 1.7 * ctx.noise * (facing > -.35 ? 1 : .5);
        if (dp < range) a.aw = Math.min(1.3, (a.aw || 0) + dt * (1.8 - dp / range) * 1.4); else a.aw = Math.max(0, (a.aw || 0) - dt * .35);
        if (dp < S.flee * .3 * Math.max(.35, ctx.noise)) a.aw = 1.3;
        const flee = a.aw >= 1 && (ctx.rank >= S.min || a.k !== 'deer' || dp < 8);
        if (flee && !a.fled) { ctx.onCall && ctx.onCall(a.k, a); for (const b of this.list) if (b !== a && b.k === a.k && !b.dead && Math.abs(b.x - a.x) < 14 && Math.hypot(b.x - a.x, b.z - a.z) < 14) b.aw = Math.max(b.aw || 0, .85); } // alarm call warns the others
        a.fled = flee; a.alert = !flee && a.aw > .45;
        if (flee) { a.dir = Math.atan2(dpx, dpz) + Math.sin(now * 3 + a.ph) * .5; sp = S.spd; if (S.fly && dp < 5 && a.air <= 0) a.air = 2.6; }
        else if (a.alert) { let d = Math.atan2(-dpx, -dpz) - a.dir; d = Math.atan2(Math.sin(d), Math.cos(d)); a.dir += d * Math.min(1, dt * 3); sp = 0; a.eating = false; } // freeze and stare
        else { a.idle -= dt; if (a.idle < 0) { a.idle = rnd(1, 4); a.dir += rnd(-1.5, 1.5); a.v = Math.random() < .45 ? 0 : S.spd * .22; a.eating = Math.random() < .5; } sp = a.v; }
        if (a.air > 0) { a.air -= dt; sp = 10; }
        this.walk(a, sp, dt, S.shore);
        a.y = a.air > 0 ? Math.min(4, a.y + dt * 6) : Math.max(0, a.y - dt * 5);
      } else if (!S.air) {
        const big = ctx.rank >= S.fearRank && dp < 12;
        if (a.st === 'roam') {
          a.idle -= dt; if (a.idle < 0) { a.idle = rnd(1, 3); a.dir += rnd(-1.2, 1.2); a.v = rnd(0, 2.2); } sp = a.v;
          a.t -= dt; if (a.t < 0) { a.t = 2; a.tg = this.pick(a, ctx, 50, 26); if (a.tg) a.st = 'hunt'; }
        } else if (a.st === 'hunt') {
          const t = a.tg; if (!t || !t.alive) a.st = 'roam';
          else {
            const dd = Math.hypot(t.x - a.x, t.z - a.z), pr = t.kind === 'player' ? ctx.player.radius() : 0;
            a.dir = Math.atan2(t.x - a.x, t.z - a.z);
            if (a.wind > 0) { a.wind -= dt; sp = 0; if (a.wind <= 0) { if (dd < 2.2 + pr) { t.kind === 'player' ? ctx.hurt(S.dmg, a) : ctx.take(t, a); a.atk = .8; } a.st = 'flee'; a.t = dd < 2.2 + pr ? 6 : 2.5; } } // the bite lands only if you stayed in reach
            else if (dd < 2.6 + pr) { a.wind = .55; ctx.onTelegraph && ctx.onTelegraph(a); }
            else sp = S.spd;
          }
        } else { a.dir = Math.atan2(dpx, dpz); sp = S.spd; a.t -= dt; if (a.t < 0) a.st = 'roam'; }
        if (big) { a.st = 'flee'; a.t = 5; }
        this.walk(a, sp, dt);
      } else { // eagle
        const gy = height(a.x, a.z);
        if (a.st === 'roam') {
          a.cx += (ctx.px - a.cx) * dt * .02; a.cz += (ctx.pz - a.cz) * dt * .02; a.ang += dt * .35;
          const tx = a.cx + Math.cos(a.ang) * 28, tz = a.cz + Math.sin(a.ang) * 28; a.dir = Math.atan2(tx - a.x, tz - a.z);
          a.x += (tx - a.x) * Math.min(1, dt * 1.5); a.z += (tz - a.z) * Math.min(1, dt * 1.5); a.y += (Math.max(gy, 0) + 26 - a.y) * dt;
          a.t -= dt; if (a.t < 0) { a.t = 4; const t = this.pick(a, ctx, 60, 60, true); if (t && Math.random() < .5) { a.tg = t; a.st = 'dive'; ctx.onCall && ctx.onCall('eagle', a); } }
        } else if (a.st === 'dive') {
          const t = a.tg; if (!t || !t.alive) { a.st = 'climb'; a.t = 4; }
          else {
            const ty = Math.max(height(t.x, t.z), 0) + .4, dx = t.x - a.x, dz = t.z - a.z, dy = ty - a.y, d = Math.hypot(dx, dy, dz) || 1;
            a.x += dx / d * S.spd * dt; a.z += dz / d * S.spd * dt; a.y += dy / d * S.spd * dt; a.dir = Math.atan2(dx, dz);
            if (d < 1.3) { t.kind === 'player' ? ctx.hurt(S.dmg, a) : ctx.take(t, a); a.st = 'climb'; a.t = 6; }
          }
        } else { a.y += dt * 6; a.x += Math.sin(a.dir) * 10 * dt; a.z += Math.cos(a.dir) * 10 * dt; a.t -= dt; if (a.t < 0 || a.y > Math.max(gy, 0) + 30) { a.st = 'roam'; a.cx = a.x; a.cz = a.z; a.t = rnd(6, 12); } }
        a.g.visible = true;
      }
      this.pose(a, sp, dt, now);
    }
  }
  pick(a, ctx, range, playerRange, air = false) {
    let best = null, bd = 1e9;
    for (const t of ctx.targets) { if (!t.alive) continue; const d = Math.hypot(t.x - a.x, t.z - a.z); if (d < range && d < bd) { best = t; bd = d; } }
    const pl = ctx.player, d = Math.hypot(pl.x - a.x, pl.z - a.z);
    if (!ctx.hidden && (ctx.rank - (ctx.shedding ? 1 : 0) <= a.S.huntRank || (air && ctx.exposed && ctx.rank <= 3)) && d < playerRange && d < bd) best = { get x() { return pl.x; }, get z() { return pl.z; }, alive: true, kind: 'player' };
    return best;
  }
  walk(a, sp, dt, shore = false) {
    const nx = a.x + Math.sin(a.dir) * sp * dt, nz = a.z + Math.cos(a.dir) * sp * dt, nh = height(nx, nz);
    if ((!shore && nh < .6 && a.air <= 0) || nh > 22 || Math.abs(nx) > HALF * .86 || Math.abs(nz) > HALF * .86) a.dir += Math.PI * rnd(.6, 1.4);
    else { a.x = nx; a.z = nz; }
    a.mov = sp;
  }
  pose(a, sp, dt, now) {
    const g = a.g, S = a.S;
    g.scale.y = a.wind > 0 ? .8 : a.held > 0 ? 1 + Math.sin(now * 40) * .08 : 1; // crouch before a bite; struggle when held
    a.ph += dt * (sp * 2.2 + 1);
    if (S.air) { g.position.set(a.x, a.y, a.z); g.rotation.set(a.st === 'dive' ? .5 : 0, a.dir, Math.sin(now * .8) * .15); }
    else {
      const gy = height(a.x, a.z), hop = S.hop && sp > .5 ? Math.abs(Math.sin(a.ph * 1.5)) * S.hop * S.size : 0;
      g.position.set(a.x, Math.max(gy, -.1) + hop + a.y, a.z); g.rotation.set(0, a.dir, 0);
    }
    if (g.anim) { g.anim(a, sp, dt, now); return; }
    if (a.model) {
      if (a.atk > 0) { a.atk -= dt; this.play(a, 'attack'); }
      else if (S.air) this.play(a, 'fly');
      else this.play(a, sp > 5 ? 'run' : sp > .4 ? 'walk' : a.eating && a.act.eat ? 'eat' : 'idle');
      if (a.act.run) a.act.run.timeScale = Math.max(.8, sp / 8); if (a.act.walk) a.act.walk.timeScale = Math.max(.6, sp / 2);
      if (S.air && a.act.fly) a.act.fly.timeScale = a.st === 'dive' ? .4 : a.st === 'climb' ? 1.6 : .8;
      if (g.visible && Math.hypot(a.x - this.px, a.z - this.pz) < 90) a.mixer.update(dt);
      return;
    }
    if (g.legs) g.legs.forEach((l, i) => l.rotation.x = sp > .5 ? Math.sin(a.ph * 2 + (i % 2 ? 0 : Math.PI) + (i > 1 ? Math.PI / 2 : 0)) * .7 : 0);
    if (g.wings) {
      const fl = a.k === 'eagle' ? (a.st === 'dive' ? .9 : a.st === 'climb' ? Math.sin(now * 9) * .7 : Math.sin(now * 2) * .12) : a.air > 0 ? Math.sin(now * 30) * .9 : 0;
      g.wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * fl * (a.k === 'eagle' && a.st === 'dive' ? -1 : 1));
    }
  }
}
