import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { halamanPalsu } from './bantu.js';
const akar = new URL('../', import.meta.url), baca = f => readFileSync(new URL(f, akar), 'utf8'), js = d => readdirSync(new URL(d, akar)).filter(f => f.endsWith('.js')).map(f => d + f), JS = [...js('js/'), ...js('js/bab/'), ...js('js/bahan/')];

test('luar talian: setiap fail yang diperlukan ada dalam senarai simpanan, dan tiada yang hilang', () => {
  const s = baca('sw.js'), F = new Function(`${s.slice(s.indexOf('const C ='), s.indexOf('const TUNGGU'))} return F;`)();
  assert.deepEqual(F.filter(f => f.startsWith('js/')).sort(), [...JS].sort());
  for (const f of F) assert.ok(existsSync(new URL(f, akar)), f);
  for (const [, f] of baca('gaya.css').matchAll(/url\((fonts\/[^)]+)\)/g)) assert.ok(F.includes(f), f);
});
test('simpanan app ini tidak bercampur dengan app Matematik yang sealamat', () => {
  for (const f of [...JS, 'sw.js']) assert.doesNotMatch(baca(f), /spm-pantas/, f); assert.match(baca('sw.js'), /startsWith\('spm-arab'\)/);
  for (const f of JS) for (const [, k] of baca(f).matchAll(/(?:local|session)Storage\.(?:get|set)Item\('([^']+)'/g)) assert.match(k, /^spm-arab-/, f);
});
test('setiap import menunjuk kepada fail dan nama yang wujud', async () => {
  halamanPalsu(); let n = 0;
  for (const f of JS) for (const [, nama, dari] of baca(f).matchAll(/(?:import|export) \{([^}]*)\} from '([^']+)'/g)) {
    const M = await import(new URL(dari, new URL(f, akar))); for (const x of nama.split(',').map(x => x.trim().split(' as ')[0]).filter(Boolean)) { n++; assert.ok(x in M, `${f}: ${x} daripada ${dari}`); }
  }
  assert.ok(n > 150, String(n));
});
test('ikon, manifest dan gambar kongsi wujud', () => { const m = JSON.parse(baca('manifest.webmanifest')); for (const i of m.icons) assert.ok(existsSync(new URL(i.src, akar)), i.src); for (const f of ['ikon-180.png', 'kongsi.jpg', '.nojekyll']) assert.ok(existsSync(new URL(f, akar)), f); });
// Dikecualikan: ayat WhatsApp yang ditulis bagi pihak pelajar, dan "murid" sebagai maksud تِلْمِيذ dalam bahan.
test('bahasa sopan dan baku dalam app', () => {
  const R = /\b(kau|engkau|aku|korang|tak|dah|nak|lepas tu|macam|bagi tahu|tengok)\b/gi;
  for (const f of ['index.html', 'README.md', ...JS]) {
    const s = baca(f).replace(/^\s*\/\/.*$/gm, '').replace(/PUJIAN = \[.*?\];/s, '').replace(/'Nak kongsi[^']*'/, ''), L = [...s.matchAll(R)].map(m => s.slice(Math.max(0, m.index - 25), m.index + 25));
    assert.deepEqual(L, [], f); if (!/bab\/|bahan\/|kata\.js/.test(f)) assert.doesNotMatch(s, /\bmurid\b/i, f);
  }
});
