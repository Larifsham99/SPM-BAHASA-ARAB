// Bahan rujukan: kamus, kad imbas, nota kaki, petikan dan contoh karangan.
import { A, adaArab, buang, ringkas, longgar } from './arab.js';
import { petik } from './bina.js';
import { bilKata } from './ejaan.js';
import { PRA, TOPIK, T } from './isi.js';
import { TEMA, KATA } from './bahan/kosa.js';
import { PETIKAN } from './bahan/petikan.js';
import { RAJAH, KARANGAN, FORMAT, FRASA_KARANGAN, ayatRajah, ayatKarangan } from './bahan/karangan.js';
import { rajahKarangan } from './bab/karang.js';
import { D, simpan, kini, hafal, dahHafal, catatHafal } from './simpan.js';
import { tandaHari } from './skor.js';
import { $, $$, U, lukis, balikKe, kepala, daftar, barisNota, ISTILAH, teksBiasa, acak, atasSkrin } from './ui.js';
import { sebutan } from './suara.js';

// ---------- kamus ----------
const tema = id => TEMA.find(t => t.id === id), bilHafal = t => t.kata.filter(z => dahHafal(z.a)).length;
export const barisKosa = L => `<ul class="kosa">${L.map(z => `<li><span class="m">${z.m}</span><span class="ar" lang="ar" dir="rtl">${z.a}</span>${z.j ? `<span class="j">ramai: ${A(z.j)}</span>` : ''}</li>`).join('')}</ul>`;
// Cari dengan ejaan Arab tanpa baris, atau sebahagian maksud Melayu. Yang bermula dengan carian itu di atas.
export function cari(q) {
  q = q.trim().toLowerCase(); if (!q) return { K: [], I: [] };
  if (adaArab(q)) { const k = ringkas(q), l = longgar(q), sama = s => s && (ringkas(s).includes(k) || longgar(s).includes(l)); return { K: KATA.filter(z => sama(z.a) || sama(z.j)), I: ISTILAH.filter(z => adaArab(z.k) && sama(z.k)) }; }
  const nilai = z => { const m = z.m.toLowerCase(); return m === q ? 0 : m.startsWith(q) ? 1 : new RegExp(`(^|[ ,(])${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(m) ? 2 : 3; };
  return { K: KATA.filter(z => z.m.toLowerCase().includes(q)).sort((a, b) => nilai(a) - nilai(b)), I: ISTILAH.filter(z => `${z.k} ${teksBiasa(z.b)}`.toLowerCase().includes(q)).sort((a, b) => b.k.toLowerCase().startsWith(q) - a.k.toLowerCase().startsWith(q)) };
}
export function kamus(id) {
  const t = tema(id); if (t) return lukis(`${balikKe('#kamus', 'Kamus')}<h1>${t.n}</h1><p class="pudar">${t.kata.length} perkataan. ${bilHafal(t)} sudah diingat.</p><div><a class="btn utama" href="#kad-${t.id}">Hafal dengan kad</a></div><section class="kad">${barisKosa(t.kata)}</section>`);
  lukis(`<h1>Kamus</h1><p class="pudar">${KATA.length} perkataan yang kerap dalam SPM, dan istilah nahu dalam bahasa biasa.</p><label class="cari">Cari dalam bahasa Melayu atau Arab<input type="search" id="cr" placeholder="contoh: sekolah" autocomplete="off" dir="auto"></label><div class="babnota" id="hs" aria-live="polite"></div>`);
  const tunjuk = q => { const { K, I } = cari(q);
    $('#hs').innerHTML = q.trim() ? (K.length ? `<section class="kad"><h2>Perkataan</h2>${barisKosa(K.slice(0, 40))}${K.length > 40 ? `<p class="pudar">${K.length - 40} lagi. Taip lebih panjang.</p>` : ''}</section>` : '') + (I.length ? `<section class="kad"><h2>Istilah nahu dan sorof</h2>${daftar(I.slice(0, 30).map(z => [z.a, z.b]))}</section>` : '') || '<p>Tidak dijumpai. Cuba taip sebahagian perkataan sahaja.</p>'
      : `<section class="kad"><h2>Kosa kata ikut tema</h2><p class="pudar">Buka satu tema, kemudian hafal 10 perkataan sehari.</p><ul class="ringkas">${TEMA.map(t => `<li><a href="#kamus-${t.id}"><span>${t.n}</span><span class="pudar">${bilHafal(t)} / ${t.kata.length}</span></a></li>`).join('')}</ul></section><details class="kad"><summary>Istilah nahu dan sorof</summary>${daftar(ISTILAH.map(z => [z.a, z.b]))}</details>`; };
  $('#cr').oninput = e => tunjuk(e.target.value); tunjuk('');
}

// ---------- kad imbas ----------
// Sepuluh kad satu pusingan: yang tiba masanya diulang dahulu, kemudian yang baharu.
export const susunKad = (L, kini, D = hafal, acakan = acak) => [...acakan(L.filter(z => D(z.a) && D(z.a).bila <= kini)), ...acakan(L.filter(z => !D(z.a)))].slice(0, 10);
let songsang = false;
export function imbas(id) {
  const t = tema(id); if (!t) return kamus(); let L = susunKad(t.kata, kini()), i = 0, ingat = 0; const jumlah = L.length, balik = '#kamus-' + id, lupa = new Set();
  if (!L.length) { const n = Math.min(...t.kata.map(z => hafal(z.a)?.bila ?? Infinity)), hari = Math.max(1, Math.ceil((n - kini()) / 864e5)); U.fokus(false); lukis(`${balikKe(balik, t.n)}<h1>Semua sudah diingat.</h1><p>Perkataan tema ini akan diulang ${hari === 1 ? 'esok' : `dalam ${hari} hari`}. Pilih tema lain dahulu.</p><div><a class="btn utama" href="#kamus">Pilih tema lain</a></div>`); return; }
  const kad = () => {
    if (i >= L.length) return tamat(); const z = L[i], arab = `<span class="ar" lang="ar" dir="rtl">${z.a}</span>`, erti = `<b>${z.m}</b>`;
    lukis(`${kepala(balik, 'Keluar dari kad', i, L.length)}<p class="pudar">${t.n}</p><button class="imbas" id="im" aria-live="polite">${songsang ? erti : arab}<small>Tekan untuk melihat ${songsang ? 'perkataan Arabnya' : 'maksudnya'}</small></button><div class="baris antara"><button class="btn-teks" id="sg">${songsang ? 'Tunjuk Arab dahulu' : 'Tunjuk Melayu dahulu'}</button>${songsang ? '' : sebutan(z.a)}</div><div class="kawal" id="pl" hidden><button class="btn" data-y="0">Belum ingat</button><button class="btn utama" data-y="1">Ingat</button></div>`);
    $('#im').onclick = () => { $('#im').innerHTML = `${arab}${erti}${z.j ? `<small>ramai: ${A(z.j)}</small>` : ''}`; $('#pl').hidden = false; $('[data-y="1"]').focus({ preventScroll: true }); };
    $('#sg').onclick = () => { songsang = !songsang; kad(); };
    $$('[data-y]').forEach(b => { b.onclick = () => { const ya = +b.dataset.y; if (!lupa.has(z.a)) { catatHafal(z.a, ya); ingat += ya; } if (!ya && !lupa.has(z.a)) { lupa.add(z.a); L.push(z); } tandaHari(D.skor, kini()); simpan(); i++; kad(); atasSkrin(); }; }); // yang belum ingat keluar sekali lagi di hujung
  };
  const tamat = () => { lukis(`<section class="papan tamat"><h1>${t.n}</h1><p class="skor">${ingat} / ${jumlah}</p><p>${ingat === jumlah ? 'Semua diingat.' : `${jumlah - ingat} perkataan akan keluar semula.`} Perkataan yang diingat diulang selepas 1, 3 dan 7 hari.</p><div class="baris"><button class="btn kuning" id="lg">10 perkataan lagi</button><a class="btn jernih" data-balik href="${balik}">Senarai tema ini</a></div></section>`); $('#lg').onclick = () => { imbas(id); atasSkrin(); }; };
  kad();
}

// ---------- nota kaki ----------
export function nota() {
  const B = [...PRA, ...TOPIK].map(t => ({ id: t.id, n: t.n, L: t.nota.map(z => { const s = teksBiasa(`${t.n} ${z.awas ? 'awas' : ''} ${z.h} ${z.c}`).toLowerCase(); return { ...z, cari: `${s} ${ringkas(s)}` }; }) })), jumlah = B.reduce((s, b) => s + b.L.length, 0);
  lukis(`<h1>Nota kaki</h1><p class="pudar">${jumlah} hukum, setiap satu dengan contoh.</p><label class="cari">Cari nota<input type="search" id="cr" placeholder="contoh: huruf jar" autocomplete="off" dir="auto"></label><p class="pudar" id="bil" role="status"></p><div class="babnota" id="hs"></div>`);
  const tunjuk = q => { const K = q.split(/\s+/).filter(Boolean).map(k => adaArab(k) ? ringkas(k) : k), H = B.map(b => ({ ...b, L: b.L.filter(z => K.every(k => z.cari.includes(k))) })).filter(b => b.L.length), n = H.reduce((s, b) => s + b.L.length, 0);
    $('#bil').textContent = K.length ? (n ? `${n} nota dijumpai` : 'Tidak dijumpai. Cuba perkataan lain, contoh: sifat, kana, hamzah.') : ''; $('#bil').hidden = !K.length;
    $('#hs').innerHTML = H.map((b, i) => `<details class="kad"${K.length || !i ? ' open' : ''}><summary><span>${b.n}</span><span class="pudar">${b.L.length}</span></summary>${barisNota(b.L)}${K.length ? '' : `<div><a class="btn" href="#${T[b.id].kira ? 'topik' : 'belajar'}-${b.id}">${T[b.id].kira ? 'Buka topik' : 'Buka pelajaran'}</a></div>`}</details>`).join(''); };
  $('#cr').oninput = e => tunjuk(e.target.value.trim().toLowerCase()); tunjuk('');
}

// ---------- petikan dan contoh karangan ----------
const barisBaca = (h, a, m, kanan = '') => `<li><a href="${h}"><span class="dua"><span class="ar" lang="ar" dir="rtl">${a}</span><span class="pudar">${m}</span></span>${kanan ? `<span class="pudar">${kanan}</span>` : ''}</a></li>`;
export function baca() {
  lukis(`${balikKe('#laluan', 'Laman utama')}<h1>Baca dan tiru</h1><p>Tekan satu ayat untuk melihat maksudnya. Semuanya ditulis khas untuk app ini.</p>
  <section class="kad"><h2>Petikan kefahaman</h2><ul class="ringkas">${PETIKAN.map(p => barisBaca(`#petikan-${p.id}`, p.tajuk, p.ms)).join('')}</ul></section>
  <section class="kad"><h2>Karangan 40 patah perkataan</h2><ul class="ringkas">${RAJAH.map(r => barisBaca(`#rajah-${r.id}`, r.tajuk, r.ms)).join('')}</ul></section>
  <section class="kad"><h2>Karangan 120 patah perkataan</h2><ul class="ringkas">${KARANGAN.map(k => barisBaca(`#karangan-${k.id}`, k.tajuk, k.ms, FORMAT[k.format].n)).join('')}</ul></section>
  <section class="kad"><h2>Frasa untuk karangan</h2><p class="pudar">Hafal dua daripada setiap kumpulan.</p>${FRASA_KARANGAN.map(f => `<details><summary>${f.n}</summary>${barisKosa(f.isi.map(([a, m]) => ({ a, m })))}</details>`).join('')}</section>`);
}
// Tiga cara membaca: berbaris, tanpa baris seperti buku biasa, dan ayat demi ayat dengan maksudnya.
let rupa = 'baris';
function teksBaca(h, P) {
  const lukisTeks = () => { h.innerHTML = `<div class="pilih" role="group" aria-label="Cara membaca">${[['baris', 'Berbaris'], ['bogel', 'Tanpa baris'], ['maksud', 'Dengan maksud']].map(([k, n]) => `<button type="button" data-rupa="${k}" aria-pressed="${rupa === k}">${n}</button>`).join('')}</div>${P.map(p => `${p.n || p.L.length ? `<div class="baris antara">${p.n ? `<h3>${p.n}</h3>` : '<span></span>'}${sebutan(p.L.map(a => a[0]).join(' '))}</div>` : ''}${rupa === 'maksud' ? `<ul class="contoh">${p.L.map(([a, m, s]) => `<li><span class="ar" lang="ar" dir="rtl">${s ? `<b class="siapa">${s}:</b> ` : ''}${a}</span><span>${m}</span></li>`).join('')}</ul>` : petik(rupa === 'bogel' ? p.L.map(([a, m, s]) => [buang(a), m, s]) : p.L)}`).join('')}${rupa === 'maksud' ? '' : '<p class="pudar kecil">Tekan satu ayat untuk melihat maksudnya.</p>'}`; $$('[data-rupa]', h).forEach(b => { b.onclick = () => { rupa = b.dataset.rupa; lukisTeks(); $(`[data-rupa="${rupa}"]`, h).focus({ preventScroll: true }); }; }); };
  lukisTeks();
}
const kembali = () => { const h = U.sebelum(); return h?.startsWith('#topik-') && T[h.slice(7)] ? balikKe(h, T[h.slice(7)].n) : balikKe('#baca', 'Baca dan tiru'); };
export function petikan(id) {
  const p = PETIKAN.find(p => p.id === id); if (!p) return baca();
  lukis(`${kembali()}<h1><span class="ar" lang="ar" dir="rtl">${p.tajuk}</span></h1><p>${p.ms}</p><section class="kad" id="tk"></section>
  <section class="kad"><h2>Perkataan dalam petikan</h2>${barisKosa(p.kata.map(([a, m]) => ({ a, m })))}</section>
  <section class="kad"><h2>Soalan</h2><p class="pudar">Jawab dalam hati, kemudian buka jawapannya.</p>${p.soal.map(s => `<details><summary><span class="ar" lang="ar" dir="rtl">${s.q}</span></summary><p class="pudar">${s.m}</p>${petik([[s.j, s.mj]])}</details>`).join('')}</section><div><a class="btn utama" href="#latih-faham">Latih kefahaman</a></div>`);
  teksBaca($('#tk'), p.teks.map(L => ({ L })));
}
export function rajah(id) {
  const r = RAJAH.find(r => r.id === id); if (!r) return baca(); const L = ayatRajah(r);
  lukis(`${kembali()}<h1><span class="ar" lang="ar" dir="rtl">${r.tajuk}</span></h1><p>${r.ms}. Contoh ${bilKata(L.map(a => a[0]).join(' '))} patah perkataan.</p><section class="kad">${rajahKarangan(r)}</section><section class="kad" id="tk"></section><div><a class="btn utama" href="#tulis-karang40">Tulis sendiri</a></div>`);
  teksBaca($('#tk'), [{ L }]);
}
export function karangan(id) {
  const k = KARANGAN.find(k => k.id === id); if (!k) return baca(); const f = FORMAT[k.format];
  lukis(`${kembali()}<h1><span class="ar" lang="ar" dir="rtl">${k.tajuk}</span></h1><p>${f.n}: ${k.ms}. Contoh ${bilKata(ayatKarangan(k).map(a => a[0]).join(' '))} patah perkataan.</p><details class="kad"><summary>Apa yang mesti ada dalam ${f.n.toLowerCase()}</summary>${daftar(f.perlu.map(([a, m]) => [A(a), m]))}</details><section class="kad" id="tk"></section><div><a class="btn utama" href="#tulis-karang120">Tulis sendiri</a></div>`);
  teksBaca($('#tk'), k.teks.map(b => ({ n: b.n, L: b.ayat })));
}
// Bahan bacaan yang berkaitan dengan satu topik
export const bahanTopik = id => ({ faham: ['Petikan untuk dibaca', PETIKAN.map(p => [`#petikan-${p.id}`, p.ms])], idea: ['Petikan untuk dibaca', PETIKAN.slice(0, 4).map(p => [`#petikan-${p.id}`, p.ms])], karang40: ['Contoh karangan pendek', RAJAH.map(r => [`#rajah-${r.id}`, r.ms])], karang120: ['Contoh karangan panjang', KARANGAN.map(k => [`#karangan-${k.id}`, k.ms, FORMAT[k.format].n])] }[id]);
