// Papan kekunci Arab dalam app. Susunannya ikut abjad kerana kebanyakan pelajar belum biasa dengan papan kekunci Arab telefon.
// Huruf berhamzah diletak di barisan atas: di situlah markah ejaan paling kerap hilang.
import { NAMA_BARIS } from './arab.js';

export const BARISAN = ['أإآؤئءىة', 'ابتثجحخد', 'ذرزسشصضط', 'ظعغفقكلم', 'نهوي،.؟'], HARAKAT = '\u064e\u0650\u064f\u0652\u064b\u064d\u064c\u0651';
const NAMA = { '،': 'koma', '.': 'noktah', '؟': 'tanda soal', 'ء': 'hamzah', 'ى': 'alif maqsurah', 'ة': 'ta marbutah' };
const PADAM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5h11v14H9l-6-7zM12 9.5l5 5M17 9.5l-5 5"/></svg>';
let kotak = null, medan = null, ulang = 0, baris = false, jari = false, tunda = 0;

// Sisip teks di kedudukan kursor, dan padam satu tanda atau satu huruf. Dipisahkan supaya boleh diuji.
export const sisip = (s, a, b, x) => ({ s: s.slice(0, a) + x + s.slice(b), k: a + x.length });
export const padam = (s, a, b) => a !== b ? { s: s.slice(0, a) + s.slice(b), k: a } : { s: s.slice(0, Math.max(0, a - 1)) + s.slice(a), k: Math.max(0, a - 1) };

function ubah(f) {
  if (!medan || medan.disabled) return; const { s, k } = f(medan.value, medan.selectionStart ?? medan.value.length, medan.selectionEnd ?? medan.value.length);
  if (medan.maxLength > 0 && s.length > medan.maxLength) return; medan.value = s; medan.setSelectionRange(k, k); if (k === s.length) medan.scrollTop = medan.scrollHeight; medan.dispatchEvent(new Event('input', { bubbles: true }));
}
const tekan = x => ubah((s, a, b) => sisip(s, a, b, x)), hapus = () => ubah(padam);
function lukis() {
  const atas = baris ? `<div class="bs">${[...HARAKAT].map(h => `<button type="button" data-h="${h}" aria-label="${NAMA_BARIS[h]}">ـ${h}</button>`).join('')}</div>` : `<div class="hz">${[...BARISAN[0]].map(kunci).join('')}</div>`;
  kotak.innerHTML = `${atas}${BARISAN.slice(1).map((b, i) => `<div>${[...b].map(kunci).join('')}${i === 3 ? `<button type="button" class="hapus" data-c="hapus" aria-label="Padam">${PADAM}</button>` : ''}</div>`).join('')}
    <div class="kw"><button type="button" data-c="telefon">Papan telefon</button><button type="button" data-c="baris" aria-pressed="${baris}">Baris</button><button type="button" data-c="ruang" aria-label="Jarak">Jarak</button><button type="button" data-c="baru" aria-label="Baris baharu"${medan?.tagName === 'INPUT' ? ' disabled' : ''}>↵</button><button type="button" class="siap2" data-c="siap">Siap</button></div>`;
}
const kunci = h => `<button type="button" data-h="${h}"${NAMA[h] ? ` aria-label="${NAMA[h]}"` : ''}>${h}</button>`;
const tinggi = () => document.documentElement.style.setProperty('--papan-t', `${kotak?.offsetHeight || 0}px`);
function perintah(c) {
  if (c === 'hapus') hapus(); else if (c === 'ruang') tekan(' '); else if (c === 'baru') tekan('\n');
  else if (c === 'baris') { baris = !baris; lukis(); tinggi(); }
  else if (c === 'telefon') { const m = medan; tutup(); m?.dispatchEvent(new CustomEvent('papantelefon', { bubbles: true })); }
  else if (c === 'siap') { const m = medan; tutup(); m?.blur(); }
}
export function buka(m) {
  if (medan === m && kotak) return; medan = m;
  if (!kotak) {
    kotak = document.createElement('div'); kotak.className = 'kekunci'; kotak.setAttribute('role', 'group'); kotak.setAttribute('aria-label', 'Papan kekunci Arab');
    // pointerdown menghalang medan hilang fokus. Kunci padam berulang bila ditekan lama.
    kotak.addEventListener('pointerdown', e => {
      e.preventDefault(); const b = e.target.closest('button'); if (!b || b.disabled) return; b.classList.add('tekan'); clearTimeout(ulang);
      if (b.dataset.h) tekan(b.dataset.h); else if (b.dataset.c === 'hapus') { hapus(); const lagi = () => { hapus(); ulang = setTimeout(lagi, 70); }; ulang = setTimeout(lagi, 420); }
    });
    const lepas = () => { clearTimeout(ulang); kotak?.querySelectorAll('.tekan').forEach(b => b.classList.remove('tekan')); };
    for (const n of ['pointerup', 'pointercancel', 'pointerleave']) kotak.addEventListener(n, lepas);
    kotak.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.c && b.dataset.c !== 'hapus') perintah(b.dataset.c); else if (e.detail === 0) b.dataset.h ? tekan(b.dataset.h) : hapus(); }); // detail 0: ditekan dengan papan kekunci atau pembaca skrin
    document.body.append(kotak);
  }
  lukis(); document.body.classList.add('ada-papan'); tinggi(); pemerhati?.observe(document.body, { childList: true, subtree: true });
  // Letakkan medan di tengah ruang yang tinggal di atas papan kekunci, supaya jawapan sentiasa kelihatan.
  requestAnimationFrame(() => { if (!medan || !kotak) return; const r = (medan.closest('.medan') || medan).getBoundingClientRect(), ruang = innerHeight - kotak.offsetHeight; scrollBy(0, r.top - Math.max(64, (ruang - r.height) / 2)); });
}
export function tutup() { clearTimeout(ulang); clearTimeout(tunda); pemerhati?.disconnect(); kotak?.remove(); kotak = medan = null; document.body.classList.remove('ada-papan'); }
// Medan yang ditinggalkan: tutup papan, tetapi hanya selepas jari diangkat. Kalau tidak, butang yang sedang ditekan beralih tempat.
function tinggal() { clearTimeout(tunda); tunda = setTimeout(() => { if (!medan || document.activeElement === medan || kotak?.contains(document.activeElement)) return; if (jari) return tinggal(); tutup(); }, 120); }
const pemerhati = globalThis.MutationObserver && new MutationObserver(() => { if (medan && !medan.isConnected) tutup(); }); // skrin bertukar semasa menaip
if (globalThis.addEventListener && globalThis.document) { addEventListener('pointerdown', () => { jari = true; }, true); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { jari = false; }, true); }
// Pasang pada satu medan. guna(): 'app' atau 'telefon'. tukar(x) dipanggil bila pelajar memilih papan yang lain.
export function pasang(m, guna, tukar) {
  const set = () => { m.setAttribute('inputmode', guna() === 'app' ? 'none' : 'text'); };
  set(); m.addEventListener('focus', () => { set(); if (guna() === 'app') buka(m); }); m.addEventListener('blur', () => { if (medan === m) tinggal(); });
  m.addEventListener('papantelefon', () => { tukar('telefon'); set(); m.blur(); setTimeout(() => m.focus(), 60); });
}
export const sedangBuka = () => !!kotak;
