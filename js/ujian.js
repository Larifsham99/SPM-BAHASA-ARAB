// Kertas penuh dan kertas satu bahagian: jawab ikut jam, buka skema, kemudian tanda sendiri jawapan bertulis.
import { kertas as susunKertas, BHG, minitKertas, markahPenuh, petikanKertas, perengganIdea, ditulis, dijawab, semakBaris, hadTulis, markah, jumlah } from './kertas.js';
import { A, banding } from './arab.js';
import { petik } from './bina.js';
import { semakAyat, bilKata } from './ejaan.js';
import { T } from './isi.js';
import { D, simpan, kini, benihBaru, BANK } from './simpan.js';
import { masukSkor, tandaHari } from './skor.js';
import { masukData } from './prestasi.js';
import { borang, teks, LAPOR } from './cadangan.js';
import { pilihan, medan, pasangMedan, letak, hasilSemak } from './jawab.js';
import { CARA, pasangCara } from './latih.js';
import { $, $$, U, HURUF, TUTUP, lukis, balikKe, atasSkrin, kaki, notaSoalan, selamat } from './ui.js';

const objek = x => x && typeof x === 'object' && !Array.isArray(x);
const NAMA = b => b ? BHG[b].n : 'Kertas penuh', TEMPOH = { 150: '2 jam 30 minit', 60: '1 jam' }, tempoh = b => TEMPOH[minitKertas(b)] || `${minitKertas(b)} minit`;
export const ambil = b => { const E = D.k[b]; return objek(E) && Number.isFinite(E.benih) && objek(E.j) && objek(E.t) ? E : null; };
export const masa = s => { s = Math.max(0, Math.round(s)); return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((x, i) => i ? String(x).padStart(2, '0') : x).join(':'); };
const panel = { buka: true, y: 0 }; // petikan kekal di tempat yang sama bila bertukar soalan

// ---------- menu ----------
export function menu() {
  const kata = b => { const E = ambil(b); return !E ? '' : E.buka ? 'Lihat skor' : 'Sambung'; };
  lukis(`<h1>Kertas SPM</h1><p>Ikut format kertas percubaan negeri 2026: ada jam, ada skema. Kalau baru bermula, <a href="#laluan">belajar topik dahulu</a>.</p>
  <section class="kad"><h2>Kertas penuh</h2><p>Tiga bahagian, 100 markah, ${tempoh(0)}. Soalannya disusun baharu setiap kali.</p><div><a class="btn utama" href="#kertas-0">${kata(0) || 'Buka kertas penuh'}</a></div></section>
  <section class="kad"><h2>Satu bahagian sahaja</h2><ul class="ringkas">${[1, 2, 3].map(b => `<li><a href="#kertas-${b}"><span class="dua"><b>${BHG[b].n}</b><span class="pudar">${BHG[b].apa}</span></span><span class="dua"><span>${BHG[b].m} markah</span><span class="pudar">${kata(b) || tempoh(b)}</span></span></a></li>`).join('')}</ul></section>
  <p class="pudar kecil">Susunan dan markahnya ikut 17 kertas percubaan negeri 2026 bagi kod 2361/1. Petikan, soalan dan karangan ditulis khas untuk app ini, bukan salinan kertas sebenar. Ujian lisan belum ada.</p>`);
}
function sedia(b) {
  const L = { 0: ['Bahagian Satu 30 markah, Bahagian Dua 35 markah, Bahagian Tiga 35 markah.', 'Cadangan masa: 45 minit, 45 minit dan 1 jam.', 'Jawab semua. Soalan yang kosong tidak mendapat markah.', 'Karangan terakhir: pilih satu tajuk sahaja.'], 1: ['10 soalan memilih perkataan, 5 ayat, dan 5 contoh wazan dengan ayatnya.', 'Soalan memilih perkataan: seminit satu. Baki masa untuk bina ayat.'], 2: ['Baca petikan sekali, baca soalan, kemudian baca petikan sekali lagi.', 'Soalan (ز) menggunakan perenggan yang lain, bukan petikan utama.'], 3: ['Karangan pertama 40 patah perkataan. Karangan kedua 120 patah perkataan.', 'Rancang isi 5 minit sebelum menulis.'] }[b];
  lukis(`${balikKe('#kertas', 'Kertas')}<h1>${NAMA(b)}</h1><section class="kad"><p>${b ? `${BHG[b].apa}. ` : ''}${markahPenuh(b)} markah, ${tempoh(b)}.</p><ul class="kunci">${L.map(x => `<li>${x}</li>`).join('')}<li>Jawapan bertulis boleh ditaip di sini atau ditulis atas kertas. Selepas skema dibuka, anda menandanya sendiri.</li></ul><p class="pudar">Jam berhenti bila anda keluar, dan jawapan anda disimpan.</p><div><button class="btn utama" id="mula">Mula, jam berjalan</button></div></section>`);
  $('#mula').onclick = () => { D.k[b] = { benih: benihBaru(), mula: kini(), guna: 0, buka: 0, i: 0, j: {}, t: {} }; panel.buka = true; panel.y = 0; simpan(); ujian(b); atasSkrin(); };
}

// ---------- bahagian skrin yang dikongsi ----------
const kod = z => `<div class="kod"><h2>Soalan <span class="ar" lang="ar">(${z.sek})</span> ${z.no}</h2><span class="markah">${z.m} markah</span></div>`;
function bahan(z, X, buka) {
  if (z.bhg !== 2) return ''; const idea = z.cara === 'idea';
  return `<details class="kad" id="ptk"${panel.buka ? ' open' : ''}><summary>${idea ? 'Perenggan untuk soalan idea utama' : `Petikan${buka ? ': ' + X.petikan.ms : ''}`}</summary><div class="skrol" id="skr" tabindex="0" role="region" aria-label="Petikan">${idea ? '' : `<p class="ar besar" lang="ar" dir="rtl">${X.petikan.tajuk}</p>`}${idea ? perengganIdea(X.idea, buka) : petikanKertas(X.petikan, buka)}</div>${buka && !idea ? '<p class="pudar kecil">Tekan satu ayat untuk melihat maksudnya.</p>' : ''}</details>`;
}
const pasangBahan = () => { const p = $('#ptk'), s = $('#skr'); if (!p) return; s.scrollTop = panel.y; p.ontoggle = () => { panel.buka = p.open; if (p.open) s.scrollTop = panel.y; }; s.onscroll = () => { if (p.open) panel.y = s.scrollTop; }; };
// Nombor semua soalan, dikumpulkan ikut bahagian.
function senarai(K, E, i, rupa) {
  const B = [...new Set(K.map(z => z.bhg))];
  return `<div class="nav-kertas">${B.map(b => `<div>${`<h4>${BHG[b].n}</h4>`}<div class="nav40">${K.map((z, n) => z.bhg !== b ? '' : `<button data-i="${n}" class="${rupa(z)}${n === i ? ' kini' : ''}"${n === i ? ' aria-current="true"' : ''} aria-label="${BHG[b].n}, soalan ${z.sek} ${z.no}${{ ada: ', sudah dijawab', bt: ', markah penuh', sl: ', hilang markah', tg: ', belum ditanda' }[rupa(z)] || ''}"><bdi>${z.sek}</bdi> ${z.no}</button>`).join('')}</div></div>`).join('')}</div>`;
}
const kepala = (i, n, kanan) => `<div class="kepala">${TUTUP('#kertas', 'Keluar dari kertas')}<div class="maju" role="progressbar" aria-label="Soalan" aria-valuemin="1" aria-valuemax="${n}" aria-valuenow="${i + 1}"><i style="width:${(i + 1) / n * 100}%"></i></div>${kanan}</div>`;
const tajuk4 = (z, p, dedah) => `<div class="empat" role="group" aria-label="Pilih satu tajuk">${z.tajuk.map((k, i) => dedah && i !== p ? '' : `<button type="button" data-tajuk="${i}" aria-pressed="${i === p}"${dedah ? ' disabled' : ''}><span class="ar" lang="ar" dir="rtl">${k.a}</span>${dedah ? `<small>${k.nf}: ${k.m}</small>` : ''}</button>`).join('')}</div>`;
const duaPilih = (z, j = [], dedah) => `<div class="dua-pilih">${[['Kedudukan', z.nama], ['Tanda', z.tanda]].map(([n, L], s) => `<fieldset><legend>${n}</legend>${L.map((x, i) => `<button type="button" data-s="${s}" data-n="${i}" aria-pressed="${j?.[s] === i}"${dedah ? ' disabled' : ''} class="${dedah ? (i === z.a[s] ? 'betul' : j?.[s] === i ? 'salah' : '') : ''}">${A(x)}</button>`).join('')}</fieldset>`).join('')}</div>`;

// ---------- menjawab ----------
function isian(h, z, E, set) {
  const j = E.j[z.kod], lagi = f => { isian(h, z, E, set); f && $(f, h)?.focus({ preventScroll: true }); };
  if (z.cara === 'pilih') { h.innerHTML = pilihan(z, j ?? null, false); $$('[data-p]', h).forEach(b => { b.onclick = () => { set(+b.dataset.p); lagi(`[data-p="${b.dataset.p}"]`); }; }); return; }
  if (z.cara === 'irab') { h.innerHTML = duaPilih(z, j); $$('[data-s]', h).forEach(b => { b.onclick = () => { const x = [...(E.j[z.kod] || [null, null])]; x[+b.dataset.s] = +b.dataset.n; set(x); lagi(`[data-s="${b.dataset.s}"][data-n="${b.dataset.n}"]`); }; }); return; }
  if (z.cara === 'baris') return letak(h, z, { draf: j, ubah: set });
  if (z.cara === 'kata') { h.innerHTML = medan('Jawapan anda', 'teks', { nilai: j || '', satu: 1, contoh: 'Tekan di sini untuk menaip' }); return pasangMedan(h, (_, t) => set(t)); }
  const d = j || {}, had = z.semak.min >= 40 ? z.semak.min : 0;
  h.innerHTML = `<div class="susun">${z.cara === 'karangan' ? tajuk4(z, d.pilih) : ''}${d.kertas ? `<div class="maklum k"><p>Tulis jawapan ini atas kertas${had ? `, sekurang-kurangnya ${had} patah perkataan` : ''}. Anda menandanya sendiri selepas skema dibuka.</p></div>` : `${z.cara === 'wazan' ? medan('Contoh perkataan', 'kata', { nilai: d.kata || '', satu: 1 }) : ''}${medan({ wazan: 'Ayat yang mengandungi perkataan itu', ayat: 'Ayat anda', jawab: 'Jawapan anda', idea: 'Idea utama' }[z.cara] || 'Karangan anda', 'teks', { nilai: d.teks || '', baris: had ? 8 : 2, had, contoh: 'Tekan di sini untuk menaip' })}`}<div><button type="button" class="btn-teks kecil" data-kertas>${d.kertas ? 'Taip dalam app' : 'Saya tulis atas kertas'}</button></div></div>`;
  $$('[data-tajuk]', h).forEach(b => { b.onclick = () => { set({ ...E.j[z.kod], pilih: +b.dataset.tajuk }); lagi(`[data-tajuk="${b.dataset.tajuk}"]`); }; });
  $('[data-kertas]', h).onclick = () => { set({ ...E.j[z.kod], kertas: d.kertas ? 0 : 1 }); lagi('[data-kertas]'); };
  if (!d.kertas) pasangMedan(h, (n, t) => set({ ...E.j[z.kod], [n]: t }));
}
function menjawab(b, E, X) {
  const { K } = X, z = K[E.i], ada = z => dijawab(z, E.j[z.kod]), rupa = z => ada(z) ? 'ada' : '', bil = () => K.filter(ada).length;
  lukis(`${kepala(E.i, K.length, '<span class="jam" id="jam" role="timer" aria-label="Baki masa"></span>')}<p class="pudar">${BHG[z.bhg].n}: ${BHG[z.bhg].apa}</p>${bahan(z, X, 0)}
  <section class="kad">${kod(z)}<div class="soal">${z.q}</div><div id="jw"></div></section>
  <div class="kawal"><button class="btn" id="pv" ${E.i ? '' : 'disabled'}>Sebelum</button><button class="btn utama" id="nx" ${E.i === K.length - 1 ? 'disabled' : ''}>Seterusnya</button></div>
  <section class="kad"><div class="baris antara"><h3 id="bl">${bil()} / ${K.length} dijawab</h3><button class="btn" id="hn">Siap. Buka skema</button></div><div id="nv">${senarai(K, E, E.i, rupa)}</div></section>`);
  pasangBahan();
  const pergi = i => { tik(); E.i = i; simpan(); ujian(b); atasSkrin(); }, nav = () => $$('[data-i]').forEach(x => { x.onclick = () => pergi(+x.dataset.i); });
  isian($('#jw'), z, E, x => { E.j[z.kod] = x; tandaHari(D.skor, kini()); simpan(); $('#bl').textContent = `${bil()} / ${K.length} dijawab`; $('#nv').innerHTML = senarai(K, E, E.i, rupa); nav(); sah = false; $('#hn').textContent = 'Siap. Buka skema'; });
  nav(); $('#pv').onclick = () => pergi(E.i - 1); $('#nx').onclick = () => pergi(E.i + 1);
  let sah = false; $('#hn').onclick = e => { if (sah) { tik(); return hantar(b, E, X); } sah = true; const n = K.length - bil(); e.target.textContent = n ? `${n} belum dijawab. Buka juga?` : 'Pasti? Jam berhenti'; };
  // Jam hanya berjalan semasa kertas dibuka di skrin.
  let dulu = kini(), kali = 0; const tik = () => { const t = kini(), j = $('#jam'); if (!document.hidden) E.guna = (E.guna || 0) + Math.min(5000, t - dulu); dulu = t; const baki = minitKertas(b) * 60 - E.guna / 1000; if (j) j.textContent = baki > 0 ? masa(baki) : 'Masa tamat'; if (++kali % 5 === 0) simpan(); };
  tik(); U.jam = setInterval(tik, 1000);
}
const catatSkor = (b, E, K) => { const S = jumlah(K, E); if (S.dijawab) masukSkor(D.skor, { id: `p${b}:${E.benih}`, j: b ? `b${b}` : 'kertas', n: NAMA(b), b: S.b, m: S.m, bila: E.buka }); return S; };
function hantar(b, E, X) {
  E.buka = kini(); E.i = -1; panel.buka = true; panel.y = 0;
  for (const z of X.K) if (z.cara === 'pilih' && E.j[z.kod] != null) { const ok = E.j[z.kod] === z.a; masukData(D.data, z.id, z.t, ok); if (!ok) D.salah[z.id] = { tahap: 0, bila: kini() }; }
  catatSkor(b, E, X.K); simpan(); ujian(b); atasSkrin();
}

// ---------- keputusan ----------
const rupaMarkah = E => z => { const { b, belum } = markah(z, E.j[z.kod], E.t[z.kod]); return belum ? 'tg' : b === z.m ? 'bt' : 'sl'; };
const jalur = (b, m) => `<div class="maju" aria-hidden="true"><i style="width:${b / m * 100}%"></i></div>`;
function keputusan(b, E, X) {
  const { K } = X, S = jumlah(K, E), belum = K.findIndex(z => markah(z, E.j[z.kod], E.t[z.kod]).belum), hilang = {};
  for (const z of K) { const r = markah(z, E.j[z.kod], E.t[z.kod]); if (!r.belum && r.b < z.m) hilang[z.t] = (hilang[z.t] || 0) + z.m - r.b; }
  const L = Object.entries(hilang).filter(([t]) => T[t]).sort((x, y) => y[1] - x[1]).slice(0, 5);
  lukis(`${balikKe('#kertas', 'Kertas')}<section class="papan tamat"><h1>${NAMA(b)}</h1><p class="skor">${S.b} / ${S.m}</p><p>${S.belum ? `${S.belum} jawapan bertulis belum anda tanda, jadi markahnya belum masuk.` : 'Semua jawapan sudah ditanda.'} Masa digunakan ${masa((E.guna || 0) / 1000)}.</p><div class="baris"><button class="btn kuning" id="tn">${S.belum ? 'Tanda jawapan saya' : 'Semak jawapan'}</button></div></section>
  ${b ? '' : `<section class="kad"><h2>Ikut bahagian</h2><ul class="pecahan">${[1, 2, 3].map(n => { const s = S.bhg[n]; return `<li><span class="baris antara"><b>${BHG[n].n}</b><span>${s.b} / ${s.m}${s.belum ? ` <span class="pudar">(${s.belum} belum ditanda)</span>` : ''}</span></span>${jalur(s.b, s.m)}</li>`; }).join('')}</ul></section>`}
  ${L.length ? `<section class="kad"><h2>Baiki ini dahulu</h2><ul class="ringkas">${L.map(([t, m]) => `<li><a href="#topik-${t}"><span>${T[t].n}</span><span class="pudar">hilang ${m} markah</span></a></li>`).join('')}</ul></section>` : ''}
  <section class="kad"><h2>Semua soalan</h2>${senarai(K, E, -1, rupaMarkah(E))}<p class="pudar kecil">Hijau: markah penuh. Kuning: belum ditanda. Jingga: ada markah yang hilang.</p></section>
  <div><button class="btn" id="br">Kertas baharu</button></div>`);
  const pergi = i => { E.i = i; simpan(); ujian(b); atasSkrin(); };
  $('#tn').onclick = () => pergi(Math.max(0, belum)); $$('[data-i]').forEach(x => { x.onclick = () => pergi(+x.dataset.i); });
  let sah = 0; $('#br').onclick = e => { if (!sah++) { e.target.textContent = 'Buang kertas ini? Skornya kekal dalam tab Skor'; return; } delete D.k[b]; simpan(); ujian(b); atasSkrin(); };
}

// ---------- semak dan tanda ----------
const rubrik = (z, j, t) => `<div class="rubrik">${z.rubrik.map((r, i) => { const had = hadTulis(z, j, i); return `<fieldset data-r="${i}"><legend>${r.n}</legend>${had < Math.max(...r.aras.flatMap(a => a[0])) ? `<p class="pudar kecil">Karangan ini ${bilKata(j?.teks || '')} patah perkataan, jadi markah kosa kata paling tinggi ${had}.</p>` : ''}${r.aras.map(([M, n, h]) => `<div class="aras${M.length === 1 ? ' satu' : ''}"><div class="cip">${M.map(m => `<button type="button" data-m1="${m}" aria-pressed="${t?.[i] === m}" aria-label="${r.n}: ${m} markah, ${n}"${m > had ? ' disabled' : ''}>${m}</button>`).join('')}</div><div><b>${n}</b><br><span class="pudar">${h}</span></div></div>`).join('')}</fieldset>`; }).join('')}</div>`;
export const teksKarangan = k => k.teks.map(b => `<h4>${b.n}</h4>${petik(b.ayat)}`).join('');
const PENUH = { kata: 'Jawapan', irab: 'I\'rab penuh', baris: 'Baris yang betul' };
function dedah(z, j, t) {
  const r = markah(z, j, t), ada = dijawab(z, j);
  if (!ditulis(z)) {
    const kata = !ada ? 'Kosong.' : r.b === z.m ? 'Betul.' : r.b ? `${r.b} daripada ${z.m} markah.` : 'Belum tepat.';
    return `<div class="maklum ${r.b === z.m ? 'ok' : 'x'}"><h3>${z.cara === 'pilih' && r.b < z.m ? `${ada ? 'Salah' : 'Kosong'}. Jawapan ${HURUF[z.a]}.` : kata}</h3>${z.cara === 'pilih' ? `<ol class="langkah">${z.c.map(k => `<li>${k[1]}</li>`).join('')}</ol>` : `<p>${PENUH[z.cara]}: ${z.jwb}</p>${z.sebab ? `<p>${z.sebab}</p>` : ''}`}</div>${z.longgar && ada && banding(j, z.terima) !== 'betul' ? `<div class="tanda"><label><input type="checkbox" id="lg" ${t ? 'checked' : ''}><span>Jawapan saya juga betul. Kamus atau guru mengesahkannya.</span></label></div>` : ''}${z.ms ? `<p class="maksud"><b>Maksud:</b> ${z.ms}</p>` : ''}${z.cara === 'pilih' ? CARA : ''}${kaki(notaSoalan(z.id, z.t), 0)}`;
  }
  const k = z.cara === 'karangan' ? z.tajuk[j?.pilih] : null;
  return `${!ada ? '<div class="maklum x"><h3>Tiada jawapan.</h3><p>Baca contohnya, kemudian cuba tulis sendiri dalam topik ini.</p></div>' : j.kertas ? '<p class="maklum k">Ambil jawapan yang anda tulis atas kertas, dan bandingkan dengan contoh.</p>' : `<h3>Jawapan anda</h3><div class="tulisan" lang="ar" dir="rtl">${z.cara === 'wazan' ? `${selamat(j.kata || '')}\n` : ''}${selamat(j.teks || '')}</div>${hasilSemak(semakAyat(j.teks || '', { ...z.semak, wazan: z.wazan, kata: j.kata || '' }))}`}
  ${z.petunjuk ? `<p class="maksud"><b>Maksud ${{ ayat: 'frasa', jawab: 'soalan', rajah: 'rajah' }[z.cara]}:</b> ${z.petunjuk}</p>` : ''}
  <h3>Contoh jawapan</h3>${z.cara === 'karangan' ? (k ? `<ul class="kunci">${k.perlu.map(([a, m]) => `<li>${A(a)} ${m}</li>`).join('')}</ul><details${ada ? '' : ' open'}><summary>Baca contoh ${k.nf.toLowerCase()}</summary>${teksKarangan(k)}</details>` : '<p>Pilih tajuk yang anda jawab untuk melihat contohnya.</p>') : `<div>${z.contohKata ? `<p class="ar besar" lang="ar" dir="rtl">${z.contohKata}</p>` : ''}${petik(z.contoh)}</div>`}<p class="pudar kecil">Tekan satu ayat untuk melihat maksudnya. Jawapan lain yang betul juga diterima.</p>
  ${ada ? `<h3>Tanda jawapan anda</h3><div id="rb">${rubrik(z, j, t)}</div><p class="pudar kecil">App tidak dapat menyemak tatabahasa. Kalau ragu, pilih markah yang lebih rendah atau tanya guru.</p>` : ''}`;
}
function menyemak(b, E, X) {
  const { K } = X, z = K[E.i], j = E.j[z.kod], rupa = rupaMarkah(E);
  const jam = () => { const S = jumlah(K, E); return `${S.b} / ${S.m}`; };
  const jawapan = z.cara === 'pilih' ? pilihan(z, j ?? null, true) : z.cara === 'irab' ? duaPilih(z, j, 1) : z.cara === 'karangan' ? tajuk4(z, j?.pilih, j?.pilih != null) : z.cara === 'kata' && dijawab(z, j) ? medan('Jawapan anda', 'teks', { nilai: j, satu: 1, mati: 1, kelas: markah(z, j, E.t[z.kod]).b ? 'betul' : 'salah' }) : '';
  lukis(`${kepala(E.i, K.length, `<span class="jam" id="jm" aria-label="Markah setakat ini">${jam()}</span>`)}<p class="pudar">${BHG[z.bhg].n}: ${BHG[z.bhg].apa}</p>${bahan(z, X, 1)}
  <section class="kad">${kod(z)}<div class="soal">${z.q}</div><div id="jw">${jawapan}</div>${dedah(z, j, E.t[z.kod])}</section>
  <div class="kawal"><button class="btn" id="pv">${E.i ? 'Sebelum' : 'Keputusan'}</button><button class="btn utama" id="nx">${E.i === K.length - 1 ? 'Lihat keputusan' : 'Seterusnya'}</button></div>
  <section class="kad"><div class="baris antara"><h3>Semua soalan</h3><button class="btn" id="kp">Lihat keputusan</button></div><div id="nv">${senarai(K, E, E.i, rupa)}</div></section>${LAPOR}`);
  pasangBahan(); const pergi = i => { E.i = i; simpan(); ujian(b); atasSkrin(); }, nav = () => $$('[data-i]').forEach(x => { x.onclick = () => pergi(+x.dataset.i); });
  const tanda = () => { catatSkor(b, E, K); tandaHari(D.skor, kini()); simpan(); $('#jm').textContent = jam(); $('#nv').innerHTML = senarai(K, E, E.i, rupa); nav(); };
  if (z.cara === 'baris') { if (dijawab(z, j)) letak($('#jw'), z, { p: j, dedah: true, betul: semakBaris(z, j) }); }
  if (z.cara === 'pilih') pasangCara(z, HURUF[z.a]);
  if ($('#lg')) $('#lg').onchange = e => { E.t[z.kod] = e.target.checked ? 1 : 0; tanda(); };
  $$('[data-tajuk]').forEach(x => { x.onclick = () => { E.j[z.kod] = { ...j, pilih: +x.dataset.tajuk }; simpan(); ujian(b); }; });
  const pasangRubrik = () => $$('[data-m1]').forEach(x => { x.onclick = () => { const i = +x.closest('[data-r]').dataset.r, m = +x.dataset.m1, L = z.rubrik.map((_, n) => E.t[z.kod]?.[n] ?? null); L[i] = m; E.t[z.kod] = L; tanda(); $('#rb').innerHTML = rubrik(z, j, L); pasangRubrik(); $(`[data-r="${i}"] [data-m1="${m}"]`).focus({ preventScroll: true }); }; });
  if ($('#rb')) pasangRubrik();
  nav(); $('#pv').onclick = () => pergi(E.i - 1); $('#nx').onclick = () => pergi(E.i === K.length - 1 ? -1 : E.i + 1); $('#kp').onclick = () => pergi(-1);
  borang($('#lapor'), { rujuk: `kertas${b}:${E.benih}:${z.kod}`, bank: BANK, soalan: teks(z.q), pilihan: (z.o || []).map(o => teks(String(o))), jawapan: z.cara === 'pilih' ? HURUF[z.a] : teks(z.jwb || z.contoh?.[0]?.[0] || ''), dipilih: j == null ? null : z.cara === 'pilih' ? HURUF[j] : typeof j === 'string' ? j : j.teks || null });
}
export function ujian(b) {
  b = +b; if (![0, 1, 2, 3].includes(b)) return menu(); const E = ambil(b); if (!E) { U.fokus(false); return sedia(b); }
  const X = susunKertas(E.benih, b); E.i = Math.max(E.buka ? -1 : 0, Math.min(X.K.length - 1, Math.trunc(+E.i) || 0)); U.fokus(!(E.buka && E.i < 0));
  return E.buka ? (E.i < 0 ? keputusan : menyemak)(b, E, X) : menjawab(b, E, X);
}
