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
    await page.goto(`http://localhost:${PORT}/`); await page.waitForTimeout(1500);
    log(`classic page: ${errors.length ? 'ERRORS' : 'ok'}`);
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
    // autosave and resume
    {
      await page.evaluate(() => { const s = window.__sim; s.start('survival'); s.player.len = 7.3; s.saveRun(); s.start('life'); });
      await page.waitForTimeout(800);
      await page.evaluate(() => window.__sim.resumeRun()); await page.waitForTimeout(1200);
      const r = await page.evaluate(() => ({ st: window.__sim.state, len: +window.__sim.player.len.toFixed(1) }));
      const ok = r.st === 'play' && r.len === 7.3; log(`autosave/resume: ${ok ? 'ok' : 'FAIL ' + JSON.stringify(r)}`); if (!ok) failed = true;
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
