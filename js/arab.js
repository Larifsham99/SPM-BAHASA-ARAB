// Huruf dan baris Arab. Semua teks Arab dalam app ditulis berbaris penuh; baris dibuang bila perlu sahaja.
export const FATHAH = '\u064e', KASRAH = '\u0650', DHAMMAH = '\u064f', SUKUN = '\u0652', SHADDAH = '\u0651', FATHATAIN = '\u064b', DHAMMATAIN = '\u064c', KASRATAIN = '\u064d', ALIF_KECIL = '\u0670';
const TANDA = '\u064b-\u0652\u0670', SEMUA = new RegExp(`[${TANDA}]`, 'g'), ZWJ = '\u200d';
export const NAMA_BARIS = { [FATHAH]: 'fathah', [KASRAH]: 'kasrah', [DHAMMAH]: 'dhammah', [SUKUN]: 'sukun', [SHADDAH]: 'shaddah', [FATHATAIN]: 'fathatain', [DHAMMATAIN]: 'dhammatain', [KASRATAIN]: 'kasratain' };
export const buang = s => s.replace(SEMUA, '');
export const adaArab = s => /[\u0621-\u064a]/.test(s);
// Shaddah dahulu, kemudian vokal. Papan kekunci dan sumber lain kadang-kadang terbalik.
export const kemas = s => s.replace(new RegExp(`[${TANDA}]{2,}`, 'g'), b => [...new Set(b)].sort((x, y) => (y === SHADDAH) - (x === SHADDAH) || x.localeCompare(y)).join(''));
// Perkataan jadi senarai huruf dengan barisnya: [{ h: 'ك', b: 'ِ' }, …]
export const belah = s => [...s.matchAll(new RegExp(`([^${TANDA}])([${TANDA}]*)`, 'g'))].map(m => ({ h: m[1], b: m[2] }));
export const cantum = L => L.map(z => z.h + z.b).join('');

// ---------- banding jawapan ----------
const TATWIL = /[\u0640\u200c-\u200f\u202a-\u202e\u2066-\u2069]/g;
export const ringkas = s => buang(s.replace(TATWIL, '')).replace(/[.،؛:!؟?"'“”«»()\[\]\-–]/g, ' ').replace(/\s+/g, ' ').trim();
// Bentuk longgar: hamzah, ta marbutah dan alif maqsurah disamakan. Dipakai untuk membezakan "salah ejaan" daripada "salah perkataan".
export const longgar = s => ringkas(s).replace(/[أإآٱ]/g, 'ا').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ء/g, '');
// Perkataan tanpa baris akhirnya (i'rab). Baris di dalam dikekalkan supaya مِنْ tidak disangka مَنْ.
export const tanpaIrab = k => kemas(k).replace(/\u064bا$/, '').replace(/\u064bى$/, 'َى').replace(/[\u064b-\u0650\u0652]+$/, '');
// Batang untuk mencari dalam kamus: tanpa i'rab, tanpa ال, tanpa shaddah huruf syamsiyyah.
export const batang = k => tanpaIrab(k).replace(/^ال\u0650?(?=[^\u064b-\u0652]{1})(?=..)/, '').replace(/^(.)\u0651/, '$1').replace(/^ا[\u064e-\u0650]/, 'ا');
const tanpaAl = s => s.split(' ').map(k => k.replace(/^(ال)(?=..)/, '')).join(' ');
// 'betul', 'ejaan' (perkataan betul, ejaan silap) atau 'salah'. terima: satu atau beberapa jawapan berbaris.
export function banding(ditulis, terima, { al = true } = {}) {
  const t = ringkas(ditulis), T = [terima].flat().map(ringkas); if (!t) return 'salah';
  const sama = (a, b) => a === b || (al && tanpaAl(a) === tanpaAl(b));
  if (T.some(x => sama(t, x))) return 'betul';
  return T.some(x => sama(longgar(t), longgar(x))) ? 'ejaan' : 'salah';
}
// Banding baris huruf demi huruf. Alif, waw dan ya panjang serta huruf ال tidak wajib ditulis sukunnya.
export const barisSama = (a, b) => { const X = belah(kemas(a)), Y = belah(kemas(b)); return X.length === Y.length && X.every((x, i) => x.h === Y[i].h && x.b === Y[i].b); };

// ---------- paparan ----------
export const A = (s, c = '') => `<bdi class="ar${c ? ' ' + c : ''}" lang="ar" dir="rtl">${s}</bdi>`;
const PUTUS = new Set([...'اأإآٱدذرزوؤةىء']);
const sambung = (a, b) => /[\u0620-\u064a]/.test(a) && /[\u0620-\u064a]/.test(b) && !PUTUS.has(a) && b !== 'ء';
// Warnakan beberapa huruf dalam satu perkataan. ZWJ di sempadan mengekalkan huruf bersambung dalam semua pelayar.
// pilih(i, huruf, senarai) memulangkan nama kelas atau ''. Lam-alif tidak dipisahkan kerana keduanya satu bentuk.
export function warna(kata, pilih) {
  const L = belah(kata), K = L.map((z, i) => pilih(i, z, L) || '');
  for (let i = 0; i < L.length - 1; i++) if (L[i].h === 'ل' && 'اأإآ'.includes(L[i + 1].h)) K[i] = K[i + 1] = K[i + 1] || K[i];
  let s = '', i = 0;
  while (i < L.length) {
    let j = i; while (j < L.length && K[j] === K[i]) j++;
    const depan = i && sambung(L[i - 1].h, L[i].h) ? ZWJ : '', akhir = j < L.length && sambung(L[j - 1].h, L[j].h) ? ZWJ : '', isi = depan + cantum(L.slice(i, j)) + akhir;
    s += K[i] ? `<span class="${K[i]}">${isi}</span>` : isi; i = j;
  }
  return s;
}
export const hujung = (kata, n = 1, c = 'jadi') => warna(kata, (i, z, L) => i >= L.length - n ? c : '');
export const pangkal = (kata, n = 1, c = 'jadi') => warna(kata, i => i < n ? c : '');
export const hurufKe = (kata, n, c = 'jadi') => warna(kata, i => i === n ? c : '');
// Warnakan tiga huruf akar di dalam sebuah perkataan. Dicari dari belakang supaya huruf tambahan di depan tidak tersilap.
export function akarNyala(kata, akar, c = 'nyala') {
  const L = belah(kata), R = [...akar], kena = new Set();
  for (let i = L.length - 1, j = R.length - 1; i >= 0 && j >= 0; i--) if (L[i].h === R[j]) { kena.add(i); j--; }
  return warna(kata, i => kena.has(i) ? c : '');
}
export const angka = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
export const lafaz = s => buang(s).replace(/\s+/g, ' ').trim();
