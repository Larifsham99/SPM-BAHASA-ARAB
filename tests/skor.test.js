import test from 'node:test';
import assert from 'node:assert/strict';
import { HAD, skorAwal, masukSkor, terbaik, tandaHari, berturut, tarikhPendek } from '../js/skor.js';
const z = (id, j, b, m, bila = 1) => ({ id, j, n: j, b, m, bila }), t = (h, jam = 12, bulan = 11) => +new Date(2026, bulan, h, jam);

test('skor terbaik ikut peratus, dan berasingan ikut jenis', () => {
  const s = skorAwal(); assert.equal(terbaik(s, 'b1'), null);
  masukSkor(s, z('a', 'latih', 7, 10)); masukSkor(s, z('b', 'latih', 6, 8)); masukSkor(s, z('c', 'b1', 30, 40));
  assert.equal(terbaik(s, 'latih').id, 'b'); assert.equal(terbaik(s, 'b1').b, 30); assert.equal(terbaik(s, 'kertas'), null);
  masukSkor(s, z('d', 'latih', 8, 8)); masukSkor(s, z('e', 'latih', 10, 10)); assert.equal(terbaik(s, 'latih').id, 'e');
});
test('skor terbaik kekal walaupun rekodnya sudah keluar daripada senarai', () => {
  const s = skorAwal(); masukSkor(s, z('a', 'b1', 39, 40)); for (let i = 0; i < 50; i++) masukSkor(s, z('x' + i, 'b1', 10, 40));
  assert.equal(s.r.length, HAD); assert.equal(s.r.at(-1).id, 'x49'); assert.equal(terbaik(s, 'b1').b, 39);
});
test('id yang sama mengemas kini rekod, termasuk bila skor turun', () => {
  const s = skorAwal(); masukSkor(s, z('p0:1', 'kertas', 50, 100, 5)); masukSkor(s, z('p0:1', 'kertas', 40, 100, 9));
  assert.equal(s.r.length, 1); assert.equal(s.r[0].bila, 5); assert.equal(terbaik(s, 'kertas').b, 40);
});
test('hari berturut-turut', () => {
  const s = skorAwal(); assert.equal(berturut(s, t(1)), 0);
  tandaHari(s, t(30, 23, 10)); tandaHari(s, t(1, 0)); tandaHari(s, t(1, 22)); assert.equal(berturut(s, t(1, 23)), 2); // merentas bulan
  assert.equal(berturut(s, t(2)), 2); assert.equal(berturut(s, t(3)), 0);
  tandaHari(s, t(3)); assert.equal(berturut(s, t(3)), 1);
});
test('tarikh dalam bahasa Melayu', () => assert.equal(tarikhPendek(t(26)), '26 Dis'));
