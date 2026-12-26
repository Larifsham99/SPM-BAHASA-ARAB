import test from 'node:test';
import assert from 'node:assert/strict';
import { cara, boleh, HARI_TUNDA } from '../js/muat.js';

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
const ANDROID = 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36';
const MAC = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15';

test('cara pasang ikut peranti', () => {
  assert.equal(cara({ ua: ANDROID, tawaran: true }), 'terus');
  assert.equal(cara({ ua: IPHONE }), 'iphone');
  assert.equal(cara({ ua: MAC, sentuh: 5 }), 'iphone', 'iPad menyamar sebagai Mac');
  assert.equal(cara({ ua: MAC, sentuh: 0 }), null);
  assert.equal(cara({ ua: ANDROID }), 'android', 'tiada tawaran lagi: jalan menu');
});
test('pelayar dalam app lain disuruh buka pelayar biasa', () => {
  for (const x of [' Instagram 300.0', ' [FBAN/FBIOS;FBAV/400]', ' musical_ly_30 BytedanceWebview']) assert.equal(cara({ ua: IPHONE + x }), 'luar');
  assert.equal(cara({ ua: ANDROID + ' Instagram 300.0' }), 'luar');
});
test('tidak keluar dalam app yang dipasang, selepas dipasang, atau semasa ditunda', () => {
  const kini = 1e12, hari = 864e5;
  assert.equal(boleh({ cara: 'terus', kini }), true);
  assert.equal(boleh({ cara: null, kini }), false);
  assert.equal(boleh({ cara: 'iphone', dalamApp: true, kini }), false);
  assert.equal(boleh({ cara: 'iphone', rekod: { siap: 1 }, kini }), false);
  assert.equal(boleh({ cara: 'terus', rekod: { tunda: kini }, kini: kini + (HARI_TUNDA - 1) * hari }), false);
  assert.equal(boleh({ cara: 'terus', rekod: { tunda: kini }, kini: kini + HARI_TUNDA * hari }), true);
});
