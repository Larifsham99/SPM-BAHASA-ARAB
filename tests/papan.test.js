import test from 'node:test';
import assert from 'node:assert/strict';
import { BARISAN, HARAKAT, sisip, padam } from '../js/papan.js';
import { SEMUA_AYAT } from './bantu.js';

test('papan kekunci ada semua huruf yang diperlukan untuk menaip setiap contoh jawapan', () => {
  const ada = new Set([...BARISAN.join(''), ...HARAKAT, ' ', '\n']), tiada = new Set();
  for (const a of SEMUA_AYAT()) for (const h of a) if (/[\u0600-\u06ff]/.test(h) && !ada.has(h)) tiada.add(h);
  for (const h of ['\u0670', '\u061b', ...'٠١٢٣٤٥٦٧٨٩']) tiada.delete(h); // alif kecil, koma bertitik dan angka tidak wajib
  assert.deepEqual([...tiada], []);
});
test('susunan ikut abjad, tanpa huruf berulang', () => { const s = BARISAN.slice(1).join('').replace(/[،.؟]/g, ''); assert.equal(s, 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'); });
test('sisip dan padam di kedudukan kursor', () => {
  assert.deepEqual(sisip('كتب', 1, 1, 'ا'), { s: 'كاتب', k: 2 }); assert.deepEqual(sisip('كتب', 0, 3, 'م'), { s: 'م', k: 1 }); assert.deepEqual(sisip('', 0, 0, 'ء'), { s: 'ء', k: 1 });
  assert.deepEqual(padam('كتب', 3, 3), { s: 'كت', k: 2 }); assert.deepEqual(padam('كتب', 1, 3), { s: 'ك', k: 1 }); assert.deepEqual(padam('كتب', 0, 0), { s: 'كتب', k: 0 }); assert.deepEqual(padam('بَ', 2, 2), { s: 'ب', k: 1 });
});
