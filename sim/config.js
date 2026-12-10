// Settings and local storage shared by the game modules.
export const store = { get(k, d) { try { const v = localStorage.getItem('sim_' + k); return v === null ? d : v; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('sim_' + k, v); } catch (e) { } } };
export const lowEnd = (navigator.deviceMemory || 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4;
export const cfg = { fps: store.get('fps', '60'), perf: store.get('perf', /[?&]perf/.test(location.search) ? '1' : '0'), q: store.get('q', lowEnd ? 'l' : matchMedia('(pointer:coarse)').matches ? 'm' : 'h'), sound: store.get('sound', '1'), buzz: store.get('buzz', '1'), sens: store.get('sens', 'n'), ctrl: store.get('ctrl', 'joy'), diff: store.get('diff', 'n'), offdie: store.get('offdie', '1'), shake: store.get('shake', matchMedia('(prefers-reduced-motion: reduce)').matches ? '0' : '1') };
export const DIFF = () => ({ e: { drain: .6, dmg: .6 }, n: { drain: 1, dmg: 1 }, h: { drain: 1.35, dmg: 1.4 } })[cfg.diff];
