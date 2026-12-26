// Alat asas: nombor rawak berbenih. Benih yang sama menghasilkan soalan yang sama.
export let rnd = Math.random;
export function seed(s) {
  let a = s >>> 0;
  rnd = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
export const pick = a => a[ri(0, a.length - 1)];
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// n unsur berlainan daripada senarai. kunci: apa yang dikira sama.
export const ambil = (a, n, kunci = x => x) => { const L = [], ada = new Set(); for (const x of shuffle(a)) { const k = kunci(x); if (!ada.has(k)) { ada.add(k); L.push(x); } if (L.length === n) break; } return L; };
export const unik = a => [...new Set(a)];
