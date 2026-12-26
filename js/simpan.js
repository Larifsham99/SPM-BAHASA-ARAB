// Kemajuan pelajar, disimpan dalam peranti sahaja. Semua kunci bermula spm-arab- kerana app Matematik duduk di alamat yang sama.
import { GEN } from './isi.js';
import { dataAwal, masukData } from './prestasi.js';
import { skorAwal } from './skor.js';

export const HARI = 864e5, KUNCI = 'spm-arab-v1';
// Naikkan bila penjana atau agihan soalan berubah: soalan separuh jalan dibina semula daripada benih, jadi jawapan lama tidak lagi sepadan.
export const BANK = 1;
const asal = () => ({ sasar: 2, tarikh: '', jwb: {}, salah: {}, blj: {}, kad: {}, bila: {}, sesi: {}, tulis: {}, draf: {}, hafal: {}, data: null, skor: null, langkau: 0, papan: 'app', k: {}, bank: BANK });
const objek = x => x && typeof x === 'object' && !Array.isArray(x);
// Simpanan yang rosak tidak boleh menghentikan app: setiap bahagian yang bentuknya salah diganti dengan yang asal.
export function pulih(teks) {
  const A = asal(); let L = {}; try { L = JSON.parse(teks || '{}'); } catch { /* rosak: mula semula */ } if (!objek(L)) L = {};
  const D = { ...A, ...L };
  for (const k of ['jwb', 'salah', 'blj', 'kad', 'bila', 'sesi', 'tulis', 'draf', 'hafal', 'k']) if (!objek(D[k])) D[k] = {};
  if (![1, 2, 3].includes(D.sasar)) D.sasar = 2; if (typeof D.tarikh !== 'string' || !/^(\d{4}-\d{2}-\d{2})?$/.test(D.tarikh)) D.tarikh = '';
  for (const k in D.jwb) if (!Array.isArray(D.jwb[k])) delete D.jwb[k];
  if (D.bank !== BANK) { D.k = {}; D.sesi = {}; D.draf = {}; D.bank = BANK; }
  const d = D.data; if (!objek(d) || !objek(d.t) || !objek(d.s) || !Number.isFinite(d.b) || !Number.isFinite(d.j)) D.data = dataAwal(D.jwb);
  const s = D.skor; if (!objek(s) || !Array.isArray(s.r) || !objek(s.baik)) D.skor = skorAwal();
  return D;
}
const baca = () => { try { return localStorage.getItem(KUNCI); } catch { return null; } };
export const D = pulih(baca());
export const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(D)); return true; } catch { return false; /* mod peribadi atau penuh: teruskan tanpa simpan */ } };

export const kini = () => Date.now(), benihBaru = () => Math.floor(Math.random() * 2 ** 31);
export const rekod = t => D.jwb[t] || [], betulT = t => rekod(t).filter(Boolean).length;
// Topik kuat: sekurang-kurangnya 8 jawapan, dan 80% daripada 10 yang terakhir betul.
export const kuasai = t => { const r = rekod(t); return r.length >= 8 && betulT(t) >= Math.ceil(r.length * .8); };
export const dahBelajar = id => !!D.blj[id];
export const tunggu = () => Object.entries(D.salah).filter(([k, s]) => GEN[k] && s?.bila <= kini()).map(([k]) => k);
export const SELANG = [1, 3, 7];
export function catat(id, betul, ulang) {
  const t = GEN[id].t; D.jwb[t] = [...rekod(t), betul ? 1 : 0].slice(-10); masukData(D.data, id, t, betul);
  const s = D.salah[id];
  if (!betul) D.salah[id] = { tahap: 0, bila: kini() };
  else if (s && ulang) { if (s.tahap >= SELANG.length) delete D.salah[id]; else D.salah[id] = { tahap: s.tahap + 1, bila: kini() + SELANG[s.tahap] * HARI }; }
  simpan();
}
// Latihan yang belum habis, ikut alamat. Soalan dibina semula daripada benihnya, jadi boleh disambung walaupun app ditutup.
export const sesi = h => { const s = D.sesi[h]; return s && GEN[s.id] ? s : null; };
export const separuh = h => { const s = sesi(h); return s && (s.i || s.dijawab != null) ? s : null; };
export const baki = () => D.tarikh ? Math.ceil((new Date(D.tarikh + 'T00:00') - new Date(new Date().toDateString())) / HARI) : null;
// Perkataan yang dihafal: tahap 0 hingga 3, dan bila ia patut diulang.
export const hafal = kunci => D.hafal[kunci], dahHafal = kunci => (D.hafal[kunci]?.tahap || 0) > 0;
export function catatHafal(kunci, ingat) { const s = D.hafal[kunci], tahap = ingat ? Math.min(3, (s?.tahap || 0) + 1) : 0; D.hafal[kunci] = { tahap, bila: kini() + (ingat ? SELANG[tahap - 1] * HARI : 0) }; simpan(); }
