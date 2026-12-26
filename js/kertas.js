// Kertas penuh ikut format 2361/1: Bahagian Satu 30, Bahagian Dua 35, Bahagian Tiga 35. Benih sama, kertas sama.
// Fail ini menyusun soalan dan mengira markah sahaja. Skrinnya dalam ujian.js.
import { seed, rnd, pick, shuffle, ambil } from './kit.js';
import { A, soalan, petik, belah, kemas, buang, banding } from './bina.js';
import { GEN, buat } from './isi.js';
import { FRASA, WAZAN_AYAT } from './bahan/frasa.js';
import { PETIKAN, IDEA } from './bahan/petikan.js';
import { RAJAH, KARANGAN, FORMAT, SKEMA120, hadKosa, ayatRajah, ayatKarangan } from './bahan/karangan.js';
import { rajahKarangan } from './bab/karang.js';
import { bilKata } from './ejaan.js';

export const BHG = {
  1: { n: 'Bahagian Satu', apa: 'Nahu, bina ayat dan wazan', m: 30, minit: 45 },
  2: { n: 'Bahagian Dua', apa: 'Kefahaman petikan', m: 35, minit: 45 },
  3: { n: 'Bahagian Tiga', apa: 'Dua karangan', m: 35, minit: 60 },
};
export const minitKertas = bhg => bhg ? BHG[bhg].minit : 150;
export const markahPenuh = bhg => bhg ? BHG[bhg].m : 100;

// ---------- Bahagian Satu (أ): sepuluh soalan memilih atau membetulkan perkataan ----------
// Berat ikut kekerapan dalam 17 kertas percubaan 2026 (docs/kajian.md). Empat bab teratas sentiasa ada.
const SATU = {
  fiil: [26, 'fiil-awal', 'fiil-fail', 'fiil-kes', 'fiil-silap'], mubtada: [25, 'khabar-sifat', 'khabar-fiil', 'mubtada-cari', 'khabar-benda', 'khabar-silap'],
  sifat: [20, 'sifat-satu', 'sifat-orang', 'sifat-banyak', 'sifat-silap'], ganti: [17, 'ganti-tunjuk', 'ganti-milik', 'ganti-fiil', 'ganti-silap'],
  mudhari: [14, 'mudhari-nashab', 'mudhari-jazam', 'mudhari-tujuan', 'mudhari-silap'], kana: [14, 'kana-khabar', 'inna-isim', 'kana-la', 'kana-silap'], amr: [13, 'amr-pilih', 'amr-larang', 'amr-silap'],
  idhafah: [11, 'idhafah-ilaih', 'idhafah-nun', 'idhafah-silap'], hal: [8, 'hal-pilih', 'hal-kecuali', 'hal-silap'], jar: [7, 'jar-tabiri', 'jar-baris', 'jar-silap'],
  adad: [3, 'adad-satuan', 'adad-benda', 'adad-belas'], pasif: [2, 'pasif-naib', 'pasif-jantina'], zharaf: [1, 'zharaf-maksud', 'zharaf-baris'],
};
const berat = (L, n) => L.map(([w, x]) => [rnd() ** (1 / w), x]).sort((a, b) => b[0] - a[0]).slice(0, n).map(z => z[1]);
function satuA() {
  const wajib = ['fiil', 'mubtada', 'sifat', 'ganti'], lagi = berat(Object.entries(SATU).map(([t, [w]]) => [wajib.includes(t) ? w / 2 : w, t]), 6);
  const guna = new Set(), id = t => { const g = pick(SATU[t].slice(1).filter(x => !guna.has(x))); guna.add(g); return g; };
  return shuffle([...wajib, ...lagi]).map(id).map(g => { const z = buat(GEN[g]); return { cara: 'pilih', m: 1, q: `${z.f}${z.q}`, o: z.o, a: z.a, id: z.id, t: z.t, jwb: z.jwb, c: z.c, ms: z.m }; });
}

// ---------- rubrik bagi jawapan yang ditanda sendiri ----------
// Setiap rubrik: { n, aras: [[markah yang boleh diberi], nama, huraian] }
const satu = (n, ...L) => ({ n, aras: L.map(([m, nama, h]) => [[m].flat(), nama, h]) });
const R_AYAT = [satu('Ayat', [2, 'Betul', 'Ayat lengkap, frasa itu digunakan dengan tepat, tiada silap.'], [1, 'Satu silap', 'Ada silap tatabahasa atau ejaan, atau ayat terlalu pendek.'], [0, 'Tiada markah', 'Frasa itu tiada, hamzahnya tertinggal, atau ayat terkenal disalin.'])];
const R_WAZAN = [satu('Contoh perkataan', [1, 'Ikut wazan', 'Perkataan itu betul dan rangkanya sama.'], [0, 'Tidak ikut', 'Rangka lain, atau shaddahnya tiada.']), satu('Ayat', [1, 'Betul', 'Ayat lengkap dan mengandungi perkataan itu.'], [0, 'Belum betul', 'Ayat silap, atau perkataan itu tiada.'])];
const R_JAWAB = [satu('Jawapan', [2, 'Lengkap', 'Idea tepat, ada frasa pembuka, bahasa betul.'], [1, 'Separuh', 'Idea kurang atau berlebihan, disalin bulat-bulat, atau ada dua silap bahasa.'], [0, 'Tiada markah', 'Idea tidak tepat.'])];
const R_IDEA = [satu('Idea utama', [2, 'Lengkap', 'Satu idea utama yang penuh, tanpa huraian.'], [1, 'Bercampur', 'Idea betul tetapi bercampur huraian.'], [0, 'Tiada markah', 'Huraian sahaja, atau idea tidak lengkap.'])];
const R_RAJAH = [satu('Isi', [8, 'Empat isi', 'Empat kata kunci, setiap satu dihuraikan.'], [7, 'Tiga isi', 'Tiga kata kunci dihuraikan.'], [6, 'Dua isi', 'Dua kata kunci dihuraikan.'], [5, 'Satu isi', 'Satu kata kunci dihuraikan.'], [3, 'Tiada huraian', 'Kata kunci disalin sahaja.'], [0, 'Tiada isi', 'Tidak berkaitan dengan tajuk.']), satu('Bahasa', [2, 'Kemas', 'Hampir tiada silap.'], [1, 'Ada silap', 'Beberapa silap ejaan atau tatabahasa.'], [0, 'Banyak silap', 'Susah difahami.'])];
export const R_KARANGAN = SKEMA120.map(s => ({ id: s.id, n: s.n, aras: [...s.aras, [[0], 'Kosong', 'Tiada yang boleh dinilai.']] }));
export const hadRubrik = r => Math.max(...r.aras.flatMap(a => a[0]));

// ---------- Bahagian Satu (ب) dan (ج) ----------
const ARAHAN = { kaedah: 'Bina satu ayat lengkap yang mengandungi' };
function satuB() {
  const J = ['huruf', 'idhafah', 'sifat', 'kaedah', pick(['kata', 'adad'])], guna = new Set();
  return shuffle(J).map(k => {
    const f = pick(FRASA.filter(f => f.k === k && !f.ada.some(a => guna.has(a)))); f.ada.forEach(a => guna.add(a));
    return { cara: 'ayat', m: 2, q: soalan(`${ARAHAN[k] || 'Bina satu ayat lengkap dengan frasa ini'}${ARAHAN[k] ? ':' : '.'}`, f.f), petunjuk: f.m, semak: { ada: f.ada, min: 4 }, contoh: [[f.ay, f.ms]], rubrik: R_AYAT, t: 'ayat' };
  });
}
const satuC = () => shuffle(['fail', 'maful', 'alat', 'masdar', 'fiil']).map(k => { const w = pick(WAZAN_AYAT.filter(w => w.k === k)); return { cara: 'wazan', m: 2, q: soalan('Beri satu contoh perkataan bagi wazan ini, kemudian gunakannya dalam satu ayat lengkap.', w.w), wazan: w.w, semak: { min: 3 }, contohKata: w.c, contoh: [[w.ay, w.ms]], rubrik: R_WAZAN, t: { fail: 'pelaku', maful: 'pelaku', alat: 'alat', masdar: 'masdar', fiil: 'wazan' }[k] }; });

// ---------- Bahagian Dua ----------
export const rata = p => p.teks.flat();
const bersih = k => kemas(k).replace(/[.،؛:؟!()«»]/g, '');
// Garis bawah satu perkataan dalam ayatnya. bogel: tanpa baris, untuk soalan meletakkan baris.
// Huruf yang bersambung di depan (وَ، بِ) tidak digaris. ZWJ mengekalkan rupa huruf yang bersambung.
const garis = (ayat, kata, bogel) => {
  const k = kemas(kata), K = kemas(ayat).split(' '), n = k.split(' ').length;
  for (const depan of ['', 'وَ', 'فَ', 'بِ', 'لِ', 'كَ']) for (let i = 0; i + n <= K.length; i++) {
    const s = K.slice(i, i + n).join(' '); if (bersih(s) !== depan + k) continue;
    const zwj = depan && depan[0] !== 'و' ? '\u200d' : '';
    return [...K.slice(0, i), s.replace(depan + k, `${depan}${zwj}<u>${zwj}${bogel ? buang(k) : k}</u>`), ...K.slice(i + n)].join(' ');
  }
  return K.join(' ');
};
const ayatBagi = (p, k) => rata(p).find(a => garis(a[0], k).includes('<u>')) || rata(p)[0];
// Petikan dalam kertas: tiada terjemahan, dan dua perkataan soalan baris ditulis tanpa baris. Selepas skema dibuka, semuanya dipaparkan.
export const petikanKertas = (p, buka) => p.teks.map(per => buka ? petik(per) : `<span class="petik" lang="ar" dir="rtl">${per.map(([a, , siapa], i) => { const B = p.baris.find(b => garis(a, b.k).includes('<u>')); return `${siapa ? `${i ? '<br>' : ''}<b class="siapa">${siapa}:</b> ` : i ? ' ' : ''}${B ? garis(a, B.k, 1) : kemas(a)}`; }).join('')}</span>`).join('');
const NAMA_IRAB = ['فَاعِلٌ مَرْفُوعٌ', 'مَفْعُولٌ بِهِ مَنْصُوبٌ', 'مُضَافٌ إِلَيْهِ مَجْرُورٌ', 'خَبَرٌ مَرْفُوعٌ', 'مُبْتَدَأٌ مَرْفُوعٌ', 'فِعْلٌ مُضَارِعٌ مَرْفُوعٌ', 'فِعْلٌ مُضَارِعٌ مَنْصُوبٌ', 'حَالٌ مَنْصُوبٌ', 'نَعْتٌ مَجْرُورٌ'];
const TANDA_IRAB = ['الضَّمَّةُ', 'الفَتْحَةُ', 'الكَسْرَةُ', 'الوَاوُ', 'اليَاءُ', 'حَذْفُ النُّونِ'];
// Fi'il dibanding dengan fi'il, supaya pilihannya tidak terlalu mudah diteka.
const pilihNama = x => { const f = s => s.startsWith('فِعْلٌ'), L = shuffle(NAMA_IRAB.filter(n => n !== x)); return shuffle([x, ...(f(x) ? [...L.filter(f), ...L.filter(n => !f(n))] : L.filter(n => !f(n))).slice(0, 3)]); };
function dua() {
  const p = pick(PETIKAN), I = IDEA.find(i => i.id === p.idea), kata = (s, L, tanya) => L.map(z => { const y = ayatBagi(p, z.k); return { sek: s, cara: 'kata', m: 1, q: soalan(tanya, garis(y[0], z.k)), terima: [z.j, ...z.lain], jwb: [z.j, ...z.lain].map(x => A(x)).join(' atau '), sebab: `${A(z.k)} ialah ${z.m}. ${A(z.j)} ialah ${z.mj}.`, longgar: 1, t: 'sinonim', ms: y[1] }; });
  return { p, I, L: [
    ...p.soal.map(s => ({ sek: 'أ', cara: 'jawab', m: 2, q: soalan('Jawab soalan ini berdasarkan petikan.', s.q), petunjuk: s.m, semak: { min: 2 }, contoh: [[s.j, s.mj]], rubrik: R_JAWAB, t: 'faham' })),
    ...kata('ب', p.sinonim, 'Beri <b>sinonim</b> bagi perkataan bergaris.'), ...kata('ج', p.antonim, 'Beri <b>antonim</b> bagi perkataan bergaris.'),
    ...p.keluar.map(k => ({ sek: 'د', cara: 'kata', m: 1, q: soalan('Keluarkan daripada petikan:', k.q), petunjuk: k.m, terima: k.a, tepat: 1, jwb: k.a.map(x => A(x)).join(' atau '), sebab: `Yang diminta ialah ${k.m}.`, t: 'faham' })),
    ...p.irab.map(z => { const N = pilihNama(kemas(z.nama)), L = shuffle([z.tanda, ...shuffle(TANDA_IRAB.filter(t => t !== kemas(z.tanda))).slice(0, 3)].map(kemas)); return { sek: 'هـ', cara: 'irab', m: 2, q: soalan('Nyatakan i\'rab perkataan bergaris: kedudukannya, kemudian tandanya.', garis(rata(p)[z.y][0], z.k)), nama: N, tanda: L, a: [N.indexOf(kemas(z.nama)), L.indexOf(kemas(z.tanda))], jwb: A(z.penuh), sebab: z.sebab, t: 'irab', ms: rata(p)[z.y][1] }; }),
    ...p.baris.map(z => ({ sek: 'و', cara: 'baris', m: 2, q: soalan('Letakkan baris pada perkataan bergaris.', garis(rata(p)[z.y][0], z.k, 1)), kata: kemas(z.k), huruf: belah(kemas(z.k)), jwb: A(z.k), sebab: z.sebab, t: 'harakat', ms: rata(p)[z.y][1] })),
    ...I.isi.map((z, i) => ({ sek: 'ز', cara: 'idea', m: 2, idea: i, q: soalan(`Tulis idea utama yang ke-${i + 1} tentang <b>${I.ms}</b>.`), semak: { min: 3 }, contoh: [[z.a, z.m]], rubrik: R_IDEA, t: 'idea' })),
  ] };
}
// Perenggan bagi soalan (ز). Ayat pembuka dan huraian bercampur dengan idea, seperti dalam kertas.
export const perengganIdea = (I, buka) => `<span class="petik" lang="ar" dir="rtl">${kemas(I.buka[0])} ${I.isi.map(z => `${buka ? `<span class="nyala">${kemas(z.a)}</span>` : kemas(z.a)} ${kemas(z.h)}`).join(' ')}</span>`;

// ---------- Bahagian Tiga ----------
function tiga(elak) {
  const r = pick(RAJAH.filter(r => r.tema !== elak)), L = ambil(KARANGAN.filter(k => k.tema !== r.tema), 3, k => k.tema), ada = L.some(k => k.format !== 'rencana');
  const lagi = pick(KARANGAN.filter(k => k.tema !== r.tema && !L.some(x => x.tema === k.tema) && (ada ? k.format === 'rencana' || !L.some(x => x.format === k.format) : k.format !== 'rencana')));
  return [
    { sek: 'أ', cara: 'rajah', m: 10, q: `${rajahKarangan(r, 0)}${soalan('Tulis satu perenggan sekurang-kurangnya 40 patah perkataan berdasarkan rajah ini.')}`, petunjuk: `${r.ms}: ${r.cabang.map(c => c[1]).join(', ')}`, semak: { min: 40 }, contoh: ayatRajah(r), rubrik: R_RAJAH, t: 'karang40' },
    { sek: 'ب', cara: 'karangan', m: 25, q: soalan('Pilih <b>satu</b> tajuk. Tulis sekurang-kurangnya 120 patah perkataan.'), tajuk: shuffle([...L, lagi]).map(k => ({ id: k.id, a: k.tajuk, m: k.ms, format: k.format, nf: FORMAT[k.format].n, perlu: FORMAT[k.format].perlu, teks: k.teks, contoh: ayatKarangan(k) })), semak: { min: 120 }, rubrik: R_KARANGAN, t: 'karang120' },
  ];
}

// ---------- pasang ----------
export function kertas(benih, bhg = 0) {
  seed(benih);
  // Semua bahagian sentiasa dibina, supaya benih yang sama memberi soalan yang sama walaupun satu bahagian sahaja dipilih.
  const S = [...satuA().map(z => ({ sek: 'أ', ...z })), ...satuB().map(z => ({ sek: 'ب', ...z })), ...satuC().map(z => ({ sek: 'ج', ...z }))].map(z => ({ bhg: 1, ...z }));
  const D = dua(), U = tiga(D.p.tema), kira = {};
  const K = [...S, ...D.L.map(z => ({ bhg: 2, ...z })), ...U.map(z => ({ bhg: 3, ...z }))].map(z => { const k = `${z.bhg}${z.sek}`; kira[k] = (kira[k] || 0) + 1; return { ...z, no: kira[k], kod: `${z.bhg}.${z.sek}.${kira[k]}` }; });
  return { K: bhg ? K.filter(z => z.bhg === bhg) : K, petikan: D.p, idea: D.I };
}

// ---------- markah ----------
const TULIS = ['ayat', 'wazan', 'jawab', 'idea', 'rajah', 'karangan'];
export const ditulis = z => TULIS.includes(z.cara);
// Adakah soalan ini sudah dijawab? j: nombor, teks, [kedudukan, tanda], { kata, teks } atau { pilih, teks }. kertas: 1 jika ditulis atas kertas.
export function dijawab(z, j) {
  if (j == null) return false;
  if (z.cara === 'pilih') return true;
  if (z.cara === 'kata') return !!j.trim();
  if (z.cara === 'baris') return belah(j).some(h => h.b);
  if (z.cara === 'irab') return j.some(x => x != null);
  if (j.kertas) return true; // ditulis atas kertas: pelajar menandanya sendiri selepas skema dibuka
  if (z.cara === 'wazan') return !!(j.kata?.trim() || j.teks?.trim());
  return !!j.teks?.trim();
}
export const samaHuruf = (h, q) => !!q && q.h === h.h && (h.b ? q.b === h.b : !q.b || q.b === '\u0652');
export const semakBaris = (z, j) => { const L = belah(kemas(j || '')); return z.huruf.map((h, i) => samaHuruf(h, L[i])); };
// Had markah kosa kata bagi karangan yang pendek
export const hadTulis = (z, j, i) => z.cara === 'karangan' && i === 0 && !j?.kertas ? hadKosa(bilKata(j?.teks || '')) : hadRubrik(z.rubrik[i]);
// { b: markah, belum: masih menunggu tanda sendiri }. t: senarai markah rubrik, atau 1 bagi sinonim yang diterima sendiri.
export function markah(z, j, t) {
  if (!dijawab(z, j)) return { b: 0, belum: false };
  if (z.cara === 'pilih') return { b: +(j === z.a), belum: false };
  if (z.cara === 'kata') return { b: +(banding(j, z.terima, { al: !z.tepat }) === 'betul' || !!(z.longgar && t)), belum: false };
  if (z.cara === 'irab') return { b: z.a.filter((a, i) => j[i] === a).length, belum: false };
  if (z.cara === 'baris') { const L = semakBaris(z, j); return { b: +L.at(-1) + +L.slice(0, -1).every(Boolean), belum: false }; }
  const M = z.rubrik.map((r, i) => t?.[i] == null ? null : Math.min(t[i], hadTulis(z, j, i)));
  return { b: M.reduce((a, b) => a + (b || 0), 0), belum: M.includes(null) };
}
export function jumlah(K, E) {
  const s = { b: 0, m: 0, belum: 0, dijawab: 0, bhg: {} };
  for (const z of K) { const { b, belum } = markah(z, E.j[z.kod], E.t[z.kod]), x = s.bhg[z.bhg] ||= { b: 0, m: 0, belum: 0 }; s.b += b; x.b += b; s.m += z.m; x.m += z.m; s.belum += belum; x.belum += belum; s.dijawab += dijawab(z, E.j[z.kod]); }
  return s;
}
