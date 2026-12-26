import test from 'node:test';
import assert from 'node:assert/strict';
import { jejak } from '../js/jejak.js';

test('tutup latihan melompat ke topik, bukan ke pelajaran sebelumnya', () => {
  const j = jejak(); ['#laluan', '#topik-a', '#belajar-a', '#cuba-a'].forEach(h => j.masuk(h));
  assert.equal(j.jarak('#topik-a'), -2);
  j.masuk('#topik-a', 1); assert.equal(j.sebelum(), '#laluan');
});
test('induk yang tiada dalam sejarah menggantikan halaman semasa', () => {
  const j = jejak(); j.masuk('#laluan'); j.masuk('#belajar-a');
  assert.equal(j.jarak('#topik-a'), 0);
  assert.equal(j.masuk('#topik-a', null, true), 1); assert.equal(j.sebelum(), '#laluan');
});
test('halaman baharu selepas kembali membuang jejak hadapan', () => {
  const j = jejak(); ['#laluan', '#topik-a', '#latih-a'].forEach(h => j.masuk(h));
  j.masuk('#laluan', 0); j.masuk('#kertas');
  assert.deepEqual(j.data().map(z => z.h), ['#laluan', '#kertas']);
});
test('kedudukan skrol ikut halaman dan kekal selepas muat semula', () => {
  const j = jejak(); j.masuk('#laluan'); j.tanda(900); j.masuk('#topik-a'); assert.equal(j.skrol(), 0);
  const k = jejak(j.data()); k.masuk('#topik-a', 1); k.masuk('#laluan', 0); assert.equal(k.skrol(), 900);
});
test('dibuka terus dari pautan: tiada halaman sebelum', () => {
  const j = jejak(); j.masuk('#cadangan'); assert.equal(j.sebelum(), undefined); assert.equal(j.jarak('#laluan'), 0);
});
