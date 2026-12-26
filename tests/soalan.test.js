import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PRA, TOPIK, T, SOALAN, GEN, buat, nilai, selepasAsas, bertulis } from '../js/isi.js';
import { pasangan } from '../js/bab/baca.js';
import { SINONIM, ANTONIM } from '../js/bahan/kosa.js';
import { seed } from '../js/kit.js';
import { buang, ringkas, belah } from '../js/arab.js';
import { semakAyat, semakEjaan } from '../js/ejaan.js';
import { bogel, perkataan, melayu, rentetan } from './bantu.js';

const N = 200, SEMUA = [...PRA, ...TOPIK];
const teks = h => String(h).replace(/<[^>]+>/g, '').replace(/\u200d/g, '');
const satu = (g, s) => { seed(s); return buat(g); };
// Kumpul satu masalah bagi setiap penjana, supaya semuanya kelihatan dalam sekali jalan
const semua = (L, f) => { const R = []; for (const x of L) try { f(x); } catch (e) { R.push(e.message.split('\n')[0]); } assert.deepEqual(R, []); };
const untuk = f => semua(SOALAN, g => { for (let i = 1; i <= N; i++) { const s = i * 7919 + g.id.length; f(satu(g, s), g, s); } });
const di = (z, g, s) => `${g.id} benih ${s}: ${teks(z.q)}`;

test('setiap topik lengkap', () => {
  assert.equal(PRA.length, 9); assert.equal(TOPIK.length, 26); assert.equal(new Set(SEMUA.map(t => t.id)).size, 35);
  semua(SEMUA, t => {
    assert.match(t.id, /^[a-z0-9]+$/); assert.ok(t.n && t.ar && t.apa && t.jerat, t.id); assert.ok(t.kunci.length >= 3 && t.kunci.length <= 4, `${t.id} kunci`);
    assert.ok(t.kad.length >= 4, `${t.id} kad`); assert.ok(t.kad.some(k => k.o), `${t.id} tiada soalan dalam kad`); assert.ok(t.kamus.length >= 2, `${t.id} kamus`); assert.ok(t.nota.length >= 2, `${t.id} nota`); assert.ok(t.soalan.length >= (t.aras ? 4 : 2), `${t.id} soalan ${t.soalan.length}`);
    for (const g of t.soalan) { assert.match(g.id, /^[a-z0-9]+-[a-z]+$/); assert.ok(g.n && [1, 2, 3].includes(g.d), g.id); assert.ok(t.nota.some(n => n.g.includes(g.id)), `${g.id} tiada nota`); }
    for (const n of t.nota) for (const g of n.g) assert.equal(GEN[g]?.t, t.id, `${t.id} nota menunjuk ${g}`);
    if (t.aras) assert.ok(t.corak.length >= 1 && (t.tetap || t.kira), `${t.id} corak`);
  });
  assert.equal(new Set(SOALAN.map(g => g.id)).size, SOALAN.length);
});
test('selepas satu pelajaran Asas ada langkah seterusnya, dan setiap pelajaran Asas ada latihannya', () => {
  for (const [i, t] of PRA.entries()) {
    assert.equal(selepasAsas(t.id).h, PRA[i + 1] ? '#belajar-' + PRA[i + 1].id : '#topik-' + TOPIK[0].id); assert.ok(selepasAsas(t.id).b && selepasAsas(t.id).d, t.id);
    assert.ok(t.soalan.filter(g => !bertulis(g)).length >= 2, `${t.id}: soalan yang sama akan berturut-turut`);
  }
  for (const id of [...TOPIK.map(t => t.id), 'tiada', undefined]) assert.equal(selepasAsas(id), null);
});
// Kalau hanya jawapan betul yang ada ال atau hanya ia yang bertanwin, pelajar boleh meneka tanpa mengetahui maksud.
test('sinonim dan antonim: semua pilihan sama rupa dengan jawapan betul', () => {
  const KES = { '\u064f': 'r', '\u064c': 'r', '\u064e': 'n', '\u064b': 'n', '\u0650': 'j', '\u064d': 'j' }, kes = k => KES[k.replace(/(?<=\u064b)ا$/, '').at(-1)];
  const bebas = k => /ات[\u0650\u064d]$|[ايى]$|^غَالٍ$/.test(k) || /^(تَلَامِيذ|فَوَائِد)\u064e$/.test(k), mudhari = k => /^[يت][\u064e\u064f].*\u064f$/.test(k) && !/^ت.*ي.\u064f$/.test(k) && k[0];
  semua([...SINONIM.map(z => [false, z]), ...ANTONIM.map(z => [true, z])], ([lawan, z]) => {
    for (let i = 1; i <= 40; i++) {
      seed(i * 31); const O = [z.j, ...pasangan(lawan, z).w], d = `${z.k}: ${O.join(' / ')}`; assert.equal(new Set(O.map(ringkas)).size, 4, d);
      assert.equal(new Set(O.map(k => /^ال/.test(k))).size, 1, 'ال ' + d); if (mudhari(z.j)) assert.equal(new Set(O.map(mudhari)).size, 1, 'masa ' + d); if (z.k === 'شَاهَدْتُ') assert.ok(O.every(k => /ت\u064f$/.test(k)), 'pembuat ' + d);
      assert.ok(new Set(O.filter(k => !bebas(k)).map(kes)).size <= 1, 'kes ' + d); for (const k of O) assert.ok(![z.k, ...z.lain].includes(k) || k === z.j, 'jawapan kedua ' + d);
    }
  });
});
test('kekerapan topik sama dengan klasifikasi kertas percubaan', () => {
  const { jumlah } = JSON.parse(readFileSync(new URL('../docs/klasifikasi.json', import.meta.url), 'utf8'));
  for (const t of TOPIK) for (const [b, n] of Object.entries(t.kira || {})) if (['a1', 'a2', 'a3', 'd'].includes(b) && jumlah[b] && t.id in jumlah[b]) assert.equal(n, jumlah[b][t.id], `${t.id} ${b}`);
  const tot = b => TOPIK.reduce((j, t) => j + (t.kira?.[b] || 0), 0);
  assert.deepEqual({ a1: tot('a1'), a2: tot('a2'), a3: tot('a3') }, { a1: 162, a2: 85, a3: 85 });
});
test('kad pelajaran: pilihan unik dan ada sebab', () => {
  semua(SEMUA.flatMap(t => t.kad.map((k, i) => [t, k, i])), ([t, k, i]) => {
    const d = `${t.id} kad ${i + 1}`;
    if (k.o) { assert.ok(k.o.length >= 2 && new Set(k.o.map(teks)).size === k.o.length, d); assert.ok(k.k, d); } else assert.ok(k.t || k.h, d);
  });
});
test('soalan sama bagi benih yang sama', () => { for (const g of SOALAN) for (const s of [3, 77, 4242]) assert.deepEqual(satu(g, s), satu(g, s), g.id); });
test('setiap soalan sempurna', () => {
  untuk((z, g, s) => {
    const d = di(z, g, s);
    rentetan(z, (x, j) => assert.ok(!/undefined|NaN|\[object|null/.test(x), `${d} ${j} ${x}`));
    assert.ok(z.q && z.jwb && z.c.length >= 2 && z.c.every(k => k.length === 2 && k[1]), d);
    assert.ok(!nilai(z, null), d);
    if (z.jenis === 'pilih') {
      assert.ok(z.o.length >= 2 && z.o.length <= 5, `${d} ${z.o.length} pilihan`);
      assert.equal(new Set(z.o.map(teks)).size, z.o.length, `${d} pilihan berulang ${z.o.map(teks)}`);
      z.o.forEach((_, i) => assert.equal(nilai(z, i), i === z.a, d));
    } else if (z.jenis === 'susun') {
      assert.deepEqual([...z.kata].sort(), [...z.betul].sort(), d); assert.ok(nilai(z, z.betul), d); assert.notEqual(z.kata.join(' '), z.betul.join(' '), `${d} sudah tersusun`);
      for (const L of z.terima || []) { assert.ok(nilai(z, L), d); assert.deepEqual([...L].sort(), [...z.betul].sort(), d); }
      if (z.kms) for (const k of z.kata) assert.ok(z.kms[k], `${d} maksud ${k}`);
    } else if (z.jenis === 'taip') {
      for (const t of z.terima) { assert.ok(nilai(z, t), d); assert.ok(nilai(z, buang(t)), `${d} tanpa baris`); }
      assert.ok(!nilai(z, ''), d);
    } else if (z.jenis === 'baris') {
      assert.ok(nilai(z, z.kata), d); assert.ok(!nilai(z, buang(z.kata)), d); assert.ok(z.huruf.length >= 2 && z.huruf.length <= 12, d);
    } else {
      assert.equal(z.jenis, 'sendiri', d); assert.ok(z.contoh && z.tanda.length >= 2, d);
      const S = semakAyat(z.contoh, { ada: z.ada, min: z.min, wazan: z.wazan, kata: z.kata }); assert.ok(S.every(x => x.ok), `${d} contoh sendiri gagal ${JSON.stringify(S)}`);
      assert.ok(nilai(z, { teks: 'ا', tanda: z.tanda.map(() => true) }), d); assert.ok(!nilai(z, { teks: ' ', tanda: z.tanda.map(() => true) }), d); assert.ok(!nilai(z, { teks: 'ا', tanda: z.tanda.map((_, i) => i > 0) }), d);
    }
  });
});
test('Tunjuk cara menunjukkan jawapannya', () => {
  const rata = h => teks(h).replace(/[\u064b-\u0652\u0640\s.،؟!:]/g, '');
  untuk((z, g, s) => {
    if (z.jenis === 'sendiri') return;
    const c = rata(z.c.flat().join(' ') + ' ' + [z.s].flat().join(' ')), j = z.jenis === 'pilih' ? rata(z.o[z.a]) : z.jenis === 'susun' ? null : rata(z.jwb);
    if (j) assert.ok(c.toLowerCase().includes(j.toLowerCase()) || teks(String(z.o?.[z.a]).replace(/<[^>]+>/g, ' ')).split(' ').every(w => c.includes(rata(w))), `${di(z, g, s)} | jawapan ${j}`);
    else for (const k of z.betul) assert.ok(c.includes(rata(k)), `${di(z, g, s)} | ${k}`);
  });
});
test('soalan berubah-ubah', () => semua(SOALAN, g => { const S = new Set(); for (let i = 1; i <= N; i++) { const z = satu(g, i * 31); S.add(teks(z.q + z.jwb + (z.kata || ''))); } assert.ok(S.size >= 5, `${g.id} hanya ${S.size} soalan berlainan`); }));
test('ejaan jawapan tidak dituduh silap oleh penyemak ejaan sendiri', () => {
  untuk((z, g, s) => { for (const t of [z.contoh, ...(z.terima || []).flat?.() || [], ...(z.betul || [])].filter(Boolean)) assert.deepEqual(semakEjaan(t), [], `${di(z, g, s)} ${t}`); });
});
test('tiada perkataan Arab yang tertinggal baris', () => {
  const SENGAJA = /^(?:harakat|karang120-ejaan|baris-|al-|bilangan-teka|akar-)/, S = new Map();
  untuk((z, g) => { if (SENGAJA.test(g.id)) return; for (const h of [z.q, z.m, z.jwb, ...(z.o || []), ...(z.kata && z.jenis === 'susun' ? z.kata : [])]) for (const k of perkataan(h)) if (k.length > 2 && !k.includes('ـ')) { const b = bogel(k, false); if (b.length) S.set(k, g.id); } });
  assert.deepEqual([...S], []);
});
test('bahasa sopan dalam semua soalan', () => {
  const kasar = /\b(?:kau|engkau|aku|korang|bodoh|bangang|diorang)\b/i;
  untuk((z, g, s) => rentetan(z, x => assert.ok(!kasar.test(melayu(x)), `${di(z, g, s)} ${melayu(x)}`)));
  for (const t of SEMUA) rentetan({ ...t, soalan: 0 }, x => assert.ok(!kasar.test(melayu(x)), `${t.id} ${melayu(x)}`));
});
test('huruf jawapan baris boleh ditekan satu demi satu', () => { for (const g of SOALAN) { const z = satu(g, 5); if (z.jenis === 'baris') assert.equal(z.huruf.map(h => h.h).join(''), belah(z.kata).map(h => h.h).join('')); } assert.ok(ringkas('أ') === 'أ'); });
