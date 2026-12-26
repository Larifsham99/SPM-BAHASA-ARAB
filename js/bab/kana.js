// Bab: kana, inna dan لا nafi jenis; hal dan istithna'; badal, ta'ajjub dan أيّ.
import { A, P, S, G, KOSONG, soalan, lbl, tukar, lajur, jadual, senarai, pick, shuffle, ambil, BIL, NAMA_BIL, akhirN, NAMA_KES, tandaKes, SEBAB_KES, rangka, temu, sebut, sebutMs, sifatBil, sifatMs, besarkan, hujung, pangkal, tunggal } from '../bina.js';
import { SALIM, SIFAT_ORANG, KEADAAN } from '../kata.js';

const W = (k, n = 1) => A(hujung(k, n));
const beda = (a, L) => [...new Set(L)].filter(x => x !== a);
// ---------- kana, inna, لا ----------
const KANA = [['كَانَ', 'كَانَتْ', 'dahulu'], ['أَصْبَحَ', 'أَصْبَحَتْ', 'menjadi'], ['صَارَ', 'صَارَتْ', 'menjadi'], ['مَا زَالَ', 'مَا زَالَتْ', 'masih'], ['ظَلَّ', 'ظَلَّتْ', 'terus kekal']];
const INNA = [['إِنَّ', x => `Sesungguhnya ${x}.`], ['لَعَلَّ', x => `Semoga ${x}.`], ['كَأَنَّ', x => `Seolah-olah ${x}.`]];
const LA = [['طَالِب', 'فِي الفَصْلِ', 'Tiada seorang pelajar pun di dalam bilik darjah.'], ['رَجُل', 'فِي البَيْتِ', 'Tiada seorang lelaki pun di rumah.'], ['شَكّ', 'فِي ذَلِكَ', 'Tiada syak tentang itu.'], ['نَجَاح', 'بِلَا اجْتِهَادٍ', 'Tiada kejayaan tanpa kesungguhan.'], ['خَيْر', 'فِي الكَسَلِ', 'Tiada kebaikan pada kemalasan.'], ['كِتَاب', 'عَلَى المَكْتَبِ', 'Tiada sebuah buku pun di atas meja.'], ['فَائِدَة', 'فِي الكَذِبِ', 'Tiada faedah pada pembohongan.'], ['سَيَّارَة', 'أَمَامَ البَيْتِ', 'Tiada sebuah kereta pun di hadapan rumah.']];
const LAIN_BIL = j => ({ l1: 'lR', l2: 'lR', lR: 'l2', p1: 'pR', p2: 'pR', pR: 'p2' })[j];
// ---------- hal ----------
const GERAK = [['رَجَعَ', 'رَجَعَتْ', 'إِلَى البَيْتِ', 'pulang ke rumah'], ['دَخَلَ', 'دَخَلَتْ', 'القَاعَةَ', 'masuk ke dewan'], ['حَضَرَ', 'حَضَرَتْ', 'إِلَى الحَفْلَةِ', 'hadir ke majlis'], ['خَرَجَ', 'خَرَجَتْ', 'مِنَ المَدْرَسَةِ', 'keluar dari sekolah'], ['ذَهَبَ', 'ذَهَبَتْ', 'إِلَى العَمَلِ', 'pergi ke tempat kerja']];
const KECUALI = [['حَضَرَ الطُّلَّابُ', 'طَالِب', 'Para pelajar hadir kecuali seorang pelajar.'], ['قَرَأْتُ الكِتَابَ', 'صَفْحَة', 'Saya membaca buku itu kecuali satu halaman.'], ['نَجَحَ اللَّاعِبُونَ', 'لَاعِب', 'Para pemain berjaya kecuali seorang pemain.'], ['حَفِظْتُ الدُّرُوسَ', 'دَرْس', 'Saya menghafal semua pelajaran kecuali satu.'], ['غَسَلْتُ الثِّيَابَ', 'ثَوْب', 'Saya membasuh semua baju kecuali sehelai.'], ['فُتِحَتِ الأَبْوَابُ', 'بَاب', 'Pintu-pintu itu dibuka kecuali satu.'], ['رَجَعَ المُسَافِرُونَ', 'رَجُل', 'Para pengembara pulang kecuali seorang lelaki.']];
// ---------- badal, ta'ajjub, أيّ ----------
const NAMA = [['الأُسْتَاذ', 'مُحَمَّد', 0, 'Ustaz Muhammad'], ['الأُسْتَاذ', 'أَحْمَد', 1, 'Ustaz Ahmad'], ['الطَّبِيب', 'خَالِد', 0, 'doktor bernama Khalid'], ['المُهَنْدِس', 'حَسَن', 0, 'jurutera bernama Hasan'], ['المُعَلِّمَة', 'فَاطِمَة', 1, 'Cikgu Fatimah'], ['المُعَلِّمَة', 'مَرْيَم', 1, 'Cikgu Maryam'], ['اللَّاعِب', 'سَالِم', 0, 'pemain bernama Salim'], ['الطَّبِيبَة', 'عَائِشَة', 1, 'doktor bernama Aisyah'], ['الطَّالِب', 'سَعِيد', 0, 'pelajar bernama Said']];
const namaKes = (n, kes, diptot) => diptot ? n + (kes === 'r' ? 'ُ' : 'َ') : tunggal(n, kes, 'nun');
const msNama = (k, kes, ms) => kes === 'r' ? k.ms(besarkan(ms)) : k.ms('@').replace('@', ms);
const AJAB = [['أَجْمَل', 'جَمِيل', 'الحَدِيقَة', 'Alangkah cantiknya taman itu!'], ['أَكْبَر', 'كَبِير', 'المَسْجِد', 'Alangkah besarnya masjid itu!'], ['أَوْسَع', 'وَاسِع', 'القَاعَة', 'Alangkah luasnya dewan itu!'], ['أَنْظَف', 'نَظِيف', 'الغُرْفَة', 'Alangkah bersihnya bilik itu!'], ['أَنْشَط', 'نَشِيط', 'اللَّاعِب', 'Alangkah cergasnya pemain itu!'], ['أَسْهَل', 'سَهْل', 'الدَّرْس', 'Alangkah mudahnya pelajaran itu!'], ['أَطْوَل', 'طَوِيل', 'الطَّرِيق', 'Alangkah panjangnya jalan itu!'], ['أَنْفَع', 'نَافِع', 'العِلْم', 'Alangkah bermanfaatnya ilmu!'], ['أَشْجَع', 'شُجَاع', 'الجُنْدِيّ', 'Alangkah beraninya askar itu!'], ['أَبْرَد', 'بَارِد', 'المَاء', 'Alangkah sejuknya air itu!'], ['أَصْعَب', 'صَعْب', 'السُّؤَال', 'Alangkah susahnya soalan itu!']];
const AYYU = [['', 'r', 'طَالِب', 'نَجَحَ فِي الِامْتِحَانِ', 'Pelajar manakah yang berjaya dalam peperiksaan?', 'pembuat kerja berjaya'], ['', 'r', 'لَاعِب', 'فَازَ بِالجَائِزَةِ', 'Pemain manakah yang memenangi hadiah?', 'pembuat kerja menang'], ['', 'n', 'كِتَاب', 'قَرَأْتَ', 'Buku manakah yang anda baca?', 'benda yang dibaca'], ['', 'n', 'رِيَاضَة', 'تُمَارِسُ', 'Sukan manakah yang anda lakukan?', 'benda yang dilakukan'], ['', 'n', 'لُغَة', 'تَتَعَلَّمُ', 'Bahasa manakah yang anda pelajari?', 'benda yang dipelajari'], ['فِي', 'j', 'مَدِينَة', 'تَسْكُنُ', 'Di bandar manakah anda tinggal?', 'selepas huruf jar'], ['إِلَى', 'j', 'مَدْرَسَة', 'تَذْهَبُ', 'Ke sekolah manakah anda pergi?', 'selepas huruf jar'], ['مِنْ', 'j', 'بَلَد', 'حَضَرْتَ', 'Dari negara manakah anda datang?', 'selepas huruf jar']];
const AYY = { r: 'أَيُّ', n: 'أَيَّ', j: 'أَيِّ' };

export default [{
  id: 'kana', n: 'Kana, inna dan لا nafi jenis', ar: 'كَانَ وَإِنَّ وَلَا النَّافِيَةُ لِلجِنْسِ', aras: 2, kira: { a1: 14, a2: 9, d: 3 },
  apa: 'Tiga alat yang mengubah mubtada\' dan khabar',
  kunci: [`${A('كَانَ')}: isim marfu', khabar <b>manshub</b>.`, `${A('إِنَّ')}: isim <b>manshub</b>, khabar marfu'.`, `${A('لَا')} nafi jenis: isim berbaris satu fathah, tiada ال.`],
  jerat: `Kana dan inna berlawanan. ${A('كَانَ المُعَلِّمُونَ مُخْلِصِينَ')}, tetapi ${A('إِنَّ المُعَلِّمِينَ مُخْلِصُونَ')}.`,
  corak: [[lbl(['كَانَ', '', 'nyala'], ['اِسْمُهَا', 'marfu\''], ['خَبَرُهَا', 'manshub', 'jadi']), 'Kana'], [lbl(['إِنَّ', '', 'nyala'], ['اِسْمُهَا', 'manshub', 'jadi'], ['خَبَرُهَا', 'marfu\'']), 'Inna'], [lbl(['لَا', '', 'nyala'], ['اِسْمُهَا', 'satu fathah', 'jadi'], ['خَبَرُهَا', 'marfu\' atau frasa']), 'Nafi jenis']],
  kad: [
    P('Mula daripada ayat biasa', 'Ambil ayat mubtada\' dan khabar. Kedua-duanya marfu\'. Sekarang kita letak satu alat di depannya.', lbl([hujung('الطَّالِبُ', 1, 'nyala'), 'mubtada\''], [hujung('مُجْتَهِدٌ', 1, 'nyala'), 'khabar'])),
    P(`${A('كَانَ')} mengubah yang kedua`, `${A('كَانَ')} bermaksud "dahulu" atau "adalah". Khabarnya jadi manshub: fathatain.`, lbl(['كَانَ', 'dahulu', 'nyala'], ['الطَّالِبُ', 'isim kana'], [hujung('مُجْتَهِدًا', 2), 'khabar kana'])),
    S(`Pilih yang betul.${A(`كَانَ البَيْتُ ${KOSONG}`, 'besar')}`, [A('كَبِيرًا'), A('كَبِيرٌ'), A('كَبِيرٍ')], 'Khabar kana manshub.'),
    P('Saudara kana', 'Perkataan ini berkelakuan sama seperti kana.', jadual(null, ['أَصْبَحَ، صَارَ', 'menjadi'], ['مَا زَالَ', 'masih'], ['لَيْسَ', 'bukan, tidak'], ['ظَلَّ', 'terus kekal'])),
    P(`${A('إِنَّ')} mengubah yang pertama`, `${A('إِنَّ')} bermaksud "sesungguhnya". Isimnya jadi manshub, khabarnya kekal marfu'.`, lbl(['إِنَّ', 'sesungguhnya', 'nyala'], [hujung('الطَّالِبَ'), 'isim inna'], ['مُجْتَهِدٌ', 'khabar inna'])),
    P('Saudara inna', 'Semuanya ada shaddah atau bunyi yang kuat. Hafal lima ini.', jadual(null, ['أَنَّ', 'bahawa'], ['لَكِنَّ', 'tetapi'], ['كَأَنَّ', 'seolah-olah'], ['لَعَلَّ', 'semoga, mudah-mudahan'], ['لَيْتَ', 'alangkah baiknya jika'])),
    S(`Pilih yang betul.${A(`إِنَّ ${KOSONG} مُخْلِصُونَ`, 'besar')}`, [A('المُعَلِّمِينَ'), A('المُعَلِّمُونَ'), A('المُعَلِّمُ')], 'Isim inna manshub. Bagi ramai lelaki, tandanya ya.'),
    P(`${A('لَا')} yang menafikan semua`, `${A('لَا')} nafi jenis bermaksud "tiada langsung". Isimnya umum (tiada ${A('ال')}), dan berbaris <b>satu fathah</b> tanpa tanwin.`, lbl(['لَا', 'tiada', 'nyala'], [hujung('شَكَّ'), 'syak'], ['فِي ذَلِكَ', 'tentang itu'])),
    S(`Pilih yang betul.${A(`لَا ${KOSONG} فِي الفَصْلِ`, 'besar')}Tiada seorang pelajar pun di dalam kelas.`, [A('طَالِبَ'), A('طَالِبًا'), A('الطَّالِبَ')], `Satu fathah sahaja, tanpa tanwin dan tanpa ${A('ال')}.`),
    P('Cara ingat', 'Kana menarik khabar ke bawah (yang <b>kedua</b> manshub). Inna menarik isim (yang <b>pertama</b> manshub).', lajur(lbl(['كَانَ', '', 'nyala'], ['١'], ['٢', 'manshub', 'jadi']), lbl(['إِنَّ', '', 'nyala'], ['١', 'manshub', 'jadi'], ['٢']))),
  ],
  kamus: [['kana wa akhawatuha', 'Kana dan saudaranya: marfu\' dahulu, kemudian manshub.'], ['inna wa akhawatuha', 'Inna dan saudaranya: manshub dahulu, kemudian marfu\'.'], ['la nafiyah lil jinsi', 'لا yang menafikan semua, bermaksud "tiada langsung".']],
  nota: [
    { h: 'Khabar kana manshub.', c: `${A('كَانَ الجَوُّ جَمِيلًا')}: cuaca cantik.`, g: ['kana-khabar', 'kana-silap', 'kana-bina'] },
    { h: 'Isim inna manshub.', c: `${A('إِنَّ العِلْمَ نَافِعٌ')}: sesungguhnya ilmu itu bermanfaat.`, g: ['inna-isim', 'kana-bina'] },
    { h: `Isim ${A('لَا')} nafi jenis: satu fathah, tiada ${A('ال')}.`, c: `${A('لَا نَجَاحَ بِلَا اجْتِهَادٍ')}`, g: ['kana-la'], awas: 1 },
    { h: 'Ramai lelaki: waw jadi ya bila manshub.', c: `${A('كَانُوا مُجْتَهِدِينَ')}, ${A('إِنَّ المُسْلِمِينَ إِخْوَةٌ')}`, g: ['kana-khabar', 'inna-isim', 'kana-pilih'], awas: 1 },
  ],
  soalan: [
    G('kana-khabar', 1, 'Khabar kana', () => {
      const o = pick(SALIM), j = pick(BIL), t = pick(SIFAT_ORANG), [l, p, m] = pick(KANA), s = sebut(o, j), k = temu(j[0] === 'l' ? l : p, s), a = sifatBil(t, j, 'n'), w = beda(a, [sifatBil(t, j), sifatBil(t, j, 'n', 'al'), sifatBil(t, LAIN_BIL(j), 'n')]);
      return { q: soalan('Pilih khabar yang betul.', `${k} ${s} ${KOSONG}.`), a, w, m: `${sebutMs(o, j)} ${m} ${sifatMs(t, j)}.`, c: [[lbl([k, m, 'nyala'], [s, 'isim: marfu\''], [KOSONG, 'khabar: manshub']), `${A(k)} mengubah khabar jadi manshub.`], [tukar(sifatBil(t, j), a), `Bagi ${NAMA_BIL[j]}, tanda manshub ialah ${tandaKes(j, 'n')}.`], [lbl([k], [s], [hujung(a, j === 'l1' ? 2 : akhirN(j)), 'manshub']), `Jawapannya ${A(a)}.`]] };
    }),
    G('inna-isim', 1, 'Isim inna', () => {
      const o = pick(SALIM), j = pick(BIL), t = pick(SIFAT_ORANG), [k, f] = pick(INNA), a = sebut(o, j, 'n'), kh = sifatBil(t, j), w = beda(a, [sebut(o, j), sebut(o, LAIN_BIL(j), 'n'), sebut(o, j[0] + '1', 'r')]).slice(0, 3), S1 = sebutMs(o, j);
      return { q: soalan('Pilih isim yang betul.', `${k} ${KOSONG} ${kh}.`), a, w, m: f(`${S1[0].toLowerCase()}${S1.slice(1)} ${sifatMs(t, j)}`), c: [[lbl([k, '', 'nyala'], [KOSONG, 'isim: manshub'], [kh, `khabar: ${NAMA_BIL[j]}`]), `${A(k)} mengubah isim jadi manshub. Khabar menunjukkan ${NAMA_BIL[j]}.`], [tukar(sebut(o, j), a), `Bagi ${NAMA_BIL[j]}, tanda manshub ialah ${tandaKes(j, 'n')}.`], [lbl([k], [hujung(a, akhirN(j)), 'manshub'], [kh]), `Jawapannya ${A(a)}.`]] };
    }),
    G('kana-la', 2, 'Isim لا nafi jenis', () => {
      const [n, x, ms] = pick(LA), a = n + 'َ';
      return { q: soalan(`Lengkapkan dengan isim ${A('لَا')} nafi jenis (tiada langsung).`, `لَا ${KOSONG} ${x}.`), a, w: [tunggal(n, 'n', 'nun'), tunggal(n, 'r', 'al'), tunggal(n, 'j', 'nun')], m: ms, c: [[lbl(['لَا', 'tiada langsung', 'nyala'], [KOSONG], [x]), `Isimnya mesti umum: tiada ${A('ال')}.`], [lbl([hujung(a), 'satu fathah']), 'Barisnya satu fathah sahaja. Tiada tanwin.'], [lbl(['لَا'], [a, '', 'jadi'], [x]), ms]] };
    }),
    G('kana-pilih', 2, 'Kana atau inna', () => {
      const o = pick(SALIM), j = pick(['l2', 'lR']), t = pick(SIFAT_ORANG), x = pick([0, 1]), i = sebut(o, j, x ? 'n' : 'r'), kh = sifatBil(t, j, x ? 'r' : 'n'), a = x ? 'إِنَّ' : 'كَانَ';
      return { q: soalan('Pilih alat yang sesuai dengan baris ayat ini.', `${KOSONG} ${i} ${kh}.`), a, w: [x ? 'كَانَ' : 'إِنَّ', 'هَلِ'], m: `${x ? 'Sesungguhnya ' : ''}${x ? sebutMs(o, j).replace(/^./, c => c.toLowerCase()) : sebutMs(o, j)} ${x ? '' : 'dahulu '}${sifatMs(t, j)}.`, c: [[lbl([KOSONG], [hujung(i, 2, 'nyala'), x ? 'ya: manshub' : `${tandaKes(j, 'r')}: marfu'`], [hujung(kh, 2, 'nyala'), x ? `${tandaKes(j, 'r')}: marfu'` : 'ya: manshub']), 'Tengok hujung kedua-dua perkataan.'], [jadual(['', 'Pertama', 'Kedua'], ['كَانَ', 'marfu\'', 'manshub'], ['إِنَّ', 'manshub', 'marfu\'']), `Yang ${x ? 'pertama' : 'kedua'} manshub, jadi alatnya ${A(a)}.`]] };
    }),
    G('kana-bina', 2, 'Masukkan kana atau inna ke dalam ayat', () => {
      const o = pick(SALIM), j = pick(BIL), t = pick(SIFAT_ORANG), x = pick([0, 1]), r = sebut(o, j), n = sebut(o, j, 'n'), kr = sifatBil(t, j), kn = sifatBil(t, j, 'n'), K = x ? 'إِنَّ' : temu(j[0] === 'l' ? 'كَانَ' : 'كَانَتْ', r), a = x ? `${K} ${n} ${kr}` : `${K} ${r} ${kn}`;
      return { q: soalan(`Masukkan ${A(x ? 'إِنَّ' : 'كَانَ')} ke dalam ayat ini.`, `${r} ${kr}.`), a, w: [`${K} ${r} ${kr}`, x ? `${K} ${r} ${kn}` : `${K} ${n} ${kr}`], m: x ? `Sesungguhnya ${sebutMs(o, j).replace(/^./, c => c.toLowerCase())} ${sifatMs(t, j)}.` : `${sebutMs(o, j)} dahulu ${sifatMs(t, j)}.`, c: [[lbl([K, '', 'nyala'], [r, x ? 'mesti manshub' : 'kekal marfu\''], [kr, x ? 'kekal marfu\'' : 'mesti manshub']), x ? 'Inna mengubah yang pertama.' : 'Kana mengubah yang kedua.'], [x ? tukar(r, n) : tukar(kr, kn), 'Tukar satu perkataan itu sahaja.'], [A(a), 'Ini ayat yang betul.']] };
    }),
    G('kana-silap', 2, 'Betulkan khabar kana yang silap', () => {
      const o = pick(SALIM), j = pick(BIL), t = pick(SIFAT_ORANG), [l, p, m] = pick(KANA), s = sebut(o, j), k = temu(j[0] === 'l' ? l : p, s), a = sifatBil(t, j, 'n'), x = sifatBil(t, j);
      return { q: soalan('Perkataan bergaris silap. Pilih yang betul.', `${k} ${s} <u>${x}</u>.`), a, w: beda(a, [sifatBil(t, j, 'n', 'al'), sifatBil(t, LAIN_BIL(j), 'n')]), m: `${sebutMs(o, j)} ${m} ${sifatMs(t, j)}.`, c: [[lbl([k, m, 'nyala'], [s, 'isim'], [x, 'masih marfu\'', 'buang']), `Ada ${A(k)}, jadi khabar tidak boleh marfu'.`], [tukar(x, a), `Tukar kepada manshub. Tandanya ${tandaKes(j, 'n')}.`]] };
    }),
  ],
}, {
  id: 'hal', n: 'Hal dan pengecualian', ar: 'الحَالُ وَالِاسْتِثْنَاءُ', aras: 3, kira: { a1: 8, a2: 6 },
  apa: 'Pulang dengan gembira, semua hadir kecuali seorang',
  kunci: [`Hal menerangkan keadaan semasa kerja dibuat. Ia manshub dan tiada ${A('ال')}.`, 'Hal ikut jantina dan bilangan orangnya.', `Selepas ${A('إِلَّا')} dalam ayat lengkap: manshub.`],
  jerat: `Sifat ikut baris orangnya, tetapi hal sentiasa manshub. ${A('جَاءَ الوَلَدُ المَسْرُورُ')} (sifat), ${A('جَاءَ الوَلَدُ مَسْرُورًا')} (hal).`,
  corak: [[lbl(['رَجَعَ', 'fi\'il'], ['الوَلَدُ', 'orangnya', 'nyala'], ['مَسْرُورًا', 'hal: manshub', 'jadi']), 'Hal'], [lbl(['حَضَرُوا', 'ayat lengkap'], ['إِلَّا', 'kecuali', 'nyala'], ['وَاحِدًا', 'manshub', 'jadi']), 'Pengecualian']],
  kad: [
    P('Bagaimana keadaannya?', '<b>Hal</b> menjawab soalan "bagaimana keadaannya semasa itu?". Contoh: dia pulang <b>dengan gembira</b>.', lbl(['رَجَعَ', 'pulang'], ['الوَلَدُ', 'budak itu'], [hujung('مَسْرُورًا', 2), 'dengan gembira'])),
    P(`Sentiasa manshub, tiada ${A('ال')}`, `Hal sentiasa manshub walaupun orangnya marfu'. Ia juga tidak menerima ${A('ال')}.`, lbl([hujung('الوَلَدُ', 1, 'nyala'), 'marfu\''], [hujung('مَسْرُورًا', 2), 'manshub'])),
    S(`Pilih yang betul.${A(`دَخَلَ المُعَلِّمُ الفَصْلَ ${KOSONG}`, 'besar')}Guru itu masuk ke kelas dengan tersenyum.`, [A('مُبْتَسِمًا'), A('مُبْتَسِمٌ'), A('المُبْتَسِمُ')], 'Hal: manshub dan tiada ال.'),
    P('Ikut jantina dan bilangan', 'Hal meniru orangnya dalam jantina dan bilangan sahaja, bukan barisnya.', jadual(['Orang', 'Hal'], ['الطَّالِبَةُ', W('مَسْرُورَةً')], ['الطَّالِبَانِ', W('مَسْرُورَيْنِ', 2)], ['المُعَلِّمُونَ', W('مَسْرُورِينَ', 2)], ['الطَّالِبَاتُ', W('مَسْرُورَاتٍ')])),
    S(`Pilih yang betul.${A(`رَجَعَ اللَّاعِبُونَ ${KOSONG}`, 'besar')}`, [A('مَسْرُورِينَ'), A('مَسْرُورُونَ'), A('مَسْرُورًا')], 'Ramai lelaki dan manshub: ya dan nun.'),
    P('Beza hal dan sifat', `Sifat ada ${A('ال')} dan ikut baris orangnya. Hal tiada ${A('ال')} dan sentiasa manshub.`, senarai(['رَجَعَ الوَلَدُ المَسْرُورُ', 'Budak yang gembira itu pulang. (sifat)'], ['رَجَعَ الوَلَدُ مَسْرُورًا', 'Budak itu pulang dengan gembira. (hal)'])),
    P('Hal boleh jadi ayat', 'Hal juga boleh berupa ayat selepas waw. Waw itu bermaksud "sambil" atau "dalam keadaan".', senarai(['دَخَلَ المُعَلِّمُ وَهُوَ يَبْتَسِمُ', 'Guru itu masuk sambil tersenyum.'])),
    P(`Pengecualian dengan ${A('إِلَّا')}`, `${A('إِلَّا')} bermaksud "kecuali". Jika ayat di depannya lengkap dan tidak dinafikan, kata selepasnya manshub.`, lbl(['حَضَرَ الطُّلَّابُ', 'para pelajar hadir'], ['إِلَّا', 'kecuali', 'nyala'], [hujung('طَالِبًا', 2), 'seorang pelajar'])),
    S(`Pilih yang betul.${A(`قَرَأْتُ الكِتَابَ إِلَّا ${KOSONG}`, 'besar')}`, [A('صَفْحَةً'), A('صَفْحَةٌ'), A('صَفْحَةٍ')], 'Ayatnya lengkap, jadi kata selepas إِلَّا manshub.'),
  ],
  kamus: [['hal', 'Kata yang menerangkan keadaan semasa kerja dibuat. Manshub.'], ['istithna\'', 'Pengecualian dengan إِلَّا.'], ['mustathna', 'Yang dikecualikan. Disebut selepas إِلَّا.']],
  nota: [
    { h: `Hal: manshub, tiada ${A('ال')}, ikut jantina dan bilangan.`, c: `${A('عَادَتِ الأُمُّ مَسْرُورَةً')}`, g: ['hal-pilih', 'hal-silap', 'hal-cari'] },
    { h: `Ada ${A('ال')}: sifat. Tiada ${A('ال')} dan manshub: hal.`, c: `${A('الطَّالِبُ المُبْتَسِمُ')} sifat. ${A('دَخَلَ الطَّالِبُ مُبْتَسِمًا')} hal.`, g: ['hal-beza'], awas: 1 },
    { h: `Selepas ${A('إِلَّا')} dalam ayat lengkap: manshub.`, c: `${A('نَجَحَ الطُّلَّابُ إِلَّا وَاحِدًا')}`, g: ['hal-kecuali'] },
  ],
  soalan: [
    G('hal-pilih', 1, 'Pilih hal yang betul', () => {
      const o = pick(SALIM), j = pick(BIL), t = pick(KEADAAN), [l, p, x, m] = pick(GERAK), s = sebut(o, j), a = sifatBil(t, j, 'n'), w = beda(a, [sifatBil(t, j), sifatBil(t, j, 'r', 'al'), sifatBil(t, LAIN_BIL(j), 'n')]);
      return { q: soalan('Pilih hal yang betul.', `${temu(j[0] === 'l' ? l : p, s)} ${s} ${x} ${KOSONG}.`), a, w, m: `${sebutMs(o, j)} ${m} ${t.m}.`, c: [[lbl([s, NAMA_BIL[j], 'nyala'], [KOSONG, 'bagaimana?']), 'Tempat kosong menerangkan keadaannya semasa itu. Itulah hal.'], [jadual(null, ['Kes', 'manshub'], ['ال', 'tiada'], ['Siapa', NAMA_BIL[j]]), 'Tiga syarat hal.'], [lbl([s], [hujung(a, j === 'l1' ? 2 : akhirN(j)), `manshub: ${tandaKes(j, 'n')}`]), `Jawapannya ${A(a)}.`]] };
    }),
    G('hal-cari', 1, 'Cari hal dalam ayat', () => {
      const o = pick(SALIM), j = pick(['l1', 'p1', 'lR']), t = pick(KEADAAN), [l, p, x, m] = pick(GERAK), s = sebut(o, j), f = temu(j[0] === 'l' ? l : p, s), a = sifatBil(t, j, 'n');
      return { q: soalan('Perkataan manakah <b>hal</b>?', `${f} ${s} ${x} ${a}.`), a, w: [f, s, x], m: `${sebutMs(o, j)} ${m} ${t.m}.`, c: [[lbl([f, 'fi\'il'], [s, 'pembuat'], [x, ''], [a, 'bagaimana?', 'nyala']), 'Tanya "bagaimana keadaannya?".'], [lbl([a, t.m, 'jadi']), `${A(a)} manshub dan tiada ${A('ال')}. Itulah hal.`]] };
    }),
    G('hal-beza', 2, 'Hal atau sifat', () => {
      const o = pick(SALIM), j = pick(['l1', 'p1']), t = pick([['مُبْتَسِم', 'tersenyum'], ['مَسْرُور', 'gembira'], ['نَشِيط', 'cergas']]), z = { l: t[0], L: t[0], p: t[0] + 'َة', P: t[0] + 'َات' }, [l, p, x, m] = pick(GERAK), s = sebut(o, j), f = temu(j[0] === 'l' ? l : p, s), h = pick([0, 1]), hal = `${f} ${s} ${x} ${sifatBil(z, j, 'n')}`, sf = `${f} ${s} ${sifatBil(z, j, 'r', 'al')} ${x}`, S1 = `${besarkan(o.m)}${j[0] === 'l' ? ' lelaki' : ' perempuan'}`;
      return { q: soalan(`Pilih ayat yang bermaksud: <b>${h ? `${S1} itu ${m} dengan ${t[1]}.` : `${S1} yang ${t[1]} itu ${m}.`}</b>`), a: h ? hal : sf, w: [h ? sf : hal], c: [[lbl([s], [sifatBil(z, j, 'r', 'al'), 'ada ال: sifat', 'nyala']), `"yang ${t[1]}" ialah sifat.`], [lbl([s], [sifatBil(z, j, 'n'), 'manshub, tiada ال: hal', 'nyala']), `"dengan ${t[1]}" ialah hal.`], [A(h ? hal : sf), 'Ini ayat yang dicari.']] };
    }),
    G('hal-kecuali', 2, `Kata selepas إِلَّا`, () => {
      const [d, n, ms] = pick(KECUALI), a = tunggal(n, 'n', 'nun');
      return { q: soalan('Pilih yang betul.', `${d} إِلَّا ${KOSONG}.`), a, w: [tunggal(n, 'r', 'nun'), tunggal(n, 'j', 'nun')], m: ms, c: [[lbl([d, 'ayat lengkap'], ['إِلَّا', 'kecuali', 'nyala'], [KOSONG]), `Ayat sebelum ${A('إِلَّا')} sudah lengkap dan tidak dinafikan.`], [lbl(['إِلَّا'], [hujung(a, a.endsWith('ا') ? 2 : 1), 'manshub']), `Jadi kata selepasnya manshub: ${A(a)}.`]] };
    }),
    G('hal-silap', 2, 'Betulkan hal yang silap', () => {
      const o = pick(SALIM), j = pick(BIL), t = pick(KEADAAN), [l, p, x, m] = pick(GERAK), s = sebut(o, j), a = sifatBil(t, j, 'n'), y = pick([sifatBil(t, j), sifatBil(t, LAIN_BIL(j), 'n')]), w = beda(a, [sifatBil(t, j), sifatBil(t, LAIN_BIL(j), 'n'), sifatBil(t, j, 'r', 'al')]).filter(z => z !== y);
      return { q: soalan('Perkataan bergaris silap. Pilih yang betul.', `${temu(j[0] === 'l' ? l : p, s)} ${s} ${x} <u>${y}</u>.`), a, w, m: `${sebutMs(o, j)} ${m} ${t.m}.`, c: [[lbl([s, NAMA_BIL[j], 'nyala'], [y, 'silap', 'buang']), 'Semak dua perkara: manshub, dan sama jantina serta bilangan.'], [lbl([s], [a, 'betul', 'jadi']), `Bagi ${NAMA_BIL[j]}, bentuk manshub ialah ${A(a)}.`]] };
    }),
  ],
}, {
  id: 'badal', n: 'Badal, ta\'ajjub dan أيّ', ar: 'البَدَلُ وَالتَّعَجُّبُ وَأَيّ', aras: 3, kira: { a2: 4, d: 6 },
  apa: 'Ustaz Ahmad, alangkah cantiknya, dan yang mana',
  kunci: ['Badal meniru baris kata di depannya.', `Ta'ajjub: ${A('مَا أَفْعَلَ')} + kata nama manshub.`, `Kata selepas ${A('أَيّ')} sentiasa majrur.`],
  jerat: `${A('مَا أَجْمَلَ الحَدِيقَةُ')} silap. Kata nama selepas ta'ajjub manshub: ${A('الحَدِيقَةَ')}.`,
  corak: [[lbl([hujung('الأُسْتَاذُ', 1, 'nyala'), 'gelaran'], [hujung('مُحَمَّدٌ'), 'badal: sama kes']), 'Badal'], [lbl(['مَا', ''], [hujung('أَجْمَلَ', 1, 'nyala'), 'fathah'], [hujung('البَيْتَ'), 'manshub']), 'Ta\'ajjub'], [lbl(['أَيُّ', 'yang mana', 'nyala'], [hujung('طَالِبٍ'), 'majrur']), 'Soalan']],
  kad: [
    P('Badal: nama selepas gelaran', '"Ustaz Muhammad": gelaran dahulu, kemudian namanya. Nama itu dipanggil <b>badal</b>, dan ia meniru baris gelaran.', lajur(lbl(['حَضَرَ', ''], [hujung('الأُسْتَاذُ', 1, 'nyala'), 'marfu\''], [hujung('مُحَمَّدٌ'), 'marfu\'']), lbl(['شَكَرْتُ', ''], [hujung('الأُسْتَاذَ', 1, 'nyala'), 'manshub'], [hujung('مُحَمَّدًا', 2), 'manshub']))),
    S(`Pilih yang betul.${A(`سَلَّمْتُ عَلَى الأُسْتَاذِ ${KOSONG}`, 'besar')}`, [A('مُحَمَّدٍ'), A('مُحَمَّدٌ'), A('مُحَمَّدًا')], `${A('الأُسْتَاذِ')} majrur, jadi badalnya pun majrur.`),
    P('Nama yang tidak bertanwin', `Sesetengah nama tidak menerima tanwin, seperti ${A('أَحْمَد')}, ${A('فَاطِمَة')} dan ${A('مَرْيَم')}. Bila majrur pun, barisnya <b>fathah</b>.`, senarai(['حَضَرَ الأُسْتَاذُ أَحْمَدُ', 'marfu\': dhammah'], ['سَلَّمْتُ عَلَى الأُسْتَاذِ أَحْمَدَ', 'majrur: fathah'])),
    P('Alangkah cantiknya!', `Untuk menyatakan kagum, guna ${A('مَا')}, kemudian kata sifat dalam bentuk ${A('أَفْعَلَ')}, kemudian kata nama manshub.`, lbl(['مَا', ''], ['أَجْمَلَ', 'alangkah cantik', 'nyala'], [hujung('الحَدِيقَةَ'), 'taman itu'])),
    P('Bina daripada kata sifat', 'Ambil tiga huruf akar, masukkan ke dalam acuan.', jadual(['Sifat', 'Ta\'ajjub'], ['كَبِيرٌ', 'مَا أَكْبَرَ'], ['وَاسِعٌ', 'مَا أَوْسَعَ'], ['سَهْلٌ', 'مَا أَسْهَلَ'])),
    S(`Pilih yang betul.${A(`مَا أَكْبَرَ ${KOSONG}!`, 'besar')}`, [A('المَسْجِدَ'), A('المَسْجِدُ'), A('المَسْجِدِ')], 'Kata nama selepas ta\'ajjub manshub.'),
    P(`${A('أَيّ')}: yang mana?`, `${A('أَيّ')} ialah mudhaf. Kata nama selepasnya majrur dan bertanwin.`, lbl(['أَيُّ', 'yang mana', 'nyala'], [hujung('كِتَابٍ'), 'buku'])),
    P(`Baris ${A('أَيّ')} sendiri`, `Baris ${A('أَيّ')} ikut tugasnya: pembuat marfu', yang dikenakan manshub, selepas huruf jar majrur.`, senarai(['أَيُّ طَالِبٍ نَجَحَ؟', 'Pelajar mana yang berjaya? (pembuat)'], ['أَيَّ كِتَابٍ قَرَأْتَ؟', 'Buku mana yang anda baca? (yang dibaca)'], ['فِي أَيِّ مَدِينَةٍ تَسْكُنُ؟', 'Di bandar mana anda tinggal?'])),
    S(`Pilih yang betul.${A(`أَيُّ ${KOSONG} حَضَرَ؟`, 'besar')}`, [A('مُعَلِّمٍ'), A('مُعَلِّمٌ'), A('المُعَلِّمُ')], `Selepas ${A('أَيّ')}, kata nama majrur.`),
  ],
  kamus: [['badal', 'Kata yang menggantikan kata di depannya, seperti nama selepas gelaran.'], ['badal muthabiq', 'Badal yang sama sepenuhnya dengan kata di depannya.'], ['ta\'ajjub', 'Ayat kagum: مَا أَفْعَلَ.'], ['mamnu\' minash sharf', 'Nama yang tidak menerima tanwin.']],
  nota: [
    { h: 'Badal sama kes dengan kata di depannya.', c: `${A('زُرْتُ الطَّبِيبَ خَالِدًا')}`, g: ['badal-nama', 'badal-silap'] },
    { h: `Ta'ajjub: ${A('مَا أَفْعَلَ')} + manshub.`, c: `${A('مَا أَوْسَعَ القَاعَةَ!')}`, g: ['ajab-isim', 'ajab-bina'], awas: 1 },
    { h: `Selepas ${A('أَيّ')}: majrur dan tiada ${A('ال')}.`, c: `${A('أَيَّ لُغَةٍ تَتَعَلَّمُ؟')}`, g: ['ayyu-baris', 'ayyu-isim'] },
  ],
  soalan: [
    G('badal-nama', 1, 'Baris nama selepas gelaran', () => {
      const [g, n, dp] = pick(NAMA), pr = g.endsWith('ة'), kes = pick(['r', 'n', 'j']), k = rangka(kes, pr ? 'p1' : 'l1'), G1 = g + { r: 'ُ', n: 'َ', j: 'ِ' }[kes], a = namaKes(n, kes, dp), [, , , ms] = NAMA.find(x => x[1] === n), w = dp ? [n + (kes === 'r' ? 'َ' : 'ُ'), n + (kes === 'r' ? 'ٌ' : kes === 'n' ? 'ٌ' : 'ٍ')] : beda(a, ['r', 'n', 'j'].map(x => namaKes(n, x, 0)));
      return { q: soalan('Pilih baris nama yang betul.', `${temu(k.depan, G1)} ${G1} ${KOSONG} ${k.ekor}.`), a, w, m: msNama(k, kes, ms), c: [[lbl([hujung(G1, 1, 'nyala'), `gelaran: ${NAMA_KES[kes]}`], [KOSONG, 'nama: badal']), `Nama selepas gelaran ialah badal. Ia meniru kes ${A(G1)}.`], [lbl([hujung(a, a.endsWith('ا') ? 2 : 1), NAMA_KES[kes]]), dp ? `${A(n)} tidak bertanwin. Tandanya ${kes === 'r' ? 'dhammah' : 'fathah'}.` : `Jadi ${A(a)}.`]] };
    }),
    G('ajab-isim', 1, `Kata nama selepas ta'ajjub`, () => { const [f, , n, ms] = pick(AJAB); return { q: soalan('Lengkapkan ayat kagum ini.', `مَا ${f}َ ${KOSONG}!`), a: n + 'َ', w: [n + 'ُ', n + 'ِ'], m: ms, c: [[lbl(['مَا'], [f + 'َ', 'kagum', 'nyala'], [KOSONG, 'yang dikagumi']), 'Ini ayat ta\'ajjub.'], [lbl(['مَا'], [f + 'َ'], [hujung(n + 'َ'), 'manshub']), ms]] }; }),
    G('ajab-bina', 2, `Bina ta'ajjub daripada kata sifat`, () => { const [f, s, n, ms] = pick(AJAB), a = f + 'َ'; return { q: soalan(`Bina ayat kagum daripada sifat ${A(tunggal(s, 'r', 'nun'))}.`, `مَا ${KOSONG} ${n}َ!`), a, w: [f + 'ُ', tunggal(s, 'r', 'nun'), tunggal(s, 'n', 'nun')], m: ms, c: [[lbl(['مَا'], ['أَفْعَلَ', 'acuan', 'nyala']), `Acuannya ${A('مَا أَفْعَلَ')}. Hujungnya fathah.`], [tukar(s, a), 'Ambil huruf akar, masukkan ke dalam acuan.'], [lbl(['مَا'], [a, '', 'jadi'], [n + 'َ']), ms]] }; }),
    G('ayyu-isim', 1, `Kata nama selepas أَيّ`, () => { const [d, kes, n, x, ms] = pick(AYYU), a = tunggal(n, 'j', 'nun'); return { q: soalan('Pilih yang betul.', `${d} ${AYY[kes]} ${KOSONG} ${x}؟`.trim()), a, w: [tunggal(n, 'r', 'nun'), tunggal(n, 'j', 'al')], m: ms, c: [[lbl([AYY[kes], 'mudhaf', 'nyala'], [KOSONG, 'mudhaf ilaih']), `${A('أَيّ')} ialah mudhaf. Kata selepasnya majrur.`], [lbl([AYY[kes]], [hujung(a), 'kasratain']), ms]] }; }),
    G('ayyu-baris', 2, `Baris أَيّ dalam soalan`, () => { const [d, kes, n, x, ms, tugas] = pick(AYYU); return { q: soalan(`Pilih baris ${A('أَيّ')} yang betul.`, `${d} ${KOSONG} ${tunggal(n, 'j', 'nun')} ${x}؟`.trim()), a: AYY[kes], w: Object.values(AYY).filter(y => y !== AYY[kes]), m: ms, c: [[lbl(...(d ? [[d, 'huruf jar', 'nyala']] : []), [KOSONG], [tunggal(n, 'j', 'nun')], [x, '', d ? '' : 'nyala']), `Tanya: apakah tugasnya? Di sini: ${tugas}.`], [jadual(null, ['pembuat', 'أَيُّ'], ['yang dikenakan', 'أَيَّ'], ['selepas huruf jar', 'أَيِّ']), `Jadi ${NAMA_KES[kes]}: ${A(AYY[kes])}.`]] }; }),
    G('badal-silap', 2, 'Betulkan nama yang silap', () => {
      const [g, n, , ms] = pick(NAMA.filter(x => !x[2])), kes = pick(['n', 'j']), k = rangka(kes, 'l1'), G1 = g + { n: 'َ', j: 'ِ' }[kes], a = namaKes(n, kes, 0), x = namaKes(n, 'r', 0);
      return { q: soalan('Nama bergaris silap barisnya. Pilih yang betul.', `${temu(k.depan, G1)} ${G1} <u>${x}</u> ${k.ekor}.`), a, w: [namaKes(n, kes === 'n' ? 'j' : 'n', 0), n + (kes === 'n' ? 'َ' : 'ِ')], m: msNama(k, kes, ms), c: [[lbl([hujung(G1, 1, 'nyala'), NAMA_KES[kes]], [x, 'marfu\'', 'buang']), `${SEBAB_KES[kes]}. Namanya mesti sama.`], [lbl([G1], [hujung(a, a.endsWith('ا') ? 2 : 1), NAMA_KES[kes]]), `Tulis ${A(a)}.`]] };
    }),
  ],
}];
