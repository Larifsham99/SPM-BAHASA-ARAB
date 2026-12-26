import { test } from 'node:test';
import assert from 'node:assert/strict';
import { KERJA, ALAT, ORANG, BENDA, kerja } from '../js/kata.js';
import { TEMA, KATA, SINONIM, ANTONIM } from '../js/bahan/kosa.js';
import { FRASA, WAZAN_AYAT } from '../js/bahan/frasa.js';
import { BAB, isiWazan } from '../js/sorof.js';
import { kemas, ringkas } from '../js/arab.js';
import { bogel, perkataan, rentetan } from './bantu.js';
import { cocokWazan, semakAyat } from '../js/ejaan.js';

test('kata kerja: setiap bentuk ikut wazannya', () => {
  assert.ok(KERJA.length > 50);
  for (const v of KERJA) {
    assert.equal(v.a.length, 3, v.k); assert.ok(v.m, v.k);
    if (v.b > 1) for (const x of ['k', 'y', 'f', 'u']) assert.equal(kemas(v[x]), kemas(isiWazan(BAB[v.b][x], v.a)), `${v.k} ${x}`);
  }
  assert.throws(() => kerja('ضضض').k);
});
test('orang, benda dan alat: lengkap dan berbaris', () => {
  for (const L of [ORANG, BENDA, ALAT]) rentetan(L, (s, jalan) => { if (!/\.a$/.test(jalan)) for (const k of perkataan(s)) if (k.length > 1) assert.deepEqual(bogel(k, false), [], k); });
});
test('kosa kata: tiada ruang kosong dan tiada perkataan berulang', () => {
  assert.equal(TEMA.length, 14); assert.ok(KATA.length >= 450, KATA.length);
  const ada = new Set();
  for (const k of KATA) { assert.ok(k.a && k.m, JSON.stringify(k)); const x = k.a + '|' + k.t; assert.ok(!ada.has(x), x); ada.add(x); for (const p of perkataan(k.a + ' ' + k.j)) assert.deepEqual(bogel(p, false), [], p); }
});
test('sinonim dan antonim: perkataan yang ditanya ada dalam ayat, jawapannya tiada', () => {
  for (const z of [...SINONIM, ...ANTONIM]) {
    const T = z.ay.replace(/[.،!؟]/g, '').split(' ');
    assert.ok(T.includes(z.k), `${z.k} | ${z.ay}`); assert.ok(!T.includes(z.j), z.j); assert.ok(z.m && z.mj && z.ms, z.k); assert.ok(!z.lain.includes(z.j), z.j);
  }
});
test('frasa bina ayat: contoh memenuhi semakan automatik sendiri', () => {
  for (const f of FRASA) { const s = semakAyat(f.ay, { ada: f.ada, min: 3 }); assert.ok(s.every(x => x.ok), `${f.f}: ${f.ay} ${JSON.stringify(s)}`); }
});
test('contoh wazan sepadan dengan wazannya dan dipakai dalam ayat', () => {
  for (const w of WAZAN_AYAT) { assert.ok(cocokWazan(w.c, w.w), `${w.w} ${w.c}`); const s = semakAyat(w.ay, { wazan: w.w, kata: w.c, min: 2 }); assert.ok(s.every(x => x.ok), `${w.c}: ${ringkas(w.ay)} ${JSON.stringify(s)}`); }
});
