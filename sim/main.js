import * as THREE from '../three.module.min.js';
import { createWorld, height, landPoint, forest, WS, HALF, WATER, rnd, PLACES, placeAt, zoneAt, ZONES, insideIsland, RIVER } from './world.js';
import { Snake } from './snake.js';
import { Fauna } from './animals.js';
import { eggTex } from './textures.js';
import { store, cfg, DIFF } from './config.js';
import * as SV from './saves.js';
import { thumb } from './saves.js';
import { createEffects } from './effects.js';
import { GLTFLoader } from './lib/GLTFLoader.js';
import { Soundscape } from './audio.js';
import { MeshoptDecoder } from './lib/meshopt_decoder.module.js';
import { KTX2Loader } from './lib/KTX2Loader.js';
import { EffectComposer } from './lib/postprocessing/EffectComposer.js';
import { RenderPass } from './lib/postprocessing/RenderPass.js';
import { UnrealBloomPass } from './lib/postprocessing/UnrealBloomPass.js';
import { OutputPass } from './lib/postprocessing/OutputPass.js';
import { ShaderPass } from './lib/postprocessing/ShaderPass.js';
import { prof, save, levelOf, xpAt, addXP, totalStars, UPGRADES, MAXUP, upCost, buyUp, SKINS, ACH, stat, rollDaily, dailyDefs, claimDaily, bump, nextAch } from './progress.js';
import { CHAPTERS, ALL, byId, MissionRun } from './missions.js';
import { rockGeo, slopeAt } from './world.js';
import { PALS } from './snake.js';
import { SPECIES, speciesById } from './species.js';
import { BIOMES, biome, biomeW } from './world.js';

const $ = id => document.getElementById(id);
let SP = SPECIES[0];

const cv = $('gl');
const R = new THREE.WebGLRenderer({ canvas: cv, antialias: cfg.q !== 'l', powerPreference: 'high-performance' });
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(58, 1, .1, 1500);
const W = createWorld(scene, R, cfg.q), fauna = new Fauna(scene);
const RANKS = [[0, 'Hatchling'], [4, 'Juvenile'], [8, 'Adult'], [14, 'Python'], [24, 'Anaconda'], [40, 'Titanoboa']];
const rankOf = l => { let r = 0; RANKS.forEach(([m], i) => { if (l >= m) r = i; }); return r; };
const NAMES = ['Sasha', 'Nala', 'Kaa', 'Maya', 'Zuri', 'Asha', 'Kiara', 'Esme'];

let mode = 'life', state = 'start', P, player, L = null, tod = .27, camYaw = 0, M = null, curDef = null;
const camPos = new THREE.Vector3(), look = new THREE.Vector3(), V = new THREE.Vector3();

/* ---------- objective beacon ---------- */
const beacon = new THREE.Mesh(new THREE.CylinderGeometry(.35, .35, 60, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xffc46b, transparent: true, opacity: .28, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }));
beacon.visible = false; scene.add(beacon);
/* ---------- eggs ---------- */
const eggMat = new THREE.MeshStandardMaterial({ map: eggTex(), roughness: .55 }), eggGeo = new THREE.SphereGeometry(.22, 16, 12);

/* ---------- particles ---------- */
const PT = []; const pg = new THREE.TetrahedronGeometry(.1);
for (let i = 0; i < 36; i++) { const m = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ color: i % 2 ? 0xf2d38a : 0xffffff, emissive: 0x553300 })); m.visible = false; scene.add(m); PT.push({ m, v: new THREE.Vector3(), l: 0 }); }
function burst(x, y, z, s = 1) { PT.forEach(p => { p.m.position.set(x, y, z); p.v.set(rnd(-3, 3) * s, rnd(2, 6) * s, rnd(-3, 3) * s); p.l = 1; p.m.visible = true; }); }

/* ---------- input ---------- */
const keys = {};
addEventListener('keydown', e => { keys[e.code] = true; if (e.code === 'Escape' || e.code === 'KeyP') togglePause(); if (e.code === 'Space') { strikeReq = true; e.preventDefault(); } });
addEventListener('keyup', e => keys[e.code] = false);
const joy = { id: null, ox: 0, oy: 0, x: 0, y: 0 }; let boostT = false, strikeReq = false;
const jEl = $('joy'), kn = $('knob');
const drag = { id: null, x: 0, y: 0, t: -9 }; let camOff = 0, camPitch = 0, senseReq = false, hideReq = false, abilReq = false;
/* tap-to-go: the snake heads for the point on the ground under your finger */
let tgtPt = null, tgtId = null; const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
const tgtMark = new THREE.Mesh(new THREE.RingGeometry(.35, .5, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xf2d38a, transparent: true, opacity: .8, depthWrite: false })); tgtMark.visible = false;
function setPoint(e) {
  ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ndc, cam);
  const o = ray.ray.origin, d = ray.ray.direction; let prev = 0;
  for (let t = 1; t < 160; t += 1.5) { const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t; if (y < Math.max(height(x, z), WATER)) { for (let u = prev; u <= t; u += .2) { const x2 = o.x + d.x * u, z2 = o.z + d.z * u; if (o.y + d.y * u < Math.max(height(x2, z2), WATER)) { tgtPt = { x: x2, z: z2 }; return; } } } prev = t; }
}
cv.addEventListener('pointerdown', e => { if (cfg.ctrl === 'point' && state === 'play') { if (tgtId === null) { tgtId = e.pointerId; setPoint(e); } return; }
  if (e.clientX > innerWidth * .55 && drag.id === null && state === 'play') { drag.id = e.pointerId; drag.x = e.clientX; drag.y = e.clientY; return; } if (joy.id !== null) return; joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; joy.x = joy.y = 0; jEl.style.display = 'block'; jEl.style.left = e.clientX + 'px'; jEl.style.top = e.clientY + 'px'; kn.style.transform = ''; });
addEventListener('pointermove', e => { if (e.pointerId === tgtId) { setPoint(e); return; } if (e.pointerId === drag.id) { camOff -= (e.clientX - drag.x) * .007; camPitch = Math.max(-.6, Math.min(1.2, camPitch + (e.clientY - drag.y) * .006)); drag.x = e.clientX; drag.y = e.clientY; drag.t = P ? P.t : 0; return; } if (e.pointerId !== joy.id) return; let dx = e.clientX - joy.ox, dy = e.clientY - joy.oy; const d = Math.hypot(dx, dy), m = 50; if (d > m) { dx *= m / d; dy *= m / d; } joy.x = dx / m; joy.y = -dy / m; kn.style.transform = `translate(${dx}px,${dy}px)`; });
const jEnd = e => { if (e.pointerId === tgtId) { tgtId = null; return; } if (e.pointerId === drag.id) { drag.id = null; return; } if (e.pointerId !== joy.id) return; joy.id = null; joy.x = joy.y = 0; jEl.style.display = 'none'; };
addEventListener('pointerup', jEnd); addEventListener('pointercancel', jEnd);
const bB = $('boost'), sB = $('strike');
bB.addEventListener('pointerdown', e => { e.stopPropagation(); boostT = true; bB.classList.add('on'); });
['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => bB.addEventListener(ev, () => { boostT = false; bB.classList.remove('on'); }));
sB.addEventListener('pointerdown', e => { e.stopPropagation(); strikeReq = true; });
$('senseB').addEventListener('pointerdown', e => { e.stopPropagation(); senseReq = true; });
$('hideB').addEventListener('pointerdown', e => { e.stopPropagation(); hideReq = true; });
$('abilB').addEventListener('pointerdown', e => { e.stopPropagation(); abilReq = true; });
addEventListener('keydown', e => { if (e.code === 'KeyQ') senseReq = true; if (e.code === 'KeyE') hideReq = true; if (e.code === 'KeyR') abilReq = true; });

/* ---------- audio, haptics, wake lock ---------- */
let ac = null, snd = null; const ensureAudio = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); if (!snd) snd = new Soundscape(ac); } catch (e) { } };
function tone(f1, f2, d, type = 'triangle', vol = .14) { if (cfg.sound !== '1' || !ac) return; try { const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime; o.type = type; o.frequency.setValueAtTime(f1, n); o.frequency.exponentialRampToValueAtTime(f2, n + d); g.gain.setValueAtTime(vol, n); g.gain.exponentialRampToValueAtTime(.001, n + d); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + d + .02); } catch (e) { } }
function hiss() { if (cfg.sound !== '1' || !ac) return; try { const n = ac.currentTime, b = ac.createBuffer(1, ac.sampleRate * .35, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'highpass'; f.frequency.value = 3000; g.gain.value = .12; s.buffer = b; s.connect(f).connect(g).connect(ac.destination); s.start(n); } catch (e) { } }
const buzz = p => { if (cfg.buzz === '1' && navigator.vibrate) try { navigator.vibrate(p); } catch (e) { } };
let wl = null; async function lock(on) { try { if (on && !wl && 'wakeLock' in navigator) { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => wl = null); } else if (!on && wl) { const w = wl; wl = null; await w.release(); } } catch (e) { } }

/* ---------- HUD ---------- */
let msgT = 0; function say(t, sub = '') { const m = $('msg'); m.textContent = t; if (sub) { const s = document.createElement('small'); s.textContent = sub; m.append(s); } m.classList.add('on'); msgT = 3; }
function hurtFlash() { const h = $('hurt'); h.classList.remove('on'); void h.offsetWidth; h.classList.add('on'); }
const mm = $('mm'), mx = mm.getContext('2d'), mapImg = document.createElement('canvas'); mapImg.width = mapImg.height = 256;
{ // the island map, coloured by ground type and shaded by slope
  const N = 256, g = mapImg.getContext('2d'), d = g.createImageData(N, N), BC = [[52, 92, 42], [214, 176, 118], [170, 160, 86], [70, 104, 70]];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = (i / N - .5) * WS, z = (j / N - .5) * WS, h = height(x, z), o = (j * N + i) * 4, f = forest(x, z) > .52, bw = biomeW(x, z), sh = Math.max(-.25, Math.min(.25, (height(x - 1.5, z - 1.5) - h) * .12));
    let c;
    if (h < 0) { const k = Math.min(1, -h / 7); c = [64 - k * 36, 140 - k * 62, 160 - k * 40]; }
    else if (h < .8 && !insideIsland(x, z, -14)) c = [226, 208, 160];
    else { c = [0, 0, 0]; for (let b = 0; b < 4; b++) { const w = [bw.f, bw.d, bw.s, bw.w][b]; for (let q = 0; q < 3; q++) c[q] += BC[b][q] * w; } if (f && bw.d < .5) c = c.map(v => v * .78); if (h > 20) { const k = Math.min(1, (h - 20) / 18); c = c.map((v, q) => v + ([150, 146, 140][q] - v) * k); } c = c.map(v => v * (1 + sh)); }
    d.data.set([...c.map(v => Math.max(0, Math.min(255, v))), 255], o);
  }
  g.putImageData(d, 0, 0);
}
function dot(x, z, c, r) { mx.fillStyle = c; mx.beginPath(); mx.arc(x - player.x, z - player.z, r, 0, 7); mx.fill(); }
function drawMap() {
  const S = 216, sc = S / 130; mx.save(); mx.clearRect(0, 0, S, S); mx.beginPath(); mx.arc(S / 2, S / 2, S / 2, 0, 7); mx.clip();
  mx.translate(S / 2, S / 2); mx.rotate(camYaw - Math.PI); mx.scale(sc, sc); mx.drawImage(mapImg, -HALF - player.x, -HALF - player.z, WS, WS);
  mx.save(); mx.font = 9 / sc * 2 + 'px sans-serif'; mx.textAlign = 'center'; mx.textBaseline = 'middle';
  for (const p of PLACES) { if (p.id === 'den' || !found(p.id)) continue; const dx = p.x - player.x, dz = p.z - player.z; if (Math.abs(dx) > 70 || Math.abs(dz) > 70) continue; mx.save(); mx.translate(dx, dz); mx.rotate(-(camYaw - Math.PI)); mx.fillText(p.icon, 0, 0); mx.restore(); }
  mx.restore();
  const rk = rankOf(player.len);
  for (const a of fauna.list) { if (a.dead || Math.hypot(a.x - player.x, a.z - player.z) > 70) continue; dot(a.x, a.z, a.S.kind === 'pred' ? '#ff3b2f' : rk >= a.S.min ? '#ffd27a' : '#bbbbbb', a.S.kind === 'pred' ? 2.6 : 1.5); }
  mx.fillStyle = '#fff'; mx.strokeStyle = '#000'; mx.lineWidth = 1; mx.beginPath(); const dx = W.den.x - player.x, dz = W.den.z - player.z; mx.rect(dx - 3, dz - 3, 6, 6); mx.fill(); mx.stroke();
  if (SP.id === 'cobra') for (const q of ratSnakes) if (!q.gone && dist(q, player) < 70) dot(q.x, q.z, '#ffd27a', 2);
  if (L) { if (L.mate) dot(L.mate.x, L.mate.z, '#ff7ab8', 3); for (const b of L.babies) if (b.alive) dot(b.x, b.z, '#9fe8ff', 2); }
  { // current objective, pinned to the rim when off the map
    const t = L ? (L.stage === 'mate' ? L.mate : (L.stage === 'home' || P.carry > 0 || L.fam < 35) ? W.den : null) : M ? M.target : null;
    if (t) { let dx = t.x - player.x, dz = t.z - player.z; const d = Math.hypot(dx, dz), lim = (S / 2 - 9) / sc;
      if (d > lim) { dx *= lim / d; dz *= lim / d; } mx.fillStyle = L && t === L.mate ? '#ff7ab8' : '#ffc46b'; mx.strokeStyle = '#000'; mx.lineWidth = 1.2 / sc * 2;
      mx.beginPath(); mx.arc(dx, dz, 6 / sc, 0, 7); mx.fill(); mx.stroke(); }
  }
  mx.restore(); mx.save(); mx.translate(S / 2, S / 2); mx.rotate(-(player.yaw - camYaw)); mx.fillStyle = '#f2d38a'; mx.beginPath(); mx.moveTo(0, -11); mx.lineTo(7, 8); mx.lineTo(0, 4); mx.lineTo(-7, 8); mx.fill(); mx.restore();
  mx.strokeStyle = '#0008'; mx.lineWidth = 4; mx.beginPath(); mx.arc(S / 2, S / 2, S / 2 - 2, 0, 7); mx.stroke();
}

/* ---------- game setup ---------- */
function clearLife() { if (!L) return; if (L.mate) L.mate.dispose(); L.babies.forEach(b => b.dispose()); L.eggs.forEach(e => scene.remove(e.m)); L = null; }
function reset() {
  clearLife(); clearMission(); if (player) player.dispose();
  const life = mode === 'life';
  SP = speciesById(mode === 'mission' && curDef && curDef.species ? curDef.species : loadOv ? loadOv.species : prof.species); $('abilB').textContent = { constrict: 'SQUEEZE', rattle: 'RATTLE', hood: 'HOOD', burst: 'BURST', ambush: 'AMBUSH' }[SP.ability.id];
  player = new Snake(scene, { pal: (loadOv ? loadOv.skin : prof.skin) && (loadOv ? loadOv.skin : prof.skin) !== 'python' ? (loadOv ? loadOv.skin : prof.skin) : SP.pal, girth: SP.girth, hood: !!SP.hood, rattle: SP.id === 'rattler', head: SP.id, len: mode === 'mission' ? curDef.len : life ? 9 : 2.5 }); player.kind = 'player';
  const sp = landPoint(1.2, 10, .5, W.den, 16, 11) || [W.den.x + 12, W.den.z, 0];
  player.place(sp[0], sp[1], Math.atan2(W.den.x - sp[0], W.den.z - sp[1]));
  P = { food: 100, sta: 100, hp: 100, eaten: 0, maxLen: player.len, t: 0, rank: rankOf(player.len), strikeT: 0, cd: 0, carry: 0, inv: 0, xp: 0, coins: 0, combo: 0, lastEat: -9, heat: 58, water: 100, nextShed: player.len + 3, shed: 0, rub: 0, fresh: 0, digest: 0, sense: 0, senseCd: 0, hide: false, abilCd: 0, abilT: 0, constrict: 0, burst: 0, ambush: 0, region: -1, rT: 0 };
  camOff = 0; camPitch = 0;
  camYaw = player.yaw; camPos.set(player.x - Math.sin(camYaw) * 8, height(player.x, player.z) + 5, player.z - Math.cos(camYaw) * 8);
  fauna.spawnAll(player.x, player.z); tod = .27; ratSnakes.forEach(rsSpawn);
  if (life) {
    L = { stage: 'mate', mate: null, name: NAMES[Math.random() * NAMES.length | 0], court: 0, eggs: [], babies: [], fam: 100, t: 0, season: 1, raised: 0, lost: 0 };
    const mp = landPoint(1.2, 12, .7, W.den, 110, 60) || landPoint(1.2, 12, .7);
    L.mate = new Snake(scene, { pal: 'mate', len: 8, girth: .95, lite: true }); L.mate.place(mp[0], mp[1], rnd(0, 6)); L.mate.kind = 'mate'; L.mate.wx = mp[0]; L.mate.wz = mp[1];
  }
}
function start(m) { TUT = null; $('tut').hidden = true; mode = m; ensureAudio(); reset(); state = 'play'; showOv(null); lock(true); $('fam').hidden = mode !== 'life'; $('mis').hidden = true; if (mode === 'life') say('Find a mate', 'Follow the light beam. The pink dot on your map is ' + L.name); else say('Hatchling', 'Find something small to eat'); }
function showOv(id) { for (const o of document.querySelectorAll('.ov')) o.hidden = o.id !== id; }
function togglePause() { if (state === 'play') { state = 'pause'; showOv('paused'); lock(false); $('lastSave').textContent = mode === 'mission' ? 'Missions keep your stars when you finish them.' : lastSaveTs ? 'Last saved ' + ago(lastSaveTs) : 'Not saved yet'; } else if (state === 'pause') { state = 'play'; showOv(null); lock(true); } }
document.addEventListener('visibilitychange', () => { if (document.hidden) { requestSave('auto', 'leave'); if (state === 'play') togglePause(); } });
addEventListener('pagehide', () => requestSave('auto', 'leave'));
/* ---------- save games: autosave + 6 manual slots in this browser, with thumbnails, export and import ---------- */
let pendingSave = null, saveQ = new Set(), lastSaveTs = 0, loadOv = null, lastThumb = '', svMode = 'load', svFrom = 'start';
const canSave = () => (mode === 'life' || mode === 'survival') && P && player && player.alive && (state === 'play' || state === 'pause');
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const ago = ts => { const s2 = (Date.now() - ts) / 1000; return s2 < 45 ? 'just now' : s2 < 3600 ? Math.round(s2 / 60) + ' min ago' : s2 < 86400 ? Math.round(s2 / 3600) + ' h ago' : new Date(ts).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }); };
const clockOf = t => { const hh = (t * 24 + 6) % 24; return String(hh | 0).padStart(2, '0') + ':' + String((hh % 1 * 60) | 0).padStart(2, '0'); };
const saveTitle = d => `${speciesById(d.species).name} · ${d.mode === 'life' ? 'Snake Life' : 'Survival'} · ${(+d.len).toFixed(1)} m`;
function snapshot() {
  const d = { v: 2, mode, species: SP.id, skin: prof.skin || 'python', at: Date.now(), x: player.x, z: player.z, yaw: player.yaw, len: player.len, tod, rain, rainTarget, region: P.region,
    P: { food: P.food, sta: P.sta, hp: P.hp, eaten: P.eaten, maxLen: P.maxLen, t: P.t, heat: P.heat, water: P.water, nextShed: P.nextShed, shed: P.shed, carry: P.carry, digest: P.digest, fresh: P.fresh } };
  if (L) d.L = { stage: L.stage, name: L.name, fam: L.fam, t: L.t, season: L.season, raised: L.raised, eggs: L.eggs.filter(e => e.alive).length, babies: L.babies.filter(b => b.alive).map(b => b.len), mx: L.mate.x, mz: L.mate.z };
  return d;
}
// saves are written right after a frame is drawn, so each one carries a screenshot of that moment
function requestSave(slot, why) {
  if (!canSave()) return false;
  if (slot === 'auto' && why !== 'leave' && Date.now() - lastSaveTs < 4000) return false;
  saveQ.add(slot); pendingSave = true; if (why === 'leave') doSave(); return true; // queued: several saves in one frame never overwrite each other
}
function doSave() {
  const slots = [...saveQ]; saveQ.clear(); pendingSave = null; if (!canSave() || !slots.length) return;
  const d = snapshot(), th = document.hidden ? '' : thumb(R.domElement); if (th) lastThumb = th; d.thumb = th || lastThumb;
  let ok = true; for (const slot of slots) ok = SV.put(slot, d) && ok; lastSaveTs = Date.now();
  savingFlash(ok ? (slots.some(x => x !== 'auto') ? 'Game saved' : 'Autosaved') : 'Could not save: browser storage is full'); SV.persist();
  if (!$('saves').hidden) setTimeout(renderSaves, 60);
}
let savT = 0; function savingFlash(t) { const el = $('saving'); el.textContent = t; el.hidden = false; clearTimeout(savT); savT = setTimeout(() => el.hidden = true, 1800); }
function loadSave(sv) {
  if (!sv) return; loadOv = sv; start(sv.mode); loadOv = null;
  player.len = sv.len; { const ok = insideIsland(sv.x, sv.z, -2) && height(sv.x, sv.z) > -1; player.place(ok ? sv.x : W.den.x + 3, ok ? sv.z : W.den.z + 3, sv.yaw); } // saves from the old, unbounded map may sit in what is now sea Object.assign(P, sv.P); P.rank = rankOf(player.len); tod = sv.tod; rain = sv.rain || 0; rainTarget = sv.rainTarget || 0;
  if (P.shed) player.cloud = 1;
  camYaw = player.yaw; camPos.set(player.x - Math.sin(camYaw) * 8, height(player.x, player.z) + 5, player.z - Math.cos(camYaw) * 8);
  if (L && sv.L) {
    Object.assign(L, { stage: sv.L.stage, name: sv.L.name, fam: sv.L.fam, t: sv.L.t, season: sv.L.season, raised: sv.L.raised });
    if (L.stage === 'home') L.mate.place(player.x - Math.sin(player.yaw) * 4, player.z - Math.cos(player.yaw) * 4, player.yaw);
    else if (L.stage !== 'mate') L.mate.place(W.den.x + 3, W.den.z, 0);
    else if (sv.L.mx !== undefined) { L.mate.place(sv.L.mx, sv.L.mz, 0); L.mate.wx = sv.L.mx; L.mate.wz = sv.L.mz; }
    for (let i = 0; i < sv.L.eggs; i++) { const a = i / sv.L.eggs * 6.28; L.eggs.push(makeEgg(W.den.x + Math.cos(a) * .5, W.den.z + Math.sin(a) * .5)); }
    for (const len of sv.L.babies) { const b = new Snake(scene, { pal: 'baby', len, girth: .9, lite: true }); b.place(W.den.x + rnd(-3, 3), W.den.z + rnd(-3, 3), rnd(0, 6)); b.kind = 'baby'; L.babies.push(b); }
  }
  lastSaveTs = Date.now(); say('Game loaded', saveTitle(sv));
}
const latestSave = () => Object.values(SV.all()).sort((a, b) => b.at - a.at)[0] || null;
function openSaves(m, from) { svMode = m; svFrom = from; $('svT').textContent = m === 'save' ? 'Save game' : 'Load game'; renderSaves(); showOv('saves'); }
function renderSaves() {
  const a = SV.all(), can = canSave();
  $('svP').textContent = svMode === 'save' ? (can ? 'Choose a slot. Saves stay in this browser on this device.' : 'You can save in Snake Life or Survival. Missions keep your stars as soon as you finish them.')
    : 'Saves stay in this browser on this device. Export them to keep a backup or to move to another device.';
  $('svList').innerHTML = SV.SLOTS.map(id => {
    const d = a[id], label = id === 'auto' ? 'Autosave' : 'Slot ' + id.slice(1);
    const info = d ? `<b>${esc(saveTitle(d))}</b><small>${esc(RANKS[rankOf(d.len)][1])} · ${esc(BIOMES[Math.max(0, d.region ?? 0)].name)} · ${clockOf(d.tod)} in game · saved ${ago(d.at)}</small>` : '<b>Empty</b><small>&nbsp;</small>';
    const btns = svMode === 'save' ? (id === 'auto' ? '<small>Saved for you automatically</small>' : `<button class="sm" data-sv="save" data-id="${id}" ${can ? '' : 'disabled'}>${d ? 'Overwrite' : 'Save here'}</button>`)
      : (d ? `<button class="sm" data-sv="load" data-id="${id}">Load</button><button class="sm del" data-sv="del" data-id="${id}">Delete</button>` : '');
    return `<div class="slot"><div class="th">${d && d.thumb && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d.thumb) ? `<img alt="" src="${d.thumb}">` : ''}</div><div class="si"><span class="sl">${label}</span>${info}</div><div class="sb">${btns}</div></div>`;
  }).join('');
}
{ // carry over the single autosave from the previous version of the game
  const old = store.get('run_v1', ''); if (old && !SV.get('auto')) { try { const d = JSON.parse(old); SV.put('auto', { ...d, v: 2, species: prof.species || 'python', skin: prof.skin || 'python', region: 0 }); } catch (e) { } } if (old) store.set('run_v1', '');
}
function die(why) {
  state = 'over'; player.alive = false; lock(false); tone(300, 60, .8, 'sawtooth'); buzz([120, 60, 200]);
  if (mode === 'mission' && M) { M.over = true; return setTimeout(() => missionEnd(why), 1200); }
  const best = +store.get('best', '0'); if (P.maxLen > best) store.set('best', P.maxLen.toFixed(1));
  $('oT').textContent = why;
  $('oS').textContent = mode === 'life' ? `${L.raised} young raised over ${L.season} season${L.season > 1 ? 's' : ''}.` : 'You reached ' + RANKS[rankOf(P.maxLen)][1] + '.' + (P.maxLen > best ? ' New record!' : '');
  $('o1').textContent = P.eaten; $('o2').textContent = P.maxLen.toFixed(1) + ' m'; const s = P.t | 0; $('o3').textContent = (s / 60 | 0) + ':' + String(s % 60).padStart(2, '0');
  $('loadLast').hidden = !(mode !== 'mission' && latestSave()); setTimeout(() => showOv('over'), 1300);
}

/* ---------- Snake Life: the family cycle ---------- */
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
function layEggs() {
  const n = 4 + (L.season > 1 ? 2 : 0);
  for (let i = 0; i < n; i++) { const a = i / n * 6.28, x = W.den.x + Math.cos(a) * .5, z = W.den.z + Math.sin(a) * .5, m = new THREE.Mesh(eggGeo, eggMat); m.scale.set(1, 1.3, 1); m.castShadow = true; m.position.set(x, W.den.y + .35, z); scene.add(m); L.eggs.push({ x, z, alive: true, kind: 'egg', m }); }
  L.stage = 'incubate'; L.t = 100; requestSave('auto', 'milestone'); say(L.name + ' laid ' + n + ' eggs', 'Guard the den and bring food until they hatch'); tone(400, 800, .6, 'sine', .15);
}
function lifeUpdate(dt) {
  const m = L.mate; L.t -= dt;
  if (L.stage === 'mate') {
    const wt = { x: m.wx + Math.sin(P.t * .2) * 8, z: m.wz + Math.cos(P.t * .2) * 8 }; m.steer(dt, wt.x, wt.z, 1.5, W.obstacles);
    if (dist(player, m) < 6) { L.court += dt; if (L.court > 2.5) { L.stage = 'home'; say('You found ' + L.name + '!', 'Lead your mate home to the den'); tone(500, 1000, .8, 'sine', .16); buzz([30, 40, 30]); } } else L.court = Math.max(0, L.court - dt);
  } else if (L.stage === 'home') {
    const bx = player.x - Math.sin(player.yaw) * 4, bz = player.z - Math.cos(player.yaw) * 4, d = Math.hypot(bx - m.x, bz - m.z);
    m.steer(dt, bx, bz, Math.min(12, d * 1.6), W.obstacles);
    if (dist(m, W.den) < 7 && dist(player, W.den) < 12) { L.stage = 'nest'; L.t = 8; say('Home at last', L.name + ' is settling into the den'); }
  } else {
    // mate stays by the den; babies wander near their mother
    const a = P.t * .25; m.steer(dt, W.den.x + Math.cos(a) * 3, W.den.z + Math.sin(a) * 3, 1.2, W.obstacles);
    for (const b of L.babies) { if (!b.alive) continue; if (!b.tg || Math.random() < dt * .3) b.tg = { x: m.x + rnd(-6, 6), z: m.z + rnd(-6, 6) }; b.steer(dt, b.tg.x, b.tg.z, dist(b, m) > 9 ? 4 : 1.6, W.obstacles); b.len = Math.min(4, b.len + dt * .008); }
    L.fam = Math.max(0, L.fam - dt * (.45 + L.babies.filter(b => b.alive).length * .12));
    if (dist(player, W.den) < 7 && P.carry > 0) { L.fam = Math.min(100, L.fam + P.carry * 22); say('You fed your family', P.carry + ' meal' + (P.carry > 1 ? 's' : '') + ' brought home'); P.carry = 0; tone(600, 900, .3); buzz(30); }
    if (L.stage === 'nest' && L.t < 0) layEggs();
    if (L.stage === 'incubate') {
      if (L.fam > 0) L.t -= 0; else L.t += dt; // hatching stalls if the family is starving
      for (const e of L.eggs) if (e.alive) e.m.rotation.z = L.t < 10 ? Math.sin(P.t * 18 + e.x) * .25 : 0;
      if (L.t < 0) {
        const alive = L.eggs.filter(e => e.alive);
        L.eggs.forEach(e => scene.remove(e.m)); L.eggs = [];
        for (const e of alive) { const b = new Snake(scene, { pal: 'baby', len: 1.2, girth: .9, lite: true }); b.place(e.x, e.z, rnd(0, 6)); b.kind = 'baby'; L.babies.push(b); burst(e.x, W.den.y + .4, e.z, .5); }
        if (alive.length) { L.stage = 'raise'; L.t = 150; requestSave('auto', 'milestone'); say(alive.length + ' babies hatched!', 'Protect them from foxes and eagles'); tone(500, 1200, 1, 'sine', .16); buzz([40, 40, 40, 40, 100]); }
        else { L.stage = 'nest'; L.t = 25; say('No eggs survived', L.name + ' will lay again soon'); }
      }
    }
    if (L.stage === 'raise') {
      const alive = L.babies.filter(b => b.alive);
      if (!alive.length) { L.babies.forEach(b => b.dispose()); L.babies = []; L.stage = 'nest'; L.t = 25; say('Your young were lost', L.name + ' will lay again soon'); }
      else if (L.t < 0) {
        requestSave('auto', 'milestone'); L.raised += alive.length; prof.legacy = (prof.legacy || []).concat([{ mate: L.name, season: L.season, young: alive.length, species: SP.name, at: Date.now() }]).slice(-40); save(); celebrate(bump('young', alive.length)); reward(40 * alive.length, 10 * alive.length, 'Young raised'); L.babies.forEach(b => b.dispose()); L.babies = []; L.season++; L.stage = 'nest'; L.t = 20;
        say(alive.length + ' young grew up', 'They slither off to start their own lives. Season ' + L.season + ' begins'); tone(330, 990, 1, 'sine', .18);
      }
    }
    if (L.fam <= 0 && Math.random() < dt * .02) say('Your family is starving', 'Eat prey, then return to the den');
  }
  // beacon on the current objective
  let bt = null;
  if (L.stage === 'mate') bt = m; else if (L.stage === 'home' || P.carry > 0 || L.fam < 35) bt = W.den;
  beacon.visible = !!bt && (bt !== W.den || dist(player, W.den) > 8);
  if (bt) { beacon.position.set(bt.x, (bt.y ?? height(bt.x, bt.z)) + 28, bt.z); beacon.material.color.setHex(bt === m ? 0xff7ab8 : 0xffc46b); }
  // HUD
  const obj = { mate: 'Find a mate (pink beam)', home: 'Lead ' + L.name + ' home to the den', nest: L.name + ' is preparing a nest', incubate: 'Guard the eggs · hatch in ' + Math.max(0, L.t | 0) + 's', raise: 'Raise your young · grown in ' + Math.max(0, L.t | 0) + 's' }[L.stage];
  $('fObj').textContent = obj;
  $('fInfo').textContent = `${L.name} · ${L.eggs.filter(e => e.alive).length} eggs · ${L.babies.filter(b => b.alive).length} young · carrying ${P.carry}`;
  $('bFam').style.width = L.fam + '%';
}

/* ---------- main update ---------- */
function update(dt, now) {
  if (cfg.shake === '0') { P.hitStop = 0; camKick = 0; }
  if (P.hitStop > 0) { P.hitStop -= dt; dt *= .06; } // hit-stop: a split-second freeze on impact
  P.t += dt; tod = (tod + dt / 300) % 1; P.saveT = (P.saveT || 0) + dt; if (P.saveT > 30) { P.saveT = 0; requestSave('auto', 'timer'); }
  const r = player.radius();
  let want = 0, turn = 0, boost = keys.ShiftLeft || keys.ShiftRight || boostT;
  if (keys.KeyW || keys.ArrowUp) want = 1; if (keys.KeyA || keys.ArrowLeft) turn += 1; if (keys.KeyD || keys.ArrowRight) turn -= 1;
  if ((keys.KeyS || keys.ArrowDown) && !want) want = .35; if (turn && !want) want = .6;
  const jm = Math.min(1, Math.hypot(joy.x, joy.y));
  if (jm > .12) { const sy = Math.sin(camYaw), cy = Math.cos(camYaw), dx = sy * joy.y - cy * joy.x, dz = cy * joy.y + sy * joy.x; let d = Math.atan2(dx, dz) - player.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); turn = Math.max(-1, Math.min(1, d * 3.2)); want = (jm < .55 ? jm * .55 : jm) * Math.max(.3, Math.cos(d) * .5 + .5); }
  if (cfg.ctrl === 'point' && tgtPt) { const dx = tgtPt.x - player.x, dz = tgtPt.z - player.z, dd = Math.hypot(dx, dz); let d = Math.atan2(dx, dz) - player.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
    if (dd > r * 2.5) { turn = Math.max(-1, Math.min(1, d * 3.2)); want = Math.min(1, dd / 7) * Math.max(.3, Math.cos(d) * .5 + .5); } else if (tgtId === null) tgtPt = null; }
  tgtMark.visible = !!tgtPt; if (tgtPt) { tgtMark.position.set(tgtPt.x, Math.max(height(tgtPt.x, tgtPt.z), WATER) + .06, tgtPt.z); tgtMark.scale.setScalar(1 + Math.sin(P.t * 6) * .12); }
  survival(dt, want);
  if (P.holding || P.holdSnake) want *= .2; // constricting slows you down
  if (P.hide) { if (want > .2) P.hide = false; else want = 0; }
  const swim = height(player.x, player.z) < WATER - .15; P.swim = swim;
  if (P.burst > 0 && want > 0) boost = true; else if (boost && P.sta > 2 && want > 0) P.sta -= 26 * (1 - .12 * prof.up.sta) * dt; else { boost = false; P.sta = Math.min(100, P.sta + 14 * dt * (P.heat > 78 + SP.heat ? .5 : 1)); }
  if (strikeReq && P.cd <= 0 && P.sta > 8) { P.strikeT = .42 + (P.heat < 35 ? .1 : 0); P.cd = .9; P.sta -= 8; P.hitThis = false; P.coiledStrike = player.coil > .5; hiss(); buzz(15); }
  strikeReq = false; P.cd -= dt;
  const top = (5 + Math.sqrt(player.len) * .9) * (boost ? 1.75 : 1) * (swim ? .65 * SP.swim : SP.spd) * (1 + .06 * prof.up.spd) * P.mul;
  player.yaw += turn * { l: 2.4, n: 3.3, h: 4.4 }[cfg.sens] * dt * Math.min(1, .55 + player.spd / 5);
  // strike in three beats: wind-up (head draws back into an S), lunge, recover; a coiled strike reaches further
  P.lungeOn = false;
  if (P.strikeT > 0) {
    P.strikeT -= dt; const wu = P.heat < 35 ? .1 : 0, e = .42 + wu - P.strikeT - wu * 0;
    if (e < .12 + wu) { player.lunge = -.45 * Math.min(1, e / (.12 + wu)); player.spd *= .8; want = 0; }
    else if (e < .28 + wu) { P.lungeOn = true; player.lunge = -.45 + 1.45 * Math.sin((e - .12 - wu) / .16 * Math.PI / 2); player.spd = Math.max(player.spd, top * (P.coiledStrike ? 3.2 : 2.6)); }
    else player.lunge = Math.max(0, 1 - (e - .28 - wu) / .14);
    if (P.strikeT <= 0 && !P.hitThis) { P.cd += .35; pop('Missed'); }
  } else player.lunge = 0;
  player.move(dt, want * top, W.obstacles);
  P.idle = player.spd < .15 && !swim ? (P.idle || 0) + dt : 0;
  player.coilT = !swim && P.strikeT <= 0 && (P.idle > 2.5 || P.hide) ? 1 : 0;
  player.mode = swim ? 'swim' : player.spd < 1.8 ? 'creep' : P.region === 1 ? 'sidewind' : height(player.x + Math.sin(player.yaw), player.z + Math.cos(player.yaw)) - height(player.x, player.z) > .55 ? 'climb' : 'slither';
  // survival
  P.food -= dt * (1 + player.len * .03 + (boost ? 1.4 : 0)) * (1 - .1 * prof.up.met) * DIFF().drain;
  if (P.food <= 0) { P.food = 0; P.hp -= dt * 6; } else if (P.food > 40) P.hp = Math.min(100, P.hp + dt * 3);
  P.inv -= dt; if (P.hp <= 0) return die(P.food <= 0 ? 'You starved' : P.water <= 0 ? 'You died of thirst' : P.heat < 12 ? 'You froze' : P.heat > 92 + SP.heat ? 'You overheated' : 'You were killed');
  // eating and striking
  const rk = rankOf(player.len), hx = player.x + Math.sin(player.yaw) * r, hz = player.z + Math.cos(player.yaw) * r;
  for (const a of fauna.list) {
    if (a.dead || !a.g.visible || a.held > 0) continue; const d = Math.hypot(a.x - hx, a.z - hz);
    if (a.S.kind === 'prey') {
      if (a.y > 1.2) continue;
      if (d < r * 1.5 + a.S.size * .6 + (P.lungeOn ? r * (1.8 + .35 * prof.up.ven) * (P.ambush > 0 ? 2.2 : 1) * (P.coiledStrike ? 1.5 : 1) : 0)) {
        if (P.lungeOn && (rk >= a.S.min || (a.k === 'deer' && P.constrict > 0 && rk >= 1))) { P.hitThis = true; P.hitStop = .07; camKick = 1; if (P.coiledStrike) P.ambushHit = true; }
        if (rk >= a.S.min || (a.k === 'deer' && P.constrict > 0 && rk >= 1)) eat(a); else if (!a.warn) { a.warn = 1; say('Too big to swallow', 'Grow to ' + RANKS[a.S.min][1] + ' to hunt ' + a.S.label); }
      }
    } else if (P.lungeOn && d < r * 3 * (P.coiledStrike ? 1.5 : 1) + 1.2 && a.y < (a.S.air ? 3.5 : 9) && !a.hitCd) {
      P.hitThis = true; P.hitStop = .09; camKick = 1.4;
      const hits = SP.ven * (P.constrict > 0 ? 2 : 1) + (prof.up.ven >= 3 ? 1 : 0); for (let i = 0; i < hits && !a.dead; i++) fauna.hit(a); P.constrict = 0; P.ambush = 0; a.hitCd = 1; setTimeout(() => a.hitCd = 0, 600); tone(200, 120, .2, 'square', .1); buzz([20, 20, 40]);
      if (a.dead) { M && M.on('kill', a.k); celebrate(bump(['kill', 'kill_' + a.k])); reward(15, 5, 'Predator defeated'); say('The ' + a.S.label + ' is gone', rk >= 3 ? 'And it made a fine meal' : 'It won\'t be back for a while'); if (rk >= 3) { P.food = Math.min(100, P.food + 40); player.len += 1; } }
      else say('You struck the ' + a.S.label, 'It retreats');
    }
  }
  P.threat = fauna.list.find(a => a.S.kind === 'pred' && !a.dead && (a.st === 'hunt' || a.st === 'dive') && a.tg && a.tg.kind === 'player' && Math.hypot(a.x - player.x, a.z - player.z) < 22) || null;
  rsUpdate(dt);
  const targets = L ? [...L.eggs, ...L.babies] : M && M.eggs ? M.eggs : [];
  fauna.update(dt, now, {
    px: player.x, pz: player.z, rank: rk, player, targets, exposed: !!P.basking && !P.hide, shedding: !!P.shed, hidden: P.hide || (SP.id === 'anaconda' && P.swim),
    noise: (TUT ? .4 : 1) * (P.hide || (SP.id === 'anaconda' && P.swim) ? .15 : player.coil > .5 ? .28 : player.spd < .2 ? .3 : player.spd < 1.8 ? .45 : boost ? 1.35 : 1) * (Math.sin(tod * Math.PI * 2 - Math.PI / 2) < 0 ? .75 : 1) * (P.region === 1 ? 1 : .88),
    onCall(k, a) { if (!snd) return; const dx = a.x - cam.position.x, dz = a.z - cam.position.z, l = Math.hypot(dx, dz) || 1; snd.call(k, Math.hypot(a.x - player.x, a.z - player.z), (-dx * Math.cos(camYaw) + dz * Math.sin(camYaw)) / l); },
    onTelegraph(a) { this.onCall(a.k, a); if (a.tg && a.tg.kind === 'player') { pop('Dodge or strike!'); tip('dodge', 'Watch for the red !', 'A predator is about to bite: strike it first or slither out of reach'); } },
    take(t, a) { if (cfg.offdie === '0') { say('You chased the ' + a.S.label + ' away', 'Offspring cannot die (settings)'); return; } t.alive = false; if (L) L.lost++; if (t.kind === 'egg') { scene.remove(t.m); say('A ' + a.S.label + ' stole an egg!', 'Strike predators to drive them off'); } else { t.dispose(); say('A ' + a.S.label + ' took one of your young!', 'Stay close to protect them'); } tone(400, 150, .6, 'sawtooth', .1); buzz([100, 50, 100]); },
    hurt(dmg, a) { if (P.inv > 0) return; P.inv = 1.2; if (P.holdSnake) { P.holdSnake.held = 0; P.holdSnake.aw = 1.3; P.holdSnake = null; } if (P.holding) { P.holding.held = 0; P.holding.aw = 1.3; P.holding = null; pop('You dropped your prey'); } P.hp -= dmg * DIFF().dmg / SP.hp; P.hide = false; M && M.on('hurt'); hurtFlash(); say('Attacked by a ' + a.S.label + '!', 'Strike back with Space or the Strike button'); tone(220, 90, .3, 'sawtooth', .12); buzz([80, 40, 80]); }
  });
  if (P.holding) { const a = P.holding, r2 = player.radius(); a.held -= dt; a.x = player.x + Math.sin(player.yaw) * r2 * 1.7; a.z = player.z + Math.cos(player.yaw) * r2 * 1.7; a.dir += Math.sin(P.t * 25) * .25; player.gape = 1; player.coilT = .6;
    if (a.held <= 0) { P.holding = null; a.held = 0; a.swallowNow = true; eat(a); a.swallowNow = false; } }
  // weather: rain showers every few minutes
  rainT -= dt; if (rainT < 0) { if (rainTarget > 0) { rainTarget = 0; rainT = 240 + Math.random() * 240; } else { rainTarget = .6 + Math.random() * .4; rainT = 50 + Math.random() * 70; toast('Rain is coming', 'It will cool you down. Frogs love it'); } }
  rain += (rainTarget - rain) * Math.min(1, dt * .15); W.rain = rain;
  if (snd) { P.wT = (P.wT || 0) - dt; if (P.wT < 0) { P.wT = .5; let wn = 0; for (const [ox, oz] of [[9, 0], [-9, 0], [0, 9], [0, -9], [0, 0]]) if (height(player.x + ox, player.z + oz) < .2) wn += .2; P.wNear = wn; }
    snd.update(dt, { tod, biome: Math.max(0, P.region), speed: P.hide ? 0 : player.spd, surface: P.swim ? 'water' : P.region === 1 ? 'sand' : 'grass', water: P.wNear || 0, rain, height: height(player.x, player.z) }); }
  if (TUT) tutUpdate();
  if (L) lifeUpdate(dt); else if (M) { if (missionUpdate(dt)) return; } else beacon.visible = false;
  if (player.len > P.maxLen) { P.maxLen = player.len; if (P.maxLen > stat('maxLen') + .5) celebrate(bump('maxLen', +P.maxLen.toFixed(1), true)); }
  const nr = rankOf(player.len); if (nr > P.rank) { P.rank = nr; requestSave('auto', 'milestone'); say('You evolved: ' + RANKS[nr][1], nr === 2 ? 'Deer are now on the menu' : nr >= 4 ? 'Foxes now fear you' : 'Bigger, faster, hungrier'); tone(330, 990, .9, 'sine', .18); buzz([40, 40, 40, 40, 120]); }
  if (msgT > 0) { msgT -= dt; if (msgT <= 0) $('msg').classList.remove('on'); }
  $('rank').textContent = RANKS[P.rank][1]; $('len').textContent = 'Length ' + player.len.toFixed(1) + ' m · ' + P.eaten + ' prey';
  $('bF').style.width = P.food + '%'; $('bS').style.width = P.sta + '%'; $('bH').style.width = Math.max(0, P.hp) + '%'; $('bT').style.width = P.heat + '%'; $('bT').style.background = P.heat < 35 ? '#5aa8ff' : P.heat > 78 + SP.heat ? '#ff6a3c' : '#f2c14e'; $('bW').style.width = P.water + '%';
  statsEl.classList.toggle('calm', P.food > 65 && P.sta > 65 && P.hp > 90 && P.water > 55 && P.heat > 35 && P.heat < 78 + SP.heat && !P.shed);
  const hh = (tod * 24 + 6) % 24; $('clock').textContent = String(hh | 0).padStart(2, '0') + ':' + String((hh % 1 * 60) | 0).padStart(2, '0');
  sB.classList.toggle('cd', P.cd > 0);
}
function eat(a) {
  if (a.S.size >= .5 && !a.swallowNow) { if (a.held > 0) return; a.held = .8 + a.S.size * .7; P.holding = a; pop('Constricting…'); buzz([30, 30, 30, 30, 30]); return; } // big prey struggles first
  if (a.S.food >= 20) P.digest = Math.max(P.digest, a.k === 'deer' ? 25 : 6);
  player.swallow(a.S.size / (player.radius() * 2.5));
  player.len += a.S.grow * SP.grow; P.food = Math.min(100, P.food + a.S.food); P.eaten++; P.hp = Math.min(100, P.hp + 5);
  if (L && L.stage !== 'mate' && L.stage !== 'home') { P.carry = Math.min(3, P.carry + 1); if (P.carry === 1) say('Meal for the family', 'Bring it back to the den'); }
  burst(a.x, height(a.x, a.z) + .5, a.z, a.k === 'deer' ? 1.6 : 1); tone(500, 180, .18, 'square', .08); setTimeout(() => tone(260, 520, .15), 90); buzz(a.k === 'deer' ? [40, 30, 80] : 30);
  const now = P.t; P.combo = now - P.lastEat < 4 ? P.combo + 1 : 1; P.lastEat = now;
  const xp = Math.max(1, Math.round(a.S.food / 5)) + (P.combo - 1);
  reward(xp, 1); if (P.combo >= 2) pop('Combo ×' + P.combo, true);
  M && M.on('eat', a.k); if (P.ambushHit) { M && M.on('ambush'); pop('Ambush!', true); P.ambushHit = false; } celebrate(bump(['eat', 'eat_' + a.k]));
  a.warn = 0; fauna.spawn(a, player.x, player.z);
}
/* ---------- real snake life: body heat, water, shedding, digestion, senses, hiding, abilities ---------- */
const senseMarks = []; for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.25, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff8a4a, transparent: true, opacity: .8, depthTest: false, blending: THREE.AdditiveBlending })); m.visible = false; m.renderOrder = 5; scene.add(m); senseMarks.push(m); }
const sheds = [];
const inShade = () => { for (const t of W.canopy) if (Math.abs(t.x - player.x) < t.r && Math.hypot(t.x - player.x, t.z - player.z) < t.r) return true; for (const t of W.acacia || []) if (Math.hypot(t.x - player.x, t.z - player.z) < t.r) return true; return false; };
function rattleSound() { if (cfg.sound !== '1' || !ac) return; try { const n = ac.currentTime, b = ac.createBuffer(1, ac.sampleRate * .9, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (Math.sin(i / ac.sampleRate * 2 * Math.PI * 55) > 0 ? 1 : .15) * (1 - i / d.length); const s2 = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'bandpass'; f.frequency.value = 4200; g.gain.value = .2; s2.buffer = b; s2.connect(f).connect(g).connect(ac.destination); s2.start(n); } catch (e) { } }
function scare(rad) { let n = 0; for (const a of fauna.list) if (a.S.kind === 'pred' && !a.dead && dist(a, player) < rad) { a.st = a.S.air ? 'climb' : 'flee'; a.t = 7; a.wind = 0; n++; } return n; }
function survival(dt, want) {
  const r = player.radius(), b = biome(player.x, player.z), B = BIOMES[b], sun = Math.sin(tod * Math.PI * 2 - Math.PI / 2), shade = sun > 0 && inShade();
  // region announcements
  P.rT -= dt; if (P.rT < 0) { P.rT = 1;
    const zn = zoneAt(player.x, player.z), zk = zn || b;
    if (zk !== P.zone) { const Z = zn ? ZONES[zn] : B; if (P.zone !== undefined && !TUT) toast(Z.name, Z.sub); P.zone = zk; $('region').textContent = Z.name; }
    P.region = b; reveal(player.x, player.z);
    const pl = placeAt(player.x, player.z); P.place = pl;
    if (pl && pl !== P.lastPlace) { if (!found(pl.id)) discover(pl); else if (!TUT) pop(pl.name); }
    P.lastPlace = pl;
    if (pl && pl.fx === 'warren' && !P.warnW) { P.warnW = 1; say('Mongoose Warren', 'Mongooses hunt snakes here. Keep moving'); }
    if (!pl) P.warnW = 0;
  }
  // the sea: swim too far from the island and the waves push you back
  if (!insideIsland(player.x, player.z, 16) && Math.hypot(player.x - 128, player.z - 142) > 30) {
    const l = Math.hypot(player.x, player.z) || 1; player.x -= player.x / l * 6 * dt; player.z -= player.z / l * 6 * dt; P.sta = Math.max(0, P.sta - 18 * dt);
    if (!P.seaT || P.t - P.seaT > 4) { P.seaT = P.t; say('The sea is too rough', 'Turn back toward the island'); }
  }
  // place effects: sun rocks warm you fast, burrows let you hide and heal
  const PL = P.place;
  if (PL && PL.fx === 'hide' && P.hide) { P.hp = Math.min(100, P.hp + 5 * dt); if (P.hp < 99 && Math.random() < dt * .7) pop('Safe in the burrow: healing'); }
  // body heat: snakes are cold-blooded
  let env = 44 + sun * 24 + B.temp * (sun > 0 ? 1 : -.7) - rain * 10;
  if (shade) env -= 14; if (P.swim) env -= 16; if (sun > .15 && !shade && player.spd < .4) env += PL && PL.fx === 'sun' ? 24 : 12; // basking (sun rocks are much warmer)
  P.heat += (Math.max(0, Math.min(100, env)) - P.heat) * dt * .035;
  P.mul = 1;
  if (P.heat < 35) P.mul *= .6 + .4 * Math.max(0, P.heat / 35); if (P.heat < 12) P.hp -= 2 * dt; if (P.heat > 92 + SP.heat) P.hp -= 3 * dt;
  // water
  P.water -= DIFF().drain * dt * (.32 + (b === 1 && sun > 0 ? .3 : 0) + (P.heat > 70 ? .15 : 0));
  if (height(player.x, player.z) < .25 && player.spd < 3) { if (P.water < 99 && Math.random() < dt * 2) pop('Drinking'); P.water = Math.min(100, P.water + 22 * dt); }
  if (P.water <= 0) { P.water = 0; P.hp -= 2.5 * dt; }
  // shedding: as you grow your skin clouds over; rub against a rock to slough it off
  if (!P.shed && player.len >= P.nextShed) { P.shed = 1; player.cloud = 1; toast('Your skin is clouding over', 'Time to shed: rub against a rock'); }
  if (P.shed) {
    P.mul *= .85; let near = false; for (const o of W.obstacles) if (o.r >= .8 && Math.abs(o.x - player.x) < o.r + r + 1 && Math.hypot(o.x - player.x, o.z - player.z) < o.r + r + .8) { near = true; break; }
    if (near && player.spd > .5) { P.rub += dt; if (Math.random() < dt * 3) pop('Rubbing…'); } if (P.rub > 2.5) {
      const m = player.shedCopy(); sheds.push({ m, t: 40 }); P.shed = 0; P.rub = 0; player.cloud = 0; P.nextShed = player.len + 3 + player.len * .15; P.hp = 100; P.fresh = 45;
      toast('You shed your skin!', 'Fully healed and 12% faster for 45 s'); M && M.on('shed'); requestSave('auto', 'milestone'); reward(25, 5); celebrate(bump('shed')); tone(400, 1200, .7, 'sine', .15); buzz([30, 30, 60]);
    }
  }
  if (P.fresh > 0) { P.fresh -= dt; P.mul *= 1.12; }
  for (let i = sheds.length - 1; i >= 0; i--) { const s2 = sheds[i]; s2.t -= dt; s2.m.material.opacity = Math.min(.55, s2.t / 10); if (s2.t <= 0) { scene.remove(s2.m); s2.m.geometry.dispose(); sheds.splice(i, 1); } }
  if (P.digest > 0) { P.digest -= dt; P.mul *= .75; }
  // senses: tongue-flick scent (pit vipers also see body heat)
  P.senseCd -= dt; if (senseReq && P.senseCd <= 0) { P.sense = 5 * (SP.sense || 1); P.senseCd = 8; player.tongueT = 1; tone(1800, 2400, .15, 'sine', .05); pop('Sensing…'); }
  senseReq = false; P.sense -= dt;
  { let k = 0; if (P.sense > 0) for (const a of fauna.list) { if (k >= senseMarks.length) break; if (a.dead || a.S.kind !== 'prey' || dist(a, player) > 45) continue; const m = senseMarks[k++]; m.visible = true; m.position.set(a.x, (a.g.position.y || height(a.x, a.z)) + 1.2 + Math.sin(P.t * 4 + k) * .15, a.z); m.material.color.setHex(rankOf(player.len) >= a.S.min ? 0xff8a4a : 0x9a9a9a); }
    for (; k < senseMarks.length; k++) senseMarks[k].visible = false; }
  { // scent trail along the ground to the nearest prey you can eat; pit vipers also see body heat
    let tg = null, bd = 45; if (P.sense > 0 && SP.id === 'cobra') for (const q of ratSnakes) { if (q.gone) continue; const d = dist(q, player); if (d < bd) { bd = d; tg = q; } }
    if (P.sense > 0) for (const a of fauna.list) { if (a.dead || a.S.kind !== 'prey' || rankOf(player.len) < a.S.min) continue; const d = dist(a, player); if (d < bd) { bd = d; tg = a; } }
    trail.forEach((m, i) => { m.visible = !!tg; if (!tg) return; const f = (i + 1) / (trail.length + 1), x = player.x + (tg.x - player.x) * f, z = player.z + (tg.z - player.z) * f, w = Math.sin(P.t * 5 - i * .6);
      m.position.set(x + Math.sin(i * 1.7) * .4, Math.max(height(x, z), WATER) + .25, z + Math.cos(i * 1.3) * .4); m.scale.setScalar(.6 + Math.max(0, w) * .7); m.material.opacity = .25 + Math.max(0, w) * .6; });
    $('thermal').hidden = !(P.sense > 0 && SP.sense);
  }
  // hide: coil up and keep still
  if (hideReq) { P.hide = !P.hide; if (P.hide) pop('Hidden'); } hideReq = false;
  // species ability
  P.abilCd -= dt; P.abilT -= dt; P.constrict -= dt; P.burst -= dt; P.ambush -= dt;
  if (abilReq && P.abilCd <= 0) {
    const ab = SP.ability; P.abilCd = ab.cd; P.abilT = 2.5;
    if (ab.id === 'constrict') { P.constrict = 3.5; pop('Ready to constrict'); }
    if (ab.id === 'rattle') { if (scare(14)) M && M.on('ability'); rattleSound(); pop('Rattle!'); }
    if (ab.id === 'hood') { if (scare(18)) M && M.on('ability'); hiss(); pop('Hood display!'); }
    if (ab.id === 'burst') { P.burst = 4; pop('Burst!'); }
    if (ab.id === 'ambush') { P.ambush = 5; pop(P.swim ? 'Ambush ready' : 'Ambush ready: best from water'); }
    buzz(25);
  }
  abilReq = false;
  player.hood = SP.ability.id === 'hood' && P.abilT > 0 ? Math.min(1, player.hood + dt * 4) : SP.ability.id === 'rattle' && P.abilT > 1 ? 1 : Math.max(0, player.hood - dt * 3);
  player.rise = SP.ability.id === 'hood' && P.abilT > 0 ? Math.min(1, player.rise + dt * 4) : Math.max(0, player.rise - dt * 3);
  scene.fog.density = (P.shed ? .011 : .0052) + rain * .006;
  // status chips and button states
  const chips = [];
  if (P.heat < 35) chips.push(['c', 'Cold: bask in the sun']); else if (P.heat > 78 + SP.heat) chips.push(['h', 'Too hot: find shade or water']);
  P.basking = sun > .15 && !shade && player.spd < .4;
  if (P.heat < 35) tip('cold', 'You are cold', 'Snakes are cold-blooded: lie still in a sunny spot to warm up');
  if (P.water < 30) tip('thirst', 'You are thirsty', 'Rest in shallow water at a lake or stream to drink');
  if (sun < -.1) tip('night', 'Night has fallen', 'It is colder now, but prey find it harder to spot you');
  if (P.water < 25) chips.push(['w', 'Thirsty: drink at shallow water']);
  if (P.shed) chips.push(['s', 'Shedding: rub against a rock']);
  if (P.digest > 0) chips.push(['d', 'Digesting']); if (P.hide) chips.push(['g', 'Hidden']); if (P.fresh > 0) chips.push(['g', 'Fresh skin']);
  if (P.sense > 0) chips.push(['g', 'Sensing prey']); if (P.basking && P.heat < 70) chips.push(['h', 'Basking: eagles can spot you']);
  const html = chips.map(([c, t]) => `<span class="chip ${c}">${t}</span>`).join(''); if (html !== P.chips) { $('chips').innerHTML = html; P.chips = html; }
  $('senseB').classList.toggle('cd', P.senseCd > 0); $('abilB').classList.toggle('cd', P.abilCd > 0); $('hideB').classList.toggle('on', P.hide);
}

/* ---------- first-time help: a guided first hunt and one-time tips ---------- */
let TUT = null;
const touchUI = matchMedia('(pointer:coarse)').matches;
function tip(key, title, text) { prof.tips = prof.tips || {}; if (prof.tips[key] || TUT) return; prof.tips[key] = 1; save(); toast(title, text); }
const TSTEPS = [
  { t: () => touchUI ? 'Drag on the left side of the screen to slither' : 'Use W A S D or the arrow keys to slither', ok: () => Math.hypot(player.x - TUT.x, player.z - TUT.z) > 6 },
  { t: () => (touchUI ? 'Tap SENSE' : 'Press Q') + ' to flick your tongue and smell nearby prey', ok: () => P.sense > 0,
    enter: () => { const a = fauna.list.find(x => x.k === 'mouse'); const q = landPoint(1, 12, .7, player, 11, 8); if (a && q) { a.x = q[0]; a.z = q[1]; a.dead = false; a.aw = 0; a.held = 0; a.g.visible = true; } } },
  { t: () => 'Follow the glowing scent trail. When you are close, ' + (touchUI ? 'tap STRIKE' : 'press Space'), ok: () => P.eaten >= 1 },
  { t: () => 'Now stay completely still for a few seconds: you will coil up, ready to ambush', ok: () => player.coil > .7 },
];
function startTutorial() { start('survival'); TUT = { step: 0, x: player.x, z: player.z }; $('tut').hidden = false; tutShow(); say('Your first hunt', 'Follow the steps at the bottom of the screen'); }
function tutShow() { const st = TSTEPS[TUT.step]; $('tutT').textContent = st.t(); $('tutN').textContent = 'Step ' + (TUT.step + 1) + ' of ' + TSTEPS.length; $('tutGo').hidden = true; }
function tutUpdate() {
  if (TUT.done) return; const st = TSTEPS[TUT.step];
  if (st.ok()) {
    tone(660, 990, .25, 'sine', .12); buzz(20); TUT.step++;
    if (TUT.step >= TSTEPS.length) { TUT.done = true; prof.tut = 1; prof.coins += 30; save(); $('tutT').textContent = 'You are ready! Missions, family life and four regions await.'; $('tutN').textContent = 'Tutorial complete · +30 coins'; $('tutGo').hidden = false; say('Well hunted', 'Open the menu any time with the pause button'); return; }
    if (TSTEPS[TUT.step].enter) TSTEPS[TUT.step].enter(); tutShow();
  }
}

/* ---------- rat snakes: the king cobra (Ophiophagus, "snake-eater") hunts other snakes ---------- */
const ratSnakes = [];
for (let i = 0; i < 4; i++) { const q = new Snake(scene, { pal: 'ratsnake', len: 2 + Math.random() * 1.4, girth: .72, head: 'mamba', lite: true }); q.kind = 'ratsnake'; q.aw = 0; q.held = 0; q.gone = true; q.respawn = 0; ratSnakes.push(q); }
function rsSpawn(q) { const p = landPoint(1, 12, .8, player, 75, 22); if (!p) { q.gone = true; q.respawn = 5; return; } q.place(p[0], p[1], rnd(0, 6)); q.gone = false; q.aw = 0; q.held = 0; q.wt = null; }
function rsUpdate(dt) {
  const r = player.radius(), hx = player.x + Math.sin(player.yaw) * r, hz = player.z + Math.cos(player.yaw) * r;
  const nz = P.hide ? .15 : player.coil > .5 ? .28 : player.spd < .2 ? .3 : player.spd < 1.8 ? .45 : 1;
  for (const q of ratSnakes) {
    if (q.gone) { q.respawn -= dt; if (q.respawn < 0) rsSpawn(q); continue; }
    const d = dist(q, player); if (d > 140) { rsSpawn(q); continue; }
    if (q.held > 0) continue;
    const range = 9 * 1.6 * nz; if (d < range) q.aw = Math.min(1.3, q.aw + dt * (1.8 - d / range) * 1.3); else q.aw = Math.max(0, q.aw - dt * .3);
    if (q.aw >= 1) q.steer(dt, q.x + (q.x - player.x) / (d || 1) * 10, q.z + (q.z - player.z) / (d || 1) * 10, 4.6, W.obstacles);
    else { if (!q.wt || dist(q, q.wt) < 1.5 || Math.random() < dt * .08) q.wt = { x: q.x + rnd(-9, 9), z: q.z + rnd(-9, 9) }; q.steer(dt, q.wt.x, q.wt.z, 1.3, W.obstacles); }
    q.mode = q.aw >= 1 ? 'slither' : 'creep';
    // a strike can seize a rat snake, but only a king cobra eats other snakes
    if (P.lungeOn && !P.holdSnake && Math.hypot(q.x - hx, q.z - hz) < r * 3 * (P.coiledStrike ? 1.5 : 1) + .9) {
      if (SP.id !== 'cobra') { if (!q.warned) { q.warned = 1; say('Not on your menu', 'Only king cobras hunt other snakes'); } continue; }
      q.held = 1.3; P.holdSnake = q; P.hitThis = true; P.hitStop = .07; camKick = 1; pop('Got it! Hold on…'); buzz([30, 30, 30, 30]);
    }
  }
  if (P.holdSnake) {
    const q = P.holdSnake; q.held -= dt; q.place(hx + Math.sin(player.yaw) * r * .8, hz + Math.cos(player.yaw) * r * .8, player.yaw + Math.PI + Math.sin(P.t * 18) * .5); player.gape = 1;
    if (q.held <= 0) {
      P.holdSnake = null; q.held = 0; q.gone = true; q.respawn = 45; q.mesh.visible = q.head.visible = false;
      player.swallow(1); player.len += .9 * SP.grow; P.food = Math.min(100, P.food + 30); P.eaten++; P.digest = Math.max(P.digest, 10); P.hp = Math.min(100, P.hp + 8);
      burst(q.x, height(q.x, q.z) + .4, q.z, 1.2); tone(420, 160, .3, 'square', .08); buzz([40, 30, 60]); reward(10, 3); pop('Snake eater!', true);
      M && M.on('eat', 'ratsnake'); celebrate(bump(['eat', 'eat_ratsnake']));
    }
  }
}

/* ---------- rewards and celebrations ---------- */
function pop(t, combo = false) { const d = document.createElement('div'); d.className = 'pop' + (combo ? ' c' : ''); d.textContent = t; $('pops').append(d); setTimeout(() => d.remove(), 1100); }
function toast(title, sub) { const d = document.createElement('div'); d.className = 'toast'; const b = document.createElement('b'); b.textContent = title; d.append(b, sub); $('toasts').append(d); setTimeout(() => d.remove(), 3800); }
function reward(xp, coins, why) {
  P.xp += xp; P.coins += coins; prof.coins += coins; const up = addXP(xp); pop('+' + xp + ' XP');
  if (up) { toast('Level ' + up + '!', newSkinsAt(up)); tone(440, 1320, .8, 'sine', .16); buzz([30, 30, 30, 30, 90]); }
}
function newSkinsAt() { const s = SKINS.filter(k => k.id !== 'python' && k.need() && !prof.seen?.[k.id]); prof.seen = prof.seen || {}; s.forEach(k => prof.seen[k.id] = 1); save(); return s.length ? 'New skin unlocked: ' + s.map(k => k.name).join(', ') : 'Keep hunting to unlock more'; }
function celebrate(res) {
  for (const a of res.ach) { toast('Achievement: ' + a.name, a.desc + ' · +' + a.coins + ' coins'); tone(660, 1320, .5, 'sine', .14); }
  for (const d of res.daily) toast('Daily challenge done', d.text + ' · claim ' + d.coins + ' coins in the menu');
}

/* ---------- missions ---------- */
const LMN = {}, LM = {};
for (const p of PLACES) { // mission landmarks are the island's named places; a lake's goal point is on its shore, toward the den
  let x = p.x, z = p.z; const d = W.den, l = Math.hypot(d.x - x, d.z - z) || 1;
  for (let t = 0; t < 60 && height(x, z) < .3; t++) { x += (d.x - p.x) / l; z += (d.z - p.z) / l; }
  LM[p.id] = { x, z, y: Math.max(0, height(x, z)), name: p.name, lm: 1 }; LMN[p.id] = p.name;
}
fauna.vis = cfg.q === 'l' ? .6 : cfg.q === 'm' ? .8 : 1; // phones draw animals over a shorter distance
{ // animals favour certain places
  const at = (...ids) => ids.map(id => { const p = PLACES.find(q => q.id === id); return { x: p.x, z: p.z, r: p.r + 6 }; });
  fauna.hot = { rat: { p: .6, at: at('temple', 'paddy', 'termite') }, mouse: { p: .35, at: at('temple', 'meadow', 'paddy') }, frog: { p: .6, at: at('paddy', 'lake', 'falls', 'delta', 'oasis') },
    mongoose: { p: .65, at: at('warren') }, eagle: { p: .4, at: at('peak') }, deer: { p: .3, at: at('waterhole', 'meadow') }, rabbit: { p: .3, at: at('meadow', 'boulder') }, quail: { p: .3, at: at('waterhole') } };
}
/* ---------- exploring the island: discovering places and revealing the map ---------- */
const FOGN = 48; let fog = null;
function fogLoad() { const str = prof.fog || ''; fog = new Uint8Array(FOGN * FOGN); for (let i = 0; i < str.length && i < FOGN * FOGN; i++) fog[i] = str.charCodeAt(i) === 49 ? 1 : 0; }
function reveal(x, z) {
  if (!fog) fogLoad(); const c = WS / FOGN, ci = (x + HALF) / c, cj = (z + HALF) / c, rr = 30 / c; let ch = false;
  for (let j = Math.max(0, cj - rr | 0); j <= Math.min(FOGN - 1, cj + rr | 0); j++) for (let i = Math.max(0, ci - rr | 0); i <= Math.min(FOGN - 1, ci + rr | 0); i++) if (!fog[j * FOGN + i] && Math.hypot(i + .5 - ci, j + .5 - cj) < rr) { fog[j * FOGN + i] = 1; ch = true; }
  if (ch) { fogDirty = true; if (P.t - (P.fogSaved || 0) > 10) { P.fogSaved = P.t; fogSave(); } }
}
let fogDirty = true;
function fogSave() { if (fog) { prof.fog = String.fromCharCode(...fog.map(v => 48 + v)); save(); } }
const found = id => id === 'den' || !!(prof.found && prof.found[id]);
const foundCount = () => PLACES.filter(p => found(p.id)).length;
function discover(p) {
  prof.found = prof.found || {}; prof.found[p.id] = Date.now();
  toast('Discovered: ' + p.name, p.sub + ' · ' + foundCount() + '/' + PLACES.length + ' places'); reward(25, 6); tone(500, 1000, .45, 'sine', .14); buzz([20, 30, 20]);
  celebrate(bump('discover', foundCount(), true)); fogSave();
}
// full-screen island map: tap the minimap or press M
const bm = $('bigMap'), bx = bm.getContext('2d'), fogC = document.createElement('canvas'); fogC.width = fogC.height = FOGN;
const REGL = [['Western Ghats Forest', 0, -8], ['Nilgiri Peaks', 0, -118], ['Sonoran Dunes', 128, 8], ['Serengeti Plains', 6, 132], ['Amazon Wetlands', -122, 6]];
function openMap() { if (state !== 'play') return; state = 'pause'; lock(false); showOv('mapOv'); drawBig(); }
function closeMap() { if (state !== 'pause' || $('mapOv').hidden) return; if ($('mapClose').dataset.back) { delete $('mapClose').dataset.back; showOv('paused'); } else { state = 'play'; showOv(null); lock(true); } }
function drawBig() {
  if (!fog) fogLoad(); const N = bm.width, k = N / WS, X = x => (x + HALF) * k;
  bx.clearRect(0, 0, N, N); bx.imageSmoothingEnabled = true; bx.drawImage(mapImg, 0, 0, N, N);
  { const g = fogC.getContext('2d'), d = g.createImageData(FOGN, FOGN); for (let i = 0; i < fog.length; i++) d.data.set(fog[i] ? [0, 0, 0, 0] : [16, 24, 30, 236], i * 4); g.putImageData(d, 0, 0); bx.save(); bx.filter = `blur(${N / 90}px)`; bx.drawImage(fogC, -N / 96, -N / 96, N * 1.02, N * 1.02); bx.restore(); }
  bx.strokeStyle = '#ffffff22'; bx.lineWidth = 1; for (let i = 1; i < 8; i++) { bx.beginPath(); bx.moveTo(i * N / 8, 0); bx.lineTo(i * N / 8, N); bx.moveTo(0, i * N / 8); bx.lineTo(N, i * N / 8); bx.stroke(); }
  bx.textAlign = 'center'; bx.textBaseline = 'middle';
  bx.font = `600 ${N / 42}px Cinzel, serif`; bx.fillStyle = '#fff6'; for (const [n, x, z] of REGL) bx.fillText(n.toUpperCase(), X(x), X(z));
  for (const p of PLACES) {
    const ok = found(p.id), ci = (p.x + HALF) / WS * FOGN | 0, cj = (p.z + HALF) / WS * FOGN | 0, seen = fog[cj * FOGN + ci];
    if (!ok && !seen) { bx.font = `700 ${N / 40}px sans-serif`; bx.fillStyle = '#f2d38a88'; bx.fillText('?', X(p.x), X(p.z)); continue; }
    bx.font = `${N / 30}px sans-serif`; bx.globalAlpha = ok ? 1 : .45; bx.fillText(p.icon, X(p.x), X(p.z));
    if (ok) { bx.font = `600 ${N / 56}px Rubik, sans-serif`; bx.lineWidth = 3; bx.strokeStyle = '#000a'; bx.strokeText(p.name, X(p.x), X(p.z) + N / 30); bx.fillStyle = '#fff'; bx.fillText(p.name, X(p.x), X(p.z) + N / 30); }
    bx.globalAlpha = 1;
  }
  const t = L ? (L.stage === 'mate' ? L.mate : W.den) : M ? M.target : null;
  if (t) { bx.fillStyle = '#ffc46b'; bx.strokeStyle = '#000'; bx.lineWidth = 2; bx.beginPath(); bx.arc(X(t.x), X(t.z), N / 80, 0, 7); bx.fill(); bx.stroke(); }
  if (L && L.mate) { bx.fillStyle = '#ff7ab8'; bx.beginPath(); bx.arc(X(L.mate.x), X(L.mate.z), N / 110, 0, 7); bx.fill(); }
  bx.save(); bx.translate(X(player.x), X(player.z)); bx.rotate(Math.PI - player.yaw); const a = N / 50; bx.fillStyle = '#f2d38a'; bx.strokeStyle = '#000'; bx.lineWidth = 2;
  bx.beginPath(); bx.moveTo(0, -a); bx.lineTo(a * .65, a * .75); bx.lineTo(0, a * .35); bx.lineTo(-a * .65, a * .75); bx.closePath(); bx.fill(); bx.stroke(); bx.restore();
  $('mapCount').textContent = `${foundCount()} of ${PLACES.length} places discovered · ${Math.round(fog.reduce((a, b) => a + b, 0) / fog.length * 100)}% of the island explored`;
  $('mapHere').textContent = (P.place ? P.place.name + ' · ' : '') + $('region').textContent;
}
mm.style.pointerEvents = 'auto'; mm.style.cursor = 'pointer';
mm.addEventListener('pointerdown', e => { e.stopPropagation(); openMap(); });
$('mapClose').onclick = closeMap; $('mapB').onclick = () => { showOv('mapOv'); drawBig(); $('mapClose').dataset.back = 'paused'; };
addEventListener('keydown', e => { if (e.code === 'KeyM') { if (state === 'play') openMap(); else closeMap(); } });
window.addEventListener('beforeunload', fogSave);

const ringGeo = new THREE.TorusGeometry(1.9, .17, 10, 36);
const playerTgt = { get x() { return player.x; }, get z() { return player.z; }, alive: true, kind: 'player' };
function makeEgg(x, z) { const m = new THREE.Mesh(eggGeo, eggMat); m.scale.set(1, 1.3, 1); m.castShadow = true; m.position.set(x, height(x, z) + .32, z); scene.add(m); return { x, z, alive: true, kind: 'egg', m }; }
function clearMission() { if (!M) return; (M.rings || []).forEach(r => scene.remove(r)); (M.eggs || []).forEach(e => scene.remove(e.m)); M = null; }
function startMission(def) {
  curDef = def; mode = 'mission'; ensureAudio(); reset(); M = new MissionRun(def);
  const g = def.goals[0];
  if (g.type === 'reach') M.places = g.places.filter(k => LM[k]), M.goals[0].need = M.places.length;
  if (g.type === 'rings') {
    M.rings = []; let x = player.x, z = player.z, dir = player.yaw;
    for (let i = 0; i < g.n; i++) {
      let ok = false;
      for (let t = 0; t < 30 && !ok; t++) { const dd = dir + (t ? (Math.random() - .5) * 2.4 : (Math.random() - .5) * .9), nx = x + Math.sin(dd) * 17, nz = z + Math.cos(dd) * 17, h = height(nx, nz); if (h > .6 && h < 14 && slopeAt(nx, nz) < .9 && Math.abs(nx) < HALF * .8 && Math.abs(nz) < HALF * .8) { x = nx; z = nz; dir = dd; ok = true; } }
      const m = new THREE.Mesh(ringGeo, new THREE.MeshStandardMaterial({ color: 0xffc84a, emissive: 0xff9a00, emissiveIntensity: .3, metalness: .4, roughness: .3 }));
      m.position.set(x, height(x, z) + 1.6, z); m.rotation.y = dir; scene.add(m); M.rings.push(m);
    }
    M.ri = 0;
  }
  if (g.type === 'defend') {
    const sp = landPoint(1.2, 10, .5, W.den, 9, 6) || [W.den.x + 7, W.den.z]; player.place(sp[0], sp[1], Math.atan2(W.den.x - sp[0], W.den.z - sp[1])); camYaw = player.yaw;
    M.eggs = []; for (let i = 0; i < g.eggs; i++) { const a = i / g.eggs * 6.283; M.eggs.push(makeEgg(W.den.x + Math.cos(a) * .55, W.den.z + Math.sin(a) * .55)); }
    M.eggTotal = g.eggs; M.spawnT = 4;
  }
  if (g.type === 'survive') { tod = .76; M.goals[0].need = 100; M.spawnT = 8; }
  if (def.tod !== undefined) tod = def.tod;
  if (def.heat !== undefined) P.heat = def.heat;
  if (def.rain) { rainTarget = 1; rain = .8; rainT = 1e9; } else { rainTarget = 0; rain = 0; rainT = 200 + Math.random() * 200; }
  if (def.startAt && LM[def.startAt]) { const c = LM[def.startAt], q = landPoint(.6, 6, .7, c, 11, 5) || [c.x + 6, c.z]; player.place(q[0], q[1], Math.atan2(c.x - q[0], c.z - q[1])); camYaw = player.yaw; }
  if (def.shed) P.nextShed = player.len - .1;
  for (const [k, n] of def.spawnPrey || []) fauna.list.filter(a => a.k === k).slice(0, n).forEach(a => { const q = landPoint(-.3, 3, 1.2, player, 20, 7); if (q) { a.x = q[0]; a.z = q[1]; a.dead = false; a.g.visible = true; a.aw = 0; a.held = 0; } });
  M.eagleT = 10;
  for (const [k, n] of def.spawn || []) fauna.list.filter(a => a.k === k).slice(0, n).forEach((a, i) => { const p = landPoint(1, 14, .9, player, 30, 20); if (p) { a.x = p[0]; a.z = p[1]; a.dead = false; a.hp = a.S.hp; a.g.visible = true; a.st = 'roam'; a.t = 0; } });
  state = 'play'; showOv(null); lock(true); $('fam').hidden = true; $('mis').hidden = false;
  say(def.title, def.brief);
}
function sendPredator(k, tg, near) {
  const c = fauna.list.filter(a => a.k === k && !a.dead && a.st !== 'hunt' && a.st !== 'dive'); if (!c.length) return;
  const a = c[Math.random() * c.length | 0], ang = Math.random() * 6.283, r = k === 'eagle' ? 30 : 38;
  a.x = near.x + Math.cos(ang) * r; a.z = near.z + Math.sin(ang) * r; a.g.visible = true; a.tg = tg;
  if (k === 'eagle') { a.y = Math.max(0, height(a.x, a.z)) + 22; a.st = 'dive'; } else a.st = 'hunt';
}
function missionUpdate(dt) {
  const g = M.goals[0]; let tgt = null, beam = false;
  if (g.type === 'grow') M.set('grow', Math.min(g.need, +player.len.toFixed(1)));
  for (const gg of M.goals) if (gg.type === 'heat') gg.have = Math.max(gg.have, Math.min(gg.need, P.heat | 0));
  if (M.def.eagles) { M.eagleT -= dt; if (M.eagleT < 0) { M.eagleT = 18; sendPredator('eagle', playerTgt, player); } }
  if (g.type === 'reach') { const k = M.places[g.have]; tgt = LM[k]; beam = true; if (tgt && dist(player, tgt) < 9) { M.on('reach'); toast('Landmark found', tgt.name); reward(20, 5); tone(520, 1040, .4, 'sine', .14); } }
  if (g.type === 'rings') {
    const r = M.rings[M.ri]; M.rings.forEach((m, i) => { m.visible = i >= M.ri; m.material.emissiveIntensity = i === M.ri ? .9 + Math.sin(P.t * 6) * .3 : .25; m.rotation.z = Math.sin(P.t * 2 + i) * .05; });
    if (r) { tgt = r.position; beam = false; if (Math.hypot(player.x - r.position.x, player.z - r.position.z) < 2.7) { M.on('rings'); M.ri++; pop('Ring ' + M.ri + '/' + g.n); tone(700 + M.ri * 60, 1100 + M.ri * 60, .2, 'sine', .12); buzz(15); } }
  }
  if (g.type === 'eat' && g.k === 'ratsnake') { let bd = 1e9; for (const q of ratSnakes) if (!q.gone) { const d = dist(q, player); if (d < bd) { bd = d; tgt = q; } } }
  else if (g.type === 'eat' || g.type === 'kill' || g.type === 'ambush') { let bd = 1e9; for (const a of fauna.list) if (!a.dead && (a.k === g.k || ((g.k === 'any' || g.type === 'ambush') && a.S.kind === 'prey' && rankOf(player.len) >= a.S.min))) { const d = dist(a, player); if (d < bd) { bd = d; tgt = a; } } }
  if (g.type === 'defend') {
    tgt = W.den; beam = dist(player, W.den) > 10; M.set('defend', Math.min(g.sec, M.t | 0));
    M.spawnT -= dt; if (M.spawnT < 0) { M.spawnT = Math.max(5, 11 - M.t / 12); const alive = M.eggs.filter(e => e.alive); if (alive.length) sendPredator(g.threats[Math.random() * g.threats.length | 0], alive[Math.random() * alive.length | 0], W.den); }
    if (!M.eggs.some(e => e.alive)) { M.over = true; missionEnd('All the eggs were taken'); return true; }
  }
  if (g.type === 'survive') {
    const prog = Math.min(100, ((tod - .76 + 1) % 1) / .46 * 100); M.set('survive', prog | 0);
    M.spawnT -= dt; if (M.spawnT < 0) { M.spawnT = 16; sendPredator('wolf', playerTgt, player); }
  }
  M.target = tgt;
  beacon.visible = !!tgt && beam; if (beam && tgt) { beacon.position.set(tgt.x, (tgt.y ?? height(tgt.x, tgt.z)) + 28, tgt.z); beacon.material.color.setHex(0xffc46b); }
  // HUD
  $('mT').textContent = M.def.title;
  const gl = M.goals.map(x => { const lab = x.type === 'reach' ? (M.places[x.have] ? 'Go to ' + LM[M.places[x.have]].name : 'All landmarks found') : x.label; const unit = x.type === 'heat' ? '°' : x.type === 'grow' ? ' m' : x.type === 'survive' ? '%' : x.type === 'defend' ? ' s' : '';
    return `<div class="g"><span>${lab}</span><span>${x.have}${unit} / ${x.need}${unit}</span></div><div class="bar"><i style="width:${Math.min(100, x.have / x.need * 100)}%"></i></div>`; }).join('');
  if (gl !== M.lastG) { $('mG').innerHTML = gl; M.lastG = gl; }
  const tl = M.def.limit ? M.def.limit - M.t : M.t, fm = s => (Math.max(0, s) / 60 | 0) + ':' + String(Math.max(0, s) % 60 | 0).padStart(2, '0');
  $('mTime').textContent = (M.def.limit ? 'Time left ' : 'Time ') + fm(tl) + (M.def.par ? ' · ★ under ' + fm(M.def.par) : '') + (M.eggs ? ' · eggs ' + M.eggs.filter(e => e.alive).length + '/' + M.eggTotal : '');
  const res = M.step(dt);
  if (res) { missionEnd(res === 'win' ? null : res); return true; }
  return false;
}
function missionEnd(fail) {
  state = 'over'; lock(false); beacon.visible = false; const def = M.def, fm = s => (s / 60 | 0) + ':' + String(s % 60 | 0).padStart(2, '0');
  $('r3').textContent = fm(M.t);
  if (fail) {
    $('rT').textContent = 'Mission failed'; $('rS').innerHTML = ''; $('rM').textContent = fail + '. You keep the XP you earned.'; $('r1').textContent = P.xp; $('r2').textContent = P.coins;
    $('rNext').hidden = true; $('rRetry').textContent = 'Try again'; $('rL').hidden = true; tone(300, 120, .6, 'sawtooth', .1);
  } else {
    const st = M.stars(M.eggs ? { eggs: M.eggs.filter(e => e.alive).length, eggTotal: M.eggTotal } : {}), prev = prof.stars[def.id] || 0, first = !prev;
    const mult = (first ? 1 : .35) * (1 + .25 * (st - 1)), xp = Math.round(def.xp * mult), coins = Math.round(def.coins * mult);
    if (st > prev) { prof.stars[def.id] = st; save(); celebrate(bump('stars', st - prev)); }
    celebrate(bump('missions'));
    const lvBefore = levelOf(prof.xp); prof.coins += coins; const up = addXP(xp);
    $('rT').textContent = 'Mission complete'; $('rS').innerHTML = [1, 2, 3].map(i => `<span class="${i <= st ? '' : 'off'}" style="animation-delay:${i * .25}s">★</span>`).join('');
    $('rM').textContent = st === 3 ? 'Flawless. A perfect hunt.' : st === 2 ? 'Great work. Replay for the third star: ' + (M.eggs ? 'save every egg.' : 'finish without taking damage.') : 'Done! Beat ' + (M.eggs ? 'it saving more eggs' : 'the par time') + ' for more stars.';
    $('r1').textContent = '+' + (xp + P.xp); $('r2').textContent = '+' + (coins + P.coins);
    $('rL').hidden = !up; if (up) $('rL').textContent = 'Level up! You are now level ' + up + '. ' + newSkinsAt(up);
    const nx = ALL[def.index + 1]; $('rNext').hidden = !nx; if (nx) $('rNext').textContent = 'Next: ' + nx.title; $('rRetry').textContent = 'Replay';
    tone(523, 1046, .5, 'sine', .16); setTimeout(() => tone(659, 1318, .6, 'sine', .16), 250); buzz([40, 40, 40, 40, 120]);
  }
  showOv('mres');
}

/* ---------- render ---------- */
function render(dt, now) {
  const r = player.radius();
  player.render(now, player.alive ? null : V.set(.45, .4, .38));
  for (const q of ratSnakes) { const show = !q.gone && Math.hypot(q.x - player.x, q.z - player.z) < 40; q.mesh.visible = q.head.visible = show; if (show) q.render(now); }
  if (L) { if (L.mate) L.mate.render(now); for (const b of L.babies) if (b.alive) b.render(now); }
  for (const p of PT) if (p.l > 0) { p.v.y -= 12 * dt; p.m.position.addScaledVector(p.v, dt); p.l -= dt * 1.3; p.m.scale.setScalar(Math.max(p.l, .01)); if (p.l <= 0) p.m.visible = false; }
  if (drag.id === null && P && P.t - drag.t > 1.5 && player.spd > .5) { camOff *= 1 - Math.min(1, dt * 1.2); camPitch *= 1 - Math.min(1, dt * 1.2); }
  let yt = player.yaw + camOff; if (P && P.threat && state === 'play') { let td = Math.atan2(P.threat.x - player.x, P.threat.z - player.z) - player.yaw; td = Math.atan2(Math.sin(td), Math.cos(td)); yt += td * .35; }
  let d = yt - camYaw; d = Math.atan2(Math.sin(d), Math.cos(d)); camYaw += d * Math.min(1, dt * (state === 'start' ? .3 : drag.id !== null ? 12 : 3)); if (state === 'start') camYaw += dt * .12;
  const hy = Math.max(height(player.x, player.z), WATER - .3), dist = 5 + r * 13 + player.len * .1, ht = 2.6 + r * 8 + player.len * .05;
  V.set(player.x - Math.sin(camYaw) * dist * (1 - camPitch * .25), 0, player.z - Math.cos(camYaw) * dist * (1 - camPitch * .25)); V.y = Math.max(height(V.x, V.z) + 1.2, hy + ht * (1 + camPitch), WATER + .8);
  { // pull the camera in front of tree canopies
    const hx = player.x, hz = player.z, hyy = hy + r * 2, near = W.canopy.filter(t => Math.abs(t.x - hx) < dist + 4 && Math.abs(t.z - hz) < dist + 4); let f = 1;
    for (let i = 1; i <= 10 && f === 1; i++) { const q = i / 10, px = hx + (V.x - hx) * q, pz = hz + (V.z - hz) * q, py = hyy + (V.y - hyy) * q; for (const t of near) { const dx = px - t.x, dz = pz - t.z; if (dx * dx + dz * dz < t.r * t.r && py > t.y0 - 1 && py < t.y1) { f = Math.max(.25, (i - 1) / 10); break; } } }
    { // trunks, rocks and bamboo between the snake and the camera also pull it in
      const ex = V.x - hx, ez = V.z - hz, L2 = ex * ex + ez * ez || 1;
      for (const o of W.obstacles) { if (Math.abs(o.x - hx) > dist + 3 || Math.abs(o.z - hz) > dist + 3) continue; const q = Math.max(0, Math.min(1, ((o.x - hx) * ex + (o.z - hz) * ez) / L2)), px = hx + ex * q - o.x, pz = hz + ez * q - o.z; if (q > .05 && px * px + pz * pz < (o.r + .35) ** 2) f = Math.min(f, Math.max(.22, q - .08)); }
    }
    if (f < 1) { V.set(hx + (V.x - hx) * f, 0, hz + (V.z - hz) * f); V.y = Math.max(height(V.x, V.z) + .8, hyy + ht * f); }
  }
  camPos.lerp(V, Math.min(1, dt * 5)); cam.position.copy(camPos);
  if (cfg.shake === '0') camKick = 0; camKick = Math.max(0, camKick - dt * 4); { const tf = 58 + Math.min(7, player.spd * .5) + camKick * 5; if (Math.abs(cam.fov - tf) > .05) { cam.fov += (tf - cam.fov) * Math.min(1, dt * 4); cam.updateProjectionMatrix(); } }
  if (camKick > 0) { cam.position.x += (Math.random() - .5) * camKick * .12; cam.position.y += (Math.random() - .5) * camKick * .12; }
  if (snd) { const g = state === 'play' && cfg.sound === '1' ? .9 : 0; if (snd.out.gain.value !== g) snd.out.gain.value = g; }
  fx.update(dt, { fauna, player, P, cam, rain });
  look.set(player.x + Math.sin(player.yaw) * 3, hy + r * 2 + .4, player.z + Math.cos(player.yaw) * 3); cam.lookAt(look);
  { const fx = look.x - cam.position.x, fz = look.z - cam.position.z, l = Math.hypot(fx, fz) || 1, hf = Math.atan(Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.aspect); W.view = { x: cam.position.x, z: cam.position.z, fx: fx / l, fz: fz / l, c: Math.cos(Math.min(Math.PI * .95, hf + .7)) }; }
  W.update(dt, now, player.x, hy, player.z, tod); W.sky.position.copy(cam.position);
  beacon.material.opacity = .18 + Math.sin(now * 3) * .08;
  mmT -= dt; if (mmT <= 0 && state !== 'start') { mmT = .15; drawMap(); }
  if (composer) composer.render(); else R.render(scene, cam);
}
let mmT = 0, camKick = 0, ripT = 0, rain = 0, rainTarget = 0, rainT = 180 + Math.random() * 200;
const trail = [...Array(14)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(.12, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffb070, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); m.visible = false; scene.add(m); return m; });
const fx = createEffects(scene); // warning markers, eagle dive rings, rain and water ripples (sim/effects.js)
const statsEl = document.querySelector('.stats');
scene.add(tgtMark);
// Dynamic resolution: the render scale drops when frames run long and recovers when there is headroom.
const dprMax = () => Math.min(devicePixelRatio, cfg.q === 'h' ? 2 : cfg.q === 'm' ? 1.5 : 1);
let dprScale = 1;
function resize() { R.setPixelRatio(dprMax() * dprScale); R.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); if (composer) { composer.setPixelRatio(dprMax() * dprScale); composer.setSize(innerWidth, innerHeight); } }
// High preset only: soft bloom on bright highlights, gentle colour grade and vignette
let composer = null;
if (cfg.q === 'h') {
  composer = new EffectComposer(R); composer.addPass(new RenderPass(scene, cam));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .28, .55, .88));
  composer.addPass(new OutputPass());
  composer.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform sampler2D tDiffuse;varying vec2 vUv;void main(){vec4 c=texture2D(tDiffuse,vUv);float l=dot(c.rgb,vec3(.299,.587,.114));c.rgb=mix(vec3(l),c.rgb,1.08);c.rgb=(c.rgb-.5)*1.05+.5;c.rgb*=vec3(1.02,1.,.97);float v=smoothstep(.95,.35,length(vUv-.5));c.rgb*=mix(.78,1.,v);gl_FragColor=c;}' }));
}
addEventListener('resize', resize); resize();
const clock = new THREE.Clock();
// Frame loop: smoothed timestep (no jumps from one slow frame), optional 30 fps battery saver, adaptive resolution.
let dtS = 1 / 60, skip = 0, slowT = 0, fastT = 0, pf = { t: 0, n: 0, ms: 0 };
function frame() {
  requestAnimationFrame(frame);
  const raw = clock.getDelta(); skip += raw;
  if (cfg.fps === '30' && skip < 1 / 31) return;
  const real = Math.min(skip, .1); skip = 0;
  dtS += (Math.min(real, 1 / 20) - dtS) * .25; const dt = dtS, now = clock.elapsedTime;
  const t0 = performance.now();
  if (state === 'play') update(dt, now); render(dt, now); if (pendingSave) doSave();
  const work = performance.now() - t0, budget = cfg.fps === '30' ? 33 : 16.7;
  if (real * 1000 > budget * 1.35) { slowT += real; fastT = 0; } else { fastT += real; slowT = Math.max(0, slowT - real * .5); }
  if (slowT > 2 && dprScale > .6) { dprScale = Math.max(.6, dprScale - .1); slowT = 0; resize(); }
  if (fastT > 6 && dprScale < 1) { dprScale = Math.min(1, dprScale + .1); fastT = 0; resize(); }
  if (cfg.perf === '1') { pf.t += real; pf.n++; pf.ms += work; if (pf.t > .5) { const i = R.info.render; $('perf').textContent = `${(pf.n / pf.t).toFixed(0)} fps · ${(pf.ms / pf.n).toFixed(1)} ms · ${i.calls} draws · ${(i.triangles / 1000).toFixed(0)}k tris · ${(dprScale * 100) | 0}% res`; pf = { t: 0, n: 0, ms: 0 }; } }
}

/* ---------- menus ---------- */
const OPTS = [['shake', 'Camera shake', [['1', 'On'], ['0', 'Off']]], ['diff', 'Difficulty', [['e', 'Relaxed'], ['n', 'Normal'], ['h', 'Harsh']]], ['offdie', 'Offspring can die', [['1', 'Yes'], ['0', 'No']]], ['ctrl', 'Controls', [['joy', 'Joystick'], ['point', 'Tap to go']]], ['sens', 'Steering', [['l', 'Smooth'], ['n', 'Normal'], ['h', 'Sharp']]], ['fps', 'Frame rate', [['60', '60 fps'], ['30', 'Battery saver']]], ['perf', 'Performance info', [['0', 'Off'], ['1', 'On']]], ['q', 'Graphics', [['l', 'Low'], ['m', 'Medium'], ['h', 'High']]], ['sound', 'Sound', [['1', 'On'], ['0', 'Off']]], ['buzz', 'Vibration', [['1', 'On'], ['0', 'Off']]]];
$('opts').innerHTML = OPTS.map(([k, l, vs]) => `<div class="row"><span>${l}</span><div class="seg">${vs.map(([v, t]) => `<button data-k="${k}" data-v="${v}">${t}</button>`).join('')}</div></div>`).join('') + '<p style="font-size:13px;margin:10px 0 0">Graphics changes apply after a reload.</p>';
const sync = () => { for (const b of document.querySelectorAll('#opts button')) b.setAttribute('aria-pressed', cfg[b.dataset.k] === b.dataset.v); $('perf').hidden = cfg.perf !== '1'; }; sync();
$('opts').addEventListener('click', e => { const b = e.target.closest('button[data-k]'); if (!b) return; cfg[b.dataset.k] = b.dataset.v; store.set(b.dataset.k, b.dataset.v); sync(); });
$('goLife').onclick = () => start('life'); $('goSurv').onclick = () => start('survival');
/* ---------- hub ---------- */
const unlocked = m => m.first || !!prof.stars[ALL[m.index - 1].id]; // every chapter opens with a playable mission
const nextMission = () => ALL.find(m => !prof.stars[m.id] && unlocked(m)) || null;
const swatch = id => { const p = PALS[id]; const c = a => `rgb(${a.join(',')})`; return `linear-gradient(90deg,${c(p.dark)},${c(p.base)} 30%,${c(p.mid)} 55%,${c(p.edge)} 70%,${c(p.base)})`; };
let tab = 'tPlay';
function hub(t = tab) {
  tab = t; rollDaily();
  for (const b of document.querySelectorAll('.tabs button')) b.setAttribute('aria-selected', b.dataset.t === t);
  for (const el of document.querySelectorAll('.tab')) el.hidden = el.id !== t;
  const lv = levelOf(prof.xp), a = xpAt(lv), b = xpAt(lv + 1);
  $('hLv').textContent = lv; $('hXp').style.width = ((prof.xp - a) / (b - a) * 100) + '%'; $('hXpT').textContent = (prof.xp - a) + ' / ' + (b - a) + ' XP to level ' + (lv + 1);
  $('hCoins').textContent = prof.coins; $('hStars').textContent = totalStars() + '/' + ALL.length * 3;
  { const d = latestSave(), b = $('resumeRun'), n = SV.count(); b.hidden = !d; if (d) { b.innerHTML = `Continue your last game<small>${esc(saveTitle(d))} · saved ${ago(d.at)}</small>`; b.onclick = () => loadSave(latestSave()); }
    $('loadHub').hidden = !n; $('loadHub').textContent = `Load a saved game (${n})`; }
  { const lg = prof.legacy || []; $('legacy').textContent = lg.length ? `Your legacy: ${lg.reduce((a, b) => a + b.young, 0)} young raised over ${lg.length} season${lg.length > 1 ? 's' : ''}, last with ${lg[lg.length - 1].mate}.` : ''; }
  const nm = nextMission(); const c = $('cont');
  c.innerHTML = nm ? `Continue: ${nm.title}<small>Chapter ${nm.chapter + 1} · ${CHAPTERS[nm.chapter].name} · mission ${nm.index + 1} of ${ALL.length}</small>` : 'All missions complete<small>Replay any mission for three stars</small>';
  c.onclick = () => nm ? brief(nm) : hub('tMis');
  if (!prof.tut) { c.innerHTML = 'Start here: your first hunt<small>A one-minute guided tutorial</small>'; c.onclick = startTutorial; }
  $('skipTut').hidden = !!prof.tut;
  { const sp = speciesById(prof.species); $('spLine').innerHTML = `Playing as <b>${sp.name}</b> · skill: ${sp.ability.name} · <a href="#" id="chSp" style="color:#f2d38a">change snake</a>`; $('chSp').onclick = e => { e.preventDefault(); hub('tSkin'); }; }
  if (t === 'tPlay') {
    const dd = dailyDefs(), h = 24 - new Date().getHours();
    $('dReset').textContent = 'new in ' + h + ' h';
    $('daily').innerHTML = dd.map(d => `<div class="item ${d.claimed ? 'done' : ''}"><span>${d.text} <small>· ${d.coins} coins</small></span>${d.claimed ? '<small>Claimed</small>' : d.have >= d.n ? `<button class="sm" data-claim="${d.id}">Claim</button>` : `<small>${d.have}/${d.n}</small>`}<div class="bar"><i style="width:${d.have / d.n * 100}%"></i></div></div>`).join('');
    const na = nextAch(); $('nextA').innerHTML = na ? `<div class="item"><span><b>${na.name}</b> <small>· ${na.desc} · ${na.coins} coins</small></span><small>${Math.min(na.have, na.n)}/${na.n}</small><div class="bar"><i style="width:${Math.min(100, na.have / na.n * 100)}%"></i></div></div>` : '<p>Every achievement unlocked. Legendary.</p>';
  }
  if (t === 'tMis') $('tMis').innerHTML = CHAPTERS.map((ch, ci) => `<div class="chap"><h3>${ci + 1}. ${ch.name} <small>${ch.missions.reduce((s, m) => s + (prof.stars[m.id] || 0), 0)}/${ch.missions.length * 3} ★</small></h3><p style="margin:0 0 8px;font-size:13px;opacity:.75">${ch.blurb}</p><div class="mgrid">${ch.missions.map(m0 => { const m = byId(m0.id), st = prof.stars[m.id] || 0, ok = unlocked(m);
    return `<button class="mc ${nextMission() === m ? 'next' : ''}" data-m="${m.id}" ${ok ? '' : 'disabled'}><b>${m.index + 1}. ${m.title}</b><span class="st">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</span><br><small>${ok ? m.goals[0].label : 'Locked: finish the previous mission'}</small></button>`; }).join('')}</div></div>`).join('');
  if (t === 'tUp') $('tUp').innerHTML = `<p style="font-size:13px;opacity:.8;margin:0 0 6px">Spend coins from missions, challenges and achievements. You have <b>${prof.coins}</b> coins.</p>` + UPGRADES.map(u => { const lv = prof.up[u.id], cost = upCost(lv);
    return `<div class="item"><span><b>${u.name}</b><br><small>${u.desc}</small></span>${lv >= MAXUP ? '<small>Maxed</small>' : `<button class="sm" data-up="${u.id}" ${prof.coins < cost ? 'disabled' : ''}>${cost} coins</button>`}<div class="pips">${[...Array(MAXUP)].map((_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('')}</div></div>`; }).join('');
  if (t === 'tSkin') {
    const lv0 = levelOf(prof.xp), sel = speciesById(prof.species).id, bar = (l, v) => `<div class="sb"><span>${l}</span><div class="bar"><i style="width:${Math.min(100, v * 100)}%"></i></div></div>`;
    $('tSkin').innerHTML = '<div class="sps">' + SPECIES.map(sp => { const ok = lv0 >= sp.lvl;
      return `<button class="spc ${sel === sp.id ? 'on' : ''}" data-sp="${sp.id}" ${ok ? '' : 'disabled'}><i style="background:${swatch(sp.pal)}"></i><b>${sp.name}</b> <small><em>${sp.sci}</em></small><p>${sp.fact}</p>
        ${bar('Speed', sp.spd / 1.3)}${bar('Swimming', sp.swim / 1.8)}${bar('Toughness', sp.hp / 1.6)}${bar('Venom', sp.ven / 3)}
        <small><b>Skill: ${sp.ability.name}.</b> ${sp.ability.desc}</small><br><small>Native to: ${BIOMES[sp.home].name}</small>
        <span class="tag">${!ok ? 'Unlocks at level ' + sp.lvl : sel === sp.id ? 'Selected' : 'Tap to play as'}</span></button>`; }).join('') + '</div>'
      + '<h3>Colour morph <small>applies to any species</small></h3><div class="skins">' + [{ id: 'python', name: 'Natural', how: '' }, ...SKINS.slice(1)].map(k => { const ok = k.id === 'python' || k.need(); return `<button class="sk ${(prof.skin || 'python') === k.id ? 'on' : ''}" data-skin="${k.id}" ${ok ? '' : 'disabled'}><i style="background:${swatch(k.id === 'python' ? speciesById(prof.species).pal : k.id)}"></i>${k.name}<br><small>${(prof.skin || 'python') === k.id ? 'On' : ok ? 'Tap to use' : k.how}</small></button>`; }).join('') + '</div>';
  }
  if (t === 'tAch') $('tAch').innerHTML = `<p style="font-size:13px;opacity:.8;margin:0 0 6px">${Object.keys(prof.ach).length} of ${ACH.length} unlocked</p>` + ACH.map(a => { const h = Math.min(a.n, Math.floor(stat(a.stat))), done = !!prof.ach[a.id];
    return `<div class="item ${done ? 'done' : ''}"><span><b>${a.name}</b> <small>· ${a.desc}</small></span><small>${done ? 'Unlocked' : h + '/' + a.n}</small><div class="bar"><i style="width:${h / a.n * 100}%"></i></div></div>`; }).join('');
}
function brief(m) {
  $('bCh').textContent = 'Chapter ' + (m.chapter + 1) + ' · ' + CHAPTERS[m.chapter].name + ' · mission ' + (m.index + 1);
  $('bT').textContent = m.title; $('bB').textContent = m.brief;
  $('bG').innerHTML = m.goals.map(g => `<div>◆ ${g.label}${g.n && g.type !== 'grow' ? ' (' + g.n + ')' : ''}${g.type === 'reach' ? ': ' + g.places.map(k => LMN[k]).join(', ') : ''}${m.limit ? ' within ' + (m.limit / 60 | 0) + ':' + String(m.limit % 60).padStart(2, '0') : ''}</div>`).join('');
  const def = m.goals[0].type === 'defend';
  $('bS2').textContent = '★ ' + (def ? 'Save at least half the eggs' : m.par ? 'Finish in under ' + (m.par / 60 | 0) + ':' + String(m.par % 60).padStart(2, '0') : 'Finish the mission');
  $('bS3').textContent = '★ ' + (def ? 'Save every egg' : 'Take no damage');
  const st = prof.stars[m.id] || 0; $('bR').textContent = (st ? 'Best: ' + '★'.repeat(st) + ' · replay reward ' : 'Reward ') + 'up to ' + Math.round(m.xp * (st ? .35 : 1) * 1.5) + ' XP and ' + Math.round(m.coins * (st ? .35 : 1) * 1.5) + ' coins';
  $('bGo').onclick = () => startMission(m); showOv('brief');
}
document.querySelector('.tabs').addEventListener('click', e => { const b = e.target.closest('button[data-t]'); if (b) hub(b.dataset.t); });
$('start').addEventListener('click', e => {
  const m = e.target.closest('[data-m]'); if (m) return brief(byId(m.dataset.m));
  const u = e.target.closest('[data-up]'); if (u) { if (buyUp(u.dataset.up)) { tone(520, 880, .25, 'sine', .14); } return hub('tUp'); }
  const k = e.target.closest('[data-skin]'); if (k) { prof.skin = k.dataset.skin; save(); return hub('tSkin'); }
  const sp = e.target.closest('[data-sp]'); if (sp) { prof.species = sp.dataset.sp; save(); return hub('tSkin'); }
  const c = e.target.closest('[data-claim]'); if (c) { const n = claimDaily(c.dataset.claim); if (n) { ensureAudio(); tone(660, 1320, .4, 'sine', .14); } return hub('tPlay'); }
});
$('skipTutA').onclick = e => { e.preventDefault(); prof.tut = 1; save(); hub('tPlay'); };
$('tutGo').onclick = () => { $('tut').hidden = true; TUT = null; state = 'start'; lock(false); showOv('start'); hub('tMis'); };
$('saveB').onclick = () => openSaves('save', 'paused'); $('loadB').onclick = () => openSaves('load', 'paused'); $('loadHub').onclick = () => openSaves('load', 'start');
$('loadLast').onclick = () => loadSave(latestSave());
$('svBack').onclick = () => { showOv(svFrom); if (svFrom === 'start') hub(); };
$('svList').addEventListener('click', e => {
  const b = e.target.closest('button[data-sv]'); if (!b) return; const id = b.dataset.id;
  if (b.dataset.sv === 'save') { requestSave(id, 'manual'); }
  if (b.dataset.sv === 'load') loadSave(SV.get(id));
  if (b.dataset.sv === 'del') { if (b.dataset.armed) { SV.remove(id); renderSaves(); } else { b.dataset.armed = 1; b.textContent = 'Tap again to delete'; } }
});
$('svExport').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([SV.exportAll()], { type: 'application/json' })); a.download = 'snake-life-saves-' + new Date().toISOString().slice(0, 10) + '.json'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); savingFlash('Saves exported'); };
$('svImport').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const n = SV.importAll(await f.text()); savingFlash(n + ' saves imported, reloading…'); setTimeout(() => location.reload(), 900); } catch (err) { savingFlash(err.message || 'That file could not be imported'); } e.target.value = ''; };
$('bBack').onclick = () => { showOv('start'); hub('tMis'); };
$('rNext').onclick = () => { const nx = ALL[curDef.index + 1]; nx ? brief(nx) : (showOv('start'), hub('tMis')); };
$('rRetry').onclick = () => startMission(curDef);
$('rBoard').onclick = () => { clearMission(); state = 'start'; showOv('start'); hub('tMis'); };
hub('tPlay');
$('again').onclick = () => start(mode); $('restart').onclick = () => mode === 'mission' ? startMission(curDef) : start(mode); $('resume').onclick = togglePause; $('pauseB').onclick = togglePause;
$('menuB').onclick = $('menuB2').onclick = () => { requestSave('auto', 'leave'); clearMission(); state = 'start'; lock(false); showOv('start'); hub(); };
const best = +store.get('best', '0'); if (best) $('bestT').textContent = 'Your record: ' + best + ' m (' + RANKS[rankOf(best)][1] + ')';
{ // full screen
  const fb = $('fsB'), d = document, el = d.documentElement, ic = $('fsI');
  const isFs = () => !!(d.fullscreenElement || d.webkitFullscreenElement);
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) fb.hidden = true;
  const upd = () => ic.setAttribute('d', isFs() ? 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5' : 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5');
  d.addEventListener('fullscreenchange', upd); d.addEventListener('webkitfullscreenchange', upd);
  const note = () => say('Full screen not supported here', 'On iPhone: tap Share, then Add to Home Screen');
  fb.onclick = () => { try { if (isFs()) return (d.exitFullscreen || d.webkitExitFullscreen).call(d); const rq = el.requestFullscreen || el.webkitRequestFullscreen; if (!rq) return note(); const p = rq.call(el, { navigationUI: 'hide' }); if (p && p.catch) p.catch(note); } catch (e) { note(); } };
}
mode = 'survival'; reset(); requestAnimationFrame(frame);
{ // load the Quaternius CC0 models; the game is playable with code-built stand-ins meanwhile
  const files = { nature: 'assets/nature.glb', deer: 'assets/Deer.glb', stag: 'assets/Stag.glb', fox: 'assets/Fox.glb', wolf: 'assets/Wolf.glb' };
  const sizes = { nature: 2516284, deer: 181416, stag: 192332, fox: 200684, wolf: 203112 }, tot = Object.values(sizes).reduce((a, b) => a + b), got = {}, G = {};
  const lt = $('loadT'), prog = () => { const n = Object.values(got).reduce((a, b) => a + b, 0); lt.textContent = 'Loading 3D models… ' + Math.min(100, Math.round(n / tot * 100)) + '%'; };
  const ld = new GLTFLoader(); ld.setMeshoptDecoder(MeshoptDecoder); ld.setKTX2Loader(new KTX2Loader().setTranscoderPath('lib/basis/').detectSupport(R)); prog(); // GPU-compressed textures
  Promise.all(Object.entries(files).map(([k, u]) => ld.loadAsync(u, e => { got[k] = e.loaded; prog(); }).then(g => { G[k] = g; got[k] = sizes[k]; prog(); }).catch(e => { console.warn('model failed', k, e); G[k] = null; })))
    .then(() => { try { if (G.nature) W.loadNature(G.nature); fauna.useModels(G); lt.textContent = 'Animals and nature models by Quaternius (CC0)'; } catch (e) { console.error(e); lt.textContent = 'Using built-in models'; } window.__models = G; });
}
window.__sim = { ratSnakes, startTutorial, get TUT() { return TUT; }, missionIds: ALL.map(m => m.id), R, scene, SV, saveTo: id => requestSave(id, 'manual'), loadSlot: id => loadSave(SV.get(id)), setTod: v => { tod = v; }, get state() { return state; }, startMission: id => startMission(byId(id)), start: m => start(m), get M() { return M; }, get P() { return P; }, get L() { return L; }, get player() { return player; }, fauna, W };
