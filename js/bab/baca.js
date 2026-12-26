// Bab: kosa kata dan sinonim, kefahaman petikan, idea utama (Kertas 1 Bahagian Dua).
import { A, P, S, G, KOSONG, soalan, lbl, jadual, senarai, petik, pick, shuffle, ambil, belah, hujung, besarkan, tanpaIrab, al, madhi, tunggal, ramaiP, milik } from '../bina.js';
import { TEMA, SINONIM, ANTONIM } from '../bahan/kosa.js';
import { PETIKAN, IDEA } from '../bahan/petikan.js';

// ---------- kosa kata ----------
// Perkataan yang maksudnya terlalu dekat tidak diletakkan bersama sebagai pilihan.
const DEKAT = [
  ['mengadakan', 'menganjurkan'], ['makan', 'mengambil makanan', 'minum'], ['menonton', 'mendengar'], ['persatuan', 'pertubuhan'], ['bahaya', 'mudarat', 'ketagihan'], ['surat, mesej', 'e-mel', 'perhubungan'], ['komputer', 'teknologi', 'internet'], ['kecergasan', 'kekuatan', 'kelajuan'],
  ['pekerjaan', 'jawatan', 'kerja, amalan', 'kakitangan'], ['kemahiran', 'pengalaman', 'peluang'], ['syarikat', 'pejabat, meja'], ['perlawanan', 'perlumbaan', 'persaingan', 'kejohanan', 'pertandingan', 'latihan'], ['rehat', 'tidur'], ['kesihatan', 'sihat, sejahtera', 'kekuatan'], ['rawatan', 'pencegahan', 'penjagaan', 'ubat'],
  ['kejujuran', 'jujur', 'amanah', 'ikhlas', 'keikhlasan'], ['adab', 'akhlak', 'beradab', 'maruah, budi pekerti mulia', 'contoh teladan'], ['tanah air', 'negara', 'warganegara'], ['keamanan, salam', 'keselamatan', 'perpaduan'], ['lawatan, perjalanan', 'pengembaraan', 'pelancongan', 'pelancong'],
  ['alam sekitar', 'alam semula jadi'], ['wang, harta', 'harga', 'potongan harga'], ['siang', 'pagi', 'tengah hari'], ['malam', 'petang'], ['sedikit', 'kecil', 'pendek'], ['besar', 'panjang, tinggi', 'luas', 'banyak'], ['mahu', 'suka', 'gembira'], ['menang', 'berjaya'], ['merawat, menjaga', 'menjaga', 'mengambil berat', 'membantu'],
  ['menyampaikan ucapan', 'berkata'], ['oleh sebab itu', 'kerana', 'disebabkan oleh', 'demi'], ['juga', 'begitu juga', 'selain itu', 'bersama'], ['akhir sekali', 'sebagai penutup', 'kemudian'], ['kita wajib', 'sepatutnya', 'penting untuk'], ['setiap, semua', 'sebahagian', 'banyak daripada'], ['program', 'aktiviti'],
  ['keputusan', 'markah', 'kejayaan'], ['ilmu', 'pengetahuan', 'pelajaran', 'mata pelajaran', 'mengulang kaji'], ['penulisan', 'pembacaan', 'perkataan, ucapan', 'ayat'], ['orang miskin', 'orang yang susah', 'mangsa'], ['masyarakat', 'rakyat', 'warganegara'], ['bantuan', 'derma', 'sedekah', 'kerja sukarela'], ['kebahagiaan', 'kasih sayang'],
  ['bahagia', 'menyeronokkan', 'tenang'], ['berfaedah', 'penting', 'sesuai', 'cemerlang'], ['laman, tapak', 'rangkaian', 'skrin'], ['universiti', 'fakulti, kolej'], ['pengajian', 'kuliah', 'bidang pengkhususan', 'tamat pengajian'], ['guru', 'ustaz, profesor'], ['faedah', 'perkhidmatan', 'cara, kemudahan'], ['kegagalan', 'kekalahan', 'kalah, rugi'],
  ['juara, wira', 'pemenang', 'kemenangan'], ['penyakit', 'pesakit', 'keletihan', 'kelemahan'], ['doktor', 'jururawat'], ['kemurahan hati', 'pemurah, mulia', 'belas kasihan', 'kebaikan'], ['kejahatan', 'kedengkian', 'pengkhianatan', 'kesombongan'], ['masa', 'jam', 'sekarang'], ['tamat', 'meninggalkan'], ['bersungguh-sungguh', 'rajin', 'melakukan, mengamalkan'],
];
const suku = m => new Set(m.toLowerCase().split(/[\s,()-]+/).filter(Boolean));
const serupa = (x, y) => { const X = suku(x), Y = suku(y); return [...X].some(a => Y.has(a)) || DEKAT.some(d => d.includes(x) && d.includes(y)); };
// Tiga perkataan setema yang maksudnya jelas berlainan
const kawan = (k, L, n = 3) => { const P = []; for (const x of shuffle(L)) if (x !== k && ![k, ...P].some(y => serupa(x.m, y.m))) { P.push(x); if (P.length === n) break; } return P; };
const temaRawak = () => pick(TEMA);
const adaJamak = TEMA.filter(t => !['kerja', 'hubung', 'sifat', 'masa'].includes(t.id)).map(t => ({ ...t, kata: t.kata.filter(k => k.j) })).filter(t => t.kata.length > 5);
const tablo = (...B) => jadual(null, ...B);

// ---------- sinonim dan antonim ----------
const FIIL = new Set(['تَنَاوَلَ', 'يُسَاعِدُ', 'عَلَّمَ', 'يَحْتَرِسُ', 'تَعِيشُ', 'رَجَعَ', 'جَلَسَ', 'حَضَرَ', 'أَرْسَلَ', 'شَاهَدْتُ', 'يَسْتَطِيعُ', 'يَدْخُلُ', 'اِفْتَتَحَ', 'نَزَلَ', 'بَدَأَ', 'يَجْتَمِعُ', 'فَتَحَ', 'ضَحِكَ', 'يَتَأَخَّرُ', 'يُسْرِعُ']);
const DEKAT_S = [['جَيِّدٌ', 'مُتَفَوِّقٌ', 'سَعِيدٌ'], ['اللَّوَازِمَ', 'البَضَائِعَ', 'المَأْكُولَاتِ'], ['طَرِيقِ', 'وَسِيلَةٌ'], ['مُتَنَوِّعَةٌ', 'كَثِيرَةٌ', 'عَظِيمَةٌ'], ['الأَطْفَالُ', 'الطُّلَّابُ', 'الأُسْرَةُ'], ['السُّرُورُ', 'سَعِيدٌ', 'النَّجَاحِ'], ['مَنَافِعُ', 'المُفِيدَةَ', 'ضَرُورِيٌّ'], ['رَجَعَ', 'حَضَرَ'], ['الجَوَائِزَ', 'البَضَائِعَ', 'النَّجَاحِ'], ['المُفِيدَةَ', 'جَيِّدٌ'], ['عَظِيمَةٌ', 'ضَرُورِيٌّ', 'مُتَفَوِّقٌ'], ['عَصْرِنَا', 'سَنَةٍ', 'العُطْلَةِ']];
const DEKAT_A = [['السُّرُورَ', 'سَعِيدٌ', 'ضَحِكَ'], ['بَدَأَ', 'اِفْتَتَحَ', 'الِافْتِتَاحِ', 'نِهَايَةِ', 'فَتَحَ'], ['يَتَأَخَّرُ', 'مُبَكِّرًا', 'يُسْرِعُ'], ['مُفِيدَةٌ', 'الخَيْرَ', 'السَّلْبِيَّةِ'], ['كَبِيرَةٌ', 'وَاسِعٌ', 'قَصِيرَةً', 'كَثِيرٌ', 'تَقْلِيلُ'], ['الصَّبَاحِ', 'النَّهَارِ'], ['قَبْلَ', 'أَمَامَ', 'مُبَكِّرًا', 'المَاضِي'], ['نَزَلَ', 'فَوْقَ'], ['جَدِيدٌ', 'المَاضِي', 'الشَّبَابُ'], ['أَجْمَلُ', 'نَظِيفَةٌ'], ['حَيَاةَ', 'الصِّحَّةِ'], ['يَجْتَمِعُ', 'حَاضِرٌ'], ['النَّجَاحُ', 'الكَسَلُ', 'الصِّدْقُ'], ['القَوِيَّ', 'شُجَاعٌ', 'الصِّحَّةِ'], ['سَهْلَةٌ', 'يَسْتَطِيعُ'], ['الصِّدْقُ', 'الخَيْرَ']];
// Perangkap: lawan bagi soalan sinonim, dan sinonim bagi soalan antonim
const LAWAN = { 'عَظِيمَةٌ': 'صَغِيرَةٌ', 'كَثِيرَةٌ': 'قَلِيلَةٌ', 'غَنِيٌّ': 'فَقِيرٌ', 'النَّجَاحِ': 'الفَشَلِ', 'المُفِيدَةَ': 'الضَّارَّةَ', 'السُّرُورُ': 'الحُزْنُ', 'جَلَسَ': 'وَقَفَ', 'رَجَعَ': 'ذَهَبَ', 'جَيِّدٌ': 'سَيِّئٌ', 'حَضَرَ': 'غَابَ', 'سَعِيدٌ': 'حَزِينٌ', 'مَنَافِعُ': 'أَضْرَارٌ' };
const SAMA = { 'سَعِيدٌ': 'مَسْرُورٌ', 'كَبِيرَةٌ': 'عَظِيمَةٌ', 'مُفِيدَةٌ': 'نَافِعَةٌ', 'السُّرُورَ': 'الفَرَحَ', 'النَّجَاحُ': 'الفَوْزُ', 'كَرِيمٌ': 'سَخِيٌّ', 'كَثِيرٌ': 'وَفِيرٌ', 'مُبَكِّرًا': 'بَاكِرًا' };
const garis = z => z.ay.split(' ').map(k => k.replace(z.k, `<u>${z.k}</u>`)).join(' ');
// Semua pilihan dibentuk sama rupa dengan jawapan betul: ال, baris akhir, jantina, dan masa fi'il.
// Kalau tidak, jawapannya boleh diteka daripada rupa sahaja, tanpa mengetahui maksud.
const SIFAT_J = new Set(['حَسَنٌ', 'كَبِيرَةٌ', 'مُخْتَلِفَةٌ', 'عَدِيدَةٌ', 'مَسْرُورٌ', 'النَّافِعَةَ', 'مُهِمٌّ', 'ثَرِيٌّ', 'مُمْتَازٌ', 'حَزِينٌ', 'ضَارَّةٌ', 'صَعْبَةٌ', 'صَغِيرَةٌ', 'الضَّعِيفَ', 'الإِيجَابِيَّةِ', 'طَوِيلَةً', 'قَلِيلٌ', 'غَالٍ', 'مُتَأَخِّرًا', 'بَعِيدٌ', 'قَدِيمٌ', 'وَسِخَةٌ', 'حَارٌّ', 'ضَيِّقٌ', 'بَخِيلٌ', 'جَبَانٌ', 'غَائِبٌ', 'القَادِمِ']);
const KHAS = { 'أَجْمَلُ': [['أَصْغَرُ', 'lebih kecil'], ['أَبْعَدُ', 'lebih jauh'], ['أَقْدَمُ', 'lebih lama']], 'قَبْلَ': [['فَوْقَ', 'di atas'], ['بَيْنَ', 'di antara'], ['مَعَ', 'bersama']], 'فَوْقَ': [['أَمَامَ', 'di hadapan'], ['بَيْنَ', 'di antara'], ['بَعْدَ', 'selepas']], 'أَمَامَ': [['فَوْقَ', 'di atas'], ['بَيْنَ', 'di antara'], ['تَحْتَ', 'di bawah']] };
const DIPTOT = new Set(['تَلَامِيذ', 'فَوَائِد', 'أَغْنِيَاء']), DASAR = { 'زَمَنِنَا': 'زَمَن', 'غَالٍ': 'غَالِي', 'الهَدَايَا': 'هَدَايَا' }, KES = { '\u064f': 'r', '\u064c': 'r', '\u064e': 'n', '\u064b': 'n', '\u0650': 'j', '\u064d': 'j' };
const dasar = k => { if (DASAR[k]) return DASAR[k]; const s = tanpaIrab(k).replace(/^ال\u0650ا/, 'ا\u0650'); return s.startsWith('ال') ? s.slice(2).replace(/^(.)\u0651/, '$1') : s; };
const golongan = z => FIIL.has(z.k) ? (/^[يت][\u064e\u064f].*\u064f$/.test(z.j) ? 'mudhari' : 'madhi') : SIFAT_J.has(z.j) ? 'sifat' : 'nama';
function sebentuk(x, z) {
  const K = golongan(z), s = dasar(x.j), p = z.j.includes('ة');
  if (K === 'mudhari') return z.j[0] + x.j.slice(1);
  if (K === 'madhi') { const saya = k => k.endsWith('ت\u064f'); return saya(z.j) === saya(x.j) ? x.j : saya(x.j) || /^.\u064eا/.test(x.j) ? null : madhi({ k: x.j }, 'ana'); }
  if (z.j.endsWith('نَا')) return s === 'هَدَايَا' ? null : milik(s, 'nahnu', 'j');
  // Kes dibaca daripada perkataan yang hujungnya jelas (bukan jamak ـات, dan bukan yang berakhir dengan alif atau ya)
  const kes = KES[[z.k, z.j].find(k => /\u064bا$/.test(k) || !/(ات\u0650|[اي])$/.test(k)).replace(/ا$/, '').at(-1)];
  const rupa = z.j.startsWith('ال') ? 'al' : /[\u064b-\u064d]/.test(z.j) || DIPTOT.has(dasar(z.j)) ? 'nun' : 'idh';
  if (K === 'sifat') { const l = s.replace(/\u064eة$/, ''); if (p && l === 'جَبَان') return null; return l === 'غَالِي' && !p && kes !== 'n' ? (rupa === 'al' ? al(l) : 'غَالٍ') : tunggal(p ? l + '\u064eة' : l, kes, rupa); }
  if (s === 'هَدَايَا') return rupa === 'al' ? al(s) : null;
  return s.endsWith('َات') ? ramaiP(s, kes, rupa) : tunggal(s, kes, rupa, DIPTOT.has(s));
}
export function pasangan(lawan, z = pick(lawan ? ANTONIM : SINONIM)) {
  if (KHAS[z.k]) return { z, lain: KHAS[z.k].map(([j, mj]) => ({ j, mj })), w: KHAS[z.k].map(x => x[0]) };
  const L = lawan ? ANTONIM : SINONIM, D = lawan ? DEKAT_A : DEKAT_S, perangkap = (lawan ? SAMA : LAWAN)[z.k], n = perangkap ? 2 : 3, lain = [];
  const boleh = x => x !== z && !KHAS[x.k] && golongan(x) === golongan(z) && !serupa(x.m, z.m) && !serupa(x.mj, z.mj) && !serupa(x.mj, z.m) && !D.some(d => d.includes(x.k) && d.includes(z.k));
  const tambah = P => { for (const x of shuffle(P.filter(boleh))) { const j = lain.length < n && !lain.some(y => serupa(x.mj, y.mj)) && sebentuk(x, z); if (j && j !== perangkap) lain.push({ j, mj: x.mj.replace(/ kita$/, '') + (z.j.endsWith('نَا') ? ' kita' : '') }); } };
  tambah(L); if (FIIL.has(z.k)) tambah(lawan ? SINONIM : ANTONIM); // fi'il tidak banyak, jadi ambil juga daripada senarai yang satu lagi
  return { z, perangkap, lain, w: [...(perangkap ? [perangkap] : []), ...lain.map(x => x.j)] };
}
const hurufPertama = s => belah(s.replace(/^ال(?=..)/, ''))[0].h;

// ---------- kata tanya ----------
// [kata tanya, maksud, baki soalan, maksud soalan, jawapan (yang ditanya dalam <u>), maksud jawapan, kata tanya lain yang kabur]
export const TANYA = [
  ['مَنْ', 'siapa', 'كَتَبَ الرِّسَالَةَ؟', 'Siapakah yang menulis surat itu?', 'كَتَبَ <u>أَحْمَدُ</u> الرِّسَالَةَ.', 'Ahmad menulis surat itu.', []],
  ['مَا', 'apa', 'هِوَايَتُكَ؟', 'Apakah hobi kamu?', 'هِوَايَتِي <u>القِرَاءَةُ</u>.', 'Hobi saya ialah membaca.', ['مَاذَا']],
  ['مَاذَا', 'apa yang dibuat', 'أَكَلَ الوَلَدُ؟', 'Apakah yang dimakan oleh budak lelaki itu?', 'أَكَلَ الوَلَدُ <u>تُفَّاحَةً</u>.', 'Budak lelaki itu makan sebiji epal.', ['مَا', 'مِمَّ']],
  ['مَتَى', 'bila', 'سَافَرَ المُدِيرُ؟', 'Bilakah pengetua itu mengembara?', 'سَافَرَ المُدِيرُ <u>أَمْسِ</u>.', 'Pengetua itu mengembara semalam.', []],
  ['أَيْنَ', 'di mana', 'يَعْمَلُ الطَّبِيبُ؟', 'Di manakah doktor itu bekerja?', 'يَعْمَلُ الطَّبِيبُ <u>فِي المُسْتَشْفَى</u>.', 'Doktor itu bekerja di hospital.', ['فِيمَ']],
  ['لِمَاذَا', 'mengapa', 'غَابَ الطَّالِبُ؟', 'Mengapakah pelajar itu tidak hadir?', 'غَابَ الطَّالِبُ <u>لِأَنَّهُ مَرِيضٌ</u>.', 'Pelajar itu tidak hadir kerana dia sakit.', []],
  ['كَيْفَ', 'bagaimana', 'ذَهَبَتِ البِنْتُ إِلَى المَدْرَسَةِ؟', 'Bagaimanakah budak perempuan itu pergi ke sekolah?', 'ذَهَبَتِ البِنْتُ إِلَى المَدْرَسَةِ <u>بِالحَافِلَةِ</u>.', 'Budak perempuan itu pergi ke sekolah dengan bas.', ['بِمَ']],
  ['كَمْ', 'berapa', 'كِتَابًا قَرَأْتَ؟', 'Berapa buah bukukah yang kamu baca?', 'قَرَأْتُ <u>ثَلَاثَةَ</u> كُتُبٍ.', 'Saya membaca tiga buah buku.', []],
  ['هَلْ', 'adakah', 'تُحِبُّ الرِّيَاضَةَ؟', 'Adakah kamu suka sukan?', '<u>نَعَمْ</u>، أُحِبُّ الرِّيَاضَةَ.', 'Ya, saya suka sukan.', []],
  ['إِلَامَ', 'kepada apa', 'يَحْتَاجُ الجِسْمُ؟', 'Apakah yang diperlukan oleh badan?', 'يَحْتَاجُ الجِسْمُ <u>إِلَى الرَّاحَةِ</u>.', 'Badan memerlukan rehat.', ['مَا', 'مَاذَا', 'أَيْنَ']],
  ['عَلَامَ', 'atas apa', 'حَصَلَ الفَائِزُ؟', 'Apakah yang diperoleh pemenang itu?', 'حَصَلَ الفَائِزُ <u>عَلَى جَائِزَةٍ</u>.', 'Pemenang itu mendapat hadiah.', ['مَا', 'مَاذَا', 'أَيْنَ']],
  ['فِيمَ', 'dalam apa', 'شَارَكَ الطُّلَّابُ؟', 'Dalam apakah para pelajar mengambil bahagian?', 'شَارَكَ الطُّلَّابُ <u>فِي المُسَابَقَةِ</u>.', 'Para pelajar menyertai pertandingan itu.', ['مَا', 'مَاذَا', 'أَيْنَ', 'مَتَى']],
  ['بِمَ', 'dengan apa', 'كَتَبَ الطَّالِبُ الرِّسَالَةَ؟', 'Dengan apakah pelajar itu menulis surat?', 'كَتَبَ الطَّالِبُ الرِّسَالَةَ <u>بِالقَلَمِ</u>.', 'Pelajar itu menulis surat dengan pen.', ['مَا', 'مَاذَا', 'كَيْفَ']],
  ['مِمَّ', 'daripada apa', 'صُنِعَ هَذَا الكُرْسِيُّ؟', 'Daripada apakah kerusi ini dibuat?', 'صُنِعَ هَذَا الكُرْسِيُّ <u>مِنَ الخَشَبِ</u>.', 'Kerusi ini dibuat daripada kayu.', ['مَا', 'مَاذَا', 'أَيْنَ', 'كَيْفَ']],
  ['عَمَّ', 'tentang apa', 'تَكَلَّمَ المُعَلِّمُ؟', 'Tentang apakah guru itu bercakap?', 'تَكَلَّمَ المُعَلِّمُ <u>عَنِ الصِّحَّةِ</u>.', 'Guru itu bercakap tentang kesihatan.', ['مَا', 'مَاذَا']],
];
const nyala = s => s.replace(/<u>/g, '<span class="nyala">').replace(/<\/u>/g, '</span>');

// ---------- petikan ----------
export const rata = p => p.teks.flatMap((par, i) => par.map(a => [...a, i])).map(([a, m, s, i]) => i === undefined ? [a, m, undefined, s] : [a, m, s, i]);
// Dua hingga tiga ayat di sekeliling ayat ke-y, dalam perenggan yang sama
const sekitar = (p, y) => { const L = rata(p), n = L[y][3]; return L.map((a, i) => ({ a, i })).filter(({ a, i }) => a[3] === n && Math.abs(i - y) <= 1); };
const kotakPetik = (p, y, nampak) => petik(sekitar(p, y).map(({ a, i }) => [nampak && i === y ? `<mark>${a[0]}</mark>` : a[0], a[1], a[2]]));
const satuSoal = () => { const p = pick(PETIKAN), s = pick(p.soal); return { p, s }; };

export default [{
  id: 'sinonim', n: 'Kosa kata, sinonim dan antonim', ar: 'المُتَرَادِفُ وَالمُتَضَادُّ', aras: 1, kira: { b: 51, c: 51 }, tetap: '3 sinonim dan 3 antonim, 6 markah',
  apa: 'Maksud perkataan, maksud yang sama dan maksud yang berlawanan',
  kunci: ['Sinonim maksudnya <b>sama</b>. Antonim maksudnya <b>berlawanan</b>.', 'Balas dengan bentuk yang serupa: isim dengan isim, fi\'il dengan fi\'il.', 'Hafal berpasangan, bukan satu demi satu.'],
  jerat: `Jangan tertukar antara dua arahan ini: ${A('مُتَرَادِف')} ialah maksud sama, ${A('مُتَضَادّ')} ialah maksud lawan.`,
  corak: [[lbl(['سَعِيدٌ', 'gembira'], ['= مَسْرُورٌ', 'gembira', 'jadi']), 'Sinonim'], [lbl(['سَعِيدٌ', 'gembira'], ['≠ حَزِينٌ', 'sedih', 'buang']), 'Antonim']],
  kad: [
    P('Enam markah yang boleh dihafal', 'Setiap kertas meminta tiga sinonim dan tiga antonim bagi perkataan dalam petikan. Setiap satu bernilai satu markah.', lbl(['مُتَرَادِفٌ', 'sinonim: sama', 'jadi'], ['مُتَضَادٌّ', 'antonim: lawan', 'buang'])),
    P('Sinonim: maksud sama', 'Dua perkataan yang berlainan, tetapi maksudnya sama.', tablo(['رَجَعَ', 'عَادَ', 'pulang'], ['بَيْتٌ', 'مَنْزِلٌ', 'rumah'], ['سَنَةٌ', 'عَامٌ', 'tahun'])),
    S(`Pilih sinonim bagi ${A('رَجَعَ')} (pulang).`, [A('عَادَ'), A('ذَهَبَ'), A('خَرَجَ')], `${A('عَادَ')} juga bermaksud pulang. ${A('ذَهَبَ')} ialah pergi.`),
    P('Antonim: maksud lawan', 'Dua perkataan yang maksudnya bertentangan.', tablo(['كَبِيرٌ', 'صَغِيرٌ', 'besar, kecil'], ['بَدَأَ', 'اِنْتَهَى', 'bermula, tamat'], ['الصَّبَاحُ', 'المَسَاءُ', 'pagi, petang'])),
    S(`Pilih antonim bagi ${A('صَعْبَةٌ')} (susah).`, [A('سَهْلَةٌ'), A('شَدِيدَةٌ'), A('كَثِيرَةٌ')], `${A('سَهْلَةٌ')} bermaksud mudah, iaitu lawan bagi susah.`),
    P('Kekalkan bentuknya', 'Jika perkataan itu fi\'il madhi, balas dengan fi\'il madhi. Jika ada ال, balas dengan ال. Jika perempuan, balas dengan perempuan.', tablo(['بَدَأَ', 'اِنْتَهَى', 'madhi'], ['يَدْخُلُ', 'يَخْرُجُ', 'mudhari\''], ['النَّجَاحُ', 'الفَشَلُ', 'ada ال'], ['نَظِيفَةٌ', 'وَسِخَةٌ', 'perempuan'])),
    S(`Pilih antonim yang serupa bentuknya dengan ${A('يَدْخُلُ')} (masuk).`, [A('يَخْرُجُ'), A('خَرَجَ'), A('خُرُوجٌ')], `${A('يَدْخُلُ')} ialah fi\'il mudhari\', jadi balas dengan mudhari\': ${A('يَخْرُجُ')}.`),
    P('Tidak tahu maksudnya?', 'Baca ayat penuh dan teka daripada perkataan di sekelilingnya. Kemudian cari tiga huruf akarnya. Mungkin anda sudah kenal ahli keluarganya yang lain.', lbl(['المَأْكُولَاتُ', 'makanan', 'nyala'], ['أَكَلَ', 'makan'], ['المَطْعَمُ', 'restoran'])),
    P('Cara menghafal', 'Ambil lima pasang sehari. Tutup satu, sebut satu lagi. Senarai penuh ada dalam <b>Kamus</b> pada menu.', senarai(['جَدِيدٌ ≠ قَدِيمٌ', 'baharu, lama'], ['غَنِيٌّ ≠ فَقِيرٌ', 'kaya, miskin'], ['قَرِيبٌ ≠ بَعِيدٌ', 'dekat, jauh'])),
  ],
  kamus: [[A('مُتَرَادِفٌ'), `Sinonim: perkataan yang sama maksudnya. Ada kertas menulis ${A('مُرَادِفٌ')}.`], [A('مُتَضَادٌّ'), `Antonim: perkataan yang berlawanan maksudnya. Ada kertas menulis ${A('ضِدٌّ')}.`]],
  nota: [
    { h: 'Sinonim: sama. Antonim: lawan.', c: `${A('سَعِيدٌ = مَسْرُورٌ')} tetapi ${A('سَعِيدٌ ≠ حَزِينٌ')}.`, g: ['sinonim-sama', 'sinonim-lawan', 'sinonim-taip'] },
    { h: 'Kekalkan bentuk perkataan.', c: 'Fi\'il dibalas dengan fi\'il, isim dibalas dengan isim.', g: ['sinonim-taip'] },
    { h: 'Jamak perlu dihafal bersama mufradnya.', c: A('كِتَابٌ، كُتُبٌ'), g: ['sinonim-jamak'] },
    { h: 'Baca ayat penuh sebelum menjawab.', c: 'Satu perkataan boleh ada lebih daripada satu maksud. Ayat menentukan maksudnya.', g: ['sinonim-maksud', 'sinonim-arab', 'sinonim-sama'], awas: 1 },
  ],
  soalan: [
    G('sinonim-maksud', 1, 'Maksud perkataan Arab', () => { const t = temaRawak(), k = pick(t.kata), w = kawan(k, t.kata); return { q: soalan('Apakah maksud perkataan ini?', k.a), a: besarkan(k.m), w: w.map(x => besarkan(x.m)), m: besarkan(k.m), c: [[lbl([k.a, k.m, 'jadi']), `Tema: ${t.n}.`], [tablo(...w.map(x => [x.a, x.m])), 'Ini maksud pilihan yang lain. Hafal sekali.']] }; }),
    G('sinonim-arab', 1, 'Cari perkataan Arab', () => { const t = temaRawak(), k = pick(t.kata), w = kawan(k, t.kata); return { q: soalan(`Pilih perkataan Arab yang bermaksud <b>${k.m}</b>.`), a: k.a, w: w.map(x => x.a), m: besarkan(k.m), c: [[lbl([k.a, k.m, 'jadi']), `Tema: ${t.n}.`], [tablo(...w.map(x => [x.a, x.m])), 'Ini maksud pilihan yang lain. Hafal sekali.']] }; }),
    G('sinonim-jamak', 2, 'Jamak perkataan', () => { const t = pick(adaJamak), k = pick(t.kata), w = kawan(k, t.kata).filter(x => x.j !== k.j); return { q: soalan(`Pilih jamak bagi perkataan ini. Maksudnya: <b>${k.m}</b>.`, k.a), a: k.j, w: w.map(x => x.j), m: besarkan(k.m), c: [[lbl([k.a, 'seorang atau satu'], [k.j, 'ramai atau banyak', 'jadi']), 'Bentuk jamak perlu dihafal. Huruf akarnya sama dengan bentuk mufrad.'], [tablo(...w.map(x => [x.a, x.j, x.m])), 'Pilihan yang lain ialah jamak bagi perkataan ini.']] }; }),
    G('sinonim-sama', 2, 'Cari sinonim', () => { const { z, perangkap, lain, w } = pasangan(false); return { q: soalan('Pilih <b>sinonim</b> (maksud sama) bagi perkataan bergaris.', garis(z)), a: z.j, w, m: z.ms, c: [[lbl([z.k, z.m, 'nyala']), `Fahami ayatnya dahulu: ${z.ms}`], [lbl([z.k, z.m], [`= ${z.j}`, z.mj, 'jadi']), 'Maksud kedua-duanya sama.'], [tablo(...(perangkap ? [[perangkap, 'ini lawannya, bukan sinonim']] : []), ...lain.map(x => [x.j, x.mj])), 'Pilihan yang lain tidak sama maksudnya.']] }; }),
    G('sinonim-lawan', 2, 'Cari antonim', () => { const { z, perangkap, lain, w } = pasangan(true); return { q: soalan('Pilih <b>antonim</b> (maksud lawan) bagi perkataan bergaris.', garis(z)), a: z.j, w, m: z.ms, c: [[lbl([z.k, z.m, 'nyala']), `Fahami ayatnya dahulu: ${z.ms}`], [lbl([z.k, z.m], [`≠ ${z.j}`, z.mj, 'jadi']), 'Maksudnya bertentangan.'], [tablo(...(perangkap ? [[perangkap, 'ini sinonim, bukan antonim']] : []), ...lain.map(x => [x.j, x.mj])), 'Pilihan yang lain bukan lawannya.']] }; }),
    G('sinonim-taip', 3, 'Taip sinonim atau antonim', () => { const lawan = pick([0, 1]), z = pick(lawan ? ANTONIM : SINONIM); return { jenis: 'taip', q: soalan(`Taip <b>${lawan ? 'antonim' : 'sinonim'}</b> bagi perkataan bergaris. Petunjuk: ${lawan ? 'lawan bagi' : 'sama maksud dengan'} <b>${z.m}</b>, bermula dengan huruf ${A(hurufPertama(z.j))}.`, garis(z)), terima: [z.j, ...z.lain], m: z.ms, c: [[lbl([z.k, z.m, 'nyala']), z.ms], [lbl([z.k, z.m], [`${lawan ? '≠' : '='} ${z.j}`, z.mj, 'jadi']), z.lain.length ? `Boleh juga dijawab: ${z.lain.map(x => A(x)).join('، ')}.` : 'Semak hamzah dan ta marbutah sebelum menghantar jawapan.']] }; }),
  ],
}, {
  id: 'faham', n: 'Kefahaman petikan', ar: 'فَهْمُ النَّصِّ المَقْرُوءِ', aras: 1, kira: { a: 102, d: 51 }, tetap: '6 soalan petikan, 12 markah, dan 3 perkataan untuk dikeluarkan, 3 markah',
  apa: 'Baca petikan, faham soalan, jawab dengan ayat yang lengkap',
  kunci: ['Baca <b>soalan dahulu</b>, kemudian petikan.', 'Kata tanya memberitahu apa yang dicari: masa, tempat, orang atau sebab.', 'Mulakan jawapan dengan <b>mengulang perkataan soalan</b>.'],
  jerat: `Jangan salin satu perenggan penuh. Idea yang tidak diminta boleh menolak satu markah.`,
  corak: [[lbl(['مَتَى', 'bila'], ['سَافَرَ أَحْمَدُ؟', 'ulang bahagian ini', 'nyala']), 'Soalan'], [lbl(['سَافَرَ أَحْمَدُ', 'frasa pembuka', 'nyala'], ['أَمْسِ', 'jawapan', 'jadi']), 'Jawapan']],
  kad: [
    P('Empat langkah menjawab', '1. Baca tajuk petikan. 2. Baca semua soalan. 3. Baca petikan dan cari perkataan yang sama dengan soalan. 4. Tulis jawapan dalam ayat penuh.', lbl(['العُنْوَانُ', 'tajuk'], ['الأَسْئِلَةُ', 'soalan'], ['النَّصُّ', 'petikan'], ['الجَوَابُ', 'jawapan', 'jadi'])),
    P('Kata tanya yang utama', 'Kata tanya ialah kunci. Ia memberitahu jenis maklumat yang dicari.', jadual(['Kata tanya', 'Maksud', 'Cari'], ['مَنْ', 'siapa', 'nama orang'], ['مَتَى', 'bila', 'masa'], ['أَيْنَ', 'di mana', 'tempat'], ['لِمَاذَا', 'mengapa', 'sebab'], ['كَيْفَ', 'bagaimana', 'cara'], ['كَمْ', 'berapa', 'bilangan'], ['مَاذَا', 'apa', 'benda atau perbuatan'])),
    S(`Soalan bermula dengan ${A('مَتَى')}. Apakah yang perlu dicari dalam petikan?`, ['Masa atau tarikh', 'Tempat', 'Sebab'], `${A('مَتَى')} bermaksud bila, jadi cari masa.`),
    P('Kata tanya bergabung', `Huruf jar boleh bergabung dengan ${A('مَا')}. Alifnya hilang. Jawapannya biasanya mengulang huruf jar yang sama.`, jadual(null, ['إِلَامَ', 'إِلَى + مَا', 'kepada apa'], ['عَلَامَ', 'عَلَى + مَا', 'atas apa'], ['فِيمَ', 'فِي + مَا', 'dalam apa'], ['بِمَ', 'بِ + مَا', 'dengan apa'], ['مِمَّ', 'مِنْ + مَا', 'daripada apa'], ['عَمَّ', 'عَنْ + مَا', 'tentang apa'])),
    S(`${A('عَلَامَ حَصَلَ الفَائِزُ؟')} Jawapannya mesti ada huruf jar yang mana?`, [A('عَلَى'), A('إِلَى'), A('فِي')], `${A('عَلَامَ')} berasal daripada ${A('عَلَى')} dan ${A('مَا')}.`),
    P('Ulang perkataan soalan', 'Buang kata tanya, ulang bahagian selebihnya, kemudian tambah jawapan. Inilah frasa pembuka.', `${lbl(['مَتَى', 'buang', 'buang'], ['سَافَرَ أَحْمَدُ؟', 'ulang', 'nyala'])}${lbl(['سَافَرَ أَحْمَدُ', 'ulang', 'nyala'], ['يَوْمَ السَّبْتِ', 'jawapan', 'jadi'])}`),
    S(`Pilih jawapan yang ada frasa pembuka.${A('أَيْنَ يَعْمَلُ الطَّبِيبُ؟', 'besar')}`, [A('يَعْمَلُ الطَّبِيبُ فِي المُسْتَشْفَى'), A('فِي المُسْتَشْفَى'), A('المُسْتَشْفَى')], 'Jawapan itu mengulang perkataan soalan, kemudian memberi tempatnya.'),
    P('Soalan mengapa', `Jawab dengan ${A('لِأَنَّ')}. Kata nama selepasnya manshub, atau sambungkan dengan kata ganti.`, senarai([`غَابَ الطَّالِبُ ${hujung('لِأَنَّهُ', 1, 'nyala')} مَرِيضٌ`, 'Pelajar itu tidak hadir kerana dia sakit.'], [`نَجَحَتِ البِنْتُ لِأَنَّ ${hujung('أُسْرَتَهَا', 2, 'nyala')} تُشَجِّعُهَا`, 'Budak perempuan itu berjaya kerana keluarganya menggalakkannya.'])),
    P('Soalan "sebutkan dua"', `${A('اُذْكُرِ اثْنَيْنِ')} bermaksud sebutkan dua. Beri dua sahaja. Jawapan yang ketiga tidak menambah markah.`, lbl(['مِنْ فَوَائِدِ الرِّيَاضَةِ', 'frasa pembuka', 'nyala'], ['تَقْوِيَةُ الجِسْمِ', 'satu', 'jadi'], ['وَتَنْشِيطُ العَقْلِ', 'dua', 'jadi'])),
    P('Keluarkan perkataan daripada petikan', `Arahannya ${A('اِسْتَخْرِجْ')}: keluarkan. Salin perkataan itu <b>tepat</b>. Buang huruf yang bersambung di depan jika ia bukan sebahagian perkataan itu.`, lbl(['فَالمُعَلِّمُونَ', 'dalam petikan', 'buang'], ['المُعَلِّمُونَ', 'jawapan', 'jadi'])),
  ],
  kamus: [...TANYA.map(t => [A(t[0]), `Kata tanya: ${t[1]}.`]), [A('اُذْكُرْ'), 'Sebutkan.'], [A('اِسْتَخْرِجْ'), 'Keluarkan daripada petikan.'], [A('عَيِّنْ'), 'Tentukan.'], [A('النَّصُّ'), 'Petikan.'], [A('الفِقْرَةُ'), 'Perenggan.']],
  nota: [
    { h: 'Kata tanya menentukan jenis jawapan.', c: `${A('مَتَى')} masa, ${A('أَيْنَ')} tempat, ${A('لِمَاذَا')} sebab.`, g: ['faham-tanya', 'faham-padan'] },
    { h: 'Mulakan jawapan dengan perkataan soalan.', c: `${A('مَتَى سَافَرَ؟')} dijawab ${A('سَافَرَ أَمْسِ')}.`, g: ['faham-mula', 'faham-tulis'] },
    { h: 'Beri idea yang diminta sahaja.', c: 'Idea tertinggal atau berlebihan menolak satu markah.', g: ['faham-petikan', 'faham-tulis'], awas: 1 },
    { h: 'Keluarkan perkataan dengan ejaan yang tepat.', c: 'Hamzah tertinggal atau huruf tambahan boleh menyebabkan markah hilang.', g: ['faham-keluar'], awas: 1 },
  ],
  soalan: [
    G('faham-tanya', 1, 'Maksud kata tanya', () => { const [z, ...L] = ambil(TANYA, 4), lain = L.filter(x => !z[6].includes(x[0]) || !serupa(x[1], z[1])); return { q: soalan('Apakah maksud kata tanya ini?', `<u>${z[0]}</u> ${z[2]}`), a: besarkan(z[1]), w: lain.map(x => besarkan(x[1])).filter(x => x !== besarkan(z[1])), m: z[3], c: [[lbl([z[0], z[1], 'jadi'], [z[2]]), z[3]], [A(nyala(z[4]), 'besar'), `Contoh jawapannya: ${z[5]}`]] }; }),
    G('faham-padan', 2, 'Kata tanya yang sesuai', () => { const z = pick(TANYA), w = shuffle(TANYA.filter(x => x !== z && !z[6].includes(x[0]) && !x[6].includes(z[0]))).slice(0, 3).map(x => x[0]); return { q: `${soalan('Pilih kata tanya yang sesuai dengan jawapan ini.', `${KOSONG} ${z[2]}`)}${petik([[z[4], z[5]]])}`, a: z[0], w, m: z[3], c: [[A(nyala(z[4]), 'besar'), `Bahagian berwarna ialah maklumat yang ditanya. ${z[5]}`], [lbl([z[0], z[1], 'jadi'], [z[2]]), z[3]]] }; }),
    G('faham-mula', 2, 'Jawapan yang lengkap', () => { let x = satuSoal(); while (x.s.q.startsWith('هَلْ') || x.s.p.split(' ').length > x.s.j.split(' ').length * 0.7) x = satuSoal(); const { p, s } = x, lain = pick(p.soal.filter(y => y !== s)); return { q: `${soalan('Pilih jawapan yang lengkap: ada frasa pembuka dan ideanya betul.', s.q)}${kotakPetik(p, s.y)}`, a: s.j.replace(/\.$/, ''), w: [s.p, lain.j.replace(/\.$/, '')], m: s.m, c: [[A(s.q, 'besar'), s.m], [kotakPetik(p, s.y, 1), 'Jawapannya ada dalam ayat yang berwarna.'], [A(s.j, 'besar'), `Ulang perkataan soalan, kemudian beri jawapan. ${s.mj}`]] }; }),
    G('faham-petikan', 2, 'Soalan petikan', () => { const { p, s } = satuSoal(); return { q: `${kotakPetik(p, s.y)}${soalan('Jawab soalan ini berdasarkan petikan.', s.q)}`, a: s.p, w: s.w, m: s.m, c: [[A(s.q, 'besar'), `Faham soalannya dahulu: ${s.m}`], [kotakPetik(p, s.y, 1), 'Jawapannya ada dalam ayat yang berwarna. Ketuk ayat untuk melihat maksudnya.'], [A(s.j, 'besar'), s.mj], [A(s.p, 'besar'), 'Pilih jawapan yang sama maksudnya.']] }; }),
    G('faham-keluar', 2, 'Keluarkan daripada ayat', () => { const p = pick(PETIKAN), k = pick(p.keluar), y = rata(p)[k.y]; return { q: `${petik([[y[0], y[1], y[2]]])}${soalan(`Keluarkan <b>${k.m}</b> daripada ayat di atas.`, `اِسْتَخْرِجْ ${k.q}`)}`, a: k.a[0], w: k.w, m: y[1], c: [[A(y[0], 'besar'), y[1]], [lbl([k.a[0], '', 'jadi']), `Inilah ${k.m}. Salin tepat, termasuk hamzahnya.`]] }; }),
    G('faham-tulis', 3, 'Tulis jawapan penuh', () => { const { p, s } = satuSoal(); return { jenis: 'sendiri', q: `${kotakPetik(p, s.y)}${soalan('Tulis jawapan dalam ayat penuh.', s.q)}`, contoh: s.j, ada: [], min: 3, tanda: ['Jawapan saya mengulang perkataan soalan di permulaan.', 'Idea saya tepat: tidak kurang dan tidak lebih.', 'Ejaan dan huruf hamzah sudah disemak.'], m: s.m, c: [[A(s.q, 'besar'), `Faham soalannya dahulu: ${s.m}`], [kotakPetik(p, s.y, 1), 'Cari jawapannya dalam ayat yang berwarna.'], [A(s.j, 'besar'), s.mj]] }; }),
  ],
}, {
  id: 'idea', n: 'Idea utama', ar: 'الفِكْرَةُ الرَّئِيسِيَّةُ', aras: 3, kira: { g: 51 }, tetap: '3 idea utama, 6 markah',
  apa: 'Cari ayat pokok, tinggalkan contoh dan huraiannya',
  kunci: ['Idea utama ialah <b>ayat pokok</b>. Ayat lain hanya menghuraikannya.', 'Tulis idea dalam <b>ayat yang lengkap</b>.', 'Berhenti sebelum huraian. Huraian menolak satu markah.'],
  jerat: `Ayat yang bermula dengan ${A('فَـ')}, ${A('مِثْلُ')} atau ${A('لِأَنَّ')} biasanya huraian, bukan idea utama.`,
  corak: [[lbl(['الرِّيَاضَةُ تُقَوِّي الجِسْمَ', 'idea utama', 'jadi'], ['فَالَّذِي يَجْرِي لَا يَتْعَبُ', 'huraian', 'buang']), 'Ambil yang pertama sahaja']],
  kad: [
    P('Apa itu idea utama?', 'Setiap perenggan bercakap tentang satu perkara. Ayat yang menyebut perkara itu secara umum ialah idea utama. Ayat yang memberi contoh, sebab atau kesan ialah huraian.', lbl(['الفِكْرَةُ', 'idea: umum', 'jadi'], ['الشَّرْحُ', 'huraian: contoh', 'buang'])),
    S(`Yang manakah idea utama?${petik([[IDEA[0].isi[0].a, IDEA[0].isi[0].m], [IDEA[0].isi[0].h, IDEA[0].isi[0].mh]])}`, [A(IDEA[0].isi[0].a), A(IDEA[0].isi[0].h)], 'Ayat pertama menyebut faedahnya secara umum. Ayat kedua hanya contoh.'),
    P('Tanda huraian', 'Perkataan ini biasanya memulakan huraian. Apabila terjumpa, idea utamanya ada sebelum itu.', jadual(null, ['فَـ', 'maka, lalu'], ['مِثْلُ', 'seperti'], ['لِأَنَّ', 'kerana'], ['عَلَى سَبِيلِ المِثَالِ', 'sebagai contoh'], ['وَبِذَلِكَ', 'dengan itu'])),
    S('Ayat manakah huraian?', [A('فَالطَّالِبُ يَفْهَمُ الدُّرُوسَ بِسُهُولَةٍ'), A('الرِّيَاضَةُ تُنَشِّطُ العَقْلَ')], `Ayat itu bermula dengan ${A('فَـ')} dan memberi kesan kepada seorang pelajar.`),
    P('Bagaimana markah diberi?', 'Setiap idea bernilai dua markah.', jadual(['Jawapan', 'Markah'], ['Idea yang lengkap sahaja', '2'], ['Idea campur huraian', '1'], ['Idea tidak lengkap, atau huraian sahaja', '0'])),
    S(`Seorang pelajar menulis ${A('الرِّيَاضَةُ تُنَشِّطُ العَقْلَ فَالطَّالِبُ يَفْهَمُ دُرُوسَهُ')}. Berapakah markahnya?`, ['1', '2', '0'], 'Ideanya betul, tetapi huraiannya disalin sekali.'),
    P('Kenapa mesti ayat lengkap?', `${A('تَقْوِيَةُ الجِسْمِ')} sahaja belum menjadi ayat. Siapa atau apa yang menguatkan badan? Tambah pokoknya.`, lbl(['الرِّيَاضَةُ', 'pokok', 'nyala'], ['تُقَوِّي الجِسْمَ', 'beritanya', 'jadi'])),
  ],
  kamus: [[A('الفِكْرَةُ الرَّئِيسِيَّةُ'), 'Idea utama: perkara pokok dalam perenggan.'], [A('الشَّرْحُ'), 'Huraian: contoh, sebab atau kesan.'], [A('الفِقْرَةُ'), 'Perenggan.']],
  nota: [
    { h: 'Idea utama: ayat pokok yang umum.', c: `${A('الرِّيَاضَةُ تُقَوِّي الجِسْمَ')}`, g: ['idea-pilih', 'idea-kenal', 'idea-tulis'] },
    { h: `Ayat yang bermula ${A('فَـ')} biasanya huraian.`, c: 'Berhenti sebelum huraian.', g: ['idea-kenal', 'idea-markah'], awas: 1 },
    { h: 'Dua markah hanya untuk idea yang lengkap.', c: 'Idea campur huraian satu markah. Huraian sahaja tiada markah.', g: ['idea-markah', 'idea-tulis'] },
  ],
  soalan: [
    G('idea-kenal', 1, 'Idea atau huraian', () => { const I = pick(IDEA), z = pick(I.isi), idea = pick([0, 1]); return { q: soalan(`Tajuk: <b>${I.ms}</b>. Yang manakah <b>${idea ? 'idea utama' : 'huraian'}</b>?`), a: idea ? z.a : z.h, w: [idea ? z.h : z.a], m: `${z.m} ${z.mh}`, c: [[lbl([z.a, 'umum', 'jadi']), z.m], [lbl([z.h, 'contoh atau kesan', 'buang']), z.mh]] }; }),
    G('idea-pilih', 2, 'Pilih idea utama perenggan', () => { const I = pick(IDEA), [z, lain] = ambil(I.isi, 2); return { q: `${petik([[z.a, z.m], [z.h, z.mh]])}${soalan(`Tajuk petikan ialah <b>${I.ms}</b>. Apakah idea utama perenggan ini?`)}`, a: z.a, w: [z.h, lain.a], m: z.m, c: [[lbl([z.a, 'idea utama', 'jadi']), z.m], [lbl([z.h, 'huraian', 'buang']), z.mh], [lbl([lain.a, 'tiada dalam perenggan ini', 'buang']), lain.m]] }; }),
    G('idea-markah', 2, 'Berapa markah jawapan ini', () => { const I = pick(IDEA), z = pick(I.isi), n = pick([2, 1, 0]), J = { 2: z.a, 1: `${z.a.replace(/\.$/, '')} ${z.h}`, 0: z.h }; return { q: `${petik([[z.a, z.m], [z.h, z.mh]])}${soalan('Seorang pelajar menulis jawapan ini sebagai idea utama. Berapakah markahnya?', J[n])}`, a: `${n} markah`, w: [2, 1, 0].filter(x => x !== n).map(x => `${x} markah`), m: z.m, c: [[lbl([z.a, 'idea utama', 'jadi'], [z.h, 'huraian', 'buang']), 'Asingkan idea daripada huraiannya.'], [A(J[n], 'besar'), { 2: 'Idea lengkap dan tiada huraian: 2 markah.', 1: 'Idea betul tetapi bercampur huraian: 1 markah.', 0: 'Hanya huraian, ideanya tiada: 0 markah.' }[n]]] }; }),
    G('idea-tulis', 3, 'Tulis idea utama', () => { const I = pick(IDEA), z = pick(I.isi); return { jenis: 'sendiri', q: `${petik([[z.a, z.m], [z.h, z.mh]])}${soalan(`Tulis satu idea utama tentang <b>${I.ms}</b> daripada perenggan ini.`)}`, contoh: z.a, ada: [], min: 3, tanda: ['Jawapan saya ayat yang lengkap.', 'Tiada huraian dalam jawapan saya.', 'Ejaan dan huruf hamzah sudah disemak.'], m: z.m, c: [[lbl([z.a, 'idea utama', 'jadi']), z.m], [lbl([z.h, 'huraian: tinggalkan', 'buang']), z.mh]] }; }),
  ],
}];
