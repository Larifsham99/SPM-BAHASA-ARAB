import test from 'node:test';
import assert from 'node:assert/strict';
const { pulih, D, simpan, catat, catatHafal, hafal, tunggu, kuasai, separuh, BANK, HARI } = await import('../js/simpan.js');

test('simpanan rosak atau bentuk pelik tidak menghentikan app', () => {
  for (const t of [null, '', '{', '[]', '5', '"x"', 'null', '{"jwb":5,"salah":[],"sesi":"a","data":{"t":1},"skor":{"r":0},"k":null,"sasar":9,"tarikh":"esok"}', '{"jwb":{"fiil":7,"jar":[1,0]}}']) {
    const d = pulih(t); assert.equal(d.sasar, 2, t); assert.equal(d.tarikh, ''); for (const k of ['jwb', 'salah', 'blj', 'kad', 'sesi', 'draf', 'hafal', 'k']) assert.ok(d[k] && typeof d[k] === 'object' && !Array.isArray(d[k]), `${t} ${k}`);
    assert.ok(Array.isArray(d.skor.r)); assert.ok(d.data.t && Number.isFinite(d.data.b)); assert.equal(d.jwb.fiil, undefined);
  }
  assert.deepEqual(pulih('{"jwb":{"jar":[1,0]}}').data.t.jar, [1, 0]);
});
test('kemajuan kekal, tetapi soalan separuh jalan dibuang bila bank soalan berubah', () => {
  const lama = JSON.stringify({ bank: BANK - 1, sasar: 3, tarikh: '2027-01-05', blj: { baris: 1 }, sesi: { '#latih-jar': { id: 'jar-baris', i: 3 } }, k: { 0: { benih: 1 } }, draf: { idea: { benih: 2 } } }), d = pulih(lama);
  assert.equal(d.sasar, 3); assert.equal(d.tarikh, '2027-01-05'); assert.deepEqual(d.blj, { baris: 1 }); assert.deepEqual([d.sesi, d.k, d.draf], [{}, {}, {}]);
  assert.deepEqual(pulih(lama.replace(`"bank":${BANK - 1}`, `"bank":${BANK}`)).k, { 0: { benih: 1 } });
});
test('tanpa localStorage: simpan memulangkan false, bukan ralat', () => assert.equal(simpan(), false));
test('soalan salah diulang selepas 1, 3 dan 7 hari, kemudian selesai', () => {
  const asal = Date.now; let t = 1e12; Date.now = () => t;
  try {
    catat('jar-baris', false); assert.deepEqual(tunggu(), ['jar-baris']);
    for (const h of [1, 3, 7]) { catat('jar-baris', true, true); assert.deepEqual(tunggu(), []); t += h * HARI - 1; assert.deepEqual(tunggu(), []); t += 2; assert.deepEqual(tunggu(), ['jar-baris']); }
    catat('jar-baris', true, true); assert.equal(D.salah['jar-baris'], undefined);
    D.salah.tiada = { tahap: 0, bila: 0 }; assert.deepEqual(tunggu(), []); // jenis yang sudah dibuang daripada app
  } finally { Date.now = asal; }
});
test('topik kuat selepas 8 jawapan dengan 80% betul', () => {
  D.jwb = {}; for (let i = 0; i < 7; i++) catat('hal-pilih', true); assert.equal(kuasai('hal'), false); catat('hal-pilih', false); assert.equal(kuasai('hal'), true); catat('hal-pilih', false); assert.equal(kuasai('hal'), false);
});
test('perkataan dihafal: ingat menjauhkan ulangan, lupa mengulang semula', () => {
  const asal = Date.now, t = 1e12; Date.now = () => t;
  try { catatHafal('x', 1); assert.deepEqual(hafal('x'), { tahap: 1, bila: t + HARI }); catatHafal('x', 1); catatHafal('x', 1); catatHafal('x', 1); assert.deepEqual(hafal('x'), { tahap: 3, bila: t + 7 * HARI }); catatHafal('x', 0); assert.deepEqual(hafal('x'), { tahap: 0, bila: t }); } finally { Date.now = asal; }
});
test('latihan yang belum dijawab langsung tidak ditawarkan untuk disambung', () => {
  D.sesi = { a: { id: 'jar-baris', i: 0, dijawab: null }, b: { id: 'jar-baris', i: 0, dijawab: 2 }, c: { id: 'tiada', i: 4 } }; assert.equal(separuh('a'), null); assert.ok(separuh('b')); assert.equal(separuh('c'), null); assert.equal(separuh('z'), null);
});
