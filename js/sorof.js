// Enjin sorof: mengisi akar ke dalam wazan, tasrif fi'il sahih, dan perubahan isim.
// Hanya untuk akar tiga huruf yang sihat (tiada huruf 'illah, tiada huruf ganda). Fi'il lain ditulis sendiri dalam kata.js.
import { FATHAH as F, KASRAH as K, DHAMMAH as D, SUKUN as S, SHADDAH as W, FATHATAIN as FF, DHAMMATAIN as DD, KASRATAIN as KK, belah } from './arab.js';

// ---------- wazan ----------
// k madhi, y mudhari', d masdar, f ism fa'il, u ism maf'ul, kp madhi majhul, yp mudhari' majhul
export const BAB = {
  2: { k: 'فَعَّلَ', y: 'يُفَعِّلُ', d: 'تَفْعِيل', f: 'مُفَعِّل', u: 'مُفَعَّل', kp: 'فُعِّلَ', yp: 'يُفَعَّلُ' },
  3: { k: 'فَاعَلَ', y: 'يُفَاعِلُ', d: 'مُفَاعَلَة', f: 'مُفَاعِل', u: 'مُفَاعَل', kp: 'فُوعِلَ', yp: 'يُفَاعَلُ' },
  4: { k: 'أَفْعَلَ', y: 'يُفْعِلُ', d: 'إِفْعَال', f: 'مُفْعِل', u: 'مُفْعَل', kp: 'أُفْعِلَ', yp: 'يُفْعَلُ' },
  5: { k: 'تَفَعَّلَ', y: 'يَتَفَعَّلُ', d: 'تَفَعُّل', f: 'مُتَفَعِّل', u: 'مُتَفَعَّل', kp: 'تُفُعِّلَ', yp: 'يُتَفَعَّلُ' },
  6: { k: 'تَفَاعَلَ', y: 'يَتَفَاعَلُ', d: 'تَفَاعُل', f: 'مُتَفَاعِل', u: 'مُتَفَاعَل', kp: 'تُفُوعِلَ', yp: 'يُتَفَاعَلُ' },
  7: { k: 'اِنْفَعَلَ', y: 'يَنْفَعِلُ', d: 'اِنْفِعَال', f: 'مُنْفَعِل', u: 'مُنْفَعَل', kp: 'اُنْفُعِلَ', yp: 'يُنْفَعَلُ' },
  8: { k: 'اِفْتَعَلَ', y: 'يَفْتَعِلُ', d: 'اِفْتِعَال', f: 'مُفْتَعِل', u: 'مُفْتَعَل', kp: 'اُفْتُعِلَ', yp: 'يُفْتَعَلُ' },
  10: { k: 'اِسْتَفْعَلَ', y: 'يَسْتَفْعِلُ', d: 'اِسْتِفْعَال', f: 'مُسْتَفْعِل', u: 'مُسْتَفْعَل', kp: 'اُسْتُفْعِلَ', yp: 'يُسْتَفْعَلُ' },
};
export const isiWazan = (wazan, akar) => { const [a, b, c] = [...akar]; return wazan.replace(/[فعل]/g, h => ({ ف: a, ع: b, ل: c }[h])); };

// ---------- fi'il ----------
export const DIRI = ['huwa', 'humaL', 'hum', 'hiya', 'humaP', 'hunna', 'anta', 'antumaL', 'antum', 'anti', 'antumaP', 'antunna', 'ana', 'nahnu'];
export const DHAMIR = { huwa: 'هُوَ', humaL: 'هُمَا', hum: 'هُمْ', hiya: 'هِيَ', humaP: 'هُمَا', hunna: 'هُنَّ', anta: 'أَنْتَ', antumaL: 'أَنْتُمَا', antum: 'أَنْتُمْ', anti: 'أَنْتِ', antumaP: 'أَنْتُمَا', antunna: 'أَنْتُنَّ', ana: 'أَنَا', nahnu: 'نَحْنُ' };
export const MAKSUD_DIRI = { huwa: 'dia (seorang lelaki)', humaL: 'mereka berdua (lelaki)', hum: 'mereka (ramai lelaki)', hiya: 'dia (seorang perempuan)', humaP: 'mereka berdua (perempuan)', hunna: 'mereka (ramai perempuan)', anta: 'anda (seorang lelaki)', antumaL: 'anda berdua', antum: 'anda semua (ramai lelaki)', anti: 'anda (seorang perempuan)', antumaP: 'anda berdua', antunna: 'anda semua (ramai perempuan)', ana: 'saya', nahnu: 'kami atau kita' };
const HUJUNG = {
  madhi: [F, F + 'ا', D + 'وا', F + 'ت' + S, F + 'ت' + F + 'ا', S + 'ن' + F, S + 'ت' + F, S + 'ت' + D + 'م' + F + 'ا', S + 'ت' + D + 'م' + S, S + 'ت' + K, S + 'ت' + D + 'م' + F + 'ا', S + 'ت' + D + 'ن' + W + F, S + 'ت' + D, S + 'ن' + F + 'ا'],
  marfu: [D, F + 'ان' + K, D + 'ون' + F, D, F + 'ان' + K, S + 'ن' + F, D, F + 'ان' + K, D + 'ون' + F, K + 'ين' + F, F + 'ان' + K, S + 'ن' + F, D, D],
  manshub: [F, F + 'ا', D + 'وا', F, F + 'ا', S + 'ن' + F, F, F + 'ا', D + 'وا', K + 'ي', F + 'ا', S + 'ن' + F, F, F],
  majzum: [S, F + 'ا', D + 'وا', S, F + 'ا', S + 'ن' + F, S, F + 'ا', D + 'وا', K + 'ي', F + 'ا', S + 'ن' + F, S, S],
};
const AWALAN = 'ييي' + 'تتي' + 'تتت' + 'تتت' + 'أن';
// Huruf akhir bertemu huruf sama pada hujungnya: ن + ن jadi نّ.
const cantumHujung = (dasar, h) => { const akhir = dasar.at(-1); return h[0] === S && h[1] === akhir ? dasar + W + h.slice(2) : dasar + h; };
const dasarFiil = s => s.slice(0, -1);
export const madhi = (v, d) => cantumHujung(dasarFiil(v.k), HUJUNG.madhi[DIRI.indexOf(d)]);
export const mudhari = (v, d, kes = 'marfu', y = v.y) => { const i = DIRI.indexOf(d); return AWALAN[i] + cantumHujung(dasarFiil(y).slice(1), HUJUNG[kes][i]); };
export function amr(v, d) {
  const s = mudhari(v, d, 'majzum').slice(2), L = belah(v.y); // buang huruf ta dan barisnya
  if (v.k.startsWith('أ')) return 'أ' + F + s;
  return belah(s)[0].b === S ? 'ا' + (L.at(-2).b === D ? D : K) + s : s;
}
export const madhiPasif = (v, d) => madhi({ k: v.kp }, d);
export const mudhariPasif = (v, d, kes) => mudhari(v, d, kes, v.yp);

// ---------- isim ----------
// kes: 'r' marfu', 'n' manshub, 'j' majrur. rupa: 'al' (ada ال), 'nun' (bertanwin), 'idh' (mudhaf)
const SYAMSI = new Set([...'تثدذرزسشصضطظلن']);
export const al = s => { const L = belah(s); if (s.startsWith('ا' + K)) return 'ال' + K + 'ا' + s.slice(2); return 'ال' + (SYAMSI.has(L[0].h) ? L[0].h + W + L[0].b + s.slice(1 + L[0].b.length) : s); };
const VOKAL = { r: D, n: F, j: K }, TANWIN = { r: DD, n: FF, j: KK };
const dasarP = s => s.endsWith('ة') ? s.slice(0, -1) + 'ت' : s;
const pakai = (s, rupa) => rupa === 'al' ? al(s) : s;
// Tunggal atau jamak taksir. diptot: tidak menerima tanwin.
export function tunggal(s, kes, rupa, diptot = false) {
  if (rupa === 'nun') {
    if (diptot) return s + (kes === 'r' ? D : F);
    if (kes === 'n' && !/[ةأ]$|اء$/.test(s)) return s + FF + 'ا';
    return s + TANWIN[kes];
  }
  return pakai(rupa === 'idh' ? dasarIdh(s) : s, rupa) + VOKAL[kes];
}
const dasarIdh = s => s; // ta marbutah kekal di hujung mudhaf yang diikuti isim zahir
export const dua = (s, kes, rupa) => { const t = pakai(dasarP(s), rupa); return t + F + (kes === 'r' ? 'ا' : 'ي' + S) + (rupa === 'idh' ? '' : 'ن' + K); };
export const ramaiL = (s, kes, rupa) => { const t = pakai(s, rupa); return t + (kes === 'r' ? D + 'و' : K + 'ي') + (rupa === 'idh' ? '' : 'ن' + F); };
export const ramaiP = (s, kes, rupa) => { const t = pakai(s, rupa), v = kes === 'r' ? 'r' : 'j'; return t + (rupa === 'nun' ? TANWIN : VOKAL)[v]; };

// ---------- sambung perkataan jadi ayat ----------
// Baris hamzah wasal hilang di tengah ayat, dan huruf sukun di hadapan ا mendapat baris supaya boleh disebut.
export function ayat(...kata) {
  const L = kata.flat().filter(Boolean).join(' ').split(' ');
  for (let i = 1; i < L.length; i++) {
    if (/^ا[\u064f\u0650]/.test(L[i]) && !/[.!؟:]$/.test(L[i - 1])) L[i] = 'ا' + L[i].slice(2);
    if (/^ا/.test(L[i]) && L[i - 1].endsWith(S)) L[i - 1] = L[i - 1] === 'مِنْ' ? 'مِنَ' : L[i - 1].slice(0, -1) + (/(ه|ك|ت)[\u064f]م\u0652$/.test(L[i - 1]) ? D : K);
  }
  return L.join(' ');
}
