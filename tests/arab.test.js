import { test } from 'node:test';
import assert from 'node:assert/strict';
import { belah, cantum, kemas, buang, ringkas, longgar, banding, barisSama, warna, hujung, akarNyala, angka, adaArab } from '../js/arab.js';

const tanpaTag = s => s.replace(/<[^>]+>/g, '').replace(/\u200d/g, '');

test('belah dan cantum saling membalikkan', () => {
  for (const k of ['المُعَلِّمُ', 'كِتَابًا', 'مَسْؤُولِيَّةٌ', 'الِاجْتِهَادُ', 'هَؤُلَاءِ']) assert.equal(cantum(belah(k)), k);
  assert.deepEqual(belah('كِتَابٌ').map(z => z.h), ['ك', 'ت', 'ا', 'ب']);
});
test('shaddah sentiasa mendahului vokal selepas dikemas', () => {
  assert.equal(kemas('مُعَل\u0650\u0651مٌ'), 'مُعَل\u0651\u0650مٌ');
  assert.equal(kemas('مُعَل\u0651\u0650مٌ'), 'مُعَل\u0651\u0650مٌ');
});
test('jawapan tanpa baris diterima', () => {
  assert.equal(banding('كتاب', 'كِتَابٌ'), 'betul');
  assert.equal(banding(' كِتَابٌ. ', 'كِتَابٌ'), 'betul');
  assert.equal(banding('الكتاب', 'كِتَابٌ'), 'betul');
  assert.equal(banding('الكتاب', 'كِتَابٌ', { al: false }), 'salah');
  assert.equal(banding('كـتـاب', 'كِتَابٌ'), 'betul');
});
test('hamzah, ta marbutah dan alif maqsurah yang silap dikenal pasti sebagai kesilapan ejaan', () => {
  assert.equal(banding('الى', 'إِلَى'), 'ejaan');
  assert.equal(banding('اجتهاد', 'اِجْتِهَادٌ'), 'betul');
  assert.equal(banding('إجتهاد', 'اِجْتِهَادٌ'), 'ejaan');
  assert.equal(banding('مدرسه', 'مَدْرَسَةٌ'), 'ejaan');
  assert.equal(banding('مستشفي', 'مُسْتَشْفَى'), 'ejaan');
});
test('perkataan lain dan jawapan kosong ditolak', () => {
  assert.equal(banding('قلم', 'كِتَابٌ'), 'salah');
  assert.equal(banding('', 'كِتَابٌ'), 'salah');
  assert.equal(banding('   ', 'كِتَابٌ'), 'salah');
});
test('beberapa jawapan boleh diterima', () => assert.equal(banding('منزل', ['بَيْتٌ', 'مَنْزِلٌ']), 'betul'));
test('baris dibandingkan huruf demi huruf', () => {
  assert.ok(barisSama('مُعَل\u0650\u0651مٌ', 'مُعَل\u0651\u0650مٌ'));
  assert.ok(!barisSama('مُعَلَّمٌ', 'مُعَلِّمٌ'));
  assert.ok(!barisSama('مُعَلِّ', 'مُعَلِّمٌ'));
});
test('mewarnakan huruf tidak mengubah teksnya', () => {
  for (const k of ['المُعَلِّمُونَ', 'الِاجْتِهَادُ', 'سَلَامٌ', 'مَسْؤُولٌ', 'الأَوْلَادِ']) {
    for (let n = 1; n < belah(k).length; n++) assert.equal(tanpaTag(hujung(k, n)), k);
    assert.equal(tanpaTag(warna(k, i => i % 2 ? 'nyala' : '')), k);
  }
});
test('lam-alif tidak dipisahkan apabila diwarnakan', () => assert.ok(!/ل[\u064b-\u0652]*<\/span>|ل[\u064b-\u0652]*<span/.test(hujung('طُلَّابٌ', 2).replace(/\u200d/g, ''))));
test('akar diwarnakan pada huruf yang betul', () => {
  assert.equal(tanpaTag(akarNyala('مَكْتُوبٌ', 'كتب')), 'مَكْتُوبٌ');
  assert.equal((akarNyala('مَكْتُوبٌ', 'كتب').match(/class="nyala"/g) || []).length, 2);
});
test('alat kecil', () => {
  assert.equal(angka(2027), '٢٠٢٧'); assert.equal(buang('كِتَابٌ'), 'كتاب'); assert.equal(ringkas('كِتَابٌ، قَلَمٌ!'), 'كتاب قلم'); assert.equal(longgar('إِلَى'), 'الي');
  assert.ok(adaArab('ab ك')); assert.ok(!adaArab('abc'));
});
