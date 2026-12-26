import test from 'node:test';
import assert from 'node:assert/strict';
import { kotak, teks, HAD, ayatWhatsApp, pautanWhatsApp, JENIS } from '../js/cadangan.js';
const simpanan = () => { const m = {}; return { getItem: k => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; };

test('tanpa alamat: disimpan, tiada permintaan', async () => {
  const p = kotak({ alamat: '', simpanan: simpanan(), ambil: () => assert.fail('tidak patut hantar') });
  assert.equal(await p.tambah('Cadangan', ' hai '), 'simpan');
  assert.equal(p.baca()[0].mesej, 'hai');
});
test('pelayan terima: baris gilir kosong, badan lengkap', async () => {
  const B = [], p = kotak({ alamat: 'https://x', simpanan: simpanan(), ambil: async (_, o) => { B.push(JSON.parse(o.body)); return { ok: true }; } });
  assert.equal(await p.tambah('Soalan silap', 'a'.repeat(HAD + 5), { rujuk: 'r' }), 'sampai');
  assert.equal(p.baca().length, 0); assert.equal(B[0].mesej.length, HAD); assert.equal(B[0].soalan.rujuk, 'r'); assert.ok(B[0].id && B[0].masa);
});
test('gagal atau tiada internet: kekal, dihantar kemudian', async () => {
  const s = simpanan(); let mod = 'putus', n = 0;
  const p = kotak({ alamat: 'https://x', simpanan: s, ambil: async () => { if (mod === 'putus') throw new Error(); if (mod === 'ralat') return { ok: false }; n++; return { ok: true }; } });
  assert.equal(await p.tambah('Cadangan', '1'), 'simpan'); mod = 'ralat';
  assert.equal(await p.tambah('Cadangan', '2'), 'simpan'); assert.equal(p.baca().length, 2);
  mod = 'ok'; await p.hantar(); assert.equal(p.baca().length, 0); assert.equal(n, 2);
});
test('dua serentak: setiap satu dihantar sekali', async () => {
  const id = [], p = kotak({ alamat: 'https://x', simpanan: simpanan(), ambil: async (_, o) => { await new Promise(r => setTimeout(r, 5)); id.push(JSON.parse(o.body).id); return { ok: true }; } });
  assert.deepEqual(await Promise.all([p.tambah('Cadangan', '1'), p.tambah('Cadangan', '2')]), ['sampai', 'sampai']);
  assert.equal(id.length, 2); assert.equal(new Set(id).size, 2);
});
test('simpanan disekat: gagal, bukan ralat', async () => assert.equal(await kotak({ alamat: '', simpanan: null }).tambah('Cadangan', 'x'), 'gagal'));
test('teks: perkataan bergaris, tempat kosong dan huruf berwarna kekal boleh dibaca', () => {
  assert.equal(teks('Pilih. <bdi class="ar" lang="ar" dir="rtl">ذَهَبَ <u>الطَّالِبُ</u> <span class="kosong" role="img" aria-label="tempat kosong"></span></bdi>'), 'Pilih. ذَهَبَ [الطَّالِبُ] ____');
  assert.equal(teks('<bdi class="ar">كَتَ<span class="nyala">بَ</span></bdi> &lt; 5'), 'كَتَبَ < 5');
});

test('WhatsApp: nombor betul, ayat lengkap untuk setiap jenis', () => {
  for (const j of JENIS) {
    const u = new URL(pautanWhatsApp(j, ' 50% & x + 1 #2 '));
    assert.equal(u.origin + u.pathname, 'https://wa.me/60107708277');
    const m = u.searchParams.get('text'); assert.equal(m, ayatWhatsApp(j, '50% & x + 1 #2'));
    assert.ok(m.includes('50% & x + 1 #2')); assert.doesNotMatch(m, /undefined|null/);
  }
});
test('WhatsApp: laporan sertakan soalan, tanpa jawapan pelajar jika belum menjawab', () => {
  const s = { rujuk: 'r1', bank: 3, soalan: 'Cari x', pilihan: ['1', '2', '3', '4'], jawapan: 'B', dipilih: null };
  const m = ayatWhatsApp('Soalan silap', 'salah', s);
  assert.match(m, /Cari x\nA\. 1\nB\. 2\nC\. 3\nD\. 4\nJawapan app: B\nRujukan: r1/); assert.doesNotMatch(m, /Jawapan saya/);
  assert.match(ayatWhatsApp('Soalan silap', 'salah', { ...s, dipilih: 'C' }), /Jawapan saya: C/);
});
