// Bab: karangan rajah 40 patah perkataan dan karangan 120 patah perkataan (Kertas 1 Bahagian Tiga).
import { A, P, S, G, KOSONG, soalan, lbl, jadual, senarai, petik, pick, shuffle, ambil, besarkan } from '../bina.js';
import { RAJAH, KARANGAN, FORMAT, FRASA_KARANGAN, ayatRajah, ayatKarangan } from '../bahan/karangan.js';

const tanpaUrut = s => s.replace(/^(?:أَوَّلًا|ثَانِيًا|ثَالِثًا|رَابِعًا|خَامِسًا)، /, ''), tanpaUrutMs = s => besarkan(s.replace(/^(?:Pertama|Kedua|Ketiga|Keempat|Kelima), /, ''));
// Rajah: tajuk di tengah, empat cabang di sekeliling. ms: tunjuk maksud atau tidak.
export const rajahKarangan = (r, ms = 1) => `<span class="rajah" dir="rtl"><b class="tengah">${A(r.tajuk)}${ms ? `<small dir="ltr">${r.ms}</small>` : ''}</b>${r.cabang.map(([k, m]) => `<span class="cabang">${A(k)}${ms ? `<small dir="ltr">${m}</small>` : ''}</span>`).join('')}</span>`;

// ---------- kembangkan kata kunci ----------
// urutan | pembuat | fi'il | pelengkap | huraian = terjemahan. Pembuat dan fi'il boleh bertukar tempat.
const KEMBANG = `
أَوَّلًا،|الرِّيَاضَةُ|تُقَوِّي|جِسْمَ الإِنْسَانِ|وَتَحْمِيهِ مِنَ الأَمْرَاضِ=Pertama, sukan menguatkan badan manusia dan melindunginya daripada penyakit.
ثَانِيًا،|الطَّالِبُ|يَقْرَأُ|الكُتُبَ المُفِيدَةَ|لِيَزِيدَ عِلْمُهُ=Kedua, pelajar membaca buku yang berfaedah supaya ilmunya bertambah.
ثَالِثًا،|الأُسْرَةُ|تَتَنَاوَلُ|الطَّعَامَ الصِّحِّيَّ|لِتُحَافِظَ عَلَى صِحَّتِهَا=Ketiga, keluarga itu mengambil makanan yang sihat untuk menjaga kesihatannya.
رَابِعًا،|المُتَطَوِّعُ|يُسَاعِدُ|الفُقَرَاءَ|لِأَنَّهُ يُحِبُّ الخَيْرَ=Keempat, sukarelawan membantu orang miskin kerana dia suka akan kebaikan.
أَوَّلًا،|المُشْتَرِي|يَخْتَارُ|المَوْقِعَ المَعْرُوفَ|حَتَّى يَحْفَظَ مَالَهُ=Pertama, pembeli memilih laman yang terkenal supaya wangnya selamat.
ثَانِيًا،|الِابْنُ|يَشْكُرُ|وَالِدَيْهِ|لِأَنَّهُمَا تَعِبَا مِنْ أَجْلِهِ=Kedua, anak berterima kasih kepada ibu bapanya kerana mereka bersusah payah untuknya.
ثَالِثًا،|الطَّالِبُ|يُنَظِّمُ|وَقْتَهُ|حَتَّى يَنْجَحَ فِي الِامْتِحَانِ=Ketiga, pelajar menyusun masanya supaya berjaya dalam peperiksaan.
رَابِعًا،|اللَّاعِبُ|يَحْتَرِمُ|الحَكَمَ|وَلَا يَغْضَبُ عَلَيْهِ=Keempat, pemain menghormati pengadil dan tidak memarahinya.
أَوَّلًا،|المُعَلِّمُ|يُعَلِّمُ|الطُّلَّابَ|وَيُرَبِّيهِمْ عَلَى الأَخْلَاقِ=Pertama, guru mengajar para pelajar dan mendidik akhlak mereka.
ثَانِيًا،|السَّائِحُ|يَزُورُ|المَتَاحِفَ|لِيَعْرِفَ تَارِيخَ البَلَدِ=Kedua, pelancong melawat muzium untuk mengetahui sejarah negara itu.`.trim().split('\n').map(b => { const [k, m] = b.split('='); return { k: k.split('|'), m }; });

// ---------- kata hubung ----------
// [sebelum, kata hubung, selepas, terjemahan ayat, sebab, pilihan salah]
const HUBUNG = [
  ['نَنَامُ مُبَكِّرِينَ', 'لِأَنَّ', 'الجِسْمَ يَحْتَاجُ إِلَى الرَّاحَةِ', 'Kita tidur awal <b>kerana</b> badan memerlukan rehat.', 'Selepas tempat kosong ialah sebabnya', ['وَلَكِنَّ', 'لِذَلِكَ', 'مِثْلَ']],
  ['الجَوُّ حَارٌّ اليَوْمَ،', 'لِذَلِكَ', 'نَشْرَبُ مَاءً كَثِيرًا', 'Cuaca panas hari ini, <b>oleh sebab itu</b> kita minum banyak air.', 'Selepas tempat kosong ialah akibatnya', ['لِأَنَّ', 'مِثْلَ', 'وَلَكِنَّ']],
  ['الدَّرْسُ صَعْبٌ،', 'وَلَكِنَّ', 'الطَّالِبَ لَا يَيْأَسُ', 'Pelajaran itu susah, <b>tetapi</b> pelajar itu tidak berputus asa.', 'Dua bahagian ini berlawanan', ['لِأَنَّ', 'حَتَّى', 'مِثْلَ']],
  ['نَجْتَهِدُ فِي الدِّرَاسَةِ', 'حَتَّى', 'نَنْجَحَ فِي الِامْتِحَانِ', 'Kita bersungguh-sungguh belajar <b>supaya</b> kita berjaya dalam peperiksaan.', 'Selepas tempat kosong ialah tujuannya', ['لِأَنَّ', 'وَلَكِنَّ', 'بِسَبَبِ']],
  ['أُحِبُّ الفَوَاكِهَ', 'مِثْلَ', 'المَوْزِ وَالتُّفَّاحِ', 'Saya suka buah-buahan <b>seperti</b> pisang dan epal.', 'Selepas tempat kosong ialah contohnya', ['لِأَنَّ', 'ثُمَّ', 'لِذَلِكَ']],
  ['قَرَأْتُ الكِتَابَ،', 'ثُمَّ', 'كَتَبْتُ المُلَخَّصَ', 'Saya membaca buku itu, <b>kemudian</b> saya menulis ringkasannya.', 'Dua perbuatan yang berturut-turut', ['لِأَنَّ', 'مِثْلَ', 'بِسَبَبِ']],
  ['تَأَخَّرَ الطَّالِبُ', 'بِسَبَبِ', 'المَطَرِ', 'Pelajar itu lewat <b>disebabkan</b> hujan.', 'Selepas tempat kosong hanya satu kata nama yang majrur', ['لِأَنَّ', 'لِذَلِكَ', 'ثُمَّ']],
  ['الإِنْتَرْنِت مُفِيدٌ', 'إِذَا', 'اسْتَخْدَمْنَاهُ بِحِكْمَةٍ', 'Internet berfaedah <b>jika</b> kita menggunakannya dengan bijak.', 'Selepas tempat kosong ialah syaratnya', ['لِذَلِكَ', 'مِثْلَ', 'وَلَكِنَّ']],
  ['', 'فِي الخِتَامِ،', 'نَرْجُو أَنْ يَنْجَحَ الجَمِيعُ', '<b>Sebagai penutup</b>, kami berharap semua orang berjaya.', 'Ini ayat penutup', ['أَوَّلًا،', 'عَلَى سَبِيلِ المِثَالِ،', 'مِنْ جِهَةٍ أُخْرَى،']],
  ['', 'عَلَى سَبِيلِ المِثَالِ،', 'يَقْرَأُ الطَّالِبُ الأَخْبَارَ فِي الهَاتِفِ', '<b>Sebagai contoh</b>, pelajar membaca berita di telefon.', 'Ayat ini memberi contoh', ['فِي الخِتَامِ،', 'أَوَّلًا،', 'مِنْ جِهَةٍ أُخْرَى،']],
  ['', 'بِالإِضَافَةِ إِلَى ذَلِكَ،', 'الرِّيَاضَةُ تُنَشِّطُ العَقْلَ', '<b>Selain itu</b>, sukan mencergaskan akal.', 'Ayat ini menambah satu lagi isi', ['فِي الخِتَامِ،', 'عَلَى سَبِيلِ المِثَالِ،', 'أَوَّلًا،']],
  ['', 'فِي رَأْيِي،', 'القِرَاءَةُ أَفْضَلُ هِوَايَةٍ', '<b>Pada pendapat saya</b>, membaca ialah hobi yang terbaik.', 'Ayat ini memberi pendapat', ['فِي الخِتَامِ،', 'عَلَى سَبِيلِ المِثَالِ،', 'ثَانِيًا،']],
];
const jumpaHubung = L => { const [d, k, b, ms, sebab, w] = pick(L); return { q: soalan(`Pilih kata hubung yang sesuai.<br>Maksud ayat: ${ms}`, `${d} ${KOSONG} ${b}`.trim()), a: k, w, m: ms.replace(/<\/?b>/g, ''), c: [[lbl(...(d ? [[d]] : []), [k, ms.match(/<b>(.*?)<\/b>/)[1].toLowerCase(), 'jadi'], [b]), `${sebab}.`], [jadual(null, ...w.map(x => [x, MAKSUD_HUBUNG[x]])), 'Ini maksud pilihan yang lain.']] }; };
const MAKSUD_HUBUNG = { 'لِأَنَّ': 'kerana', 'لِذَلِكَ': 'oleh sebab itu', 'وَلَكِنَّ': 'tetapi', 'حَتَّى': 'supaya, sehingga', 'مِثْلَ': 'seperti', 'ثُمَّ': 'kemudian', 'بِسَبَبِ': 'disebabkan', 'فِي الخِتَامِ،': 'sebagai penutup', 'أَوَّلًا،': 'pertama', 'ثَانِيًا،': 'kedua', 'عَلَى سَبِيلِ المِثَالِ،': 'sebagai contoh', 'مِنْ جِهَةٍ أُخْرَى،': 'dari sudut yang lain' };

// ---------- format karangan 120 patah perkataan ----------
// Bahagian yang khas bagi satu format sahaja. JANGAN: bahagian format lain yang boleh juga dianggap betul.
const JANGAN = { surat: 'اِسْمُ الكَاتِبِ وَالتَّارِيخُ', laporan: 'التَّوْقِيعُ' };
const KHAS = { laporan: [2, 3, 5].map(i => FORMAT.laporan.perlu[i]), surat: [0, 2, 6].map(i => FORMAT.surat.perlu[i]), ucapan: [FORMAT.ucapan.perlu[0]], dialog: [FORMAT.dialog.perlu[1]] };
const NAMA_FORMAT = Object.fromEntries(Object.entries(FORMAT).map(([k, f]) => [k, f.n.toLowerCase()]));
// Guna setiap frasa
const GUNA = [
  ['مِنَ المَعْرُوفِ أَنَّ', 'sedia maklum bahawa', 'Membuka karangan'], ['أَكْتُبُ إِلَيْكَ هَذِهِ الرِّسَالَةَ لِأُخْبِرَكَ عَنْ', 'saya menulis surat ini untuk memberitahu kamu tentang', 'Membuka karangan'], ['يَسُرُّنِي أَنْ أَتَكَلَّمَ عَنْ', 'saya gembira untuk bercakap tentang', 'Membuka karangan'],
  ['بِالإِضَافَةِ إِلَى ذَلِكَ', 'selain itu', 'Menambah isi'], ['وَكَذَلِكَ', 'dan begitu juga', 'Menambah isi'],
  ['عَلَى سَبِيلِ المِثَالِ', 'sebagai contoh', 'Memberi contoh'], ['لِأَنَّ', 'kerana', 'Memberi sebab'], ['بِسَبَبِ', 'disebabkan oleh', 'Memberi sebab'], ['فِي رَأْيِي', 'pada pendapat saya', 'Memberi pendapat'],
  ['فِي الخِتَامِ', 'sebagai penutup', 'Menutup karangan'], ['شُكْرًا لَكُمْ عَلَى حُسْنِ الِاسْتِمَاعِ', 'terima kasih kerana sudi mendengar dengan baik', 'Menutup karangan'], ['وَأَنْتَظِرُ رِسَالَتَكَ قَرِيبًا', 'saya menunggu surat kamu tidak lama lagi', 'Menutup karangan'],
];
// [betul, silap, silap, berbaris, maksud, sebab]
const EJAAN = [
  ['إلى المدرسة', 'الى المدرسة', 'إلى المدرسه', 'إِلَى المَدْرَسَةِ', 'ke sekolah', `${A('إِلَى')} ada hamzah di bawah alif, dan ${A('ة')} ada dua titik`],
  ['لأن', 'لان', 'لإن', 'لِأَنَّ', 'kerana', 'hamzahnya di atas alif'],
  ['الاجتهاد', 'الإجتهاد', 'الأجتهاد', 'الِاجْتِهَادُ', 'kesungguhan', 'masdar lima huruf tidak memakai hamzah pada alifnya'],
  ['استخدام الإنترنت', 'إستخدام الإنترنت', 'استخدام الانترنت', 'اِسْتِخْدَامُ الإِنْتَرْنِت', 'penggunaan internet', `${A('اِسْتِخْدَام')} tanpa hamzah, ${A('الإِنْتَرْنِت')} dengan hamzah`],
  ['في رأيي', 'فى رأيي', 'في رايي', 'فِي رَأْيِي', 'pada pendapat saya', `${A('فِي')} berakhir ya bertitik, dan ${A('رَأْي')} ada hamzah`],
  ['أصدقائي', 'اصدقائي', 'أصدقاءي', 'أَصْدِقَائِي', 'kawan-kawan saya', `hamzah akhir duduk atas ${A('ئ')} apabila disambung dengan ya`],
  ['المستشفى', 'المستشفي', 'المستشفا', 'المُسْتَشْفَى', 'hospital', 'bunyi a di hujungnya ditulis dengan alif maqsurah tanpa titik'],
  ['الصحة مهمة', 'الصحه مهمه', 'الصحة مهمه', 'الصِّحَّةُ مُهِمَّةٌ', 'kesihatan itu penting', 'kedua-dua ta marbutah perlu dua titik'],
  ['سؤال', 'سوال', 'سأال', 'سُؤَالٌ', 'soalan', `hamzah duduk atas ${A('ؤ')} kerana ada dhammah sebelumnya`],
  ['يبدأ البرنامج', 'يبدا البرنامج', 'يبدء البرنامج', 'يَبْدَأُ البَرْنَامَجُ', 'program bermula', 'hamzah akhirnya duduk atas alif'],
  ['شكرا جزيلا', 'شكرن جزيلن', 'شكرا جزيلن', 'شُكْرًا جَزِيلًا', 'terima kasih banyak-banyak', 'tanwin fathah ditulis dengan alif, bukan nun'],
  ['هذا كتاب', 'هاذا كتاب', 'هذا كتابن', 'هَذَا كِتَابٌ', 'ini sebuah buku', `bunyi panjang pada ${A('هَذَا')} tidak ditulis dengan alif, dan tanwin tidak ditulis dengan nun`],
  ['لكن', 'لاكن', 'لكين', 'لَكِنْ', 'tetapi', 'bunyi panjang selepas lam tidak ditulis dengan alif'],
  ['أولا', 'اولا', 'أولن', 'أَوَّلًا', 'pertama', 'ada hamzah di atas alif, dan tanwinnya ditulis dengan alif'],
  ['عائلة', 'عايلة', 'عائله', 'عَائِلَةٌ', 'keluarga', `hamzah duduk atas ${A('ئ')}, dan ${A('ة')} ada dua titik`],
  ['أنا أحب القراءة', 'انا احب القراءة', 'أنا أحب القراءه', 'أَنَا أُحِبُّ القِرَاءَةَ', 'saya suka membaca', `${A('أَنَا')} dan ${A('أُحِبُّ')} bermula dengan hamzah`],
];
const URUT = /^(?:أَوَّلًا|ثَانِيًا|ثَالِثًا|رَابِعًا)،/;
function satuBahagian() {
  const J = pick(['Pembuka', 'Isi', 'Penutup']), R = KARANGAN.filter(k => k.format === 'rencana'), K = pick(J === 'Isi' ? R.filter(k => k.teks.some(b => URUT.test(b.ayat[0][0]))) : R);
  return { K, J, ayat: pick(K.teks.filter(b => J === 'Isi' ? URUT.test(b.ayat[0][0]) : b.n.startsWith(J))).ayat[0] };
}

export default [{
  id: 'karang40', n: 'Karangan 40 patah perkataan', ar: 'التَّعْبِيرُ المُوَجَّهُ', aras: 2, kira: { h: 17 }, tetap: '1 karangan berdasarkan rajah, 10 markah',
  apa: 'Kembangkan empat kata kunci dalam rajah menjadi satu perenggan',
  kunci: ['Setiap cabang mesti jadi <b>satu ayat penuh</b> yang ada huraian.', 'Mulakan setiap isi dengan kata urutan: pertama, kedua, ketiga, keempat.', 'Satu ayat pembuka, empat ayat isi, satu ayat penutup.'],
  jerat: 'Jangan salin kata kunci sahaja. Cabang yang tidak dihuraikan tidak mendapat markah isi yang penuh.',
  corak: [[lbl(['تَقْوِيَةُ الجِسْمِ', 'kata kunci'], ['الرِّيَاضَةُ تُقَوِّي الجِسْمَ', 'ayat', 'jadi']), 'Kata kunci menjadi ayat']],
  kad: [
    P('Rupa soalannya', 'Anda diberi satu tajuk dan empat kata kunci. Tulis satu perenggan sekurang-kurangnya 40 patah perkataan yang menggunakan semua kata kunci itu.', rajahKarangan(RAJAH[0])),
    P('Kira-kira enam ayat', 'Satu ayat pembuka, empat ayat isi dan satu ayat penutup. Jika setiap ayat ada tujuh patah perkataan, jumlahnya sudah melebihi 40.', lbl(['المُقَدِّمَةُ', '1 ayat'], ['العَرْضُ', '4 ayat', 'jadi'], ['الخَاتِمَةُ', '1 ayat'])),
    P('Tukar masdar kepada fi\'il', 'Kata kunci biasanya masdar. Tukar masdar itu kepada fi\'il mudhari\', kemudian tambah pembuatnya di depan.', jadual(['Kata kunci', 'Ayat'], ['تَقْوِيَةُ الجِسْمِ', 'الرِّيَاضَةُ تُقَوِّي الجِسْمَ'], ['تَنْظِيمُ الوَقْتِ', 'الطَّالِبُ يُنَظِّمُ وَقْتَهُ'], ['مُسَاعَدَةُ الفُقَرَاءِ', 'نَحْنُ نُسَاعِدُ الفُقَرَاءَ'])),
    S(`Kata kunci ${A('اِحْتِرَامُ المُعَلِّمِ')} (menghormati guru) menjadi ayat yang mana?`, [A('الطَّالِبُ يَحْتَرِمُ المُعَلِّمَ'), A('الطَّالِبُ اِحْتِرَامُ المُعَلِّمِ'), A('المُعَلِّمُ اِحْتِرَامُ')], `Masdar ${A('اِحْتِرَام')} ditukar kepada fi'il ${A('يَحْتَرِمُ')}.`),
    P('Tambah huraian', 'Selepas ayat itu, tambah sebab, tujuan atau kesan. Inilah yang membawa markah isi.', senarai([`الرِّيَاضَةُ تُقَوِّي الجِسْمَ <span class="nyala">وَتَحْمِيهِ مِنَ الأَمْرَاضِ</span>`, 'dan melindunginya daripada penyakit'], [`نَنَامُ مُبَكِّرِينَ <span class="nyala">لِأَنَّ الجِسْمَ يَحْتَاجُ إِلَى الرَّاحَةِ</span>`, 'kerana badan memerlukan rehat'], [`نُنَظِّمُ الوَقْتَ <span class="nyala">حَتَّى نَنْجَحَ</span>`, 'supaya kita berjaya'])),
    P('Kata urutan', 'Empat perkataan ini menyusun karangan anda. Hafal semuanya.', lbl(['أَوَّلًا', 'pertama', 'nyala'], ['ثَانِيًا', 'kedua', 'nyala'], ['ثَالِثًا', 'ketiga', 'nyala'], ['رَابِعًا', 'keempat', 'nyala'])),
    S('Perkataan manakah bermaksud "ketiga"?', [A('ثَالِثًا'), A('ثَانِيًا'), A('رَابِعًا')], `${A('ثَالِثًا')} daripada ${A('ثَلَاثَة')}, iaitu tiga.`),
    P('Sepuluh markah', 'Lapan markah untuk isi: empat cabang, setiap satu ada huraian. Dua markah untuk bahasa.', jadual(['Bahagian', 'Markah'], ['4 cabang dengan huraian', '8'], ['Tatabahasa dan ejaan', '2'])),
    P('Contoh yang lengkap', 'Ketuk mana-mana ayat untuk melihat maksudnya.', petik(ayatRajah(RAJAH[0]))),
  ],
  kamus: [...['أَوَّلًا', 'ثَانِيًا', 'ثَالِثًا', 'رَابِعًا'].map((k, i) => [A(k), `${['Pertama', 'Kedua', 'Ketiga', 'Keempat'][i]}.`]), [A('المُقَدِّمَةُ'), 'Pembuka.'], [A('العَرْضُ'), 'Isi.'], [A('الخَاتِمَةُ'), 'Penutup.'], ...RAJAH.flatMap(r => r.cabang.map(([k, m]) => [A(k), besarkan(m) + '.']))],
  nota: [
    { h: 'Satu pembuka, empat isi, satu penutup.', c: 'Enam ayat, setiap satu kira-kira tujuh patah perkataan.', g: ['karang40-urut', 'karang40-tulis'] },
    { h: 'Tukar masdar kepada fi\'il.', c: `${A('تَنْظِيمُ الوَقْتِ')} menjadi ${A('الطَّالِبُ يُنَظِّمُ وَقْتَهُ')}.`, g: ['karang40-cabang', 'karang40-susun'] },
    { h: 'Tambah sebab, tujuan atau kesan.', c: `${A('لِأَنَّ')} kerana, ${A('حَتَّى')} supaya, ${A('فَـ')} lalu.`, g: ['karang40-hubung', 'karang40-susun', 'karang40-tulis'] },
  ],
  soalan: [
    G('karang40-cabang', 1, 'Ayat yang menghuraikan kata kunci', () => { const r = pick(RAJAH), [z, ...L] = ambil(r.cabang, 4); return { q: `${rajahKarangan(r)}${soalan(`Ayat manakah menghuraikan kata kunci ini? Maksudnya: <b>${z[1]}</b>.`, z[0])}`, a: tanpaUrut(z[2]), w: L.map(x => tanpaUrut(x[2])), m: tanpaUrutMs(z[3]), c: [[lbl([z[0], z[1], 'nyala']), 'Fahami kata kuncinya dahulu.'], [petik([[tanpaUrut(z[2]), tanpaUrutMs(z[3])]]), tanpaUrutMs(z[3])]] }; }),
    G('karang40-hubung', 1, 'Kata hubung', () => jumpaHubung(HUBUNG.slice(0, 8))),
    G('karang40-susun', 2, 'Susun ayat isi', () => { const z = pick(KEMBANG), [u, s, f, o, h] = z.k; return { jenis: 'susun', q: soalan(`Susun jadi satu ayat isi yang lengkap.<br>Maksudnya: <b>${z.m}</b>`), kata: z.k, terima: [[u, f, s, o, h]], m: z.m, c: [[lbl([u, 'urutan', 'nyala']), 'Mulakan dengan kata urutan.'], [lbl([u], [s, 'pembuat', 'nyala'], [f, 'perbuatan'], [o]), 'Kemudian siapa yang membuat, dan apa yang dibuatnya.'], [lbl([u], [s], [f], [o], [h, 'huraian', 'jadi']), 'Akhir sekali huraiannya: sebab, tujuan atau kesan.']] }; }),
    G('karang40-urut', 2, 'Susun karangan', () => { const r = pick(RAJAH), L = [r.buka[0], ...r.cabang.map(c => c[2]), r.tutup[0]], M = Object.fromEntries(ayatRajah(r)); return { jenis: 'susun', panjang: 1, q: soalan(`Susun ayat menjadi karangan yang lengkap.<br>Tajuk: <b>${r.ms}</b>`, r.tajuk), kata: L, kms: M, m: r.ms, c: [[petik([r.buka]), 'Ayat pembuka memperkenalkan tajuk.'], [petik(r.cabang.map(c => [c[2], c[3]])), 'Ikut kata urutan: pertama, kedua, ketiga, keempat.'], [petik([r.tutup]), 'Akhiri dengan ayat penutup.']] }; }),
    G('karang40-tulis', 3, 'Tulis karangan 40 patah perkataan', () => { const r = pick(RAJAH); return { jenis: 'sendiri', panjang: 1, q: `${rajahKarangan(r)}${soalan('Tulis satu perenggan sekurang-kurangnya 40 patah perkataan. Gunakan keempat-empat kata kunci.')}`, contoh: ayatRajah(r).map(a => a[0]).join(' '), karang: ayatRajah(r), ada: [], min: 40, tanda: ['Keempat-empat kata kunci ada dalam karangan saya.', 'Setiap kata kunci dihuraikan dengan sebab, tujuan atau kesan.', 'Ada ayat pembuka dan ayat penutup.', 'Jantina, bilangan dan ejaan sudah disemak.'], m: r.ms, c: [[petik([r.buka]), 'Mulakan dengan satu ayat umum tentang tajuk.'], [petik(r.cabang.map(c => [c[2], c[3]])), 'Satu ayat bagi setiap kata kunci. Perhatikan huraiannya.'], [petik([r.tutup]), 'Tutup dengan harapan, nasihat atau rumusan.']] }; }),
  ],
}, {
  id: 'karang120', n: 'Karangan 120 patah perkataan', ar: 'التَّعْبِيرُ الحُرُّ', aras: 3, kira: { i: 17 }, tetap: 'pilih 1 daripada 4 tajuk, 25 markah',
  apa: 'Rencana, laporan, ucapan, surat dan dialog',
  kunci: ['Pilih tajuk yang <b>perkataannya anda tahu</b>, bukan yang nampak menarik.', 'Lima perenggan, setiap satu kira-kira 25 patah perkataan.', 'Setiap format ada bahagian yang <b>wajib</b>.'],
  jerat: 'Karangan yang pendek dihadkan markah kosa katanya. Contohnya, 40 hingga 49 patah perkataan hanya boleh dapat 7 daripada 10.',
  corak: [[lbl(['المُقَدِّمَةُ', 'pembuka', 'nyala'], ['العَرْضُ', 'tiga isi', 'jadi'], ['الخَاتِمَةُ', 'penutup', 'nyala']), 'Rangka semua karangan']],
  kad: [
    P('Dua puluh lima markah', 'Inilah soalan yang paling banyak markahnya. Kosa kata dan ejaan sahaja bernilai sepuluh.', jadual(['Bahagian', 'Markah'], ['Kosa kata dan ejaan', '10'], ['Tatabahasa', '7'], ['Gaya bahasa', '5'], ['Susunan dan format', '3'])),
    P('Lima perenggan', 'Rancang dahulu sebelum menulis: satu pembuka, tiga isi, satu penutup. 25 patah perkataan setiap perenggan sudah menjadi 125.', lbl(['المُقَدِّمَةُ', 'pembuka'], ['أَوَّلًا', 'isi 1', 'jadi'], ['ثَانِيًا', 'isi 2', 'jadi'], ['ثَالِثًا', 'isi 3', 'jadi'], ['فِي الخِتَامِ', 'penutup'])),
    S('Berapa perenggan yang mudah untuk mencapai 120 patah perkataan?', ['Lima perenggan, 25 patah setiap satu', 'Dua perenggan, 25 patah setiap satu', 'Satu perenggan, 40 patah'], 'Lima kali 25 ialah 125.'),
    P('Rencana', 'Karangan biasa tentang satu tajuk. Ini format yang paling kerap keluar dan paling mudah.', jadual(null, ...FORMAT.rencana.perlu)),
    P('Laporan', 'Menceritakan program yang sudah berlaku. Gunakan fi\'il madhi.', jadual(null, ...FORMAT.laporan.perlu)),
    S('Laporan menggunakan jenis fi\'il yang mana?', [`Madhi, seperti ${A('بَدَأَ البَرْنَامَجُ')}`, `Amr, seperti ${A('اِبْدَأْ')}`], 'Program itu sudah berlaku, jadi gunakan madhi.'),
    P('Ucapan', 'Bercakap kepada hadirin. Panggil mereka sekali-sekala supaya nampak seperti ucapan.', jadual(null, ...FORMAT.ucapan.perlu)),
    P('Surat', 'Ada bahagian yang tetap di atas dan di bawah. Markah susunan hilang jika bahagian ini tertinggal.', jadual(null, ...FORMAT.surat.perlu)),
    S('Bahagian manakah ada dalam surat tetapi tiada dalam rencana?', ['Alamat pengirim', 'Pembuka', 'Penutup'], 'Rencana tidak memerlukan alamat.'),
    P('Dialog', 'Tulis nama penutur di awal setiap baris. Setiap baris menjawab baris sebelumnya.', jadual(null, ...FORMAT.dialog.perlu)),
    P('Frasa siap pakai', 'Hafal satu atau dua frasa bagi setiap tugas. Frasa ini boleh dipakai dalam semua tajuk.', jadual(['Tugas', 'Frasa'], ...FRASA_KARANGAN.map(f => [f.n, f.isi[0][0].replace(/ أَنَّ الصِّحَّةَ مُهِمَّةٌ$/, ' أَنَّ')]))),
    P('Semak sebelum hantar', 'Simpan lima minit terakhir. Semak empat perkara ini: hamzah, dua titik pada ta marbutah, jantina, dan huruf jar.', lbl(['إِلَى', 'hamzah', 'nyala'], ['المَدْرَسَةِ', 'dua titik', 'nyala'], ['كَبِيرَةٌ', 'jantina', 'nyala'], ['فِي', 'huruf jar', 'nyala'])),
  ],
  kamus: [...Object.values(FORMAT).map(f => [A(f.ar), `${f.n}.`]), ...FRASA_KARANGAN.flatMap(f => f.isi.map(([a, m]) => [A(a), besarkan(m) + '.']))],
  nota: [
    { h: 'Lima perenggan: pembuka, tiga isi, penutup.', c: 'Kira-kira 25 patah perkataan setiap satu.', g: ['karang120-bahagian', 'karang120-tulis'] },
    { h: 'Setiap format ada bahagian wajib.', c: 'Surat: alamat, tarikh, penerima, tandatangan. Laporan: tujuan, perjalanan program, nama penulis dan tarikh.', g: ['karang120-format', 'karang120-urut'], awas: 1 },
    { h: 'Frasa yang dihafal menaikkan markah gaya.', c: `${A('فِي الخِتَامِ')}، ${A('عَلَى سَبِيلِ المِثَالِ')}`, g: ['karang120-frasa', 'karang120-hubung'] },
    { h: 'Ejaan bernilai markah.', c: `${A('إِلَى')} ada hamzah. ${A('الِاجْتِهَادُ')} tiada hamzah.`, g: ['karang120-ejaan'], awas: 1 },
  ],
  soalan: [
    G('karang120-bahagian', 1, 'Pembuka, isi atau penutup', () => { const { K, J, ayat } = satuBahagian(); return { q: `${petik([ayat])}${soalan(`Tajuk rencana: <b>${K.ms}</b>. Ayat ini sesuai diletakkan di bahagian mana?`)}`, a: J, w: ['Pembuka', 'Isi', 'Penutup'].filter(x => x !== J), m: ayat[1], c: [[petik([ayat]), ayat[1]], [lbl([ayat[0].split(' ').slice(0, 2).join(' '), J.toLowerCase(), 'jadi']), { Pembuka: 'Ayat ini memperkenalkan tajuk secara umum.', Isi: 'Ada kata urutan, jadi ayat ini memulakan satu isi.', Penutup: `${A('فِي الخِتَامِ')} bermaksud sebagai penutup.` }[J]]] }; }),
    G('karang120-format', 1, 'Bahagian wajib setiap format', () => { const f = pick(Object.keys(KHAS)), z = pick(KHAS[f]), w = shuffle(Object.keys(KHAS).filter(x => x !== f)).map(x => pick(KHAS[x].filter(b => b[0] !== JANGAN[f]))), O = x => `${A(x[0])}<small>${x[1]}</small>`; return { q: soalan(`Bahagian manakah <b>mesti ada</b> dalam ${NAMA_FORMAT[f]}?`, FORMAT[f].ar), a: O(z), w: w.map(O), m: `${FORMAT[f].n}: ${z[1]}`, c: [[jadual(null, ...FORMAT[f].perlu), `Inilah bahagian dalam ${NAMA_FORMAT[f]}.`], [lbl([z[0], z[1], 'jadi']), `${besarkan(z[1])} ada dalam jadual itu.`]] }; }),
    G('karang120-frasa', 1, 'Guna setiap frasa', () => { const z = pick(GUNA), w = shuffle([...new Set(GUNA.map(x => x[2]))].filter(x => x !== z[2])).slice(0, 3); return { q: soalan('Apakah kegunaan frasa ini dalam karangan?', z[0]), a: z[2], w, m: besarkan(z[1]), c: [[lbl([z[0], z[1], 'jadi']), `Faham maksudnya dahulu: ${z[1]}.`], [jadual(null, ...GUNA.filter(x => x[2] === z[2]).slice(0, 4).map(x => [x[0], x[1]])), `Frasa ini sekumpulan dengan frasa untuk ${z[2].toLowerCase()}.`]] }; }),
    G('karang120-hubung', 2, 'Kata hubung karangan', () => jumpaHubung(HUBUNG)),
    G('karang120-ejaan', 2, 'Ejaan yang betul', () => { const [b, x, y, penuh, ms, sebab] = pick(EJAAN); return { q: soalan(`Pilih ejaan yang betul bagi <b>${ms}</b>.`), a: b, w: [x, y], m: besarkan(ms), c: [[lbl([penuh, ms, 'jadi']), `${/^</.test(sebab) ? sebab : besarkan(sebab)}.`], [jadual(null, [x, 'silap'], [y, 'silap']), 'Bandingkan huruf demi huruf.']] }; }),
    G('karang120-urut', 2, 'Susun bahagian karangan', () => { const f = pick(['surat', 'laporan', 'ucapan']), L = FORMAT[f].perlu, k = L.map(x => x[0]); return { jenis: 'susun', q: soalan(`Susun bahagian <b>${NAMA_FORMAT[f]}</b> mengikut urutan dari atas ke bawah.`, FORMAT[f].ar), kata: k, kms: Object.fromEntries(L), terima: f === 'surat' ? [[k[1], k[0], ...k.slice(2)]] : [], m: L.map(x => x[1]).join(', '), c: [[lbl([k[0], L[0][1], 'nyala']), `Bahagian paling atas: ${L[0][1]}.`], [lbl([k.at(-1), L.at(-1)[1], 'nyala']), `Bahagian paling bawah: ${L.at(-1)[1]}.`], [jadual(null, ...L), `Urutan ${NAMA_FORMAT[f]} dari atas ke bawah.`]] }; }),
    G('karang120-tulis', 3, 'Tulis karangan 120 patah perkataan', () => { const k = pick(KARANGAN), L = ayatKarangan(k), wajib = { rencana: 'Ada pembuka, sekurang-kurangnya tiga isi, dan penutup.', laporan: 'Ada tajuk, tujuan, perjalanan program, nama penulis dan tarikh.', ucapan: 'Ada panggilan kepada hadirin, salam, isi dan penutup.', surat: 'Ada alamat, tarikh, penerima, salam dan tandatangan.', dialog: 'Ada nama penutur pada setiap baris, salam dan penutup.' }[k.format]; return { jenis: 'sendiri', panjang: 1, q: soalan(`Tulis <b>${NAMA_FORMAT[k.format]}</b> sekurang-kurangnya 120 patah perkataan.<br>Tajuk: <b>${k.ms}</b>`, k.tajuk), contoh: L.map(a => a[0]).join(' '), karang: L, ada: [], min: 120, tanda: [wajib, 'Setiap isi ada huraian atau contoh.', 'Ada kata urutan dan kata hubung.', 'Hamzah, ta marbutah, jantina dan huruf jar sudah disemak.'], m: k.ms, c: k.teks.map(b => [petik(b.ayat), b.n + '.']) }; }),
  ],
}];
