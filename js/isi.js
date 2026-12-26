// Semua kandungan digabungkan di sini: asas, topik, pelajaran, nota dan soalan.
import { shuffle, adaArab, A, petik, banding, barisSama, belah, kemas } from './bina.js';
import PRA from './bab/asas.js';
import fiil from './bab/fiil.js';
import nama from './bab/nama.js';
import jar from './bab/jar.js';
import kerja from './bab/kerja.js';
import kana from './bab/kana.js';
import adad from './bab/adad.js';
import wazan from './bab/wazan.js';
import ayat from './bab/ayat.js';
import baca from './bab/baca.js';
import karang from './bab/karang.js';

export { PRA };
export const TOPIK = [...fiil, ...nama, ...jar, ...kerja, ...kana, ...adad, ...baca, ...wazan, ...ayat, ...karang].sort((a, b) => a.aras - b.aras);
export const T = Object.fromEntries([...PRA, ...TOPIK].map(t => [t.id, t]));
export const SOALAN = [...PRA, ...TOPIK].flatMap(t => t.soalan.map(g => ({ ...g, t: t.id })));
// Soalan yang jawapannya ditulis sendiri. Ia ada langkahnya sendiri dalam setiap topik, dan tidak keluar dalam latihan biasa.
export const bertulis = g => g.id.endsWith('-tulis');
// Langkah selepas satu pelajaran Asas: pelajaran Asas yang berikutnya, atau topik pertama. Topik biasa tiada (null).
export const selepasAsas = id => { const i = PRA.findIndex(t => t.id === id), n = PRA[i + 1]; return i < 0 ? null : n ? { h: '#belajar-' + n.id, b: 'Pelajaran seterusnya', d: `Seterusnya: ${n.n}. ${n.apa}.` } : { h: '#topik-' + TOPIK[0].id, b: `Buka ${TOPIK[0].n}`, d: 'Semua asas sudah siap. Sekarang masuk topik pertama.' }; };
export const GEN = Object.fromEntries(SOALAN.map(g => [g.id, g]));

// Bina satu soalan daripada penjana. Jenis: pilih, susun, baris, taip, sendiri (pelajar menulis dan menanda sendiri).
const seragam = o => typeof o === 'string' ? kemas(o) : Array.isArray(o) ? o.map(seragam) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [kemas(k), seragam(v)])) : o;
const bungkus = x => adaArab(String(x)) && !String(x).includes('<') ? A(x) : String(x);
export function buat(g) {
  const z = seragam(g.f()), asas = { id: g.id, t: g.t, jenis: 'pilih', f: '', m: '', ...z, s: z.s || z.c.map(k => k[1]) };
  if (asas.jenis === 'pilih') { const o = shuffle([z.a, ...z.w]); return { ...asas, o: o.map(bungkus), a: o.indexOf(z.a), jwb: bungkus(z.a) }; }
  if (asas.jenis === 'susun') { let k = shuffle(z.kata); for (let i = 0; i < 9 && k.join(' ') === z.kata.join(' '); i++) k = shuffle(z.kata); return { ...asas, betul: z.kata, kata: k, jwb: A(z.kata.join(' ')) }; }
  if (asas.jenis === 'baris') return { ...asas, kata: kemas(z.kata), huruf: belah(kemas(z.kata)), jwb: A(z.kata) };
  if (asas.jenis === 'sendiri') return { ...asas, jwb: z.karang ? petik(z.karang) : A(z.contoh) };
  return { ...asas, terima: [z.terima].flat(), jwb: A([z.terima].flat()[0]) };
}
// Betul atau tidak. p: nombor pilihan, senarai perkataan, atau teks yang ditaip.
export function nilai(z, p) {
  if (p == null) return false;
  if (z.jenis === 'pilih') return p === z.a;
  if (z.jenis === 'sendiri') return !!p.teks?.trim() && p.tanda.length > 0 && p.tanda.every(Boolean);
  if (z.jenis === 'susun') return [z.betul, ...(z.terima || [])].some(L => L.join(' ') === p.join(' '));
  if (z.jenis === 'baris') return barisSama(p, z.kata) || z.huruf.every((h, i) => { const q = belah(kemas(p))[i]; return q && q.h === h.h && (h.b ? q.b === h.b : !q.b || q.b === '\u0652'); });
  return banding(p, z.terima) === 'betul';
}
