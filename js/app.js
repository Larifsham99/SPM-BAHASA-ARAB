import { seed, rnd } from './kit.js';
import { adaArab } from './arab.js';
import { PRA, TOPIK, T, SOALAN, buat, bertulis, selepasAsas } from './isi.js';
import { jejak } from './jejak.js';
import { TAHAP, analisis, dipelajari } from './prestasi.js';
import { MATA, terbaik, berturut, tarikhPendek } from './skor.js';
import { mula as mulaMuat } from './muat.js';
import { borang, mula as mulaCadangan } from './cadangan.js';
import { mula as mulaSuara, diam } from './suara.js';
import { D, simpan, kini, benihBaru, rekod, betulT, kuasai, dahBelajar, tunggu, separuh, baki } from './simpan.js';
import { $, $$, isi, U, lukis, balikKe, TUTUP, TANDA, lubang, acak, daftar, barisNota, susah, atasSkrin, bukaMaksud, teksBiasa } from './ui.js';
import { CARA, pasangCara, cubaTopik, latihTopik, ulang, campur, tulisTopik } from './latih.js';
import { menu, ujian } from './ujian.js';
import { kamus, imbas, nota, baca, petikan, rajah, karangan, bahanTopik } from './pustaka.js';

const PR = Object.fromEntries(PRA.map(t => [t.id, t]));
const PERINGKAT = [['Asas', 'Belum pernah faham Bahasa Arab? Mula di sini.'], ['Topik senang', 'Markah yang paling mudah dikutip.'], ['Topik sederhana', 'Untuk mendapat kredit.'], ['Topik susah sedikit', 'Untuk mengejar A.']];
const peringkat = p => p ? TOPIK.filter(t => t.aras === p) : PRA, siapT = (p, t) => p ? kuasai(t.id) : dahBelajar(t.id);

// ---------- sambung semula ----------
function sambungan() {
  const B = Object.entries(D.kad).filter(([id, k]) => k > 0 && T[id]).map(([id, k]) => ({ h: '#belajar-' + id, a: 'Belajar', b: 'Sambung belajar', n: T[id].n, d: `Kad ${Math.min(k + 1, T[id].kad.length)} daripada ${T[id].kad.length}`, bila: D.bila[id] || 0 }));
  const L = Object.keys(D.sesi).filter(separuh).map(h => { const s = D.sesi[h]; return { h, a: 'Latihan', b: 'Sambung latihan', n: s.tajuk, d: `Soalan ${s.i + 1} daripada ${s.jumlah}`, bila: s.bila }; });
  return [B, L].map(z => z.sort((x, y) => y.bila - x.bila)[0]).filter(Boolean).sort((x, y) => y.bila - x.bila);
}
const kadSambung = (S, utama) => S.length ? `<section class="${utama ? 'papan' : 'kad'} sambung"><${utama ? 'h1' : 'h2'}>Sambung semula</${utama ? 'h1' : 'h2'}><ul>${S.map((z, i) => `<li><div><b>${z.a}: ${z.n}</b><span>${z.d}</span></div><div class="baris"><a class="btn ${i ? (utama ? 'jernih' : '') : utama ? 'kuning' : 'utama'}" href="${z.h}">${z.b}</a><button class="btn-teks" data-semula="${z.h}" aria-label="Mula semula ${z.a.toLowerCase()} ${z.n}">Mula semula</button></div></li>`).join('')}</ul></section>` : '';
const pasangSambung = () => $$('[data-semula]').forEach(b => { b.onclick = () => { const h = b.dataset.semula; if (h.startsWith('#belajar-')) delete D.kad[h.slice(9)]; else delete D.sesi[h]; simpan(); location.hash = h; }; });

// ---------- laman utama ----------
// Pembuka untuk pelajar baharu: huruf yang sama, tiga baris, tiga maksud.
const TIGA = [['كَتَبَ', 'dia telah menulis'], ['كُتُبٌ', 'buku-buku'], ['كُتِبَ', 'telah ditulis']];
const pembuka = t => `<section class="papan wira"><h1>Belajar Bahasa Arab dari kosong.</h1><div class="pentas"><span class="kata3" id="k3" lang="ar" dir="rtl" data-b="كتب">${TIGA[0][0]}</span><p class="erti3" id="e3" role="status">${TIGA[0][1]}</p><div class="guli3" role="group" aria-label="Tukar barisnya">${TIGA.map(([a, m], i) => `<button type="button" data-tiga="${i}" aria-pressed="${!i}" aria-label="${m}"><span class="ar" lang="ar" dir="rtl" aria-hidden="true">${a}</span></button>`).join('')}</div></div><p>Tekan ketiga-tiga guli. Hurufnya sama, barisnya sahaja yang berubah. Itulah yang anda akan belajar di sini, satu kad satu idea.</p><div class="baris"><a class="btn kuning" href="#belajar-${t.id}">Mula belajar</a><button class="btn jernih" id="langkau">Langkau asas</button></div></section>`;
function laluan() {
  const P = [0, 1, 2, 3].filter(p => p <= D.sasar), b = baki(), u = tunggu().length, baru = !Object.keys(D.blj).length && !Object.keys(D.jwb).length && !D.langkau;
  const langkau = D.langkau || (Object.keys(D.jwb).length && !Object.keys(D.blj).length);
  const p = P.find(p => !(p === 0 && langkau) && peringkat(p).some(t => !siapT(p, t))), t = p != null && peringkat(p).find(t => !siapT(p, t));
  const lagi = P.filter(p => p).flatMap(peringkat).filter(t => !kuasai(t.id)).length;
  const rentak = b > 0 && lagi ? `${b} hari lagi ke peperiksaan. Siapkan ${Math.max(1, Math.ceil(lagi / Math.max(1, b - 14)))} topik sehari.` : b === 0 ? 'Hari ini peperiksaan. Baca Nota, tarik nafas, kemudian pergi.' : b < 0 ? 'Tarikh peperiksaan sudah lepas. Tukar tarikhnya di bawah.' : '';
  const buat = t && (p === 0 || !dahBelajar(t.id) ? [`#belajar-${t.id}`, D.kad[t.id] ? 'Sambung belajar' : 'Belajar sekarang'] : [`#latih-${t.id}`, separuh('#latih-' + t.id) ? 'Sambung latihan' : 'Buat 8 soalan']);
  const S = sambungan(), sama = t && S.some(z => z.h === buat[0]), tahu = dipelajari(D), lemah = analisis(D.data).filter(z => z.tahap === 'lemah').slice(0, 3); // sama: langkah seterusnya memang yang perlu disambung
  lukis(`${kadSambung(S, sama)}${sama ? '' : baru && t ? pembuka(t) : `<section class="papan">${t ? `<p class="ar tajuk-ar" lang="ar" dir="rtl">${t.ar}</p><h1>${t.n}</h1><p>${t.apa}.</p>
    <div class="baris"><a class="btn kuning" href="${buat[0]}">${buat[1]}</a>${p === 0 ? '<button class="btn jernih" id="langkau">Langkau asas</button>' : `<a class="btn jernih" href="#topik-${t.id}">Buka topik</a>`}</div>
    <div class="deret" role="img" aria-label="${PERINGKAT[p][0]}: ${peringkat(p).filter(t => siapT(p, t)).length} daripada ${peringkat(p).length} siap">${peringkat(p).map((q, i) => `<span class="${q === t ? 'kini' : ''}">${lubang(betulT(q.id), siapT(p, q), p ? 0 : i + 1)}</span>`).join('')}</div>`
    : '<h1>Semua topik kuat.</h1><p>Sekarang cuba kertas penuh, dengan jam.</p><div class="baris"><a class="btn kuning" href="#kertas">Pilih kertas</a></div>'}</section>`}
  ${rentak ? `<p class="rentak">${rentak}</p>` : ''}
  ${u ? `<section class="kad ulangk"><div><h3>${u} jenis soalan yang salah menunggu anda</h3><p class="pudar">Cuba lagi. Perkataan lain, cara yang sama.</p></div><a class="btn" href="#ulang">Ulang</a></section>` : ''}
  ${tahu.length ? `<section class="kad"><div><h3>Latihan daripada yang sudah dipelajari</h3><p class="pudar">Soalan bercampur daripada ${tahu.length} topik anda. Yang selalu silap keluar lebih kerap.</p></div>${lemah.length ? `<p><b>Kena banyak dilatih:</b> ${lemah.map(z => z.t.n).join('; ')}.</p>` : ''}<div class="baris"><a class="btn utama" href="#campur">${separuh('#campur') ? 'Sambung latihan campuran' : 'Mula latihan campuran'}</a><a class="btn" href="#prestasi">Lihat prestasi</a></div></section>` : ''}
  ${P.map(p => { const L = peringkat(p); return `<section class="per"><div class="baris antara"><h2>${PERINGKAT[p][0]}</h2><span class="pudar">${L.filter(t => siapT(p, t)).length} / ${L.length} siap</span></div><p class="pudar">${PERINGKAT[p][1]}</p>
  <ul class="senarai">${L.map((t, i) => { const s = siapT(p, t), g = p ? betulT(t.id) : 0; return `<li><a href="#${p || s ? 'topik' : 'belajar'}-${t.id}">${lubang(g, s, p ? 0 : i + 1)}<span><b>${t.n}</b><span class="pudar">${t.apa}</span><span class="status">${s ? 'Siap' : p && rekod(t.id).length ? `${g} betul daripada ${rekod(t.id).length}` : p && dahBelajar(t.id) ? 'Sudah belajar. Cuba latihan' : ''}</span></span></a></li>`; }).join('')}</ul></section>`; }).join('')}
  <p class="pudar">Setiap jawapan betul, sebiji guli masuk lubang. 8 daripada 10 betul, topik itu siap.</p>
  <section class="kad"><h2>Hafal dan baca</h2><ul class="ringkas"><li><a href="#kamus"><span class="dua"><b>Hafal kosa kata</b><span class="pudar">14 tema, 10 perkataan sehari</span></span></a></li><li><a href="#baca"><span class="dua"><b>Petikan dan contoh karangan</b><span class="pudar">Tekan satu ayat untuk melihat maksudnya</span></span></a></li></ul></section>
  <details class="kad" id="tetapan"><summary>Sasaran dan tarikh peperiksaan</summary><div class="tetap"><div class="lab"><span id="ls">Sasaran</span><div class="pilih" role="group" aria-labelledby="ls">${['Lulus', 'Kredit', 'A'].map((n, i) => `<button data-sasar="${i + 1}" aria-pressed="${D.sasar === i + 1}">${n}</button>`).join('')}</div></div><label>Tarikh kertas Bahasa Arab<input type="date" id="tarikh" value="${D.tarikh}"></label></div><p class="pudar kecil">Sasaran menentukan topik yang dipaparkan.</p></details>
  <p class="pudar kecil">Bahasa Arab KSSM, kod 2361. Susunan topik ikut semakan 17 kertas percubaan negeri 2026. Soalan dijana oleh app, bukan salinan kertas sebenar. Ini versi demo: kalau ada yang silap, sila <a href="#cadangan">beritahu kami</a>. Kemajuan disimpan dalam peranti ini sahaja.</p>`);
  pasangSambung();
  const semula = f => { simpan(); laluan(); $('#tetapan').open = true; $(f).focus(); };
  if ($('#langkau')) $('#langkau').onclick = () => { D.langkau = 1; simpan(); laluan(); atasSkrin(); };
  $$('[data-tiga]').forEach(x => { x.onclick = () => { const [a, m] = TIGA[+x.dataset.tiga]; $('#k3').textContent = a; $('#e3').textContent = m; $$('[data-tiga]').forEach(y => y.setAttribute('aria-pressed', y === x)); }; });
  $$('[data-sasar]').forEach(x => { x.onclick = () => { D.sasar = +x.dataset.sasar; semula(`[data-sasar="${D.sasar}"]`); }; });
  $('#tarikh').onchange = e => { D.tarikh = e.target.value; semula('#tarikh'); };
}

// ---------- pelajaran: satu kad, satu idea ----------
function belajar(id) {
  const t = T[id]; if (!t) return laluan(); const K = t.kad, asas = !!PR[id]; let i = Math.max(0, Math.min(Math.trunc(+D.kad[id]) || 0, K.length - 1));
  const pergi = d => { i += d; if (i) { D.kad[id] = i; D.bila[id] = kini(); } else { delete D.kad[id]; delete D.bila[id]; } simpan(); i === K.length ? tamat() : kad(); atasSkrin(); };
  const kad = () => {
    const z = K[i], soal = !!z.o, arab = soal && z.o.every(o => adaArab(o) && !/[A-Za-z]/.test(teksBiasa(o)));
    lukis(`<div class="kepala">${TUTUP(asas ? '#laluan' : '#topik-' + id, 'Keluar dari pelajaran')}<div class="maju" role="progressbar" aria-label="Kemajuan pelajaran" aria-valuemin="0" aria-valuemax="${K.length}" aria-valuenow="${i}"><i style="width:${i / K.length * 100}%"></i></div></div><p class="pudar">${t.n}</p>
    <section class="kad ajar">${soal ? `<h2>Cuba jawab</h2>${z.r ? `<div class="rupa">${z.r}</div>` : ''}<div class="soal">${z.q}</div><div class="jaw">${acak(z.o.map((o, j) => [o, j])).map(([o, j]) => `<button data-j="${j}"${arab ? ' class="rtl"' : ''}><span>${o}</span></button>`).join('')}</div><div id="kata" role="status"></div>` : `<h1>${z.t}</h1><div class="huraian">${z.h}</div>${z.r ? `<div class="rupa">${z.r}</div>` : ''}`}</section>
    <div class="kawal">${i ? '<button class="btn" id="pv">Kad sebelum</button>' : ''}<button class="btn utama" id="nx" ${soal ? 'hidden' : ''}>${soal ? 'Teruskan' : 'Faham, teruskan'}</button></div>`);
    if (i) $('#pv').onclick = () => pergi(-1);
    $('#nx').onclick = () => pergi(1);
    $$('[data-j]').forEach(b => { b.onclick = () => {
      if (+b.dataset.j) { b.disabled = true; b.classList.add('salah'); $('#kata').innerHTML = '<div class="maklum x"><p><b>Belum tepat.</b> Cuba pilihan lain. Tekan Kad sebelum untuk membaca semula.</p></div>'; return; }
      $$('[data-j]').forEach(q => { q.disabled = true; }); b.classList.add('betul');
      $('#kata').innerHTML = `<div class="maklum ok"><p><b>Betul.</b> ${z.k}</p></div>`; $('#nx').hidden = false; $('#nx').focus({ preventScroll: true }); $('#nx').scrollIntoView({ block: 'nearest' });
    }; });
  };
  const tamat = () => {
    D.blj[id] = 1; delete D.kad[id]; delete D.bila[id]; simpan(); const lagi = selepasAsas(id);
    lukis(`<section class="papan tamat">${lubang(0, true)}<h1>Siap: ${t.n}</h1><p>${lagi ? `Kukuhkan dengan 5 soalan pendek. ${lagi.d}` : 'Anda sudah faham ideanya. Sekarang cuba 3 soalan mudah, petunjuknya disediakan.'}</p><div class="baris">${lagi ? `<a class="btn kuning" href="#latih-${id}">Buat 5 soalan</a><a class="btn jernih" href="${lagi.h}">${lagi.b}</a>` : `<a class="btn kuning" href="#cuba-${id}">Cuba 3 soalan</a>`}<a class="btn jernih" data-balik href="#laluan">Laman utama</a></div></section>
    <section class="kad"><h2>Perkataan baharu</h2>${daftar(t.kamus)}</section>
    <details class="kad"${asas ? ' open' : ''}><summary>Nota kaki untuk diingat</summary>${barisNota(t.nota)}</details>`);
  };
  kad();
}

// ---------- topik ----------
const DI = { a1: 'memilih atau membetulkan perkataan', a2: 'membina ayat', a3: 'memberi contoh wazan', d: 'mengeluarkan perkataan daripada petikan' };
const kerap = t => { if (t.tetap) return `Dalam setiap kertas: ${t.tetap}.`; const L = Object.entries(t.kira).map(([k, n]) => `${n} kali ${DI[k]}`), n = Object.values(t.kira).reduce((a, b) => a + b, 0); return `Dalam 17 kertas percubaan negeri 2026 yang disemak, topik ini keluar ${n} kali${L.length > 1 ? `: ${L.slice(0, -1).join(', ')} dan ${L.at(-1)}` : `, ${L[0].replace(/^\d+ kali /, 'dalam soalan ')}`}.`; };
function topik(id) {
  const t = T[id]; if (!t) return laluan(); const asas = !!PR[id], b = dahBelajar(id), r = rekod(id), siap = kuasai(id), tls = SOALAN.find(g => g.t === id && bertulis(g)), bahan = bahanTopik(id);
  const sambung = h => { const s = separuh(`#${h}-${id}`); return s && `Sambung di soalan ${s.i + 1} daripada ${s.jumlah}`; };
  const L = [['belajar', 'Belajar', D.kad[id] ? `Sambung di kad ${D.kad[id] + 1} daripada ${t.kad.length}` : `${t.kad.length} kad pendek, mula dari kosong`, b], ...(asas ? [] : [['cuba', 'Cuba dengan bantuan', sambung('cuba') || '3 soalan mudah, petunjuknya terus dibuka', b && r.length > 0]]), ['latih', 'Latihan', sambung('latih') || (siap ? 'Topik ini sudah siap. Boleh diulang bila-bila masa' : r.length ? `${betulT(id)} betul daripada ${r.length} jawapan terakhir` : asas ? '5 soalan pendek' : '8 soalan, semakin lama semakin susah'), siap], ...(tls ? [['tulis', 'Tulis sendiri', D.draf[id]?.d?.teks ? 'Sambung tulisan anda' : D.tulis[id] ? `${D.tulis[id]} kali sudah menulis` : 'Tulis, bandingkan dengan contoh, kemudian tanda sendiri', D.tulis[id] > 0]] : [])], kini = L.findIndex(z => !z[3]);
  lukis(`${balikKe('#laluan', 'Laman utama')}<div class="tajuk">${lubang(betulT(id), asas ? b : siap, asas ? PRA.indexOf(t) + 1 : 0)}<div><p class="ar nama-ar" lang="ar" dir="rtl">${t.ar}</p><h1>${t.n}</h1><p class="pudar">${t.apa}</p></div></div>
  <ol class="tangga">${L.map(([h, n, d, s], i) => `<li class="${i === kini ? 'kini' : ''}"><a href="#${h}-${id}"><span class="no">${s ? TANDA : i + 1}</span><span><b>${n}</b><span>${d}${s ? '<span class="sr">. Siap</span>' : ''}</span></span></a></li>`).join('')}</ol>
  <section class="kad" id="ct"></section>
  <section class="kad"><h2>Nota ringkas</h2><ul class="kunci">${t.kunci.map(k => `<li>${k}</li>`).join('')}</ul><p class="jerat"><b>Awas.</b> ${t.jerat}</p>${t.corak ? `<h3>Corak ayat</h3><ul class="corak">${t.corak.map(([h, n]) => `<li>${h}<span>${n}</span></li>`).join('')}</ul>` : ''}</section>
  ${bahan ? `<details class="kad"><summary>${bahan[0]}</summary><ul class="ringkas">${bahan[1].map(([h, n, k]) => `<li><a href="${h}"><span>${n}</span>${k ? `<span class="pudar">${k}</span>` : ''}</a></li>`).join('')}</ul></details>` : ''}
  ${id === 'sinonim' ? '<section class="kad"><h2>Hafal kosa kata</h2><p>Lebih banyak perkataan yang anda tahu, lebih mudah topik ini.</p><div><a class="btn" href="#kamus">Pilih tema</a></div></section>' : ''}
  <details class="kad"><summary>Nota kaki: ${t.nota.length} hukum dengan contoh</summary>${barisNota(t.nota)}</details>
  <details class="kad"><summary>Perkataan dalam topik ini</summary>${daftar(t.kamus)}</details>
  ${asas ? '' : `<p class="pudar kecil">${kerap(t)}</p>`}`);
  const G = SOALAN.filter(g => g.t === id && !bertulis(g)), d = Math.min(...G.map(g => g.d)), M = G.filter(g => g.d === d);
  const contoh = () => { seed(benihBaru()); const z = buat(M[Math.floor(rnd() * M.length)]);
    $('#ct').innerHTML = `<h2>Contoh soalan</h2>${z.f}<div class="soal">${z.q}</div>${susah(z.q)}${CARA}<div><button class="btn" id="cl">Contoh lain</button></div>`;
    pasangCara(z); $('#cl').onclick = () => { contoh(); $('#cb').focus(); }; };
  contoh();
}

// ---------- prestasi ----------
function prestasi() {
  const d = D.data, L = analisis(d), P = L.filter(z => z.tahap === 'lemah' || z.tahap === 'hampir'), utama = P.slice(0, 3), ada = L.filter(z => z.j), belum = dipelajari(D).filter(t => !d.t[t.id]?.length);
  const per = z => `${z.b} betul daripada ${z.j} jawapan terakhir`, jalur = z => `<div class="maju" aria-hidden="true"><i style="width:${z.kadar * 100}%"></i></div>`;
  lukis(`${J.sebelum() === '#skor' ? balikKe('#skor', 'Skor') : balikKe('#laluan', 'Laman utama')}<h1>Prestasi anda</h1>${d.j ? `<p>${d.b} betul daripada ${d.j} soalan yang anda jawab sendiri (${Math.round(d.b / d.j * 100)}%).</p>
  <h2>Kena banyak dilatih</h2>${utama.length ? utama.map(z => `<section class="kad"><div class="baris antara"><h3>${z.t.n}</h3><span class="tahap ${z.tahap}">${TAHAP[z.tahap]}</span></div><div class="ukur">${jalur(z)}<p class="pudar">${per(z)}. ${kerap(z.t)}</p></div>${z.jenis.length ? `<div><p><b>Selalu silap:</b></p><ul class="kunci">${z.jenis.slice(0, 3).map(q => `<li>${q.n} <span class="pudar">(${q.b} betul daripada ${q.j})</span></li>`).join('')}</ul></div>` : ''}<div class="baris"><a class="btn utama" href="#latih-${z.t.id}">${separuh('#latih-' + z.t.id) ? 'Sambung latihan' : 'Buat latihan'}</a><a class="btn" href="#belajar-${z.t.id}">Baca pelajaran</a></div></section>`).join('') : `<section class="kad"><p>${ada.some(z => z.tahap === 'kuat') ? 'Tiada topik lemah setakat ini. Teruskan.' : 'Data belum cukup. Jawab sekurang-kurangnya 4 soalan dalam satu topik.'}</p></section>`}
  <div><a class="btn${utama.length ? '' : ' utama'}" href="#campur">${separuh('#campur') ? 'Sambung latihan campuran' : 'Mula latihan campuran'}</a></div>
  <section class="kad"><h2>Semua topik yang dijawab</h2><ul class="prestasi">${ada.map(z => `<li><a href="#topik-${z.t.id}"><span class="baris antara"><b>${z.t.n}</b><span class="tahap ${z.tahap}">${TAHAP[z.tahap]}</span></span>${jalur(z)}<span class="pudar kecil">${per(z)}</span></a></li>`).join('')}</ul></section>` : '<section class="kad"><p>Belum ada data. Jawab beberapa soalan latihan, kemudian lihat di sini topik mana yang kena banyak dilatih.</p><div><a class="btn utama" data-balik href="#laluan">Pilih topik</a></div></section>'}
  ${belum.length ? `<section class="kad"><h2>Sudah belajar, belum dilatih</h2><ul class="ringkas">${belum.map(t => `<li><a href="#latih-${t.id}"><span>${t.n}</span><span class="pudar">Latih</span></a></li>`).join('')}</ul></section>` : ''}
  <p class="pudar kecil">Dikira daripada 20 jawapan terakhir setiap topik, dalam latihan dan soalan pilihan kertas. Jawapan betul dengan bantuan tidak dikira. Kuat: 80% ke atas. Perlu sedikit lagi: 60% hingga 79%. Data disimpan dalam peranti ini sahaja.</p>`);
}
// ---------- skor ----------
function skor() {
  const s = D.skor, mata = D.data.b * MATA, hari = berturut(s, kini()), pudar = t => `<span class="pudar kecil">${t}</span>`;
  const baik = [['kertas', 'Kertas penuh', 1], ['b1', 'Bahagian Satu', 0], ['b2', 'Bahagian Dua', 0], ['b3', 'Bahagian Tiga', 0], ['latih', 'Latihan', 1]].map(([j, n, tunjuk]) => { const z = terbaik(s, j), nota = j === 'latih' ? z?.n : 'Jawapan bertulis ditanda sendiri'; return !z && !tunjuk ? '' : `<li><span><b>${n}</b>${z && nota ? pudar(nota) : ''}</span>${z ? `<b class="nilai">${z.b} / ${z.m}</b>` : '<span class="pudar">Belum ada</span>'}</li>`; }).join('');
  lukis(`<h1>Skor anda</h1><section class="papan jumlah-skor"><p><b class="skor">${mata}</b> mata</p><p><b class="skor">${hari}</b> hari berturut-turut</p></section>
  ${s.r.length ? `<section class="kad"><h2>Skor terbaik</h2><ul class="papan-skor">${baik}</ul></section>
  <section class="kad"><h2>Skor terkini</h2><ul class="papan-skor">${[...s.r].reverse().map(z => `<li><span><b>${z.n}</b>${pudar(tarikhPendek(z.bila))}</span><b class="nilai">${z.b} / ${z.m}</b></li>`).join('')}</ul></section>`
    : '<section class="kad"><h2>Belum ada skor</h2><p>Siapkan satu latihan atau satu kertas. Skor anda akan disimpan di sini.</p><div class="baris"><a class="btn utama" href="#laluan">Pilih topik</a><a class="btn" href="#kertas">Pilih kertas</a></div></section>'}
  ${D.data.j ? '<div><a class="btn" href="#prestasi">Lihat topik yang perlu dilatih</a></div>' : ''}
  <p class="pudar kecil">${MATA} mata bagi setiap jawapan betul tanpa bantuan. Jawab sekurang-kurangnya satu soalan sehari untuk menambah hari berturut-turut. Skor disimpan dalam peranti ini sahaja.</p>`);
}
// ---------- cadangan ----------
function cadangan() {
  lukis(`${balikKe(J.sebelum() || '#laluan', 'Kembali')}<h1>Suka app ini?</h1><p>Kongsikan apa yang anda suka. Sepatah dua kata daripada anda sangat kami hargai. Ada soalan yang silap atau cadangan? Boleh hantar di sini juga.</p><section class="kad" id="bg"></section>`);
  borang($('#bg'));
}

// ---------- haluan ----------
const FOKUS = ['belajar', 'latih', 'cuba', 'ulang', 'campur', 'tulis', 'kad'], TAB = { kertas: 'kertas', nota: 'nota', kamus: 'kamus', kad: 'kamus', skor: 'skor', prestasi: 'skor', cadangan: 'cadangan' };
function pandu() {
  const [a = '', b] = location.hash.slice(1).split('-'); diam();
  U.fokus(FOKUS.includes(a)); // telefon: sembunyi menu semasa belajar
  (Object.hasOwn(HALAMAN, a) ? HALAMAN[a] : laluan)(b);
  $$('nav a').forEach(l => { l.getAttribute('href').slice(1) === (Object.hasOwn(TAB, a) ? TAB[a] : 'laluan') ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current'); });
}
const HALAMAN = { laluan: () => laluan(), campur: () => campur(), ulang: () => ulang(), prestasi: () => prestasi(), skor: () => skor(), belajar, topik, cuba: cubaTopik, latih: latihTopik, tulis: tulisTopik, kertas: b => b == null ? menu() : ujian(b), kamus, kad: imbas, nota: () => nota(), baca: () => baca(), petikan, rajah, karangan, cadangan: () => cadangan() };
// Sejarah: setiap halaman ingat nombor dan kedudukan skrolnya sendiri.
const JEJAK = 'spm-arab-jejak', alamatKini = () => location.hash || '#laluan';
let ganti = false, lama; try { lama = JSON.parse(sessionStorage.getItem(JEJAK)); } catch { /* mula kosong */ }
const J = jejak(history.state?.n != null ? lama || [] : []);
Object.assign(U, { pandu, laluan, sebelum: () => J.sebelum() });
const masuk = () => { const n = J.masuk(alamatKini(), history.state?.n, ganti); ganti = false; history.replaceState({ n }, ''); pandu(); scrollTo(0, J.skrol()); };
const undur = h => { const d = J.jarak(h); if (d) history.go(d); else { ganti = true; location.replace(h); } };
history.scrollRestoration = 'manual';
addEventListener('hashchange', () => { J.tanda(scrollY); masuk(); isi.focus({ preventScroll: true }); });
addEventListener('pagehide', () => { simpan(); J.tanda(scrollY); try { sessionStorage.setItem(JEJAK, JSON.stringify(J.data())); } catch { /* mod peribadi */ } });
addEventListener('click', e => {
  const l = e.target.closest('a[href^="#"]'); if (!l) return bukaMaksud(e); if (e.ctrlKey || e.metaKey || e.shiftKey) return; const h = l.getAttribute('href');
  if (l.classList.contains('langkau')) { e.preventDefault(); isi.focus(); }
  else if (h === alamatKini()) { e.preventDefault(); pandu(); scrollTo(0, 0); } // pautan ke halaman yang sama: mula semula
  else if ('balik' in l.dataset) { e.preventDefault(); undur(h); }
});
addEventListener('keydown', bukaMaksud);
mulaSuara();
mulaMuat();
masuk();
mulaCadangan();
try { navigator.serviceWorker?.register('sw.js').catch(() => {}); } catch { /* bingkai tertutup: app tetap berjalan */ }
