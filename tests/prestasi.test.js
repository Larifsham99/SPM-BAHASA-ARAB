import test from 'node:test';
import assert from 'node:assert/strict';
import { dataAwal, masukData, analisis, dipelajari, campuran } from '../js/prestasi.js';
import { SOALAN, TOPIK, GEN, bertulis } from '../js/isi.js';
const baharu = o => ({ blj: {}, jwb: {}, salah: {}, data: dataAwal(), ...o });

test('data lama dibawa masuk tanpa mengubah rekod asal', () => {
  const jwb = { fiil: [1, 0, 1] }, d = dataAwal(jwb); masukData(d, 'fiil-awal', 'fiil', false);
  assert.deepEqual(jwb.fiil, [1, 0, 1]); assert.deepEqual(d.t.fiil, [1, 0, 1, 0]); assert.deepEqual(d.s['fiil-awal'], [0]); assert.equal(d.b, 2); assert.equal(d.j, 4);
});
test('hanya jawapan terkini disimpan, jumlah tetap dikira', () => {
  const d = dataAwal(); for (let i = 0; i < 50; i++) masukData(d, 'jar-baris', 'jar', i > 29);
  assert.equal(d.t.jar.length, 20); assert.ok(d.t.jar.every(Boolean)); assert.equal(d.s['jar-baris'].length, 10); assert.equal(d.j, 50); assert.equal(d.b, 20);
});
test('topik paling lemah di atas, dan jenis yang selalu silap dinamakan', () => {
  const d = dataAwal({ sifat: [1, 1, 1, 1, 1], ganti: [1, 1, 1, 0], adad: [0] }); for (const k of [0, 0, 1, 0]) masukData(d, 'jar-tabiri', 'jar', k); for (const k of [1, 1]) masukData(d, 'jar-baris', 'jar', k);
  const L = analisis(d); assert.equal(L.length, TOPIK.length); assert.deepEqual(L.slice(0, 4).map(a => [a.t.id, a.tahap]), [['jar', 'lemah'], ['ganti', 'hampir'], ['adad', 'kurang'], ['sifat', 'kuat']]);
  assert.deepEqual(L[0].jenis, [{ id: 'jar-tabiri', n: GEN['jar-tabiri'].n, b: 1, j: 4 }]);
});
test('campuran hanya daripada topik yang sudah dipelajari, tanpa soalan menulis', () => {
  assert.deepEqual(campuran(baharu()), []); assert.deepEqual(campuran(baharu({ blj: { baris: 1 } })), []); // asas sahaja
  for (const n of [1, 2, 5, TOPIK.length]) for (let k = 0; k < 25; k++) {
    const id = TOPIK.slice(0, n).map(t => t.id), D = baharu({ blj: Object.fromEntries(id.map(i => [i, 1])) }), L = campuran(D);
    assert.equal(dipelajari(D).length, n); assert.ok(L.length >= 5 && L.length <= 10); assert.ok(L.every(g => id.includes(GEN[g].t) && !bertulis(GEN[g])));
    if (new Set(L).size > 1) assert.ok(L.every((g, i) => g !== L[i - 1]));
  }
});
test('setiap topik seorang diri boleh menjadi latihan campuran', () => { for (const t of TOPIK) assert.ok(campuran(baharu({ blj: { [t.id]: 1 } })).length >= 5, t.id); });
test('setiap topik ada sekurang-kurangnya tiga jenis soalan latihan', () => { for (const t of TOPIK) assert.ok(SOALAN.filter(g => g.t === t.id && !bertulis(g)).length >= 3, t.id); });
test('jenis yang selalu silap lebih kerap keluar', () => {
  const D = baharu({ blj: Object.fromEntries(TOPIK.map(t => [t.id, 1])) }); for (let i = 0; i < 8; i++) { masukData(D.data, 'jar-tabiri', 'jar', 0); masukData(D.data, 'ganti-tunjuk', 'ganti', 1); }
  const c = { 'jar-tabiri': 0, 'ganti-tunjuk': 0 }; for (let i = 0; i < 400; i++) for (const g of campuran(D)) if (g in c) c[g]++;
  assert.ok(c['jar-tabiri'] > 2 * c['ganti-tunjuk'], JSON.stringify(c));
});
