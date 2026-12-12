// Saved player profile: XP/levels, coins, stars, upgrades, skins, stats, achievements and daily challenges.
const KEY = 'sim_profile_v1';
const fresh = () => ({ xp: 0, coins: 0, stars: {}, up: { spd: 0, ven: 0, sta: 0, met: 0 }, skin: 'python', stats: {}, ach: {}, daily: { date: '', list: [] } });
export const prof = (() => { try { return Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { return fresh(); } })();
export function save() { try { localStorage.setItem(KEY, JSON.stringify(prof)); } catch (e) { } }

/* ---------- levels ---------- */
export const levelOf = xp => Math.floor(Math.sqrt(xp / 60)) + 1;
export const xpAt = lv => 60 * (lv - 1) ** 2;
export function addXP(n) { const before = levelOf(prof.xp); prof.xp += n; save(); return levelOf(prof.xp) > before ? levelOf(prof.xp) : 0; }
export const totalStars = () => Object.values(prof.stars).reduce((a, b) => a + b, 0);

/* ---------- upgrades ---------- */
export const UPGRADES = [
  { id: 'spd', name: 'Swift scales', desc: '+6% speed per level' },
  { id: 'ven', name: 'Venom strike', desc: 'Longer strike reach, extra damage at level 3+' },
  { id: 'sta', name: 'Endurance', desc: '-12% stamina use per level' },
  { id: 'met', name: 'Slow metabolism', desc: '-10% hunger per level' },
];
export const MAXUP = 5;
export const upCost = lv => Math.round(80 * (lv + 1) ** 1.6);
export function buyUp(id) { const lv = prof.up[id]; if (lv >= MAXUP || prof.coins < upCost(lv)) return false; prof.coins -= upCost(lv); prof.up[id]++; save(); return true; }

/* ---------- skins ---------- */
export const SKINS = [
  { id: 'python', name: 'Ball python', need: () => true, how: 'Starter skin' },
  { id: 'emerald', name: 'Emerald boa', need: () => levelOf(prof.xp) >= 3, how: 'Reach level 3' },
  { id: 'coral', name: 'Coral snake', need: () => totalStars() >= 12, how: 'Earn 12 mission stars' },
  { id: 'albino', name: 'Albino', need: () => Object.keys(prof.ach).length >= 5, how: 'Unlock 5 achievements' },
  { id: 'mamba', name: 'Black mamba', need: () => levelOf(prof.xp) >= 8, how: 'Reach level 8' },
  { id: 'golden', name: 'Golden serpent', need: () => totalStars() >= 40, how: 'Earn 40 mission stars' },
];

/* ---------- stats, achievements, daily challenges ---------- */
export const ACH = [
  { id: 'explore5', name: 'Explorer', desc: 'Discover 6 places on the island', stat: 'discover', n: 6, coins: 60 },
  { id: 'exploreall', name: 'Cartographer', desc: 'Discover every place on the island', stat: 'discover', n: 17, coins: 200 },
  { id: 'bite', name: 'First bite', desc: 'Eat your first prey', stat: 'eat', n: 1, coins: 20 },
  { id: 'mice', name: 'Mouse hunter', desc: 'Catch 25 mice', stat: 'eat_mouse', n: 25, coins: 60 },
  { id: 'rabbit', name: 'Rabbit chaser', desc: 'Catch 15 rabbits', stat: 'eat_rabbit', n: 15, coins: 80 },
  { id: 'deer', name: 'Big game', desc: 'Swallow a deer', stat: 'eat_deer', n: 1, coins: 100 },
  { id: 'fox', name: 'Fox bane', desc: 'Defeat 5 foxes', stat: 'kill_fox', n: 5, coins: 100 },
  { id: 'snakeeater', name: 'Snake eater', desc: 'As a King Cobra, catch 3 rat snakes', stat: 'eat_ratsnake', n: 3, coins: 150 },
  { id: 'mongoose', name: 'Mongoose match', desc: 'Defeat a mongoose', stat: 'kill_mongoose', n: 1, coins: 120 },
  { id: 'wolf', name: 'Wolf slayer', desc: 'Defeat 3 wolves', stat: 'kill_wolf', n: 3, coins: 150 },
  { id: 'eagle', name: 'Sky guard', desc: 'Drive off 2 eagles for good', stat: 'kill_eagle', n: 2, coins: 150 },
  { id: 'parent', name: 'Proud parent', desc: 'Raise 5 young to adulthood', stat: 'young', n: 5, coins: 150 },
  { id: 'runner', name: 'Mission runner', desc: 'Complete 10 missions', stat: 'missions', n: 10, coins: 120 },
  { id: 'stars', name: 'Star collector', desc: 'Earn 30 stars', stat: 'stars', n: 30, coins: 200 },
  { id: 'glutton', name: 'Glutton', desc: 'Eat 250 prey', stat: 'eat', n: 250, coins: 250 },
  { id: 'titan', name: 'Titanoboa', desc: 'Grow to 40 m', stat: 'maxLen', n: 40, coins: 300 },
];
const DAILY = [
  { id: 'eat12', text: 'Eat 12 prey', stat: 'eat', n: 12, coins: 60 },
  { id: 'mice8', text: 'Catch 8 mice', stat: 'eat_mouse', n: 8, coins: 50 },
  { id: 'rab4', text: 'Catch 4 rabbits', stat: 'eat_rabbit', n: 4, coins: 60 },
  { id: 'quail3', text: 'Catch 3 quail', stat: 'eat_quail', n: 3, coins: 60 },
  { id: 'frog4', text: 'Catch 4 frogs', stat: 'eat_frog', n: 4, coins: 50 },
  { id: 'kill2', text: 'Defeat 2 predators', stat: 'kill', n: 2, coins: 90 },
  { id: 'deer1', text: 'Hunt a deer', stat: 'eat_deer', n: 1, coins: 90 },
  { id: 'mis2', text: 'Complete 2 missions', stat: 'missions', n: 2, coins: 80 },
  { id: 'star4', text: 'Earn 4 stars', stat: 'stars', n: 4, coins: 80 },
];
export const stat = k => prof.stats[k] || 0;
export function rollDaily() {
  const d = new Date().toDateString(); if (prof.daily.date === d) return;
  const pool = DAILY.slice(); const list = [];
  let seed = [...d].reduce((a, c) => a * 31 + c.charCodeAt(0) >>> 0, 7);
  while (list.length < 3) { seed = (seed * 1103515245 + 12345) >>> 0; const c = pool.splice(seed % pool.length, 1)[0]; list.push({ id: c.id, base: stat(c.stat), claimed: false }); }
  prof.daily = { date: d, list }; save();
}
export const dailyDefs = () => prof.daily.list.map(x => ({ ...DAILY.find(d => d.id === x.id), ...x, have: Math.min(DAILY.find(d => d.id === x.id).n, stat(DAILY.find(d => d.id === x.id).stat) - x.base) }));
export function claimDaily(id) { const x = dailyDefs().find(d => d.id === id); if (!x || x.claimed || x.have < x.n) return 0; prof.daily.list.find(d => d.id === id).claimed = true; prof.coins += x.coins; save(); return x.coins; }

// record a stat; returns newly unlocked achievements and newly finished dailies so the game can celebrate them
export function bump(k, n = 1, max = false) {
  const keys = Array.isArray(k) ? k : [k];
  const doneBefore = new Set(dailyDefs().filter(d => d.have >= d.n).map(d => d.id));
  for (const key of keys) prof.stats[key] = max ? Math.max(stat(key), n) : stat(key) + n;
  const ach = [];
  for (const a of ACH) if (!prof.ach[a.id] && stat(a.stat) >= a.n) { prof.ach[a.id] = Date.now(); prof.coins += a.coins; ach.push(a); }
  const daily = dailyDefs().filter(d => d.have >= d.n && !doneBefore.has(d.id));
  save(); return { ach, daily };
}
// the achievement closest to completion: shown on the hub as "next goal"
export function nextAch() {
  let best = null, bf = -1;
  for (const a of ACH) { if (prof.ach[a.id]) continue; const f = Math.min(.99, stat(a.stat) / a.n); if (f > bf) { bf = f; best = a; } }
  return best && { ...best, have: Math.floor(stat(best.stat)) };
}
