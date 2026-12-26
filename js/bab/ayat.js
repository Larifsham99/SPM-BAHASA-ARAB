// Bab: bina ayat (Kertas 1 Bahagian B), i'rab dan meletakkan baris (Kertas 2 Bahagian B).
import { A, P, S, G, KOSONG, soalan, lbl, lajur, jadual, senarai, pick, shuffle, ambil, unik, BIL, DIRI_BIL, NAMA_BIL, akhirN, NAMA_KES, tandaKes, rangka, temu, sebut, sebutMs, sifatBil, sifatMs, besarkan, kecilkan, hujung, hurufKe, warna, belah, cantum, kemas, mudhari } from '../bina.js';
import { SALIM, SIFAT_ORANG, KEADAAN, KERJA, BAIK } from '../kata.js';
import { FRASA } from '../bahan/frasa.js';

const O = (ar, ms) => `${A(ar)}<small>${ms}</small>`; // pilihan jawapan: istilah Arab dengan maksudnya
// ---------- istilah nahu dan arahan soalan dalam bahasa Arab ----------
const ISTILAH = [['المُبْتَدَأُ', 'yang diceritakan di awal ayat'], ['الخَبَرُ', 'cerita tentang mubtada\''], ['الفَاعِلُ', 'pembuat kerja'], ['المَفْعُولُ بِهِ', 'yang dikenakan kerja'], ['نَائِبُ الفَاعِلِ', 'pengganti pembuat dalam ayat pasif'], ['النَّعْتُ', 'kata sifat'], ['الحَالُ', 'keadaan semasa kerja dibuat'], ['البَدَلُ', 'nama selepas gelaran'], ['المُضَافُ إِلَيْهِ', 'kata kedua dalam idhafah'], ['ظَرْفُ المَكَانِ', 'kata tempat, seperti di hadapan'], ['ظَرْفُ الزَّمَانِ', 'kata masa, seperti selepas'], ['المَصْدَرُ', 'nama perbuatan, tanpa masa'], ['اِسْمُ الفَاعِلِ', 'kata nama bagi pembuat'], ['اِسْمُ المَفْعُولِ', 'kata nama bagi yang dikenakan'], ['اِسْمُ الآلَةِ', 'nama alat'], ['الفِعْلُ المَاضِي', 'kata kerja yang sudah berlaku'], ['الفِعْلُ المُضَارِعُ', 'kata kerja sekarang atau akan datang'], ['فِعْلُ الأَمْرِ', 'kata kerja suruhan'], ['المُثَنَّى', 'dua orang atau dua benda'], ['جَمْعُ المُذَكَّرِ السَّالِمُ', 'jamak lelaki, berakhir waw dan nun'], ['جَمْعُ المُؤَنَّثِ السَّالِمُ', 'jamak perempuan, berakhir alif dan ta'], ['جَمْعُ التَّكْسِيرِ', 'jamak yang berubah bentuknya'], ['الضَّمِيرُ', 'kata ganti diri'], ['المُرَادِفُ', 'perkataan yang sama maksud'], ['الضِّدُّ', 'perkataan yang berlawanan maksud']];
const ARAHAN = [['اِخْتَرْ', 'pilih'], ['اِمْلَأِ الفَرَاغَ', 'isi tempat kosong'], ['صَحِّحْ', 'betulkan'], ['كَوِّنْ جُمْلَةً مُفِيدَةً', 'bina satu ayat yang lengkap'], ['اُذْكُرِ اثْنَيْنِ', 'sebutkan dua'], ['اِسْتَخْرِجْ', 'keluarkan daripada petikan'], ['أَعْرِبْ', 'nyatakan i\'rab'], ['اُضْبُطْ بِالشَّكْلِ', 'letakkan baris'], ['رَتِّبْ', 'susun'], ['أَجِبْ', 'jawab'], ['اُكْتُبْ', 'tulis'], ['حَوِّلْ', 'tukar'], ['اِقْرَأِ النَّصَّ', 'baca petikan'], ['هَاتِ المُرَادِفَ', 'beri perkataan yang sama maksud'], ['هَاتِ الضِّدَّ', 'beri perkataan yang berlawanan']];
// [syarat, maksud syarat, ayat yang memenuhi, terjemahan, sebab, dua ayat yang hampir sama tetapi tidak memenuhi]
const TEPAT = [
  ['مُبْتَدَأٌ جَمْعُ مُذَكَّرٍ سَالِمٌ', 'mubtada\' yang berupa jamak lelaki', 'المُعَلِّمُونَ مُخْلِصُونَ', 'Para guru itu ikhlas.', 'Kata pertama jamak lelaki dan ia mubtada\'.', ['نَجَحَ المُعَلِّمُونَ فِي العَمَلِ', 'المُعَلِّمَاتُ مُخْلِصَاتٌ']],
  ['خَبَرُ كَانَ', 'khabar kana', 'كَانَ الجَوُّ جَمِيلًا', 'Cuaca itu cantik.', 'Ada kana, dan khabarnya manshub.', ['إِنَّ الجَوَّ جَمِيلٌ', 'الجَوُّ جَمِيلٌ اليَوْمَ']],
  ['فِعْلٌ مُضَارِعٌ مَنْصُوبٌ', 'mudhari\' yang manshub', 'أُرِيدُ أَنْ أَكْتُبَ رِسَالَةً', 'Saya mahu menulis surat.', 'Ada أَنْ, jadi mudhari\' berbaris fathah.', ['لَمْ أَكْتُبْ رِسَالَةً', 'أَكْتُبُ رِسَالَةً كُلَّ يَوْمٍ']],
  ['فِعْلٌ مُضَارِعٌ مَجْزُومٌ', 'mudhari\' yang majzum', 'لَمْ يَحْضُرْ أَحْمَدُ أَمْسِ', 'Ahmad tidak hadir semalam.', 'Ada لَمْ, jadi mudhari\' berbaris sukun.', ['لَنْ يَحْضُرَ أَحْمَدُ غَدًا', 'حَضَرَ أَحْمَدُ أَمْسِ']],
  ['حَالٌ', 'hal', 'رَجَعَ الوَلَدُ مَسْرُورًا', 'Budak lelaki itu pulang dengan gembira.', 'مَسْرُورًا manshub dan tiada ال.', ['رَجَعَ الوَلَدُ المَسْرُورُ', 'الوَلَدُ مَسْرُورٌ']],
  ['مُضَافٌ وَمُضَافٌ إِلَيْهِ', 'idhafah', 'بَابُ المَسْجِدِ كَبِيرٌ', 'Pintu masjid itu besar.', 'بَابُ المَسْجِدِ: pintu milik masjid.', ['البَابُ كَبِيرٌ', 'هَذَا بَابٌ كَبِيرٌ']],
  ['نَعْتٌ وَمَنْعُوتٌ', 'sifat dan yang disifatkan', 'هَذَا كِتَابٌ جَدِيدٌ', 'Ini sebuah buku baharu.', 'جَدِيدٌ menyifatkan كِتَابٌ. Kedua-duanya nakirah dan sama kes.', ['الكِتَابُ جَدِيدٌ', 'هَذَا كِتَابُ الطَّالِبِ']],
  ['فِعْلٌ مَبْنِيٌّ لِلمَجْهُولِ', 'fi\'il pasif', 'كُتِبَتِ الرِّسَالَةُ أَمْسِ', 'Surat itu ditulis semalam.', 'Huruf pertama dhammah, sebelum akhir kasrah.', ['كَتَبَتِ البِنْتُ الرِّسَالَةَ', 'تَكْتُبُ البِنْتُ الرِّسَالَةَ']],
  ['ظَرْفُ مَكَانٍ', 'kata tempat', 'السَّيَّارَةُ أَمَامَ البَيْتِ', 'Kereta itu di hadapan rumah.', 'أَمَامَ menunjukkan tempat.', ['السَّيَّارَةُ فِي المَدِينَةِ', 'وَصَلَتِ السَّيَّارَةُ صَبَاحًا']],
  ['اِسْمُ إِنَّ', 'isim inna', 'إِنَّ العِلْمَ نَافِعٌ', 'Sesungguhnya ilmu itu bermanfaat.', 'Ada إِنَّ, dan isimnya manshub.', ['كَانَ العِلْمُ نَافِعًا', 'العِلْمُ نَافِعٌ']],
  ['لَا النَّافِيَةُ لِلجِنْسِ', 'لا yang menafikan semua', 'لَا طَالِبَ فِي الفَصْلِ', 'Tiada seorang pelajar pun di dalam bilik darjah.', 'Selepas لَا ada isim yang berbaris satu fathah.', ['لَا يَلْعَبُ الطَّالِبُ فِي الفَصْلِ', 'لَا تَلْعَبْ فِي الفَصْلِ']],
  ['فِعْلُ أَمْرٍ', 'kata kerja suruhan', 'اِجْتَهِدْ فِي دُرُوسِكَ', 'Bersungguh-sungguhlah dalam pelajaran anda.', 'Fi\'il ini menyuruh, dan hujungnya sukun.', ['اِجْتَهَدَ الطَّالِبُ فِي دُرُوسِهِ', 'يَجْتَهِدُ الطَّالِبُ فِي دُرُوسِهِ']],
  ['مَفْعُولٌ بِهِ', 'yang dikenakan kerja', 'قَرَأَ الوَلَدُ الكِتَابَ', 'Budak lelaki itu membaca buku.', 'الكِتَابَ dibaca, jadi ia maf\'ul bih.', ['جَلَسَ الوَلَدُ فِي البَيْتِ', 'الوَلَدُ نَشِيطٌ']],
  ['عَدَدٌ وَمَعْدُودٌ', 'angka dan benda yang dibilang', 'اِشْتَرَيْتُ خَمْسَةَ كُتُبٍ', 'Saya membeli lima buah buku.', 'خَمْسَةَ ialah angka, كُتُبٍ yang dibilang.', ['اِشْتَرَيْتُ كُتُبًا كَثِيرَةً', 'اِشْتَرَيْتُ الكِتَابَ الجَدِيدَ']],
  ['فَاعِلٌ مُثَنًّى', 'pembuat yang bermaksud dua', 'حَضَرَ الطَّالِبَانِ إِلَى المَدْرَسَةِ', 'Dua orang pelajar itu hadir ke sekolah.', 'الطَّالِبَانِ berakhir alif dan nun.', ['حَضَرَ الطُّلَّابُ إِلَى المَدْرَسَةِ', 'سَاعَدْتُ الطَّالِبَيْنِ فِي المَدْرَسَةِ']],
  ['أُسْلُوبُ التَّعَجُّبِ', 'ayat kagum', 'مَا أَجْمَلَ الحَدِيقَةَ!', 'Alangkah cantiknya taman itu!', 'Acuannya مَا أَفْعَلَ.', ['الحَدِيقَةُ جَمِيلَةٌ جِدًّا', 'مَا هَذِهِ الحَدِيقَةُ؟']],
];
// Ayat silap yang kerap ditulis: [silap, betul, terjemahan, sebab]
const SILAP = [
  ['ان الطَّالِبَ مُجْتَهِدٌ', 'إِنَّ الطَّالِبَ مُجْتَهِدٌ', 'Sesungguhnya pelajar itu rajin.', 'Hamzah pada إِنَّ tertinggal.'], ['كَانَ الجَوُّ جَمِيلٌ', 'كَانَ الجَوُّ جَمِيلًا', 'Cuaca itu cantik.', 'Khabar kana mesti manshub.'], ['يَهْتَمُّ الأَبُ فِي صِحَّتِهِ', 'يَهْتَمُّ الأَبُ بِصِحَّتِهِ', 'Ayah mengambil berat tentang kesihatannya.', 'يَهْتَمُّ sentiasa bersama بِـ.'],
  ['ذَهَبْتُ إِلَى المَسْجِدُ', 'ذَهَبْتُ إِلَى المَسْجِدِ', 'Saya pergi ke masjid.', 'Selepas huruf jar mesti majrur.'], ['هَذِهِ الكِتَابُ جَدِيدٌ', 'هَذَا الكِتَابُ جَدِيدٌ', 'Buku ini baharu.', 'الكِتَابُ lelaki, jadi guna هَذَا.'], ['رَجَعَ الوَلَدُ مَسْرُورٌ', 'رَجَعَ الوَلَدُ مَسْرُورًا', 'Budak lelaki itu pulang dengan gembira.', 'Hal mesti manshub.'],
  ['اِشْتَرَيْتُ خَمْسَةَ كِتَابًا', 'اِشْتَرَيْتُ خَمْسَةَ كُتُبٍ', 'Saya membeli lima buah buku.', 'Selepas 3 hingga 10, bendanya jamak dan majrur.'], ['لَمْ يَذْهَبُ أَحْمَدُ إِلَى البَيْتِ', 'لَمْ يَذْهَبْ أَحْمَدُ إِلَى البَيْتِ', 'Ahmad tidak pulang ke rumah.', 'Selepas لَمْ, mudhari\' majzum.'], ['مُعَلِّمُونَ المَدْرَسَةِ مُخْلِصُونَ', 'مُعَلِّمُو المَدْرَسَةِ مُخْلِصُونَ', 'Guru-guru sekolah itu ikhlas.', 'Nun dibuang apabila jadi mudhaf.'],
  ['البِنْتُ يَكْتُبُ الدَّرْسَ', 'البِنْتُ تَكْتُبُ الدَّرْسَ', 'Anak perempuan itu menulis pelajaran.', 'البِنْتُ perempuan, jadi fi\'ilnya bermula dengan ta.'], ['الكُتُبُ جَدِيدُونَ', 'الكُتُبُ جَدِيدَةٌ', 'Buku-buku itu baharu.', 'Benda yang banyak dianggap perempuan.'], ['شَاهَدْتُ المُعَلِّمُونَ فِي المَكْتَبَةِ', 'شَاهَدْتُ المُعَلِّمِينَ فِي المَكْتَبَةِ', 'Saya melihat para guru di perpustakaan.', 'Yang dilihat mesti manshub.'],
];
const LENGKAP = [['المُعَلِّمُ فِي الفَصْلِ', 'Guru itu di dalam bilik darjah.'], ['نَجَحَ الطَّالِبُ المُجْتَهِدُ', 'Pelajar yang rajin itu berjaya.'], ['البَيْتُ كَبِيرٌ', 'Rumah itu besar.'], ['ذَهَبَتِ الأُمُّ إِلَى السُّوقِ', 'Ibu itu pergi ke pasar.'], ['الرِّيَاضَةُ مُفِيدَةٌ', 'Sukan itu berfaedah.'], ['قَرَأَتِ البِنْتُ الرِّسَالَةَ', 'Anak perempuan itu membaca surat.']];
const TAK_LENGKAP = [['فِي المَدْرَسَةِ الكَبِيرَةِ', 'di sekolah yang besar'], ['الطَّالِبُ الَّذِي يَجْتَهِدُ', 'pelajar yang bersungguh-sungguh'], ['كِتَابُ المُعَلِّمِ الجَدِيدِ', 'buku guru yang baharu'], ['بَعْدَ صَلَاةِ العِشَاءِ', 'selepas solat Isyak'], ['إِنَّ الوَلَدَ', 'sesungguhnya budak itu'], ['مُسَاعَدَةُ الفُقَرَاءِ', 'membantu orang miskin'], ['كَانَ الجَوُّ', 'cuaca itu dahulu'], ['مَعَ أَصْدِقَائِي فِي الحَدِيقَةِ', 'bersama rakan-rakan saya di taman']];
const SUSUNAN = [ // [ayat, terjemahan, …susunan lain yang turut betul]
  ['المُعَلِّمُ يَشْرَحُ الدَّرْسَ فِي الفَصْلِ', 'Guru itu menerangkan pelajaran di dalam bilik darjah.', 'يَشْرَحُ المُعَلِّمُ الدَّرْسَ فِي الفَصْلِ', 'المُعَلِّمُ فِي الفَصْلِ يَشْرَحُ الدَّرْسَ', 'فِي الفَصْلِ يَشْرَحُ المُعَلِّمُ الدَّرْسَ', 'يَشْرَحُ المُعَلِّمُ فِي الفَصْلِ الدَّرْسَ', 'المُعَلِّمُ يَشْرَحُ فِي الفَصْلِ الدَّرْسَ'],
  ['إِنَّ الرِّيَاضَةَ مُفِيدَةٌ لِلجِسْمِ', 'Sesungguhnya sukan itu baik untuk badan.', 'إِنَّ الرِّيَاضَةَ لِلجِسْمِ مُفِيدَةٌ'],
  ['كَانَ الطُّلَّابُ مُجْتَهِدِينَ فِي الدِّرَاسَةِ', 'Para pelajar itu rajin dalam pelajaran.', 'كَانَ الطُّلَّابُ فِي الدِّرَاسَةِ مُجْتَهِدِينَ', 'كَانَ مُجْتَهِدِينَ فِي الدِّرَاسَةِ الطُّلَّابُ'],
  ['أُرِيدُ أَنْ أُسَاعِدَ أُمِّي', 'Saya mahu membantu ibu saya.'],
  ['هَذِهِ المَدْرَسَةُ الكَبِيرَةُ جَمِيلَةٌ', 'Sekolah yang besar ini cantik.', 'جَمِيلَةٌ هَذِهِ المَدْرَسَةُ الكَبِيرَةُ'],
  ['مُدِيرُ المَدْرَسَةِ رَجُلٌ مُخْلِصٌ', 'Pengetua sekolah itu seorang lelaki yang ikhlas.'],
  ['لَمْ يَحْضُرْ أَحْمَدُ إِلَى الحَفْلَةِ', 'Ahmad tidak hadir ke majlis itu.', 'أَحْمَدُ لَمْ يَحْضُرْ إِلَى الحَفْلَةِ', 'لَمْ يَحْضُرْ إِلَى الحَفْلَةِ أَحْمَدُ'],
];

// ---------- i'rab ----------
const KES_AR = { r: 'مَرْفُوعٌ', n: 'مَنْصُوبٌ', j: 'مَجْرُورٌ' }, NYA = { r: 'رَفْعِهِ', n: 'نَصْبِهِ', j: 'جَرِّهِ' };
const TANDA = { dhammah: 'الضَّمَّةُ', fathah: 'الفَتْحَةُ', kasrah: 'الكَسْرَةُ', alif: 'الأَلِفُ', waw: 'الوَاوُ', ya: 'اليَاءُ' };
const tandaAr = (j, kes) => TANDA[tandaKes(j, kes)];
const DUDUK = { fail: ['فَاعِلٌ', 'pembuat', 'r'], maful: ['مَفْعُولٌ بِهِ', 'yang dikenakan kerja', 'n'], mubtada: ['مُبْتَدَأٌ', 'mubtada\'', 'r'], khabar: ['خَبَرٌ', 'khabar', 'r'], ismkana: ['اِسْمُ كَانَ', 'isim kana', 'r'], khabarkana: ['خَبَرُ كَانَ', 'khabar kana', 'n'], isminna: ['اِسْمُ إِنَّ', 'isim inna', 'n'], khabarinna: ['خَبَرُ إِنَّ', 'khabar inna', 'r'], nat: ['نَعْتٌ', 'sifat', ''], ilaih: ['مُضَافٌ إِلَيْهِ', 'mudhaf ilaih', 'j'], majrur: ['اِسْمٌ مَجْرُورٌ', 'isim selepas huruf jar', 'j'], naib: ['نَائِبُ فَاعِلٍ', 'pengganti pembuat', 'r'], hal: ['حَالٌ', 'hal', 'n'] };
export const huraiIrab = (id, j, kes) => `${id === 'majrur' ? 'اِسْمٌ' : DUDUK[id][0]} ${KES_AR[kes]} وَعَلَامَةُ ${NYA[kes]} ${tandaAr(j, kes)}`;
// Bina satu ayat dan pilih satu perkataan untuk di-i'rab-kan
export function ayatIrab(id = pick(Object.keys(DUDUK))) {
  const o = pick(SALIM), j = pick(BIL), t = pick(SIFAT_ORANG), kes = DUDUK[id][2] || pick(['r', 'n', 'j']), M = sebutMs(o, j), s = k => sebut(o, j, k), sf = (k, r = 'nun') => sifatBil(t, j, k, r), kana = temu(j[0] === 'l' ? 'كَانَ' : 'كَانَتْ', s('r'));
  const [d, k, e, ms, sebab] = {
    fail: () => { const k = rangka('r', j); return [temu(k.depan, s('r')), s('r'), k.ekor, k.ms(M), 'Ia membuat kerja itu.']; },
    maful: () => { const k = rangka('n', j); return [k.depan, s('n'), k.ekor, k.ms(M), 'Ia dikenakan kerja itu.']; },
    mubtada: () => ['', s('r'), sf('r'), `${M} ${sifatMs(t, j)}.`, 'Ia kata nama di awal ayat.'],
    khabar: () => [s('r'), sf('r'), '', `${M} ${sifatMs(t, j)}.`, 'Ia bercerita tentang mubtada\'.'],
    ismkana: () => [kana, s('r'), sf('n'), `${M} dahulu ${sifatMs(t, j)}.`, 'Ia kata nama selepas كَانَ.'],
    khabarkana: () => [`${kana} ${s('r')}`, sf('n'), '', `${M} dahulu ${sifatMs(t, j)}.`, 'Ia cerita dalam ayat كَانَ.'],
    isminna: () => ['إِنَّ', s('n'), sf('r'), `Sesungguhnya ${kecilkan(M)} ${sifatMs(t, j)}.`, 'Ia kata nama selepas إِنَّ.'],
    khabarinna: () => [`إِنَّ ${s('n')}`, sf('r'), '', `Sesungguhnya ${kecilkan(M)} ${sifatMs(t, j)}.`, 'Ia cerita dalam ayat إِنَّ.'],
    nat: () => { const k = rangka(kes, j); return [`${temu(k.depan, s(kes))} ${s(kes)}`, sf(kes, 'al'), k.ekor, k.ms(sebutMs(o, j, sifatMs(t, j))), `Ia menyifatkan ${s(kes)} dan sama kes dengannya.`]; },
    ilaih: () => { const [b, m] = pick([['كِتَابُ', 'buku'], ['سَيَّارَةُ', 'kereta'], ['حَقِيبَةُ', 'beg']]); return [`${b === 'كِتَابُ' ? 'هَذَا' : 'هَذِهِ'} ${b}`, s('j'), '', `Ini ${m} ${kecilkan(M)}.`, 'Ia pemilik, disebut selepas mudhaf.']; },
    majrur: () => { const k = rangka('j', j); return [k.depan, s('j'), k.ekor, k.ms(M), 'Ia datang terus selepas huruf jar.']; },
    naib: () => [temu(j[0] === 'l' ? 'أُكْرِمَ' : 'أُكْرِمَتْ', s('r')), s('r'), 'فِي الحَفْلَةِ', `${M} dimuliakan di majlis.`, 'Fi\'ilnya pasif, dan ia menggantikan pembuat.'],
    hal: () => { const h = pick(KEADAAN); return [`${temu(j[0] === 'l' ? 'رَجَعَ' : 'رَجَعَتْ', s('r'))} ${s('r')} إِلَى البَيْتِ`, sifatBil(h, j, 'n'), '', `${M} pulang ke rumah ${h.m}.`, 'Ia menerangkan keadaan semasa pulang.']; },
  }[id]();
  return { id, j, kes, ayat: `${d} <u>${k}</u>${e ? ' ' + e : ''}.`.trim(), kata: k, ms, sebab, penuh: huraiIrab(id, j, kes), tanda: tandaAr(j, kes), nama: O(DUDUK[id][0], DUDUK[id][1]) };
}
const BEZA = { fail: ['maful', 'mubtada', 'ilaih', 'khabar'], maful: ['fail', 'majrur', 'hal'], mubtada: ['fail', 'khabar', 'isminna'], khabar: ['nat', 'fail', 'hal'], ismkana: ['khabarkana', 'fail', 'isminna'], khabarkana: ['ismkana', 'maful', 'nat'], isminna: ['mubtada', 'khabarinna', 'maful'], khabarinna: ['isminna', 'maful', 'hal'], nat: ['khabar', 'ilaih', 'hal'], ilaih: ['nat', 'khabar', 'fail'], majrur: ['ilaih', 'maful', 'fail'], naib: ['maful', 'mubtada', 'majrur'], hal: ['nat', 'khabar', 'fail'] };
export const pilihanDuduk = id => shuffle(BEZA[id]).slice(0, 3).map(x => O(DUDUK[x][0], DUDUK[x][1]));
// mudhari'
const HAL_MUDHARI = [['', 'marfu', 'مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ', 'tiada huruf di depannya yang mengubahnya'], ['لَنْ', 'manshub', 'مَنْصُوبٌ بِلَنْ وَعَلَامَةُ نَصْبِهِ', 'ada لَنْ di depannya'], ['لَمْ', 'majzum', 'مَجْزُومٌ بِلَمْ وَعَلَامَةُ جَزْمِهِ', 'ada لَمْ di depannya']];
const TANDA_M = (d, h) => ['hum', 'humaL', 'humaP'].includes(d) ? (h === 'marfu' ? 'ثُبُوتُ النُّونِ' : 'حَذْفُ النُّونِ') : { marfu: 'الضَّمَّةُ', manshub: 'الفَتْحَةُ', majzum: 'السُّكُونُ' }[h];
export function ayatMudhari() {
  const [h, k, t, sebab] = pick(HAL_MUDHARI), v = pick(KERJA.filter(v => v.h && !v.r && !BAIK.has(v.k))), o = pick(SALIM), j = pick(['l1', 'lR', 'p1', 'l2']), d = DIRI_BIL[j], f = mudhari(v, d, k);
  return { ayat: `${sebut(o, j)} ${h ? h + ' ' : ''}<u>${f}</u> ${v.o[0]}.`, kata: f, k, h, d, sebab, ms: `${sebutMs(o, j)} ${h === 'لَنْ' ? 'tidak akan ' : h === 'لَمْ' ? 'tidak ' : ''}${v.m} ${v.o[1]}.`, penuh: `فِعْلٌ مُضَارِعٌ ${t} ${TANDA_M(d, k)}`, tanda: TANDA_M(d, k), awal: t };
}

// ---------- meletakkan baris ----------
// [sebelum, perkataan, selepas, terjemahan, sebab baris huruf akhir, dua bacaan yang silap]
// Perkataan yang ada satu shaddah: [perkataan, maksud, wazan]. Tanpa wazan bermaksud shaddah kerana huruf syamsi selepas ال.
const SATU_SHADDAH = [
  ['الصَّبَاحُ', 'waktu pagi'], ['التِّجَارَةُ', 'perniagaan'], ['السَّعَادَةُ', 'kebahagiaan'], ['الرِّيَاضَةُ', 'sukan'], ['النَّظَافَةُ', 'kebersihan'], ['الشَّارِعُ', 'jalan raya'], ['الطَّعَامُ', 'makanan'], ['الدَّرْسُ', 'pelajaran'], ['الزِّرَاعَةُ', 'pertanian'],
  ['مُعَلِّمٌ', 'guru', 'مُفَعِّل'], ['مُنَظَّمَةٌ', 'pertubuhan', 'مُفَعَّلَة'], ['مُتَطَوِّعٌ', 'sukarelawan', 'مُتَفَعِّل'], ['يُنَظِّمُ', 'menganjurkan', 'يُفَعِّلُ'], ['يَتَعَلَّمُ', 'belajar', 'يَتَفَعَّلُ'], ['سَيَّارَةٌ', 'kereta', 'فَعَّالَة'], ['مُشَجِّعٌ', 'penyokong', 'مُفَعِّل'], ['مُمَرِّضَةٌ', 'jururawat perempuan', 'مُفَعِّلَة'], ['نَظَّارَةٌ', 'cermin mata', 'فَعَّالَة'],
];
export const BARIS_AYAT = [
  ['تَجِبُ عَلَيْنَا', 'المُحَافَظَةُ', 'عَلَى الصِّحَّةِ', 'Kita wajib menjaga kesihatan.', 'Ia fa\'il bagi تَجِبُ, jadi marfu\'.', ['المُحَافَظَةِ', 'المُحَافِظَةُ']],
  ['تُقَوِّي الرِّيَاضَةُ', 'الأَطْرَافَ', 'وَالقَلْبَ', 'Sukan menguatkan anggota badan dan jantung.', 'Ia yang dikuatkan (maf\'ul bih), jadi manshub.', ['الأَطْرَافُ', 'الإِطْرَافَ']],
  ['', 'شَعَرْتُ', 'بِالتَّعَبِ بَعْدَ المُبَارَاةِ', 'Saya berasa letih selepas perlawanan.', 'Pembuatnya saya, jadi ta berbaris dhammah.', ['شَعَرَتُ', 'شُعِرْتُ']],
  ['يُرِيدُ أَخِي', 'مُسَاعَدَةَ', 'الفُقَرَاءِ', 'Abang saya mahu membantu orang miskin.', 'Ia yang dikehendaki (maf\'ul bih), jadi manshub.', ['مُسَاعَدَةُ', 'مُسَاعِدَةَ']],
  ['نَحْنُ', 'نَسْتَطِيعُ', 'أَنْ نَنْجَحَ', 'Kita mampu untuk berjaya.', 'Mudhari\' tanpa huruf nashab atau jazm marfu\'.', ['نَسْتَطِيعَ', 'نُسْتَطِيعُ']],
  ['هَذَا القَانُونُ يَحْمِي', 'المُسْتَهْلِكِينَ', '', 'Undang-undang ini melindungi para pengguna.', 'Ia maf\'ul bih jamak lelaki, jadi berakhir ya dan nun fathah.', ['المُسْتَهْلَكِينَ', 'المُسْتَهْلِكِينِ']],
  ['أَلْقَى', 'الوَزِيرُ', 'كَلِمَةً قَصِيرَةً', 'Menteri menyampaikan ucapan ringkas.', 'Ia fa\'il, jadi marfu\'.', ['الوَزِيرَ', 'الوُزَيْرُ']],
  ['المَدْرَسَةُ', 'تُنَظِّمُ', 'المُسَابَقَةَ كُلَّ عَامٍ', 'Sekolah itu menganjurkan pertandingan setiap tahun.', 'Mudhari\' tanpa huruf nashab atau jazm marfu\'.', ['تُنَظِّمَ', 'تَنْظُمُ']],
  ['أُحِبُّ', 'تَسَلُّقَ', 'الجِبَالِ', 'Saya suka mendaki gunung.', 'Ia yang disukai (maf\'ul bih), jadi manshub.', ['تَسَلُّقُ', 'تَسَلَّقَ']],
  ['قَرَأْتُ الكُتُبَ', 'المُفِيدَةَ', 'فِي المَكْتَبَةِ', 'Saya membaca buku-buku yang berfaedah di perpustakaan.', 'Sifat ini ikut الكُتُبَ yang manshub.', ['المُفِيدَةُ', 'المَفِيدَةَ']],
  ['الطَّالِبُ', 'يَتَعَلَّمُ', 'اللُّغَةَ العَرَبِيَّةَ', 'Pelajar itu mempelajari bahasa Arab.', 'Mudhari\' tanpa huruf nashab atau jazm marfu\'.', ['يَتَعَلَّمَ', 'يُتَعَلِّمُ']],
  ['', 'مُمَارَسَةُ', 'الرِّيَاضَةِ مُفِيدَةٌ لِلجِسْمِ', 'Melakukan sukan baik untuk badan.', 'Ia mubtada\', jadi marfu\'.', ['مُمَارَسَةِ', 'مُمَارِسَةُ']],
  ['يَعْمَلُ عَمِّي فِي', 'التِّجَارَةِ', '', 'Bapa saudara saya bekerja dalam bidang perniagaan.', 'Ada huruf jar فِي, jadi majrur.', ['التِّجَارَةُ', 'التُّجَارَةِ']],
  ['هَذِهِ الرِّيَاضَةُ', 'تُنَاسِبُ', 'كِبَارَ السِّنِّ', 'Sukan ini sesuai dengan warga emas.', 'Mudhari\' tanpa huruf nashab atau jazm marfu\'.', ['تُنَاسِبَ', 'تَنَاسَبُ']],
  ['زَادَ', 'عَدَدُ', 'المُشَارِكِينَ هَذَا العَامَ', 'Bilangan peserta bertambah tahun ini.', 'Ia fa\'il bagi زَادَ, jadi marfu\'.', ['عَدَدَ', 'عُدَدُ']],
  ['أَنْهَى العَامِلُ', 'عَمَلَهُ', 'بِسُرْعَةٍ', 'Pekerja itu menyiapkan kerjanya dengan cepat.', 'عَمَل ialah maf\'ul bih, jadi lamnya fathah.', ['عَمَلُهُ', 'عُمَلَهُ']],
  ['شَاهَدْتُ', 'مَجْمُوعَةً', 'مِنَ الطُّلَّابِ', 'Saya melihat sekumpulan pelajar.', 'Ia yang dilihat (maf\'ul bih) dan tiada ال, jadi fathatain.', ['مَجْمُوعَةٌ', 'مُجْمُوعَةً']],
  ['يَشْتَرِكُ أَخِي فِي', 'الأَنْشِطَةِ', 'المَدْرَسِيَّةِ', 'Abang saya menyertai aktiviti sekolah.', 'Ada huruf jar فِي, jadi majrur.', ['الأَنْشِطَةُ', 'الأُنْشُطَةِ']],
  ['إِنَّ', 'المُثَقَّفِينَ', 'يُحِبُّونَ القِرَاءَةَ', 'Sesungguhnya golongan yang berilmu suka membaca.', 'Ia isim inna jamak lelaki, jadi berakhir ya dan nun fathah.', ['المُثَقِّفُونَ', 'المُثَقَّفِينِ']],
  ['لَمْ', 'يَجْتَهِدْ', 'أَحْمَدُ فِي التَّدْرِيبِ', 'Ahmad tidak bersungguh-sungguh dalam latihan.', 'Ada لَمْ, jadi majzum dengan sukun.', ['يَجْتَهِدُ', 'يُجْتَهَدْ']],
  ['الغِذَاءُ النَّظِيفُ سَبَبُ', 'الصِّحَّةِ', '', 'Makanan yang bersih ialah punca kesihatan.', 'Ia mudhaf ilaih, jadi majrur.', ['الصِّحَّةُ', 'الصُّحَّةِ']],
  ['أُمَارِسُ الرِّيَاضَةَ فِي', 'الصَّبَاحِ', '', 'Saya bersukan pada waktu pagi.', 'Ada huruf jar فِي, jadi majrur.', ['الصَّبَاحُ', 'الصِّبَاحِ']],
  ['يُرِيدُ الطُّلَّابُ أَنْ', 'يَخْتَارُوا', 'الكُتُبَ المُنَاسِبَةَ', 'Para pelajar mahu memilih buku-buku yang sesuai.', 'Ada أَنْ, jadi nun dibuang.', ['يُخْتَارُوا', 'يَخْتَارَوا']],
  ['تُسَاعِدُ', 'المُنَظَّمَاتُ', 'الفُقَرَاءَ', 'Pertubuhan-pertubuhan itu membantu orang miskin.', 'Ia fa\'il, jadi marfu\'.', ['المُنَظَّمَاتِ', 'المَنْظَمَاتُ']],
  ['كَانَ الطُّلَّابُ', 'مُسْتَفِيدِينَ', 'مِنَ البَرْنَامَجِ', 'Para pelajar mendapat manfaat daripada program itu.', 'Ia khabar kana jamak lelaki, jadi berakhir ya dan nun fathah.', ['مُسْتَفَيْدِينَ', 'مُسْتَفِيدِينِ']],
  ['يَبْدَأُ الطُّلَّابُ', 'يَوْمَهُمْ', 'بِالدُّعَاءِ', 'Para pelajar memulakan hari mereka dengan doa.', 'يَوْم ialah maf\'ul bih, jadi mimnya fathah.', ['يَوْمُهُمْ', 'يُومَهُمْ']],
];
// Jadikan baris huruf terakhir kosong supaya pelajar mengisinya
const kal = (...K) => K.filter(Boolean).join(' ') + '.';
const tanpaAkhir = k => { const L = belah(kemas(k)); L[L.length - 1].b = ''; return cantum(L); };
const mad = k => warna(k, (i, z) => !z.b && i > 1 ? 'nyala' : ''); // huruf yang memanjangkan bunyi
const isiSebab = t => t.replace(/[\u0621-\u0652]+(?: [\u0621-\u0652]+)*/g, x => A(x));

export default [{
  id: 'ayat', n: 'Bina ayat lengkap', ar: 'تَكْوِينُ الجُمَلِ المُفِيدَةِ', aras: 2, kira: { a2: 2 }, tetap: '5 ayat ikut arahan, 10 markah, dan 5 ayat dengan contoh wazan, 10 markah',
  apa: 'Cara dapat 2 markah penuh bagi setiap ayat',
  kunci: ['Ayat mesti lengkap, dan mesti mengandungi frasa yang diminta.', 'Tulis ayat pendek yang anda pasti betul, sekurang-kurangnya empat perkataan.', 'Semak hamzah, baris hujung, jantina dan huruf jar sebelum ke soalan seterusnya.'],
  jerat: `Hamzah yang tertinggal boleh menjadikan ayat 0 markah. Tulis ${A('إِنَّ')}, bukan ${A('ان')}.`,
  corak: [[lbl(['المُعَلِّمُ', 'siapa'], ['يُشَجِّعُ', 'buat apa', 'nyala'], ['الطُّلَّابَ عَلَى القِرَاءَةِ', 'pelengkap', 'jadi']), 'Siapa, buat apa, dan pelengkap']],
  kad: [
    P('Apa yang dinilai?', 'Bahagian B Kertas 1 meminta lima ayat, dua markah setiap satu. Pemeriksa melihat dua perkara: <b>ayat lengkap dan bermaksud</b>, serta <b>frasa yang diminta digunakan dengan betul</b>.'),
    P('Kenal arahannya', 'Soalan ditulis dalam bahasa Arab. Hafal arahan yang kerap keluar.', jadual(null, ['كَوِّنْ جُمْلَةً مُفِيدَةً', 'bina ayat lengkap'], ['اِخْتَرْ', 'pilih'], ['صَحِّحْ', 'betulkan'], ['أَعْرِبْ', 'nyatakan i\'rab'], ['اِسْتَخْرِجْ', 'keluarkan'])),
    S(`Apakah maksud arahan ini?${A('كَوِّنْ جُمْلَةً مُفِيدَةً', 'besar')}`, ['Bina satu ayat yang lengkap', 'Baca satu petikan', 'Keluarkan satu perkataan'], `${A('جُمْلَةٌ')} bermaksud ayat, ${A('مُفِيدَةٌ')} bermaksud ada maksud yang lengkap.`),
    P('Tiga acuan ayat yang selamat', 'Guna salah satu acuan ini. Pendek pun boleh, asalkan lengkap.', senarai(['المُعَلِّمُ مُخْلِصٌ فِي عَمَلِهِ', 'Mubtada\' + khabar + pelengkap'], ['يَهْتَمُّ الأَبُ بِصِحَّتِهِ', 'Fi\'il + pembuat + pelengkap'], ['كَانَ الِامْتِحَانُ سَهْلًا', 'Kana + isim + khabar'])),
    P('Lengkap atau belum?', 'Tanya: "Kalau saya sebut ini sahaja, adakah orang faham ceritanya?" Jika orang masih menunggu sambungannya, ayat itu belum lengkap.', lajur(lbl(['بَعْدَ صَلَاةِ العِشَاءِ', 'selepas solat Isyak... apa?', 'buang']), lbl(['نَدْرُسُ بَعْدَ صَلَاةِ العِشَاءِ', 'kami belajar selepas solat Isyak', 'jadi']))),
    S('Yang manakah ayat lengkap?', [A('نَجَحَ الطَّالِبُ المُجْتَهِدُ'), A('الطَّالِبُ الَّذِي يَجْتَهِدُ'), A('فِي المَدْرَسَةِ الكَبِيرَةِ')], 'Ada kerja (berjaya) dan ada pembuatnya. Dua yang lain masih tergantung.'),
    P('Lima semakan sebelum ke soalan lain', '1. Ada frasa yang diminta?<br>2. Ayat lengkap?<br>3. Hamzah semua ditulis?<br>4. Jantina dan bilangan sepadan?<br>5. Baris hujung betul selepas huruf jar, kana dan inna?'),
    P('Jangan ambil risiko', 'Ayat panjang lebih mudah silap. Empat hingga tujuh perkataan sudah memadai. Guna perkataan yang anda biasa.', lbl(['يَرْغَبُ', 'ingin', 'nyala'], ['أَخِي', 'abang saya'], ['فِي', '', 'nyala'], ['دِرَاسَةِ الطِّبِّ', 'belajar perubatan'])),
  ],
  kamus: [['jumlah mufidah', 'Ayat lengkap yang boleh difahami tanpa sambungan.'], ...ISTILAH.map(([a, m]) => [A(a), besarkan(m) + '.']), ...ARAHAN.map(([a, m]) => [A(a), `Arahan: ${m}.`])],
  nota: [
    { h: 'Kenal arahan dan istilah Arab dalam soalan.', c: `${A('هَاتِ')} beri, ${A('اِسْتَخْرِجْ')} keluarkan, ${A('أَعْرِبْ')} nyatakan i'rab.`, g: ['ayat-istilah', 'ayat-arahan', 'ayat-tepat'] },
    { h: 'Ayat lengkap: ada mubtada\' dan khabar, atau fi\'il dan fa\'il.', c: `${A('البَيْتُ كَبِيرٌ')}, ${A('رَجَعَ الأَبُ')}`, g: ['ayat-lengkap', 'ayat-susun'] },
    { h: 'Satu silap kecil boleh hilang 2 markah.', c: `Semak hamzah: ${A('إِلَى، أَنَّ، إِلَّا، أَوْ')}`, g: ['ayat-silap', 'ayat-tulis'], awas: 1 },
  ],
  soalan: [
    G('ayat-istilah', 1, 'Istilah nahu dalam bahasa Arab', () => { const [x, ...w] = ambil(ISTILAH, 4, z => z[1]); return { q: soalan('Apakah maksud istilah ini?', x[0]), a: besarkan(x[1]), w: w.map(z => besarkan(z[1])), c: [[lbl([x[0], x[1], 'jadi']), `${A(x[0])} bermaksud ${x[1]}.`], [jadual(null, ...w.map(z => [z[0], z[1]])), 'Ini maksud pilihan yang lain.']] }; }),
    G('ayat-arahan', 1, 'Arahan soalan dalam bahasa Arab', () => { const [x, ...w] = ambil(ARAHAN, 4, z => z[1]); return { q: soalan('Apakah yang disuruh oleh arahan ini?', x[0]), a: besarkan(x[1]), w: w.map(z => besarkan(z[1])), c: [[lbl([x[0], x[1], 'jadi']), `${A(x[0])} bermaksud ${x[1]}.`], [jadual(null, ...w.map(z => [z[0], z[1]])), 'Ini arahan yang lain.']] }; }),
    G('ayat-lengkap', 1, 'Ayat lengkap atau tergantung', () => { const [a, ms] = pick(LENGKAP), w = ambil(TAK_LENGKAP, 3); return { q: soalan('Yang manakah ayat <b>lengkap</b>?'), a, w: w.map(x => x[0]), m: ms, c: [[jadual(null, ...w.map(x => [x[0], x[1] + '...'])), 'Yang ini masih tergantung. Orang akan tanya "kemudian?".'], [lbl([a, 'lengkap', 'jadi']), ms]] }; }),
    G('ayat-susun', 1, 'Susun perkataan jadi ayat', () => { const [a, ms, ...lain] = pick(SUSUNAN), k = a.split(' '); return { jenis: 'susun', q: soalan(`Susun perkataan ini menjadi ayat.<br><b>${ms}</b>`), kata: k, terima: lain.map(x => x.split(' ')), m: ms, c: [[lbl([k[0], 'mula di sini', 'nyala']), 'Cari kata yang memulakan ayat.'], [A(a, 'besar'), 'Kemudian ikut urutan maksudnya. Baca dari kanan.']] }; }),
    G('ayat-tepat', 2, 'Ayat yang memenuhi syarat', () => { const [y, m, a, ms, k, w] = pick(TEPAT); return { q: soalan('Ayat manakah mengandungi:', y), a, w, m: ms, c: [[lbl([y, m, 'nyala']), `Soalan meminta ${m}.`], [A(a, 'besar'), isiSebab(k)]] }; }),
    G('ayat-silap', 2, 'Cari ayat yang silap', () => { const [x, ...b] = ambil(SILAP, 3); return { q: soalan('Satu ayat ini <b>silap</b>. Yang mana?'), a: x[0], w: b.map(y => y[1]), m: x[2], c: [[lbl([x[0], 'silap', 'buang']), isiSebab(x[3])], [lbl([x[1], 'betul', 'jadi']), x[2]]] }; }),
    G('ayat-tulis', 3, 'Tulis ayat sendiri', () => { const f = pick(FRASA.filter(f => f.k !== 'kaedah')); return { jenis: 'sendiri', q: soalan(`Bina satu ayat lengkap dengan frasa ini.<br>Maksudnya: <b>${f.m}</b>.`, f.f), contoh: f.ay, ada: f.ada, min: 4, tanda: ['Ayat saya lengkap dan boleh difahami.', 'Frasa itu digunakan dengan maksud yang betul.', 'Jantina, bilangan dan baris hujung sudah disemak.'], m: f.ms, c: [[lbl([f.f, f.m, 'nyala']), 'Fahami maksud frasa ini dahulu.'], [lbl(['مَنْ؟', 'siapa?'], [f.f, '', 'nyala'], ['مَاذَا؟', 'apa?']), 'Fikir siapa pembuatnya dan apa pelengkapnya.'], [A(f.ay, 'besar'), `Satu contoh: ${f.ms}`]] }; }),
  ],
}, {
  id: 'irab', n: 'I\'rab', ar: 'الإِعْرَابُ', aras: 3, kira: { e: 34 }, tetap: '2 perkataan, 4 markah',
  apa: 'Nyatakan kedudukan dan tanda bagi satu perkataan',
  kunci: ['I\'rab ada tiga bahagian: <b>kedudukan, kes, tanda</b>.', 'Cari kedudukan dahulu. Kesnya terus dapat.', 'Tandanya bergantung pada bilangan: satu, dua atau ramai.'],
  jerat: `Tanda ${A('المُعَلِّمُونَ')} ialah waw, bukan dhammah. Tanda ${A('المُعَلِّمَاتِ')} bagi manshub ialah kasrah, bukan fathah.`,
  corak: [[lbl(['فَاعِلٌ', 'kedudukan', 'nyala'], ['مَرْفُوعٌ', 'kes'], ['وَعَلَامَةُ رَفْعِهِ', 'dan tandanya'], ['الضَّمَّةُ', 'tanda', 'jadi']), 'Ayat i\'rab yang lengkap']],
  kad: [
    P('Apa itu i\'rab?', 'I\'rab ialah menyatakan tugas sesuatu perkataan dalam ayat, dan tanda yang menunjukkannya. Dalam Kertas 2, satu perkataan bernilai dua markah: satu untuk kedudukan, satu untuk kes atau tandanya.', lbl(['نَجَحَ', ''], [hujung('الطَّالِبُ', 1, 'nyala'), 'pembuat, dhammah'], ['فِي الِامْتِحَانِ', ''])),
    P('Langkah 1: kedudukan', 'Tanya soalan mudah kepada perkataan itu.', jadual(['Soalan', 'Kedudukan'], ['Siapa yang buat?', 'فَاعِلٌ'], ['Apa yang kena buat?', 'مَفْعُولٌ بِهِ'], ['Tentang siapa?', 'مُبْتَدَأٌ'], ['Apa ceritanya?', 'خَبَرٌ'], ['Milik siapa?', 'مُضَافٌ إِلَيْهِ'])),
    P('Langkah 2: kes', 'Setiap kedudukan ada kes yang tetap.', jadual(null, ['مَرْفُوعٌ', 'fa\'il, naib fa\'il, mubtada\', khabar, isim kana, khabar inna'], ['مَنْصُوبٌ', 'maf\'ul bih, khabar kana, isim inna, hal'], ['مَجْرُورٌ', 'mudhaf ilaih, selepas huruf jar'])),
    S(`Apakah kedudukan perkataan bergaris?${A('قَرَأَ الوَلَدُ <u>الكِتَابَ</u>', 'besar')}`, [O('مَفْعُولٌ بِهِ', 'yang dikenakan'), O('فَاعِلٌ', 'pembuat'), O('مُبْتَدَأٌ', 'mubtada\'')], 'Buku itu yang dibaca.'),
    P('Langkah 3: tanda', 'Lihat bentuk perkataannya: satu, dua atau ramai.', jadual(['', 'marfu\'', 'manshub', 'majrur'], ['Satu', 'الضَّمَّةُ', 'الفَتْحَةُ', 'الكَسْرَةُ'], ['Dua', 'الأَلِفُ', 'اليَاءُ', 'اليَاءُ'], ['Ramai lelaki', 'الوَاوُ', 'اليَاءُ', 'اليَاءُ'], ['Ramai perempuan', 'الضَّمَّةُ', 'الكَسْرَةُ', 'الكَسْرَةُ'])),
    S(`Apakah tanda marfu' bagi ${A('المُهَنْدِسُونَ')}?`, [A('الوَاوُ'), A('الضَّمَّةُ'), A('الأَلِفُ')], 'Jamak lelaki yang berakhir ون: tandanya waw.'),
    P('Tulis jawapan penuh', 'Ikut acuan ini setiap kali. Tukar bahagian yang berwarna sahaja.', jadual(null, ['فَاعِلٌ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ'], ['مَفْعُولٌ بِهِ مَنْصُوبٌ وَعَلَامَةُ نَصْبِهِ الفَتْحَةُ'], ['مُضَافٌ إِلَيْهِ مَجْرُورٌ وَعَلَامَةُ جَرِّهِ الكَسْرَةُ'])),
    P('I\'rab fi\'il mudhari\'', 'Fi\'il mudhari\' kerap ditanya. Lihat huruf di depannya, kemudian lihat hujungnya.', jadual(null, ['يَكْتُبُ', 'فِعْلٌ مُضَارِعٌ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ'], ['يَكْتُبُونَ', 'فِعْلٌ مُضَارِعٌ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ ثُبُوتُ النُّونِ'], ['لَنْ يَكْتُبَ', 'فِعْلٌ مُضَارِعٌ مَنْصُوبٌ بِلَنْ وَعَلَامَةُ نَصْبِهِ الفَتْحَةُ'], ['لَمْ يَكْتُبْ', 'فِعْلٌ مُضَارِعٌ مَجْزُومٌ بِلَمْ وَعَلَامَةُ جَزْمِهِ السُّكُونُ'])),
  ],
  kamus: [['i\'rab', 'Kedudukan perkataan dalam ayat dan tanda yang menunjukkannya.'], ...Object.values(DUDUK).map(([a, m, k]) => [A(a), `${besarkan(m)}.${k ? ` Sentiasa ${NAMA_KES[k]}.` : ''}`]), [A('ثُبُوتُ النُّونِ'), 'Nun kekal di hujung mudhari\': tanda marfu\'.'], [A('حَذْفُ النُّونِ'), 'Nun dibuang: tanda manshub atau majzum.']],
  nota: [
    { h: 'Tiga bahagian: kedudukan, kes, tanda.', c: A('فَاعِلٌ مَرْفُوعٌ وَعَلَامَةُ رَفْعِهِ الضَّمَّةُ'), g: ['irab-duduk', 'irab-lengkap', 'irab-susun'] },
    { h: 'Dua: alif atau ya. Ramai lelaki: waw atau ya.', c: `${A('الطَّالِبَانِ')} alif, ${A('المُعَلِّمُونَ')} waw, ${A('المُعَلِّمِينَ')} ya.`, g: ['irab-tanda'] },
    { h: 'Ramai perempuan: manshub dengan kasrah.', c: `${A('شَكَرْتُ المُعَلِّمَاتِ')}`, g: ['irab-tanda', 'irab-lengkap'], awas: 1 },
    { h: 'Mudhari\': dhammah, fathah, sukun, atau nun.', c: `${A('يَكْتُبُونَ')} nun kekal. ${A('لَمْ يَكْتُبُوا')} nun dibuang.`, g: ['irab-mudhari', 'irab-huraifiil'] },
  ],
  soalan: [
    G('irab-duduk', 1, 'Kedudukan perkataan dalam ayat', () => { const z = ayatIrab(); return { q: soalan('Apakah kedudukan perkataan bergaris?', z.ayat), a: z.nama, w: pilihanDuduk(z.id), m: z.ms, c: [[A(z.ayat, 'besar'), `Faham ayatnya dahulu: ${z.ms}`], [lbl([z.kata, DUDUK[z.id][1], 'jadi']), isiSebab(z.sebab)], [z.nama, 'Inilah nama kedudukannya dalam bahasa Arab.']] }; }),
    G('irab-tanda', 1, 'Tanda i\'rab', () => { const z = ayatIrab(), w = shuffle(Object.values(TANDA).filter(x => x !== z.tanda)).slice(0, 3); return { q: soalan(`Perkataan bergaris ini ${A(KES_AR[z.kes])}. Apakah tandanya?`, z.ayat), a: z.tanda, w, m: z.ms, c: [[lbl([z.kata, NAMA_BIL[z.j], 'nyala']), `Lihat bilangannya: ${NAMA_BIL[z.j]}.`], [lbl([hujung(z.kata, akhirN(z.j)), tandaKes(z.j, z.kes)]), `Bagi ${NAMA_BIL[z.j]} yang ${NAMA_KES[z.kes]}, tandanya ${tandaKes(z.j, z.kes)}: ${A(z.tanda)}.`]] }; }),
    G('irab-lengkap', 2, 'I\'rab lengkap', () => { const z = ayatIrab(), K = shuffle(['r', 'n', 'j'].filter(k => k !== z.kes)), t = shuffle(Object.values(TANDA).filter(x => x !== z.tanda))[0], [b] = shuffle(BEZA[z.id].filter(x => (DUDUK[x][2] || z.kes) !== z.kes)); return { q: soalan('Pilih i\'rab yang betul bagi perkataan bergaris.', z.ayat), a: z.penuh, w: [z.penuh.replace(/\S+$/, t), b ? huraiIrab(b, z.j, DUDUK[b][2]) : huraiIrab(z.id, z.j, K[0])], m: z.ms, c: [[lbl([z.kata, DUDUK[z.id][1], 'nyala']), `Kedudukan: ${isiSebab(z.sebab)}`], [lbl([z.id === 'majrur' ? 'اِسْمٌ' : DUDUK[z.id][0], 'kedudukan'], [KES_AR[z.kes], NAMA_KES[z.kes], 'nyala']), `Kesnya ${NAMA_KES[z.kes]}.`], [lbl([hujung(z.kata, akhirN(z.j)), tandaKes(z.j, z.kes)]), `Tandanya ${tandaKes(z.j, z.kes)}.`], [A(z.penuh), 'Ini jawapan penuh.']] }; }),
    G('irab-mudhari', 1, 'Tanda fi\'il mudhari\'', () => { const z = ayatMudhari(), w = shuffle(['الضَّمَّةُ', 'الفَتْحَةُ', 'السُّكُونُ', 'ثُبُوتُ النُّونِ', 'حَذْفُ النُّونِ'].filter(x => x !== z.tanda)).slice(0, 3); return { q: soalan('Apakah tanda i\'rab fi\'il bergaris?', z.ayat), a: z.tanda, w, m: z.ms, c: [[lbl(...(z.h ? [[z.h, '', 'nyala']] : []), [z.kata, z.k === 'marfu' ? 'marfu\'' : z.k]), `Fi'il ini ${z.k === 'marfu' ? 'marfu\'' : z.k} kerana ${isiSebab(z.sebab)}.`], [lbl([hujung(z.kata, z.d === 'huwa' || z.d === 'hiya' ? 1 : 2), 'hujungnya']), `Tandanya ${A(z.tanda)}.`]] }; }),
    G('irab-huraifiil', 2, 'I\'rab lengkap fi\'il mudhari\'', () => { const z = ayatMudhari(), L = HAL_MUDHARI.filter(x => x[1] !== z.k).map(x => `فِعْلٌ مُضَارِعٌ ${x[2]} ${TANDA_M(z.d, x[1])}`); return { q: soalan('Pilih i\'rab yang betul bagi fi\'il bergaris.', z.ayat), a: z.penuh, w: L, m: z.ms, c: [[lbl(...(z.h ? [[z.h, 'huruf di depan', 'nyala']] : []), [z.kata]), `${besarkan(isiSebab(z.sebab))}.`], [lbl([hujung(z.kata, z.d === 'huwa' || z.d === 'hiya' ? 1 : 2), 'hujungnya']), `Tandanya ${A(z.tanda)}.`], [A(z.penuh), 'Ini jawapan penuh.']] }; }),
    G('irab-susun', 2, 'Susun ayat i\'rab', () => { const z = ayatIrab(pick(['fail', 'mubtada', 'khabar', 'khabarkana', 'isminna', 'naib', 'hal', 'ilaih', 'maful'])), k = [DUDUK[z.id][0], KES_AR[z.kes], `وَعَلَامَةُ ${NYA[z.kes]}`, z.tanda]; return { jenis: 'susun', q: soalan('Susun i\'rab bagi perkataan bergaris.', z.ayat), kata: k, m: z.ms, c: [[lbl([k[0], 'kedudukan', 'nyala'], [k[1], 'kes'], [k[2], 'dan tandanya'], [k[3], 'tanda', 'jadi']), 'Urutannya sentiasa sama: kedudukan, kes, kemudian tanda.'], [A(k.join(' ')), isiSebab(z.sebab)]] }; }),
  ],
}, {
  id: 'harakat', n: 'Letak baris', ar: 'ضَبْطُ الكَلِمَاتِ بِالشَّكْلِ', aras: 3, kira: { f: 34 }, tetap: '2 perkataan, 4 markah',
  apa: 'Letakkan baris pada perkataan dalam petikan',
  kunci: ['Baris huruf <b>akhir</b> ikut kedudukan dalam ayat.', 'Baris huruf lain ikut wazan perkataan itu.', 'Setiap perkataan dua markah: satu huruf akhir, satu huruf yang lain.'],
  jerat: `Selepas ${A('ال')}, huruf syamsi perlu shaddah: ${A('الصَّبَاحُ')}. Ramai pelajar tertinggal shaddah ini.`,
  corak: [[lbl(['المُحَافَظَ', 'ikut wazan', 'nyala'], ['ةُ', 'ikut ayat', 'jadi']), 'Dua bahagian, dua markah']],
  kad: [
    P('Pecahkan kepada dua kerja', 'Baris <b>huruf akhir</b> bergantung pada tugasnya dalam ayat. Baris huruf <b>yang lain</b> bergantung pada wazannya. Buat satu demi satu.', lbl([hujung('الوَزِيرُ'), 'fa\'il: dhammah'])),
    P('Kerja 1: huruf akhir', 'Baca ayat penuh. Tanya kedudukan perkataan itu, kemudian letak barisnya.', senarai([`أَلْقَى ${hujung('الوَزِيرُ')} كَلِمَةً`, 'Menteri yang berucap: pembuat, dhammah'], [`شَكَرْتُ ${hujung('الوَزِيرَ')}`, 'Menteri yang dikenakan: fathah'], [`سَلَّمْتُ عَلَى ${hujung('الوَزِيرِ')}`, 'Selepas huruf jar: kasrah'])),
    S(`Apakah baris huruf akhir perkataan bergaris?${A('أُحِبُّ <u>القراءة</u>', 'besar')}Saya suka membaca.`, ['Fathah', 'Dhammah', 'Kasrah'], 'Membaca itu yang disukai: maf\'ul bih, jadi manshub.'),
    P('Kerja 2: ikut wazan', 'Kenal perkataan yang sama acuannya, kemudian tiru barisnya.', jadual(['Wazan', 'Contoh'], ['مُفَاعَلَة', 'مُسَاعَدَة، مُحَافَظَة، مُمَارَسَة'], ['أَفْعَال', 'أَطْرَاف، أَعْمَال، أَقْلَام'], ['يَسْتَفْعِلُ', 'يَسْتَخْدِمُ، يَسْتَعْمِلُ'], ['مُسْتَفْعِلِينَ', 'مُسْتَخْدِمِينَ، مُسْتَهْلِكِينَ'])),
    S('Pilih baris yang betul bagi "bantuan".', [A('مُسَاعَدَة'), A('مُسَاعِدَة'), A('مَسَاعَدَة')], 'Masdar wazan مُفَاعَلَة berbaris fathah sebelum huruf akhir.'),
    P('Huruf yang tidak perlu baris', 'Alif, waw dan ya yang memanjangkan bunyi tidak perlu baris.', lbl([mad('الوَزِيرُ'), 'ya: tiada baris'], [mad('الصَّبَاحُ'), 'alif: tiada baris'])),
    P('Jamak lelaki dan dua', `Nun jamak lelaki berbaris <b>fathah</b>. Nun dua berbaris <b>kasrah</b>.`, lbl([hujung('المُعَلِّمِينَ'), 'ramai: fathah'], [hujung('المُعَلِّمَيْنِ'), 'dua: kasrah'])),
  ],
  kamus: [['dhabth bisy syakl', 'Meletakkan baris pada perkataan.'], ['syakl', 'Baris: fathah, kasrah, dhammah, sukun dan shaddah.']],
  nota: [
    { h: 'Huruf akhir: tentukan kedudukan dahulu.', c: 'Pembuat dhammah, yang dikenakan fathah, selepas huruf jar kasrah.', g: ['harakat-akhir', 'harakat-pilih'] },
    { h: 'Huruf lain: tiru wazan.', c: `${A('مُمَارَسَة')} seperti ${A('مُفَاعَلَة')}.`, g: ['harakat-pilih', 'harakat-letak'] },
    { h: 'Huruf syamsi selepas ال perlu shaddah.', c: `${A('التِّجَارَة، الصِّحَّة، السَّعَادَة')}`, g: ['harakat-shaddah', 'harakat-letak'], awas: 1 },
  ],
  soalan: [
    G('harakat-shaddah', 1, 'Cari huruf yang perlu shaddah', () => { const [k, m, w] = pick(SATU_SHADDAH), L = belah(k), i = L.findIndex(z => z.b.includes('\u0651')), h = L[i].h; return { q: soalan('Huruf manakah perlu <b>shaddah</b>?', L.map(z => z.h).join('')), a: h, w: shuffle(unik(L.filter((z, n) => n !== i && z.h !== h && z.h !== 'ا' && z.h !== 'ة').map(z => z.h))).slice(0, 3), m: besarkan(m), c: [[lbl([L.map(z => z.h).join(''), m]), w ? `Wazannya ${A(w)}. Huruf ${A('ع')} pada wazan itu bershaddah.` : `Ada ${A('ال')} di hadapan, dan ${A(h)} ialah huruf syamsi.`], [lbl([hurufKe(k, i), m, 'jadi']), `Shaddah pada huruf ${A(h)}. Sebut: ${A(k)}.`]] }; }),
    G('harakat-akhir', 1, 'Baris huruf akhir', () => { const Z = BARIS_AYAT.filter(z => /[\u064b-\u0650\u0652]$/.test(z[1]) && !/ينَ$|[هو]ُ?$|هُمْ$|ْتُ$/.test(z[1])), [d, k, e, ms, sb] = pick(Z), T = kemas(k), dasar = tanpaAkhir(T), b = T.slice(dasar.length), V = /[\u064b-\u064d]/.test(b) ? ['\u064b', '\u064c', '\u064d'] : ['\u064e', '\u064f', '\u0650'], sh = b.startsWith('\u0651') ? '\u0651' : '', w = V.map(v => dasar + sh + v).filter(x => x !== T); return { q: soalan('Pilih baris akhir yang betul bagi tempat kosong.', kal(d, KOSONG, e)), a: T, w: b === '\u0652' ? [dasar + '\u064f', dasar + '\u064e'] : w, m: ms, c: [[A(kal(d, `<u>${dasar}</u>`, e), 'besar'), ms], [lbl([hujung(k), 'jawapan']), isiSebab(sb)]] }; }),
    G('harakat-pilih', 2, 'Pilih perkataan yang berbaris betul', () => { const [d, k, e, ms, sb, w] = pick(BARIS_AYAT); return { q: soalan('Pilih perkataan yang betul semua barisnya.', kal(d, KOSONG, e)), a: k, w, m: ms, c: [[A(kal(d, k, e), 'besar'), ms], [lbl([hujung(k), 'huruf akhir']), isiSebab(sb)], [jadual(null, ...w.map(x => [x, 'silap'])), 'Bandingkan huruf demi huruf dengan pilihan yang lain.']] }; }),
    G('harakat-letak', 3, 'Letak baris sendiri', () => { const [d, k, e, ms, sb] = pick(BARIS_AYAT); return { jenis: 'baris', q: soalan('Letakkan baris pada perkataan bergaris.', kal(d, `<u>${belah(kemas(k)).map(z => z.h).join('')}</u>`, e)), kata: k, m: ms, c: [[A(kal(d, k, e), 'besar'), ms], [lbl([hujung(k), 'huruf akhir']), isiSebab(sb)], [lbl([k, 'penuh', 'jadi']), 'Huruf lain ikut wazannya. Sebut kuat-kuat supaya mudah diingat.']] }; }),
  ],
}];
