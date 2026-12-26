// Bina Asas: sembilan pelajaran untuk murid yang bermula daripada kosong.
import { A, P, S, G, KOSONG, soalan, lbl, tukar, lajur, jadual, senarai, pick, shuffle, ambil, BIL, DIRI_BIL, NAMA_BIL, akhirN, NAMA_KES, tandaKes, SEBAB_KES, rangka, temu, sebut, sebutMs, benda, mudhari, madhi, amr, hujung, pangkal, hurufKe, akarNyala, isiWazan, al, tunggal, dua, DIRI, DHAMIR, MAKSUD_DIRI, NAMA_BARIS, belah, besarkan, jamakMs } from '../bina.js';
import { ORANG, SALIM, BENDA, KERJA } from '../kata.js';

const W = (k, n = 1) => A(hujung(k, n));

// ---------- 1. baris ----------
const BUNYI = [
  ['كَتَبَ', 'kataba', 'كُتِبَ', 'كُتُبٌ', 'كَتْبٌ'], ['دَرَسَ', 'darasa', 'دَرَّسَ', 'دَرْسٌ', 'دُرُوسٌ'], ['عَلَّمَ', 'allama', 'عَلِمَ', 'عِلْمٌ', 'عَلَمٌ'], ['كِتَابٌ', 'kitabun', 'كُتَّابٌ', 'كَاتِبٌ', 'كُتُبٌ'],
  ['مُعَلِّمٌ', 'mu\'allimun', 'مَعْلَمٌ', 'مَعْلُومٌ', 'مُعَلَّمٌ'], ['بَيْتٌ', 'baitun', 'بُيُوتٌ', 'بَاتَ', 'بِنْتٌ'], ['وَلَدٌ', 'waladun', 'وَالِدٌ', 'وُلِدَ', 'أَوْلَادٌ'], ['قَلَمٌ', 'qalamun', 'قَلَّمَ', 'أَقْلَامٌ', 'قِلَمٌ'],
  ['شُكْرٌ', 'syukrun', 'شَكَرَ', 'شَاكِرٌ', 'شُكُورٌ'], ['يَكْتُبُ', 'yaktubu', 'يُكْتَبُ', 'تَكْتُبُ', 'يَكْتُبْ'],
];
// ---------- 2. jenis ----------
const HARF = [['فِي', 'di dalam'], ['مِنْ', 'dari'], ['إِلَى', 'ke'], ['عَلَى', 'di atas'], ['عَنْ', 'tentang'], ['هَلْ', 'adakah'], ['لَمْ', 'tidak'], ['لَنْ', 'tidak akan'], ['ثُمَّ', 'kemudian'], ['إِنَّ', 'sesungguhnya'], ['أَوْ', 'atau']];
// ---------- 3. jantina ----------
const TANPA_TA = [['الأُمُّ', 'ibu'], ['البِنْتُ', 'anak perempuan'], ['الأُخْتُ', 'kakak atau adik perempuan'], ['الشَّمْسُ', 'matahari'], ['الأَرْضُ', 'bumi'], ['العَيْنُ', 'mata'], ['اليَدُ', 'tangan'], ['النَّارُ', 'api'], ['النَّفْسُ', 'jiwa']];
const MUDZAKKAR = [['الأَبُ', 'bapa'], ['القَمَرُ', 'bulan'], ['البَحْرُ', 'laut'], ['الجَبَلُ', 'gunung'], ['الشَّارِعُ', 'jalan'], ['الطَّعَامُ', 'makanan'], ['العَمَلُ', 'kerja'], ['الوَقْتُ', 'masa']];
// ---------- 9. akar ----------
const KELUARGA = [
  ['كتب', 'tulis', [['كَاتِبٌ', 'penulis'], ['مَكْتُوبٌ', 'yang ditulis'], ['مَكْتَبٌ', 'pejabat'], ['كِتَابٌ', 'buku'], ['كِتَابَةٌ', 'penulisan']]],
  ['علم', 'tahu, ajar', [['عَالِمٌ', 'orang berilmu'], ['مَعْلُومٌ', 'yang diketahui'], ['مُعَلِّمٌ', 'guru'], ['تَعْلِيمٌ', 'pengajaran'], ['عِلْمٌ', 'ilmu']]],
  ['لعب', 'main', [['لَاعِبٌ', 'pemain'], ['مَلْعَبٌ', 'padang permainan'], ['لُعْبَةٌ', 'permainan'], ['أَلْعَابٌ', 'permainan-permainan']]],
  ['عمل', 'kerja', [['عَامِلٌ', 'pekerja'], ['مَعْمَلٌ', 'bengkel'], ['أَعْمَالٌ', 'kerja-kerja'], ['اِسْتِعْمَالٌ', 'penggunaan']]],
  ['درس', 'belajar', [['مَدْرَسَةٌ', 'sekolah'], ['مُدَرِّسٌ', 'guru'], ['دِرَاسَةٌ', 'pengajian'], ['دُرُوسٌ', 'pelajaran-pelajaran']]],
  ['شرك', 'kongsi, sertai', [['مُشَارِكٌ', 'peserta'], ['شَرِكَةٌ', 'syarikat'], ['اِشْتِرَاكٌ', 'penyertaan'], ['مُشْتَرِكٌ', 'pelanggan']]],
  ['سفر', 'kembara', [['سَفَرٌ', 'perjalanan'], ['مُسَافِرٌ', 'pengembara'], ['سَفِيرٌ', 'duta']]],
  ['نظف', 'bersih', [['نَظِيفٌ', 'bersih'], ['نَظَافَةٌ', 'kebersihan'], ['مُنَظِّفٌ', 'tukang cuci'], ['تَنْظِيفٌ', 'pembersihan']]],
];
const rapat = a => [...a].join(' ');
const WAKTU = [['أَمْسِ', 'semalam', 'madhi'], ['الآنَ', 'sekarang', 'mudhari'], ['غَدًا', 'esok', 'akan']];
const HURUF_KATA = [...'تثدذرزسشصضطظلن'];
const SYAMSI = [['شَمْس', 'matahari'], ['طَالِب', 'pelajar'], ['دَرْس', 'pelajaran'], ['نَجَاح', 'kejayaan'], ['رَجُل', 'lelaki'], ['سَيَّارَة', 'kereta'], ['صَدِيق', 'kawan'], ['ثَوْب', 'baju'], ['تِلْمِيذ', 'murid'], ['زَهْرَة', 'bunga'], ['لُغَة', 'bahasa'], ['ضَيْف', 'tetamu']];
const QAMARI = [['قَمَر', 'bulan'], ['كِتَاب', 'buku'], ['بَيْت', 'rumah'], ['مَدْرَسَة', 'sekolah'], ['وَلَد', 'anak lelaki'], ['بَاب', 'pintu'], ['حَدِيقَة', 'taman'], ['فَصْل', 'bilik darjah'], ['جَامِعَة', 'universiti'], ['عَمَل', 'kerja'], ['خَبَر', 'berita'], ['هَاتِف', 'telefon']];

export default [{
  id: 'baris', n: 'Baris dan bunyi', ar: 'الحَرَكَاتُ', aras: 0,
  apa: 'Fathah, kasrah, dhammah, sukun, shaddah dan tanwin',
  kunci: ['Fathah bunyi a, kasrah bunyi i, dhammah bunyi u.', 'Sukun bermakna huruf itu mati.', 'Tanwin menambah bunyi n di hujung kata nama.'],
  jerat: `Shaddah menukar maksud. ${A('دَرَسَ')} belajar, tetapi ${A('دَرَّسَ')} mengajar.`,
  kad: [
    P('Tiga bunyi pendek', 'Setiap huruf Arab perlukan baris supaya boleh dibunyikan. Ada tiga bunyi pendek sahaja.', lbl(['بَ', 'fathah: ba', 'nyala'], ['بِ', 'kasrah: bi', 'nyala'], ['بُ', 'dhammah: bu', 'nyala'])),
    S(`Bagaimana huruf ini dibaca?${A('كُ', 'besar')}`, ['ku', 'ka', 'ki'], 'Tanda kecil seperti waw di atas huruf ialah dhammah. Bunyinya u.'),
    P('Sukun: huruf mati', 'Bulatan kecil di atas huruf bermakna huruf itu tiada bunyi vokal. Ia bersambung dengan huruf sebelumnya.', lbl(['مِنْ', 'min', 'nyala'], ['بَيْت', 'bait', 'nyala'])),
    P('Shaddah: huruf berganda', 'Tanda seperti huruf w kecil bermakna huruf itu dibaca dua kali.', lbl(['دَرَسَ', 'darasa: belajar'], [hurufKe('دَرَّسَ', 1), 'darrasa: mengajar', ''])),
    S(`Bagaimana perkataan ini dibaca?${A('عَلَّمَ', 'besar')}`, ['allama', 'alima', 'alama'], 'Huruf lam ada shaddah, jadi bunyi l berganda.'),
    P('Tanwin: bunyi n di hujung', 'Tanwin ialah baris berkembar di hujung kata nama. Bunyinya un, an dan in.', lbl([hujung('كِتَابٌ'), 'kitabun'], [hujung('كِتَابًا', 2), 'kitaban'], [hujung('كِتَابٍ'), 'kitabin'])),
    P('Bunyi panjang', 'Alif, waw dan ya memanjangkan bunyi. Kira dua harakat.', lbl([hurufKe('كِتَاب', 2, 'nyala'), 'taa'], [hurufKe('نُور', 1, 'nyala'), 'nuu'], [hurufKe('كَبِير', 2, 'nyala'), 'bii'])),
    S(`Baris apakah pada huruf akhir?${A('مَدْرَسَةٌ', 'besar')}`, ['dhammatain', 'dhammah', 'fathatain'], 'Ada dua dhammah. Bunyinya un.'),
    P('Hamzah mesti ditulis', `Hamzah ialah tanda kecil ${A('ء')} yang duduk di atas atau di bawah alif. Dalam peperiksaan, tertinggal hamzah dikira silap ejaan.`, lbl(['أَحْمَد', 'di atas alif', 'jadi'], ['إِلَى', 'di bawah alif', 'jadi'], ['اِجْتَهَدَ', 'tiada hamzah', ''])),
    S('Yang mana dieja dengan betul?', [A('إِلَى المَدْرَسَةِ'), A('الَى المَدْرَسَةِ')], `Perkataan ${A('إِلَى')} mesti ada hamzah di bawah alif.`),
  ],
  kamus: [['harakat', 'Baris yang memberi bunyi: fathah, kasrah, dhammah.'], ['sukun', 'Tanda huruf mati.'], ['shaddah', 'Tanda huruf berganda.'], ['tanwin', 'Baris berkembar di hujung kata nama. Bunyinya un, an atau in.'], ['hamzah', 'Huruf yang ditulis ء, أ, إ, ؤ atau ئ.']],
  nota: [
    { h: 'Fathah a, kasrah i, dhammah u.', c: `${A('بَ بِ بُ')} dibaca ba, bi, bu.`, g: ['baris-bunyi'] },
    { h: 'Tanwin ada pada kata nama sahaja.', c: `${A('بَيْتٌ')}, ${A('بَيْتًا')}, ${A('بَيْتٍ')}`, g: ['baris-nama'] },
    { h: 'Jangan tinggalkan hamzah.', c: `Tulis ${A('إِنَّ')}, ${A('إِلَى')}, ${A('أَنَا')}. Jangan tulis alif kosong.`, g: ['baris-bunyi'], awas: 1 },
  ],
  soalan: [
    G('baris-bunyi', 1, 'Baca perkataan berbaris', () => { const [a, r, ...w] = pick(BUNYI); return { q: soalan(`Yang mana dibaca <b>${r}</b>?`), a, w, c: [[lbl(['بَ', 'a'], ['بِ', 'i'], ['بُ', 'u']), 'Ingat tiga bunyi pendek ini dahulu.'], [lbl(...belah(a).map(z => [z.h + z.b])), `Pecahkan huruf demi huruf: <b>${r}</b>.`], [lbl([a, r, 'jadi']), `Jawapannya ${A(a)}.`]] }; }),
    G('baris-nama', 1, 'Nama baris di hujung perkataan', () => {
      const b = pick(BENDA), rupa = pick(['al', 'nun']), kes = pick(['r', 'n', 'j']), k = tunggal(b.t, kes, rupa), L = belah(k), z = L.at(-1).h === 'ا' ? L.at(-2) : L.at(-1), a = NAMA_BARIS[z.b.at(-1)];
      return { q: soalan('Baris apakah pada hujung perkataan ini?', k), a, w: shuffle(['fathah', 'kasrah', 'dhammah', 'fathatain', 'kasratain', 'dhammatain'].filter(x => x !== a)).slice(0, 3), c: [[lbl([hujung(k, L.at(-1).h === 'ا' ? 2 : 1, 'nyala')]), 'Tengok hujung perkataan sahaja.'], [lbl(['ـَ', 'fathah'], ['ـِ', 'kasrah'], ['ـُ', 'dhammah']), rupa === 'nun' ? 'Barisnya berkembar, jadi namanya berakhir dengan "tain".' : 'Barisnya satu sahaja, jadi bukan tanwin.'], [lbl([hujung(k, L.at(-1).h === 'ا' ? 2 : 1), a]), `Namanya ${a}.`]] };
    }),
  ],
}, {
  id: 'jenis', n: 'Tiga jenis kata', ar: 'أَقْسَامُ الكَلِمَةِ', aras: 0,
  apa: 'Isim, fi\'il dan harf',
  kunci: ['Isim: kata nama. Boleh terima ال atau tanwin.', 'Fi\'il: kata kerja. Ada masa di dalamnya.', 'Harf: kata penghubung. Maksudnya jelas bila bersambung.'],
  jerat: `Perkataan yang ada ${A('ال')} atau tanwin pasti isim, bukan fi'il.`,
  kad: [
    P('Semua perkataan Arab ada tiga jenis', 'Kenal tiga jenis ini dahulu. Semua peraturan nahu selepas ini bergantung padanya.', jadual(['Jenis', 'Maksud', 'Contoh'], ['isim', 'nama', 'المَسْجِدُ'], ['fi\'il', 'kerja', 'ذَهَبَ'], ['harf', 'penghubung', 'إِلَى'])),
    P('Isim: kata nama', `Nama orang, benda, tempat atau sifat. Tandanya: boleh ada ${A('ال')} di depan atau tanwin di hujung.`, lbl([pangkal('الكِتَابُ', 2), 'ada ال'], [hujung('كِتَابٌ'), 'ada tanwin'])),
    S('Yang mana isim?', [A('المَدْرَسَةُ'), A('يَكْتُبُ'), A('فِي')], `Ada ${A('ال')} di depan. Itu tanda isim.`),
    P('Fi\'il: kata kerja', 'Fi\'il memberitahu perbuatan dan masanya: sudah, sedang, atau suruhan.', lbl(['كَتَبَ', 'sudah menulis'], ['يَكْتُبُ', 'sedang menulis'], ['اُكْتُبْ', 'tulislah'])),
    P('Harf: kata penghubung', 'Harf tidak lengkap maksudnya jika bersendirian. Ia bersambung dengan isim atau fi\'il.', lbl(['فِي', 'di dalam', 'nyala'], ['البَيْتِ', 'rumah'])),
    S(`Mana satu fi'il dalam ayat ini?${A('ذَهَبَ الوَلَدُ إِلَى المَسْجِدِ', 'besar')}`, [A('ذَهَبَ'), A('الوَلَدُ'), A('إِلَى')], `${A('ذَهَبَ')} bermaksud "sudah pergi". Itu perbuatan.`),
    P('Tiga soalan untuk kenal jenisnya', '1. Boleh letak <b>ال</b>? Jika boleh, isim.<br>2. Ada perbuatan dan masa? Fi\'il.<br>3. Bukan kedua-duanya? Harf.'),
  ],
  kamus: [['isim', 'Kata nama: orang, benda, tempat atau sifat.'], ['harf', 'Kata penghubung seperti di, ke, dari.'], ['nahu', 'Ilmu tentang susunan ayat dan baris huruf akhir.'], ['sorof', 'Ilmu tentang perubahan bentuk perkataan.']],
  nota: [
    { h: `Ada ${A('ال')} atau tanwin: isim.`, c: `${A('البَيْتُ')}, ${A('بَيْتٌ')}`, g: ['jenis-teka', 'jenis-cari'] },
    { h: 'Ada perbuatan dan masa: fi\'il.', c: `${A('دَخَلَ')} sudah masuk, ${A('يَدْخُلُ')} sedang masuk`, g: ['jenis-teka', 'jenis-cari'] },
    { h: 'Selain itu: harf.', c: `${A('فِي، مِنْ، إِلَى، عَلَى')}`, g: ['jenis-teka', 'jenis-cari'] },
  ],
  soalan: [
    G('jenis-teka', 1, 'Kenal jenis kata', () => {
      const a = pick(['isim', 'fi\'il', 'harf']), v = pick(KERJA), b = pick(BENDA), h = pick(HARF), rupa = pick(['al', 'nun']);
      const [k, m, sebab] = a === 'isim' ? [tunggal(b.t, 'r', rupa), b.m, rupa === 'al' ? `Ada ${A('ال')} di depan. Itu tanda isim.` : 'Ada tanwin di hujung. Itu tanda isim.'] : a === 'fi\'il' ? [pick([madhi(v, 'huwa'), mudhari(v, 'huwa')]), v.m, `Maksudnya "${v.m}". Ada perbuatan, jadi fi'il.`] : [h[0], h[1], `Maksudnya "${h[1]}". Ia hanya penghubung, jadi harf.`];
      return { q: soalan('Apakah jenis perkataan ini?', k), a, w: ['isim', 'fi\'il', 'harf'].filter(x => x !== a), m: `Maksud: ${m}`, c: [[lbl(['ال', 'di depan: isim'], ['ـٌ', 'tanwin: isim']), 'Cari tanda isim dahulu.'], [lbl([k, m, 'nyala']), sebab], [lbl([k, a, 'jadi']), `Jadi ${A(k)} ialah ${a}.`]] };
    }),
    G('jenis-cari', 1, 'Cari isim, fi\'il atau harf dalam ayat', () => {
      const o = pick(ORANG), j = pick(['l1', 'p1']), v = pick(KERJA.filter(v => !v.r && /^(إِلَى|فِي|مِنَ|عَلَى|عَنِ) ال/.test(v.o[0]))), [h, n] = v.o[0].split(' '), f = mudhari(v, DIRI_BIL[j]), s = sebut(o, j), a = pick(['isim', 'fi\'il', 'harf']);
      const J = { isim: s, 'fi\'il': f, harf: h };
      return { q: soalan(`Pilih <b>${a}</b> dalam ayat ini.`, `${f} ${s} ${v.o[0]}.`), a: J[a], w: Object.keys(J).filter(x => x !== a).map(x => J[x]), m: `${sebutMs(o, j)} ${v.m} ${v.o[1]}.`, c: [[lbl([f, 'perbuatan'], [pangkal(s, 2, 'nyala'), 'ada ال'], [h, 'penghubung'], [pangkal(n, 2, 'nyala'), 'ada ال']), 'Kenal pasti setiap perkataan.'], [lbl([f, 'fi\'il'], [s, 'isim'], [h, 'harf'], [n, 'isim']), 'Labelkan jenisnya.'], [lbl([J[a], a, 'jadi']), `${besarkan(a)} yang dicari ialah ${A(J[a])}.`]] };
    }),
  ],
}, {
  id: 'jantina', n: 'Lelaki dan perempuan', ar: 'المُذَكَّرُ وَالمُؤَنَّثُ', aras: 0,
  apa: 'Setiap kata nama Arab ada jantina',
  kunci: ['Ta marbutah (ة) di hujung biasanya tanda perempuan.', 'Ada perkataan perempuan yang tiada ة. Contoh: matahari, bumi.', 'Benda yang banyak dikira perempuan.'],
  jerat: `${A('الشَّمْسُ')} (matahari) tiada ta marbutah, tetapi dikira perempuan.`,
  kad: [
    P('Benda pun ada jantina', 'Dalam bahasa Arab, meja, pintu dan buku pun dikira lelaki atau perempuan. Ini menentukan bentuk perkataan lain di sekelilingnya.', lbl(['الكِتَابُ', 'buku: lelaki'], [hujung('المَدْرَسَةُ'), 'sekolah: perempuan'])),
    P('Tanda utama: ta marbutah', `Huruf ${A('ة')} di hujung ialah tanda perempuan yang paling biasa.`, jadual(['Lelaki', 'Perempuan'], ['طَالِبٌ', W('طَالِبَةٌ')], ['مُعَلِّمٌ', W('مُعَلِّمَةٌ')], ['مُجْتَهِدٌ', W('مُجْتَهِدَةٌ')])),
    S('Yang mana perempuan?', [A('السَّيَّارَةُ'), A('البَابُ'), A('القَلَمُ')], `Ada ${A('ة')} di hujungnya.`),
    P('Perempuan tanpa tanda', 'Beberapa perkataan dikira perempuan walaupun tiada tanda. Hafal yang kerap digunakan.', senarai(['الأُمُّ وَالبِنْتُ وَالأُخْتُ', 'Memang orang perempuan.'], ['الشَّمْسُ وَالأَرْضُ', 'Matahari dan bumi.'], ['العَيْنُ وَاليَدُ', 'Anggota badan yang berpasangan.'])),
    P('Lelaki yang ada ة', `Nama lelaki seperti ${A('حَمْزَةُ')} dan ${A('أُسَامَةُ')} tetap lelaki. Tengok orangnya, bukan hurufnya.`),
    S(`Adakah perkataan ini lelaki atau perempuan?${A('الشَّمْسُ', 'besar')}`, ['Perempuan', 'Lelaki'], 'Matahari ialah perempuan tanpa tanda. Perlu dihafal.'),
    P('Benda yang banyak', 'Bila benda jadi banyak, ia dikira sebagai <b>seorang perempuan</b>. Peraturan ini kerap keluar dalam peperiksaan.', lbl(['كِتَابٌ', 'sebuah buku: lelaki'], ['كُتُبٌ', 'buku-buku: perempuan', 'nyala'])),
  ],
  kamus: [['ta marbutah', 'Huruf ة di hujung perkataan.'], ['jamak taksir', 'Jamak yang bentuknya berubah dan perlu dihafal.']],
  nota: [
    { h: `${A('ة')} di hujung: perempuan.`, c: `${A('حَدِيقَةٌ')}, ${A('مَكْتَبَةٌ')}`, g: ['jantina-teka', 'jantina-tukar'] },
    { h: 'Hafal perempuan tanpa tanda.', c: `${A('الشَّمْسُ، الأَرْضُ، العَيْنُ، اليَدُ، النَّارُ')}`, g: ['jantina-teka'], awas: 1 },
    { h: 'Benda yang banyak dikira seorang perempuan.', c: `${A('كُتُبٌ مُفِيدَةٌ')}`, g: ['jantina-teka'] },
  ],
  soalan: [
    G('jantina-teka', 1, 'Lelaki atau perempuan', () => {
      const p = pick([0, 1]), [k, m, sebab] = p ? pick([() => { const b = pick(BENDA.filter(b => b.p)); return [benda(b, 0), b.m, `Ada ${A('ة')} di hujung.`]; }, () => [...pick(TANPA_TA), 'Ia perempuan walaupun tiada tanda. Hafalkan.'], () => { const b = pick(BENDA); return [benda(b, 1), jamakMs(b.m), 'Ia benda yang banyak, jadi dikira perempuan.']; }])() : pick([() => { const b = pick(BENDA.filter(b => !b.p)); return [benda(b, 0), b.m, 'Tiada tanda perempuan, dan hanya satu.']; }, () => [...pick(MUDZAKKAR), 'Tiada tanda perempuan.']])();
      return { q: soalan('Perkataan ini lelaki atau perempuan?', k), a: p ? 'Perempuan' : 'Lelaki', w: [p ? 'Lelaki' : 'Perempuan'], m: `Maksud: ${m}`, c: [[lbl([hujung(k, 1, 'nyala'), m]), 'Tengok hujung perkataan, kemudian fikir maksudnya.'], [lbl([k, p ? 'perempuan' : 'lelaki', 'jadi']), sebab]] };
    }),
    G('jantina-tukar', 1, 'Tukar kepada perempuan', () => {
      const o = pick(ORANG.filter(o => o.p === o.l + 'َة')), a = tunggal(o.p, 'r', 'nun');
      return { q: soalan('Tukar perkataan ini kepada bentuk perempuan.', tunggal(o.l, 'r', 'nun')), a, w: [sebut(o, 'pR', 'r', 'nun'), sebut(o, 'l2', 'r', 'nun'), sebut(o, 'lR', 'r', 'nun')], m: `${besarkan(o.m)} perempuan (seorang)`, c: [[lbl([tunggal(o.l, 'r', 'nun'), 'seorang lelaki']), 'Mulakan dengan bentuk lelaki.'], [tukar(tunggal(o.l, 'r', 'nun'), hujung(a)), `Tambah ${A('ة')} di hujung. Huruf sebelumnya diberi fathah.`], [lbl([a, 'seorang perempuan', 'jadi']), `Jawapannya ${A(a)}.`]] };
    }),
  ],
}, {
  id: 'bilangan', n: 'Satu, dua dan ramai', ar: 'المُفْرَدُ وَالمُثَنَّى وَالجَمْعُ', aras: 0,
  apa: 'Bahasa Arab ada bentuk khas untuk dua',
  kunci: ['Dua: tambah ـَانِ.', 'Ramai lelaki: tambah ـُونَ.', 'Ramai perempuan: buang ة, tambah ـَاتٌ.', 'Jamak taksir: hafal.'],
  jerat: `Jamak bagi ${A('طَالِبٌ')} ialah ${A('طُلَّابٌ')}. Bukan semua jamak berakhir dengan waw dan nun.`,
  kad: [
    P('Tiga bilangan', 'Bahasa Melayu ada satu dan banyak. Bahasa Arab ada satu, <b>dua</b>, dan tiga ke atas.', lbl(['مُعَلِّمٌ', 'seorang'], [hujung('مُعَلِّمَانِ', 2), 'dua orang'], [hujung('مُعَلِّمُونَ', 2), 'tiga ke atas'])),
    P('Cara buat dua', `Tambah alif dan nun berbaris kasrah. Jika ada ${A('ة')}, tukar jadi ${A('ت')} dahulu.`, jadual(['Satu', 'Dua'], ['كِتَابٌ', W('كِتَابَانِ', 2)], ['سَيَّارَةٌ', W('سَيَّارَتَانِ', 3)])),
    S(`Apakah bentuk dua bagi perkataan ini?${A('بَيْتٌ', 'besar')}`, [A('بَيْتَانِ'), A('بُيُوتٌ'), A('بَيْتَاتٌ')], 'Tambah alif dan nun di hujung.'),
    P('Ramai lelaki', 'Untuk orang lelaki, tambah waw dan nun berbaris fathah. Biasanya untuk pekerjaan dan sifat.', jadual(['Seorang', 'Ramai'], ['مُهَنْدِسٌ', W('مُهَنْدِسُونَ', 2)], ['مُجْتَهِدٌ', W('مُجْتَهِدُونَ', 2)])),
    P('Ramai perempuan', `Buang ${A('ة')}, kemudian tambah alif dan ta.`, jadual(['Seorang', 'Ramai'], ['مُعَلِّمَةٌ', W('مُعَلِّمَاتٌ', 2)], ['طَالِبَةٌ', W('طَالِبَاتٌ', 2)])),
    S(`Pilih jamak yang betul.${A('مُمَرِّضَةٌ', 'besar')}`, [A('مُمَرِّضَاتٌ'), A('مُمَرِّضُونَ'), A('مُمَرِّضَتَانِ')], 'Seorang jururawat perempuan jadi ramai: berakhir dengan alif dan ta.'),
    P('Jamak yang dihafal', 'Banyak perkataan bertukar bentuk di dalam. Ini dipanggil jamak taksir. Hafal sedikit demi sedikit.', jadual(['Satu', 'Banyak'], ['كِتَابٌ', 'كُتُبٌ'], ['وَلَدٌ', 'أَوْلَادٌ'], ['طَالِبٌ', 'طُلَّابٌ'], ['مَدْرَسَةٌ', 'مَدَارِسُ'])),
    P('Dua hujung untuk satu bilangan', 'Hujung dua dan ramai ada dua rupa. Rupa kedua digunakan bila kata nama itu manshub atau majrur. Pelajaran 8 menerangkan sebabnya.', jadual(['', 'Marfu\'', 'Manshub, majrur'], ['dua', 'ـَانِ', 'ـَيْنِ'], ['ramai', 'ـُونَ', 'ـِينَ'])),
  ],
  kamus: [['mutsanna', 'Bentuk untuk dua.'], ['jamak mudzakkar salim', 'Jamak lelaki berakhir ونَ atau ينَ.'], ['jamak mu\'annats salim', 'Jamak perempuan berakhir ات.']],
  nota: [
    { h: 'Dua: alif dan nun.', c: `${A('طَالِبَانِ')}, ${A('طَالِبَتَانِ')}`, g: ['bilangan-dua', 'bilangan-teka'] },
    { h: 'Ramai lelaki: waw dan nun. Ramai perempuan: alif dan ta.', c: `${A('مُعَلِّمُونَ')}, ${A('مُعَلِّمَاتٌ')}`, g: ['bilangan-teka', 'bilangan-ramai'] },
    { h: 'Jamak taksir mesti dihafal.', c: `${A('بَيْتٌ')} jadi ${A('بُيُوتٌ')}`, g: ['bilangan-ramai'], awas: 1 },
  ],
  soalan: [
    G('bilangan-dua', 1, 'Tukar kepada dua', () => { const b = pick(BENDA), s = tunggal(b.t, 'r', 'nun'), a = dua(b.t, 'r', 'nun'); return { q: soalan('Apakah bentuk <b>dua</b> bagi perkataan ini?', s), a, w: [benda(b, 1, 'r', 'nun'), b.p ? b.t.slice(0, -1).replace(/\u064e$/, '') + '\u064eانِ' : b.t + 'ُونَ'], m: `Dua ${b.m}`, c: [[lbl([s, 'satu']), b.p ? `Perkataan ini berakhir dengan ${A('ة')}. Tukar jadi ${A('ت')} dahulu.` : 'Ambil perkataan ini tanpa tanwin.'], [tukar(s, hujung(a, b.p ? 3 : 2)), 'Tambah alif dan nun berbaris kasrah.'], [lbl([a, 'dua ' + b.m, 'jadi']), `Jawapannya ${A(a)}.`]] }; }),
    G('bilangan-ramai', 1, 'Pilih jamak yang betul', () => {
      const t = pick([0, 1]), o = pick(ORANG), b = pick(BENDA), g = pick(['l', 'p']), s = t ? sebut(o, g + '1', 'r', 'nun') : tunggal(b.t, 'r', 'nun'), a = t ? sebut(o, g + 'R', 'r', 'nun') : benda(b, 1, 'r', 'nun');
      const lain = shuffle(BENDA.filter(x => x !== b)).slice(0, 2).map(x => benda(x, 1, 'r', 'nun'));
      return { q: soalan('Pilih <b>jamak</b> bagi perkataan ini.', s), a, w: t ? [sebut(o, (g === 'l' ? 'p' : 'l') + 'R', 'r', 'nun'), sebut(o, g + '2', 'r', 'nun')] : [dua(b.t, 'r', 'nun'), ...lain], m: t ? sebutMs(o, g + 'R').replace(' itu', '') : besarkan(jamakMs(b.m)), c: [[lbl([s, t ? NAMA_BIL[g + '1'] : 'satu', 'nyala']), t ? `Ini ${NAMA_BIL[g + '1']}.` : 'Ini nama benda. Kebanyakannya jamak taksir yang perlu dihafal.'], [tukar(s, a), t ? (g === 'p' ? 'Ramai perempuan: berakhir dengan alif dan ta.' : o.salim ? 'Ramai lelaki: berakhir dengan waw dan nun.' : 'Perkataan ini ada jamak taksir. Hafalkan.') : `Jamaknya ${A(a)}. Baca kedua-duanya tiga kali.`]] };
    }),
    G('bilangan-teka', 1, 'Berapa orang?', () => { const o = pick(SALIM), j = pick(BIL), kes = pick(['r', 'n']), k = sebut(o, j, kes), n = { 1: 'Seorang', 2: 'Dua orang', R: 'Tiga orang atau lebih' }; return { q: soalan('Berapa orang yang dimaksudkan?', k), a: n[j[1]], w: Object.values(n).filter(x => x !== n[j[1]]), m: sebutMs(o, j), c: [[lbl([hujung(k, akhirN(j), 'nyala')]), 'Tengok hujung perkataan.'], [jadual(null, ['ـَانِ، ـَيْنِ', 'dua'], ['ـُونَ، ـِينَ', 'ramai lelaki'], ['ـَاتُ، ـَاتِ', 'ramai perempuan']), 'Padankan hujungnya dengan jadual.'], [lbl([hujung(k, akhirN(j)), NAMA_BIL[j]]), `${A(k)}: ${NAMA_BIL[j]}.`]] }; }),
  ],
}, {
  id: 'al', n: 'ال dan tanwin', ar: 'المَعْرِفَةُ وَالنَّكِرَةُ', aras: 0,
  apa: 'Sesuatu yang umum dan sesuatu yang khusus',
  kunci: [`Umum: tanwin. Khusus: ${A('ال')}.`, `${A('ال')} dan tanwin tidak boleh bersama.`, 'Huruf syamsiyah: lam tidak dibaca, huruf selepasnya berganda.'],
  jerat: `${A('الكِتَابٌ')} silap. Bila ada ${A('ال')}, tanwin hilang: ${A('الكِتَابُ')}.`,
  kad: [
    P('Umum atau khusus', `Tanwin bermaksud "sebuah" atau "seorang" yang belum ditentukan. ${A('ال')} bermaksud yang sudah diketahui, seperti "itu".`, lbl([hujung('بَيْتٌ'), 'sebuah rumah'], [pangkal('البَيْتُ', 2), 'rumah itu'])),
    P('Tidak boleh bersama', `Bila ${A('ال')} masuk, tanwin mesti keluar. Dua dhammah jadi satu.`, tukar('كِتَابٌ', pangkal('الكِتَابُ', 2))),
    S('Yang mana ditulis dengan betul?', [A('المَسْجِدُ'), A('المَسْجِدٌ')], `Ada ${A('ال')}, jadi tidak boleh ada tanwin.`),
    P('Lam yang dibaca', `Bagi separuh huruf, lam pada ${A('ال')} dibaca jelas. Ini dipanggil <b>qamariyah</b>.`, lbl(['القَمَرُ', 'al-qamaru'], ['البَيْتُ', 'al-baitu'])),
    P('Lam yang senyap', 'Bagi separuh lagi, lam ditulis tetapi tidak dibaca. Huruf selepasnya diberi shaddah. Ini dipanggil <b>syamsiyah</b>.', lbl([hurufKe('الشَّمْسُ', 2), 'asy-syamsu'], [hurufKe('الطَّالِبُ', 2), 'ath-thalibu'])),
    P('Empat belas huruf syamsiyah', 'Hafal sebutannya: lidah hampir menyentuh gigi depan untuk semua huruf ini.', A(HURUF_KATA.join(' '), 'besar')),
    S('Yang mana dibaca tanpa bunyi lam?', [A('الدَّرْسُ'), A('الكِتَابُ')], 'Dal ialah huruf syamsiyah. Baca ad-darsu.'),
  ],
  kamus: [['nakirah', 'Kata nama umum. Biasanya bertanwin.'], ['ma\'rifah', 'Kata nama khusus. Contoh: ada ال, nama orang, kata ganti.'], ['syamsiyah', 'Huruf yang membuat lam pada ال senyap.'], ['qamariyah', 'Huruf yang membuat lam pada ال dibaca.']],
  nota: [
    { h: `${A('ال')} dan tanwin tidak pernah bersama.`, c: `${A('بَيْتٌ')} atau ${A('البَيْتُ')}`, g: ['al-tanwin'], awas: 1 },
    { h: 'Syamsiyah: letak shaddah pada huruf selepas lam.', c: `${A('السَّيَّارَةُ')}, ${A('النَّجَاحُ')}`, g: ['al-syamsi'] },
    { h: 'Qamariyah: lam dibaca, tiada shaddah.', c: `${A('المَدْرَسَةُ')}, ${A('القَلَمُ')}`, g: ['al-syamsi'] },
  ],
  soalan: [
    G('al-tanwin', 1, 'Tambah atau buang ال', () => {
      const b = pick(BENDA), kes = pick(['r', 'n', 'j']), [u, k] = [tunggal(b.t, kes, 'nun'), tunggal(b.t, kes, 'al')], kpd = pick([0, 1]), silap = al(b.t) + { r: '\u064c', n: '\u064b', j: '\u064d' }[kes], tiada = b.t + { r: '\u064f', n: '\u064e', j: '\u0650' }[kes];
      return { q: soalan(kpd ? `Jadikan perkataan ini khusus (tambah ${A('ال')}).` : `Jadikan perkataan ini umum (buang ${A('ال')}).`, kpd ? u : k), a: kpd ? k : u, w: kpd ? [silap, tiada] : [silap, tiada], m: kpd ? `${besarkan(b.m)} itu` : `Sebuah ${b.m}`, c: [[lbl([u, 'umum: tanwin'], [k, 'khusus: ال']), `Tanwin untuk umum, ${A('ال')} untuk khusus. Pilih satu sahaja.`], [tukar(kpd ? u : k, kpd ? k : u), kpd ? `Tambah ${A('ال')}, kemudian tukar baris berkembar jadi satu.` : `Buang ${A('ال')}, kemudian tukar baris jadi berkembar${kes === 'n' && !b.p ? '. Tambah alif di hujung' : ''}.`]] };
    }),
    G('al-syamsi', 1, 'Huruf syamsiyah atau qamariyah', () => {
      const s = pick([0, 1]), [k, m] = pick(s ? SYAMSI : QAMARI), a = al(k) + '\u064f', w = shuffle(s ? QAMARI : SYAMSI).slice(0, 2).map(x => al(x[0]) + '\u064f');
      return { q: soalan(s ? `Pilih perkataan yang <b>lam-nya tidak dibaca</b> (syamsiyah).` : `Pilih perkataan yang <b>lam-nya dibaca</b> (qamariyah).`), a, w, m: `Maksud: ${m} itu`, c: [[A(HURUF_KATA.join(' ')), 'Ini huruf syamsiyah. Huruf lain semuanya qamariyah.'], [lbl([hurufKe(a, 2), 'huruf selepas lam']), s ? 'Huruf selepas lam ada shaddah, jadi lam senyap.' : 'Huruf selepas lam tiada shaddah, jadi lam dibaca.'], [lbl([a, m + ' itu', 'jadi']), `Jawapannya ${A(a)}.`]] };
    }),
  ],
}, {
  id: 'diri', n: 'Kata ganti diri', ar: 'الضَّمَائِرُ', aras: 0,
  apa: 'Dia, mereka, anda, saya dan kami',
  kunci: [`Dia: ${A('هُوَ')} lelaki, ${A('هِيَ')} perempuan.`, `Mereka: ${A('هُمْ')} lelaki, ${A('هُنَّ')} perempuan, ${A('هُمَا')} dua orang.`, `Saya: ${A('أَنَا')}. Kami atau kita: ${A('نَحْنُ')}.`],
  jerat: `${A('هُمْ')} untuk ramai lelaki, ${A('هُمَا')} untuk dua orang. Alif di hujung memberitahu dua.`,
  kad: [
    P('Orang yang diceritakan', '"Dia" dalam bahasa Melayu ada satu. Dalam bahasa Arab ada dua: lelaki dan perempuan.', jadual(['', 'Lelaki', 'Perempuan'], ['seorang', 'هُوَ', 'هِيَ'], ['dua orang', 'هُمَا', 'هُمَا'], ['ramai', 'هُمْ', 'هُنَّ'])),
    S('Pilih kata ganti untuk Fatimah.', [A('هِيَ'), A('هُوَ'), A('هُنَّ')], 'Fatimah seorang perempuan.'),
    P('Orang yang diajak bercakap', 'Semuanya bermaksud "anda". Pilih ikut jantina dan bilangan orang di hadapan anda.', jadual(['', 'Lelaki', 'Perempuan'], ['seorang', 'أَنْتَ', 'أَنْتِ'], ['dua orang', 'أَنْتُمَا', 'أَنْتُمَا'], ['ramai', 'أَنْتُمْ', 'أَنْتُنَّ'])),
    P('Orang yang bercakap', 'Yang ini mudah. Tiada beza lelaki dan perempuan.', lbl(['أَنَا', 'saya', 'jadi'], ['نَحْنُ', 'kami, kita', 'jadi'])),
    S('Anda bercakap dengan ramai pelajar lelaki. Pilih kata gantinya.', [A('أَنْتُمْ'), A('أَنْتَ'), A('هُمْ')], 'Mereka diajak bercakap, jadi "anda semua".'),
    P('Untuk benda juga', 'Benda lelaki guna <b>هُوَ</b>, benda perempuan guna <b>هِيَ</b>. Benda yang banyak pun guna <b>هِيَ</b>.', senarai(['أَيْنَ الكِتَابُ؟ هُوَ عَلَى المَكْتَبِ.', 'Di mana buku itu? Ia di atas meja.'], ['أَيْنَ الكُتُبُ؟ هِيَ فِي الحَقِيبَةِ.', 'Di mana buku-buku itu? Ia di dalam beg.'])),
  ],
  kamus: [['dhamir', 'Kata ganti diri.'], ['ghaib', 'Orang yang diceritakan: dia, mereka.'], ['mukhatab', 'Orang yang diajak bercakap: anda.'], ['mutakallim', 'Orang yang bercakap: saya, kami.']],
  nota: [
    { h: 'Empat belas kata ganti diri.', c: `${A('هُوَ هُمَا هُمْ، هِيَ هُمَا هُنَّ')}<br>${A('أَنْتَ أَنْتُمَا أَنْتُمْ، أَنْتِ أَنْتُمَا أَنْتُنَّ')}<br>${A('أَنَا نَحْنُ')}`, g: ['diri-maksud', 'diri-orang'] },
    { h: 'Benda yang banyak: هِيَ.', c: `${A('الكُتُبُ هِيَ')} bukan ${A('هُمْ')}`, g: ['diri-orang'], awas: 1 },
  ],
  soalan: [
    G('diri-maksud', 1, 'Maksud kata ganti diri', () => { const d = pick(DIRI.filter(d => !/P$/.test(d))), k = DHAMIR[d], m = MAKSUD_DIRI[d].replace(' (lelaki)', ''), w = shuffle(DIRI.filter(x => DHAMIR[x] !== k)).slice(0, 3).map(x => MAKSUD_DIRI[x]); return { q: soalan('Apakah maksud kata ganti ini?', k), a: m, w, c: [[jadual(null, ['هُوَ، هُمَا، هُمْ', 'dia, mereka (lelaki)'], ['هِيَ، هُمَا، هُنَّ', 'dia, mereka (perempuan)'], ['أَنْتَ، أَنْتِ، أَنْتُمَا، أَنْتُمْ، أَنْتُنَّ', 'anda'], ['أَنَا، نَحْنُ', 'saya, kami']), 'Cari barisnya dalam jadual.'], [lbl([k, m, 'jadi']), `${A(k)} bermaksud ${m}.`]] }; }),
    G('diri-orang', 1, 'Ganti nama dengan kata ganti', () => {
      const t = pick([0, 1]), o = pick(ORANG), j = pick(BIL), b = pick(BENDA), r = pick([0, 1]), s = t ? sebut(o, j) : benda(b, r), d = t ? DIRI_BIL[j] : r || b.p ? 'hiya' : 'huwa', a = DHAMIR[d], w = shuffle(['هُوَ', 'هِيَ', 'هُمَا', 'هُمْ', 'هُنَّ'].filter(x => x !== a && !(t && j === 'lR' && x === 'هِيَ'))).slice(0, 3);
      const apa = t ? NAMA_BIL[j] : r ? 'benda yang banyak' : b.p ? 'satu benda (perempuan)' : 'satu benda (lelaki)';
      return { q: soalan('Pilih kata ganti yang sesuai.', s), a, w, m: t ? sebutMs(o, j) : `${besarkan(r ? jamakMs(b.m) : b.m)} itu`, c: [[lbl([s, apa, 'nyala']), `Kenal dahulu: ${apa}.`], [lbl([s, apa], [a, 'kata ganti', 'jadi']), !t && r ? `Benda yang banyak dikira seorang perempuan, jadi ${A(a)}.` : `Kata gantinya ${A(a)}.`]] };
    }),
  ],
}, {
  id: 'tiga', n: 'Tiga jenis fi\'il', ar: 'المَاضِي وَالمُضَارِعُ وَالأَمْرُ', aras: 0,
  apa: 'Sudah, sedang atau akan, dan suruhan',
  kunci: ['Madhi: sudah berlaku.', 'Mudhari\': sedang atau akan. Bermula dengan أ، ن، ي، ت.', 'Amr: suruhan.'],
  jerat: `Ta di hujung ialah madhi (${A('كَتَبَتْ')}). Ta di depan ialah mudhari' (${A('تَكْتُبُ')}).`,
  kad: [
    P('Satu kerja, tiga masa', 'Fi\'il berubah bentuk mengikut masa.', jadual(['Masa', 'Fi\'il', 'Maksud'], ['madhi', 'كَتَبَ', 'sudah menulis'], ['mudhari\'', 'يَكْتُبُ', 'sedang atau akan menulis'], ['amr', 'اُكْتُبْ', 'tulislah'])),
    P('Kenal mudhari\' dari depan', `Fi'il mudhari' mesti bermula dengan salah satu daripada empat huruf: ${A('أ، ن، ي، ت')}.`, lbl([pangkal('أَكْتُبُ'), 'saya'], [pangkal('نَكْتُبُ'), 'kami'], [pangkal('يَكْتُبُ'), 'dia (lelaki)'], [pangkal('تَكْتُبُ'), 'anda, dia (perempuan)'])),
    S('Yang mana fi\'il mudhari\'?', [A('يَجْلِسُ'), A('جَلَسَ'), A('اِجْلِسْ')], 'Bermula dengan ya. Maksudnya sedang duduk.'),
    P('Madhi: ubah hujungnya', 'Untuk kerja yang sudah berlaku, hujung fi\'il memberitahu siapa pembuatnya.', jadual(['Siapa', 'Madhi'], ['هُوَ', 'كَتَبَ'], ['هِيَ', W('كَتَبَتْ')], ['هُمْ', W('كَتَبُوا', 2)], ['أَنْتَ', W('كَتَبْتَ')], ['أَنَا', W('كَتَبْتُ')], ['نَحْنُ', W('كَتَبْنَا', 2)])),
    S(`Siapa yang menulis?${A('كَتَبْتُ الرِّسَالَةَ', 'besar')}`, ['Saya', 'Dia', 'Anda'], `Hujungnya ${A('تُ')}, iaitu saya.`),
    P('Mudhari\': ubah depan dan hujung', 'Huruf depan memberitahu orangnya, dan hujung memberitahu bilangannya.', jadual(['Siapa', 'Mudhari\''], ['هُوَ', 'يَكْتُبُ'], ['هُمْ', 'يَكْتُبُونَ'], ['هُنَّ', 'يَكْتُبْنَ'], ['أَنْتِ', 'تَكْتُبِينَ'], ['أَنَا', 'أَكْتُبُ'], ['نَحْنُ', 'نَكْتُبُ'])),
    P('Tanda masa akan datang', `Untuk "akan", tambah ${A('سَـ')} atau ${A('سَوْفَ')} di depan mudhari'.`, lbl([pangkal('سَيَذْهَبُ'), 'dia akan pergi'], ['سَوْفَ يَذْهَبُ', 'dia akan pergi'])),
    P('Amr: suruhan', 'Hujung fi\'il amr bersukun untuk seorang lelaki.', lbl([hujung('اِجْلِسْ'), 'duduklah'], [hujung('اِفْتَحْ'), 'bukalah'])),
  ],
  kamus: [['madhi', 'Fi\'il untuk kerja yang sudah berlaku.'], ['mudhari\'', 'Fi\'il untuk kerja yang sedang atau akan berlaku.'], ['amr', 'Fi\'il suruhan.'], ['tasrif', 'Perubahan bentuk fi\'il ikut pembuat dan masa.']],
  nota: [
    { h: 'Mudhari\' bermula dengan أ، ن، ي، ت.', c: `${A('أَذْهَبُ، نَذْهَبُ، يَذْهَبُ، تَذْهَبُ')}`, g: ['tiga-masa', 'tiga-mudhari'] },
    { h: 'Hujung madhi memberitahu pembuat.', c: `${A('ذَهَبْتُ')} saya, ${A('ذَهَبْتَ')} anda, ${A('ذَهَبَتْ')} dia (perempuan)`, g: ['tiga-madhi'] },
    { h: 'Jangan keliru tiga ta di hujung.', c: `${A('تُ')} saya, ${A('تَ')} anda lelaki, ${A('تِ')} anda perempuan`, g: ['tiga-madhi'], awas: 1 },
  ],
  soalan: [
    G('tiga-masa', 1, 'Madhi, mudhari\' atau amr', () => { const v = pick(KERJA.filter(v => !v.r)), a = pick(['madhi', 'mudhari\'', 'amr']), k = a === 'madhi' ? v.k : a === 'amr' ? amr(v, 'anta') : v.y, h = { madhi: `sudah ${v.m}`, 'mudhari\'': `sedang ${v.m}`, amr: `suruhan: ${v.m}` }[a]; return { q: soalan('Apakah jenis fi\'il ini?', k), a, w: ['madhi', 'mudhari\'', 'amr'].filter(x => x !== a), m: besarkan(h), c: [[lbl([v.k, 'madhi'], [v.y, 'mudhari\''], [amr(v, 'anta'), 'amr']), 'Bandingkan tiga bentuk bagi kerja ini.'], [lbl([a === 'mudhari\'' ? pangkal(k) : hujung(k), a]), { madhi: 'Hujungnya fathah dan tiada huruf mudhari\' di depan.', 'mudhari\'': 'Bermula dengan ya dan hujungnya dhammah.', amr: 'Hujungnya sukun dan tiada huruf mudhari\' di depan.' }[a]]] }; }),
    G('tiga-madhi', 2, 'Tasrif fi\'il madhi', () => { const v = pick(KERJA.filter(v => !v.r)), d = pick(DIRI), a = madhi(v, d), w = ambil(DIRI.filter(x => madhi(v, x) !== a), 3, x => madhi(v, x)).map(x => madhi(v, x)); return { q: soalan(`Pilih fi'il madhi untuk ${A(DHAMIR[d])}${/[LP]$/.test(d) ? ` (${/P$/.test(d) ? 'perempuan' : 'lelaki'})` : ''}.`, v.k), a, w, m: `${besarkan(MAKSUD_DIRI[d])} sudah ${v.m}.`, c: [[lbl([DHAMIR[d], MAKSUD_DIRI[d], 'nyala']), 'Kenal dahulu siapa pembuatnya.'], [jadual(null, ['هُوَ ـَ', 'هِيَ ـَتْ'], ['هُمْ ـُوا', 'هُنَّ ـْنَ'], ['أَنْتَ ـْتَ', 'أَنْتِ ـْتِ'], ['أَنَا ـْتُ', 'نَحْنُ ـْنَا']), 'Ingat hujung setiap satu.'], [tukar(v.k, a), `Jawapannya ${A(a)}.`]] }; }),
    G('tiga-mudhari', 2, 'Tasrif fi\'il mudhari\'', () => { const v = pick(KERJA.filter(v => !v.r)), d = pick(DIRI), a = mudhari(v, d), w = ambil(DIRI.filter(x => mudhari(v, x) !== a), 3, x => mudhari(v, x)).map(x => mudhari(v, x)); return { q: soalan(`Pilih fi'il mudhari' untuk ${A(DHAMIR[d])}${/[LP]$/.test(d) ? ` (${/P$/.test(d) ? 'perempuan' : 'lelaki'})` : ''}.`, v.k), a, w, m: `${besarkan(MAKSUD_DIRI[d])} sedang ${v.m}.`, c: [[lbl([DHAMIR[d], MAKSUD_DIRI[d], 'nyala']), 'Kenal dahulu siapa pembuatnya.'], [lbl([pangkal(a, 1, 'nyala'), 'huruf depan'], [hujung(a, a.endsWith('ُ') ? 1 : 2, 'nyala'), 'hujung']), `Bentuk ini bermula dengan ${A(belah(a)[0].h + belah(a)[0].b)}.`], [tukar(v.y, a), `Jawapannya ${A(a)}.`]] }; }),
  ],
}, {
  id: 'akhir', n: 'Kenapa baris akhir berubah', ar: 'الإِعْرَابُ', aras: 0,
  apa: 'Marfu\', manshub dan majrur',
  kunci: ['Marfu\': pembuat, mubtada\', khabar. Tanda asal dhammah.', 'Manshub: yang dikenakan kerja. Tanda asal fathah.', 'Majrur: selepas huruf jar atau mudhaf. Tanda asal kasrah.'],
  jerat: 'Jamak perempuan yang manshub guna <b>kasrah</b>, bukan fathah.',
  kad: [
    P('Baris akhir ialah petunjuk', 'Dalam bahasa Melayu, kedudukan perkataan memberitahu siapa buat apa. Dalam bahasa Arab, <b>baris huruf akhir</b> yang memberitahu.', lajur(lbl(['شَكَرَ', ''], [hujung('المُعَلِّمُ'), 'pembuat'], [hujung('الطَّالِبَ', 1, 'nyala'), 'yang dikenakan']), lbl(['شَكَرَ', ''], [hujung('الطَّالِبُ'), 'pembuat'], [hujung('المُعَلِّمَ', 1, 'nyala'), 'yang dikenakan']))),
    S(`Siapa yang mengucapkan terima kasih?${A('شَكَرَ الوَلَدَ المُدِيرُ', 'besar')}`, ['Pengetua', 'Budak lelaki'], `${A('المُدِيرُ')} ada dhammah, jadi dialah pembuatnya, walaupun disebut kemudian.`),
    P('Marfu\': dhammah', 'Untuk pembuat (fa\'il), mubtada\' dan khabar.', lbl(['حَضَرَ', ''], [hujung('الطَّالِبُ'), 'marfu\''])),
    P('Manshub: fathah', 'Untuk yang dikenakan kerja (maf\'ul bih), dan beberapa kedudukan lain.', lbl(['شَاهَدْتُ', ''], [hujung('الطَّالِبَ'), 'manshub'])),
    P('Majrur: kasrah', `Untuk kata nama selepas huruf jar seperti ${A('إِلَى، فِي، مِنْ، عَلَى')}, dan selepas mudhaf.`, lbl(['سَلَّمْتُ عَلَى', ''], [hujung('الطَّالِبِ'), 'majrur'])),
    S(`Pilih baris yang betul.${A(`ذَهَبْتُ إِلَى ${KOSONG}`, 'besar')}`, [A('البَيْتِ'), A('البَيْتُ'), A('البَيْتَ')], `Selepas ${A('إِلَى')}, kata nama majrur.`),
    P('Tanda selain baris', 'Dua orang dan ramai orang tidak guna baris. Hurufnya yang bertukar.', jadual(['', 'Marfu\'', 'Manshub', 'Majrur'], ['satu', 'ـُ', 'ـَ', 'ـِ'], ['dua', 'ـَانِ', 'ـَيْنِ', 'ـَيْنِ'], ['ramai lelaki', 'ـُونَ', 'ـِينَ', 'ـِينَ'], ['ramai perempuan', 'ـَاتُ', 'ـَاتِ', 'ـَاتِ'])),
    S(`Apakah kes perkataan ini?${A('المُعَلِّمُونَ', 'besar')}`, ['Marfu\'', 'Manshub', 'Majrur'], 'Waw ialah tanda marfu\' bagi ramai lelaki.'),
  ],
  kamus: [['i\'rab', 'Perubahan hujung perkataan mengikut kedudukannya dalam ayat.'], ['marfu\'', 'Kes dengan tanda asal dhammah.'], ['manshub', 'Kes dengan tanda asal fathah.'], ['majrur', 'Kes dengan tanda asal kasrah.']],
  nota: [
    { h: 'Dhammah, fathah, kasrah ialah tiga tanda asal.', c: `${A('الوَلَدُ')} marfu', ${A('الوَلَدَ')} manshub, ${A('الوَلَدِ')} majrur`, g: ['akhir-teka', 'akhir-pilih'] },
    { h: 'Dua: alif atau ya. Ramai lelaki: waw atau ya.', c: `${A('المُعَلِّمَانِ')}, ${A('المُعَلِّمَيْنِ')}; ${A('المُعَلِّمُونَ')}, ${A('المُعَلِّمِينَ')}`, g: ['akhir-teka', 'akhir-pilih'] },
    { h: 'Jamak perempuan manshub dengan kasrah.', c: `${A('شَاهَدْتُ المُعَلِّمَاتِ')}`, g: ['akhir-pilih'], awas: 1 },
  ],
  soalan: [
    G('akhir-teka', 1, 'Marfu\', manshub atau majrur', () => { const o = pick(ORANG), j = pick(BIL), kes = pick(['r', 'n', 'j']), k = rangka(kes, j), s = sebut(o, j, kes); return { q: soalan('Apakah kes perkataan bergaris?', `${temu(k.depan, s)} <u>${s}</u> ${k.ekor}.`), a: NAMA_KES[kes], w: Object.values(NAMA_KES).filter(x => x !== NAMA_KES[kes]), m: k.ms(sebutMs(o, j)), c: [[lbl([temu(k.depan, s)], [s, '?', 'nyala'], [k.ekor]), `Tanya: apakah tugas ${A(s)} dalam ayat ini?`], [lbl([hujung(s, akhirN(j, o.salim)), NAMA_KES[kes]]), `${SEBAB_KES[kes]}. Tandanya ${tandaKes(j, kes, o.salim)}.`]] }; }),
    G('akhir-pilih', 1, 'Pilih hujung yang betul', () => { const o = pick(SALIM), j = pick(['l1', 'l2', 'lR', 'pR']), kes = pick(['r', 'n', 'j']), k = rangka(kes, j), a = sebut(o, j, kes), U = [...new Set(['r', 'n', 'j'].map(x => sebut(o, j, x)))].filter(x => x !== a), w = U.length > 1 ? U : [...U, j === 'pR' ? a.slice(0, -1) + '\u064e' : sebut(o, j === 'l2' ? 'lR' : 'l2', kes === 'r' ? 'n' : 'r')]; return { q: soalan('Pilih bentuk yang betul.', `${temu(k.depan, a)} ${KOSONG} ${k.ekor}.`), a, w, m: k.ms(sebutMs(o, j)), c: [[lbl([temu(k.depan, a), '', 'nyala'], [KOSONG], [k.ekor]), `${SEBAB_KES[kes]}.`], [lbl([hujung(a, akhirN(j)), `${NAMA_KES[kes]}: ${tandaKes(j, kes)}`]), `Bagi ${NAMA_BIL[j]}, tanda ${NAMA_KES[kes]} ialah ${tandaKes(j, kes)}.`]] }; }),
  ],
}, {
  id: 'akar', n: 'Akar tiga huruf dan wazan', ar: 'الجَذْرُ وَالوَزْنُ', aras: 0,
  apa: 'Satu akar, banyak perkataan',
  kunci: ['Kebanyakan perkataan Arab dibina daripada tiga huruf asal.', 'Wazan ialah acuan. Huruf asal diganti dengan ف، ع، ل.', 'Kenal akar, anda boleh meneka maksud perkataan baharu.'],
  jerat: `Huruf ${A('م، ت، ا، و، ي، ن، س، أ')} kerap jadi huruf tambahan. Jangan terus anggap ia akar.`,
  kad: [
    P('Satu keluarga perkataan', `Semua perkataan ini ada tiga huruf yang sama: ${A('ك ت ب')}. Maksudnya semua berkaitan dengan tulis.`, lbl([akarNyala('كَاتِبٌ', 'كتب'), 'penulis'], [akarNyala('مَكْتُوبٌ', 'كتب'), 'yang ditulis'], [akarNyala('مَكْتَبَةٌ', 'كتب'), 'perpustakaan'])),
    P('Tiga huruf itu dipanggil akar', 'Buang huruf tambahan, tinggal akarnya. Bila kenal akar, anda boleh meneka maksud perkataan yang belum pernah dilihat.', tukar('مَلْعَبٌ', akarNyala('مَلْعَبٌ', 'لعب'), 'ل ع ب')),
    S(`Apakah akar perkataan ini?${A('عَامِلٌ', 'besar')}`, [A('ع م ل'), A('ع ا م'), A('ا م ل')], 'Alif ialah huruf tambahan. Tinggal ع م ل, iaitu kerja.'),
    P('Wazan ialah acuan', `Ahli bahasa guna huruf ${A('ف ع ل')} sebagai acuan. Huruf akar pertama jadi ${A('ف')}, kedua jadi ${A('ع')}, ketiga jadi ${A('ل')}. Huruf tambahan kekal.`, jadual(['Perkataan', 'Wazan'], [A(akarNyala('كَاتِب', 'كتب')), A(akarNyala('فَاعِل', 'فعل'))], [A(akarNyala('مَكْتُوب', 'كتب')), A(akarNyala('مَفْعُول', 'فعل'))])),
    P('Acuan memberi maksud', `Wazan ${A('فَاعِل')} bermaksud pembuat. Tukar akarnya, maksud ikut bertukar.`, jadual(['Akar', 'فَاعِل', 'Maksud'], ['ك ت ب', 'كَاتِبٌ', 'penulis'], ['ل ع ب', 'لَاعِبٌ', 'pemain'], ['ع م ل', 'عَامِلٌ', 'pekerja'])),
    S(`Akar ${A('ط ب خ')} bermaksud masak. Apakah maksud ${A('طَابِخٌ')}?`, ['orang yang memasak', 'yang dimasak', 'tempat memasak'], `Wazannya ${A('فَاعِل')}, iaitu pembuat.`),
  ],
  kamus: [['akar', 'Tiga huruf asal sesuatu perkataan.'], ['wazan', 'Acuan perkataan yang ditulis dengan huruf ف، ع، ل.']],
  nota: [
    { h: 'Cari tiga huruf asal dahulu.', c: `${A('مَدْرَسَةٌ')}: ${A('د ر س')}`, g: ['akar-cari', 'akar-asing'] },
    { h: `Ganti akar dengan ${A('ف، ع، ل')} untuk dapat wazan.`, c: `${A('مَكْتَبٌ')} wazannya ${A('مَفْعَلٌ')}`, g: ['akar-wazan'] },
  ],
  soalan: [
    G('akar-cari', 1, 'Cari akar perkataan', () => { const f = pick(KELUARGA), [k, m] = pick(f[2]), w = shuffle(KELUARGA.filter(x => x !== f)).slice(0, 3).map(x => rapat(x[0])); return { q: soalan('Pilih akar tiga huruf bagi perkataan ini.', k), a: rapat(f[0]), w, m: `${besarkan(m)}. Akar: ${f[1]}.`, c: [[lbl([k, m]), 'Buang huruf tambahan dan baris.'], [lbl([akarNyala(k, f[0]), 'huruf berwarna ialah akar']), `Yang tinggal ialah ${A(rapat(f[0]))}.`]] }; }),
    G('akar-asing', 1, 'Perkataan daripada akar lain', () => { const [f, g] = ambil(KELUARGA, 2), w = shuffle(f[2]).slice(0, 3), a = pick(g[2]); return { q: soalan(`Tiga perkataan ini daripada akar ${A(rapat(f[0]))}. Yang mana <b>bukan</b>?`), a: a[0], w: w.map(x => x[0]), m: `${besarkan(a[1])}. Akarnya ${A(rapat(g[0]))}.`, c: [[lbl(...w.map(x => [akarNyala(x[0], f[0]), x[1]])), `Ketiga-tiganya ada ${A(rapat(f[0]))}.`], [lbl([akarNyala(a[0], g[0], 'buang'), a[1]]), `Yang ini akarnya ${A(rapat(g[0]))}.`]] }; }),
    G('akar-wazan', 2, 'Isi akar ke dalam wazan', () => { const [a1, m] = pick([['فتح', 'buka'], ['بحث', 'cari'], ['جمع', 'kumpul'], ['صنع', 'buat'], ['زرع', 'tanam'], ['قطع', 'potong'], ['منع', 'larang'], ['رفع', 'angkat']]), [z, n] = pick([['فَاعِل', 'pembuat'], ['مَفْعُول', 'yang dikenakan'], ['فَعَلَ', 'sudah buat']]), a = isiWazan(z, a1), W = ['فَاعِل', 'مَفْعُول', 'فَعَلَ', 'يَفْعَلُ'].filter(x => x !== z).map(x => isiWazan(x, a1)); return { q: soalan(`Masukkan akar ${A(rapat(a1))} (${m}) ke dalam wazan ini.`, z), a, w: W, m: `Wazan ${A(z)}: ${n}`, c: [[lbl([akarNyala(z, 'فعل'), 'wazan']), 'Huruf berwarna akan diganti dengan akar. Huruf lain dan semua baris kekal.'], [jadual(null, ['ف', a1[0]], ['ع', a1[1]], ['ل', a1[2]]), 'Ganti satu demi satu.'], [lbl([akarNyala(a, a1), n]), `Jawapannya ${A(a)}.`]] }; }),
  ],
}];
