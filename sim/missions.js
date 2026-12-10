// Mission campaign: 4 chapters × 4 missions. Each goal is something a snake can do in the world.
// Stars: 1 for finishing, 1 for beating the par time (or saving most eggs), 1 for taking no damage (or saving every egg).
export const CHAPTERS = [
  { name: 'King of the Ghats', blurb: 'A season in the life of a King Cobra in the monsoon forests of India.', species: 'cobra', missions: [
    { id: 'k1', title: 'Morning Sun', brief: 'Dawn in the Western Ghats. You are cold and sluggish. Bask in a sunny clearing until you warm up, then catch your first meal.', species: 'cobra', len: 5, tod: .23, heat: 22, goals: [{ type: 'heat', n: 45, label: 'Warm up in the sun' }, { type: 'eat', k: 'any', n: 1, label: 'Catch a meal' }], par: 150, xp: 60, coins: 60 },
    { id: 'k2', title: 'Waterhole Ambush', brief: 'Frogs gather at the water. Lie still until you coil, let them come close, then strike from the coil.', species: 'cobra', len: 6, startAt: 'lake', spawnPrey: [['frog', 4]], goals: [{ type: 'ambush', n: 2, label: 'Catch prey from a coiled ambush' }], par: 180, xp: 90, coins: 80 },
    { id: 'k7', title: 'Snake Eater', brief: 'Your scientific name, Ophiophagus, means snake-eater. Rat snakes hunt rodents near the water and fields. Strike, hold on through the struggle, and swallow two.', species: 'cobra', len: 7, goals: [{ type: 'eat', k: 'ratsnake', n: 2, label: 'Catch rat snakes' }], par: 240, xp: 110, coins: 100 },
    { id: 'k3', title: 'Hood Up', brief: 'A grey mongoose, the one animal that hunts king cobras, is coming for you. Rear up, spread your hood, and strike when it lunges.', species: 'cobra', len: 8, spawn: [['mongoose', 2]], goals: [{ type: 'ability', n: 2, label: 'Spread your hood at the mongoose' }, { type: 'kill', k: 'mongoose', n: 1, label: 'Defeat a mongoose' }], par: 180, xp: 110, coins: 100 },
    { id: 'k4', title: 'Shed in Safety', brief: 'Your eyes are clouding over: time to shed. Find a rock and rub against it, while an eagle circles above.', species: 'cobra', len: 9, shed: true, eagles: true, goals: [{ type: 'shed', n: 1, label: 'Rub against a rock to shed' }], par: 120, xp: 120, coins: 110 },
    { id: 'k5', title: 'Monsoon Night', brief: 'The monsoon breaks after dark. Keep warm, keep fed, and survive until dawn.', species: 'cobra', len: 9, tod: .76, rain: true, goals: [{ type: 'survive', label: 'Survive the night' }, { type: 'eat', k: 'frog', n: 2, label: 'Catch frogs in the rain' }], xp: 150, coins: 140 },
    { id: 'k6', title: 'Guardian', brief: 'King cobras are the only snakes that build nests. Guard yours from mongooses and an eagle until the eggs are safe.', species: 'cobra', len: 11, goals: [{ type: 'defend', sec: 75, eggs: 5, threats: ['mongoose', 'eagle'], label: 'Hold out' }], xp: 200, coins: 200 },
  ] },
  { name: 'Hatchling Days', blurb: 'Learn to hunt and find your way around the valley.', missions: [
    { id: 'm1', title: 'First Hunt', brief: 'You are small and hungry. Mice scurry in the meadow grass. Catch three.', len: 2.5, goals: [{ type: 'eat', k: 'mouse', n: 3, label: 'Catch mice' }], par: 70, xp: 40, coins: 40 },
    { id: 'm2', title: 'Pond Life', brief: 'Frogs gather by the water. Slither to the shore and catch them.', len: 3, goals: [{ type: 'eat', k: 'frog', n: 3, label: 'Catch frogs' }], par: 100, xp: 50, coins: 50 },
    { id: 'm3', title: 'Quick Tongue', brief: 'Quail burst into the air when startled. Get close, then strike before they fly.', len: 3.5, goals: [{ type: 'eat', k: 'quail', n: 2, label: 'Catch quail' }], par: 100, xp: 60, coins: 60 },
    { id: 'm4', title: 'Know the Valley', brief: 'Every hunter needs to know their land. Visit three landmarks: follow the beam.', len: 4, goals: [{ type: 'reach', places: ['lake', 'meadow', 'pines'], label: 'Landmarks visited' }], par: 160, xp: 80, coins: 70 },
  ] },
  { name: 'Rule the Meadow', blurb: 'Grow stronger and stand up to the fox.', missions: [
    { id: 'm5', title: 'Rabbit Run', brief: 'Rabbits are fast and twitchy. Use Boost to close the gap.', len: 5, goals: [{ type: 'eat', k: 'rabbit', n: 4, label: 'Catch rabbits' }], par: 120, xp: 90, coins: 80 },
    { id: 'm6', title: 'Ring Race', brief: 'Slither through every golden ring before time runs out.', len: 5, goals: [{ type: 'rings', n: 8, label: 'Rings passed' }], limit: 100, par: 65, xp: 100, coins: 90 },
    { id: 'm7', title: 'Fox Trouble', brief: 'A fox has been raiding the meadow. Strike it until it gives up for good.', len: 6, goals: [{ type: 'kill', k: 'fox', n: 1, label: 'Defeat the fox' }], spawn: [['fox', 1]], par: 80, xp: 110, coins: 100 },
    { id: 'm8', title: 'Growth Spurt', brief: 'Eat whatever you can catch and grow to adult size.', len: 5, goals: [{ type: 'grow', n: 8, label: 'Grow to 8 m' }], par: 200, xp: 120, coins: 110 },
  ] },
  { name: 'Predator Season', blurb: 'Protect what is yours from foxes and wolves.', missions: [
    { id: 'm9', title: 'Nest Guard', brief: 'Your eggs lie in the den. Foxes are coming. Keep them safe for 60 seconds.', len: 9, goals: [{ type: 'defend', sec: 60, eggs: 4, threats: ['fox'], label: 'Hold out' }], xp: 140, coins: 130 },
    { id: 'm10', title: 'Night Watch', brief: 'Wolves hunt in the dark. Survive until dawn.', len: 8, goals: [{ type: 'survive', label: 'Survive the night' }], par: 0, xp: 150, coins: 140 },
    { id: 'm11', title: 'Big Game', brief: 'You are big enough now. Bring down a deer.', len: 10, goals: [{ type: 'eat', k: 'deer', n: 1, label: 'Hunt a deer' }], par: 150, xp: 160, coins: 150 },
    { id: 'm12', title: 'Wolf Pack', brief: 'Two wolves claim your valley. Drive them out.', len: 11, goals: [{ type: 'kill', k: 'wolf', n: 2, label: 'Defeat wolves' }], spawn: [['wolf', 2]], par: 150, xp: 180, coins: 170 },
  ] },
  { name: 'Apex', blurb: 'Become the legend of the valley.', missions: [
    { id: 'm13', title: 'Eyrie Raid', brief: 'Eagles circle above the den, eyeing your eggs. Strike them when they swoop low.', len: 14, goals: [{ type: 'defend', sec: 75, eggs: 5, threats: ['eagle', 'fox'], label: 'Hold out' }], xp: 200, coins: 190 },
    { id: 'm14', title: 'The Feast', brief: 'Eat fifteen prey before time runs out. Chain catches for combos.', len: 12, goals: [{ type: 'eat', k: 'any', n: 15, label: 'Prey eaten' }], limit: 210, par: 140, xp: 210, coins: 200 },
    { id: 'm15', title: 'Grand Tour', brief: 'Claim the whole valley: visit every landmark, including Eagle Peak.', len: 14, goals: [{ type: 'reach', places: ['peak', 'lake', 'boulder', 'pines'], label: 'Landmarks visited' }], limit: 360, par: 240, xp: 220, coins: 220 },
    { id: 'm16', title: 'Titan Rising', brief: 'Feed, fight and grow until you are an Anaconda, the queen of the valley.', len: 14, goals: [{ type: 'grow', n: 24, label: 'Grow to 24 m' }], par: 420, xp: 300, coins: 300 },
  ] },
];
let gi = 0;
export const ALL = CHAPTERS.flatMap((c, ci) => c.missions.map((m, i) => ({ ...m, chapter: ci, first: i === 0, index: gi++ })));
export const byId = id => ALL.find(m => m.id === id);

export class MissionRun {
  constructor(def) {
    this.def = def; this.t = 0; this.hurt = false; this.over = false; this.result = null;
    this.goals = def.goals.map(g => ({ ...g, have: 0, need: g.n || g.sec || (g.places ? g.places.length : 1) }));
  }
  on(ev, k) {
    if (this.over) return;
    for (const g of this.goals) {
      if (g.type === 'eat' && ev === 'eat' && (g.k === 'any' || g.k === k)) g.have++;
      if (g.type === 'kill' && ev === 'kill' && g.k === k) g.have++;
      if (['reach', 'rings', 'ambush', 'shed', 'ability'].includes(g.type) && ev === g.type) g.have++;
    }
    if (ev === 'hurt') this.hurt = true;
  }
  set(type, v) { for (const g of this.goals) if (g.type === type) g.have = v; }
  get done() { return this.goals.every(g => g.have >= g.need); }
  // returns 'win', a fail reason string, or null
  step(dt) {
    if (this.over) return null; this.t += dt;
    if (this.done) { this.over = true; return 'win'; }
    if (this.def.limit && this.t > this.def.limit) { this.over = true; return 'Out of time'; }
    return null;
  }
  stars(extra = {}) {
    const d = this.def; let s = 1;
    if (extra.eggs !== undefined) { if (extra.eggs >= extra.eggTotal / 2) s++; if (extra.eggs === extra.eggTotal) s++; return s; }
    if (!d.par || this.t <= d.par) s++;
    if (!this.hurt) s++;
    return s;
  }
}
