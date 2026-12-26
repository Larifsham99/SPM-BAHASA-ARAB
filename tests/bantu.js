// Alat bersama untuk ujian.
import { belah, kemas } from '../js/arab.js';
// Huruf yang tertinggal baris. Alif, waw dan ya panjang serta lam pada ال tidak dikira.
export function bogel(kata, akhir = true) {
  const L = belah(kemas(kata)), R = [];
  L.forEach((z, i) => {
    if (z.b || 'اىآـ'.includes(z.h) || (!akhir && i === L.length - 1)) return;
    const p = L[i - 1];
    if ((z.h === 'و' && p?.b.includes('\u064f')) || (z.h === 'ي' && p?.b.includes('\u0650'))) return;
    if (z.h === 'ل' && p?.h === 'ا' && !p.b && (i === 1 || (i <= 3 && L.slice(0, i - 1).every(q => 'وفبكل'.includes(q.h))))) return;
    if (z.h === 'ل' && p?.h === 'ل' && p.b === '\u0650') return;
    R.push(z.h);
  });
  return R;
}
// Teks Arab sahaja daripada HTML. Warna di dalam perkataan tidak memutuskan perkataan.
export const perkataan = html => String(html).replace(/<[^>]*data-ms="[^"]*"[^>]*>/g, ' ').replace(/<span class="(?:nyala|jadi|buang|mad)">([^<]*)<\/span>/g, '$1').replace(/<\/?(?:u|b|mark)>/g, '').replace(/<[^>]+>/g, ' ').replace(/[\u200c\u200d]/g, '').split(/[^\u0621-\u0652\u0670]+/).filter(k => /[\u0621-\u064a]/.test(k));
// Tanda baca dan teks Melayu sahaja
export const melayu = html => String(html).replace(/<[^>]+>/g, ' ').replace(/[\u0600-\u06ff\u200c\u200d]+/g, ' ').replace(/\s+/g, ' ').trim();
// Lawati semua rentetan dalam sesuatu objek
export function rentetan(o, f, jalan = '') { if (typeof o === 'string') f(o, jalan); else if (Array.isArray(o)) o.forEach((x, i) => rentetan(x, f, `${jalan}[${i}]`)); else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) rentetan(v, f, `${jalan}.${k}`); }
