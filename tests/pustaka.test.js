import test from 'node:test';
import assert from 'node:assert/strict';
import { halamanPalsu } from './bantu.js';
halamanPalsu();
const { cari, susunKad, bahanTopik } = await import('../js/pustaka.js'), { perkataan, ISTILAH, susah, teksBiasa } = await import('../js/ui.js'), { KATA } = await import('../js/bahan/kosa.js'), { A, kemas } = await import('../js/arab.js'), { SOALAN, buat } = await import('../js/isi.js');

test('kamus: cari dalam bahasa Melayu, yang tepat di atas', () => { const { K } = cari(' Sekolah '); assert.ok(K.length); assert.equal(K[0].m.toLowerCase().startsWith('sekolah'), true); assert.deepEqual(cari(''), { K: [], I: [] }); assert.equal(cari('zzz').K.length, 0); });
test('kamus: cari dalam bahasa Arab tanpa baris, tanpa hamzah, dan melalui bentuk ramai', () => {
  const ada = (q, m) => assert.ok(cari(q).K.some(z => z.m.includes(m)), q); ada('مدرسة', 'sekolah'); ada('مدارس', 'sekolah'); ada('مَدْرَسَةٌ', 'sekolah'); ada('اسرة', 'keluarga'); assert.doesNotThrow(() => cari('('));
});
test('kamus: istilah nahu dijumpai', () => { assert.ok(cari('mudhaf').I.length); assert.ok(cari('huruf jar').I.length); assert.ok(ISTILAH.length > 60); });
test('kad imbas: yang tiba masanya dahulu, kemudian yang baharu, paling banyak sepuluh', () => {
  const L = Array.from({ length: 15 }, (_, i) => ({ a: 'k' + i })), H = { k3: { bila: 5 }, k4: { bila: 500 }, k9: { bila: 1 } }, S = susunKad(L, 100, a => H[a], x => x).map(z => z.a);
  assert.deepEqual(S.slice(0, 2), ['k3', 'k9']); assert.equal(S.length, 10); assert.ok(!S.includes('k4')); assert.deepEqual(susunKad(L.slice(0, 1), 100, () => ({ bila: 900 }), x => x), []);
});
test('bantuan perkataan: istilah dan kosa kata dalam ayat dijumpai walaupun ada huruf sambung', () => {
  const L = perkataan(`Pilih mudhaf ilaih. ${A('ذَهَبَ الطَّالِبُ إِلَى المَدْرَسَةِ وَالمَكْتَبَةِ.')}`).map(z => [teksBiasa(z[0]), z[1]]); const m = L.map(z => z[1]).join('|');
  assert.match(m, /sekolah/); assert.match(m, /perpustakaan/); assert.match(m, /pelajar/); assert.ok(L.some(z => z[0] === 'mudhaf ilaih')); assert.equal(susah('Tiada apa-apa di sini'), '');
});
test('bantuan perkataan tidak memberi maksud yang bercanggah', () => { for (const z of KATA.filter(z => !z.a.includes(' ')).slice(0, 200)) { const L = perkataan(A(z.a)).filter(x => teksBiasa(x[0]) === z.a); if (L.length) assert.ok(L.some(x => teksBiasa(x[1]).toLowerCase().startsWith(z.m.split(/[,(]/)[0].trim())), z.a); } });
test('topik membaca dan menulis ada bahan bacaannya', () => { for (const t of ['faham', 'idea', 'karang40', 'karang120']) assert.ok(bahanTopik(t)[1].length >= 4, t); assert.equal(bahanTopik('fiil'), undefined); });
test('bantuan perkataan ikut baris: مِنْ bukan مَنْ, عَمٌّ bukan عَمَّ', () => {
  const m = (s, ...x) => perkataan(A(s), ...x).map(z => teksBiasa(z[1])).join('|');
  assert.doesNotMatch(m('مِنْ أَيْنَ؟ جَاءَ مِنَ البَيْتِ.'), /siapa/); assert.match(m('مَنْ كَتَبَ الرِّسَالَةَ؟'), /siapa/);
  assert.match(m('هَذَا عَمٌّ كَرِيمٌ.'), /bapa saudara/); assert.doesNotMatch(m('عَمَّ تَكَلَّمَ المُدِيرُ؟'), /bapa saudara/);
  assert.doesNotMatch(m('مَا زَالَ الطَّالِبُ مَرِيضًا.'), /apa/); assert.match(m('سَمِعْتُ الخَبَرَ.'), /berita/); assert.doesNotMatch(m('سَمِعْتُ الخَبَرَ.'), /mubtada|marfu/);
});
test('bantuan perkataan tidak membocorkan jawapan', () => {
  for (const g of SOALAN) for (let b = 0; b < 12; b++) { const z = buat(g), J = kemas(teksBiasa(z.jwb)).toLowerCase(); if (J.length < 3) continue; const L = perkataan(z.q, z.jwb).map(x => kemas(teksBiasa(x.join(' '))).toLowerCase()); assert.ok(!L.some(x => x.includes(J)), `${g.id}: ${J}`); }
});
