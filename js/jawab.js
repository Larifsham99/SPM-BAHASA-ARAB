// Lima cara menjawab: pilih, susun perkataan, letak baris, taip, dan tulis sendiri. Dipakai dalam latihan dan kertas penuh.
import { A, adaArab, belah, cantum, kemas, banding, NAMA_BARIS, SHADDAH, SUKUN } from './arab.js';
import { semakAyat, bilKata } from './ejaan.js';
import { D, simpan } from './simpan.js';
import { $, $$, HURUF, teksBiasa, selamat } from './ui.js';
import { pasang as pasangPapan, tutup, HARAKAT } from './papan.js';

// ---------- pilih ----------
const arabSaja = o => adaArab(o) && !/[A-Za-z]/.test(teksBiasa(o));
export const pilihan = (z, p, dedah) => { const r = z.o.every(arabSaja) ? 'rtl ' : ''; return `<div class="jaw">${z.o.map((o, i) => `<button data-p="${i}" ${dedah ? 'disabled' : ''} aria-pressed="${p === i}" class="${r}${p === i ? 'pilihan ' : ''}${dedah ? (i === z.a ? 'betul' : p === i ? 'salah' : '') : ''}"><span class="gel">${HURUF[i]}</span><span>${o}${dedah && i === z.a ? ' <b class="siap">✓</b>' : ''}</span></button>`).join('')}</div>`; };

// ---------- medan menulis ----------
export const medan = (label, nama, { nilai = '', baris = 2, satu = 0, had = 0, contoh = '', kelas = '', mati = 0 } = {}) => `<div class="medan"><label><span>${label}</span>${satu ? `<input type="text" data-m="${nama}" class="${kelas}" lang="ar" dir="rtl" autocomplete="off" autocapitalize="off" spellcheck="false" value="${selamat(nilai)}" placeholder="${contoh}"${mati ? ' disabled' : ''}>` : `<textarea data-m="${nama}" class="${kelas}" lang="ar" dir="rtl" rows="${baris}" spellcheck="false" placeholder="${contoh}"${mati ? ' disabled' : ''}>${selamat(nilai)}</textarea>`}</label>${mati ? '' : `<div class="bawah-medan">${had ? `<span class="bil" data-bil="${nama}" data-had="${had}" role="status"></span>` : '<span></span>'}<button type="button" class="btn-teks kecil" data-tukar></button></div>`}</div>`;
// Pasang papan kekunci dan pembilang perkataan. ubah(nama, teks) dipanggil setiap kali pelajar menaip.
export function pasangMedan(h, ubah) {
  const kira = m => { const b = $(`[data-bil="${m.dataset.m}"]`, h); if (!b) return; const n = bilKata(m.value), had = +b.dataset.had; b.textContent = `${n} / ${had} patah perkataan`; b.classList.toggle('cukup', n >= had); };
  const label = () => $$('[data-tukar]', h).forEach(b => { b.textContent = D.papan === 'app' ? 'Guna papan kekunci telefon' : 'Guna papan kekunci app'; });
  // Pilihan papan kekunci berlaku untuk semua medan dalam soalan ini, bukan medan yang sedang ditaip sahaja.
  const M = $$('[data-m]', h).filter(m => !m.disabled), mod = m => m.setAttribute('inputmode', D.papan === 'app' ? 'none' : 'text'); let akhir = M.at(-1);
  const tukar = x => { D.papan = x; simpan(); label(); M.forEach(mod); };
  M.forEach(m => { kira(m); pasangPapan(m, () => D.papan, tukar); m.addEventListener('focus', () => { akhir = m; }); m.addEventListener('input', () => { kira(m); ubah(m.dataset.m, m.value); }); });
  $$('[data-tukar]', h).forEach((b, i, L) => { b.hidden = i < L.length - 1; b.onclick = () => { akhir.blur(); tutup(); tukar(D.papan === 'app' ? 'telefon' : 'app'); akhir.focus(); }; }); // tutup dahulu: dua papan kekunci serentak menutup jawapan
  label();
}

// ---------- susun ----------
const jubin = (z, k, c = '', x = '') => `<button type="button" class="jubin ${c}" ${x} lang="ar">${k}${z.kms?.[k] ? `<small lang="ms">${z.kms[k]}</small>` : ''}</button>`;
function susun(h, z, { p, draf, dedah, ubah, hantar }) {
  if (dedah) {
    const kena = L => L.filter((k, i) => k === p[i]).length, B = [z.betul, ...(z.terima || [])].sort((a, b) => kena(b) - kena(a))[0];
    h.innerHTML = `<div class="susun${z.panjang ? ' panjang' : ''}"><div class="garis-jwb">${p.map((k, i) => jubin(z, k, k === B[i] ? 'betul' : 'salah', 'disabled')).join('')}</div></div>`; return;
  }
  let L = Array.isArray(draf) && draf.every(i => z.kata[i] != null) ? draf : [];
  const lukis = fokus => {
    h.innerHTML = `<div class="susun${z.panjang ? ' panjang' : ''}"><div class="garis-jwb" data-kosong="Tekan perkataan di bawah mengikut urutan" role="group" aria-label="Susunan anda">${L.map((i, n) => jubin(z, z.kata[i], '', `data-buang="${n}"`)).join('')}</div>
      <div class="bekal" role="group" aria-label="Perkataan yang belum disusun">${z.kata.map((k, i) => jubin(z, k, L.includes(i) ? 'guna' : '', L.includes(i) ? 'disabled' : `data-ambil="${i}"`)).join('')}</div>
      <span class="sr" role="status">${L.length} daripada ${z.kata.length} disusun</span><div class="baris"><button type="button" class="btn utama" data-semak ${L.length === z.kata.length ? '' : 'disabled'}>Semak susunan</button>${L.length ? '<button type="button" class="btn-teks" data-semula>Susun semula</button>' : ''}</div></div>`;
    const tukar = M => { L = M; ubah(L); lukis(1); };
    $$('[data-ambil]', h).forEach(b => { b.onclick = () => tukar([...L, +b.dataset.ambil]); });
    $$('[data-buang]', h).forEach(b => { b.onclick = () => tukar(L.filter((_, n) => n !== +b.dataset.buang)); });
    $('[data-semak]', h).onclick = () => hantar(L.map(i => z.kata[i])); if ($('[data-semula]', h)) $('[data-semula]', h).onclick = () => tukar([]);
    if (fokus) ($('[data-ambil]', h) || $('[data-semak]', h)).focus({ preventScroll: true });
  };
  lukis();
}

// ---------- letak baris ----------
export function letak(h, z, { p, draf, dedah, ubah, hantar, betul }) {
  if (dedah) { const L = belah(kemas(p || '')); h.innerHTML = `<div class="letak"><div class="huruf2">${z.huruf.map((x, i) => `<button disabled class="${betul[i] ? 'betul' : 'salah'}" lang="ar">${x.h}${L[i]?.b || ''}</button>`).join('')}</div></div>`; return; }
  const asas = z.huruf.map(x => ({ h: x.h, b: '' })), d = belah(draf || ''), L = d.length === asas.length && d.every((x, i) => x.h === asas[i].h) ? d : asas; let i = Math.max(0, L.findIndex(x => !x.b));
  const lukis = () => {
    h.innerHTML = `<div class="letak"><div class="pratonton" lang="ar" dir="rtl" aria-live="polite">${cantum(L)}</div><div class="huruf2" role="group" aria-label="Huruf">${L.map((x, n) => `<button type="button" data-n="${n}" aria-pressed="${n === i}" lang="ar">${x.h}${x.b}</button>`).join('')}</div>
      <p class="pudar kecil">Pilih huruf, kemudian tekan barisnya. Alif, waw dan ya yang dibaca panjang tidak perlu baris.</p>
      <div class="palet" role="group" aria-label="Baris">${[...HARAKAT].map(b => `<button type="button" data-b="${b}"><span class="ar" aria-hidden="true">ـ${b}</span>${NAMA_BARIS[b]}</button>`).join('')}</div>
      <div class="baris"><button type="button" class="btn kecil" data-b="">Tiada baris pada huruf ini</button>${hantar ? `<button type="button" class="btn utama" data-semak ${L.some(x => x.b) ? '' : 'disabled'}>Semak baris</button>` : ''}</div></div>`;
    $$('[data-n]', h).forEach(b => { b.onclick = () => { i = +b.dataset.n; lukis(); $(`[data-n="${i}"]`, h).focus({ preventScroll: true }); }; });
    $$('[data-b]', h).forEach(b => { b.onclick = () => {
      const x = b.dataset.b, ada = L[i].b.includes(SHADDAH);
      // Shaddah ditekan dahulu dan huruf kekal dipilih, kerana ia masih memerlukan vokal.
      if (x === SHADDAH) L[i].b = ada ? L[i].b.replace(SHADDAH, '') : SHADDAH + L[i].b.replace(SUKUN, ''); else { L[i].b = (ada && x && x !== SUKUN ? SHADDAH : '') + x; i = Math.min(L.length - 1, i + 1); }
      ubah(L.some(y => y.b) ? cantum(L) : ''); lukis(); $(`[data-b="${x}"]`, h)?.focus({ preventScroll: true });
    }; });
    if (hantar) $('[data-semak]', h).onclick = () => hantar(cantum(L));
  };
  lukis();
}

// ---------- taip ----------
function taip(h, z, { p, draf, dedah, ubah, hantar }) {
  const b = dedah && banding(p, z.terima) === 'betul';
  h.innerHTML = medan('Jawapan anda', 'teks', { nilai: dedah ? p : draf || '', satu: 1, mati: dedah, kelas: dedah ? (b ? 'betul' : 'salah') : '', contoh: 'Tekan di sini untuk menaip' }) + (dedah ? '' : '<div><button type="button" class="btn utama" data-semak disabled>Semak jawapan</button></div>');
  if (dedah) return; const m = $('[data-m]', h), s = $('[data-semak]', h), hidup = () => { s.disabled = !m.value.trim(); };
  pasangMedan(h, (_, t) => { ubah(t); hidup(); }); hidup(); s.onclick = () => hantar(m.value.trim()); m.addEventListener('keydown', e => { if (e.key === 'Enter' && m.value.trim()) hantar(m.value.trim()); });
}

// ---------- tulis sendiri: tulis, semak dengan contoh, kemudian tanda ----------
export const hasilSemak = L => `<ul class="semakan">${L.map(x => `<li class="${x.ok ? '' : 'x'}"><div>${x.t}${x.E?.length ? `<ul>${x.E.slice(0, 8).map(e => `<li>${A(selamat(e.kata))} patut ditulis ${A(e.betul)}: ${e.t}.</li>`).join('')}</ul>` : ''}</div></li>`).join('')}</ul>`;
export function tulis(h, z, { draf, siap, ubah, hantar }) {
  const d = draf || { teks: '', kata: '', tanda: [], buka: 0 };
  const lukis = () => {
    if (!d.buka) {
      h.innerHTML = `<div class="susun">${z.wazan ? medan('Contoh perkataan', 'kata', { nilai: d.kata, satu: 1 }) : ''}${medan(z.panjang ? 'Karangan anda' : 'Ayat anda', 'teks', { nilai: d.teks, baris: z.panjang ? 7 : 2, had: z.panjang ? z.min : 0, contoh: 'Tekan di sini untuk menaip' })}<div class="baris"><button type="button" class="btn utama" data-semak disabled>Siap, semak dengan contoh</button></div></div>`;
      const s = $('[data-semak]', h), hidup = () => { s.disabled = !d.teks.trim(); }; pasangMedan(h, (n, t) => { d[n] = t; ubah(d); hidup(); }); hidup();
      s.onclick = () => { d.buka = 1; d.tanda = z.tanda.map(() => false); ubah(d); lukis(); h.scrollIntoView({ block: 'start' }); }; return;
    }
    const S = semakAyat(d.teks, { ada: z.ada, min: z.min, wazan: z.wazan, kata: d.kata });
    h.innerHTML = `<div class="susun"><h3>Tulisan anda</h3><div class="tulisan" lang="ar" dir="rtl">${z.wazan ? `${selamat(d.kata)}\n` : ''}${selamat(d.teks)}</div>${hasilSemak(S)}<p class="pudar kecil">App menyemak panjang, frasa dan ejaan hamzah yang biasa sahaja. Tatabahasa perlu anda bandingkan sendiri dengan contoh, atau tunjukkan kepada guru.</p>
      <h3>Contoh jawapan</h3><div>${z.jwb}</div><h3>Tanda yang sudah anda buat</h3><div class="tanda">${z.tanda.map((t, i) => `<label><input type="checkbox" data-t="${i}" ${d.tanda[i] ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>
      <div class="baris"><button type="button" class="btn utama" data-siap>${siap}</button><button type="button" class="btn" data-ubah>Baiki tulisan saya</button></div></div>`;
    $$('[data-t]', h).forEach(c => { c.onchange = () => { d.tanda[+c.dataset.t] = c.checked; ubah(d); }; });
    $('[data-ubah]', h).onclick = () => { d.buka = 0; ubah(d); lukis(); $('[data-m="teks"]', h).focus(); }; $('[data-siap]', h).onclick = () => hantar(d);
  };
  lukis();
}
export const pasangJawab = (h, z, o) => ({ susun, taip, baris: letak }[z.jenis])(h, z, o);
