// Alat untuk menulis pelajaran dan penjana soalan. Fail dalam js/bab/ hanya mengimport dari sini.
import { A, adaArab } from './arab.js';
import { rnd } from './kit.js';
import { tunggal, dua, ramaiL, ramaiP, ayat } from './sorof.js';
export * from './kit.js';
export * from './arab.js';
export * from './sorof.js';

// ---------- bentuk kandungan ----------
export const P = (t, h, r = '') => ({ t, h, r }); // kad ajar: tajuk, huraian, rajah
export const S = (q, o, k, r = '') => ({ q, o, k, r }); // soalan cepat: pilihan PERTAMA betul, k sebabnya
// Penjana soalan. d aras 1–3. f memulangkan { q, a, w, c, … }. n nama jenis soalan untuk laporan prestasi.
export const G = (id, d, n, f) => ({ id, d, n, f });

// ---------- kotak dan ayat ----------
export const KOSONG = '<span class="kosong" role="img" aria-label="tempat kosong"></span>';
export const besar = s => `<span class="besar">${A(s)}</span>`; // ayat Arab pada barisnya sendiri
export const soalan = (tanya, ayat) => `<span class="tanya">${tanya}</span>${ayat ? besar(ayat) : ''}`;
// Ayat dengan label di bawah setiap perkataan. K: [kata, label, kelas]. Kelas: nyala, jadi, buang.
export const lbl = (...K) => `<span class="lbl" dir="rtl">${K.filter(Boolean).map(([k, l = '', c = '']) => `<span class="k${c ? ' ' + c : ''}"><bdi class="ar" lang="ar" dir="rtl">${k}</bdi>${l ? `<small dir="ltr">${l}</small>` : ''}</span>`).join('')}</span>`;
export const tukar = (...K) => `<span class="lbl tkr" dir="rtl">${K.map((k, i) => `${i ? '<i aria-label="jadi">←</i>' : ''}<span class="k${i === K.length - 1 ? ' jadi' : ''}"><bdi class="ar" lang="ar" dir="rtl">${k}</bdi></span>`).join('')}</span>`;
export const lajur = (...B) => `<span class="lajur">${B.map(b => `<span>${b}</span>`).join('')}</span>`;
// Jadual kecil. Sel yang mengandungi Arab dibalut sendiri.
const sel = c => adaArab(String(c)) && !String(c).includes('<') ? A(c) : c;
export const jadual = (kepala, ...B) => `<table class="jad">${kepala ? `<thead><tr>${kepala.map(c => `<th>${sel(c)}</th>`).join('')}</tr></thead>` : ''}<tbody>${B.map(b => `<tr>${b.map(c => `<td>${sel(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
// Petikan bacaan. Setiap ayat boleh diketuk untuk melihat terjemahannya. L: [[arab, melayu, penutur?], …]
export const petik = (L, kelas = '') => `<span class="petik${kelas ? ' ' + kelas : ''}" lang="ar" dir="rtl">${L.map(([a, m, siapa], i) => `${siapa ? `${i ? '<br>' : ''}<b class="siapa">${siapa}:</b> ` : i ? ' ' : ''}<span class="ay" role="button" tabindex="0" data-ms="${m.replace(/"/g, '&quot;')}">${a}</span>`).join('')}</span>`;
export const senarai = (...B) => `<ul class="contoh">${B.map(([a, m]) => `<li>${A(a)}<span>${m}</span></li>`).join('')}</ul>`;

// ---------- orang mengikut jantina dan bilangan ----------
export const BIL = ['l1', 'l2', 'lR', 'p1', 'p2', 'pR'];
export const DIRI_BIL = { l1: 'huwa', l2: 'humaL', lR: 'hum', p1: 'hiya', p2: 'humaP', pR: 'hunna' };
export const NAMA_BIL = { l1: 'seorang lelaki', l2: 'dua orang lelaki', lR: 'ramai lelaki', p1: 'seorang perempuan', p2: 'dua orang perempuan', pR: 'ramai perempuan' };
const DIPTOT = new Set(['تَلَامِيذ']);
export const sebut = (o, j, kes = 'r', rupa = 'al') => ({
  l1: () => tunggal(o.l, kes, rupa), l2: () => dua(o.l, kes, rupa), lR: () => o.salim ? ramaiL(o.l, kes, rupa) : tunggal(o.L, kes, rupa, DIPTOT.has(o.L)),
  p1: () => tunggal(o.p, kes, rupa), p2: () => dua(o.p, kes, rupa), pR: () => ramaiP(o.P, kes, rupa),
}[j]());
// Berapa huruf di hujung perkataan yang menunjukkan bilangan atau kes
export const akhirN = (j, salim = true) => j[1] === '2' || (j === 'lR' && salim) ? 2 : 1;
export const NAMA_KES = { r: 'marfu\'', n: 'manshub', j: 'majrur' };
export const tandaKes = (j, kes, salim = true) => j[1] === '2' ? (kes === 'r' ? 'alif' : 'ya') : j === 'lR' && salim ? (kes === 'r' ? 'waw' : 'ya') : j === 'pR' ? (kes === 'r' ? 'dhammah' : 'kasrah') : { r: 'dhammah', n: 'fathah', j: 'kasrah' }[kes];

// ---------- terjemahan ----------
export const besarkan = s => s[0].toUpperCase() + s.slice(1);
export const kecilkan = s => s[0].toLowerCase() + s.slice(1);
export const jamakMs = m => m.replace(/^(\S+)/, '$1-$1');
export const sifatMs = (t, j) => t.m === 'soleh' && j[0] === 'p' ? 'solehah' : t.m;
const jantina = (o, j) => o.m === 'anak' || j !== 'lR' ? (j[0] === 'l' ? ' lelaki' : ' perempuan') : '';
export const sebutMs = (o, j, sifat = '') => besarkan(`${j[1] === '1' ? '' : j[1] === '2' ? 'dua orang ' : o.m === 'anak' ? 'anak-' : 'para '}${o.m}${jantina(o, j)}${sifat ? ' yang ' + sifat : ''} itu`);

// ---------- rangka ayat yang menentukan kes ----------
const RANGKA = {
  r: [['نَجَحَ', 'نَجَحَتْ', 'فِي الِامْتِحَانِ', s => `${s} berjaya dalam peperiksaan.`], ['حَضَرَ', 'حَضَرَتْ', 'إِلَى القَاعَةِ', s => `${s} hadir ke dewan.`], ['رَجَعَ', 'رَجَعَتْ', 'مِنَ المَدِينَةِ', s => `${s} pulang dari bandar.`]],
  n: [['شَكَرَ المُدِيرُ', 0, 'فِي الحَفْلَةِ', s => `Pengetua berterima kasih kepada ${s} di majlis.`], ['شَاهَدْتُ', 0, 'فِي المَكْتَبَةِ', s => `Saya melihat ${s} di perpustakaan.`], ['سَاعَدْتُ', 0, 'فِي العَمَلِ', s => `Saya membantu ${s} dalam kerja.`]],
  j: [['سَلَّمْتُ عَلَى', 0, 'فِي المَسْجِدِ', s => `Saya memberi salam kepada ${s} di masjid.`], ['أَرْسَلْتُ الهَدِيَّةَ إِلَى', 0, 'فِي المَسَاءِ', s => `Saya menghantar hadiah kepada ${s} pada waktu petang.`], ['نَظَرْتُ إِلَى', 0, 'فِي القَاعَةِ', s => `Saya melihat ${s} di dalam dewan.`]],
};
export const SEBAB_KES = { r: 'Ia pembuat (fa\'il), jadi marfu\'', n: 'Ia yang dikenakan kerja (maf\'ul bih), jadi manshub', j: 'Ia datang selepas huruf jar, jadi majrur' };
export const rangka = (kes, j) => { const [l, p, ekor, ms] = RANGKA[kes][Math.floor(rnd() * 3)]; return { depan: p && j[0] === 'p' ? p : l, ekor, ms: s => ms(kes === 'r' ? s : kecilkan(s)) }; };

// Baris hujung perkataan-perkataan di depan disesuaikan dengan perkataan yang datang selepasnya.
export const temu = (depan, kata) => ayat(depan, kata).split(' ').slice(0, -kata.split(' ').length).join(' ');

// Huruf jar bertemu kata nama: بِ dan لِ bersambung, مِنْ dan عَنْ berubah baris.
export const jarkan = (h, n) => h === 'لِ' && n.startsWith('ال') ? 'لِ' + (n[2] === 'ل' ? '' : 'ل') + n.slice(2) : h.length === 2 ? h + n : ayat(h, n);
export const paparJar = h => h.length === 2 ? h + 'ـ' : h;

// ---------- pemilik ----------
export const SAMBUNG = { huwa: 'هُ', humaL: 'هُمَا', hum: 'هُمْ', hiya: 'هَا', humaP: 'هُمَا', hunna: 'هُنَّ', anta: 'كَ', antumaL: 'كُمَا', antum: 'كُمْ', anti: 'كِ', antumaP: 'كُمَا', antunna: 'كُنَّ', ana: 'ي', nahnu: 'نَا' };
export const milik = (s, d, kes = 'r') => { const t = s.replace(/ة$/, 'ت'); return d === 'ana' ? t + '\u0650ي' : t + { r: '\u064f', n: '\u064e', j: '\u0650' }[kes] + (kes === 'j' ? SAMBUNG[d].replace(/^ه\u064f/, 'ه\u0650') : SAMBUNG[d]); };

// Bentuk sifat ikut bilangan
export const sifatBil = (s, j, kes = 'r', rupa = 'nun') => sebut({ l: s.l, L: s.L, p: s.p, P: s.P, salim: true }, j, kes, rupa);
export const benda = (b, r, kes = 'r', rupa = 'al') => r ? (b.r.endsWith('َات') ? ramaiP(b.r, kes, rupa) : tunggal(b.r, kes, rupa, b.d)) : tunggal(b.t, kes, rupa);
