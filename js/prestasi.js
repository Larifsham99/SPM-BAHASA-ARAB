// Data prestasi: apa yang dijawab sendiri (tanpa bantuan), topik mana kena banyak dilatih, dan pilihan soalan latihan campuran.
// D.data = { t: { topik: [1, 0, …] }, s: { jenis soalan: [1, 0, …] }, b: jumlah betul, j: jumlah jawapan }. Jawapan terbaharu di hujung.
import { SOALAN, TOPIK, bertulis } from './isi.js';

const HAD_T = 20, HAD_S = 10, CUKUP = 4;
const betul = r => r.filter(Boolean).length, silap = r => (r.length - betul(r) + 1) / (r.length + 2); // dilicinkan: satu jawapan belum cukup untuk menghukum

// Data lama hanya ada 10 jawapan terakhir setiap topik (jwb). Mula daripada situ.
export function dataAwal(jwb = {}) {
  const t = Object.fromEntries(Object.entries(jwb).map(([k, r]) => [k, [...r]])), r = Object.values(t).flat();
  return { t, s: {}, b: betul(r), j: r.length };
}
export function masukData(d, id, t, ok) {
  const k = ok ? 1 : 0; d.t[t] = [...(d.t[t] || []), k].slice(-HAD_T); d.s[id] = [...(d.s[id] || []), k].slice(-HAD_S); d.b += k; d.j++;
}
// Kekerapan topik dalam 17 kertas percubaan yang disemak: jumlah semua bahagian.
export const berat = t => Object.values(t.kira || {}).reduce((a, b) => a + b, 0);
// Setiap topik dengan tahapnya, yang paling perlu dilatih di atas.
export const TAHAP = { lemah: 'Kena banyak dilatih', hampir: 'Perlu sedikit lagi', kurang: 'Data belum cukup', kuat: 'Kuat', baharu: 'Belum dilatih' };
export function analisis(d) {
  const susun = Object.keys(TAHAP);
  return TOPIK.map(t => {
    const r = d.t[t.id] || [], b = betul(r), kadar = r.length ? b / r.length : null;
    const jenis = SOALAN.filter(g => g.t === t.id && d.s[g.id]).map(g => ({ id: g.id, n: g.n, b: betul(d.s[g.id]), j: d.s[g.id].length })).filter(z => z.b / z.j < .6).sort((x, y) => silap(d.s[y.id]) - silap(d.s[x.id]));
    return { t, b, j: r.length, kadar, jenis, tahap: !r.length ? 'baharu' : r.length < CUKUP ? 'kurang' : kadar < .6 ? 'lemah' : kadar < .8 ? 'hampir' : 'kuat' };
  }).sort((x, y) => susun.indexOf(x.tahap) - susun.indexOf(y.tahap) || x.kadar - y.kadar || berat(y.t) - berat(x.t));
}
// Topik yang pelajarannya sudah siap, atau pernah dijawab.
export const dipelajari = D => TOPIK.filter(t => D.blj[t.id] || D.jwb[t.id]?.length || D.data.t[t.id]?.length);
// Latihan campuran: hanya topik yang sudah dipelajari. Yang selalu silap lebih mudah terpilih; soalan susah keluar bila topik itu sudah kuat.
export function campuran(D, bil = 10, rawak = Math.random) {
  const T = dipelajari(D), P = [];
  for (const t of T) {
    const r = D.data.t[t.id] || [], G = SOALAN.filter(g => g.t === t.id && !bertulis(g)), kadar = r.length >= CUKUP ? betul(r) / r.length : 0;
    const had = Math.max(Math.min(...G.map(g => g.d)), kadar >= .8 ? 3 : kadar >= .5 ? 2 : 1);
    for (const g of G) if (g.d <= had || D.salah[g.id]) P.push([rawak() ** (1 / (silap(D.data.s[g.id] || r) * (D.salah[g.id] ? 2 : 1))), g]);
  }
  P.sort((a, b) => b[0] - a[0]);
  const had = Math.ceil(bil / T.length) + 1, kira = {}, L = [], lebih = [];
  for (const [, g] of P) { kira[g.t] = (kira[g.t] || 0) + 1; (kira[g.t] <= had ? L : lebih).push(g); }
  const pilih = [...L, ...lebih].slice(0, bil).sort((a, b) => a.d - b.d).map(g => g.id);
  // Topik sedikit: ulang jenis yang sama dengan perkataan lain.
  return pilih.length ? Array.from({ length: Math.min(bil, Math.max(5, pilih.length)) }, (_, i) => pilih[i % pilih.length]) : [];
}
