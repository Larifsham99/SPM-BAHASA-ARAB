// Bank kata teras untuk penjana soalan. Setiap perkataan disemak: tasrif dengan libqutrub, baris dengan qalsadi.
import { BAB, isiWazan } from './sorof.js';

// ---------- orang ----------
// l tunggal lelaki, L ramai lelaki, p tunggal perempuan, P ramai perempuan, m maksud. salim: jamak lelaki berakhir ونَ
const orang = (l, L, p, P, m) => ({ l, L, p, P, m, salim: L === l + 'ُون' });
const salim = (l, m) => orang(l, l + 'ُون', l + 'َة', l + 'َات', m);
export const ORANG = [
  orang('طَالِب', 'طُلَّاب', 'طَالِبَة', 'طَالِبَات', 'pelajar'),
  orang('تِلْمِيذ', 'تَلَامِيذ', 'تِلْمِيذَة', 'تِلْمِيذَات', 'murid'),
  orang('وَلَد', 'أَوْلَاد', 'بِنْت', 'بَنَات', 'anak'),
  orang('عَامِل', 'عُمَّال', 'عَامِلَة', 'عَامِلَات', 'pekerja'),
  salim('مُعَلِّم', 'guru'), salim('مُدَرِّس', 'guru'), salim('مُهَنْدِس', 'jurutera'), salim('مُمَرِّض', 'jururawat'),
  salim('لَاعِب', 'pemain'), salim('مُزَارِع', 'petani'), salim('مُتَطَوِّع', 'sukarelawan'), salim('مُشَارِك', 'peserta'),
  salim('مُوَظَّف', 'kakitangan'), salim('مُدَرِّب', 'jurulatih'), salim('مُسَافِر', 'pengembara'), salim('مُشْرِف', 'penyelia'), salim('مُحَاضِر', 'pensyarah'),
];
export const SALIM = ORANG.filter(o => o.salim);

// ---------- benda ----------
// t tunggal, r ramai, p perempuan (mu'annats), d jamak diptot, s sifat yang sesuai
const benda = (t, r, m, s, d = 0) => ({ t, r, m, s, p: t.endsWith('ة'), d: !!d });
export const BENDA = [
  benda('كِتَاب', 'كُتُب', 'buku', 'jbk'), benda('قَلَم', 'أَقْلَام', 'pen', 'jb'), benda('بَيْت', 'بُيُوت', 'rumah', 'jbknw'), benda('فَصْل', 'فُصُول', 'bilik darjah', 'jbnw'),
  benda('مَسْجِد', 'مَسَاجِد', 'masjid', 'jbknw', 1), benda('مَكْتَب', 'مَكَاتِب', 'pejabat', 'jbnw', 1), benda('هَاتِف', 'هَوَاتِف', 'telefon', 'jbk', 1), benda('حَاسُوب', 'حَوَاسِيب', 'komputer', 'jbk', 1),
  benda('مَلْعَب', 'مَلَاعِب', 'padang permainan', 'jbnw', 1), benda('ثَوْب', 'ثِيَاب', 'baju', 'jbkn'), benda('بَاب', 'أَبْوَاب', 'pintu', 'jbk'),
  benda('مَدْرَسَة', 'مَدَارِس', 'sekolah', 'jbknw', 1), benda('سَيَّارَة', 'سَيَّارَات', 'kereta', 'jbkn'), benda('حَقِيبَة', 'حَقَائِب', 'beg', 'jbkn', 1), benda('غُرْفَة', 'غُرَف', 'bilik', 'jbnw'),
  benda('مَكْتَبَة', 'مَكْتَبَات', 'perpustakaan', 'jbknw'), benda('جَامِعَة', 'جَامِعَات', 'universiti', 'jbk'), benda('حَدِيقَة', 'حَدَائِق', 'taman', 'jbnw', 1), benda('دَرَّاجَة', 'دَرَّاجَات', 'basikal', 'jbk'),
  benda('مَجَلَّة', 'مَجَلَّات', 'majalah', 'jk'), benda('قَاعَة', 'قَاعَات', 'dewan', 'jbnw'), benda('سَاعَة', 'سَاعَات', 'jam', 'jbk'),
];

// ---------- kata sifat ----------
const sifat = (l, m, k = '') => ({ l, p: l + 'َة', L: l + 'ُون', P: l + 'َات', m, k });
export const SIFAT_BENDA = [sifat('جَدِيد', 'baharu', 'j'), sifat('جَمِيل', 'cantik', 'j'), sifat('كَبِير', 'besar', 'b'), sifat('صَغِير', 'kecil', 'b'), sifat('قَدِيم', 'lama', 'k'), sifat('نَظِيف', 'bersih', 'n'), sifat('وَاسِع', 'luas', 'w')];
export const SIFAT_ORANG = [sifat('مُجْتَهِد', 'rajin'), sifat('مُخْلِص', 'ikhlas'), sifat('مُهَذَّب', 'beradab'), sifat('مَاهِر', 'mahir'), sifat('صَالِح', 'soleh'), sifat('نَاجِح', 'berjaya'), sifat('مُتَوَاضِع', 'merendah diri'), sifat('مُتَفَوِّق', 'cemerlang'), sifat('نَشِيط', 'aktif'), sifat('صَادِق', 'jujur'), sifat('مَشْهُور', 'terkenal')];
// Keadaan semasa membuat sesuatu (hal)
export const KEADAAN = [sifat('مُبْتَسِم', 'dengan tersenyum'), sifat('مَسْرُور', 'dengan gembira'), sifat('مُسْرِع', 'dengan cepat'), sifat('مُبَكِّر', 'awal'), sifat('نَشِيط', 'dengan cergas')];

// ---------- fi'il ----------
// b bab (1 untuk mujarrad), a akar, m maksud, o pelengkap [Arab, Melayu], r: hanya untuk ramai orang, h: pelengkap bermula huruf jar
const lengkap = (b, a, w, m, o, x) => ({ b, a, ...w, m, o, h: !/^ا/.test(o[0]), ...x });
const F1 = (a, k, y, d, m, o, x) => lengkap(1, a, { k, y, d, f: isiWazan('فَاعِل', a), u: isiWazan('مَفْعُول', a), kp: isiWazan('فُعِلَ', a), yp: isiWazan('يُفْعَلُ', a) }, m, o, x);
const FZ = (b, a, m, o, x) => lengkap(b, a, Object.fromEntries(Object.entries(BAB[b]).map(([n, w]) => [n, isiWazan(w, a)])), m, o, x);
export const KERJA = [
  F1('ذهب', 'ذَهَبَ', 'يَذْهَبُ', 'ذَهَاب', 'pergi', ['إِلَى المَسْجِدِ', 'ke masjid']),
  F1('كتب', 'كَتَبَ', 'يَكْتُبُ', 'كِتَابَة', 'menulis', ['الرِّسَالَةَ', 'surat']),
  F1('جلس', 'جَلَسَ', 'يَجْلِسُ', 'جُلُوس', 'duduk', ['فِي القَاعَةِ', 'di dalam dewan']),
  F1('دخل', 'دَخَلَ', 'يَدْخُلُ', 'دُخُول', 'masuk', ['المَكْتَبَةَ', 'ke perpustakaan']),
  F1('خرج', 'خَرَجَ', 'يَخْرُجُ', 'خُرُوج', 'keluar', ['مِنَ البَيْتِ', 'dari rumah']),
  F1('شرب', 'شَرِبَ', 'يَشْرَبُ', 'شُرْب', 'minum', ['المَاءَ', 'air']),
  F1('حضر', 'حَضَرَ', 'يَحْضُرُ', 'حُضُور', 'hadir', ['إِلَى الحَفْلَةِ', 'ke majlis']),
  F1('رجع', 'رَجَعَ', 'يَرْجِعُ', 'رُجُوع', 'pulang', ['إِلَى البَيْتِ', 'ke rumah']),
  F1('فتح', 'فَتَحَ', 'يَفْتَحُ', 'فَتْح', 'membuka', ['البَابَ', 'pintu']),
  F1('غسل', 'غَسَلَ', 'يَغْسِلُ', 'غَسْل', 'membasuh', ['السَّيَّارَةَ', 'kereta']),
  F1('سمع', 'سَمِعَ', 'يَسْمَعُ', 'سَمَاع', 'mendengar', ['الخَبَرَ', 'berita']),
  F1('فهم', 'فَهِمَ', 'يَفْهَمُ', 'فَهْم', 'memahami', ['الدَّرْسَ', 'pelajaran']),
  F1('حفظ', 'حَفِظَ', 'يَحْفَظُ', 'حِفْظ', 'menghafal', ['القُرْآنَ', 'al-Quran']),
  F1('لعب', 'لَعِبَ', 'يَلْعَبُ', 'لَعِب', 'bermain', ['فِي المَلْعَبِ', 'di padang']),
  F1('طبخ', 'طَبَخَ', 'يَطْبُخُ', 'طَبْخ', 'memasak', ['الطَّعَامَ', 'makanan']),
  F1('ركب', 'رَكِبَ', 'يَرْكَبُ', 'رُكُوب', 'menaiki', ['الحَافِلَةَ', 'bas']),
  F1('عمل', 'عَمِلَ', 'يَعْمَلُ', 'عَمَل', 'bekerja', ['فِي المَكْتَبِ', 'di pejabat']),
  F1('شكر', 'شَكَرَ', 'يَشْكُرُ', 'شُكْر', 'berterima kasih', ['المُدِيرَ', 'kepada pengetua']),
  F1('درس', 'دَرَسَ', 'يَدْرُسُ', 'دِرَاسَة', 'mempelajari', ['اللُّغَةَ العَرَبِيَّةَ', 'bahasa Arab']),
  F1('نظر', 'نَظَرَ', 'يَنْظُرُ', 'نَظَر', 'melihat', ['إِلَى الصُّورَةِ', 'gambar']),
  F1('سكن', 'سَكَنَ', 'يَسْكُنُ', 'سَكَن', 'tinggal', ['فِي المَدِينَةِ', 'di bandar']),
  F1('بحث', 'بَحَثَ', 'يَبْحَثُ', 'بَحْث', 'mencari', ['عَنِ الكِتَابِ', 'buku']),
  F1('حصل', 'حَصَلَ', 'يَحْصُلُ', 'حُصُول', 'mendapat', ['عَلَى الجَائِزَةِ', 'hadiah']),
  FZ(2, 'نظف', 'membersihkan', ['الغُرْفَةَ', 'bilik']),
  FZ(2, 'رتب', 'menyusun', ['الكُتُبَ', 'buku-buku']),
  FZ(2, 'قدم', 'memberikan', ['الهَدِيَّةَ', 'hadiah']),
  FZ(2, 'علم', 'mengajar', ['الأَطْفَالَ', 'kanak-kanak']),
  FZ(2, 'شجع', 'menggalakkan', ['اللَّاعِبِينَ', 'para pemain']),
  FZ(2, 'نظم', 'menganjurkan', ['البَرْنَامَجَ', 'program']),
  FZ(3, 'سعد', 'membantu', ['الفُقَرَاءَ', 'orang miskin']),
  FZ(3, 'شهد', 'menonton', ['المُبَارَاةَ', 'perlawanan']),
  FZ(3, 'حفظ', 'menjaga', ['عَلَى الصِّحَّةِ', 'kesihatan']),
  FZ(3, 'شرك', 'menyertai', ['فِي المُسَابَقَةِ', 'pertandingan']),
  FZ(3, 'رجع', 'mengulang kaji', ['الدُّرُوسَ', 'pelajaran']),
  FZ(3, 'مرس', 'melakukan', ['الرِّيَاضَةَ', 'sukan']),
  FZ(3, 'سفر', 'mengembara', ['إِلَى مَكَّةَ', 'ke Makkah']),
  FZ(4, 'رسل', 'menghantar', ['الرِّسَالَةَ', 'surat']),
  FZ(4, 'كرم', 'memuliakan', ['الضُّيُوفَ', 'para tetamu']),
  FZ(4, 'غلق', 'menutup', ['البَابَ', 'pintu']),
  FZ(4, 'حضر', 'membawa', ['الطَّعَامَ', 'makanan']),
  FZ(5, 'علم', 'mempelajari', ['اللُّغَةَ العَرَبِيَّةَ', 'bahasa Arab']),
  FZ(5, 'كلم', 'bercakap', ['بِأَدَبٍ', 'dengan sopan']),
  FZ(5, 'درب', 'berlatih', ['فِي المَلْعَبِ', 'di padang']),
  FZ(5, 'سلق', 'mendaki', ['الجَبَلَ', 'gunung']),
  FZ(6, 'نول', 'mengambil', ['الفَطُورَ', 'sarapan']),
  FZ(6, 'عون', 'bekerjasama', ['فِي العَمَلِ', 'dalam kerja'], { r: 1 }),
  FZ(6, 'عرف', 'berkenalan', ['فِي القَاعَةِ', 'di dalam dewan'], { r: 1 }),
  FZ(7, 'طلق', 'bertolak', ['إِلَى المَدْرَسَةِ', 'ke sekolah']),
  FZ(7, 'صرف', 'beredar', ['مِنَ القَاعَةِ', 'dari dewan']),
  FZ(8, 'جهد', 'bersungguh-sungguh', ['فِي العَمَلِ', 'dalam kerja']),
  FZ(8, 'حرم', 'menghormati', ['الوَالِدَيْنِ', 'ibu bapa']),
  FZ(8, 'سمع', 'mendengar', ['إِلَى النَّصِيحَةِ', 'nasihat']),
  FZ(8, 'نظر', 'menunggu', ['الحَافِلَةَ', 'bas']),
  FZ(8, 'شرك', 'menyertai', ['فِي النَّشَاطِ', 'aktiviti']),
  FZ(8, 'بعد', 'menjauhi', ['عَنِ الكَسَلِ', 'kemalasan']),
  FZ(8, 'جمع', 'berkumpul', ['فِي القَاعَةِ', 'di dalam dewan'], { r: 1 }),
  FZ(10, 'خدم', 'menggunakan', ['الحَاسُوبَ', 'komputer']),
  FZ(10, 'قبل', 'menyambut', ['الضُّيُوفَ', 'para tetamu']),
  FZ(10, 'عمل', 'menggunakan', ['الهَاتِفَ', 'telefon']),
];
// Bertindih akar tetapi berlainan bab tidak mengapa. Cari ikut fi'il madhi tanpa hamzah wasal.
export const kerja = k => KERJA.find(v => v.k === k || v.k.replace(/^ا[\u064f\u0650]/, 'ا') === k);

// Perbuatan baik tidak dijadikan ayat nafi, supaya tiada ayat seperti "tidak menghormati ibu bapa".
export const BAIK = new Set(['ذَهَبَ', 'حَفِظَ', 'شَكَرَ', 'سَاعَدَ', 'حَافَظَ', 'سَافَرَ', 'أَكْرَمَ', 'شَجَّعَ', 'تَكَلَّمَ', 'اِجْتَهَدَ', 'اِحْتَرَمَ', 'اِسْتَمَعَ', 'اِبْتَعَدَ', 'اِسْتَقْبَلَ', 'رَاجَعَ', 'فَهِمَ', 'دَرَسَ']);

// ---------- ism alat ----------
// [perkataan, wazan, akar, maksud, ayat, terjemahan]
export const ALAT = [
  ['مِفْتَاح', 'مِفْعَال', 'فتح', 'kunci', 'فَتَحْتُ البَابَ بِالمِفْتَاحِ', 'Saya membuka pintu dengan kunci.'],
  ['مِصْبَاح', 'مِفْعَال', 'صبح', 'lampu', 'هَذَا المِصْبَاحُ جَدِيدٌ', 'Lampu ini baharu.'],
  ['مِنْشَار', 'مِفْعَال', 'نشر', 'gergaji', 'قَطَعَ النَّجَّارُ الخَشَبَ بِالمِنْشَارِ', 'Tukang kayu memotong kayu dengan gergaji.'],
  ['مِسْمَار', 'مِفْعَال', 'سمر', 'paku', 'اِشْتَرَى النَّجَّارُ مِسْمَارًا طَوِيلًا', 'Tukang kayu membeli sebatang paku panjang.'],
  ['مِحْرَاث', 'مِفْعَال', 'حرث', 'bajak', 'يَسْتَخْدِمُ الفَلَّاحُ المِحْرَاثَ فِي الحَقْلِ', 'Petani menggunakan bajak di ladang.'],
  ['مِكْنَسَة', 'مِفْعَلَة', 'كنس', 'penyapu', 'كَنَسَتِ البِنْتُ الغُرْفَةَ بِالمِكْنَسَةِ', 'Anak perempuan itu menyapu bilik dengan penyapu.'],
  ['مِسْطَرَة', 'مِفْعَلَة', 'سطر', 'pembaris', 'رَسَمَ الطَّالِبُ خَطًّا بِالمِسْطَرَةِ', 'Pelajar itu melukis garisan dengan pembaris.'],
  ['مِلْعَقَة', 'مِفْعَلَة', 'لعق', 'sudu', 'أَكَلَ الطِّفْلُ الأَرُزَّ بِالمِلْعَقَةِ', 'Kanak-kanak itu makan nasi dengan sudu.'],
  ['مِنْشَفَة', 'مِفْعَلَة', 'نشف', 'tuala', 'هَذِهِ المِنْشَفَةُ نَظِيفَةٌ', 'Tuala ini bersih.'],
  ['مِطْرَقَة', 'مِفْعَلَة', 'طرق', 'tukul', 'يَعْمَلُ النَّجَّارُ بِالمِطْرَقَةِ', 'Tukang kayu bekerja dengan tukul.'],
  ['مِصْعَد', 'مِفْعَل', 'صعد', 'lif', 'رَكِبَ المُوَظَّفُ المِصْعَدَ', 'Kakitangan itu menaiki lif.'],
  ['مِجْهَر', 'مِفْعَل', 'جهر', 'mikroskop', 'يَسْتَخْدِمُ الطُّلَّابُ المِجْهَرَ فِي المُخْتَبَرِ', 'Para pelajar menggunakan mikroskop di makmal.'],
  ['مِثْقَب', 'مِفْعَل', 'ثقب', 'gerudi', 'اِشْتَرَى أَبِي مِثْقَبًا جَدِيدًا', 'Ayah saya membeli gerudi baharu.'],
  ['غَسَّالَة', 'فَعَّالَة', 'غسل', 'mesin basuh', 'غَسَلَتِ الأُمُّ المَلَابِسَ بِالغَسَّالَةِ', 'Ibu membasuh pakaian dengan mesin basuh.'],
  ['ثَلَّاجَة', 'فَعَّالَة', 'ثلج', 'peti sejuk', 'وَضَعَتِ الأُمُّ الحَلِيبَ فِي الثَّلَّاجَةِ', 'Ibu meletakkan susu di dalam peti sejuk.'],
  ['نَظَّارَة', 'فَعَّالَة', 'نظر', 'cermin mata', 'يَلْبَسُ الأُسْتَاذُ النَّظَّارَةَ', 'Ustaz itu memakai cermin mata.'],
  ['سَمَّاعَة', 'فَعَّالَة', 'سمع', 'stetoskop atau fon telinga', 'يَسْتَخْدِمُ الطَّبِيبُ السَّمَّاعَةَ', 'Doktor itu menggunakan stetoskop.'],
  ['دَرَّاجَة', 'فَعَّالَة', 'درج', 'basikal', 'ذَهَبَ الوَلَدُ إِلَى المَدْرَسَةِ بِالدَّرَّاجَةِ', 'Budak lelaki itu pergi ke sekolah dengan basikal.'],
  ['سَيَّارَة', 'فَعَّالَة', 'سير', 'kereta', 'رَكِبْتُ السَّيَّارَةَ مَعَ أُسْرَتِي', 'Saya menaiki kereta bersama keluarga saya.'],
].map(([k, w, a, m, ay, ms]) => ({ k, w, a, m, ay, ms }));
