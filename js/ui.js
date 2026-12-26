// Alat skrin yang dikongsi oleh semua halaman.
import { A, adaArab, kemas, ringkas, tanpaIrab, batang } from './arab.js';
import { PRA, TOPIK, T, SOALAN } from './isi.js';
import { TEMA } from './bahan/kosa.js';
import { tutup as tutupPapan } from './papan.js';

export const $ = (s, h = document) => h.querySelector(s), $$ = (s, h = document) => [...h.querySelectorAll(s)];
export const isi = $('#isi'), HURUF = 'ABCD';
export const U = { pandu() {}, laluan() {}, sebelum() {}, jam: 0, fokus: x => document.body.classList.toggle('fokus', !!x) }; // app.js mengisi haluannya
export const lukis = h => { clearInterval(U.jam); tutupPapan(); isi.innerHTML = h; };
export const atasSkrin = () => { scrollTo(0, 0); isi.focus({ preventScroll: true }); };
export const selamat = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Pautan kembali sentiasa menamakan destinasinya. data-balik: undur dalam sejarah, bukan tambah halaman baharu.
export const balikKe = (h, n) => `<a class="balik" data-balik href="${h}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>${n}</a>`;
export const TUTUP = (h, n) => `<a class="tutup" data-balik href="${h}" aria-label="${n}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></a>`;
export const kepala = (h, n, i, jumlah, tunjuk = 1) => `<div class="kepala">${TUTUP(h, n)}<div class="maju" role="progressbar" aria-label="Kemajuan" aria-valuemin="0" aria-valuemax="${jumlah}" aria-valuenow="${i}"><i style="width:${i / jumlah * 100}%"></i></div>${tunjuk ? `<span class="pudar">${i + 1} / ${jumlah}</span>` : ''}</div>`;
// Lubang congkak: satu jawapan betul, satu guli. Penuh dan bertanda bila topik kuat atau pelajaran siap.
export const TANDA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5L19 7"/></svg>';
export const lubang = (b, siap, no) => `<span class="lubang${siap ? ' penuh' : ''}" aria-hidden="true">${siap ? TANDA : no || [...Array(10)].map((_, i) => `<i class="${i < b ? 'g' : ''}"></i>`).join('')}</span>`;
export const acak = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const teksBiasa = h => String(h ?? '').replace(/<svg.*?<\/svg>/gs, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

// ---------- petikan: ketuk satu ayat untuk melihat maksudnya ----------
export function bukaMaksud(e) {
  const s = e.target.closest?.('.ay[data-ms]'); if (!s || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault();
  const ada = s.getAttribute('aria-expanded') === 'true'; $$('.ay[aria-expanded=true]').forEach(x => { x.setAttribute('aria-expanded', 'false'); if (x.nextElementSibling?.classList.contains('terj')) x.nextElementSibling.remove(); });
  if (ada) return; const t = document.createElement('span'); t.className = 'terj'; t.lang = 'ms'; t.setAttribute('role', 'status'); t.textContent = s.dataset.ms; s.setAttribute('aria-expanded', 'true'); s.after(t); t.scrollIntoView({ block: 'nearest' });
}

// ---------- istilah ----------
export const daftar = L => `<dl class="kamus">${L.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
export const ISTILAH = [...PRA, ...TOPIK].flatMap(t => t.kamus).filter((z, i, a) => a.findIndex(q => teksBiasa(q[0]) === teksBiasa(z[0])) === i).map(([a, b]) => ({ a, b, k: teksBiasa(a) })).sort((x, y) => adaArab(x.k) - adaArab(y.k) || x.k.localeCompare(y.k, 'ms'));
// Kosa kata dicari ikut batangnya, dengan baris. Dua perkataan yang batangnya sama tetapi maksudnya lain tidak dipakai, supaya maksud yang diberi tidak tersilap.
const PETA = new Map();
for (const z of TEMA.flatMap(t => t.kata)) for (const x of [z.a, z.j].filter(k => k && !k.includes(' '))) { const k = batang(x), m = x === z.j ? `${z.m} (ramai)` : z.m; PETA.set(k, PETA.has(k) && PETA.get(k)?.m !== m ? null : { a: x, m }); }
// Huruf sambung di depan: وَ dan فَ, kemudian بِ, لِ dan كَ. Dalam لِل, alif bagi ال digugurkan.
const cariKata = k => {
  const L = [k], tambah = x => { if (ringkas(x).length > 2) L.push(x); }; if (/^[وف]\u064e/.test(k)) tambah(k.slice(2)); for (const x of [...L]) if (/^[بلك][\u064e\u0650]/.test(x)) tambah(x.slice(2).replace(/^ل(?![\u064b-\u0652])/, ''));
  for (const x of L) { const z = PETA.get(batang(x)); if (z) return z; }
};
// Istilah Arab: kata tugas seperti مَنْ dan عَمَّ mesti sama hingga baris akhirnya; yang lain boleh berubah i'rab. Perkataan tanpa baris akhir ialah acuan wazan, bukan istilah.
const pecah = s => s.match(/[\u0621-\u0652\u0670]+/g) || [], tetap = k => kemas(k).replace(/\u0650$/, '\u0652'), berubah = k => /[^\u064b-\u0652\u0670اىيوـ]$/.test(k) ? `${k}?` : tanpaIrab(k);
for (const z of ISTILAH) { z.tanya = z.b.startsWith('Kata tanya'); if (adaArab(z.k)) { z.p = pecah(z.k); z.f = z.p.length === 1 && !/[\u064b-\u064d]ا?$/.test(z.k) && !z.k.startsWith('ال') ? tetap : berubah; z.p = z.p.map(z.f); } }
const ada = (L, z) => { const K = L.map(z.f); return K.some((_, i) => z.p.every((p, j) => K[i + j] === p)); };
// Bantuan perkataan dalam soalan: istilah nahu, kemudian kosa kata dalam ayat. Bantuan yang menyebut jawapannya tidak ditunjuk.
export function perkataan(html, jawapan = '', kosa = true) {
  const s = teksBiasa(html), kecil = s.toLowerCase(), L = pecah(s), J = kemas(teksBiasa(jawapan)).toLowerCase();
  const I = ISTILAH.filter(z => (!z.tanya || s.includes('؟')) && (z.p ? ada(L, z) : z.k.length > 2 && new RegExp(`(^|[^a-z'-])${z.k.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z'-])`).test(kecil)));
  const tugas = new Set(I.filter(z => z.f === tetap).map(z => z.p[0])), K = kosa ? [...new Map(L.filter(k => !tugas.has(tetap(k))).map(cariKata).filter(Boolean).map(z => [z.a, z])).values()] : [], sama = new Set(K.map(z => batang(z.a)));
  return [...I.filter(z => !(z.p?.length === 1 && z.f === berubah && sama.has(batang(z.k)))).slice(0, 6).map(z => [z.a, z.b]), ...K.slice(0, 8).map(z => [A(z.a), z.m])].filter(z => !(J.length > 2 && kemas(teksBiasa(z.join(' '))).toLowerCase().includes(J)));
}
export const susah = (html, jawapan, kosa) => { const L = perkataan(html, jawapan, kosa); return L.length ? `<details class="susah"><summary>Ada perkataan yang tidak faham?</summary>${daftar(L)}</details>` : ''; };

// ---------- nota kaki ----------
export const barisNota = L => `<ol class="nk">${L.map(z => `<li${z.awas ? ' class="awas"' : ''}><div>${z.awas ? '<b class="aw">Awas.</b> ' : ''}<span class="hk">${z.h}</span><span class="ch">${z.c}</span></div></li>`).join('')}</ol>`;
export const notaSoalan = (id, t) => { const L = T[t]?.nota || [], N = L.filter(z => z.g?.includes(id)); return N.length ? N : L.slice(0, 3); };
export const kaki = (L, buka) => L.length ? `<details class="nkaki" id="nk"${buka ? ' open' : ''}><summary>Nota kaki</summary>${barisNota(L)}</details>` : '';
export const bilSoalan = t => SOALAN.filter(g => g.t === t).length;
