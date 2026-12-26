// Pemeriksa ejaan ringkas untuk ayat dan karangan yang ditaip pelajar. Ia menyemak kesilapan yang paling kerap sahaja:
// hamzah yang tertinggal, hamzah yang tidak perlu, ta marbutah dan alif maqsurah. Ia bukan penyemak tatabahasa.
import { ringkas, longgar } from './arab.js';

// Perkataan yang mesti ada hamzah pada huruf pertama. Fi'il seperti أذهب tidak disenaraikan kerana اذهب (pergilah) juga betul.
const HAMZAH = `إلى إلا أو إذا أنا أنت أنتم أنتما أم أب أخ أخت أسرة أسرت أحمد أصدقاء أولاد أيضا أكثر أكبر أفضل أهم أيام أول أمام أي أين أكل أخذ أرسل أكرم أعطى أريد أحب أعمال أخلاق أطفال أشخاص أسباب أستاذ أسبوع أهل أصبح أصبحت أما أقلام أبواب إنسان إسلام إسلامي إسلامية إنترنت أنشطة أهمية أمس أغلق أمراض أدب أمة أموال أوقات أحسن أجمل أحوال أسعار أسنان أعضاء أفراد أقارب أربعة أربع أربعون أحد إخلاص إكرام أرز أرض أسواق أماكن أمام أجهزة أخبار أخطار أطراف أطباء أغنياء أقوياء أقرباء أمهات آباء أخيرا أولا أحيانا أشعر`.split(/\s+/);
const buka = s => s.replace(/^[أإآ]/, 'ا'), PETA = new Map(HAMZAH.map(h => [buka(h), h]));
PETA.set('ان', 'إن atau أن'); PETA.set('انه', 'إنه atau أنه'); PETA.set('انها', 'إنها atau أنها'); PETA.set('لان', 'لأن'); PETA.set('لانه', 'لأنه'); PETA.set('لانها', 'لأنها'); for (const h of ['ني', 'نا', 'ك', 'كم', 'هم']) { PETA.set('ان' + h, `إن${h} atau أن${h}`); PETA.set('لان' + h, 'لأن' + h); } PETA.set('الان', 'الآن'); PETA.set('القران', 'القرآن'); PETA.set('مراة', 'مرآة'); PETA.set('المراة', 'المرأة'); PETA.set('مسؤل', 'مسؤول');
const TITIK = new Map([['فى', 'في'], ['الي', 'إلى'], ['حتي', 'حتى'], ['الذى', 'الذي'], ['التى', 'التي'], ['هى', 'هي'], ['لدي', 'لدى'], ['المستشفي', 'المستشفى']]);
// Hamzah di bawah alif tidak dipakai pada fi'il dan masdar lima atau enam huruf: اجتهد، استخدام، انطلاق
const WASAL = /^إ(?:ست...|.ت..|نطل|نصر|نتب|نكس|نقط|نضم|نشغ|نخف|سم$|بن$|بنة$|ثنان$|ثنين$|ثنا$|مرأة$)/, BUKAN_WASAL = /^إ(?:نتاج|نترنت|متاع|فتاء|ستراتيج|ستاد|رتري)/;
// Perkataan betul yang huruf awalnya kebetulan sama dengan huruf sambung و ف ب ل ك
const SAH = /^[وف]?(?:كانت|كانا|كانوا|كانتا|واحد|واحدة|واحدا|لامس|لامست|فاهم|فاهمة)$/;
const BUKAN_TA = /(?:الله|وجه|مياه|فقه|انتباه|اتجاه|شبه|كره|فواكه|توجه|منبه|نزيه|شبيه|سفيه|تنبيه|توجيه|ترفيه|نبيه|تافه)$/;

export function semakEjaan(teks) {
  const L = [], ada = new Set(), tambah = (kata, betul, t) => { if (!ada.has(kata)) { ada.add(kata); L.push({ kata, betul, t }); } };
  for (const kata of ringkas(teks).split(' ').filter(Boolean)) {
    if (TITIK.has(kata)) { tambah(kata, TITIK.get(kata), 'ya dan alif maqsurah tertukar'); continue; }
    if (SAH.test(kata)) continue;
    const [, depan, isi] = kata.match(/^((?:[وف](?=.{2}))?(?:[بلك](?=.{3}))?(?:ال(?=.{2}))?)(.+)$/);
    const cari = PETA.get(kata) || PETA.get(isi) || PETA.get(isi.replace(/(?:ها|هم|هن|ه|كم|ك|نا|ي)$/, ''));
    if (cari && !/^[أإآ]/.test(kata)) {
      const t = PETA.get(kata) || PETA.get(isi) ? cari : cari + isi.slice(buka(cari).length);
      tambah(kata, PETA.has(kata) ? t : depan + t, 'hamzah tertinggal'); continue;
    }
    if (WASAL.test(isi) && !BUKAN_WASAL.test(isi)) { tambah(kata, depan + 'ا' + isi.slice(1), 'tidak perlu hamzah'); continue; }
    if (/^(?:و|ف)?(?:ب|ك)?ال..+ه$|^(?:و|ف)?لل.+ه$/.test(kata) && !BUKAN_TA.test(kata) && !/^[وفبل]*والد/.test(kata)) tambah(kata, kata.slice(0, -1) + 'ة', 'ta marbutah perlu dua titik');
  }
  return L;
}
export const bilKata = teks => ringkas(teks).split(' ').filter(k => /[\u0621-\u064a]/.test(k)).length;

// ---------- wazan ----------
// Rangka huruf sesuatu perkataan dibandingkan dengan wazan: ف ع ل boleh jadi apa-apa huruf, huruf lain mesti sama.
const HURUF = '[\u0621-\u063a\u0641-\u064a]', asas = s => ringkas(s).replace(/^ال(?=...)/, '');
export const cocokWazan = (kata, wazan) => { const k = asas(kata), w = asas(wazan), r = [...w].map(h => 'فعل'.includes(h) ? HURUF : h).join(''); return new RegExp(`^${r}$`).test(k); };

// ---------- semakan automatik bagi ayat yang ditulis sendiri ----------
// Perkataan yang diminta boleh berubah hujungnya mengikut kes, dan fi'il boleh berubah awalannya mengikut pembuat.
const adaKata = (teks, a) => { const x = longgar(a).replace(/^ال(?=..)/, ''), T = longgar(teks); return [x, x.replace(/ون$/, 'ين'), x.replace(/و$/, 'ي'), x.replace(/و$/, 'ا'), x.replace(/ا$/, 'ي'), /^ي..../.test(x) ? x.slice(1) : x].some(y => T.includes(y)); };
export function semakAyat(teks, { ada = [], min = 3, wazan = '', kata = '' } = {}) {
  const n = bilKata(teks), E = semakEjaan(teks), L = [];
  if (wazan) L.push({ ok: cocokWazan(kata, wazan), t: 'Contoh perkataan sepadan dengan rangka wazan' }, { ok: !!ringkas(kata) && adaKata(teks, kata), t: 'Perkataan contoh itu digunakan dalam ayat' });
  if (ada.length) L.push({ ok: ada.every(a => adaKata(teks, a)), t: 'Frasa yang diminta ada dalam ayat' });
  L.push({ ok: n >= min, t: `Panjang ayat: ${n} perkataan${n >= min ? '' : ` (tulis sekurang-kurangnya ${min})`}` });
  L.push({ ok: !E.length, t: E.length ? 'Ejaan perlu disemak' : 'Tiada kesilapan hamzah yang dikesan', E });
  return L;
}
