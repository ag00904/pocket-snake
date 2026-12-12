// Smoke test: run before every push.  node tests/smoke.cjs
// Loads both games in headless Chromium, starts every mode and mission, forces each mission to complete,
// fails on any page error, and reports draw calls / triangles against the phone budget.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const PORT = 8800 + Math.floor(Math.random() * 100), BUDGET = { calls: 150, tris: 500000 };
(async () => {
  const srv = spawn('python3', ['-m', 'http.server', String(PORT)], { cwd: path.join(__dirname, '..'), stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const errors = [], log = m => console.log(m);
  let failed = false;
  try {
    const page = await browser.newPage({ viewport: { width: 900, height: 560 } });
    page.setDefaultTimeout(300000);
    page.on('pageerror', e => errors.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error' && !/GL Driver|GPU stall/.test(m.text())) errors.push('console: ' + m.text().slice(0, 200)); });
    // classic game
    await page.goto(`http://localhost:${PORT}/`); await page.waitForTimeout(1200);
    const hasPlay = await page.evaluate(() => !!document.querySelector('a.play[href="sim/"]'));
    log(`landing page: ${errors.length || !hasPlay ? 'ERRORS' : 'ok'}`); if (!hasPlay) failed = true;
    await page.goto(`http://localhost:${PORT}/classic/`); await page.waitForTimeout(1500);
    const classicOk = await page.evaluate(() => !!document.getElementById('play'));
    log(`classic page: ${errors.length || !classicOk ? 'ERRORS' : 'ok'}`); if (!classicOk) failed = true;
    // simulator
    await page.addInitScript(() => { localStorage.setItem('sim_q', 'l'); });
    await page.goto(`http://localhost:${PORT}/sim/`);
    await page.waitForFunction(() => window.__sim && window.__models, null, { timeout: 300000 });
    log('simulator loaded with models');
    for (const m of ['life', 'survival']) {
      await page.evaluate(m => window.__sim.start(m), m); await page.waitForTimeout(2500);
      const st = await page.evaluate(() => window.__sim.state);
      const info = await page.evaluate(() => ({ calls: window.__sim.R.info.render.calls, tris: window.__sim.R.info.render.triangles }));
      log(`mode ${m}: state=${st} draws=${info.calls} tris=${info.tris}${info.calls > BUDGET.calls || info.tris > BUDGET.tris ? '  (OVER PHONE BUDGET)' : ''}`);
      if (st !== 'play') failed = true;
    }
    // guided first hunt
    {
      await page.evaluate(() => window.__sim.startTutorial()); await page.waitForTimeout(800);
      const steps = ["s.player.place(s.player.x + 9, s.player.z, s.player.yaw)", "s.P.sense = 5", "s.P.eaten = 1", "s.player.coil = 1"];
      for (const st of steps) { await page.evaluate(st => { const s = window.__sim; new Function('s', st)(s); }, st); await page.waitForTimeout(700); }
      const done = await page.evaluate(() => !!(window.__sim.TUT && window.__sim.TUT.done));
      log(`tutorial: ${done ? 'ok' : 'FAIL'}`); if (!done) failed = true;
    }
    // save slots: save, load, export and import
    {
      await page.evaluate(() => { const s = window.__sim; s.start('survival'); s.player.len = 7.3; s.saveTo('s1'); });
      await page.waitForTimeout(2500); // saves are written right after the next drawn frame
      await page.evaluate(() => window.__sim.start('life'));
      await page.waitForTimeout(800);
      await page.evaluate(() => window.__sim.loadSlot('s1')); await page.waitForTimeout(1200);
      const r = await page.evaluate(() => { const s = window.__sim, sv = s.SV.get('s1'), txt = s.SV.exportAll(); s.SV.remove('s1'); const gone = !s.SV.get('s1'); s.SV.importAll(txt);
        return { st: s.state, len: +s.player.len.toFixed(1), thumb: !!(sv && sv.thumb), roundTrip: gone && !!s.SV.get('s1') }; });
      const ok = r.st === 'play' && r.len === 7.3 && r.roundTrip; log(`save slots: ${ok ? 'ok' : 'FAIL ' + JSON.stringify(r)}${r.thumb ? '' : ' (no thumbnail)'}`); if (!ok) failed = true;
    }
    { // the island: walking into a named place discovers it, the sea pushes you back, and the full map opens with M
      await page.evaluate(() => { const s = window.__sim; s.start('survival'); s.player.place(10, -86, 0); }); await page.waitForTimeout(2200);
      const disc = await page.evaluate(() => !!(JSON.parse(localStorage.getItem('sim_profile_v1') || '{}').found || {}).falls);
      await page.evaluate(() => window.__sim.player.place(0, 192, 0)); await page.waitForTimeout(1500);
      const pushed = await page.evaluate(() => Math.hypot(window.__sim.player.x, window.__sim.player.z) < 191.5);
      await page.keyboard.press('KeyM'); await page.waitForTimeout(500);
      const open = await page.evaluate(() => !document.getElementById('mapOv').hidden && window.__sim.state === 'pause');
      await page.keyboard.press('KeyM'); await page.waitForTimeout(300);
      const closed = await page.evaluate(() => document.getElementById('mapOv').hidden && window.__sim.state === 'play');
      const ok = disc && pushed && open && closed; log(`island: ${ok ? 'ok' : 'FAIL ' + JSON.stringify({ disc, pushed, open, closed })}`); if (!ok) failed = true;
    }
    const ids = await page.evaluate(() => window.__sim.missionIds);
    for (const id of ids) {
      await page.evaluate(id => window.__sim.startMission(id), id); await page.waitForTimeout(1500);
      const ok1 = await page.evaluate(() => window.__sim.state === 'play' && !!window.__sim.M);
      // complete the goal the way the game measures it: grow -> length, defend -> elapsed time, survive -> dawn, others -> counters
      await page.evaluate(() => { const s = window.__sim, M = s.M; for (const g of M.goals) { if (g.type === 'grow') s.player.len = g.need + .5; else if (g.type === 'defend') M.t = g.sec + 1; else if (g.type === 'survive') s.setTod(.23); else if (g.type === 'heat') s.P.heat = g.need + 2; else g.have = g.need; } });
      await page.waitForTimeout(2500);
      const res = await page.evaluate(() => ({ st: window.__sim.state, title: document.getElementById('rT').textContent, shown: !document.getElementById('mres').hidden }));
      const ok = ok1 && res.st === 'over' && res.shown && res.title === 'Mission complete';
      log(`mission ${id}: ${ok ? 'ok' : 'FAIL ' + JSON.stringify(res)}`); if (!ok) failed = true;
    }
  } catch (e) { errors.push('test crashed: ' + e.message); }
  await browser.close(); srv.kill();
  if (errors.length) { console.log('\nERRORS:\n' + errors.join('\n')); failed = true; }
  console.log(failed ? '\nSMOKE TEST FAILED' : '\nSMOKE TEST PASSED'); process.exit(failed ? 1 : 0);
})();
