// Skor pelajar sendiri: rekod terkini, skor terbaik dan hari berturut-turut. Mata dikira daripada D.data.b (jawapan betul tanpa bantuan).
// D.skor = { r: [{ id, j, n, b, m, bila }], baik: { j: rekod }, hari: 'YYYY-MM-DD', terus }. Rekod terbaharu di hujung. j: 'kertas', 'b1', 'b2', 'b3' atau 'latih'.
export const HAD = 20, MATA = 10;
const BULAN = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
export const skorAwal = () => ({ r: [], baik: {}, hari: '', terus: 0 });
const lagiBaik = (a, b) => !b || a.b / a.m > b.b / b.m || (a.b / a.m === b.b / b.m && a.m > b.m) ? a : b;
// id yang sama mengemas kini rekod sedia ada: skor kertas berubah setiap kali pelajar menanda karangannya sendiri.
export function masukSkor(s, z) {
  const i = s.r.findIndex(q => q.id === z.id);
  if (i >= 0) s.r[i] = { ...z, bila: s.r[i].bila }; else s.r.push(z);
  // Rekod yang keluar daripada senarai masih dikira untuk skor terbaik.
  while (s.r.length > HAD) { const q = s.r.shift(); s.baik[q.j] = lagiBaik(q, s.baik[q.j]); }
}
export const terbaik = (s, j) => s.r.filter(q => q.j === j).reduce((a, q) => lagiBaik(q, a), s.baik[j]) || null;
// Hari ikut waktu peranti.
const hari = t => { const d = new Date(t); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(x => String(x).padStart(2, '0')).join('-'); };
const beza = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
export function tandaHari(s, t) { const h = hari(t); if (s.hari === h) return; s.terus = s.hari && beza(s.hari, h) === 1 ? s.terus + 1 : 1; s.hari = h; }
// Hari ini belum menjawab tidak memutuskan kiraan. Hanya sehari penuh tanpa jawapan memutuskannya.
export const berturut = (s, t) => s.hari && beza(s.hari, hari(t)) <= 1 ? s.terus : 0;
export const tarikhPendek = t => { const d = new Date(t); return `${d.getDate()} ${BULAN[d.getMonth()]}`; };
