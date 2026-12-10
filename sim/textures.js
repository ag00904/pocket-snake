// Procedural, tileable textures generated at load time (no image downloads).
import * as THREE from '../three.module.min.js';

const hs = (x, y) => { const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return h - Math.floor(h); };
// periodic value noise: period px (x) and py (y)
export function pn(x, y, px, py = px) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const mx = a => ((a % px) + px) % px, my = a => ((a % py) + py) % py;
  const a = hs(mx(xi), my(yi)), b = hs(mx(xi + 1), my(yi)), c = hs(mx(xi), my(yi + 1)), d = hs(mx(xi + 1), my(yi + 1));
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
// tileable fbm over u,v in [0,1): base frequencies bu, bv (integers)
export function tf(u, v, bu, bv = bu, oct = 4) {
  let s = 0, a = .5, fu = bu, fv = bv, n = 0;
  for (let i = 0; i < oct; i++) { s += a * pn(u * fu, v * fv, fu, fv); n += a; fu *= 2; fv *= 2; a *= .5; }
  return s / n;
}
function make(w, h, fn, { srgb = true } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'), d = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const o = (y * w + x) * 4, r = fn(x / w, y / h, x, y);
    d.data[o] = r[0]; d.data[o + 1] = r[1]; d.data[o + 2] = r[2]; d.data[o + 3] = r[3] ?? 255;
  }
  g.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function normalFrom(w, h, hf, strength) {
  const H = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) H[y * w + x] = hf(x / w, y / h);
  return make(w, h, (u, v, x, y) => {
    const l = H[y * w + (x - 1 + w) % w], r = H[y * w + (x + 1) % w], t = H[((y - 1 + h) % h) * w + x], b = H[((y + 1) % h) * w + x];
    const nx = (l - r) * strength, ny = (b - t) * strength, L = Math.hypot(nx, ny, 1);
    return [(nx / L * .5 + .5) * 255, (ny / L * .5 + .5) * 255, (1 / L * .5 + .5) * 255];
  }, { srgb: false });
}
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

export function groundTex() {
  const f = (u, v) => tf(u, v, 6, 6, 5) * .65 + tf(u, v, 24, 24, 3) * .35;
  const map = make(256, 256, (u, v) => {
    const n = f(u, v), peb = hs(Math.floor(u * 256) * 1.7, Math.floor(v * 256) * 2.3) > .992 ? .7 : 1;
    const k = (.7 + n * .5) * peb * 255; return [k, k * .97, k * .92];
  });
  return { map, nor: normalFrom(256, 256, f, 5) };
}
export function barkTex() {
  const f = (u, v) => pn(u * 16, v * 2, 16, 2) * .55 + pn(u * 40, v * 5, 40, 5) * .3 + pn(u * 90, v * 12, 90, 12) * .15;
  const map = make(128, 256, (u, v) => { const n = f(u, v); return mix([52, 38, 26], [128, 104, 80], n * n * 1.3); });
  return { map, nor: normalFrom(128, 256, f, 7) };
}
export function needleTex() {
  return make(128, 128, (u, v) => {
    const n = pn(u * 32, v * 6, 32, 6) * .6 + pn(u * 64, v * 24, 64, 24) * .4;
    return mix([14, 40, 22], [52, 92, 44], n);
  });
}
export function leafTex(hue = 95) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  for (let i = 0; i < 230; i++) {
    const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * 105, x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r, l = 34 + Math.random() * 26;
    g.save(); g.translate(x, y); g.rotate(Math.random() * 6.283);
    g.fillStyle = `hsl(${hue - 12 + Math.random() * 30},${40 + Math.random() * 25}%,${18 + Math.random() * 24}%)`;
    g.beginPath(); g.ellipse(0, 0, l * .24, l * .5, 0, 0, 7); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(0, -l * .48); g.lineTo(0, l * .48); g.stroke(); g.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
export function furTex() {
  return make(128, 128, (u, v) => { const k = (.8 + .2 * tf(u, v, 32, 6, 3)) * 255; return [k, k, k]; });
}
export function waterNormal() {
  return normalFrom(256, 256, (u, v) => tf(u, v, 4, 4, 5), 4);
}
export function eggTex() {
  return make(128, 128, (u, v, x, y) => {
    const s = hs(x * 1.3, y * 2.1) > .985 ? .75 : 1, n = .92 + .08 * tf(u, v, 8, 8, 3);
    return [240 * n * s, 232 * n * s, 214 * n * s];
  });
}
// Python-style skin: dorsal blotches, side spots, cream belly with scutes, and a diamond scale grid.
export function skinTex(p) {
  const W = 128, H = 512;
  const scale = (u, v) => {
    const sv = v * 160, row = Math.floor(sv), su = u * 40 + (row % 2) * .5;
    const fx = su - Math.floor(su), fy = sv - row, d = Math.abs(fx - .5) + Math.abs(fy - .5);
    return 1 - Math.min(1, Math.max(0, (d - .32) / .2));
  };
  const map = make(W, H, (u, v) => {
    const side = Math.abs(u - .5) * 2, um = Math.abs(u - .5);
    let c;
    if (side > .8) { const sc = ((v * 128) % 1) < .12 ? .82 : 1; c = p.belly.map(x => x * sc); }
    else {
      const n = tf(um * 2 % 1, v, 3, 12, 4), n2 = tf((um * 2 + .37) % 1, (v + .21) % 1, 4, 16, 3);
      c = p.base.slice();
      if (p.bands) { const vv = v * p.bands + side * .35, f = vv - Math.floor(vv); if (f < .14) c = mix(p.mid, p.base, f / .14 * .5); c = mix(c, p.dark, n * .3); } // king cobra: pale chevron bands
      else if (side < .72) {
        if (n > .6) c = mix(p.mid, p.base, Math.min(1, (n - .6) * 6));
        if (n > .54 && n <= .6) c = p.edge.slice(); else if (n > .48 && n <= .54) c = p.dark.slice();
      }
      if (side > .42 && side < .8 && n2 > .6) c = mix(p.dark, p.edge, Math.min(1, (n2 - .6) * 5));
      if (side < .1) c = c.map(x => x * .9);
    }
    const k = .74 + .26 * scale(u, v);
    return c.map(x => Math.min(255, x * k));
  });
  return { map, nor: normalFrom(W, H, scale, 3.5) };
}
