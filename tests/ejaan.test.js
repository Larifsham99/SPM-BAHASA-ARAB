import { test } from 'node:test';
import assert from 'node:assert/strict';
import { semakEjaan, bilKata, cocokWazan, semakAyat } from '../js/ejaan.js';
import { PETIKAN, IDEA } from '../js/bahan/petikan.js';
import { RAJAH, KARANGAN } from '../js/bahan/karangan.js';
import { FRASA, WAZAN_AYAT } from '../js/bahan/frasa.js';
import { rentetan } from './bantu.js';

const satu = t => semakEjaan(t).map(x => [x.kata, x.betul]);
test('kesilapan yang kerap dikesan', () => {
  assert.deepEqual(satu('ذهبت الى المدرسه'), [['الى', 'إلى'], ['المدرسه', 'المدرسة']]);
  assert.deepEqual(satu('الإجتهاد مهم'), [['الإجتهاد', 'الاجتهاد']]);
  assert.deepEqual(satu('إستخدام الهاتف'), [['إستخدام', 'استخدام']]);
  assert.deepEqual(satu('انا طالب فى المدرسة'), [['انا', 'أنا'], ['فى', 'في']]);
  assert.deepEqual(satu('لان الجو حار'), [['لان', 'لأن']]);
});
test('ejaan yang betul tidak dituduh silap', () => {
  assert.deepEqual(satu('أنا أحب اللغة العربية لأنها مهمة. الله أكبر. كتابه جديد ووجهه جميل'), []);
  assert.deepEqual(satu('كانت والدته مع والديه. وكانوا في بيت واحد. اذهب واشكر معلمك، هل أنت فاهم؟ الإنترنت مفيد'), []);
  const S = []; for (const D of [PETIKAN, IDEA, RAJAH, KARANGAN, FRASA, WAZAN_AYAT]) rentetan(D, s => { if (/[\u0621-\u064a]/.test(s)) for (const x of semakEjaan(s)) S.push(`${x.kata} → ${x.betul}`); });
  assert.deepEqual([...new Set(S)], []);
});
test('bilangan patah perkataan', () => { assert.equal(bilKata('أَنَا طَالِبٌ، وَهُوَ مُعَلِّمٌ.'), 4); assert.equal(bilKata('  '), 0); assert.equal(bilKata('hello ١٢ كتاب'), 1); });
test('wazan', () => {
  assert.ok(cocokWazan('مدرّس', 'مُفَعِّل')); assert.ok(cocokWazan('المستخدم', 'مُسْتَفْعِل')); assert.ok(!cocokWazan('كاتب', 'مَفْعُول')); assert.ok(!cocokWazan('', 'فَاعِل'));
});
test('semakan ayat', () => {
  assert.ok(semakAyat('يهتم الأب بأولاده', { ada: ['يَهْتَمُّ'], min: 3 }).every(x => x.ok));
  assert.ok(!semakAyat('الأب', { min: 3 }).every(x => x.ok));
  assert.ok(!semakAyat('الأب في البيت', { ada: ['يَهْتَمُّ'], min: 3 }).every(x => x.ok));
});
