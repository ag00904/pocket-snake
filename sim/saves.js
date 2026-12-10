// Save slots kept in this browser (localStorage): one autosave slot plus manual slots. Every write also goes to a
// backup key, saves carry a small screenshot, and everything can be exported to a file and imported elsewhere.
const KEY = 'sim_saves_v1', BAK = 'sim_saves_bak_v1';
export const SLOTS = ['auto', 's1', 's2', 's3', 's4', 's5', 's6'];

function read(k) { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v && typeof v === 'object' ? v : null; } catch (e) { return null; } }
export function all() { return read(KEY) || read(BAK) || {}; }
export const get = slot => all()[slot] || null;
export const count = () => Object.keys(all()).length;
function write(a) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try { const j = JSON.stringify(a); localStorage.setItem(KEY, j); localStorage.setItem(BAK, j); return true; }
    catch (e) { // storage full: drop thumbnails, oldest first, and try again
      const withThumb = Object.entries(a).filter(([, s]) => s && s.thumb).sort((x, y) => x[1].at - y[1].at);
      if (!withThumb.length) return false; withThumb.slice(0, Math.max(1, withThumb.length >> 1)).forEach(([, s]) => delete s.thumb);
    }
  }
  return false;
}
export function put(slot, save) { const a = all(); a[slot] = save; return write(a); }
export function remove(slot) { const a = all(); delete a[slot]; write(a); }

// a 192x108 JPEG of the frame that was just drawn (call right after rendering)
export function thumb(canvas) {
  try {
    const c = document.createElement('canvas'); c.width = 192; c.height = 108; const g = c.getContext('2d');
    const w = canvas.width, h = canvas.height; let sw = w, sh = w * 108 / 192; if (sh > h) { sh = h; sw = h * 192 / 108; }
    g.drawImage(canvas, (w - sw) / 2, (h - sh) / 2, sw, sh, 0, 0, 192, 108); return c.toDataURL('image/jpeg', .7);
  } catch (e) { return ''; }
}
// ask the browser not to clear our data (Safari may otherwise clear site storage after 7 days without a visit)
export async function persist() { try { if (navigator.storage && navigator.storage.persist && !(await navigator.storage.persisted())) return await navigator.storage.persist(); } catch (e) { } return false; }

// everything (saves, profile, settings) as one portable file
export function exportAll() {
  const settings = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('sim_') && k !== KEY && k !== BAK) settings[k] = localStorage.getItem(k); }
  return JSON.stringify({ app: 'snake-life', v: 1, at: Date.now(), saves: all(), settings });
}
export function importAll(text) {
  const d = JSON.parse(text); if (!d || d.app !== 'snake-life') throw new Error('This is not a Snake Life save file');
  for (const [k, v] of Object.entries(d.settings || {})) if (k.startsWith('sim_')) localStorage.setItem(k, v);
  write(d.saves || {}); return Object.keys(d.saves || {}).length;
}
