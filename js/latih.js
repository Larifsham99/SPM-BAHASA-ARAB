// Latihan: satu soalan satu masa, dengan petunjuk, Tunjuk cara, nota kaki dan maksud ayat.
import { seed } from './kit.js';
import { belah, kemas, banding } from './arab.js';
import { SOALAN, GEN, T, buat, nilai, bertulis, selepasAsas } from './isi.js';
import { cara } from './cara.js';
import { borang, teks, LAPOR } from './cadangan.js';
import { campuran } from './prestasi.js';
import { masukSkor, tandaHari } from './skor.js';
import { D, simpan, kini, benihBaru, catat, tunggu, sesi, separuh, BANK } from './simpan.js';
import { $, $$, isi, U, lukis, kepala, balikKe, HURUF, acak, susah, kaki, notaSoalan, atasSkrin, teksBiasa } from './ui.js';
import { pilihan, pasangJawab, tulis } from './jawab.js';
import { samaHuruf } from './kertas.js';

// Tempat Tunjuk cara. buka() dipanggil sekali bila pelajar mula melihat.
export const CARA = '<div id="cr"><button class="btn cr-buka" id="cb"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7z"/></svg>Tunjuk cara</button></div>';
export const pasangCara = (z, huruf, buka) => { const h = $('#cr'), asal = h.innerHTML, sedia = () => { $('#cb').onclick = () => { buka?.(); cara(h, z, huruf, () => { h.innerHTML = asal; sedia(); $('#cb').focus({ preventScroll: true }); }); }; }; sedia(); };
const hurufJwb = z => z.jenis === 'pilih' ? HURUF[z.a] : '';
const barisBetul = (z, p) => { const L = belah(kemas(p || '')); return z.huruf.map((x, i) => samaHuruf(x, L[i])); };
// Maksud ayat boleh dilihat sebelum menjawab, kecuali bila maksud itu sendiri memberitahu jawapannya.
const BOCOR = /^(akar-|bilangan-teka|fiil-fail|mubtada-cari|ganti-fiil|diri-orang|faham-(tanya|padan)|zharaf-gambar|amr-siapa|mudhari-alat|kana-pilih|adad-jam|alat-(maksud|ayat)|ayat-(tepat|lengkap)|wazan-|pelaku-|masdar-|pasif-|idea-|karang)/;
export const maksudAwal = z => z.m && /[.!?]$/.test(teksBiasa(z.m)) && !BOCOR.test(z.id) && !teksBiasa(z.q).includes(teksBiasa(z.m).slice(0, -1));

function kataTerang(z, p, betul) {
  if (betul) return 'Betul.'; if (z.jenis === 'pilih') return `Salah. Jawapan ${HURUF[z.a]}.`;
  if (z.jenis === 'taip' && banding(p, z.terima) === 'ejaan') return 'Hampir betul. Ejaannya perlu dibaiki. Jawapannya:';
  if (z.jenis === 'baris') { const n = barisBetul(z, p).filter(x => !x).length; return `Belum tepat. ${n} huruf perlu dibaiki. Jawapannya:`; }
  return z.jenis === 'susun' ? 'Susunannya belum tepat. Jawapannya:' : 'Belum tepat. Jawapannya:';
}
export const terang = (z, p, betul) => `<div class="maklum ${betul ? 'ok' : 'x'}" role="status"><h3>${kataTerang(z, p, betul)}</h3>${betul || z.jenis === 'pilih' ? '' : `<div class="${z.panjang ? 'jwb-panjang' : 'besar'}">${z.jwb}</div>`}<ol class="langkah">${z.s.map(s => `<li>${s}</li>`).join('')}</ol></div>${z.m ? `<p class="maksud"><b>Maksud:</b> ${z.m.replace(/^Maksud(nya)?: /, '')}</p>` : ''}${CARA}${kaki(notaSoalan(z.id, z.t), !betul)}`;
// Soalan dilaporkan bersama benihnya, supaya soalan yang sama boleh dijana semula.
export const pasangLapor = (z, rujuk, p) => borang($('#lapor'), { rujuk, bank: BANK, soalan: teks(`${z.f} ${z.q}`), pilihan: (z.o || []).map(o => teks(String(o))), jawapan: z.o ? HURUF[z.a] : teks(z.jwb), dipilih: p == null ? null : z.o ? HURUF[p] : typeof p === 'string' ? p : Array.isArray(p) ? p.join(' / ') : null });

// S: keadaan latihan yang disimpan. ambil(S) memulangkan jenis soalan seterusnya; S.x milik latihan itu sendiri.
function latih(tajuk, balik, ambil, jumlah, { ulang, bantu, x } = {}) {
  const alamat = location.hash, ada = sesi(alamat), S = ada || (D.sesi[alamat] = { tajuk, i: 0, betul: 0, sendiri: 0, jumlah, x }); let z, g; jumlah = S.jumlah;
  const jaga = () => { S.bila = kini(); simpan(); };
  const bina = () => { g = GEN[S.id]; seed(S.benih); z = buat(g); };
  const soal = () => { if (S.i === jumlah) return tamat(); S.id = ambil(S).id; Object.assign(S, { benih: benihBaru(), tolong: bantu ? 1 : 0, dibantu: false, dijawab: null, draf: null }); jaga(); bina(); tunjuk(); };
  const lagi = () => { S.i++; soal(); atasSkrin(); };
  // Lukis soalan semasa ikut keadaannya. Dipanggil juga bila pelajar masuk semula ke latihan separuh jalan.
  const tunjuk = () => {
    const p = S.dijawab, dedah = p != null, betul = dedah && nilai(z, p), M = !dedah && maksudAwal(z), P = z.s.slice(0, -1);
    lukis(`${kepala(balik, 'Keluar dari latihan', S.i, jumlah)}<p class="pudar">${tajuk}</p>
    <section class="kad">${z.f}<div class="soal">${z.q}</div>${M && bantu ? `<p class="maksud"><b>Maksud:</b> ${z.m}</p>` : ''}${dedah || /^sinonim-|^alat-(maksud|taip)|^jenis-/.test(z.id) ? '' : susah(z.q, z.jwb, z.id !== 'ayat-tepat')}<div id="jw">${z.jenis === 'pilih' ? pilihan(z, p, dedah) : ''}</div>
    ${dedah ? '' : `<div class="tolong"><ol class="langkah" id="pt"></ol><div class="bar-alat">${P.length ? '<button class="btn kecil" id="bp">Beri petunjuk</button>' : ''}${M && !bantu ? '<button class="btn kecil" id="mk">Maksud ayat</button>' : ''}</div></div>${CARA}${kaki(notaSoalan(g.id, g.t))}`}</section>
    ${dedah ? `${terang(z, p, betul)}${betul && S.dibantu ? '<p class="pudar">Betul dengan bantuan. Guli masuk bila anda menjawab sendiri.</p>' : ''}<div class="kawal"><button class="btn utama" id="nx">${S.i + 1 === jumlah ? 'Lihat skor' : 'Soalan seterusnya'}</button></div>${LAPOR}` : ''}`);
    if (z.jenis !== 'pilih') pasangJawab($('#jw'), z, { p, draf: S.draf, dedah, betul: dedah && z.jenis === 'baris' ? barisBetul(z, p) : null, ubah: d => { S.draf = d; jaga(); }, hantar: jawab });
    if (dedah) { pasangCara(z, hurufJwb(z)); pasangLapor(z, `${g.id}:${S.benih}`, p); $('#nx').onclick = lagi; return; }
    $$('[data-p]').forEach(b => { b.onclick = () => jawab(+b.dataset.p); });
    const bantuan = () => { S.dibantu = true; jaga(); };
    const buka = () => { if (S.tolong && !bantu) bantuan(); if (bantu) S.dibantu = true; $('#pt').innerHTML = P.slice(0, S.tolong).map(s => `<li>${s}</li>`).join(''); if (S.tolong >= P.length) $('#bp')?.remove(); else if (S.tolong) $('#bp').textContent = 'Petunjuk lagi'; };
    pasangCara(z, hurufJwb(z), bantuan);
    if ($('#nk')) $('#nk').ontoggle = e => { if (e.target.open) bantuan(); };
    if ($('#mk')) $('#mk').onclick = e => { const m = document.createElement('p'); m.className = 'maksud'; m.innerHTML = `<b>Maksud:</b> ${z.m}`; $('.soal').after(m); e.target.remove(); };
    if (P.length) { if ($('#bp')) $('#bp').onclick = () => { S.tolong++; buka(); ($('#bp') || isi).focus({ preventScroll: true }); }; buka(); }
  };
  // Betul dengan petunjuk tidak dikira sebagai kuat. Salah semasa dibantu pun tidak dihukum.
  const jawab = p => { const ok = nilai(z, p); S.betul += ok; S.sendiri += ok && !S.dibantu; tandaHari(D.skor, kini()); if (!S.dibantu || (!ok && !bantu)) catat(g.id, ok, ulang); S.akhir = ok && !S.dibantu; S.dijawab = p; jaga(); tunjuk(); $('#nx').focus({ preventScroll: true }); $('.maklum').scrollIntoView({ block: 'nearest' }); };
  const tamat = () => {
    delete D.sesi[alamat]; if (!bantu) masukSkor(D.skor, { id: `l:${kini()}`, j: 'latih', n: tajuk, b: S.sendiri, m: jumlah, bila: kini() }); simpan();
    const betul = S.betul, n = tunggu().length, id = balik.split('-')[1], kuat = betul >= jumlah * .7, adaTulis = id && SOALAN.some(q => q.t === id && bertulis(q)), lanjut = selepasAsas(id);
    const kata = bantu ? (kuat ? 'Bagus. Sekarang cuba tanpa bantuan.' : 'Tidak mengapa, itu biasa. Baca pelajaran sekali lagi, kemudian cuba semula.') : betul === jumlah ? 'Semua betul.' : kuat ? 'Bagus. Betulkan yang salah, kemudian teruskan.' : 'Belum kuat lagi, dan itu biasa. Baca pelajaran semula, kemudian cuba lagi.';
    const B = [...(id && !kuat ? [['#belajar-' + id, 'Baca pelajaran']] : []), ...(id && bantu ? [['#latih-' + id, 'Buat 8 soalan']] : []), ...(adaTulis && kuat && !bantu ? [['#tulis-' + id, 'Tulis sendiri']] : []), ...(lanjut ? [[lanjut.h, lanjut.b]] : []), ...(n && !bantu ? [['#ulang', 'Ulang yang salah']] : []), ...(lanjut ? [] : [['#prestasi', 'Lihat prestasi']]), ['#laluan', 'Laman utama']].filter(z => z[0] !== location.hash);
    lukis(`<section class="papan tamat"><h1>${tajuk}</h1><p class="skor">${betul} / ${jumlah}</p><p>${kata}</p>${!bantu && S.sendiri < betul ? `<p>${S.sendiri} dijawab tanpa bantuan. Itu yang masuk ke tab Skor.</p>` : ''}<div class="baris">${B.map(([h, t], i) => `<a class="btn ${i ? 'jernih' : 'kuning'}" ${h === '#laluan' ? 'data-balik' : ''} href="${h}">${t}</a>`).join('')}<button class="btn jernih" id="lg">Buat lagi</button></div></section>`); $('#lg').onclick = () => { U.pandu(); atasSkrin(); };
  };
  if (ada) { bina(); tunjuk(); } else soal();
}
const jenisTopik = id => SOALAN.filter(g => g.t === id && !bertulis(g));
export function cubaTopik(id) {
  const t = T[id]; if (!t?.kira) return U.laluan(); const G = jenisTopik(id), d = Math.min(...G.map(g => g.d));
  latih(t.n, '#topik-' + id, S => GEN[S.x.L[S.i % S.x.L.length]], 3, { bantu: true, x: { L: acak(G.filter(g => g.d === d)).map(g => g.id) } });
}
export function latihTopik(id) {
  const t = T[id], G = jenisTopik(id); if (!G.length) return U.laluan();
  latih(t.n, '#topik-' + id, S => {
    const x = S.x; if (S.i) { if (S.akhir) { if (++x.run >= 2) { x.d = Math.min(3, x.d + 1); x.run = 0; } } else { x.d = Math.max(1, x.d - 1); x.run = 0; } }
    const d = x.d; let P = G.filter(g => g.d === d); for (let k = 1; !P.length && k < 3; k++) P = G.filter(g => Math.abs(g.d - d) === k);
    // Jenis yang sudah keluar ditangguhkan, supaya lapan soalan tidak berulang bentuk yang sama.
    x.guna ||= {}; const sedikit = Math.min(...(P.filter(g => g.id !== S.id).length ? P.filter(g => g.id !== S.id) : G.filter(g => g.id !== S.id)).map(g => x.guna[g.id] || 0)), Q = (P.filter(g => g.id !== S.id).length ? P : G).filter(g => g.id !== S.id && (x.guna[g.id] || 0) === sedikit);
    const g = Q[Math.floor(Math.random() * Q.length)] || G[0]; x.guna[g.id] = (x.guna[g.id] || 0) + 1; return g;
  }, t.kira ? 8 : 5, { x: { d: 1, run: 0, guna: {} } });
}
// Senarai soalan dipilih pada mula latihan. Kalau belum ada jawapan, pilih semula ikut keadaan terkini.
const senaraiSesi = (h, pilih) => { if (!separuh(h)) delete D.sesi[h]; return D.sesi[h]?.x.L || pilih(); };
export function ulang() {
  const L = senaraiSesi('#ulang', () => tunggu().slice(0, 10));
  if (!L.length) return lukis(`${balikKe('#laluan', 'Laman utama')}<h1>Tiada yang perlu diulang.</h1><p>Soalan yang salah akan datang semula selepas 1, 3 dan 7 hari.</p><div><a class="btn utama" data-balik href="#laluan">Pilih topik</a></div>`);
  latih('Ulang yang salah', '#laluan', S => GEN[S.x.L[S.i]], L.length, { ulang: true, x: { L } });
}
export function campur() {
  const L = senaraiSesi('#campur', () => campuran(D));
  if (!L.length) return lukis(`${balikKe('#laluan', 'Laman utama')}<h1>Belum ada topik untuk dilatih.</h1><p>Siapkan pelajaran satu topik dahulu, di luar Asas. Selepas itu soalannya keluar di sini.</p><div><a class="btn utama" data-balik href="#laluan">Pilih topik</a></div>`);
  latih('Latihan campuran', '#laluan', S => GEN[S.x.L[S.i]], L.length, { x: { L } });
}

// ---------- tulis sendiri: satu tugasan satu masa, ditanda sendiri dengan contoh ----------
export function tulisTopik(id) {
  const g = SOALAN.find(q => q.t === id && bertulis(q)); if (!g) return U.laluan(); const t = T[id];
  const E = D.draf[id]?.benih ? D.draf[id] : (D.draf[id] = { benih: benihBaru(), d: null }); seed(E.benih); const z = buat(g);
  const baharu = () => { delete D.draf[id]; simpan(); tulisTopik(id); atasSkrin(); };
  lukis(`${balikKe('#topik-' + id, t.n)}<h1>${g.n}</h1><section class="kad"><div class="soal">${z.q}</div>${susah(z.q)}${CARA}</section><section class="kad" id="jw"></section><div><button class="btn-teks" id="ln">Tukar soalan</button></div>${LAPOR}`);
  pasangCara(z, ''); pasangLapor(z, `${g.id}:${E.benih}`, null);
  tulis($('#jw'), z, { draf: E.d, siap: 'Simpan', ubah: d => { E.d = d; simpan(); }, hantar: d => {
    const n = d.tanda.filter(Boolean).length; D.tulis[id] = (D.tulis[id] || 0) + 1; tandaHari(D.skor, kini()); delete D.draf[id]; simpan();
    lukis(`<section class="papan tamat"><h1>${g.n}</h1><p class="skor">${n} / ${z.tanda.length}</p><p>${n === z.tanda.length ? 'Semua syarat dipenuhi. Kalau boleh, tunjukkan tulisan ini kepada guru anda.' : 'Bagus kerana jujur. Baiki yang belum bertanda, kemudian cuba soalan lain.'}</p><p>${D.tulis[id]} kali anda sudah menulis untuk topik ini.</p><div class="baris"><button class="btn kuning" id="lg">Tulis lagi</button><a class="btn jernih" data-balik href="#topik-${id}">${t.n}</a></div></section>`); $('#lg').onclick = baharu; atasSkrin();
  } });
  let sah = !E.d?.teks; $('#ln').onclick = e => { if (sah) return baharu(); sah = true; e.target.textContent = 'Tulisan ini akan dibuang. Tukar juga?'; };
}
