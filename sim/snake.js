// A snake with a continuous scaled skin: a tube mesh rebuilt each frame along the path its head has travelled.
import * as THREE from '../three.module.min.js';
import { skinTex } from './textures.js';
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
  cobra: { base: [96, 84, 52], mid: [150, 136, 92], dark: [54, 46, 28], edge: [30, 26, 16], belly: [226, 210, 150] },
  blackmamba: { base: [104, 106, 96], mid: [120, 122, 110], dark: [80, 82, 74], edge: [64, 66, 60], belly: [196, 196, 170] },
  anaconda: { base: [92, 104, 52], mid: [112, 120, 62], dark: [26, 26, 16], edge: [14, 14, 10], belly: [204, 196, 120] },
  golden: { base: [222, 170, 50], mid: [250, 210, 90], dark: [150, 96, 20], edge: [90, 56, 10], belly: [250, 236, 170] },
};
const skins = {};
const skin = n => skins[n] || (skins[n] = skinTex(PALS[n]));

function headGeo() {
  const g = new THREE.SphereGeometry(1, 30, 22), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const t = (z + 1) / 2; // 0 = back of head, 1 = snout
    x *= 1 - .45 * t * t; y *= (y > 0 ? .6 : .46) * (1 - .32 * t); z *= 1.6;
    if (y > 0) y *= 1 - .25 * Math.max(0, x * x); // flatter crown
    p.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals(); return g;
}
const HG = headGeo();
const eyeMat = new THREE.MeshPhysicalMaterial({ color: 0xd9a21b, roughness: .05, clearcoat: 1, emissive: 0x3a2400, emissiveIntensity: .5 });
const pupilMat = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: .1 });
const darkMat = new THREE.MeshStandardMaterial({ color: 0x120c06, roughness: .6 });
const tongueMat = new THREE.MeshStandardMaterial({ color: 0xb01e34, roughness: .35 });

export class Snake {
  constructor(scene, { pal = 'python', len = 3, girth = 1, hood = false, rattle = false } = {}) {
    this.scene = scene; this.len = len; this.girth = girth; this.x = 0; this.z = 0; this.yaw = 0; this.spd = 0;
    this.phase = Math.random() * 9; this.path = []; this.alive = true; this.lunge = 0;
    const s = skin(pal);
    this.mat = new THREE.MeshPhysicalMaterial({ map: s.map, normalMap: s.nor, normalScale: new THREE.Vector2(.9, .9), roughness: .45, clearcoat: .55, clearcoatRoughness: .35, envMapIntensity: 1 });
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
    const hm = new THREE.Mesh(HG, this.mat); hm.castShadow = true; h.add(hm);
    for (const sx of [-1, 1]) {
      const e = new THREE.Mesh(new THREE.SphereGeometry(.2, 16, 12), this.eyeMat || (this.eyeMat = eyeMat.clone())); e.position.set(sx * .56, .26, .72); e.scale.set(.7, 1, 1); h.add(e);
      const pu = new THREE.Mesh(new THREE.SphereGeometry(.2, 10, 8), pupilMat); pu.scale.set(.08, .85, .35); pu.position.set(sx * .69, .27, .8); h.add(pu);
      const no = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), darkMat); no.position.set(sx * .17, .2, 1.48); h.add(no);
      const lip = new THREE.Mesh(new THREE.TorusGeometry(1, .018, 4, 24, 1.15), darkMat); lip.rotation.set(0, sx > 0 ? -Math.PI / 2 : Math.PI / 2, 0);
      lip.scale.set(1.3, 1, .62); lip.position.set(sx * .02, -.08, .25); h.add(lip);
    }
    const t = this.tongue = new THREE.Group();
    const tb = new THREE.Mesh(new THREE.BoxGeometry(.06, .03, .9), tongueMat); tb.position.z = .45; t.add(tb);
    for (const sx of [-1, 1]) { const f = new THREE.Mesh(new THREE.BoxGeometry(.04, .03, .35), tongueMat); f.position.set(sx * .07, 0, 1.02); f.rotation.y = sx * .4; t.add(f); }
    t.position.set(0, -.12, 1.5); h.add(t);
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
    this.phase += dt * (1.5 + this.spd * 1.4);
  }
  steer(dt, tx, tz, speed, obstacles) {
    let d = Math.atan2(tx - this.x, tz - this.z) - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
    this.yaw += Math.max(-1, Math.min(1, d * 2)) * 2.6 * dt; this.move(dt, speed * Math.max(.3, Math.cos(d)), obstacles);
  }
  render(now, tint = null) {
    const r = this.radius(), n = this.path, spacing = Math.max(.05, r * .45);
    const rings = Math.max(4, Math.min(MAXR, Math.floor(this.len / spacing)));
    const sway = r * 1.1 * Math.min(1, this.spd / 4 + .12);
    const cx = new Float32Array(rings), cy = new Float32Array(rings), cz = new Float32Array(rings), cr = new Float32Array(rings), cd = new Float32Array(rings);
    let acc = 0, idx = 0;
    for (let k = 0; k < rings; k++) {
      const target = k * spacing + r * .9;
      while (idx < n.length - 2) { const seg = Math.hypot(n[idx + 1].x - n[idx].x, n[idx + 1].z - n[idx].z); if (acc + seg >= target) break; acc += seg; idx++; }
      const a = n[idx], b = n[Math.min(idx + 1, n.length - 1)], sl = Math.hypot(b.x - a.x, b.z - a.z) || 1, f = Math.min(1, (target - acc) / sl);
      let x = a.x + (b.x - a.x) * f, z = a.z + (b.z - a.z) * f; const tx = (a.x - b.x) / sl, tz = (a.z - b.z) / sl, u = k / (rings - 1);
      const w = Math.sin(this.phase - target * 2.2 / (r * 4 + .6)) * sway * Math.min(1, target / (r * 5)); x += -tz * w; z += tx * w;
      const taper = u < .05 ? .78 + u * 4 : 1 - Math.pow(Math.max(0, (u - .45) / .55), 1.5) * .94;
      const rr = r * taper; cx[k] = x; cz[k] = z; cr[k] = rr; cd[k] = target; cy[k] = Math.max(height(x, z), WATER - .3) + rr * .8;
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
        P[o * 3] = cx[k] + sx * c * cr[k] + ux * s * cr[k] * .85; P[o * 3 + 1] = cy[k] + uy * s * cr[k] * .85; P[o * 3 + 2] = cz[k] + sz * c * cr[k] + uz * s * cr[k] * .85;
        N[o * 3] = dx; N[o * 3 + 1] = dy; N[o * 3 + 2] = dz; U[o * 2] = a / RAD + .25; U[o * 2 + 1] = cd[k] / vs;
      }
    }
    const g = this.geo; g.setDrawRange(0, (rings - 1) * RAD * 6);
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = g.attributes.uv.needsUpdate = true;
    // head sits at the front of the body, pitched to the slope
    const hy = Math.max(height(this.x, this.z), WATER - .3), ah = height(this.x + Math.sin(this.yaw) * r * 2, this.z + Math.cos(this.yaw) * r * 2);
    const lz = this.lunge * r * 1.2;
    this.head.position.set(this.x + Math.sin(this.yaw) * (lz - r * .2), hy + r * .72 + this.lunge * r * .3, this.z + Math.cos(this.yaw) * (lz - r * .2));
    this.head.position.y += this.rise * r * 2.2;
    this.head.rotation.set(-Math.atan2(ah - hy, r * 2) * .8 - this.lunge * .25 - this.rise * .35, this.yaw, 0, 'YXZ'); this.head.scale.setScalar(r * 1.12);
    if (this.hoodG) this.hoodG.scale.setScalar(Math.max(.01, this.hood));
    if (this.rattle) { const k = rings - 1, j = Math.max(0, k - 2), dx = cx[k] - cx[j], dz = cz[k] - cz[j]; this.rattle.position.set(cx[k], cy[k] + Math.sin(now * 60) * this.hood * .03, cz[k]); this.rattle.rotation.set(0, Math.atan2(dx, dz) + Math.PI, 0); this.rattle.scale.setScalar(Math.max(.05, cr[Math.max(0, k - 3)]) * .9); this.rattle.translateZ(0); }
    this.eyeMat.color.setHex(this.cloud > .5 ? 0x9fb4c8 : 0xd9a21b);
    const tf = (now * 1.2 + this.phase * .05) % 2.2; this.tongue.visible = tf < .3; this.tongue.scale.z = Math.sin(Math.min(1, tf / .3) * Math.PI);
    if (tint) this.mat.color.copy(tint); else this.mat.color.setRGB(1, 1, 1);
  }
  dispose() { this.scene.remove(this.mesh, this.head); if (this.rattle) this.scene.remove(this.rattle); this.geo.dispose(); this.mat.dispose(); }
}
