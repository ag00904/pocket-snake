// Terrain, water, sky/day-night, vegetation (trees, bushes, rocks, wind-blown GPU grass) and the snake's den.
import * as THREE from '../three.module.min.js';
import * as TX from './textures.js';

export const WS = 400, HALF = WS / 2, WATER = 0;
const hash = (x, y) => { const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return h - Math.floor(h); };
function vn(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function fbm(x, y, o = 4) { let s = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { s += a * vn(x * f, y * f); f *= 2.03; a *= .5; } return s; }
/* ---------- biomes inspired by real places ---------- */
export const BIOMES = [
  { id: 'forest', name: 'Western Ghats Forest', sub: 'Monsoon forest of southern India', temp: 0 },
  { id: 'desert', name: 'Sonoran Dunes', sub: 'Desert of Arizona and Mexico', temp: 22 },
  { id: 'savanna', name: 'Serengeti Plains', sub: 'Grassland of Tanzania', temp: 10 },
  { id: 'wetland', name: 'Amazon Wetlands', sub: 'Flooded forest of Brazil', temp: 6 },
];
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/* ---------- the island: a designed, bounded map ----------
   North: Nilgiri Peaks (mountains, Eagle Peak, Nilgiri Falls). Centre: Western Ghats Forest (den, temple ruins, paddy
   terraces). East: Sonoran Dunes (Red Mesa, Palm Oasis). South: Serengeti Plains (Granite Kopje, Acacia Waterhole,
   termite mounds). West: Amazon Wetlands (Lotus Lagoon, Mangrove Delta). Sea all around, with Turtle Islet offshore.
   A river runs from Nilgiri Falls through the forest into Lotus Lagoon and out through the delta. */
const REG = { f: [0, -5, 82], d: [128, 8, 58], s: [4, 128, 58], w: [-126, 20, 58], p: [0, -116, 46] };
const coastR = (x, z) => 166 + (fbm(Math.atan2(z, x) * 2.2 + 7, 3.1, 3) - .5) * 30;
export const RIVER = [[10, -94], [4, -74], [-14, -50], [-30, -18], [-52, 12], [-80, 28], [-108, 40], [-138, 46], [-176, 50]];
function riverDist(x, z) {
  let best = 1e9;
  for (let i = 0; i < RIVER.length - 1; i++) {
    const [ax, az] = RIVER[i], [bx, bz] = RIVER[i + 1], ex = bx - ax, ez = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * ex + (z - az) * ez) / (ex * ex + ez * ez)));
    const dx = x - ax - ex * t, dz = z - az - ez * t, d = dx * dx + dz * dz; if (d < best) best = d;
  }
  return Math.sqrt(best);
}
function regionW(x, z) {
  const o = {}; let sum = 0;
  for (const k in REG) { const [cx, cz, sg] = REG[k], d2 = (x - cx) ** 2 + (z - cz) ** 2; o[k] = Math.exp(-d2 / (sg * sg)); sum += o[k]; }
  for (const k in o) o[k] /= sum || 1; return o;
}
export function biomeW(x, z) { const r = regionW(x, z); return { d: r.d, w: r.w, s: r.s, f: r.f + r.p }; }
export function biome(x, z) { const b = biomeW(x, z); const m = Math.max(b.f, b.d, b.s, b.w); return m === b.d ? 1 : m === b.s ? 2 : m === b.w ? 3 : 0; }
export const ZONES = { peaks: { name: 'Nilgiri Peaks', sub: 'Cloud-forest mountains of the Western Ghats' }, coast: { name: 'Coral Coast', sub: 'Beaches and shallows around the island' } };
export function zoneAt(x, z) { if (Math.hypot(x, z) > coastR(x, z) - 12) return 'coast'; const r = regionW(x, z); return r.p > Math.max(r.f, r.d, r.s, r.w) ? 'peaks' : null; }
const flat = (x, z, cx, cz, r, h, hh) => { const d = Math.hypot(x - cx, z - cz); return d < r ? 1 - ss(r * .7, r, d) : 0; };
export function height(x, z) {
  const R = regionW(x, z), n = fbm(x * .02 + 3, z * .02 + 7, 3), n2 = fbm(x * .06, z * .06, 2);
  const hf = 3 + (n - .4) * 11 + (n2 - .5) * 2;                                            // rolling forest hills
  const ridge = Math.max(0, 1 - Math.abs(z + 118) / 34);
  const hp = 6 + ridge * (20 + fbm(x * .03 + 40, z * .03, 3) * 18) + 20 * Math.exp(-((x - 34) ** 2 + (z + 122) ** 2) / 420); // peaks and Eagle Peak
  let hd = 2.5 + Math.sin(x * .07 + Math.sin(z * .045) * 2.2) * 1.8 + fbm(x * .03, z * .03, 2) * 5; // dunes
  for (const [mx, mz, mr] of [[118, -22, 17], [152, 30, 11]]) hd = Math.max(hd, 13 * ss(mr + 5, mr - 1, Math.hypot(x - mx, z - mz))); // mesas
  const hs = 2.2 + (n - .45) * 3;                                                           // flat plains
  const hw = (fbm(x * .035 + 9, z * .035, 3) - .5) * 6 + .35;                               // marsh with pools
  let h = R.f * hf + R.p * hp + R.d * hd + R.s * hs + R.w * hw;
  // flattened sites: den clearing, temple ruins, sunny meadow
  for (const [cx, cz, r] of [[18, 22, 9], [-46, -50, 15], [-12, 40, 12]]) { const k = flat(x, z, cx, cz, r); if (k) h += (3.2 - h) * k; }
  // paddy terraces: shallow water in fields divided by raised earth bunds
  { const d = Math.hypot(x - 58, z - 62); if (d < 24) { const k = 1 - ss(17, 24, d), bund = (Math.abs(((x - 58) % 7 + 7) % 7 - 3.5) > 3.1 || Math.abs(((z - 62) % 7 + 7) % 7 - 3.5) > 3.1); h += ((bund ? .28 : -.18) - h) * k; } }
  // ponds: Palm Oasis, Acacia Waterhole
  for (const [cx, cz, r] of [[134, 58, 8], [20, 120, 9]]) { const d = Math.hypot(x - cx, z - cz); if (d < r * 2) h = Math.min(h, -1.4 + 1.9 * ss(r * .4, r * 1.9, d) + (h + 1.4) * ss(r, r * 2, d)); }
  // the river, widening into Lotus Lagoon
  { const rd = riverDist(x, z), lg = Math.hypot(x + 108, z - 40), w = 3.2 + Math.max(0, 1 - lg / 30) * 9; if (rd < w * 3) h = Math.min(h, -1.3 + (h + 1.3) * ss(w, w * 2.8, rd)); }
  { const lg = Math.hypot(x + 108, z - 40); if (lg < 34) h = Math.min(h, -1.6 + (h + 1.6) * ss(18, 34, lg)); }
  // the coast: beaches, then the sea floor
  const cr = coastR(x, z), r = Math.hypot(x, z);
  h += (-7 - h) * ss(cr - 6, cr + 14, r); if (r > cr - 16 && r < cr + 2 && h > 0) h = Math.min(h, .3 + (cr + 2 - r) * .12);
  // Turtle Islet
  { const d = Math.hypot(x - 128, z - 142); if (d < 14) h = Math.max(h, 2.6 * (1 - ss(5, 14, d)) - .5); }
  return h;
}
// named places: discovered by visiting, drawn on the map, and each one matters to the snake
// fx: sun = fast basking, hide = safe burrow that heals, water = drink, prey = rats and frogs gather, eyrie = eagles nest, warren = mongooses
export const PLACES = [
  { id: 'den', name: 'Home Den', x: 18, z: 22, r: 8, icon: '🏠', fx: 'hide', sub: 'Your burrow. Rest here to heal' },
  { id: 'meadow', name: 'Sunny Meadow', x: -12, z: 40, r: 12, icon: '🌼', fx: 'sun', sub: 'Open ground in full sun: bask fast' },
  { id: 'temple', name: 'Sunken Temple', x: -46, z: -50, r: 14, icon: '🛕', fx: 'prey', sub: 'Ruins full of rats' },
  { id: 'paddy', name: 'Paddy Terraces', x: 58, z: 62, r: 20, icon: '🌾', fx: 'prey', sub: 'Flooded rice fields: frogs and rats' },
  { id: 'burrows', name: 'Old Burrows', x: 70, z: -50, r: 9, icon: '🕳️', fx: 'hide', sub: 'Old holes to hide and heal in' },
  { id: 'falls', name: 'Nilgiri Falls', x: 10, z: -88, r: 10, icon: '💦', fx: 'water', sub: 'Where the river leaves the mountains' },
  { id: 'pines', name: 'Whispering Pines', x: -56, z: -104, r: 16, icon: '🌲', fx: 'hide', sub: 'Cool pine woods on the foothills' },
  { id: 'peak', name: 'Eagle Peak', x: 34, z: -122, r: 10, icon: '🦅', fx: 'eyrie', sub: 'Highest point on the island. Eagles nest here' },
  { id: 'lake', name: 'Lotus Lagoon', x: -108, z: 40, r: 22, icon: '🪷', fx: 'water', sub: 'Still water full of frogs' },
  { id: 'delta', name: 'Mangrove Delta', x: -150, z: 50, r: 14, icon: '🌿', fx: 'water', sub: 'Where the river meets the sea' },
  { id: 'warren', name: 'Mongoose Warren', x: -70, z: 96, r: 10, icon: '⚠️', fx: 'warren', sub: 'Danger: mongooses live here' },
  { id: 'mesa', name: 'Red Mesa', x: 118, z: -22, r: 16, icon: '🏜️', fx: 'sun', sub: 'Hot flat rock above the dunes' },
  { id: 'oasis', name: 'Palm Oasis', x: 134, z: 58, r: 12, icon: '🌴', fx: 'water', sub: 'The only water in the dunes' },
  { id: 'boulder', name: 'Granite Kopje', x: -30, z: 130, r: 10, icon: '🪨', fx: 'sun', sub: 'Warm granite boulders on the plains' },
  { id: 'waterhole', name: 'Acacia Waterhole', x: 20, z: 120, r: 12, icon: '💧', fx: 'water', sub: 'Every animal on the plains comes to drink' },
  { id: 'termite', name: 'Termite Mounds', x: 64, z: 108, r: 12, icon: '🐜', fx: 'hide', sub: 'Mounds with cool hollows inside' },
  { id: 'islet', name: 'Turtle Islet', x: 128, z: 142, r: 9, icon: '🐢', fx: 'sun', sub: 'A tiny island. Only swimmers get here' },
];
export const placeAt = (x, z) => { for (const p of PLACES) if (Math.abs(p.x - x) < p.r && Math.hypot(p.x - x, p.z - z) < p.r) return p; return null; };
export const insideIsland = (x, z, pad = 0) => Math.hypot(x, z) < coastR(x, z) + pad;
export const slopeAt = (x, z) => Math.hypot(height(x + .6, z) - height(x - .6, z), height(x, z + .6) - height(x, z - .6)) / 1.2;
export const forest = (x, z) => fbm(x * .014 + 21, z * .014 - 9, 3);
export const rnd = (a, b) => a + Math.random() * (b - a);
export function landPoint(min, max, maxSlope = .9, near = null, rad = 0, minRad = 0) {
  for (let t = 0; t < 90; t++) {
    let x, z;
    if (near) { const a = Math.random() * 6.283, d = minRad + Math.random() * (rad - minRad); x = near.x + Math.cos(a) * d; z = near.z + Math.sin(a) * d; }
    else { x = rnd(-HALF * .82, HALF * .82); z = rnd(-HALF * .82, HALF * .82); }
    if (Math.abs(x) > HALF * .85 || Math.abs(z) > HALF * .85) continue;
    const h = height(x, z); if (h > min && h < max && slopeAt(x, z) < maxSlope) return [x, z, h];
  }
  return null;
}
function merge(geos) {
  const pos = [], nor = [], uv = [], idx = []; let off = 0;
  for (const g of geos) {
    const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv;
    for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); uv.push(u.getX(i), u.getY(i)); }
    for (let i = 0; i < g.index.count; i++) idx.push(g.index.getX(i) + off);
    off += p.count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
}
// a leafy clump of crossed cards with soft, spherical normals
function clumpGeo() {
  const gs = [];
  for (let i = 0; i < 7; i++) { const p = new THREE.PlaneGeometry(2, 2); p.rotateX(rnd(0, 3.14)); p.rotateY(rnd(0, 3.14)); p.translate(rnd(-.35, .35), rnd(-.25, .25), rnd(-.35, .35)); gs.push(p); }
  const g = merge(gs), p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.set(p.getX(i), p.getY(i) + .4, p.getZ(i)).normalize(); n.setXYZ(i, v.x, v.y, v.z); }
  return g;
}
export function rockGeo(detail = 3) {
  const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position, v = new THREE.Vector3(), s = Math.random() * 50;
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = fbm(v.x * 1.6 + s, v.y * 1.6 + v.z * 1.3, 3); v.multiplyScalar(.75 + n * .5); if (v.y < -.3) v.y = -.3 - (v.y + .3) * .2; p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); return g;
}
function bladeGeo() {
  const pos = [], col = [], nor = [], idx = [], base = [.04, .1, .02], tip = [.32, .46, .1];
  for (let b = 0; b < 3; b++) {
    const a = b * 2.1 + rnd(-.3, .3), ca = Math.cos(a), sa = Math.sin(a), ox = rnd(-.06, .06), oz = rnd(-.06, .06), h = rnd(.45, .75), w = .035, lean = rnd(.05, .18), o = pos.length / 3;
    const pts = [[-w, 0, 0], [w, 0, 0], [-w * .55, h * .5, lean * .4], [w * .55, h * .5, lean * .4], [0, h, lean]];
    for (const [x, y, z] of pts) { pos.push(x * ca - z * sa + ox, y, x * sa + z * ca + oz); nor.push(0, 1, 0); const t = y / h; col.push(...base.map((c, i) => c + (tip[i] - c) * t)); }
    idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2, o + 2, o + 3, o + 4);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); return g;
}

export function createWorld(scene, R, q) {
  const W = { obstacles: [], canopy: [], procVeg: [] };
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3(), E = new THREE.Euler(), C = new THREE.Color();
  const ground = TX.groundTex(), bark = TX.barkTex(), leaf = TX.leafTex(), leaf2 = TX.leafTex(80), needle = TX.needleTex(), waterN = TX.waterNormal();

  /* ---------- terrain ---------- */
  const SEG = q === 'h' ? 256 : q === 'm' ? 200 : 140;
  const tg = new THREE.PlaneGeometry(WS, WS, SEG, SEG); tg.rotateX(-Math.PI / 2);
  {
    const p = tg.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
    const P = h => new THREE.Color(h);
    const sand = P(0xe6d3a0), wet = P(0x7d7058), g1 = P(0x4c7f2a), g2 = P(0x7aa43c), floor = P(0x5a5a2c), dry = P(0x9a9050), rock = P(0x8a857c), snow = P(0xf4f6f8), dune = P(0xe3c288), duneD = P(0xcfa468), sav = P(0xc2a95c), savD = P(0x9e8a46), mud = P(0x4a4a26);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), h = height(x, z); p.setY(i, h);
      const s = slopeAt(x, z), n = fbm(x * .07, z * .07, 2), f = forest(x, z);
      const B = biomeW(x, z);
      if (h < -.3) c.copy(wet); else if (h < 1.1) c.copy(sand).lerp(g2, Math.max(0, (h - .6) / .5));
      else { c.copy(g1).lerp(g2, n); if (f > .52) c.lerp(floor, Math.min(1, (f - .52) * 6)); if (h > 10) c.lerp(dry, Math.min(1, (h - 10) / 6)); }
      if (B.d > 0) c.lerp(dune.clone().lerp(duneD, n), B.d * (h > -.3 ? 1 : .5));
      if (B.s > 0 && h > .6) c.lerp(sav.clone().lerp(savD, n), B.s);
      if (B.w > 0 && h > -.3) c.lerp(mud.clone().lerp(g1, n), B.w * .8);
      if (s > .85 || h > 18) c.lerp(rock, Math.min(1, Math.max((s - .85) * 1.6, (h - 18) / 4)));
      if (h > 28) c.lerp(snow, Math.min(1, (h - 28) / 4));
      const k = 1.22 * (.94 + hash(x * 3.1, z * 2.7) * .1); col.set([c.r * k, c.g * k, c.b * k], i * 3);
    }
    tg.setAttribute('color', new THREE.BufferAttribute(col, 3)); tg.computeVertexNormals();
  }
  for (const t of [ground.map, ground.nor]) t.repeat.set(WS / 5, WS / 5);
  const terrain = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ vertexColors: true, map: ground.map, normalMap: ground.nor, normalScale: new THREE.Vector2(1, 1), roughness: .96, envMapIntensity: .35 }));
  terrain.material.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `#ifdef USE_MAP
  vec4 sampledDiffuseColor = texture2D(map, vMapUv); vec4 macro = texture2D(map, vMapUv * .13 + .37); vec4 macro2 = texture2D(map, vMapUv * .041 + .71);
  sampledDiffuseColor.rgb *= mix(.8, 1.2, macro.g) * mix(.88, 1.12, macro2.r); diffuseColor *= sampledDiffuseColor;
#endif`); }; // breaks up visible tiling
  terrain.receiveShadow = true; scene.add(terrain);

  /* ---------- water ---------- */
  waterN.repeat.set(70, 70);
  const water = new THREE.Mesh(new THREE.PlaneGeometry(WS * 2.6, WS * 2.6), new THREE.MeshStandardMaterial({ color: 0x12404f, roughness: .04, metalness: .15, normalMap: waterN, normalScale: new THREE.Vector2(.35, .35), transparent: true, opacity: .86, envMapIntensity: 1.5 }));
  water.rotation.x = -Math.PI / 2; water.position.y = WATER; water.receiveShadow = true; scene.add(water);
  water.material.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, { uH: gU.uH, uW: gU.uW, uTime: gU.uTime });
    sh.vertexShader = 'varying vec3 vWP;\n' + sh.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.)).xyz;');
    sh.fragmentShader = 'varying vec3 vWP;uniform sampler2D uH;uniform float uW,uTime;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  float gh = texture2D(uH, vWP.xz / uW + .5).x, dep = max(0., vWP.y - gh);
  diffuseColor.rgb = mix(vec3(.22, .46, .42), diffuseColor.rgb, smoothstep(.0, 3.5, dep));
  diffuseColor.a *= mix(.35, 1., smoothstep(.0, 2.5, dep));
  float foam = (1. - smoothstep(.0, .35, dep)) * (.6 + .4 * sin(uTime * 2. + vWP.x * 1.7 + vWP.z * 1.3));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.92, .95, .95), foam * .7);`);
  };

  /* ---------- sky, sun and environment reflections ---------- */
  const skyU = { top: { value: new THREE.Color() }, bot: { value: new THREE.Color() }, sun: { value: new THREE.Vector3(0, 1, 0) }, sunC: { value: new THREE.Color() } };
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: 'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 top,bot,sun,sunC;varying vec3 vP;void main(){float t=clamp(vP.y*1.5+.12,0.,1.);vec3 c=mix(bot,top,pow(t,.8));float d=max(dot(vP,normalize(sun)),0.);c+=sunC*(pow(d,900.)*5.+pow(d,10.)*.3+pow(d,3.)*.08);gl_FragColor=vec4(c,1.);}'
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), skyMat); sky.renderOrder = -1; scene.add(sky);
  const envScene = new THREE.Scene(); envScene.add(new THREE.Mesh(new THREE.SphereGeometry(50, 24, 12), skyMat));
  const pmrem = new THREE.PMREMGenerator(R); let envRT = null, envT = 99;
  scene.environmentIntensity = .7;
  scene.fog = new THREE.FogExp2(0xcfe3ee, .0052);
  const hemi = new THREE.HemisphereLight(0xdff1ff, 0x4a3a22, 1); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d6, 2.6); sun.castShadow = q !== 'l';
  const sm = q === 'h' ? 2048 : 1024; sun.shadow.mapSize.set(sm, sm);
  Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 240 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .05;
  scene.add(sun, sun.target);
  const DAY = [[0, 0x0a1530, 0x18233c, 0x8090c0, .12, .28], [.2, 0x2a3f78, 0xf08a50, 0xff9a5a, 1.2, .6], [.3, 0x3a86d8, 0xcde4f0, 0xfff0d6, 2.7, 1],
    [.7, 0x3a86d8, 0xcde4f0, 0xfff0d6, 2.7, 1], [.8, 0x30427c, 0xf27a45, 0xff8a4a, 1.2, .6], [.9, 0x0a1530, 0x18233c, 0x8090c0, .12, .28], [1, 0x0a1530, 0x18233c, 0x8090c0, .12, .28]];
  const cA = new THREE.Color(), cB = new THREE.Color();
  const key = (t, i) => { let k = 0; while (k < DAY.length - 2 && t > DAY[k + 1][0]) k++; const a = DAY[k], b = DAY[k + 1], f = (t - a[0]) / (b[0] - a[0]); return i > 3 ? a[i] + (b[i] - a[i]) * f : cA.setHex(a[i]).lerp(cB.setHex(b[i]), f); };

  /* ---------- vegetation ---------- */
  function inst(geo, mat, n, cast = true) { const m = new THREE.InstancedMesh(geo, mat, n); m.castShadow = cast; m.receiveShadow = true; scene.add(m); W.procVeg.push(m); return m; }
  const NT = { h: 760, m: 520, l: 300 }[q];
  bark.map.repeat.set(1, 2); bark.nor.repeat.set(1, 2);
  const barkMat = new THREE.MeshStandardMaterial({ map: bark.map, normalMap: bark.nor, roughness: 1 });
  const trunk = inst(new THREE.CylinderGeometry(.16, .3, 1, 9).translate(0, .5, 0), barkMat, NT + 80);
  const leafMat = new THREE.MeshStandardMaterial({ map: leaf, alphaTest: .5, side: THREE.DoubleSide, roughness: .8 });
  const leaves = inst(clumpGeo(), leafMat, NT * 6);
  const pineMat = new THREE.MeshStandardMaterial({ map: needle, roughness: .9 });
  const pines = inst(new THREE.ConeGeometry(1, 1, 11, 3).translate(0, .5, 0), pineMat, NT * 4);
  let nt = 0, nl = 0, np = 0, tries = 0;
  while (nt < NT && tries++ < NT * 25) {
    const p = landPoint(1.3, 17, .75); if (!p) continue; const [x, z, h] = p, f = forest(x, z);
    if (Math.random() > (f > .52 ? .95 : .07)) continue;
    const broad = h < 9 ? Math.random() < .65 : Math.random() < .2;
    if (broad) {
      const s = rnd(.9, 1.5), th = rnd(3, 4.6) * s;
      M4.compose(V.set(x, h - .3, z), Q.setFromEuler(E.set(rnd(-.05, .05), rnd(0, 6), rnd(-.05, .05))), S.set(s * 1.1, th, s * 1.1)); trunk.setMatrixAt(nt++, M4);
      const hue = rnd(-.03, .04), lt = rnd(-.06, .06);
      for (let k = 0; k < 6; k++) {
        const cs = rnd(1.3, 1.9) * s;
        M4.compose(V.set(x + rnd(-1.7, 1.7) * s, h + th + rnd(-.3, 1.6) * s, z + rnd(-1.7, 1.7) * s), Q.setFromEuler(E.set(rnd(0, 3), rnd(0, 3), rnd(0, 3))), S.set(cs, cs, cs));
        leaves.setMatrixAt(nl, M4); C.setHSL(.27 + hue, .35, .55 + lt); leaves.setColorAt(nl++, C);
      }
      W.obstacles.push({ x, z, r: .35 * s, veg: 1 }); W.canopy.push({ x, z, r: 2.8 * s, y0: h + th - 1, y1: h + th + 3.5 * s });
    } else {
      const s = rnd(.9, 1.6), th = rnd(1.4, 2.4) * s;
      M4.compose(V.set(x, h - .3, z), Q.identity(), S.set(s, th + 6 * s, s)); trunk.setMatrixAt(nt++, M4);
      for (let k = 0; k < 4; k++) {
        const w = (2.5 - k * .52) * s, hh = (3.3 - k * .45) * s;
        M4.compose(V.set(x, h + th + k * 1.75 * s, z), Q.setFromEuler(E.set(0, rnd(0, 6), 0)), S.set(w, hh, w)); pines.setMatrixAt(np, M4);
        C.setHSL(.33, .3, .75 + rnd(-.1, .1)); pines.setColorAt(np++, C);
      }
      W.obstacles.push({ x, z, r: .35 * s, veg: 1 }); W.canopy.push({ x, z, r: 2.6 * s, y0: h + th - .5, y1: h + th + 8 * s });
    }
  }
  // fallen logs
  for (let i = 0; i < 60; i++) {
    const p = landPoint(1.3, 12, .5); if (!p) continue; const [x, z, h] = p, s = rnd(.7, 1.2), l = rnd(3, 6);
    M4.compose(V.set(x, h + .2 * s, z), Q.setFromEuler(E.set(Math.PI / 2, rnd(0, 6), 0, 'YXZ')), S.set(s * 1.1, l, s * 1.1)); M4.multiply(new THREE.Matrix4().makeTranslation(0, -.5, 0));
    trunk.setMatrixAt(nt++, M4);
  }
  trunk.count = nt; leaves.count = nl; pines.count = np;
  const bushes = inst(clumpGeo(), new THREE.MeshStandardMaterial({ map: leaf2, alphaTest: .5, side: THREE.DoubleSide, roughness: .85 }), 520);
  let nb = 0; for (let i = 0; i < 520; i++) {
    const p = landPoint(.9, 12, .9); if (!p) continue; const [x, z, h] = p; if (Math.random() > (forest(x, z) > .5 ? .9 : .35)) continue;
    const s = rnd(.55, 1.05); M4.compose(V.set(x, h + .45 * s, z), Q.setFromEuler(E.set(rnd(0, 3), rnd(0, 3), rnd(0, 3))), S.set(s, s * .8, s)); bushes.setMatrixAt(nb, M4);
    C.setHSL(.25 + rnd(-.03, .04), .3, .5 + rnd(-.08, .08)); bushes.setColorAt(nb++, C);
  }
  bushes.count = nb;
  const rockMap = ground.map.clone(); rockMap.repeat.set(2, 2); rockMap.needsUpdate = true; const rockNor = ground.nor.clone(); rockNor.repeat.set(2, 2); rockNor.needsUpdate = true;
  W.rockMat = new THREE.MeshStandardMaterial({ color: 0x8c877e, map: rockMap, normalMap: rockNor, roughness: .92 });
  const NR = 260, rocks = inst(rockGeo(), W.rockMat, NR); let nr = 0;
  for (let i = 0; i < NR; i++) {
    const p = landPoint(-1, 26, 1.6); if (!p) continue; const [x, z, h] = p, s = Math.random() < .15 ? rnd(2, 4) : rnd(.4, 1.6);
    M4.compose(V.set(x, h + s * .15, z), Q.setFromEuler(E.set(rnd(-.3, .3), rnd(0, 6), rnd(-.3, .3))), S.set(s * rnd(1, 1.5), s * rnd(.6, 1), s * rnd(1, 1.4))); rocks.setMatrixAt(nr, M4);
    C.setHSL(.08, .06, .75 + rnd(-.12, .1)); rocks.setColorAt(nr++, C); if (s > .8) W.obstacles.push({ x, z, r: s * 1.05, veg: 1 });
  }
  rocks.count = nr;
  const flowers = inst(new THREE.SphereGeometry(.07, 6, 4), new THREE.MeshStandardMaterial({ roughness: .6 }), 900, false); let nf = 0;
  for (let i = 0; i < 900; i++) {
    const p = landPoint(1, 9, .6); if (!p) continue; const [x, z, h] = p; if (forest(x, z) > .5) continue;
    M4.compose(V.set(x, h + rnd(.25, .45), z), Q.identity(), S.set(1, 1, 1)); flowers.setMatrixAt(nf, M4);
    C.setHSL([.0, .13, .75, .58, .9][i % 5], .75, .62); flowers.setColorAt(nf++, C);
  }
  flowers.count = nf;

  /* ---------- bamboo clumps (Western Ghats forest, wetland edges) ---------- */
  {
    const bc = document.createElement('canvas'); bc.width = 16; bc.height = 128; const bg = bc.getContext('2d');
    const gr = bg.createLinearGradient(0, 0, 16, 0); gr.addColorStop(0, '#5f7f2a'); gr.addColorStop(.5, '#a6bd52'); gr.addColorStop(1, '#5a7426'); bg.fillStyle = gr; bg.fillRect(0, 0, 16, 128);
    bg.fillStyle = '#3e5418'; bg.fillRect(0, 0, 16, 5); bg.fillStyle = '#c9d48a'; bg.fillRect(0, 5, 16, 2);
    const btex = new THREE.CanvasTexture(bc); btex.wrapS = btex.wrapT = THREE.RepeatWrapping; btex.colorSpace = THREE.SRGBColorSpace;
    const cg = new THREE.CylinderGeometry(.055, .07, 1, 7, 1, true).translate(0, .5, 0); { const uv = cg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * 9); }
    const NBC = { h: 70, m: 45, l: 25 }[q], culms = inst(cg, new THREE.MeshStandardMaterial({ map: btex, roughness: .6 }), NBC * 14), tops = inst(clumpGeo(), new THREE.MeshStandardMaterial({ map: leaf2, alphaTest: .5, side: THREE.DoubleSide, roughness: .8, color: 0xd6e6a0 }), NBC * 5);
    W.procVeg.splice(W.procVeg.indexOf(culms), 1); W.procVeg.splice(W.procVeg.indexOf(tops), 1); // keep bamboo when the model kit loads
    let nc = 0, nt = 0;
    for (let i = 0, t = 0; i < NBC && t < NBC * 40; t++) {
      const p = landPoint(.8, 12, .6); if (!p) continue; const [x, z, h] = p, b = biome(x, z); if (!((b === 0 && forest(x, z) > .45) || b === 3)) continue; i++;
      const n = 8 + (Math.random() * 7 | 0);
      for (let k = 0; k < n; k++) {
        const a = Math.random() * 6.28, rr = Math.random() * .9, cx = x + Math.cos(a) * rr, cz = z + Math.sin(a) * rr, H = rnd(6, 10), lean = rnd(.05, .2);
        M4.compose(V.set(cx, h - .1, cz), Q.setFromEuler(E.set(Math.cos(a) * lean, 0, Math.sin(a) * lean)), S.set(1, H, 1)); culms.setMatrixAt(nc++, M4);
        if (k % 3 === 0) { M4.compose(V.set(cx + Math.cos(a) * lean * H * .8, h + H * .9, cz + Math.sin(a) * lean * H * .8), Q.setFromEuler(E.set(rnd(0, 3), rnd(0, 3), rnd(0, 3))), S.set(2.2, 1.6, 2.2)); tops.setMatrixAt(nt++, M4); }
      }
      W.obstacles.push({ x, z, r: 1.1 }); W.canopy.push({ x, z, r: 2.5, y0: h + 3, y1: h + 10 });
    }
    culms.count = nc; tops.count = nt;
  }

  /* ---------- biome plants: saguaro cacti (Sonoran Dunes) and acacias (Serengeti Plains) ---------- */
  {
    const cm = new THREE.MeshStandardMaterial({ color: 0x5d7f3a, roughness: .7, map: ground.map }), NC = { h: 140, m: 100, l: 60 }[q];
    const ct = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.35, 1, q === 'l' ? 3 : 6, q === 'l' ? 8 : 12).translate(0, .85, 0), cm, NC * 3); ct.castShadow = true; ct.receiveShadow = true; scene.add(ct);
    let n = 0;
    for (let i = 0, t = 0; i < NC && t < NC * 40; t++) {
      const p = landPoint(1, 14, .6); if (!p || biome(p[0], p[1]) !== 1) continue; const [x, z, h] = p, H = rnd(2.5, 5.5); i++;
      M4.compose(V.set(x, h - .2, z), Q.identity(), S.set(1, H / 1.7, 1)); ct.setMatrixAt(n++, M4);
      for (const sd of [-1, 1]) if (Math.random() < .7) { const ah = rnd(.35, .6) * H; M4.compose(V.set(x + sd * .55, h + ah, z), Q.identity(), S.set(.75, rnd(.5, .9) * H / 3.4, .75)); ct.setMatrixAt(n++, M4); }
      W.obstacles.push({ x, z, r: .5 });
    }
    ct.count = n;
    const NA = { h: 90, m: 70, l: 40 }[q], at = new THREE.InstancedMesh(new THREE.CylinderGeometry(.14, .26, 1, 7).translate(0, .5, 0), barkMat, NA * 3);
    const ac = new THREE.InstancedMesh(clumpGeo(), new THREE.MeshStandardMaterial({ map: leaf, alphaTest: .5, side: THREE.DoubleSide, roughness: .85, color: 0xc8d890 }), NA * 3);
    at.castShadow = ac.castShadow = true; at.receiveShadow = ac.receiveShadow = true; scene.add(at, ac); let na = 0, nc = 0;
    for (let i = 0, t = 0; i < NA && t < NA * 40; t++) {
      const p = landPoint(1, 12, .5); if (!p || biome(p[0], p[1]) !== 2) continue; const [x, z, h] = p, H = rnd(4, 6.5), w = rnd(2.4, 3.6); i++;
      M4.compose(V.set(x, h - .2, z), Q.setFromEuler(E.set(rnd(-.12, .12), 0, rnd(-.12, .12))), S.set(1, H, 1)); at.setMatrixAt(na++, M4);
      for (let k = 0; k < 3; k++) { M4.compose(V.set(x + rnd(-1.4, 1.4), h + H + rnd(-.1, .3), z + rnd(-1.4, 1.4)), Q.setFromEuler(E.set(0, rnd(0, 6), 0)), S.set(w, .38, w)); ac.setMatrixAt(nc++, M4); }
      W.obstacles.push({ x, z, r: .3 }); W.acacia = W.acacia || []; W.acacia.push({ x, z, r: w * 1.1 });
    }
    at.count = na; ac.count = nc;
  }

  /* ---------- GPU grass that follows the player and sways in the wind ---------- */
  const GN = { h: 18000, m: 11000, l: 4500 }[q], GT = { h: 64, m: 52, l: 38 }[q], HR = 256;
  const hd = new Float32Array(HR * HR * 4);
  for (let j = 0; j < HR; j++) for (let i = 0; i < HR; i++) {
    const x = (i / (HR - 1) - .5) * WS, z = (j / (HR - 1) - .5) * WS, h = height(x, z), s = slopeAt(x, z), f = forest(x, z);
    const B = biomeW(x, z);
    const m = (h > .9 && h < 15 && s < .95 ? (f > .55 ? .45 : 1) * (.55 + .45 * fbm(x * .05, z * .05, 2)) : 0) * (1 - B.d) * (1 + B.w * .4);
    hd.set([h, m, B.s, 1], (j * HR + i) * 4);
  }
  const htex = new THREE.DataTexture(hd, HR, HR, THREE.RGBAFormat, THREE.FloatType); htex.needsUpdate = true;
  const gU = { uC: { value: new THREE.Vector2() }, uT: { value: GT }, uH: { value: htex }, uW: { value: WS }, uTime: { value: 0 } };
  const bg = bladeGeo(), ig = new THREE.InstancedBufferGeometry();
  ig.index = bg.index; for (const k of ['position', 'normal', 'color']) ig.setAttribute(k, bg.attributes[k]);
  const ofs = new Float32Array(GN * 3); for (let i = 0; i < GN; i++) ofs.set([Math.random() * GT, Math.random() * GT, Math.random()], i * 3);
  ig.setAttribute('ofs', new THREE.InstancedBufferAttribute(ofs, 3)); ig.instanceCount = GN;
  const gm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, side: THREE.DoubleSide });
  gm.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, gU);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
attribute vec3 ofs;uniform vec2 uC;uniform float uT,uW,uTime;uniform sampler2D uH;
vec3 sH(vec2 p){vec2 g=(p/uW+.5)*${HR - 1}.;ivec2 i=ivec2(floor(g));vec2 f=fract(g);ivec2 lo=ivec2(0),hi=ivec2(${HR - 1});
 vec3 a=texelFetch(uH,clamp(i,lo,hi),0).xyz,b=texelFetch(uH,clamp(i+ivec2(1,0),lo,hi),0).xyz,c=texelFetch(uH,clamp(i+ivec2(0,1),lo,hi),0).xyz,d=texelFetch(uH,clamp(i+ivec2(1,1),lo,hi),0).xyz;
 return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}`)
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal=vec3(0.,1.,0.);')
      .replace('#include <color_vertex>', '#include <color_vertex>\nvec2 wp=uC+mod(ofs.xy-uC+uT*.5,uT)-uT*.5;vec3 hm=sH(wp);vColor.rgb*=.72+.56*fract(ofs.z*7.31);vColor.rgb=mix(vColor.rgb,vColor.rgb*vec3(2.1,1.5,.5),hm.z);')
      .replace('#include <begin_vertex>', `
float an=ofs.z*6.2831,ca=cos(an),sa=sin(an);vec3 transformed=position;transformed.xz=mat2(ca,-sa,sa,ca)*transformed.xz;
float k=hm.y*smoothstep(uT*.5,uT*.3,length(wp-uC))*(.7+fract(ofs.z*13.7)*.7);transformed*=k;
float bend=position.y*position.y,w=sin(uTime*1.6+wp.x*.12+wp.y*.08)*.6+sin(uTime*2.9+wp.x*.37-wp.y*.21)*.25;
transformed.x+=w*bend*.5*k;transformed.z+=w*bend*.25*k;transformed+=vec3(wp.x,hm.x-.03,wp.y);`);
  };
  const grass = new THREE.Mesh(ig, gm); grass.frustumCulled = false; grass.receiveShadow = true; scene.add(grass);

  /* ---------- the den: rocks around a twig nest and a burrow ---------- */
  const den = { x: 18, z: 22, y: height(18, 22) }; // the den sits in its own clearing in the forest
  W.den = den;
  {
    const g = new THREE.Group(); g.position.set(den.x, den.y, den.z);
    const rg = rockGeo(2);
    for (let i = 0; i < 6; i++) {
      const a = -1.1 + i * .55 + Math.PI, s = rnd(.7, 1.15), x = Math.cos(a) * 3.2, z = Math.sin(a) * 3.2;
      const m = new THREE.Mesh(rg, W.rockMat); m.position.set(x, s * .3 + height(den.x + x, den.z + z) - den.y, z); m.scale.set(s * 1.3, s * .9, s * 1.2); m.rotation.y = rnd(0, 6);
      m.castShadow = m.receiveShadow = true; g.add(m); W.obstacles.push({ x: den.x + x, z: den.z + z, r: s * 1.1 });
    }
    const hole = new THREE.Mesh(new THREE.SphereGeometry(1.1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x0b0805, roughness: 1 }));
    hole.scale.set(.6, .35, .5); hole.position.set(-2.4, .05, 0); hole.rotation.z = .25; g.add(hole);
    const nest = new THREE.Mesh(new THREE.TorusGeometry(1, .32, 8, 22), new THREE.MeshStandardMaterial({ map: bark.map, color: 0xb89a70, roughness: 1 }));
    nest.rotation.x = -Math.PI / 2; nest.position.y = .15; nest.receiveShadow = true; g.add(nest);
    scene.add(g);
  }

  /* ---------- props that make each named place recognisable (instanced, hidden when far away) ---------- */
  W.props = [];
  const prop = (geo, mat, list, cx, cz, shadow = true) => { // list of [x, z, sx, sy, sz, yaw, yOff]
    const im = new THREE.InstancedMesh(geo, mat, list.length); im.castShadow = shadow; im.receiveShadow = true;
    list.forEach(([x, z, sx, sy, sz, yaw = 0, yo = 0], i) => { im.setMatrixAt(i, M4.compose(V.set(x, height(x, z) + yo, z), Q.setFromEuler(E.set(0, yaw, 0)), S.set(sx, sy, sz))); });
    scene.add(im); W.props.push({ im, x: cx, z: cz, r: q === 'l' ? 70 : 110 }); return im;
  };
  const stone = new THREE.MeshStandardMaterial({ color: 0x8f8574, roughness: .95, map: ground.map }), mossy = new THREE.MeshStandardMaterial({ color: 0x6f7560, roughness: 1 });
  { // Sunken Temple: broken pillars, a stepped plinth and fallen walls
    const L = [], Wl = [], c = { x: -46, z: -50 };
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283, x = c.x + Math.cos(a) * 9, z = c.z + Math.sin(a) * 6.5, hh = i % 3 === 1 ? rnd(.8, 1.6) : rnd(2.6, 4.2); L.push([x, z, .55, hh, .55, a, hh / 2 - .1]); W.obstacles.push({ x, z, r: .7 }); }
    prop(new THREE.CylinderGeometry(.9, 1, 1, 10), stone, L, c.x, c.z);
    for (const [dx, dz, w, h, d, yw] of [[0, 0, 7, .6, 5, 0], [0, 0, 5, 1.2, 3.4, 0], [0, 0, 2.6, 1.9, 2, 0], [-12, 5, 6, 1.4, .8, .4], [11, -6, 4.5, .9, .8, -.3], [3, 10, 3, .5, 2.5, .9]]) { Wl.push([c.x + dx, c.z + dz, w, h, d, yw, h / 2 - .15]); W.obstacles.push({ x: c.x + dx, z: c.z + dz, r: Math.min(w, d) * .6 }); }
    prop(new THREE.BoxGeometry(1, 1, 1), mossy, Wl, c.x, c.z);
  }
  { // Granite Kopje and Lone sun rocks: big rounded boulders
    const L = [], rg = rockGeo(2);
    for (const [cx, cz, n, big] of [[-30, 130, 9, 4.2], [118, -22, 5, 2.2], [-12, 40, 3, 1.3], [128, 142, 3, 1.5]]) { L.length = 0; for (let i = 0; i < n; i++) {
      const a = rnd(0, 6.28), d = i ? rnd(2, big * 2.2) : 0, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d, sc = big * (i ? rnd(.45, .85) : 1);
      L.push([x, z, sc * 1.2, sc * .8, sc, rnd(0, 6), sc * .25]); W.obstacles.push({ x, z, r: sc * .95 });
    } prop(rg, W.rockMat, L, cx, cz); }
  }
  { // Termite Mounds
    const L = [], mat = new THREE.MeshStandardMaterial({ color: 0xa0643a, roughness: 1, map: ground.map });
    for (let i = 0; i < 9; i++) { const a = rnd(0, 6.28), d = rnd(0, 10), x = 64 + Math.cos(a) * d, z = 108 + Math.sin(a) * d, h = rnd(1.4, 3.2); L.push([x, z, h * .4, h, h * .4, rnd(0, 6), -.1]); W.obstacles.push({ x, z, r: h * .38 }); }
    const g = new THREE.ConeGeometry(1, 1, 9, 3); g.translate(0, .5, 0); { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) * (1 + Math.sin(y * 9 + i) * .08)); } g.computeVertexNormals(); }
    prop(g, mat, L, 64, 108);
  }
  { // burrow holes: Old Burrows, Termite Mounds, Mongoose Warren
    const L = [];
    const hg = new THREE.SphereGeometry(1, 12, 6, 0, 6.283, 0, Math.PI / 2), hm = new THREE.MeshStandardMaterial({ color: 0x0b0805, roughness: 1 });
    for (const [cx, cz, n] of [[70, -50, 6], [64, 108, 3], [-70, 96, 6]]) { L.length = 0; for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), d = rnd(0, 6), x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d; L.push([x, z, .7, .3, .55, a, .02]); } prop(hg, hm, L, cx, cz, false); }
    const M2 = [], rg = rockGeo(1); // dirt spoil heaps beside the warren holes
    for (let i = 0; i < 8; i++) { const a = rnd(0, 6.28), d = rnd(1, 7), x = -70 + Math.cos(a) * d, z = 96 + Math.sin(a) * d; M2.push([x, z, 1.1, .35, .9, a, 0]); }
    prop(rg, new THREE.MeshStandardMaterial({ color: 0x7b5a3a, roughness: 1 }), M2, -70, 96, false);
  }
  { // Palm Oasis: palms built from a curved trunk and drooping fronds, one draw call
    const parts = [], tr = new THREE.CylinderGeometry(.16, .26, 7, 7, 6, true); { const p = tr.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + 3.5; p.setY(i, y); p.setX(i, p.getX(i) + (y / 7) ** 2 * 1.4); } }
    parts.push([tr, 0x7a5c3c]);
    for (let f = 0; f < 8; f++) { const g = new THREE.PlaneGeometry(.9, 3.4, 1, 5); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = p.getY(i) + 1.7; p.setY(i, 0); p.setZ(i, v); p.setY(i, -((v / 3.4) ** 2) * 1.6); p.setX(i, p.getX(i) * Math.sin(Math.PI * Math.min(1, v / 3.4 + .1))); } g.rotateY(f / 8 * 6.283); g.translate(1.4, 7, 0); parts.push([g, 0x4f7a2a]); }
    const gs = parts.map(([g, c]) => { g = g.toNonIndexed(); const n = g.attributes.position.count, col = new Float32Array(n * 3); C.setHex(c); for (let i = 0; i < n; i++) col.set([C.r, C.g, C.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.deleteAttribute('uv'); return g; });
    const pos = [], col = []; for (const g of gs) { pos.push(...g.attributes.position.array); col.push(...g.attributes.color.array); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); pg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); pg.computeVertexNormals();
    const L = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + rnd(-.2, .2), d = rnd(9, 14), x = 134 + Math.cos(a) * d, z = 58 + Math.sin(a) * d, s2 = rnd(.8, 1.15); L.push([x, z, s2, s2, s2, a + Math.PI, -.1]); W.obstacles.push({ x, z, r: .35 }); W.canopy.push({ x: x + Math.cos(a + Math.PI) * 1.4, z: z + Math.sin(a + Math.PI) * 1.4, r: 2.6, y0: 5, y1: 8, keep: 1 }); }
    prop(pg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, side: THREE.DoubleSide }), L, 134, 58);
    W.palms = L.map(([x, z]) => ({ x, z, r: 3 }));
  }
  { // lotus pads on the lagoon and rice clumps in the paddies
    const L = []; for (let i = 0; i < 70; i++) { const a = rnd(0, 6.28), d = Math.sqrt(Math.random()) * 20, x = -108 + Math.cos(a) * d, z = 40 + Math.sin(a) * d; if (height(x, z) < -.4) L.push([x, z, rnd(.5, 1.1), 1, rnd(.5, 1.1), rnd(0, 6), -height(x, z) + WATER + .04]); }
    const pad = new THREE.CircleGeometry(1, 10, .3, 5.9); pad.rotateX(-Math.PI / 2);
    prop(pad, new THREE.MeshStandardMaterial({ color: 0x3f7a35, roughness: .6, side: THREE.DoubleSide }), L, -108, 40, false);
    const F = L.filter((_, i) => i % 5 === 0).map(([x, z, , , , yw, yo]) => [x + .3, z, .22, .22, .22, yw, yo + .1]);
    prop(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: 0xf2a0c4, roughness: .5, emissive: 0x401020 }), F, -108, 40, false);
    const Rc = []; for (let i = 0; i < 260; i++) { const x = rnd(40, 76), z = rnd(44, 80), h = height(x, z); if (Math.hypot(x - 58, z - 62) < 17 && h < 0) Rc.push([x, z, 1.1, rnd(.9, 1.3), 1.1, rnd(0, 6), -h - .02]); }
    prop(bladeGeo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8, side: THREE.DoubleSide }), Rc, 58, 62, false);
  }
  { // Nilgiri Falls: a sheet of falling water with scrolling streaks, spray and a pool
    const cv = document.createElement('canvas'); cv.width = 64; cv.height = 256; const g = cv.getContext('2d');
    g.fillStyle = '#cfe7ef'; g.fillRect(0, 0, 64, 256); for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .8})`; g.fillRect(Math.random() * 64, Math.random() * 256, 1 + Math.random() * 2, 10 + Math.random() * 40); }
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 1.5); t.colorSpace = THREE.SRGBColorSpace; W.fallsTex = t;
    const top = height(10, -103) + .5, fg = new THREE.PlaneGeometry(4.2, top + 1, 1, 6); { const p = fg.attributes.position; for (let i = 0; i < p.count; i++) { const k = (p.getY(i) + (top + 1) / 2) / (top + 1); p.setZ(i, (1 - k) * 2.5 - (k ** 3) * 1.2); } }
    const fm = new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ map: t, transparent: true, opacity: .85, roughness: .2, emissive: 0x2a4a55, side: THREE.DoubleSide, depthWrite: false }));
    fm.position.set(10, (top - 1) / 2, -100.5); scene.add(fm); W.props.push({ im: fm, x: 10, z: -100, r: 120 });
    const spray = new THREE.Mesh(new THREE.SphereGeometry(3, 12, 6, 0, 6.283, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .22, depthWrite: false }));
    spray.scale.set(1.3, .5, 1); spray.position.set(10, 0, -97.5); scene.add(spray); W.props.push({ im: spray, x: 10, z: -100, r: 80 });
  }
  { // eagle eyrie: a big stick nest on Eagle Peak
    const nest = new THREE.Mesh(new THREE.TorusGeometry(1.4, .5, 7, 16), new THREE.MeshStandardMaterial({ map: bark.map, color: 0x9a7a55, roughness: 1 }));
    nest.rotation.x = -Math.PI / 2; nest.position.set(34, height(34, -122) + .3, -122); nest.castShadow = true; scene.add(nest); W.props.push({ im: nest, x: 34, z: -122, r: 100 });
  }
  { // Turtle Islet: a lone palm-shaded rock and a few turtle shells on the sand
    const L = []; for (let i = 0; i < 4; i++) { const a = rnd(0, 6.28), d = rnd(2, 6), x = 128 + Math.cos(a) * d, z = 142 + Math.sin(a) * d; L.push([x, z, .7, .32, .9, a, .05]); }
    const sh = new THREE.SphereGeometry(1, 10, 6, 0, 6.283, 0, Math.PI / 2);
    prop(sh, new THREE.MeshStandardMaterial({ color: 0x5b5a34, roughness: .7 }), L, 128, 142);
  }

  /* ---------- per-frame update ---------- */
  W.update = (dt, now, px, py, pz, tod) => {
    gU.uC.value.set(px, pz); gU.uTime.value = now;
    if (W.fallsTex) W.fallsTex.offset.y = now * 1.6;
    waterN.offset.x = now * .012; waterN.offset.y = now * .007;
    water.position.y = WATER + Math.sin(now * .7) * .03;
    const sa = tod * Math.PI * 2 - Math.PI / 2, sd = V.set(Math.cos(sa) * .6, Math.sin(sa), .45).normalize();
    skyU.top.value.copy(key(tod, 1)); skyU.bot.value.copy(key(tod, 2)); skyU.sun.value.copy(sd); skyU.sunC.value.copy(key(tod, 3)).multiplyScalar(Math.max(0, sd.y + .15));
    scene.fog.color.copy(skyU.bot.value); sun.color.copy(key(tod, 3)); sun.intensity = key(tod, 4); hemi.intensity = key(tod, 5);
    scene.environmentIntensity = .25 + key(tod, 5) * .5;
    { const rn = W.rain || 0; if (rn > 0) { sun.intensity *= 1 - .65 * rn; hemi.intensity *= 1 - .3 * rn; scene.fog.color.lerp(cA.setHex(0x8a949c), rn * .6); skyU.top.value.lerp(cB.setHex(0x6a747c), rn * .7); skyU.bot.value.lerp(cB, rn * .5); } }
    if (sd.y < 0) sd.negate(); // the moon lights the night
    sun.position.set(px + sd.x * 100, py + Math.max(sd.y, .3) * 100, pz + sd.z * 100); sun.target.position.set(px, py, pz);
    envT += dt; if (envT > 6) { envT = 0; const rt = pmrem.fromScene(envScene, 0, .1, 100); scene.environment = rt.texture; if (envRT) envRT.dispose(); envRT = rt; }
  };
  W.sky = sky; W.skyMat = skyMat;

  /* ---------- Quaternius Stylized Nature models (CC0), instanced and distance-culled ---------- */
  const near = q === 'h' ? 130 : q === 'm' ? 95 : 58, nearS = q === 'h' ? 50 : q === 'm' ? 40 : 28;
  W.view = { x: 0, z: 0, fx: 0, fz: 1, c: -1 };
  let natures = [], cullT = 99;
  W.loadNature = gltf => {
    for (const m of W.procVeg) scene.remove(m);
    W.obstacles = W.obstacles.filter(o => !o.veg); W.canopy = W.canopy.filter(c => c.keep);
    const root = gltf.scene; root.updateMatrixWorld(true);
    const ok = { // placement rules by kind
      tree: (h, s, f) => h > 1.3 && h < 15 && s < .75 && Math.random() < (f > .52 ? .9 : .06),
      pine: (h, s, f) => h > 3 && h < 20 && s < .85 && Math.random() < (f > .5 || h > 10 ? .9 : .04),
      any: (h, s) => h > 1.2 && h < 16 && s < .8,
      under: (h, s, f) => h > .9 && h < 13 && s < .9 && Math.random() < (f > .5 ? .9 : .3),
      forest: (h, s, f) => h > 1 && h < 13 && s < .8 && f > .5,
      rock: (h, s) => h > -1 && h < 27 && s < 1.6,
      meadow: (h, s, f) => h > 1 && h < 9 && s < .6 && f < .48,
    };
    const K = [
      ['CommonTree_', [1, 2, 3, 4, 5], [7, 11], { h: 300, m: 220, l: 100 }, 'tree', 1],
      ['Pine_', [1, 2, 3, 4, 5], [9, 15], { h: 260, m: 190, l: 85 }, 'pine', 1],
      ['DeadTree_', [1, 3], [5, 8], { h: 40, m: 30, l: 18 }, 'any', 1],
      ['Rock_Medium_', [1, 2, 3], [.6, 3.2], { h: 260, m: 200, l: 140 }, 'rock', 2],
      ['Bush_Common', ['_Flowers'], [1, 1.8], { h: 520, m: 360, l: 200 }, 'under', 0],
      ['Fern_', [1], [.7, 1.1], { h: 420, m: 300, l: 150 }, 'forest', 0],
      ['Plant_', [1], [.5, .9], { h: 300, m: 200, l: 100 }, 'any', 0],
      ['Mushroom_Common', [''], [.25, .4], { h: 160, m: 100, l: 50 }, 'forest', 0],
      ['Flower_', ['3_Group', '4_Group'], [.35, .55], { h: 600, m: 400, l: 200 }, 'meadow', 0],
    ];
    const T = new THREE.Matrix4(), Rm = new THREE.Matrix4(), Sm = new THREE.Matrix4(), box = new THREE.Box3(), sz = new THREE.Vector3(), ctr = new THREE.Vector3();
    for (const [pre, ids, hr, counts, rule, big] of K) {
      const protos = ids.map(i => root.getObjectByName(pre + i)).filter(Boolean); if (!protos.length) continue;
      const per = Math.ceil(counts[q] / protos.length);
      for (const r of protos) {
        box.setFromObject(r); box.getSize(sz); box.getCenter(ctr);
        const parts = []; r.traverse(o => { if (o.isMesh) parts.push(o); });
        const base = new THREE.Matrix4().makeTranslation(-ctr.x, -box.min.y, -ctr.z), place = [];
        for (let t = 0, n = 0; n < per && t < per * 30; t++) {
          const x = rnd(-HALF * .82, HALF * .82), z = rnd(-HALF * .82, HALF * .82), h = height(x, z), s = slopeAt(x, z);
          if (!ok[rule](h, s, forest(x, z))) continue;
          { const bi = biome(x, z); if (bi === 1 && pre !== 'DeadTree_' && big !== 2) continue; if (bi === 2 && big === 1 && Math.random() > .12) continue; }
          const H = rnd(hr[0], hr[1]), sc = H / sz.y, yaw = rnd(0, 6.283);
          const M = new THREE.Matrix4().multiplyMatrices(T.makeTranslation(x, h - (big === 1 ? .25 : .05), z), Rm.makeRotationY(yaw)).multiply(Sm.makeScale(sc, sc, sc)).multiply(base);
          place.push({ x, z, M, y: h - (big === 1 ? .25 : .05), H }); n++;
          const fr = Math.max(sz.x, sz.z) * sc / 2;
          if (big === 1) { W.obstacles.push({ x, z, r: Math.max(.3, H * .035) }); if (!pre.startsWith('Dead')) W.canopy.push({ x, z, r: fr * .8, y0: h + H * .35, y1: h + H }); }
          if (big === 2 && H > 1) W.obstacles.push({ x, z, r: fr * .8 });
        }
        const ims = parts.map(o => {
          const mats = [].concat(o.material);
          for (const m of mats) {
            m.envMapIntensity = .5; m.vertexColors = false; m.needsUpdate = true; // the kit's vertex colours are shader masks, not colours
            if (/lea|pine|bush|fern|plant|flower|grass/i.test(m.name + o.name) && !m.userData.wind) {
              m.userData.wind = 1; m.side = THREE.DoubleSide;
              m.onBeforeCompile = sh => { sh.uniforms.uTime = gU.uTime; sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>',
                '#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec3 ip=vec3(instanceMatrix[3]);float wv=sin(uTime*1.4+ip.x*.3+ip.z*.2)+.4*sin(uTime*3.1+ip.x);transformed.x+=wv*.012*max(position.y,0.);transformed.z+=wv*.006*max(position.y,0.);\n#endif'); };
            }
          }
          const im = new THREE.InstancedMesh(o.geometry, o.material, place.length); im.castShadow = big > 0; im.receiveShadow = true; im.count = 0; im.frustumCulled = false;
          scene.add(im); return { im, pm: o.matrixWorld.clone() };
        });
        // big trees also get a camera-facing impostor image for the far distance
        let bb = null;
        if (big === 1 && q !== 'l') { // Low hides the far distance in fog anyway
          const tex = impostor(r, box), bm = new THREE.MeshStandardMaterial({ map: tex, alphaTest: .45, transparent: false, roughness: 1, side: THREE.DoubleSide });
          bm.onBeforeCompile = sh => { sh.uniforms.uCam = bbCam; sh.vertexShader = 'uniform vec3 uCam;\n' + sh.vertexShader
            .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0., 1., 0.);')
            .replace('#include <begin_vertex>', 'vec3 ip = vec3(instanceMatrix[3]); vec3 toC = normalize(vec3(uCam.x - ip.x, 0., uCam.z - ip.z) + 1e-5); vec3 transformed = vec3(toC.z, 0., -toC.x) * position.x + vec3(0., position.y, 0.);'); };
          const aspect = Math.max(sz.x, sz.z) / sz.y, pg = new THREE.PlaneGeometry(aspect, 1).translate(0, .5, 0);
          bb = new THREE.InstancedMesh(pg, bm, place.length); bb.count = 0; bb.frustumCulled = false; scene.add(bb);
        }
        natures.push({ place, ims, R: big ? near : nearS, bb });
      }
    }
    cullT = 99;
  };
  const tmp = new THREE.Matrix4(), bbCam = { value: new THREE.Vector3() };
  // render a tree model once into a transparent image, seen from the side, for use far away
  function impostor(obj, box) {
    const rt = new THREE.WebGLRenderTarget(256, 256), sc = new THREE.Scene(), sz = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
    const half = Math.max(sz.x, sz.z, sz.y) / 2, aspect = Math.max(sz.x, sz.z) / sz.y;
    const oc = new THREE.OrthographicCamera(-sz.y * aspect / 2, sz.y * aspect / 2, sz.y / 2, -sz.y / 2, .1, half * 6);
    oc.position.set(c.x, c.y, c.z + half * 3); oc.lookAt(c);
    sc.add(new THREE.AmbientLight(0xffffff, 1.6), new THREE.DirectionalLight(0xffffff, 1.2));
    const cl = obj.clone(true); cl.traverse(o => { if (o.isMesh) o.frustumCulled = false; }); sc.add(cl);
    const prevT = R.getRenderTarget(), prevC = R.getClearColor(new THREE.Color()), prevA = R.getClearAlpha();
    R.setRenderTarget(rt); R.setClearColor(0x000000, 0); R.clear(); R.render(sc, oc); R.setRenderTarget(prevT); R.setClearColor(prevC, prevA);
    return rt.texture;
  }
  // draw only instances near the player and inside a widened view cone of the camera
  W.cull = (px, pz) => {
    const v = W.view;
    for (const p of W.props) p.im.visible = !!p.im.userData.always || Math.hypot(p.x - px, p.z - pz) < p.r;
    for (const n of natures) {
      let c = 0; const R2 = n.R * n.R;
      for (const p of n.place) { const dx = p.x - px, dz = p.z - pz, d2 = dx * dx + dz * dz; if (d2 > R2) continue;
        if (d2 > 144) { const vx = p.x - v.x, vz = p.z - v.z, l = Math.hypot(vx, vz) || 1; if ((vx * v.fx + vz * v.fz) / l < v.c) continue; } for (const { im, pm } of n.ims) im.setMatrixAt(c, tmp.multiplyMatrices(p.M, pm)); c++; }
      for (const { im } of n.ims) { im.count = c; im.instanceMatrix.needsUpdate = true; }
      if (n.bb) { // far trees as impostors, out to about twice the model distance
        let b = 0; const F2 = (n.R * 2.3) ** 2;
        for (const p of n.place) { const dx = p.x - px, dz = p.z - pz, d2 = dx * dx + dz * dz; if (d2 <= R2 || d2 > F2) continue; const vx = p.x - v.x, vz = p.z - v.z, l = Math.hypot(vx, vz) || 1; if ((vx * v.fx + vz * v.fz) / l < v.c) continue;
          tmp.makeScale(p.H, p.H, p.H).setPosition(p.x, p.y, p.z); n.bb.setMatrixAt(b++, tmp); }
        n.bb.count = b; n.bb.instanceMatrix.needsUpdate = true;
      }
    }
  };
  const upd = W.update;
  W.update = (dt, now, px, py, pz, tod) => { upd(dt, now, px, py, pz, tod); if (W.view) bbCam.value.set(W.view.x, 0, W.view.z); cullT += dt; if (cullT > .25) { cullT = 0; W.cull(px, pz); } };
  return W;
}
