import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DIRI, madhi, mudhari, amr, madhiPasif, mudhariPasif, al, tunggal, dua, ramaiL, ramaiP, ayat, isiWazan, BAB } from '../js/sorof.js';
import { kemas } from '../js/arab.js';
import { kerja, KERJA } from '../js/kata.js';
import { bogel } from './bantu.js';

const { fiil } = JSON.parse(readFileSync(new URL('./data/tasrif.json', import.meta.url), 'utf8'));
// Pustaka rujukan tidak menulis baris hamzah wasal di permulaan perkataan
const k = s => kemas(s).replace(/^ا[\u064e-\u0650]/, 'ا');
const sama = (saya, rujuk, apa) => saya.forEach((x, i) => assert.equal(k(x), k(rujuk[i]), `${apa} ${DIRI[i] || i}`));

test('tasrif sama dengan pustaka rujukan libqutrub', () => {
  assert.ok(Object.keys(fiil).length >= 10);
  for (const [f, r] of Object.entries(fiil)) {
    const v = kerja(kemas(f)); assert.ok(v, f);
    sama(DIRI.map(d => madhi(v, d)), r.madhi, `${f} madhi`);
    for (const kes of ['marfu', 'manshub', 'majzum']) sama(DIRI.map(d => mudhari(v, d, kes)), r[kes], `${f} ${kes}`);
    sama(DIRI.map(d => madhiPasif(v, d)), r.mp, `${f} madhi pasif`);
    sama(DIRI.map(d => mudhariPasif(v, d, 'marfu')), r.yp, `${f} mudhari pasif`);
    sama(DIRI.slice(6, 12).map(d => amr(v, d)), r.amr, `${f} amr`);
  }
});
test('semua bentuk fi\'il berbaris penuh', () => {
  for (const v of KERJA) for (const d of DIRI) for (const x of [madhi(v, d), mudhari(v, d), mudhari(v, d, 'manshub'), mudhari(v, d, 'majzum'), madhiPasif(v, d), mudhariPasif(v, d, 'marfu')]) assert.deepEqual(bogel(x), [], `${v.k} ${d} ${x}`);
});
test('ال bertemu huruf syamsi, qamari dan hamzah wasal', () => {
  assert.equal(al('طَالِبُ'), 'الط\u0651\u064eالِبُ'); assert.equal(al('كِتَابُ'), 'الكِتَابُ'); assert.equal(al('اِجْتِهَادُ'), 'الِاجْتِهَادُ');
});
test('kes isim tunggal', () => {
  const T = (r, f) => ['r', 'n', 'j'].map(z => tunggal(r, z, f));
  assert.deepEqual(T('كِتَاب', 'al'), ['الكِتَابُ', 'الكِتَابَ', 'الكِتَابِ']);
  assert.deepEqual(T('كِتَاب', 'nun'), ['كِتَابٌ', 'كِتَابًا', 'كِتَابٍ']);
  assert.deepEqual(T('مَدْرَسَة', 'nun'), ['مَدْرَسَةٌ', 'مَدْرَسَةً', 'مَدْرَسَةٍ']);
  assert.deepEqual(['r', 'n', 'j'].map(z => tunggal('مَدَارِس', z, 'nun', true)), ['مَدَارِسُ', 'مَدَارِسَ', 'مَدَارِسَ']);
  assert.equal(tunggal('دَوَاء', 'n', 'nun'), 'دَوَاءً');
});
test('dua dan ramai', () => {
  assert.deepEqual(['r', 'n', 'j'].map(z => dua('طَالِبَة', z, 'nun')), ['طَالِبَتَانِ', 'طَالِبَتَيْنِ', 'طَالِبَتَيْنِ']);
  assert.equal(dua('طَالِب', 'r', 'idh'), 'طَالِبَا');
  assert.deepEqual(['r', 'n', 'j'].map(z => ramaiL('مُسْلِم', z, 'al')), ['المُسْلِمُونَ', 'المُسْلِمِينَ', 'المُسْلِمِينَ']);
  assert.equal(ramaiL('مُسْلِم', 'r', 'idh'), 'مُسْلِمُو');
  assert.deepEqual(['r', 'n', 'j'].map(z => ramaiP('مُسْلِمَات', z, 'nun')), ['مُسْلِمَاتٌ', 'مُسْلِمَاتٍ', 'مُسْلِمَاتٍ']);
});
test('dua sukun tidak bertemu', () => {
  assert.equal(ayat('مِنْ', 'البَيْتِ'), 'مِنَ البَيْتِ'); assert.equal(ayat('كَتَبَتْ', 'البِنْتُ'), 'كَتَبَتِ البِنْتُ'); assert.equal(ayat('الطُّلَّابُ', 'اِجْتَهَدُوا'), 'الطُّلَّابُ اجْتَهَدُوا'); assert.equal(ayat('كِتَابُهُمْ', 'الجَدِيدُ'), 'كِتَابُهُمُ الجَدِيدُ');
});
test('akar dimasukkan ke dalam wazan', () => { assert.equal(isiWazan(BAB[10].d, 'خدم'), 'اِسْتِخْدَام'); assert.equal(isiWazan(BAB[2].f, 'علم'), kemas('مُعَلِّم')); });
