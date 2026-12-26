// Alat skrin yang dikongsi oleh semua halaman.
import { A, adaArab, ringkas, longgar } from './arab.js';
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
// Perkataan kosa kata, dicari tanpa baris dan tanpa ال. Perkataan yang ejaan ringkasnya sama dengan yang lain tidak dipakai supaya maksudnya tidak tersilap.
const tanpaAl = s => ringkas(s).replace(/^ال(?=...)/, ''), PETA = new Map();
for (const z of TEMA.flatMap(t => t.kata)) for (const x of [z.a, z.j].filter(Boolean)) { const k = tanpaAl(x); if (k.length > 2 && !k.includes(' ')) PETA.set(k, PETA.has(k) && PETA.get(k)?.m !== z.m ? null : { a: x, m: x === z.j ? `${z.m} (ramai)` : z.m }); }
const cariKata = k => { const s = tanpaAl(k), L = [s, s.replace(/^[وف](?=...)/, ''), s.replace(/^[وف]?[بلك](?=ال|...)/, '')].flatMap(x => { const y = x.replace(/^ال(?=...)/, ''); return [y, y.replace(/ا$/, '')]; }); for (const x of L) if (PETA.get(x)) return PETA.get(x); };
// Bantuan perkataan dalam soalan: istilah nahu, kemudian kosa kata dalam ayat.
export function perkataan(html, kosa = true) {
  const s = teksBiasa(html), kecil = s.toLowerCase(), I = ISTILAH.filter(z => adaArab(z.k) ? ` ${longgar(s)} `.includes(` ${longgar(z.k)} `) : z.k.length > 2 && new RegExp(`(^|[^a-z'-])${z.k.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z'-])`).test(kecil)).slice(0, 6).map(z => [z.a, z.b]);
  const K = kosa ? [...new Map((s.match(/[\u0621-\u0652\u0670]{3,}/g) || []).map(cariKata).filter(Boolean).map(z => [z.a, z])).values()].slice(0, 8).map(z => [A(z.a), z.m]) : [];
  return [...I, ...K];
}
export const susah = (html, kosa) => { const L = perkataan(html, kosa); return L.length ? `<details class="susah"><summary>Ada perkataan yang tidak faham?</summary>${daftar(L)}</details>` : ''; };

// ---------- nota kaki ----------
export const barisNota = L => `<ol class="nk">${L.map(z => `<li${z.awas ? ' class="awas"' : ''}><div>${z.awas ? '<b class="aw">Awas.</b> ' : ''}<span class="hk">${z.h}</span><span class="ch">${z.c}</span></div></li>`).join('')}</ol>`;
export const notaSoalan = (id, t) => { const L = T[t]?.nota || [], N = L.filter(z => z.g?.includes(id)); return N.length ? N : L.slice(0, 3); };
export const kaki = (L, buka) => L.length ? `<details class="nkaki" id="nk"${buka ? ' open' : ''}><summary>Nota kaki</summary>${barisNota(L)}</details>` : '';
export const bilSoalan = t => SOALAN.filter(g => g.t === t).length;
