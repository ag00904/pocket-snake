// Small prey built in code with organic shapes and countershading (darker back, pale belly), each with its own animation.
import * as THREE from '../three.module.min.js';
import { furTex } from './textures.js';
import { mergeGeometries } from './lib/BufferGeometryUtils.js';

// Merge every group's mesh children into one vertex-coloured mesh, so a whole animal costs a handful of draw calls
// (moving parts stay in their own pivot groups and keep animating).
const bakedMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .65, side: THREE.DoubleSide });
function bake(root) {
  const groups = []; root.traverse(o => { if (o.children.some(c => c.isMesh)) groups.push(o); });
  for (const grp of groups) {
    const meshes = grp.children.filter(c => c.isMesh); if (meshes.length < 2) continue;
    const geos = meshes.map(m => {
      m.updateMatrix(); let g = m.geometry.clone().applyMatrix4(m.matrix); if (g.index) g = g.toNonIndexed();
      const n = g.attributes.position.count, mat = m.material;
      if (!g.attributes.color || !mat.vertexColors) { const c = mat.color, col = new Float32Array(n * 3); for (let i = 0; i < n; i++) col.set([c.r, c.g, c.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); }
      for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(k)) g.deleteAttribute(k);
      return g;
    });
    const merged = new THREE.Mesh(mergeGeometries(geos), bakedMat); merged.castShadow = true;
    meshes.forEach(m => grp.remove(m)); grp.add(merged);
  }
  return root;
}

const fur = furTex();
const furMat = () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 });
const plain = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .6, ...o });
const EYE = new THREE.MeshPhysicalMaterial({ color: 0x0b0806, roughness: .05, clearcoat: 1 });
const PINK = plain(0xe3a3a0, { side: THREE.DoubleSide });
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

// a smooth body along z (t = 0 rear, 1 front) with radius rf(t), countershaded from top colour to belly colour
function blob(len, rf, top, bot, { sy = 1, sx = 1, seg = 24 } = {}) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * .7)); g.rotateX(Math.PI / 2);
  const p = g.attributes.position, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = (z + 1) / 2, r = rf(t);
    p.setXYZ(i, x * r * sx, y * r * sy, z * len / 2);
    const k = Math.min(1, Math.max(0, (y + .35) / .8)); col.set(lerp3(bot, top, k * k * (3 - 2 * k)), i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}
const mesh = (g, geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m; };
const pivot = (g, x, y, z) => { const p = new THREE.Group(); p.position.set(x, y, z); g.add(p); return p; };
function whiskers(g, x, y, z, len) {
  const v = []; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) v.push(x * s, y, z, x * s + s * len, y + (i - 1) * len * .25, z - len * .3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.add(new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .55 })));
}
const eye = (g, x, y, z, r) => { for (const s of [-1, 1]) mesh(g, new THREE.SphereGeometry(r, 12, 10), EYE, x * s, y, z); };

export function mouse(o = {}) {
  const g = new THREE.Group(), m = furMat(), top = o.top || [.42, .35, .28], bot = o.bot || [.88, .82, .72];
  const body = mesh(g, blob(.19, t => .056 * Math.pow(Math.sin(Math.PI * (t * .88 + .06)), .7) * (1.12 - .3 * t), top, bot, { sy: .85 }), m, 0, .055, 0);
  const head = g.head = pivot(g, 0, .07, .095);
  mesh(head, blob(.1, t => .042 * (1 - .82 * Math.pow(t, 1.5)), top, bot), m, 0, 0, .03);
  mesh(head, new THREE.SphereGeometry(.009, 8, 6), PINK, 0, -.002, .08);
  eye(head, .022, .015, .045, .009);
  for (const s of [-1, 1]) { const e = mesh(head, new THREE.CircleGeometry(.027, 16), new THREE.MeshStandardMaterial({ vertexColors: false, color: 0x6e5d4e, side: THREE.DoubleSide, map: fur }), s * .026, .035, .012); e.rotation.y = s * .5; const i = mesh(head, new THREE.CircleGeometry(.019, 14), PINK, s * .0262, .035, .014); i.rotation.y = s * .5; }
  whiskers(head, .012, 0, .07, .05);
  const tail = g.tail = pivot(g, 0, .05, -.09);
  mesh(tail, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -.025, -.09), new THREE.Vector3(.02, -.035, -.18), new THREE.Vector3(-.01, -.03, -.26)]), 16, .006, 5), PINK);
  for (const [x, z] of [[-.03, .06], [.03, .06], [-.035, -.05], [.035, -.05]]) mesh(g, new THREE.SphereGeometry(.012, 8, 6), PINK, x, .008, z).scale.set(.8, .5, 1.4);
  g.anim = (a, sp, dt, now) => {
    const mv = sp > .5; body.position.y = .055 + (mv ? Math.abs(Math.sin(a.ph * 4)) * .012 : Math.sin(now * 6) * .002);
    tail.rotation.y = Math.sin(now * (mv ? 9 : 2) + a.ph) * (mv ? .45 : .2);
    head.rotation.x = mv ? 0 : Math.sin(now * 3 + a.ph) * .08; head.position.z = .095 + Math.sin(now * 25) * .002;
  };
  return bake(g);
}

export function rabbit() {
  const g = new THREE.Group(), m = furMat(), top = [.5, .4, .3], bot = [.92, .88, .82];
  const bodyG = g.bodyG = pivot(g, 0, .14, 0);
  mesh(bodyG, blob(.32, t => .125 * (1 - .4 * t) + .025 * Math.sin(Math.PI * t), top, bot, { sy: .92 }), m, 0, 0, -.01).rotation.x = -.2;
  for (const s of [-1, 1]) mesh(bodyG, blob(.15, t => .07 * Math.sin(Math.PI * t), top, bot), m, s * .07, -.04, -.08);
  const head = g.head = pivot(bodyG, 0, .11, .14);
  mesh(head, blob(.14, t => .06 * (1 - .5 * Math.pow(t, 1.4)), top, bot), m, 0, 0, .03);
  mesh(head, new THREE.SphereGeometry(.011, 8, 6), PINK, 0, -.008, .1);
  for (const s of [-1, 1]) mesh(head, new THREE.SphereGeometry(.018, 12, 10), new THREE.MeshPhysicalMaterial({ color: 0x24140a, roughness: .05, clearcoat: 1 }), s * .045, .018, .05);
  whiskers(head, .015, -.01, .09, .06);
  g.ears = [];
  for (const s of [-1, 1]) {
    const p = pivot(head, s * .028, .045, .0); p.rotation.z = s * -.15;
    const e = mesh(p, blob(.17, t => .028 * Math.pow(Math.sin(Math.PI * t), .6), top, top, { sx: .42 }), m, 0, .08, 0); e.rotation.x = -Math.PI / 2;
    const i = mesh(p, blob(.14, t => .02 * Math.pow(Math.sin(Math.PI * t), .6), [.9, .62, .6], [.9, .62, .6], { sx: .3 }), plain(0xe8a8a0), 0, .08, .009); i.rotation.x = -Math.PI / 2;
    g.ears.push(p);
  }
  mesh(bodyG, new THREE.SphereGeometry(.04, 12, 10), plain(0xf6f2ea, { map: fur }), 0, .04, -.17);
  g.hind = []; for (const s of [-1, 1]) { const p = pivot(bodyG, s * .07, -.08, -.06); mesh(p, blob(.13, t => .022, top, bot), m, 0, -.05, .04); g.hind.push(p); }
  g.front = []; for (const s of [-1, 1]) { const p = pivot(bodyG, s * .04, -.05, .09); mesh(p, blob(.08, t => .014, bot, bot), m, 0, -.04, 0).rotation.x = Math.PI / 2; g.front.push(p); }
  g.anim = (a, sp, dt, now) => {
    const mv = sp > .5, h = mv ? Math.sin(a.ph * 1.5 * 2) : 0;
    bodyG.rotation.x = mv ? -h * .25 : Math.sin(now * 1.5) * .02;
    g.hind.forEach(p => p.rotation.x = mv ? Math.max(0, h) * .9 : 0); g.front.forEach(p => p.rotation.x = mv ? -h * .6 : 0);
    g.ears.forEach((p, i) => p.rotation.x = mv ? -.7 - h * .2 : Math.sin(now * (1.3 + i * .4) + a.ph) * .25 - .1);
    head.position.z = .14 + (mv ? 0 : Math.sin(now * 22) * .003);
  };
  return bake(g);
}

export function frog() {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .35 }), top = [.28, .45, .16], bot = [.88, .86, .62];
  const body = g.bodyG = pivot(g, 0, .035, 0);
  mesh(body, blob(.13, t => .05 * (.62 + .5 * Math.sin(Math.PI * t * .86)), top, bot, { sy: .55 }), m, 0, 0, 0);
  const spot = plain(0x203a12, { roughness: .4 }); for (const [x, z] of [[-.02, -.02], [.022, -.01], [0, .02], [-.025, .025], [.018, -.04]]) mesh(body, new THREE.SphereGeometry(.009, 8, 6), spot, x, .024, z).scale.set(1, .25, 1.2);
  const throat = g.throat = mesh(body, new THREE.SphereGeometry(.022, 12, 8), plain(0xe8e2b0), 0, -.01, .045); throat.scale.set(1, .5, .8);
  const iris = new THREE.MeshPhysicalMaterial({ color: 0xc8a030, roughness: .05, clearcoat: 1 });
  for (const s of [-1, 1]) { mesh(body, new THREE.SphereGeometry(.017, 12, 10), m, s * .026, .022, .035); mesh(body, new THREE.SphereGeometry(.013, 12, 10), iris, s * .029, .028, .04); mesh(body, new THREE.BoxGeometry(.012, .004, .004), EYE, s * .033, .029, .052); }
  const legs = [];
  for (const s of [-1, 1]) {
    const hip = pivot(body, s * .038, .0, -.035);
    mesh(hip, blob(.06, t => .014, top, bot), m, s * .015, 0, .01).rotation.y = s * .5;
    const knee = pivot(hip, s * .035, -.005, .03); mesh(knee, blob(.06, t => .01, top, bot), m, 0, 0, -.025).rotation.y = -s * .3;
    mesh(knee, new THREE.SphereGeometry(.015, 8, 6), plain(0x4e6e2a), 0, -.012, -.055).scale.set(1.3, .25, 1.6);
    legs.push(hip);
    const arm = pivot(body, s * .03, -.01, .035); mesh(arm, blob(.04, t => .007, top, bot), m, 0, -.012, .01).rotation.x = .9;
  }
  g.anim = (a, sp, dt, now) => {
    const mv = sp > .5, h = mv ? Math.max(0, Math.sin(a.ph * 3)) : 0;
    legs.forEach(p => { p.rotation.x = -h * 1.1; });
    body.rotation.x = -h * .35; throat.scale.y = .5 + Math.max(0, Math.sin(now * 4 + a.ph)) * .35;
  };
  return bake(g);
}

export function quail() {
  const g = new THREE.Group(), m = furMat(), top = [.42, .39, .35], bot = [.74, .6, .44];
  const body = g.bodyG = pivot(g, 0, .11, 0);
  mesh(body, blob(.17, t => .072 * (.72 + .38 * Math.sin(Math.PI * t)), top, bot, { sy: .92 }), m);
  const streak = plain(0xf4efe4); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const st = mesh(body, new THREE.CapsuleGeometry(.004, .03, 3, 6), streak, s * .066, -.012 - i * .008, -.03 + i * .01); st.rotation.set(Math.PI / 2, 0, s * .3); }
  const head = g.head = pivot(body, 0, .07, .065);
  mesh(head, new THREE.SphereGeometry(.037, 14, 10), plain(0x6a6e74, { map: fur }), 0, 0, .01);
  mesh(head, new THREE.SphereGeometry(.03, 12, 8), plain(0x141210), 0, -.016, .022).scale.set(.9, .7, .8);
  for (const s of [-1, 1]) { const w = mesh(head, new THREE.TorusGeometry(.03, .003, 4, 16, 1.6), streak, s * .002, -.004, .018); w.rotation.set(0, s * Math.PI / 2, -.9); }
  mesh(head, new THREE.ConeGeometry(.009, .022, 8).rotateX(Math.PI / 2), plain(0x1a1612), 0, -.004, .05);
  eye(head, .025, .008, .028, .006);
  const plume = mesh(head, new THREE.CapsuleGeometry(.008, .03, 4, 8), plain(0x121010), 0, .055, .02); plume.rotation.x = .6; plume.scale.set(1, 1, .6);
  mesh(body, new THREE.BoxGeometry(.06, .01, .05), plain(0x4a4440, { map: fur }), 0, .02, -.09).rotation.x = .4;
  g.wings = [];
  for (const s of [-1, 1]) { const p = pivot(body, s * .055, .02, 0); mesh(p, blob(.11, t => .035 * Math.sin(Math.PI * t), top, top, { sx: .3 }), m, s * .01, 0, -.01); g.wings.push(p); }
  for (const x of [-.02, .02]) mesh(g, new THREE.CylinderGeometry(.004, .003, .07, 5), plain(0x9a7a5a), x, .035, 0);
  g.anim = (a, sp, dt, now) => {
    const mv = sp > .5, fly = a.air > 0;
    head.position.z = .065 + (mv && !fly ? Math.sin(a.ph * 4) * .012 : 0); head.rotation.x = mv ? 0 : Math.sin(now * 2 + a.ph) * .15;
    const f = fly ? Math.sin(now * 32) * .9 : 0; g.wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * f);
    body.rotation.x = fly ? -.25 : 0;
  };
  return bake(g);
}

// Indian grey mongoose: the king cobra's famous enemy. Long low body, pointed face, grizzled fur, long bushy tail.
export function mongoose() {
  const g = new THREE.Group(), m = furMat(), top = [.28, .25, .2], bot = [.44, .4, .33], dark = plain(0x231d18), furC = plain(0x544a3e);
  const body = g.bodyG = pivot(g, 0, .17, 0);
  mesh(body, blob(.56, t => .085 * Math.pow(Math.sin(Math.PI * (t * .9 + .05)), .55) * (1 - .15 * t), top, bot, { sy: .9 }), m, 0, 0, 0);
  const head = g.head = pivot(body, 0, .03, .23);
  mesh(head, blob(.2, t => .062 * (1 - .85 * Math.pow(t, 1.3)), top, bot), m, 0, 0, .06);
  mesh(head, new THREE.SphereGeometry(.014, 8, 6), dark, 0, -.004, .16);
  for (const s of [-1, 1]) { const e = mesh(head, new THREE.SphereGeometry(.028, 10, 8), furC, s * .042, .042, .0); e.scale.set(1, .8, .45); }
  eye(head, .036, .022, .075, .011);
  const tail = g.tail = pivot(body, 0, .02, -.27);
  mesh(tail, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -.04, -.16), new THREE.Vector3(0, -.05, -.32), new THREE.Vector3(0, -.03, -.46)]), 14, .035, 7), furC);
  mesh(tail, new THREE.SphereGeometry(.03, 8, 6), dark, 0, -.03, -.47);
  const legs = [];
  for (const [x, z] of [[-.05, .17], [.05, .17], [-.055, -.16], [.055, -.16]]) { const p = pivot(body, x, -.04, z); mesh(p, blob(.13, () => .018, bot, bot), dark, 0, -.07, 0).rotation.x = Math.PI / 2; legs.push(p); }
  g.anim = (a, sp, dt, now) => {
    const mv = sp > .5, ph = a.ph * 2.2;
    legs.forEach((p, i) => p.rotation.x = mv ? Math.sin(ph + (i % 2 ? 0 : Math.PI) + (i > 1 ? Math.PI / 2 : 0)) * .8 : 0);
    body.position.y = .17 + (mv ? Math.abs(Math.sin(ph)) * .02 : 0); body.rotation.x = mv ? Math.sin(ph) * .05 : 0;
    tail.rotation.x = mv ? -.15 + Math.sin(ph) * .1 : a.wind > 0 ? -.6 : -.3 + Math.sin(now * 1.5) * .08; // tail up when about to lunge
    head.rotation.y = mv ? 0 : Math.sin(now * .9 + a.ph) * .5;
  };
  return bake(g);
}

// Field rat: a bigger, darker rodent (the mouse body scaled up and recoloured)
export function rat() {
  const inner = mouse({ top: [.11, .085, .065], bot: [.32, .27, .21] }), g = new THREE.Group();
  inner.scale.setScalar(1.55); g.add(inner); g.anim = inner.anim; return g;
}

// Jungle babbler: a grey-brown bird of Indian forests that moves in noisy groups; pale eye, pale bill, long tail
export function babbler() {
  const g = new THREE.Group(), m = furMat(), top = [.42, .38, .3], bot = [.6, .55, .45];
  const body = pivot(g, 0, .1, 0);
  mesh(body, blob(.13, t => .05 * (.7 + .4 * Math.sin(Math.PI * t)), top, bot), m);
  const head = pivot(body, 0, .045, .07);
  mesh(head, new THREE.SphereGeometry(.03, 12, 9), plain(0x6a6152), 0, 0, .005);
  mesh(head, new THREE.ConeGeometry(.008, .028, 8).rotateX(Math.PI / 2), plain(0xd8cfa8), 0, -.004, .04);
  for (const sx of [-1, 1]) { mesh(head, new THREE.SphereGeometry(.009, 8, 6), plain(0xf2ecd0, { roughness: .2 }), sx * .02, .008, .018); mesh(head, new THREE.SphereGeometry(.004, 6, 5), EYE, sx * .026, .008, .022); }
  const tail = mesh(body, new THREE.BoxGeometry(.04, .008, .13), plain(0x5e5546), 0, .01, -.12); tail.rotation.x = .25;
  g.wings = [];
  for (const sx of [-1, 1]) { const p = pivot(body, sx * .04, .01, 0); mesh(p, blob(.09, t => .03 * Math.sin(Math.PI * t), top, top, { sx: .3 }), m, sx * .008, 0, -.01); g.wings.push(p); }
  for (const x of [-.014, .014]) mesh(g, new THREE.CylinderGeometry(.003, .002, .06, 5), plain(0xb8a888), x, .03, 0);
  g.anim = (a, sp, dt, now) => {
    const fly = a.air > 0, mv = sp > .5;
    body.position.y = .1 + (mv && !fly ? Math.abs(Math.sin(a.ph * 5)) * .025 : 0); // hopping
    head.rotation.x = mv ? 0 : Math.sin(now * 3 + a.ph) * .2; tail.rotation.x = .25 + Math.sin(now * 4 + a.ph) * (mv ? .15 : .05);
    const f = fly ? Math.sin(now * 34) * .9 : 0; g.wings.forEach((w, i) => w.rotation.z = (i ? -1 : 1) * f);
  };
  return bake(g);
}

// Crested serpent eagle: the snake-hunting eagle of South Asian forests. Dark brown, crest on the nape,
// bare yellow face, white-spotted wings and a black tail crossed by one broad pale band.
export function serpentEagle() {
  const g = new THREE.Group(), brown = plain(0x3b2c1f), pale = plain(0xe8dcc0), yellow = plain(0xe6b52c, { roughness: .4 }), black = plain(0x16110c);
  const body = pivot(g, 0, 0, 0);
  mesh(body, blob(.62, t => .13 * Math.pow(Math.sin(Math.PI * (t * .9 + .05)), .6), [.1, .07, .045], [.2, .15, .1]), furMat(), 0, 0, 0);
  const head = pivot(body, 0, .06, .32);
  mesh(head, new THREE.SphereGeometry(.09, 14, 10), brown, 0, 0, 0);
  mesh(head, new THREE.SphereGeometry(.05, 10, 8), yellow, 0, -.005, .07).scale.set(1, .7, .8);
  mesh(head, new THREE.ConeGeometry(.028, .07, 8).rotateX(Math.PI / 2), yellow, 0, -.01, .13);
  mesh(head, new THREE.ConeGeometry(.014, .03, 6).rotateX(Math.PI * .65), black, 0, -.03, .165);
  for (const sx of [-1, 1]) mesh(head, new THREE.SphereGeometry(.014, 8, 6), plain(0xf2c230, { roughness: .1 }), sx * .05, .02, .06);
  const crest = mesh(head, new THREE.ConeGeometry(.06, .12, 8).rotateX(-Math.PI * .6), black, 0, .05, -.08); crest.scale.set(1.3, 1, .6);
  const tail = pivot(body, 0, 0, -.3);
  mesh(tail, new THREE.BoxGeometry(.24, .02, .26), black, 0, 0, -.13); mesh(tail, new THREE.BoxGeometry(.245, .022, .05), pale, 0, 0, -.12);
  g.wings = [];
  for (const sx of [-1, 1]) {
    const p = pivot(body, sx * .1, .03, .02);
    mesh(p, new THREE.BoxGeometry(.75, .03, .42), brown, sx * .38, 0, 0);
    const tip = pivot(p, sx * .74, 0, 0); mesh(tip, new THREE.BoxGeometry(.55, .025, .34), plain(0x2a1f15), sx * .27, 0, -.03);
    for (let k = 0; k < 4; k++) mesh(p, new THREE.SphereGeometry(.022, 6, 5), pale, sx * (.2 + k * .14), -.018, -.08 + (k % 2) * .1).scale.set(1, .3, 1);
    p.tip = tip; g.wings.push(p);
  }
  for (const sx of [-.05, .05]) mesh(body, new THREE.CylinderGeometry(.02, .015, .14, 6), yellow, sx, -.13, .05);
  g.anim = (a, sp, dt, now) => {
    const dive = a.st === 'dive', climb = a.st === 'climb';
    const fl = dive ? .95 : climb ? Math.sin(now * 9) * .7 : Math.sin(now * 1.6 + a.ph) * .1; // folded in a dive, flapping when climbing, gliding otherwise
    g.wings.forEach((w, i) => { const sd = i ? -1 : 1; w.rotation.z = sd * (dive ? -.9 : fl); w.tip.rotation.z = sd * (dive ? -.4 : fl * .5); });
    tail.rotation.x = dive ? -.2 : Math.sin(now * .7) * .08;
  };
  return bake(g);
}
