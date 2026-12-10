// Visual effects that react to the world each frame: "!" warning markers over alert prey and crouching predators,
// red rings where an eagle is diving, rain streaks around the camera and ripples behind a swimming snake.
import * as THREE from '../three.module.min.js';
import { height, WATER } from './world.js';

export function createEffects(scene) {
  const bangTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.font = 'bold 54px sans-serif'; g.textAlign = 'center'; g.fillText('!', 32, 52); return new THREE.CanvasTexture(c); })();
  const marks = [...Array(10)].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: bangTex, depthTest: false, transparent: true })); s.visible = false; s.renderOrder = 6; scene.add(s); return s; });
  const diveRings = [...Array(2)].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.9, 1.2, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff3b2f, transparent: true, opacity: .7, depthWrite: false })); m.visible = false; scene.add(m); return m; });
  const rainGeo = new THREE.BufferGeometry(), RN = 700, rainPos = new Float32Array(RN * 6); rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  for (let i = 0; i < RN; i++) { const x = (Math.random() - .5) * 60, y = Math.random() * 30, z = (Math.random() - .5) * 60; rainPos.set([x, y, z, x + .05, y - .7, z], i * 6); }
  const rainMesh = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: 0xbfd4e6, transparent: true, opacity: 0, depthWrite: false })); rainMesh.frustumCulled = false; scene.add(rainMesh);
  const ripples = [...Array(8)].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.3, .36, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); m.visible = false; scene.add(m); return { m, l: 0 }; });
  let ripT = 0;
  return {
    update(dt, { fauna, player, P, cam, rain }) {
      { let k = 0, e = 0; for (const a of fauna.list) { if (a.dead || !a.g.visible) continue;
          if ((a.alert || a.wind > 0) && k < marks.length && Math.hypot(a.x - player.x, a.z - player.z) < 40) { const m = marks[k++]; m.visible = true; m.material.color.setHex(a.wind > 0 ? 0xff4030 : 0xffd27a); const sz = a.S.size * 1.2 + .5; m.scale.set(sz * .6, sz * .6, 1); m.position.set(a.x, a.g.position.y + a.S.size * 2.2 + .6, a.z); }
          if (a.st === 'dive' && a.tg && e < diveRings.length) { const m = diveRings[e++]; m.visible = true; m.position.set(a.tg.x, Math.max(height(a.tg.x, a.tg.z), WATER) + .05, a.tg.z); m.scale.setScalar(1 + Math.sin(P ? P.t * 8 : 0) * .15); } }
        for (; k < marks.length; k++) marks[k].visible = false; for (; e < diveRings.length; e++) diveRings[e].visible = false; }
      rainMesh.visible = rain > .03; if (rainMesh.visible) { rainMesh.material.opacity = rain * .45; rainMesh.position.set(cam.position.x, cam.position.y - 12, cam.position.z);
        for (let i = 0; i < RN; i++) { const o = i * 6; let y = rainPos[o + 1] - dt * 26; if (y < 0) y += 30; rainPos[o + 1] = y; rainPos[o + 4] = y - .7; } rainGeo.attributes.position.needsUpdate = true; }
      ripT -= dt; if (P && P.swim && player.spd > .4 && ripT < 0) { ripT = .28; const m = ripples.find(q => q.l <= 0); if (m) { m.l = 1; m.m.position.set(player.x, WATER + .03, player.z); m.m.visible = true; } }
      for (const q of ripples) if (q.l > 0) { q.l -= dt * .9; q.m.scale.setScalar(1 + (1 - q.l) * 4 * player.radius() * 3); q.m.material.opacity = q.l * .5; if (q.l <= 0) q.m.visible = false; }
    },
  };
}
