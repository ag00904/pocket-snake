// A snake with a continuous scaled skin: a tube mesh rebuilt each frame along the path its head has travelled.
import * as THREE from '../three.module.min.js';
import { skinTex } from './textures.js';
import { mergeGeometries } from './lib/BufferGeometryUtils.js';
import { height, WATER, HALF, slopeAt } from './world.js';

const RAD = 14, MAXR = 220;
export const PALS = {
  python: { base: [168, 132, 74], mid: [130, 100, 56], dark: [70, 48, 24], edge: [26, 18, 10], belly: [226, 212, 172] },
  mate: { base: [120, 128, 72], mid: [92, 104, 56], dark: [44, 56, 28], edge: [18, 22, 12], belly: [218, 216, 172] },
  baby: { base: [196, 160, 96], mid: [160, 124, 70], dark: [96, 66, 34], edge: [44, 30, 16], belly: [234, 224, 190] },
  emerald: { base: [40, 150, 70], mid: [60, 176, 90], dark: [236, 240, 220], edge: [20, 80, 40], belly: [214, 226, 120] },
  coral: { base: [200, 40, 32], mid: [236, 200, 60], dark: [20, 16, 14], edge: [240, 214, 80], belly: [230, 200, 150] },
  albino: { base: [246, 236, 214], mid: [250, 244, 230], dark: [236, 190, 70], edge: [214, 160, 50], belly: [252, 248, 238] },
  mamba: { base: [52, 54, 50], mid: [70, 72, 66], dark: [28, 28, 26], edge: [14, 14, 12], belly: [150, 150, 130] },
  rattler: { base: [176, 148, 104], mid: [206, 182, 136], dark: [104, 78, 50], edge: [52, 38, 24], belly: [232, 220, 190] },
  cobra: { base: [78, 72, 42], mid: [200, 188, 128], dark: [40, 36, 22], edge: [24, 22, 14], belly: [222, 208, 150], bands: 9 },
  blackmamba: { base: [104, 106, 96], mid: [120, 122, 110], dark: [80, 82, 74], edge: [64, 66, 60], belly: [196, 196, 170] },
  anaconda: { base: [92, 104, 52], mid: [112, 120, 62], dark: [26, 26, 16], edge: [14, 14, 10], belly: [204, 196, 120] },
  ratsnake: { base: [138, 118, 66], mid: [168, 148, 88], dark: [58, 48, 28], edge: [34, 28, 18], belly: [232, 216, 160] },
  golden: { base: [222, 170, 50], mid: [250, 210, 90], dark: [150, 96, 20], edge: [90, 56, 10], belly: [250, 236, 170] },
};
const skins = {};
const skin = n => skins[n] || (skins[n] = skinTex(PALS[n]));

// Head shapes from real anatomy: vipers have broad triangular heads (venom muscles behind the eyes), cobras long oval
// heads, mambas narrow coffin-shaped heads with round pupils, pythons rounded heads with heat pits along the lips,
// and anacondas flat heads with the eyes and nostrils on top for lurking in water.
export const HEADS = {
  python: { w: 1, taper: .45, len: 1.5, h: .58, hb: .44, brow: .5, eye: [.62, .3, .5], er: .2, pupil: 'slit', eyeC: 0xc98a1c, pits: 'labial', neck: .74, tongue: 0x2a1418 },
  rattler: { w: 1.3, taper: .66, len: 1.3, h: .52, hb: .42, brow: 1, eye: [.66, .32, .45], er: .17, pupil: 'slit', eyeC: 0xb5743a, pits: 'viper', neck: .5, tongue: 0x141010, fangs: 1.4 },
  cobra: { w: .86, taper: .32, len: 1.6, h: .56, hb: .44, brow: .3, eye: [.6, .32, .55], er: .21, pupil: 'round', eyeC: 0x2b1d10, neck: .94, tongue: 0x141010, fangs: .7 },
  mamba: { w: .78, taper: .28, len: 1.85, h: .5, hb: .4, brow: .7, eye: [.6, .33, .58], er: .2, pupil: 'round', eyeC: 0x1d1913, neck: .88, tongue: 0x1a1214, fangs: .8 },
  anaconda: { w: 1.12, taper: .4, len: 1.6, h: .42, hb: .36, brow: .2, eye: [.5, .62, .5], er: .16, pupil: 'slit', eyeC: 0xa98a3a, neck: .84, tongue: 0x22161a, nosTop: true },
};
// maps a point on the unit sphere onto the head surface (z forward; t = 0 back of skull, 1 snout tip)
function deform(H, x, y, z, lower = false) {
  const t = (z + 1) / 2;
  let wid = H.w * (1 - H.taper * t * t); if (H.taper > .5) wid *= 1 + .16 * Math.max(0, .45 - t); // viper jaw bulge
  x *= wid;
  if (!lower) { if (y > 0) { y *= H.h * (1 - .3 * t) * (1 - .22 * Math.min(1, (x / wid) ** 2)); y += H.brow * .07 * Math.exp(-(((t - .55) / .12) ** 2)) * Math.min(1, Math.abs(x / wid) * 1.6); } else y *= .06; }
  else y = Math.min(0, y) * H.hb * (1 - .38 * t);
  return [x, y, z * H.len];
}
const geoCache = {};
function headGeos(id) {
  if (geoCache[id]) return geoCache[id];
  const H = HEADS[id], up = new THREE.SphereGeometry(1, 34, 24), lo = new THREE.SphereGeometry(1, 30, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
  for (const [g, lower] of [[up, false], [lo, true]]) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, ...deform(H, p.getX(i), p.getY(i), p.getZ(i), lower)); g.computeVertexNormals(); }
  lo.translate(0, 0, H.len * .95); // the jaw hinges at the back of the skull
  return geoCache[id] = { up, lo, H };
}
const surf = (H, x, y, z) => { const l = Math.hypot(x, y, z); return deform(H, x / l, y / l, z / l); };
const eyeMat = new THREE.MeshPhysicalMaterial({ color: 0xd9a21b, roughness: .05, clearcoat: 1, emissive: 0x3a2400, emissiveIntensity: .35 });
const pupilMat = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: .1 });
const darkMat = new THREE.MeshStandardMaterial({ color: 0x120c06, roughness: .6 });
const mouthMat = new THREE.MeshStandardMaterial({ color: 0xb8606a, roughness: .5, side: THREE.DoubleSide });
const fangMat = new THREE.MeshStandardMaterial({ color: 0xf4f0e6, roughness: .3 });

export class Snake {
  constructor(scene, { pal = 'python', len = 3, girth = 1, hood = false, rattle = false, head = 'python', lite = false } = {}) {
    this.scene = scene; this.len = len; this.girth = girth; this.x = 0; this.z = 0; this.yaw = 0; this.spd = 0;
    this.phase = Math.random() * 9; this.path = []; this.alive = true; this.lunge = 0;
    const s = skin(pal);
    this.mat = new THREE.MeshPhysicalMaterial({ map: s.map, normalMap: s.nor, normalScale: new THREE.Vector2(.9, .9), roughness: .42, clearcoat: .6, clearcoatRoughness: .3, envMapIntensity: 1, iridescence: head === 'python' || head === 'anaconda' ? .35 : .12, iridescenceIOR: 1.6 });
    const nv = MAXR * (RAD + 1);
    this.P = new Float32Array(nv * 3); this.N = new Float32Array(nv * 3); this.U = new Float32Array(nv * 2);
    const idx = [];
    for (let r = 0; r < MAXR - 1; r++) for (let a = 0; a < RAD; a++) { const i = r * (RAD + 1) + a, j = i + RAD + 1; idx.push(i, j, i + 1, i + 1, j, j + 1); }
    const g = new THREE.BufferGeometry(); g.setIndex(idx);
    g.setAttribute('position', new THREE.BufferAttribute(this.P, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('normal', new THREE.BufferAttribute(this.N, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('uv', new THREE.BufferAttribute(this.U, 2).setUsage(THREE.DynamicDrawUsage));
    this.geo = g; this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true;
    // head
    const h = this.head = new THREE.Group();
    const G = headGeos(HEADS[head] ? head : 'python'), H = this.H = G.H;
    const hm = new THREE.Mesh(G.up, this.mat); hm.castShadow = true; h.add(hm);
    this.jaw = new THREE.Group(); this.jaw.position.z = -H.len * .95; h.add(this.jaw);
    const jm = new THREE.Mesh(G.lo, this.mat); jm.castShadow = true; this.jaw.add(jm);
    const mouth = new THREE.Mesh(new THREE.CircleGeometry(1, 24), mouthMat); mouth.rotation.x = -Math.PI / 2; mouth.scale.set(H.w * .5, H.len * .72, 1); mouth.position.set(0, -.015, H.len * .92); this.jaw.add(mouth);
    if (!lite) { const palate = new THREE.Mesh(new THREE.CircleGeometry(1, 24), mouthMat); palate.rotation.x = Math.PI / 2; palate.scale.set(H.w * .5, H.len * .72, 1); palate.position.y = -.07; h.add(palate); }
    this.eyeMat = eyeMat.clone(); this.eyeMat.color.setHex(H.eyeC); this.eyeC = H.eyeC;
    const tm = new THREE.MeshStandardMaterial({ color: H.tongue, roughness: .35 });
    for (const sx of [-1, 1]) {
      const [ex, ey, ez] = surf(H, sx * H.eye[0], H.eye[1], H.eye[2]);
      const e = new THREE.Mesh(new THREE.SphereGeometry(H.er * .78, 18, 12), this.eyeMat); e.position.set(ex * .9, ey * .9, ez); e.scale.set(.75, .95, 1); h.add(e);
      const pu = new THREE.Mesh(new THREE.SphereGeometry(H.er, 12, 8), pupilMat);
      if (H.pupil === 'slit') pu.scale.set(.12, .8, .2); else pu.scale.set(.38, .45, .2);
      pu.scale.multiplyScalar(.78); pu.position.set(ex * .9 + sx * H.er * .5, ey * .9, ez + H.er * .15); pu.rotation.y = sx * .9; h.add(pu);
      if (!lite) { const [nx, ny, nz] = surf(H, sx * .2, H.nosTop ? .6 : .35, .95); const no = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), darkMat); no.position.set(nx, ny * .95, nz); h.add(no); }
      if (!lite) { if (H.pits === 'viper') { const [px, py, pz] = surf(H, sx * .66, .12, .78); const pt = new THREE.Mesh(new THREE.SphereGeometry(.055, 8, 6), darkMat); pt.position.set(px * .98, py, pz); h.add(pt); } }
      if (!lite) { if (H.pits === 'labial') for (let k = 0; k < 4; k++) { const [px, py, pz] = surf(H, sx * .9, .03, .25 + k * .16); const pt = new THREE.Mesh(new THREE.SphereGeometry(.038, 6, 5), darkMat); pt.scale.set(.5, 1, 1.4); pt.position.set(px * .99, py + .01, pz); h.add(pt); } }
      if (!lite) { if (H.fangs) { const f = new THREE.Mesh(new THREE.ConeGeometry(.045, .22 * H.fangs, 8), fangMat); f.rotation.x = Math.PI; const [fx, , fz] = surf(H, sx * .22, -.1, .88); f.position.set(fx, -.11 * H.fangs, fz); h.add(f); (this.fangs = this.fangs || []).push(f); } }
    }
    const t = this.tongue = new THREE.Group();
    { const parts = [new THREE.BoxGeometry(.06, .03, .9).translate(0, 0, .45)]; for (const sx of [-1, 1]) { const f = new THREE.BoxGeometry(.04, .03, .35); f.rotateY(sx * .4); f.translate(sx * .07, 0, 1.02); parts.push(f); } t.add(new THREE.Mesh(mergeGeometries(parts), tm)); } // forked tongue as one draw
    t.position.set(0, -.05, H.len * .85); h.add(t);
    this.gape = 0; this.bulges = []; this.lastNow = 0; this.coil = 0; this.coilT = 0; this.mode = 'slither';
    if (hood) { // cobra hood: two flaps behind the head that spread when displaying
      this.hoodG = new THREE.Group(); for (const sx of [-1, 1]) { const f = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), this.mat); f.scale.set(.75, .18, 1.05); f.position.set(sx * .62, -.05, -.95); f.rotation.z = sx * -.35; this.hoodG.add(f); }
      this.hoodG.scale.setScalar(.01); h.add(this.hoodG);
    }
    if (rattle) { this.rattle = new THREE.Group(); const rm = new THREE.MeshStandardMaterial({ color: 0xcdb88a, roughness: .5 }); for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), rm); c.scale.set(.9 - i * .14, .6 - i * .08, .7); c.position.z = -i * .95; this.rattle.add(c); } scene.add(this.rattle); }
    this.hood = 0; this.rise = 0; this.cloud = 0;
    scene.add(this.mesh, h);
  }
  // a pale, translucent copy of the current body, left behind after shedding
  shedCopy() {
    const g = new THREE.BufferGeometry(); g.setIndex(this.geo.index.clone());
    for (const k of ['position', 'normal', 'uv']) g.setAttribute(k, this.geo.attributes[k].clone());
    g.setDrawRange(0, this.geo.drawRange.count);
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: this.mat.map, color: 0xf4ecd8, transparent: true, opacity: .55, roughness: .8, side: THREE.DoubleSide, depthWrite: false }));
    m.frustumCulled = false; this.scene.add(m); return m;
  }
  // a lump that travels down the body after a meal, sized to the prey
  swallow(size) { this.bulges.push({ d: this.radius() * 1.2, s: Math.max(.15, Math.min(1, size)), life: 1 }); this.gape = 1; }
  radius() { return (.13 + Math.sqrt(this.len) * .075) * this.girth; }
  place(x, z, yaw = 0) {
    this.x = x; this.z = z; this.yaw = yaw; this.path = [];
    for (let i = 0; i < 80; i++) this.path.push({ x: x - Math.sin(yaw) * i * .12, z: z - Math.cos(yaw) * i * .12 });
  }
  // speed smoothing, obstacle sliding, world bounds and steep slopes
  move(dt, target, obstacles) {
    this.spd += (target - this.spd) * Math.min(1, dt * 4);
    const r = this.radius(), ox = this.x, oz = this.z;
    this.x += Math.sin(this.yaw) * this.spd * dt; this.z += Math.cos(this.yaw) * this.spd * dt;
    for (const o of obstacles) {
      const dx = this.x - o.x, dz = this.z - o.z, rr = o.r + r * .8;
      if (Math.abs(dx) < rr && Math.abs(dz) < rr && dx * dx + dz * dz < rr * rr) { const d = Math.hypot(dx, dz) || 1; this.x = o.x + dx / d * rr; this.z = o.z + dz / d * rr; }
    }
    const lim = HALF * .9; this.x = Math.max(-lim, Math.min(lim, this.x)); this.z = Math.max(-lim, Math.min(lim, this.z));
    if (slopeAt(this.x, this.z) > 2.2 && height(this.x, this.z) > height(ox, oz)) { this.x = ox; this.z = oz; this.spd *= .5; }
    const l = this.path[0];
    if (Math.hypot(this.x - l.x, this.z - l.z) > .1) { this.path.unshift({ x: this.x, z: this.z }); const need = ((this.len + 2) / .1 + 20) | 0; if (this.path.length > need) this.path.length = need; }
    this.phase += dt * (1.5 + this.spd * 1.4) * (this.mode === 'swim' ? 1.35 : this.mode === 'creep' ? .5 : 1);
  }
  steer(dt, tx, tz, speed, obstacles) {
    let d = Math.atan2(tx - this.x, tz - this.z) - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
    this.yaw += Math.max(-1, Math.min(1, d * 2)) * 2.6 * dt; this.move(dt, speed * Math.max(.3, Math.cos(d)), obstacles);
  }
  render(now, tint = null) {
    const r = this.radius(), n = this.path, spacing = Math.max(.05, r * .45);
    const rings = Math.max(4, Math.min(MAXR, Math.floor(this.len / spacing)));
    const dt = Math.min(.1, Math.max(0, now - this.lastNow)); this.lastNow = now;
    for (let i = this.bulges.length - 1; i >= 0; i--) { const b = this.bulges[i]; if (b.d < this.len * .45) b.d += dt * (.5 + r); else b.life -= dt / 30; if (b.life <= 0) this.bulges.splice(i, 1); }
    this.gape = Math.max(0, this.gape - dt * 1.6);
    const sway = r * 1.1 * Math.min(1, this.spd / 4 + .12);
    // locomotion style: amplitude and wavelength of the body wave (slither, slow creep, swim, sidewind on sand, climb)
    const md = this.mode, ampK = { slither: 1, creep: .12, swim: 1.45, sidewind: 1.7, climb: .55 }[md] ?? 1, wlK = { slither: 1, creep: 1.6, swim: 1.15, sidewind: .85, climb: .6 }[md] ?? 1;
    this.coil += (this.coilT - this.coil) * Math.min(1, dt * 2.2);
    const coilA = this.coil, a0 = r * 1.5, bsp = 2 * r * 1.1 / (2 * Math.PI);
    const cx = new Float32Array(rings), cy = new Float32Array(rings), cz = new Float32Array(rings), cr = new Float32Array(rings), cd = new Float32Array(rings);
    let acc = 0, idx = 0;
    for (let k = 0; k < rings; k++) {
      const target = k * spacing + r * .9;
      while (idx < n.length - 2) { const seg = Math.hypot(n[idx + 1].x - n[idx].x, n[idx + 1].z - n[idx].z); if (acc + seg >= target) break; acc += seg; idx++; }
      const a = n[idx], b = n[Math.min(idx + 1, n.length - 1)], sl = Math.hypot(b.x - a.x, b.z - a.z) || 1, f = Math.min(1, (target - acc) / sl);
      let x = a.x + (b.x - a.x) * f, z = a.z + (b.z - a.z) * f; const tx = (a.x - b.x) / sl, tz = (a.z - b.z) / sl, u = k / (rings - 1);
      const wp = this.phase - target * 2.2 / ((r * 4 + .6) * wlK), w = Math.sin(wp) * sway * ampK * Math.min(1, target / (r * 5)); x += -tz * w; z += tx * w;
      const lift = md === 'sidewind' ? Math.max(0, Math.sin(wp + 1.57)) * r * 1.1 * Math.min(1, this.spd / 3) : 0;
      if (coilA > .01) { const th = (-a0 + Math.sqrt(a0 * a0 + 2 * bsp * target)) / bsp, rho = a0 + bsp * th, an = this.yaw + Math.PI + th; x += (this.x + Math.sin(an) * rho - x) * coilA; z += (this.z + Math.cos(an) * rho - z) * coilA; }
      const nk = this.H.neck, taper = u < .07 ? nk + (1 - nk) * (u / .07) : 1 - Math.pow(Math.max(0, (u - .45) / .55), 1.5) * .94;
      let bulge = 1; for (const b of this.bulges) bulge += b.s * b.life * .9 * Math.exp(-(((target - b.d) / (r * 2.4)) ** 2));
      const rr = r * taper * bulge; cx[k] = x; cz[k] = z; cr[k] = rr; cd[k] = target; const gh = height(x, z); cy[k] = (gh < WATER - rr * .6 ? WATER - rr * .2 + Math.sin(this.phase * .7 + k * .3) * rr * .08 : gh + rr * .56) + lift;
    }
    const P = this.P, N = this.N, U = this.U, vs = r * 7.5;
    for (let k = 0; k < rings; k++) {
      const k0 = Math.max(0, k - 1), k1 = Math.min(rings - 1, k + 1);
      let tx = cx[k1] - cx[k0], ty = cy[k1] - cy[k0], tz = cz[k1] - cz[k0]; const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
      let sx = -tz, sz = tx; const sl = Math.hypot(sx, sz) || 1; sx /= sl; sz /= sl;
      const ux = -sz * ty, uy = sz * tx - sx * tz, uz = sx * ty; // side x tangent
      for (let a = 0; a <= RAD; a++) {
        const an = a / RAD * Math.PI * 2, c = Math.cos(an), s = Math.sin(an), o = (k * (RAD + 1) + a);
        const dx = sx * c + ux * s, dy = uy * s, dz = sz * c + uz * s;
        const vy = s > 0 ? .85 : .55, wx = 1 + (s < 0 ? .06 : 0);
        P[o * 3] = cx[k] + sx * c * cr[k] * wx + ux * s * cr[k] * vy; P[o * 3 + 1] = cy[k] + uy * s * cr[k] * vy; P[o * 3 + 2] = cz[k] + sz * c * cr[k] * wx + uz * s * cr[k] * vy;
        N[o * 3] = dx; N[o * 3 + 1] = dy; N[o * 3 + 2] = dz; U[o * 2] = a / RAD + .25; U[o * 2 + 1] = cd[k] / vs;
      }
    }
    const g = this.geo; g.setDrawRange(0, (rings - 1) * RAD * 6);
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = g.attributes.uv.needsUpdate = true;
    // head sits at the front of the body, pitched to the slope
    const g0 = height(this.x, this.z), hy = g0 < WATER - r * .6 ? WATER - r * .3 : Math.max(g0, WATER - .3), ah = height(this.x + Math.sin(this.yaw) * r * 2, this.z + Math.cos(this.yaw) * r * 2);
    const lz = this.lunge * r * 1.2;
    this.head.position.set(this.x + Math.sin(this.yaw) * (lz - r * .2), hy + r * .55 + this.lunge * r * .3, this.z + Math.cos(this.yaw) * (lz - r * .2));
    this.head.position.y += this.rise * r * 2.2 + this.coil * r * .9;
    this.head.rotation.set(-Math.atan2(ah - hy, r * 2) * .8 - this.lunge * .25 - this.rise * .35, this.yaw, 0, 'YXZ'); this.head.scale.setScalar(r * 1.12);
    if (this.hoodG) this.hoodG.scale.setScalar(Math.max(.01, this.hood));
    if (this.rattle) { const k = rings - 1, j = Math.max(0, k - 2), dx = cx[k] - cx[j], dz = cz[k] - cz[j]; this.rattle.position.set(cx[k], cy[k] + Math.sin(now * 60) * this.hood * .03, cz[k]); this.rattle.rotation.set(0, Math.atan2(dx, dz) + Math.PI, 0); this.rattle.scale.setScalar(Math.max(.05, cr[Math.max(0, k - 3)]) * .9); this.rattle.translateZ(0); }
    this.eyeMat.color.setHex(this.cloud > .5 ? 0x9fb4c8 : this.eyeC);
    this.jaw.rotation.x = Math.max(this.lunge * .7, this.gape * .8); if (this.fangs) for (const f of this.fangs) f.visible = this.jaw.rotation.x > .12;
    const tf = (now * 1.2 + this.phase * .05) % 2.2; this.tongue.visible = tf < .3; this.tongue.scale.z = Math.sin(Math.min(1, tf / .3) * Math.PI);
    if (tint) this.mat.color.copy(tint); else this.mat.color.setRGB(1, 1, 1);
  }
  dispose() { this.scene.remove(this.mesh, this.head); if (this.rattle) this.scene.remove(this.rattle); this.geo.dispose(); this.mat.dispose(); }
}
