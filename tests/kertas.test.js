import test from 'node:test';
import assert from 'node:assert/strict';
import { kertas, markah, jumlah, dijawab, semakBaris, hadRubrik, hadTulis, petikanKertas, perengganIdea, BHG, minitKertas, markahPenuh, rata, ditulis } from '../js/kertas.js';
import { buang, kemas, cantum } from '../js/arab.js';

const BENIH = Array.from({ length: 200 }, (_, i) => i * 7919 + 1), KERTAS = BENIH.map(b => kertas(b));
const jawapanBetul = z => ({ pilih: () => z.a, kata: () => buang(z.terima[0]), irab: () => z.a, baris: () => z.kata, wazan: () => ({ kata: z.contohKata, teks: z.contoh[0][0] }), karangan: () => ({ pilih: 0, teks: z.tajuk[0].contoh.map(a => a[0]).join(' ') }) }[z.cara] || (() => ({ teks: z.contoh.map(a => a[0]).join(' ') })))();
const penuh = z => z.rubrik?.map(hadRubrik);

test('setiap kertas berjumlah 100 markah: 30, 35 dan 35', () => {
  for (const { K } of KERTAS) for (const b of [1, 2, 3]) assert.equal(K.filter(z => z.bhg === b).reduce((s, z) => s + z.m, 0), BHG[b].m);
  assert.equal([1, 2, 3].reduce((s, b) => s + BHG[b].minit, 0), minitKertas(0)); assert.equal(markahPenuh(0), 100);
});
test('susunan soalan sama dengan format kertas', () => {
  const format = { '1.أ': [10, 1], '1.ب': [5, 2], '1.ج': [5, 2], '2.أ': [6, 2], '2.ب': [3, 1], '2.ج': [3, 1], '2.د': [3, 1], '2.هـ': [2, 2], '2.و': [2, 2], '2.ز': [3, 2], '3.أ': [1, 10], '3.ب': [1, 25] };
  for (const { K } of KERTAS) {
    const ada = {}; for (const z of K) { const k = `${z.bhg}.${z.sek}`; ada[k] ||= [0, z.m]; ada[k][0]++; assert.equal(ada[k][1], z.m); }
    assert.deepEqual(ada, format); assert.equal(new Set(K.map(z => z.kod)).size, K.length);
  }
});
test('benih sama memberi kertas yang sama, dan satu bahagian ialah potongan kertas penuh', () => {
  for (const b of BENIH.slice(0, 20)) { const a = kertas(b).K; assert.deepEqual(kertas(b).K, a); for (const n of [1, 2, 3]) assert.deepEqual(kertas(b, n).K, a.filter(z => z.bhg === n)); }
  assert.ok(new Set(KERTAS.map(k => k.K.map(z => z.q).join())).size > 195);
});
test('jawapan contoh mendapat markah penuh, kertas kosong mendapat 0', () => {
  for (const { K } of KERTAS) {
    const j = Object.fromEntries(K.map(z => [z.kod, jawapanBetul(z)])), t = Object.fromEntries(K.map(z => [z.kod, penuh(z)]));
    for (const z of K) assert.equal(markah(z, j[z.kod], t[z.kod]).b, z.m, z.kod);
    const s = jumlah(K, { j, t }); assert.equal(s.b, 100); assert.equal(s.m, 100); assert.equal(s.belum, 0); assert.equal(s.dijawab, K.length);
    assert.deepEqual([jumlah(K, { j: {}, t: {} }).b, jumlah(K, { j: {}, t: {} }).belum], [0, 0]);
  }
});
test('jawapan bertulis menunggu tanda sendiri, dan yang kosong tidak perlu ditanda', () => {
  const z = KERTAS[0].K.find(z => z.cara === 'ayat');
  assert.deepEqual(markah(z, { teks: 'كتب الولد الدرس' }, undefined), { b: 0, belum: true }); assert.deepEqual(markah(z, { teks: 'كتب' }, [1]), { b: 1, belum: false });
  assert.deepEqual(markah(z, { teks: '   ' }, [2]), { b: 0, belum: false }); assert.equal(dijawab(z, null), false);
});
test('rubrik setiap soalan berjumlah markah soalan itu', () => {
  for (const { K } of KERTAS.slice(0, 40)) for (const z of K.filter(ditulis)) assert.equal(z.rubrik.reduce((s, r) => s + hadRubrik(r), 0), z.m, z.cara);
});
test('soalan pilih: bab utama sentiasa ada, tiada jenis berulang, satu jawapan betul', () => {
  for (const { K } of KERTAS) {
    const L = K.filter(z => z.cara === 'pilih'), T = L.map(z => z.t); for (const t of ['fiil', 'mubtada', 'sifat', 'ganti']) assert.ok(T.includes(t));
    assert.equal(new Set(L.map(z => z.id)).size, 10); for (const z of L) { assert.equal(new Set(z.o).size, z.o.length); assert.ok(z.o[z.a]); }
    for (const t of new Set(T)) assert.ok(T.filter(x => x === t).length <= 2, t);
  }
});
test('i\'rab: jawapan ada antara pilihan, dan setiap pilihan berlainan', () => {
  for (const { K, petikan } of KERTAS) for (const z of K.filter(z => z.cara === 'irab')) {
    assert.ok(z.a.every(i => i >= 0)); for (const L of [z.nama, z.tanda]) { assert.equal(L.length, 4); assert.equal(new Set(L).size, 4); }
    const x = petikan.irab.find(i => z.jwb.includes(kemas(i.penuh))); assert.equal(z.nama[z.a[0]], kemas(x.nama)); assert.equal(z.tanda[z.a[1]], kemas(x.tanda));
    assert.equal(markah(z, [z.a[0], null]).b, 1); assert.equal(markah(z, [null, z.a[1]]).b, 1);
  }
});
test('baris: huruf akhir satu markah, huruf lain satu markah', () => {
  for (const { K } of KERTAS) for (const z of K.filter(z => z.cara === 'baris')) {
    const H = z.huruf, akhirSaja = H.map((h, i) => ({ h: h.h, b: i === H.length - 1 ? h.b : '' })), tanpaAkhir = H.map((h, i) => ({ h: h.h, b: i === H.length - 1 ? '' : h.b }));
    assert.equal(markah(z, cantum(akhirSaja)).b, 1); assert.equal(markah(z, cantum(tanpaAkhir)).b, 1); assert.equal(markah(z, buang(z.kata)).b, 0); assert.ok(semakBaris(z, z.kata).every(Boolean));
  }
});
test('kata: ejaan mesti tepat, sinonim lain boleh diterima sendiri tetapi perkataan yang dikeluarkan tidak', () => {
  for (const { K } of KERTAS.slice(0, 40)) for (const z of K.filter(z => z.cara === 'kata')) {
    for (const x of z.terima) assert.equal(markah(z, x).b, 1); assert.equal(markah(z, 'كلمة').b, 0); assert.equal(markah(z, 'كلمة', 1).b, z.sek === 'د' ? 0 : 1);
  }
});
test('petikan dalam kertas menyembunyikan jawapan baris dan terjemahan sehingga skema dibuka', () => {
  for (const { petikan: p } of KERTAS.slice(0, 40)) {
    const tutup = petikanKertas(p), buka = petikanKertas(p, 1); assert.ok(!tutup.includes('data-ms')); assert.ok(buka.includes('data-ms'));
    for (const b of p.baris) { assert.ok(tutup.includes(`<u>${buang(b.k)}</u>`), b.k); assert.ok(!tutup.includes(kemas(b.k)), b.k); assert.ok(buka.includes(kemas(b.k))); }
  }
});
test('soalan baris tidak menunjukkan jawapannya, soalan lain menggariskan perkataannya', () => {
  for (const { K } of KERTAS.slice(0, 60)) { for (const z of K.filter(z => z.cara === 'baris')) { assert.ok(!z.q.includes(z.kata)); assert.ok(z.q.includes(`<u>${buang(z.kata)}</u>`)); } for (const z of K.filter(z => z.cara === 'irab' || (z.cara === 'kata' && z.longgar))) assert.match(z.q, /<u>/, z.kod); }
});
test('perenggan idea utama memuatkan ketiga-tiga idea', () => { for (const { idea } of KERTAS.slice(0, 40)) { const s = perengganIdea(idea); for (const z of idea.isi) assert.ok(s.includes(kemas(z.a)) && s.includes(kemas(z.h))); assert.ok(!s.includes('nyala')); assert.match(perengganIdea(idea, 1), /nyala/); } });
test('karangan: empat tajuk berlainan tema, ada format selain rencana, dan tiada tema rajah', () => {
  for (const { K } of KERTAS) { const z = K.at(-1); assert.equal(z.tajuk.length, 4); assert.equal(new Set(z.tajuk.map(t => t.id)).size, 4); assert.ok(z.tajuk.some(t => t.format !== 'rencana')); }
});
test('karangan pendek dihadkan markah kosa katanya', () => {
  const z = KERTAS[0].K.at(-1), t = z.rubrik.map(hadRubrik), tulis = n => ({ pilih: 0, teks: Array(n).fill('كتاب').join(' ') });
  assert.equal(hadTulis(z, tulis(45), 0), 7); assert.equal(markah(z, tulis(45), t).b, 22); assert.equal(markah(z, tulis(15), t).b, 19); assert.equal(markah(z, tulis(130), t).b, 25);
});
test('sepanjang 200 kertas, semua petikan, rajah dan tajuk karangan pernah keluar', () => {
  assert.equal(new Set(KERTAS.map(k => k.petikan.id)).size, 8); assert.equal(new Set(KERTAS.flatMap(k => k.K.at(-1).tajuk.map(t => t.id))).size, 12); assert.equal(new Set(KERTAS.map(k => k.K.at(-2).petunjuk)).size, 8);
  for (const { petikan } of KERTAS) assert.ok(rata(petikan).length > 7);
});
