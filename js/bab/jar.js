// Bab: huruf jar dan fi'il ta'biri, zharaf masa dan tempat.
import { A, P, S, G, KOSONG, soalan, lbl, tukar, jadual, senarai, pick, shuffle, ambil, BIL, NAMA_BIL, akhirN, tandaKes, rangka, temu, sebut, sebutMs, besarkan, hujung, pangkal, jarkan, paparJar, ayat } from '../bina.js';
import { SALIM } from '../kata.js';

const W = (k, n = 1) => A(hujung(k, n));
// ---------- fi'il ta'biri: kata kerja dengan huruf jar tetap ----------
// [fi'il, huruf, pembuat dan pelengkap sebelum huruf, kata nama majrur, maksud fi'il, terjemahan ayat, huruf yang pasti salah]
export const TABIRI = [
  ['يُحَافِظُ', 'عَلَى', 'الطَّالِبُ', 'صِحَّتِهِ', 'menjaga', 'Pelajar itu menjaga kesihatannya.', ['فِي', 'مِنْ', 'إِلَى']],
  ['يَحْصُلُ', 'عَلَى', 'المُجْتَهِدُ', 'النَّجَاحِ', 'mendapat', 'Orang yang rajin mendapat kejayaan.', ['إِلَى', 'فِي', 'عَنْ']],
  ['يَعْتَمِدُ', 'عَلَى', 'الطَّالِبُ', 'نَفْسِهِ', 'bergantung pada', 'Pelajar itu bergantung pada dirinya sendiri.', ['إِلَى', 'مِنْ', 'بِ']],
  ['يُشَجِّعُ', 'عَلَى', 'المُعَلِّمُ الطُّلَّابَ', 'القِرَاءَةِ', 'menggalakkan', 'Guru itu menggalakkan para pelajar membaca.', ['مِنْ', 'عَنْ', 'إِلَى']],
  ['يَهْتَمُّ', 'بِ', 'الأَبُ', 'أَوْلَادِهِ', 'mengambil berat tentang', 'Bapa itu mengambil berat tentang anak-anaknya.', ['عَلَى', 'مِنْ', 'فِي']],
  ['تَعْتَنِي', 'بِ', 'الأُمُّ', 'الطِّفْلِ', 'menjaga, memelihara', 'Ibu itu menjaga kanak-kanak itu.', ['عَلَى', 'مِنْ', 'إِلَى']],
  ['يَحْتَفِلُ', 'بِ', 'المُسْلِمُونَ', 'العِيدِ', 'menyambut, meraikan', 'Orang Islam menyambut hari raya.', ['عَلَى', 'مِنْ', 'عَنْ']],
  ['يَرْغَبُ', 'فِي', 'الطَّالِبُ', 'السَّفَرِ', 'ingin', 'Pelajar itu ingin mengembara.', ['عَلَى', 'بِ', 'مِنْ']],
  ['يُشَارِكُ', 'فِي', 'اللَّاعِبُ', 'المُسَابَقَةِ', 'menyertai', 'Pemain itu menyertai pertandingan.', ['عَلَى', 'إِلَى', 'عَنْ']],
  ['يَبْحَثُ', 'عَنْ', 'الوَلَدُ', 'قَلَمِهِ', 'mencari', 'Budak lelaki itu mencari pennya.', ['عَلَى', 'إِلَى', 'بِ']],
  ['يُدَافِعُ', 'عَنْ', 'الجُنْدِيُّ', 'الوَطَنِ', 'mempertahankan', 'Askar itu mempertahankan tanah air.', ['عَلَى', 'إِلَى', 'بِ']],
  ['يَبْتَعِدُ', 'عَنْ', 'العَاقِلُ', 'الشَّرِّ', 'menjauhi', 'Orang yang berakal menjauhi kejahatan.', ['عَلَى', 'إِلَى', 'فِي']],
  ['يَحْتَاجُ', 'إِلَى', 'الجِسْمُ', 'الرَّاحَةِ', 'memerlukan', 'Badan memerlukan rehat.', ['عَلَى', 'عَنْ', 'مِنْ']],
  ['يَسْتَمِعُ', 'إِلَى', 'الطُّلَّابُ', 'الدَّرْسِ', 'mendengar', 'Para pelajar mendengar pelajaran.', ['عَلَى', 'عَنْ', 'بِ']],
  ['يَنْظُرُ', 'إِلَى', 'الوَلَدُ', 'الصُّورَةِ', 'melihat', 'Budak lelaki itu melihat gambar.', ['عَلَى', 'عَنْ', 'بِ']],
  ['يُؤَدِّي', 'إِلَى', 'الِاجْتِهَادُ', 'النَّجَاحِ', 'membawa kepada', 'Kesungguhan membawa kepada kejayaan.', ['عَلَى', 'مِنْ', 'عَنْ']],
  ['يَتَكَوَّنُ', 'مِنْ', 'الفَرِيقُ', 'أَرْبَعَةِ لَاعِبِينَ', 'terdiri daripada', 'Pasukan itu terdiri daripada empat orang pemain.', ['عَلَى', 'إِلَى', 'بِ']],
  ['يُعَانِي', 'مِنْ', 'المَرِيضُ', 'الأَلَمِ', 'mengalami, menderita', 'Pesakit itu mengalami kesakitan.', ['عَلَى', 'إِلَى', 'بِ']],
  ['يَخَافُ', 'مِنْ', 'الطِّفْلُ', 'الظَّلَامِ', 'takut kepada', 'Kanak-kanak itu takut kepada gelap.', ['إِلَى', 'بِ', 'عَنْ']],
  ['يَشْعُرُ', 'بِ', 'المُسَافِرُ', 'التَّعَبِ', 'berasa', 'Pengembara itu berasa penat.', ['عَلَى', 'إِلَى', 'عَنْ']],
  ['يَقُومُ', 'بِ', 'المُتَطَوِّعُ', 'وَاجِبِهِ', 'melaksanakan', 'Sukarelawan itu melaksanakan tugasnya.', ['عَنْ', 'إِلَى', 'مِنْ']],
  ['يَلْتَزِمُ', 'بِ', 'اللَّاعِبُ', 'القَوَانِينِ', 'mematuhi', 'Pemain itu mematuhi peraturan.', ['عَنْ', 'إِلَى', 'مِنْ']],
  ['يَفُوزُ', 'بِ', 'الفَرِيقُ', 'الكَأْسِ', 'memenangi', 'Pasukan itu memenangi piala.', ['عَنْ', 'إِلَى', 'مِنْ']],
  ['يَتَغَلَّبُ', 'عَلَى', 'المُجْتَهِدُ', 'الصُّعُوبَاتِ', 'mengatasi', 'Orang yang rajin mengatasi kesukaran.', ['إِلَى', 'مِنْ', 'عَنْ']],
  ['يُسَاهِمُ', 'فِي', 'الشَّبَابُ', 'خِدْمَةِ المُجْتَمَعِ', 'menyumbang', 'Belia menyumbang dalam khidmat masyarakat.', ['عَلَى', 'عَنْ', 'مِنْ']],
  ['يَسْتَفِيدُ', 'مِنْ', 'القَارِئُ', 'الكِتَابِ', 'mendapat manfaat daripada', 'Pembaca itu mendapat manfaat daripada buku.', ['إِلَى', 'عَنْ', 'عَلَى']],
  ['يَتَخَلَّصُ', 'مِنْ', 'العَاقِلُ', 'العَادَاتِ السَّيِّئَةِ', 'membuang', 'Orang yang berakal membuang tabiat buruk.', ['عَلَى', 'إِلَى', 'بِ']],
  ['يَتَوَكَّلُ', 'عَلَى', 'المُؤْمِنُ', 'اللهِ', 'bertawakal kepada', 'Orang mukmin bertawakal kepada Allah.', ['إِلَى', 'مِنْ', 'عَنْ']],
  ['يَسْعَى', 'إِلَى', 'الطَّالِبُ', 'تَحْقِيقِ هَدَفِهِ', 'berusaha ke arah', 'Pelajar itu berusaha mencapai matlamatnya.', ['عَلَى', 'عَنْ', 'مِنْ']],
];
// [sebelum, huruf, kata nama majrur, terjemahan]
const ASAS_JAR = [
  ['ذَهَبَ الوَلَدُ', 'إِلَى', 'المَدْرَسَةِ', 'Budak lelaki itu pergi <b>ke</b> sekolah.'], ['الكِتَابُ', 'عَلَى', 'المَكْتَبِ', 'Buku itu <b>di atas</b> meja.'], ['المُعَلِّمُ', 'فِي', 'الفَصْلِ', 'Guru itu <b>di dalam</b> bilik darjah.'],
  ['رَجَعَ الأَبُ', 'مِنْ', 'العَمَلِ', 'Bapa itu pulang <b>dari</b> tempat kerja.'], ['تَكَلَّمَ المُحَاضِرُ', 'عَنْ', 'الأَخْلَاقِ', 'Pensyarah itu bercakap <b>tentang</b> akhlak.'], ['سَافَرَ الطَّالِبُ', 'بِ', 'الطَّائِرَةِ', 'Pelajar itu mengembara <b>dengan</b> kapal terbang.'],
  ['هَذِهِ الهَدِيَّةُ', 'لِ', 'المُعَلِّمَةِ', 'Hadiah ini <b>untuk</b> guru perempuan itu.'], ['العِلْمُ', 'كَ', 'النُّورِ', 'Ilmu itu <b>seperti</b> cahaya.'], ['خَرَجَ الطُّلَّابُ', 'مِنْ', 'القَاعَةِ', 'Para pelajar keluar <b>dari</b> dewan.'], ['وَضَعْتُ القَلَمَ', 'عَلَى', 'الكِتَابِ', 'Saya meletakkan pen <b>di atas</b> buku.'],
];
// Dua huruf yang boleh bertukar tempat dalam sesetengah ayat tidak diletakkan bersama sebagai pilihan.
const KEMBAR = { 'إِلَى': ['لِ'], 'لِ': ['إِلَى'], 'فِي': ['بِ'], 'بِ': ['فِي', 'عَلَى'] };
const MAKSUD_JAR = { 'إِلَى': 'ke', 'عَلَى': 'di atas', 'فِي': 'di dalam', 'مِنْ': 'dari', 'عَنْ': 'tentang', 'بِ': 'dengan', 'لِ': 'untuk', 'كَ': 'seperti' };

// ---------- zharaf ----------
// [zharaf, maksud, sebelum, selepas, terjemahan, jangan jadikan pilihan]
export const ZHARAF = [
  ['أَمَامَ', 'di hadapan', 'وَقَفَ المُدِيرُ', 'الطُّلَّابِ', 'Pengetua itu berdiri di hadapan para pelajar.', ['عِنْدَ', 'مَعَ']],
  ['خَلْفَ', 'di belakang', 'المَلْعَبُ', 'المَدْرَسَةِ', 'Padang permainan itu di belakang sekolah.', []],
  ['فَوْقَ', 'di atas', 'الطَّائِرَةُ', 'السَّحَابِ', 'Kapal terbang itu di atas awan.', []],
  ['تَحْتَ', 'di bawah', 'جَلَسَ الوَلَدُ', 'الشَّجَرَةِ', 'Budak lelaki itu duduk di bawah pokok.', []],
  ['بَيْنَ', 'di antara', 'المَسْجِدُ', 'المَدْرَسَةِ وَالسُّوقِ', 'Masjid itu di antara sekolah dengan pasar.', []],
  ['عِنْدَ', 'di sisi, di', 'وَقَفَتِ السَّيَّارَةُ', 'البَابِ', 'Kereta itu berhenti di pintu.', ['أَمَامَ', 'لَدَى', 'خَلْفَ']],
  ['قَبْلَ', 'sebelum', 'غَسَلْتُ يَدِي', 'الأَكْلِ', 'Saya membasuh tangan sebelum makan.', []],
  ['بَعْدَ', 'selepas', 'رَجَعَ الطُّلَّابُ إِلَى البَيْتِ', 'الدِّرَاسَةِ', 'Para pelajar pulang ke rumah selepas belajar.', []],
  ['خِلَالَ', 'semasa, sepanjang', 'زُرْتُ القَرْيَةَ', 'العُطْلَةِ', 'Saya melawat kampung semasa cuti.', ['بَعْدَ', 'قَبْلَ']],
  ['حَوْلَ', 'di sekeliling', 'جَلَسَتِ الأُسْرَةُ', 'المَائِدَةِ', 'Keluarga itu duduk di sekeliling meja makan.', []],
  ['دُونَ', 'tanpa', 'نَجَحَ الطَّالِبُ فِي الِامْتِحَانِ', 'صُعُوبَةٍ', 'Pelajar itu berjaya dalam peperiksaan tanpa kesukaran.', []],
  ['مَعَ', 'bersama', 'ذَهَبَتِ البِنْتُ إِلَى السُّوقِ', 'الأُمِّ', 'Anak perempuan itu pergi ke pasar bersama ibu.', []],
];
// Perkataan yang diikuti ayat lengkap
const DIIKUTI_AYAT = [
  ['حَيْثُ', 'di tempat, di mana', 'اِجْلِسْ', 'يَجْلِسُ المُعَلِّمُ', 'Duduklah di tempat guru itu duduk.', ['المُعَلِّمِ', 'مُعَلِّمٍ']],
  ['حَيْثُ', 'di tempat, di mana', 'أَسْكُنُ', 'يَسْكُنُ جَدِّي', 'Saya tinggal di tempat datuk saya tinggal.', ['المَدِينَةِ', 'المَدِينَةُ']],
  ['حِينَ', 'ketika', 'فَرِحَتِ الأُمُّ', 'نَجَحَ وَلَدُهَا', 'Ibu itu gembira ketika anaknya berjaya.', ['وَلَدُهَا', 'وَلَدَهَا']],
  ['بَيْنَمَا', 'semasa', 'دَخَلَ المُدِيرُ', 'كَانَ الطُّلَّابُ يَدْرُسُونَ', 'Pengetua masuk semasa para pelajar sedang belajar.', ['الطُّلَّابِ', 'الطُّلَّابَ']],
  ['عِنْدَمَا', 'apabila, ketika', 'شَكَرَ الوَلَدُ المُعَلِّمَ', 'نَجَحَ فِي الِامْتِحَانِ', 'Budak itu berterima kasih kepada guru apabila dia berjaya dalam peperiksaan.', ['النَّجَاحِ', 'نَجَاحٍ']],
];
const kotak = (x, y) => `<path class="r" d="M${x} ${y}h44v40h-44z"/><path class="g" d="M${x} ${y}h44"/>`, bola = (x, y) => `<circle class="t" cx="${x}" cy="${y}" r="11"/>`, meja = '<path class="g tebal" d="M50 62h100M60 62v40M140 62v40"/>';
const GAMBAR = [
  ['فَوْقَ', 'di atas', 'المَكْتَبِ', 'meja', meja + bola(100, 50)], ['تَحْتَ', 'di bawah', 'المَكْتَبِ', 'meja', meja + bola(100, 92)],
  ['بَيْنَ', 'di antara', 'الصُّنْدُوقَيْنِ', 'dua kotak', kotak(34, 62) + kotak(122, 62) + bola(100, 91)], ['دَاخِلَ', 'di dalam', 'الصُّنْدُوقِ', 'kotak', '<path class="r" d="M70 50v52h60V50"/>' + bola(100, 84)],
  ['خَارِجَ', 'di luar', 'الصُّنْدُوقِ', 'kotak', '<path class="r" d="M50 50v52h60V50"/>' + bola(146, 91)], ['يَمِينَ', 'di kanan', 'الصُّنْدُوقِ', 'kotak', kotak(64, 62) + bola(136, 91)], ['يَسَارَ', 'di kiri', 'الصُّنْدُوقِ', 'kotak', kotak(92, 62) + bola(64, 91)],
];
const lukis = g => `<svg class="gambar" viewBox="0 0 200 110" role="img" aria-label="Gambar sebiji bola dan ${g[3]}"><path class="g" d="M10 102h180"/>${g[4]}</svg>`;

export default [{
  id: 'jar', n: 'Huruf jar dan pasangannya', ar: 'حُرُوفُ الجَرِّ وَالأَفْعَالُ التَّعْبِيرِيَّةُ', aras: 1, kira: { a1: 7, a2: 11, d: 5 },
  apa: 'Ke, dari, di, dan kata kerja yang ada huruf tetap',
  kunci: ['Kata nama selepas huruf jar sentiasa majrur.', 'Sesetengah fi\'il ada huruf jar yang tetap. Hafal berpasangan.', `${A('بِـ، لِـ، كَـ')} ditulis bersambung dengan kata nama.`],
  jerat: `"Menghormati" tiada huruf jar, tetapi "menjaga" ada: ${A('يُحَافِظُ عَلَى')}. Jangan terjemah terus daripada bahasa Melayu.`,
  corak: [[lbl(['حَرْفُ جَرٍّ', 'huruf jar', 'nyala'], ['اِسْمٌ مَجْرُورٌ', 'majrur', 'jadi']), 'Sentiasa begini'], [lbl(['يَهْتَمُّ', 'fi\'il'], ['بِـ', 'huruf tetap', 'nyala'], ['الصِّحَّةِ', 'majrur', 'jadi']), 'Fi\'il ta\'biri']],
  kad: [
    P('Huruf jar', 'Huruf jar menghubungkan perkataan: ke, dari, di, atas, untuk. Hafal lapan yang utama.', jadual(null, ['إِلَى', 'ke', 'مِنْ', 'dari'], ['فِي', 'di dalam', 'عَلَى', 'di atas'], ['عَنْ', 'tentang', 'بِـ', 'dengan'], ['لِـ', 'untuk', 'كَـ', 'seperti'])),
    P('Selepasnya mesti majrur', 'Kata nama selepas huruf jar sentiasa majrur. Tandanya kasrah, atau huruf ya untuk dua orang dan ramai lelaki.', lbl(['إِلَى', 'huruf jar', 'nyala'], [hujung('المَسْجِدِ'), 'kasrah'])),
    S(`Pilih bentuk yang betul.${A(`سَلَّمْتُ عَلَى ${KOSONG}`, 'besar')}`, [A('المُعَلِّمِينَ'), A('المُعَلِّمُونَ'), A('المُعَلِّمُ')], 'Selepas huruf jar mesti majrur. Bagi ramai lelaki, tandanya ya.'),
    P('Yang ditulis bersambung', `${A('بِـ')}, ${A('لِـ')} dan ${A('كَـ')} hanya satu huruf, jadi ditulis bersambung. Bila ${A('لِـ')} bertemu ${A('ال')}, alif dibuang.`, jadual(null, [A('بِـ + القَلَمِ'), 'بِالقَلَمِ'], [A('لِـ + الطَّالِبِ'), 'لِلطَّالِبِ'], [A('كَـ + النُّورِ'), 'كَالنُّورِ'])),
    S('Yang mana bermaksud "untuk guru"?', [A('لِلمُعَلِّمِ'), A('لِالمُعَلِّمِ'), A('بِالمُعَلِّمِ')], `Alif pada ${A('ال')} dibuang selepas ${A('لِـ')}.`),
    P('Fi\'il yang ada teman tetap', `Sesetengah kata kerja Arab mesti bersama huruf jar tertentu. Ini dipanggil <b>fi'il ta'biri</b>. Hafal kedua-duanya sekali.`, jadual(['Fi\'il', 'Maksud'], [A('يَحْصُلُ ' + hujung('عَلَى', 9)), 'mendapat'], [A('يُحَافِظُ ' + hujung('عَلَى', 9)), 'menjaga'], [A('يَهْتَمُّ ' + hujung('بِـ', 9)), 'mengambil berat'], [A('يَرْغَبُ ' + hujung('فِي', 9)), 'ingin'], [A('يَبْحَثُ ' + hujung('عَنْ', 9)), 'mencari'], [A('يَحْتَاجُ ' + hujung('إِلَى', 9)), 'memerlukan'])),
    S(`Pilih huruf jar yang sesuai.${A(`يَحْتَاجُ الجِسْمُ ${KOSONG} المَاءِ`, 'besar')}`, [A('إِلَى'), A('عَلَى'), A('عَنْ')], `${A('يَحْتَاجُ')} sentiasa bersama ${A('إِلَى')}: memerlukan.`),
    P('Huruf bertukar, maksud bertukar', 'Fi\'il yang sama boleh membawa maksud lain bila huruf jarnya berbeza.', senarai(['رَغِبَ فِي', 'ingin, suka'], ['رَغِبَ عَنْ', 'tidak mahu, tidak suka'], ['بَحَثَ عَنْ', 'mencari'], ['بَحَثَ فِي', 'mengkaji'])),
    P('Bersama kata ganti', 'Huruf jar boleh bersambung dengan "nya" atau "saya".', jadual(null, ['مِنْهُ', 'daripadanya', 'إِلَيْهِ', 'kepadanya'], ['فِيهِ', 'di dalamnya', 'عَلَيْهَا', 'ke atasnya'], ['بِهَا', 'dengannya', 'لِي', 'untuk saya'])),
  ],
  kamus: [['huruf jar', 'Huruf seperti ke, dari dan di. Kata nama selepasnya majrur.'], ['fi\'il ta\'biri', 'Kata kerja yang ada huruf jar tetap.'], ...TABIRI.map(t => [A(`${t[0]} ${paparJar(t[1])}`), besarkan(t[4]) + '.'])],
  nota: [
    { h: 'Selepas huruf jar: majrur.', c: `${A('فِي البَيْتِ')}, ${A('إِلَى المُعَلِّمِينَ')}`, g: ['jar-baris', 'jar-susun'] },
    { h: 'Hafal fi\'il bersama huruf jarnya.', c: `${A('يَحْصُلُ عَلَى')}, ${A('يَهْتَمُّ بِـ')}, ${A('يَبْحَثُ عَنْ')}, ${A('يَحْتَاجُ إِلَى')}`, g: ['jar-tabiri', 'jar-silap'] },
    { h: `${A('لِـ')} bertemu ${A('ال')}: buang alif.`, c: `${A('لِلنَّجَاحِ')}, bukan ${A('لِالنَّجَاحِ')}`, g: ['jar-maksud'], awas: 1 },
  ],
  soalan: [
    G('jar-maksud', 1, 'Pilih huruf jar ikut maksud', () => {
      const [d, h, n, ms] = pick(ASAS_JAR), a = paparJar(h), w = shuffle(Object.keys(MAKSUD_JAR).filter(x => x !== h && !KEMBAR[h]?.includes(x))).slice(0, 3).map(paparJar);
      return { q: soalan(`${ms}<br>Pilih huruf jar yang sesuai.`, `${d} ${KOSONG} ${n}.`), a, w, c: [[jadual(null, ...Object.entries(MAKSUD_JAR).map(([k, v]) => [paparJar(k), v])), `Cari perkataan Arab untuk "${MAKSUD_JAR[h]}".`], [lbl([d], [jarkan(h, n), MAKSUD_JAR[h], 'jadi']), `Jawapannya ${A(a)}${h.length === 2 ? ', ditulis bersambung' : ''}: ${A(jarkan(h, n))}.`]] };
    }),
    G('jar-tabiri', 1, 'Huruf jar yang tetap', () => {
      const [y, h, d, n, m, ms, w] = pick(TABIRI);
      return { q: soalan('Pilih huruf jar yang sesuai.', `${y} ${d} ${KOSONG} ${n}.`), a: paparJar(h), w: w.map(paparJar), m: ms, c: [[lbl([y, m, 'nyala'], [d], [KOSONG], [n]), `Cari fi'ilnya dahulu: ${A(y)}, maksudnya ${m}.`], [lbl([y, 'fi\'il'], [paparJar(h), 'teman tetap', 'jadi']), `Fi'il ini sentiasa bersama ${A(paparJar(h))}. Hafal sekali: ${A(`${y} ${paparJar(h)}`)}.`], [lbl([y], [d], [jarkan(h, n), 'majrur', 'jadi']), ms]] };
    }),
    G('jar-baris', 1, 'Bentuk kata nama selepas huruf jar', () => {
      const o = pick(SALIM), j = pick(BIL), k = rangka('j', j), a = sebut(o, j, 'j'), w = [...new Set([sebut(o, j, 'r'), sebut(o, j, 'n'), sebut(o, j[0] + (j[1] === '1' ? '2' : '1'), 'r')])].filter(x => x !== a);
      return { q: soalan('Pilih bentuk yang betul.', `${temu(k.depan, a)} ${KOSONG} ${k.ekor}.`), a, w, m: k.ms(sebutMs(o, j)), c: [[lbl([temu(k.depan, a), 'berakhir dengan huruf jar', 'nyala'], [KOSONG], [k.ekor]), 'Tempat kosong datang selepas huruf jar, jadi majrur.'], [jadual(['', 'Tanda majrur'], ['satu, ramai perempuan', 'kasrah'], ['dua, ramai lelaki', 'ya']), `Perkataan ini untuk ${NAMA_BIL[j]}. Tandanya ${tandaKes(j, 'j')}.`], [lbl([temu(k.depan, a)], [hujung(a, akhirN(j)), 'majrur']), `Jawapannya ${A(a)}.`]] };
    }),
    G('jar-silap', 2, 'Betulkan huruf jar yang silap', () => {
      const [y, h, d, n, m, ms, w] = pick(TABIRI), [x, ...lain] = shuffle(w);
      return { q: soalan('Huruf jar bergaris silap. Pilih yang betul.', `${y} ${d} <u>${paparJar(x)}</u> ${n}.`), a: paparJar(h), w: lain.map(paparJar), m: ms, c: [[lbl([y, m, 'nyala'], [d], [paparJar(x), 'silap', 'buang'], [n]), `${A(y)} bermaksud ${m}.`], [lbl([y], [paparJar(h), 'betul', 'jadi']), `Pasangannya ialah ${A(paparJar(h))}, bukan ${A(paparJar(x))}.`]] };
    }),
    G('jar-susun', 2, 'Susun ayat dengan huruf jar', () => {
      const t = pick(TABIRI.filter(t => t[1].length > 2 && !t[3].includes(' '))), [y, h, d, n, , ms] = t, hh = temu(h, n), D = d.split(' ');
      return { jenis: 'susun', q: soalan(`Susun jadi ayat. Mulakan dengan kata kerja.<br><b>${ms}</b>`), kata: [y, ...D, hh, n], terima: [[y, hh, n, ...D]], c: [[lbl([y, 'fi\'il', 'nyala']), 'Mulakan dengan kata kerja.'], [lbl([y], [d, 'pembuat', 'nyala']), 'Kemudian pembuatnya.'], [lbl([y], [d], [hh, 'huruf jar', 'jadi'], [hujung(n), 'majrur']), 'Huruf jar mesti rapat di depan kata namanya.']] };
    }),
  ],
}, {
  id: 'zharaf', n: 'Zharaf: masa dan tempat', ar: 'ظَرْفُ الزَّمَانِ وَالمَكَانِ', aras: 2, kira: { a1: 1, a2: 11, d: 3 },
  apa: 'Di hadapan, di bawah, sebelum, selepas',
  kunci: ['Zharaf berbaris fathah di hujung.', 'Kata nama selepasnya majrur.', `${A('حَيْثُ، حِينَ، بَيْنَمَا')} diikuti ayat, bukan satu kata nama.`],
  jerat: `${A('حَيْثُ')} sentiasa berakhir dengan dhammah dan mesti diikuti ayat: ${A('اِجْلِسْ حَيْثُ يَجْلِسُ المُعَلِّمُ')}.`,
  corak: [[lbl([hujung('أَمَامَ', 1, 'nyala'), 'fathah'], [hujung('المَسْجِدِ'), 'majrur']), 'Zharaf biasa'], [lbl(['حَيْثُ', 'dhammah', 'nyala'], ['يَجْلِسُ المُعَلِّمُ', 'ayat lengkap', 'jadi']), 'Diikuti ayat']],
  kad: [
    P('Zharaf memberitahu bila dan di mana', 'Zharaf ialah kata nama yang menunjukkan masa atau tempat sesuatu berlaku. Hujungnya fathah.', jadual(['Tempat', '', 'Masa', ''], ['أَمَامَ', 'di hadapan', 'قَبْلَ', 'sebelum'], ['خَلْفَ', 'di belakang', 'بَعْدَ', 'selepas'], ['فَوْقَ', 'di atas', 'خِلَالَ', 'semasa'], ['تَحْتَ', 'di bawah', 'عِنْدَ', 'ketika, di sisi'], ['بَيْنَ', 'di antara', 'حِينَ', 'ketika'])),
    P('Kata selepasnya majrur', 'Zharaf dan kata nama selepasnya ialah idhafah. Jadi kata nama itu majrur.', lbl([hujung('تَحْتَ', 1, 'nyala'), 'zharaf'], [hujung('الشَّجَرَةِ'), 'majrur'])),
    S(`Di mana bola itu?${lukis(GAMBAR[1])}`, [A('الكُرَةُ تَحْتَ المَكْتَبِ'), A('الكُرَةُ فَوْقَ المَكْتَبِ')], `Bola berada di bawah meja: ${A('تَحْتَ')}.`),
    S(`Pilih bentuk yang betul.${A(`وَقَفَ المُعَلِّمُ أَمَامَ ${KOSONG}`, 'besar')}`, [A('الطُّلَّابِ'), A('الطُّلَّابُ'), A('الطُّلَّابَ')], 'Kata nama selepas zharaf sentiasa majrur.'),
    P('Ada zharaf yang perlukan ayat', `Selepas ${A('حَيْثُ')} (di tempat), ${A('حِينَ')} (ketika) dan ${A('بَيْنَمَا')} (semasa), letak <b>ayat</b>. Satu kata nama sahaja tidak cukup.`, senarai(['اِجْلِسْ حَيْثُ يَجْلِسُ المُعَلِّمُ', 'Duduklah di tempat guru itu duduk.'], ['دَخَلَ المُدِيرُ بَيْنَمَا كَانَ الطُّلَّابُ يَدْرُسُونَ', 'Pengetua masuk semasa para pelajar sedang belajar.'])),
    S(`Pilih sambungan yang betul.${A(`أَسْكُنُ حَيْثُ ${KOSONG}`, 'besar')}`, [A('يَسْكُنُ جَدِّي'), A('المَدِينَةِ')], `${A('حَيْثُ')} mesti diikuti ayat.`),
    P('Kata yang seerti dengan "ada"', `${A('عِنْدَ')} dan ${A('لَدَى')} juga digunakan untuk "mempunyai".`, senarai(['عِنْدِي كِتَابٌ', 'Saya ada sebuah buku.'], ['لَدَى الطَّالِبِ قَلَمٌ', 'Pelajar itu ada sebatang pen.'], ['لَدَيْنَا وَقْتٌ', 'Kita ada masa.'])),
  ],
  kamus: [['zharaf zaman', 'Kata nama yang menunjukkan masa.'], ['zharaf makan', 'Kata nama yang menunjukkan tempat.'], ...ZHARAF.map(z => [A(z[0]), besarkan(z[1]) + '.']), [A('حَيْثُ'), 'Di tempat, di mana. Diikuti ayat.'], [A('بَيْنَمَا'), 'Semasa, sedangkan. Diikuti ayat.']],
  nota: [
    { h: 'Zharaf fathah, kata selepasnya kasrah.', c: `${A('أَمَامَ البَيْتِ')}, ${A('بَعْدَ الصَّلَاةِ')}`, g: ['zharaf-baris', 'zharaf-maksud'] },
    { h: `${A('حَيْثُ، حِينَ، بَيْنَمَا، عِنْدَمَا')} diikuti ayat.`, c: `${A('فَرِحْتُ حِينَ نَجَحَ أَخِي')}: saya gembira ketika abang saya berjaya.`, g: ['zharaf-ayat'], awas: 1 },
  ],
  soalan: [
    G('zharaf-gambar', 1, 'Di mana bola itu?', () => { const g = pick(GAMBAR), w = shuffle(GAMBAR.filter(x => x !== g && !(g[0] === 'خَارِجَ' && /يَمِينَ|يَسَارَ/.test(x[0])) && !(/يَمِينَ|يَسَارَ/.test(g[0]) && x[0] === 'خَارِجَ'))).slice(0, 3).map(x => x[0]); return { q: soalan(`Lengkapkan ayat ikut gambar.${lukis(g)}`, `الكُرَةُ ${KOSONG} ${g[2]}.`), a: g[0], w, m: `Bola itu ${g[1]} ${g[3]}.`, c: [[lukis(g), `Tengok kedudukan bola: ${g[1]} ${g[3]}.`], [lbl(['الكُرَةُ', 'bola'], [g[0], g[1], 'jadi'], [g[2], g[3]]), `"${besarkan(g[1])}" ialah ${A(g[0])}.`]] }; }),
    G('zharaf-maksud', 1, 'Pilih zharaf ikut maksud', () => { const [k, m, d, n, ms, x] = pick(ZHARAF), w = shuffle(ZHARAF.filter(z => z[0] !== k && !x.includes(z[0]))).slice(0, 3).map(z => z[0]); return { q: soalan(`${ms}<br>Pilih zharaf yang sesuai.`, `${d} ${KOSONG} ${n}.`), a: k, w, c: [[lbl([d], [KOSONG, m, 'nyala'], [n]), `Tempat kosong bermaksud "${m}".`], [lbl([d], [hujung(k), m], [n, 'majrur']), `Jawapannya ${A(k)}.`]] }; }),
    G('zharaf-baris', 1, 'Bentuk kata selepas zharaf', () => {
      const o = pick(SALIM), j = pick(BIL), [z, m, d, ms] = pick([['أَمَامَ', 'di hadapan', 'جَلَسَ الوَلَدُ', x => `Budak lelaki itu duduk di hadapan ${x}.`], ['خَلْفَ', 'di belakang', 'وَقَفَ الوَلَدُ', x => `Budak lelaki itu berdiri di belakang ${x}.`], ['مَعَ', 'bersama', 'رَجَعَ الوَلَدُ', x => `Budak lelaki itu pulang bersama ${x}.`], ['قَبْلَ', 'sebelum', 'حَضَرَ الوَلَدُ', x => `Budak lelaki itu hadir sebelum ${x}.`]]), a = sebut(o, j, 'j'), w = [...new Set([sebut(o, j, 'r'), sebut(o, j, 'n'), sebut(o, j[0] + (j[1] === '1' ? '2' : '1'), 'r')])].filter(x => x !== a), S1 = sebutMs(o, j);
      return { q: soalan('Pilih bentuk yang betul.', `${d} ${z} ${KOSONG}.`), a, w, m: ms(S1[0].toLowerCase() + S1.slice(1)), c: [[lbl([d], [hujung(z, 1, 'nyala'), `zharaf: ${m}`], [KOSONG, 'mudhaf ilaih']), 'Tempat kosong datang selepas zharaf, jadi majrur.'], [lbl([z], [hujung(a, akhirN(j)), `tanda: ${tandaKes(j, 'j')}`]), `Untuk ${NAMA_BIL[j]}, tanda majrur ialah ${tandaKes(j, 'j')}. Jawapannya ${A(a)}.`]] };
    }),
    G('zharaf-ayat', 2, 'Sambungan selepas حَيْثُ, حِينَ dan بَيْنَمَا', () => { const [k, m, d, y, ms, w] = pick(DIIKUTI_AYAT); return { q: soalan('Pilih sambungan yang betul.', `${d} ${k} ${KOSONG}.`), a: y, w, m: ms, c: [[lbl([d], [k, m, 'nyala'], [KOSONG, 'mesti ayat']), `${A(k)} mesti diikuti ayat yang ada kata kerja.`], [lbl([d], [k], [y, 'ayat lengkap', 'jadi']), ms]] }; }),
    G('zharaf-susun', 2, 'Susun ayat dengan zharaf', () => { const [k, m, d, n, ms] = pick(ZHARAF); return { jenis: 'susun', q: soalan(`Susun jadi ayat:<br><b>${ms}</b>`), kata: [...d.split(' '), k, ...n.split(' ')], terima: [[k, ...n.split(' '), ...d.split(' ')]], c: [[lbl([d, 'pangkal ayat', 'nyala']), 'Mulakan dengan siapa atau apa yang diceritakan.'], [lbl([d], [k, m, 'jadi'], [n, 'majrur']), 'Zharaf mesti rapat dengan kata nama selepasnya.']] }; }),
  ],
}];
