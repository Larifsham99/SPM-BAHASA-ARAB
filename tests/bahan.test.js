import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PETIKAN, IDEA } from '../js/bahan/petikan.js';
import { RAJAH, KARANGAN, FORMAT, FRASA_KARANGAN, SKEMA120, hadKosa, ayatRajah, ayatKarangan } from '../js/bahan/karangan.js';
import { bilKata } from '../js/ejaan.js';
import { bogel, perkataan, rentetan } from './bantu.js';

const pecah = s => s.replace(/[.،؛:!؟"]/g, ' ').split(/\s+/).filter(Boolean);
const sambung = ['', 'وَ', 'فَ', 'لِ', 'بِ'];

test('petikan: setiap soalan dan jawapan merujuk teks yang betul', () => {
  assert.equal(PETIKAN.length, 8); assert.equal(new Set(PETIKAN.map(p => p.id)).size, 8);
  for (const p of PETIKAN) {
    const A = p.teks.flat(), K = A.map(a => pecah(a[0])), semua = K.flat(), ada = (k, y) => pecah(k).every(w => (y == null ? semua : K[y]).some(t => sambung.some(s => t === s + w)));
    const n = bilKata(A.map(a => a[0]).join(' ')); assert.ok(n >= 100 && n <= 130, `${p.id} ${n} patah`);
    assert.ok(A.every(a => a[1]), p.id); assert.ok(p.tajuk && p.ms && p.tema, p.id); assert.ok(IDEA.some(i => i.id === p.idea), p.id);
    assert.equal(p.soal.length, 6); assert.equal(p.sinonim.length, 3); assert.equal(p.antonim.length, 3); assert.equal(p.keluar.length, 3); assert.equal(p.irab.length, 2); assert.equal(p.baris.length, 2);
    for (const s of p.soal) { assert.ok(A[s.y], `${p.id} ${s.q}`); assert.equal(s.w.length, 2); assert.equal(new Set([s.p, ...s.w]).size, 3); assert.ok(s.m && s.j && s.mj, `${p.id} ${s.q}`); }
    for (const z of [...p.sinonim, ...p.antonim]) { assert.ok(ada(z.k), `${p.id} ${z.k} tiada dalam petikan`); assert.ok(z.m && z.j && z.mj, z.k); }
    for (const z of p.keluar) { for (const a of z.a) assert.ok(ada(a), `${p.id} ${a}`); assert.ok(ada(z.a[0], z.y), z.a[0]); for (const w of z.w) { assert.ok(ada(w, z.y), w); assert.ok(!z.a.includes(w), w); } }
    for (const z of [...p.irab, ...p.baris]) assert.equal(K[z.y].filter(t => t === z.k).length, 1, `${p.id} ${z.k} mesti muncul sekali dalam ayatnya`);
    for (const z of p.irab) assert.ok(z.nama && z.tanda && z.sebab && z.penuh, z.k);
    for (const k of p.kata) assert.ok(k[0] && k[1], p.id);
  }
});
test('idea utama: tiga isi, setiap satu ada huraian', () => { assert.equal(IDEA.length, 8); for (const i of IDEA) { assert.equal(i.isi.length, 3); for (const z of i.isi) assert.ok(z.a && z.m && z.h && z.mh, i.id); } });
test('karangan contoh cukup panjang dan cukup bahagiannya', () => {
  assert.equal(RAJAH.length, 8); for (const r of RAJAH) { assert.equal(r.cabang.length, 4); const n = bilKata(ayatRajah(r).map(a => a[0]).join(' ')); assert.ok(n >= 40 && n <= 60, `${r.id} ${n} patah`); }
  assert.equal(KARANGAN.length, 12);
  for (const k of KARANGAN) { const L = ayatKarangan(k), n = bilKata(L.map(a => a[0]).join(' ')); assert.ok(n >= 120 && n <= 150, `${k.id} ${n} patah`); assert.ok(FORMAT[k.format], k.id); assert.ok(L.every(a => a[1]), `${k.id} terjemahan`); assert.ok(k.teks.length >= 3, k.id); }
  for (const f of Object.keys(FORMAT)) assert.ok(KARANGAN.some(k => k.format === f), `tiada contoh ${f}`);
});
test('skema karangan panjang berjumlah 25', () => {
  assert.deepEqual(SKEMA120.map(s => s.had), [10, 7, 5, 3]); assert.equal(SKEMA120.reduce((j, s) => j + s.had, 0), 25);
  for (const s of SKEMA120) { const M = s.aras.flatMap(a => a[0]); assert.equal(Math.max(...M), s.had, s.id); assert.equal(new Set(M).size, M.length, `${s.id} markah bertindih`); }
  assert.deepEqual([0, 9, 10, 25, 35, 45, 60, 120].map(hadKosa).map(x => typeof x === 'number'), Array(8).fill(true)); assert.equal(hadKosa(0), 0); assert.equal(hadKosa(120), 10); assert.ok(hadKosa(30) < hadKosa(60));
});
test('semua bahan bacaan berbaris penuh', () => {
  const S = new Set();
  for (const D of [PETIKAN, IDEA, RAJAH, KARANGAN, FRASA_KARANGAN]) rentetan(D, (s, j) => { for (const k of perkataan(s)) if (k.length > 2 && !k.includes('ـ')) { const b = bogel(k, false); if (b.length) S.add(`${k} ${j}`); } });
  assert.deepEqual([...S], []);
});
