// Bab sorof: wazan, ism fa'il dan ism maf'ul, masdar, ism alat.
import { A, P, S, G, KOSONG, soalan, lbl, tukar, jadual, senarai, pick, shuffle, ambil, unik, BAB, isiWazan, besarkan, hujung, akarNyala, tunggal, dua, ramaiL, ramaiP, al } from '../bina.js';
import { KERJA, ALAT, kerja } from '../kata.js';

const N = s => tunggal(s, 'r', 'nun'), rapat = a => [...a].join(' ');
const MAZID = KERJA.filter(v => v.b > 1), MASDAR = MAZID.filter(v => v.k !== 'سَافَرَ'), MUJARRAD = KERJA.filter(v => v.b === 1);
// Wazan bagi setiap bentuk sesuatu fi'il
const W1 = { k: 'فَعَلَ', y: 'يَفْعَلُ', f: 'فَاعِل', u: 'مَفْعُول' };
const pola = (v, x) => v.b === 1 ? W1[x] : BAB[v.b][x];
const NAMA_BENTUK = { k: 'fi\'il madhi', y: 'fi\'il mudhari\'', d: 'masdar', f: 'ism fa\'il', u: 'ism maf\'ul' };
const hias = (x, s) => 'dfu'.includes(x) ? N(s) : s;
// Wazan lain bagi akar yang sama, untuk pilihan salah. Bab yang hurufnya perlu melebur (contoh اِطَّلَعَ) tidak dipakai.
const babLain = (v, n = 3) => ambil(Object.keys(BAB).filter(b => +b !== v.b && !(+b === 7 && 'نلرموي'.includes(v.a[0])) && !(+b === 8 && 'دذزصضطظتثسوي'.includes(v.a[0]))), n);
// Akar yang memang ada dalam beberapa bab, dengan maksudnya
const AKAR_BAB = [['علم', { 2: 'mengajar', 5: 'mempelajari', 4: 'memberitahu' }], ['قدم', { 2: 'memberikan', 5: 'maju ke depan', 4: 'berani melakukan' }], ['عمل', { 3: 'melayan', 6: 'berurusan', 10: 'menggunakan' }], ['خرج', { 4: 'mengeluarkan', 5: 'bergraduat', 10: 'menghasilkan' }], ['شرك', { 3: 'mengambil bahagian', 8: 'menyertai', 6: 'berkongsi' }], ['قبل', { 3: 'bertemu', 10: 'menyambut', 6: 'saling berhadapan' }], ['قرب', { 8: 'menghampiri', 2: 'mendekatkan', 6: 'saling berdekatan' }], ['فتح', { 8: 'merasmikan', 7: 'terbuka', 5: 'mekar' }], ['نظم', { 2: 'menganjurkan', 8: 'teratur' }], ['حضر', { 4: 'membawa', 2: 'menyediakan' }]];
// Contoh ayat mengikut wazan: [wazan, perkataan, ayat, terjemahan]
export const AYAT_WAZAN = [
  ['فَاعِل', 'طَالِب', 'الطَّالِبُ يَقْرَأُ الكِتَابَ', 'Pelajar itu membaca buku.'], ['مَفْعُول', 'مَفْتُوح', 'بَابُ المَسْجِدِ مَفْتُوحٌ', 'Pintu masjid itu terbuka.'], ['مُفَعِّل', 'مُعَلِّم', 'المُعَلِّمُ يَدْخُلُ الفَصْلَ', 'Guru itu masuk ke bilik darjah.'],
  ['مُفَاعِل', 'مُسَافِر', 'رَجَعَ المُسَافِرُ إِلَى بَيْتِهِ', 'Pengembara itu pulang ke rumahnya.'], ['مُفْعِل', 'مُخْلِص', 'هَذَا رَجُلٌ مُخْلِصٌ', 'Ini seorang lelaki yang ikhlas.'], ['مُفْتَعِل', 'مُجْتَهِد', 'أَحْمَدُ طَالِبٌ مُجْتَهِدٌ', 'Ahmad pelajar yang rajin.'],
  ['مُسْتَفْعِل', 'مُسْتَخْدِم', 'هَذَا المُسْتَخْدِمُ لَا يَعْرِفُ الهَاتِفَ الجَدِيدَ', 'Pengguna ini tidak mengenali telefon baharu itu.'], ['مُتَفَعِّل', 'مُتَطَوِّع', 'سَاعَدَ المُتَطَوِّعُ الفُقَرَاءَ', 'Sukarelawan itu membantu orang miskin.'], ['مُتَفَاعِل', 'مُتَوَاضِع', 'هُوَ رَجُلٌ مُتَوَاضِعٌ', 'Dia seorang yang merendah diri.'],
  ['تَفْعِيل', 'تَشْجِيع', 'أَشْكُرُ المُعَلِّمَ عَلَى تَشْجِيعِهِ', 'Saya berterima kasih kepada guru atas galakannya.'], ['مُفَاعَلَة', 'مُسَاعَدَة', 'مُسَاعَدَةُ الفُقَرَاءِ عَمَلٌ صَالِحٌ', 'Membantu orang miskin ialah amalan yang baik.'], ['إِفْعَال', 'إِكْرَام', 'إِكْرَامُ الضَّيْفِ مِنَ الأَخْلَاقِ الحَسَنَةِ', 'Memuliakan tetamu termasuk akhlak yang baik.'],
  ['اِفْتِعَال', 'اِحْتِرَام', 'يَجِبُ عَلَيْنَا احْتِرَامُ الوَالِدَيْنِ', 'Kita wajib menghormati ibu bapa.'], ['اِسْتِفْعَال', 'اِسْتِخْدَام', 'تَعَلَّمَ أَبِي اسْتِخْدَامَ الحَاسُوبِ', 'Ayah saya belajar menggunakan komputer.'], ['تَفَاعُل', 'تَعَاوُن', 'التَّعَاوُنُ سَبَبُ النَّجَاحِ', 'Kerjasama ialah punca kejayaan.'], ['فُعُول', 'حُضُور', 'شُكْرًا عَلَى الحُضُورِ', 'Terima kasih atas kehadiran.'],
];
// ism fa'il atau ism maf'ul mengikut maksud ayat
const PILIH_AYAT = [
  ['الرِّسَالَةُ', 'مَكْتُوبَةٌ', 'بِاللُّغَةِ العَرَبِيَّةِ', ['كَاتِبَةٌ', 'مَكْتُوبٌ'], 'Surat itu ditulis dalam bahasa Arab.', 'u'], ['البَابُ', 'مَفْتُوحٌ', 'الآنَ', ['فَاتِحٌ', 'مَفْتُوحَةٌ'], 'Pintu itu terbuka sekarang.', 'u'], ['هَذَا الدَّرْسُ', 'مَفْهُومٌ', '', ['فَاهِمٌ', 'مَفْهُومَةٌ'], 'Pelajaran ini difahami.', 'u'],
  ['أَنَا', 'كَاتِبُ', 'هَذِهِ الرِّسَالَةِ', ['مَكْتُوبُ', 'كِتَابَةُ'], 'Saya penulis surat ini.', 'f'], ['الغُرْفَةُ', 'مُنَظَّفَةٌ', '', ['مُنَظِّفَةٌ', 'مُنَظَّفٌ'], 'Bilik itu sudah dibersihkan.', 'u'], ['الهَاتِفُ', 'مُسْتَخْدَمٌ', 'فِي كُلِّ مَكَانٍ', ['مُسْتَخْدِمٌ', 'مُسْتَخْدَمَةٌ'], 'Telefon digunakan di mana-mana.', 'u'],
  ['المُدِيرُ رَجُلٌ', 'مُحْتَرَمٌ', 'فِي المَدْرَسَةِ', ['مُحْتَرِمٌ', 'مُحْتَرَمَةٌ'], 'Pengetua itu seorang yang dihormati di sekolah.', 'u'], ['الطَّالِبُ', 'مُحْتَرِمٌ', 'لِوَالِدَيْهِ', ['مُحْتَرَمٌ', 'اِحْتِرَامٌ'], 'Pelajar itu menghormati ibu bapanya.', 'f'], ['البَرْنَامَجُ', 'مُنَظَّمٌ', '', ['مُنَظِّمٌ', 'مُنَظَّمَةٌ'], 'Program itu teratur.', 'u'],
  ['مُحَمَّدٌ', 'مُشَارِكٌ', 'فِي المُسَابَقَةِ', ['مُشَارَكٌ', 'مُشَارَكَةٌ'], 'Muhammad menyertai pertandingan.', 'f'], ['الطَّعَامُ', 'مَطْبُوخٌ', '', ['طَابِخٌ', 'مَطْبُوخَةٌ'], 'Makanan itu sudah dimasak.', 'u'], ['هَذِهِ البِنْتُ', 'مُجْتَهِدَةٌ', 'فِي دِرَاسَتِهَا', ['مُجْتَهِدٌ', 'اِجْتِهَادٌ'], 'Anak perempuan ini rajin dalam pelajarannya.', 'f'],
];
// masdar dalam ayat
const MASDAR_AYAT = [
  ['يُحِبُّ الطَّالِبُ', 'قِرَاءَةَ', 'الكُتُبِ', ['يَقْرَأُ', 'قَارِئَ', 'قَرَأَ'], 'Pelajar itu suka membaca buku.'], ['يَجِبُ عَلَيْنَا', 'اِحْتِرَامُ', 'الوَالِدَيْنِ', ['نَحْتَرِمُ', 'مُحْتَرِمُ', 'اِحْتَرَمَ'], 'Kita wajib menghormati ibu bapa.'], ['مِنْ فَوَائِدِ الرِّيَاضَةِ', 'تَقْوِيَةُ', 'الجِسْمِ', ['يُقَوِّي', 'مُقَوِّي', 'قَوِيَ'], 'Antara faedah sukan ialah menguatkan badan.'],
  ['شُكْرًا لَكَ عَلَى', 'مُسَاعَدَتِكَ', '', ['تُسَاعِدُكَ', 'مُسَاعِدِكَ', 'سَاعَدَكَ'], 'Terima kasih atas bantuan anda.'], ['يَتَعَلَّمُ الجَدُّ', 'اِسْتِخْدَامَ', 'الهَاتِفِ', ['يَسْتَخْدِمُ', 'مُسْتَخْدِمَ', 'اِسْتَخْدَمَ'], 'Datuk belajar menggunakan telefon.'], ['أُرِيدُ', 'مُشَاهَدَةَ', 'المُبَارَاةِ', ['أُشَاهِدُ', 'مُشَاهِدَ', 'شَاهَدَ'], 'Saya mahu menonton perlawanan itu.'],
  ['نَجَحَ الفَرِيقُ بِسَبَبِ', 'التَّعَاوُنِ', '', ['يَتَعَاوَنُ', 'المُتَعَاوِنِ', 'تَعَاوَنَ'], 'Pasukan itu berjaya kerana kerjasama.'], ['بَدَأَ الطُّلَّابُ', 'تَنْظِيفَ', 'المَدْرَسَةِ', ['يُنَظِّفُونَ', 'مُنَظِّفَ', 'نَظَّفَ'], 'Para pelajar memulakan pembersihan sekolah.'],
];
const banding = (v, x) => lbl([akarNyala(pola(v, x), 'فعل'), 'wazan'], [akarNyala(v[x], v.a), 'perkataan']);
const ikutMaksud = L => [...L].sort((a, b) => a.m.localeCompare(b.m, 'ms')); // susunan kamus yang tetap
const FAIL_JAMAK = [['lR', 'ramai lelaki', s => ramaiL(s, 'r', 'nun')], ['pR', 'ramai perempuan', s => ramaiP(s + 'َات', 'r', 'nun')], ['l2', 'dua orang lelaki', s => dua(s, 'r', 'nun')], ['p1', 'seorang perempuan', s => tunggal(s + 'َة', 'r', 'nun')]];

export default [{
  id: 'wazan', n: 'Wazan fi\'il', ar: 'أَوْزَانُ الأَفْعَالِ', aras: 2, kira: { a3: 22, d: 5 },
  apa: 'Acuan kata kerja dan maksud tambahannya',
  kunci: ['Tulis akar, kemudian padankan dengan ف، ع، ل. Huruf tambahan kekal.', 'Shaddah pada wazan mesti ada pada perkataan.', 'Setiap wazan ada mudhari\', masdar dan ism fa\'il yang tetap.'],
  jerat: `${A('أَفْعَلَ')} mesti ada hamzah, tetapi ${A('اِفْتَعَلَ')} dan ${A('اِسْتَفْعَلَ')} tiada hamzah. Salah hamzah boleh hilang markah.`,
  corak: [[lbl([akarNyala('اِسْتَخْدَمَ', 'خدم'), 'perkataan'], [akarNyala('اِسْتَفْعَلَ', 'فعل'), 'wazan']), 'Huruf berwarna ialah akar']],
  kad: [
    P('Wazan ialah acuan', `Huruf akar diganti dengan ${A('ف، ع، ل')}. Huruf lain dan semua baris kekal.`, lbl([akarNyala('شَارَكَ', 'شرك'), 'perkataan'], [akarNyala('فَاعَلَ', 'فعل'), 'wazan'])),
    P('Asal: tiga huruf', `Fi'il asas ada tiga huruf sahaja: ${A('كَتَبَ')}. Bila ditambah satu, dua atau tiga huruf, maksudnya bertambah.`, jadual(['Akar', 'Asas', 'Ditambah'], ['ع ل م', 'عَلِمَ: tahu', 'عَلَّمَ: mengajar'], ['خ ر ج', 'خَرَجَ: keluar', 'أَخْرَجَ: mengeluarkan'])),
    P('Tambah satu huruf', 'Tiga wazan pertama yang perlu dihafal.', jadual(['Wazan', 'Contoh', 'Maksud'], ...[2, 3, 4].map(b => { const v = MAZID.find(v => v.b === b); return [BAB[b].k, v.k, v.m]; }))),
    S(`Apakah wazan perkataan ini?${A('سَاعَدَ', 'besar')}`, [A('فَاعَلَ'), A('فَعَّلَ'), A('أَفْعَلَ')], `Akarnya ${A('س ع د')}. Ada alif tambahan selepas huruf pertama.`),
    P('Tambah dua huruf', 'Hafal satu contoh bagi setiap wazan.', jadual(['Wazan', 'Contoh', 'Maksud'], ...[5, 6, 7, 8].map(b => { const v = MAZID.find(v => v.b === b); return [BAB[b].k, v.k, v.m]; }))),
    P('Tambah tiga huruf', `Ada alif, sin dan ta di depan. Biasanya bermaksud meminta atau menggunakan.`, lbl([akarNyala('اِسْتَخْدَمَ', 'خدم'), 'menggunakan'], [akarNyala('اِسْتَقْبَلَ', 'قبل'), 'menyambut'])),
    S(`Apakah wazan perkataan ini?${A('اِجْتَهَدَ', 'besar')}`, [A('اِفْتَعَلَ'), A('اِسْتَفْعَلَ'), A('اِنْفَعَلَ')], `Akarnya ${A('ج ه د')}. Ada alif di depan dan ta selepas huruf pertama akar.`),
    P('Cara jawab soalan bina ayat', '1. Fikir satu perkataan yang ikut wazan itu.<br>2. Semak akar dan semua barisnya.<br>3. Bina ayat pendek yang lengkap.<br>4. Perkataan dalam ayat mesti sama dengan contoh yang ditulis.', lbl(['مُفَاعِل', 'wazan', 'nyala'], ['مُسَافِر', 'contoh', 'jadi'])),
  ],
  kamus: [['mujarrad', 'Fi\'il asas yang ada huruf akar sahaja.'], ['mazid', 'Fi\'il yang ditambah satu, dua atau tiga huruf.'], ...Object.values(BAB).map(b => [A(b.k), `Mudhari': ${A(b.y)}. Masdar: ${A(b.d)}. Ism fa'il: ${A(b.f)}.`])],
  nota: [
    { h: 'Lapan wazan mazid yang utama.', c: jadual(['Madhi', 'Mudhari\'', 'Masdar'], ...Object.values(BAB).map(b => [b.k, b.y, b.d])), g: ['wazan-kenal', 'wazan-pasang', 'wazan-bina', 'wazan-asing'] },
    { h: 'Hamzah hanya pada أَفْعَلَ.', c: `${A('أَرْسَلَ')} ada. ${A('اِنْطَلَقَ، اِجْتَهَدَ، اِسْتَقْبَلَ')} tiada.`, g: ['wazan-bina', 'wazan-kenal'], awas: 1 },
    { h: 'Dalam ayat, perkataan mesti ikut wazan yang diminta.', c: `Wazan ${A('مُفَعِّل')}: ${A('المُعَلِّمُ مُخْلِصٌ')}`, g: ['wazan-ayat'] },
  ],
  soalan: [
    G('wazan-kenal', 1, 'Kenal wazan perkataan', () => { const v = pick(MAZID), x = pick(['k', 'y']), a = pola(v, x), w = shuffle(Object.keys(BAB).filter(b => +b !== v.b)).slice(0, 3).map(b => BAB[b][x]); return { q: soalan('Apakah wazan perkataan ini?', v[x]), a, w, m: `${besarkan(v.m)}. Akar: ${A(rapat(v.a))}.`, c: [[lbl([akarNyala(v[x], v.a), 'huruf berwarna: akar']), `Cari akarnya: ${A(rapat(v.a))}.`], [banding(v, x), `Ganti akar dengan ${A('ف، ع، ل')}. Yang lain kekal.`], [A(a), `Wazannya ${A(a)}.`]] }; }),
    G('wazan-bina', 1, 'Masukkan akar ke dalam wazan', () => { const [r, M] = pick(AKAR_BAB), K = Object.keys(M), b = pick(K), f = x => isiWazan(BAB[x].k, r), a = f(b); return { q: soalan(`Masukkan akar ${A(rapat(r))} ke dalam wazan ini.`, BAB[b].k), a, w: [...K.filter(x => x !== b).map(f), ...['2', '4', '5', '3'].filter(x => !K.includes(x) && !(r === 'قبل' && x === '2')).map(f)].slice(0, 3), m: besarkan(M[b]), c: [[lbl([akarNyala(BAB[b].k, 'فعل'), 'wazan']), `Tempat ${A('ف، ع، ل')} akan diisi akar.`], [jadual(null, ['ف', r[0]], ['ع', r[1]], ['ل', r[2]]), 'Ganti satu demi satu. Baris tidak berubah.'], [lbl([akarNyala(a, r), M[b], '']), `Hasilnya ${A(a)}: ${M[b]}.`]] }; }),
    G('wazan-pasang', 2, 'Madhi, mudhari\' dan masdar sepasang', () => { const x = pick(['y', 'd', 'f']), v = pick(x === 'd' ? MASDAR : MAZID), a = hias(x, v[x]), w = babLain(v).map(b => hias(x, isiWazan(BAB[b][x], v.a))); return { q: soalan(`Pilih ${NAMA_BENTUK[x]} bagi fi'il ini.`, v.k), a, w, m: `Maksud: ${v.m}`, c: [[lbl([v.k, 'perkataan'], [BAB[v.b].k, 'wazan', 'nyala']), `Kenal wazannya dahulu: ${A(BAB[v.b].k)}.`], [jadual(['Madhi', 'Mudhari\'', 'Masdar', 'Ism fa\'il'], [BAB[v.b].k, BAB[v.b].y, BAB[v.b].d, BAB[v.b].f]), 'Setiap wazan ada pasangan yang tetap.'], [banding(v, x), `Jawapannya ${A(a)}.`]] }; }),
    G('wazan-ayat', 2, 'Cari ayat yang ada wazan ini', () => { const [z, k, y, ms] = pick(AYAT_WAZAN), w = shuffle(AYAT_WAZAN.filter(x => x[0] !== z && !(z === 'فَاعِل' && x[2].includes('طَالِب')))).slice(0, 2).map(x => x[2]); return { q: soalan('Ayat manakah mengandungi perkataan dengan wazan ini?', z), a: y, w, m: ms, c: [[lbl([z, 'wazan', 'nyala'], [k, 'contoh', 'jadi']), `Contoh perkataan dengan wazan ini: ${A(k)}.`], [A(y, 'besar'), `Ayat ini ada ${A(k)}. ${ms}`]] }; }),
    G('wazan-asing', 2, 'Perkataan yang lain wazannya', () => { const [b, c] = shuffle([2, 3, 4, 5, 8, 10]).slice(0, 2), x = pick(['k', 'd', 'f']), L = ambil(MASDAR.filter(v => v.b === b), 3, v => v[x]), y = pick(MASDAR.filter(v => v.b === c)); return { q: soalan('Tiga perkataan ini sama wazannya. Yang mana <b>lain</b>?'), a: hias(x, y[x]), w: L.map(v => hias(x, v[x])), c: [[lbl(...L.map(v => [akarNyala(v[x], v.a), ''])), `Ketiga-tiganya ikut ${A(BAB[b][x])}.`], [lbl([akarNyala(y[x], y.a, 'buang'), '']), `Yang ini ikut ${A(BAB[c][x])}.`]] }; }),
  ],
}, {
  id: 'pelaku', n: 'Ism fa\'il dan ism maf\'ul', ar: 'اِسْمُ الفَاعِلِ وَاسْمُ المَفْعُولِ', aras: 2, kira: { a3: 31, d: 7 },
  apa: 'Penulis dan yang ditulis, pengguna dan yang digunakan',
  kunci: [`Tiga huruf: ${A('فَاعِل')} pembuat, ${A('مَفْعُول')} yang dikenakan.`, `Lebih tiga huruf: mula dengan ${A('مُـ')}. Kasrah sebelum akhir ialah pembuat.`, 'Fathah sebelum akhir ialah yang dikenakan.'],
  jerat: `Beza satu baris sahaja: ${A('مُسْتَخْدِم')} pengguna, ${A('مُسْتَخْدَم')} yang digunakan.`,
  corak: [[lbl(['فَاعِل', 'pembuat', 'jadi'], ['مَفْعُول', 'yang dikenakan', 'nyala']), 'Tiga huruf'], [lbl(['مُفَعِّل', 'kasrah: pembuat', 'jadi'], ['مُفَعَّل', 'fathah: yang dikenakan', 'nyala']), 'Lebih tiga huruf']],
  kad: [
    P('Pembuat: ism fa\'il', `Daripada fi'il tiga huruf, pembuatnya ikut wazan ${A('فَاعِل')}. Tambah alif selepas huruf pertama, kasrah pada huruf kedua.`, tukar('كَتَبَ', 'كَاتِبٌ')),
    P('Yang dikenakan: ism maf\'ul', `Wazannya ${A('مَفْعُول')}. Ada mim di depan dan waw sebelum huruf akhir.`, tukar('كَتَبَ', 'مَكْتُوبٌ')),
    S(`Apakah ism fa'il bagi ${A('لَعِبَ')}?`, [A('لَاعِبٌ'), A('مَلْعُوبٌ'), A('مَلْعَبٌ')], `Wazan ${A('فَاعِل')}: alif selepas huruf pertama.`),
    P('Lebih daripada tiga huruf', `Mulakan dengan mudhari'. Tukar huruf depan kepada ${A('مُـ')}, dan beri <b>kasrah</b> pada huruf sebelum akhir.`, tukar('يُسَافِرُ', 'مُسَافِرٌ')),
    P('Satu baris mengubah maksud', 'Untuk yang dikenakan, tukar kasrah itu kepada <b>fathah</b>.', jadual(['Pembuat', 'Yang dikenakan'], ['مُسْتَخْدِمٌ: pengguna', 'مُسْتَخْدَمٌ: yang digunakan'], ['مُحْتَرِمٌ: yang menghormati', 'مُحْتَرَمٌ: yang dihormati'])),
    S(`Pilih yang sesuai.${A(`المُدِيرُ رَجُلٌ ${KOSONG}`, 'besar')}Pengetua itu seorang yang dihormati.`, [A('مُحْتَرَمٌ'), A('مُحْتَرِمٌ')], 'Dia yang dihormati, jadi fathah sebelum huruf akhir.'),
    P('Jantina dan bilangan', 'Seperti kata nama lain, tambah hujung untuk perempuan, dua dan ramai.', lbl(['مُجْتَهِدٌ', 'seorang'], ['مُجْتَهِدَةٌ', 'perempuan'], ['مُجْتَهِدُونَ', 'ramai lelaki'], ['مُجْتَهِدَاتٌ', 'ramai perempuan'])),
  ],
  kamus: [['ism fa\'il', 'Kata nama bagi pembuat kerja, seperti penulis.'], ['ism maf\'ul', 'Kata nama bagi yang dikenakan kerja, seperti yang ditulis.'], ...ikutMaksud(MAZID).map(v => [A(N(v.f)), `Yang ${v.m}. Daripada ${A(v.k)}.`])],
  nota: [
    { h: `Tiga huruf: ${A('فَاعِل')} dan ${A('مَفْعُول')}.`, c: `${A('شَكَرَ: شَاكِرٌ، مَشْكُورٌ')}`, g: ['pelaku-fail', 'pelaku-maful', 'pelaku-taip'] },
    { h: `Lebih tiga huruf: ${A('مُـ')} dan kasrah atau fathah.`, c: `${A('نَظَّمَ: مُنَظِّمٌ، مُنَظَّمٌ')}`, g: ['pelaku-fail', 'pelaku-maful', 'pelaku-ayat'] },
    { h: 'Mim ism fa\'il mazid berbaris dhammah.', c: `Tulis ${A('مُعَلِّمٌ')}, bukan ${A('مَعَلِّمٌ')}.`, g: ['pelaku-taip', 'pelaku-ramai'], awas: 1 },
  ],
  soalan: [
    G('pelaku-fail', 1, 'Pilih ism fa\'il', () => { const v = pick(pick([MUJARRAD.filter(v => !['نَظَرَ'].includes(v.k)), MAZID, MAZID])), a = N(v.f), w = unik([N(v.u), N(v.d), v.y, v.kp]).filter(x => x !== a).slice(0, 3); return { q: soalan('Pilih <b>ism fa\'il</b> (pembuat) bagi fi\'il ini.', v.k), a, w, m: `Orang yang ${v.m}`, c: v.b === 1 ? [[lbl([akarNyala(v.k, v.a), 'tiga huruf']), 'Fi\'il ini tiga huruf.'], [banding(v, 'f'), `Wazan pembuat ialah ${A('فَاعِل')}: tambah alif, kasrah pada huruf kedua.`], [A(a), `Jawapannya ${A(a)}.`]] : [[lbl([v.y, 'mudhari\'']), 'Fi\'il ini lebih daripada tiga huruf. Mulakan dengan mudhari\'.'], [tukar(v.y, v.f), `Tukar huruf depan kepada ${A('مُـ')}. Pastikan huruf sebelum akhir berkasrah.`], [A(a), `Jawapannya ${A(a)}.`]] }; }),
    G('pelaku-maful', 1, 'Pilih ism maf\'ul', () => { const v = kerja(pick(['كَتَبَ', 'فَتَحَ', 'غَسَلَ', 'سَمِعَ', 'فَهِمَ', 'حَفِظَ', 'طَبَخَ', 'شَكَرَ', 'نَظَّفَ', 'رَتَّبَ', 'قَدَّمَ', 'نَظَّمَ', 'أَرْسَلَ', 'أَكْرَمَ', 'أَغْلَقَ', 'اِحْتَرَمَ', 'اِسْتَخْدَمَ', 'اِسْتَعْمَلَ'])), a = N(v.u), w = unik([N(v.f), N(v.d), v.kp]).slice(0, 3); return { q: soalan('Pilih <b>ism maf\'ul</b> (yang dikenakan) bagi fi\'il ini.', v.k), a, w, m: `Daripada fi'il ${v.m}`, c: [v.b === 1 ? [banding(v, 'u'), `Tiga huruf: wazannya ${A('مَفْعُول')}.`] : [tukar(v.f, v.u), 'Lebih tiga huruf: ambil ism fa\'il, tukar kasrah sebelum akhir kepada fathah.'], [lbl([N(v.f), 'pembuat'], [a, 'yang dikenakan', 'jadi']), `Jawapannya ${A(a)}.`]] }; }),
    G('pelaku-ayat', 2, 'Pembuat atau yang dikenakan dalam ayat', () => { const [d, a, x, w, ms, j] = pick(PILIH_AYAT); return { q: soalan(`<b>${ms}</b><br>Pilih perkataan yang sesuai.`, `${d} ${KOSONG}${x ? ' ' + x : ''}.`), a, w, c: [[lbl([d, 'yang diceritakan', 'nyala'], [KOSONG], ...(x ? [[x]] : [])), `Adakah ${A(d)} membuat kerja itu, atau dikenakan kerja?`], [lbl([d], [a, j === 'f' ? 'pembuat' : 'yang dikenakan', 'jadi']), `Ia ${j === 'f' ? 'membuat kerja, jadi ism fa\'il' : 'dikenakan kerja, jadi ism maf\'ul'}. Jantinanya juga mesti sama.`]] }; }),
    G('pelaku-ramai', 2, 'Ism fa\'il untuk ramai, dua atau perempuan', () => { const v = pick(MAZID.filter(v => !v.r)), [j, nm, f] = pick(FAIL_JAMAK), a = f(v.f), w = FAIL_JAMAK.filter(x => x[0] !== j).map(x => x[2](v.f)); return { q: soalan(`Tukar kepada ism fa'il untuk <b>${nm}</b>.`, v.y), a, w, m: `${besarkan(nm)} yang ${v.m}`, c: [[tukar(v.y, N(v.f)), 'Bina ism fa\'il untuk seorang lelaki dahulu.'], [tukar(N(v.f), hujung(a, j === 'p1' ? 1 : 2)), `Tambah hujung untuk ${nm}.`], [A(a), `Jawapannya ${A(a)}.`]] }; }),
    G('pelaku-taip', 2, 'Taip ism fa\'il atau ism maf\'ul', () => { const u = pick([0, 0, 1]), v = u ? kerja(pick(['كَتَبَ', 'فَتَحَ', 'سَمِعَ', 'فَهِمَ', 'طَبَخَ', 'شَكَرَ', 'حَفِظَ'])) : pick(KERJA.filter(v => v.k !== 'نَظَرَ')), a = u ? v.u : v.f; return { jenis: 'taip', q: soalan(`Taip <b>${u ? 'ism maf\'ul' : 'ism fa\'il'}</b> bagi fi'il ini.`, v.k), terima: a, m: u ? `Yang dikenakan kerja ${v.m}` : `Yang ${v.m}`, c: [[lbl([akarNyala(v.k, v.a), 'huruf berwarna: akar']), `Akarnya ${A(rapat(v.a))}.`], [lbl([akarNyala(u ? 'مَفْعُول' : pola(v, 'f'), 'فعل'), 'wazan']), `Wazannya ${A(u ? 'مَفْعُول' : pola(v, 'f'))}.`], [lbl([akarNyala(a, v.a), 'jawapan']), `Taip ${A(a)}. Baris tidak wajib.`]] }; }),
  ],
}, {
  id: 'masdar', n: 'Masdar', ar: 'المَصْدَرُ', aras: 2, kira: { a1: 1, a3: 16, d: 7 },
  apa: 'Kata kerja yang jadi kata nama: belajar, pembelajaran',
  kunci: ['Masdar ialah nama bagi perbuatan, tanpa masa.', 'Fi\'il mazid ada masdar yang tetap. Hafal lapan pasangan.', 'Fi\'il tiga huruf: masdarnya dihafal.'],
  jerat: `${A('سَاعَدَ')} masdarnya ${A('مُسَاعَدَة')} (fathah pada ain). ${A('مُسَاعِدَة')} bermaksud pembantu perempuan.`,
  corak: [[lbl(['اِجْتَهَدَ', 'fi\'il: ada masa'], ['اِجْتِهَادٌ', 'masdar: tiada masa', 'jadi']), 'Fi\'il kepada masdar']],
  kad: [
    P('Nama bagi perbuatan', '"Membaca" ialah perbuatan. "Pembacaan" ialah namanya. Dalam bahasa Arab, nama perbuatan dipanggil <b>masdar</b>. Ia tidak menunjukkan masa.', lbl(['قَرَأَ', 'sudah membaca'], ['قِرَاءَةٌ', 'pembacaan', 'jadi'])),
    P('Masdar yang tetap', 'Untuk fi\'il yang lebih daripada tiga huruf, kenal wazannya, dan masdarnya terus dapat.', jadual(['Fi\'il', 'Masdar', 'Contoh'], ...Object.entries(BAB).slice(0, 3).map(([b, z]) => [z.k, z.d, MAZID.find(v => v.b === +b).d]))),
    S(`Apakah masdar bagi ${A('شَجَّعَ')}?`, [A('تَشْجِيعٌ'), A('مُشَجَّعٌ'), A('إِشْجَاعٌ')], `Wazan ${A('فَعَّلَ')} masdarnya ${A('تَفْعِيل')}.`),
    P('Yang bermula dengan ta', 'Huruf sebelum akhir ditukar kepada dhammah.', jadual(['Fi\'il', 'Masdar'], ['تَعَلَّمَ', 'تَعَلُّمٌ'], ['تَعَاوَنَ', 'تَعَاوُنٌ'])),
    P('Yang bermula dengan alif', 'Huruf ketiga berkasrah, dan tambah alif sebelum huruf akhir.', jadual(['Fi\'il', 'Masdar'], ['اِجْتَهَدَ', 'اِجْتِهَادٌ'], ['اِسْتَخْدَمَ', 'اِسْتِخْدَامٌ'], ['اِنْطَلَقَ', 'اِنْطِلَاقٌ'])),
    S(`Apakah masdar bagi ${A('اِحْتَرَمَ')}?`, [A('اِحْتِرَامٌ'), A('مُحْتَرِمٌ'), A('تَحْرِيمٌ')], 'Kasrah pada huruf ketiga, alif sebelum huruf akhir.'),
    P('Tiga huruf: dihafal', 'Tiada satu peraturan sahaja. Hafal yang kerap digunakan.', jadual(null, ['كَتَبَ: كِتَابَةٌ', 'قَرَأَ: قِرَاءَةٌ'], ['دَخَلَ: دُخُولٌ', 'خَرَجَ: خُرُوجٌ'], ['ذَهَبَ: ذَهَابٌ', 'نَجَحَ: نَجَاحٌ'])),
    P('Bila guna masdar?', `Selepas kata seperti "suka", "wajib" dan "kerana". Masdar boleh menggantikan ${A('أَنْ')} dengan mudhari'.`, senarai(['أُرِيدُ أَنْ أُسَاعِدَ الفُقَرَاءَ', 'Saya mahu membantu orang miskin.'], ['أُرِيدُ مُسَاعَدَةَ الفُقَرَاءِ', 'Saya mahu membantu orang miskin. (guna masdar)'])),
  ],
  kamus: [['masdar', 'Nama bagi perbuatan. Tidak menunjukkan masa.'], ...KERJA.filter(v => v.k !== 'نَظَرَ').map(v => [A(v.k === 'سَافَرَ' ? 'سَفَرٌ' : N(v.d)), `Masdar bagi ${A(v.k)}: ${v.m}.`])],
  nota: [
    { h: 'Pasangan yang tetap.', c: jadual(['Fi\'il', 'Masdar'], ...Object.values(BAB).map(z => [z.k, z.d])), g: ['masdar-pilih', 'masdar-fiil', 'masdar-taip'] },
    { h: 'Tiga huruf: hafal.', c: `${A('جُلُوسٌ، دُخُولٌ، خُرُوجٌ، حُضُورٌ')} ikut wazan ${A('فُعُول')}.`, g: ['masdar-asas'] },
    { h: `Masdar ${A('فَاعَلَ')} ialah ${A('مُفَاعَلَة')} dengan fathah.`, c: `${A('مُشَارَكَةٌ، مُحَافَظَةٌ، مُسَاعَدَةٌ')}`, g: ['masdar-pilih', 'masdar-ayat'], awas: 1 },
  ],
  soalan: [
    G('masdar-pilih', 1, 'Pilih masdar', () => { const v = pick(MASDAR), a = N(v.d), w = unik([N(v.f), N(v.u), v.y]); return { q: soalan('Pilih <b>masdar</b> bagi fi\'il ini.', v.k), a, w, m: `Perbuatan ${v.m}`, c: [[lbl([v.k, ''], [BAB[v.b].k, 'wazan', 'nyala']), `Kenal wazannya: ${A(BAB[v.b].k)}.`], [lbl([BAB[v.b].k, 'fi\'il'], [BAB[v.b].d, 'masdar', 'jadi']), 'Pasangan masdarnya tetap.'], [banding(v, 'd'), `Jawapannya ${A(a)}.`]] }; }),
    G('masdar-asas', 1, 'Masdar fi\'il tiga huruf', () => { const v = pick(MUJARRAD.filter(v => v.k !== 'نَظَرَ')), a = N(v.d); return { q: soalan('Pilih <b>masdar</b> bagi fi\'il ini.', v.k), a, w: [N(v.f), N(v.u), v.y].slice(0, 3), m: `Perbuatan ${v.m}`, c: [[lbl([v.k, v.m]), 'Fi\'il ini tiga huruf. Masdarnya perlu dihafal.'], [lbl([N(v.f), 'pembuat', 'buang'], [N(v.u), 'yang dikenakan', 'buang']), 'Tolak dahulu yang pasti bukan masdar.'], [lbl([v.k], [a, 'masdar', 'jadi']), `Sebut berpasangan: ${A(`${v.k}، ${a}`)}.`]] }; }),
    G('masdar-fiil', 2, 'Masdar kepada fi\'il', () => { const v = pick(MASDAR), w = babLain(v).map(b => isiWazan(BAB[b].k, v.a)); return { q: soalan('Masdar ini daripada fi\'il yang mana?', N(v.d)), a: v.k, w, m: `Maksud fi'il: ${v.m}`, c: [[lbl([akarNyala(v.d, v.a), 'huruf berwarna: akar']), `Akarnya ${A(rapat(v.a))}.`], [lbl([BAB[v.b].d, 'wazan masdar', 'nyala'], [BAB[v.b].k, 'fi\'ilnya', 'jadi']), 'Padankan wazan masdar dengan fi\'ilnya.'], [A(v.k), `Jawapannya ${A(v.k)}.`]] }; }),
    G('masdar-ayat', 2, 'Masdar dalam ayat', () => { const [d, a, x, w, ms] = pick(MASDAR_AYAT), aa = a.replace(/^ا\u0650/, 'ا'); return { q: soalan(`<b>${ms}</b><br>Pilih perkataan yang sesuai.`, `${d} ${KOSONG}${x ? ' ' + x : ''}.`), a: aa, w: w.map(y => y.replace(/^ا\u0650/, 'ا')), c: [[lbl([d, '', 'nyala'], [KOSONG, 'perlu kata nama'], ...(x ? [[x, 'mudhaf ilaih']] : [])), 'Tempat kosong perlukan nama perbuatan, bukan fi\'il dan bukan pembuat.'], [lbl([d], [aa, 'masdar', 'jadi'], ...(x ? [[x]] : [])), `Jawapannya ${A(aa)}.`]] }; }),
    G('masdar-taip', 2, 'Taip masdar', () => { const v = pick(MASDAR); return { jenis: 'taip', q: soalan('Taip <b>masdar</b> bagi fi\'il ini.', v.k), terima: v.d, m: `Perbuatan ${v.m}`, c: [[lbl([v.k], [BAB[v.b].k, 'wazan', 'nyala']), `Wazannya ${A(BAB[v.b].k)}.`], [lbl([BAB[v.b].d, 'wazan masdar', 'nyala']), `Masdarnya ikut ${A(BAB[v.b].d)}.`], [lbl([akarNyala(v.d, v.a), 'jawapan']), `Taip ${A(v.d)}. Baris tidak wajib, tetapi hamzah mesti betul.`]] }; }),
  ],
}, {
  id: 'alat', n: 'Ism alat', ar: 'اِسْمُ الآلَةِ', aras: 2, kira: { a3: 16 },
  apa: 'Kunci, gunting, mesin basuh: nama alat',
  kunci: [`Empat wazan alat: ${A('مِفْعَال، مِفْعَلَة، مِفْعَل، فَعَّالَة')}.`, 'Mim pada ism alat berbaris <b>kasrah</b>.', `Mesin moden biasanya ikut ${A('فَعَّالَة')}.`],
  jerat: `${A('مِفْعَل')} dengan kasrah ialah alat. ${A('مَفْعَل')} dengan fathah ialah tempat, seperti ${A('مَلْعَب')}.`,
  corak: [[lbl(['مِفْعَال', 'مِفْتَاح', 'nyala'], ['مِفْعَلَة', 'مِكْنَسَة', 'nyala'], ['مِفْعَل', 'مِصْعَد', 'nyala'], ['فَعَّالَة', 'غَسَّالَة', 'nyala']), 'Empat wazan']],
  kad: [
    P('Nama bagi alat', 'Ism alat ialah nama benda yang digunakan untuk membuat sesuatu kerja.', tukar('فَتَحَ', 'مِفْتَاحٌ')),
    P('Empat acuan', 'Hafal satu contoh bagi setiap acuan.', jadual(['Wazan', 'Contoh', 'Maksud'], ['مِفْعَال', 'مِفْتَاحٌ', 'kunci'], ['مِفْعَلَة', 'مِكْنَسَةٌ', 'penyapu'], ['مِفْعَل', 'مِصْعَدٌ', 'lif'], ['فَعَّالَة', 'ثَلَّاجَةٌ', 'peti sejuk'])),
    S(`Apakah wazan ${A('مِصْبَاحٌ')}?`, [A('مِفْعَال'), A('مِفْعَلَة'), A('فَعَّالَة')], 'Ada alif sebelum huruf akhir.'),
    P('Mim kasrah, bukan fathah', 'Mim berkasrah ialah alat. Mim berfathah ialah tempat.', lbl(['مِلْعَقَةٌ', 'sudu: alat', 'jadi'], ['مَلْعَبٌ', 'padang: tempat', 'nyala'])),
    P('Dalam ayat', `Alat biasanya datang selepas ${A('بِـ')} yang bermaksud "dengan".`, senarai(...[ALAT[0], ALAT[5], ALAT[13]].map(a => [a.ay, a.ms]))),
    S(`Pilih yang sesuai.${A(`أَكَلَ الطِّفْلُ الأَرُزَّ بِ${KOSONG}`, 'besar')}`, [A('المِلْعَقَةِ'), A('المِفْتَاحِ'), A('المِكْنَسَةِ')], 'Makan nasi dengan sudu.'),
  ],
  kamus: [['ism alat', 'Nama alat yang dibina daripada fi\'il.'], ...ALAT.map(a => [A(N(a.k)), besarkan(a.m) + `. Wazan ${A(a.w)}.`])],
  nota: [
    { h: 'Empat wazan ism alat.', c: `${A('مِفْعَال، مِفْعَلَة، مِفْعَل، فَعَّالَة')}`, g: ['alat-wazan', 'alat-taip', 'alat-bina'] },
    { h: 'Mim berkasrah.', c: `${A('مِفْتَاحٌ')}, bukan ${A('مَفْتَاحٌ')}`, g: ['alat-wazan', 'alat-taip'], awas: 1 },
    { h: 'Bina ayat dengan "menggunakan" atau "dengan".', c: `${A('فَتَحْتُ البَابَ بِالمِفْتَاحِ')}`, g: ['alat-ayat', 'alat-maksud'] },
  ],
  soalan: [
    G('alat-maksud', 1, 'Maksud alat', () => { const [a, ...w] = ambil(ALAT, 4); return { q: soalan('Apakah maksud perkataan ini?', N(a.k)), a: a.m, w: w.map(x => x.m), m: a.ms, c: [[lbl([akarNyala(a.k, a.a), 'huruf berwarna: akar']), `Akarnya ${A(rapat(a.a))}.`], [A(a.ay, 'besar'), `${a.ms} Jadi, ${A(N(a.k))} ialah ${a.m}.`]] }; }),
    G('alat-wazan', 1, 'Wazan ism alat', () => { const a = pick(ALAT), W4 = ['مِفْعَال', 'مِفْعَلَة', 'مِفْعَل', 'فَعَّالَة']; return { q: soalan('Apakah wazan perkataan ini?', N(a.k)), a: a.w, w: W4.filter(x => x !== a.w), m: besarkan(a.m), c: [[lbl([akarNyala(a.k, a.a), 'huruf berwarna: akar']), 'Asingkan akar daripada huruf tambahan.'], [lbl([akarNyala(a.w, 'فعل'), 'wazan'], [akarNyala(a.k, a.a), 'perkataan']), `Wazannya ${A(a.w)}.`]] }; }),
    G('alat-ayat', 1, 'Pilih alat yang sesuai', () => {
      const L = [['فَتَحْتُ البَابَ', 'مِفْتَاح', 'Saya membuka pintu dengan kunci.'], ['قَطَعَ النَّجَّارُ الخَشَبَ', 'مِنْشَار', 'Tukang kayu memotong kayu dengan gergaji.'], ['كَنَسَتِ البِنْتُ الغُرْفَةَ', 'مِكْنَسَة', 'Anak perempuan itu menyapu bilik dengan penyapu.'], ['رَسَمَ الطَّالِبُ خَطًّا', 'مِسْطَرَة', 'Pelajar itu melukis garisan dengan pembaris.'], ['أَكَلَ الطِّفْلُ الأَرُزَّ', 'مِلْعَقَة', 'Kanak-kanak itu makan nasi dengan sudu.'], ['غَسَلَتِ الأُمُّ المَلَابِسَ', 'غَسَّالَة', 'Ibu membasuh pakaian dengan mesin basuh.'], ['ذَهَبَ الوَلَدُ إِلَى المَدْرَسَةِ', 'دَرَّاجَة', 'Budak lelaki itu pergi ke sekolah dengan basikal.']];
      const [x, ...w] = shuffle(L), f = k => al(k) + 'ِ';
      return { q: soalan('Pilih alat yang sesuai.', `${x[0]} بِـ ${KOSONG}.`), a: f(x[1]), w: w.slice(0, 3).map(y => f(y[1])), m: x[2], c: [[A(x[0], 'besar'), 'Fahami kerjanya dahulu. Alat apa yang digunakan?'], [A(`${x[0]} بِ${f(x[1])}`, 'besar'), x[2]]] };
    }),
    G('alat-bina', 2, 'Bina ism alat daripada fi\'il', () => { const [f, k] = pick([['فَتَحَ', 'مِفْتَاح'], ['نَشَرَ', 'مِنْشَار'], ['حَرَثَ', 'مِحْرَاث'], ['كَنَسَ', 'مِكْنَسَة'], ['سَطَرَ', 'مِسْطَرَة'], ['طَرَقَ', 'مِطْرَقَة'], ['صَعِدَ', 'مِصْعَد'], ['ثَقَبَ', 'مِثْقَب'], ['غَسَلَ', 'غَسَّالَة']]), a = ALAT.find(x => x.k === k), v = [...a.a]; return { q: soalan('Pilih <b>ism alat</b> bagi fi\'il ini.', f), a: N(k), w: [N(isiWazan('فَاعِل', a.a)), N(isiWazan('مَفْعُول', a.a))], m: besarkan(a.m), c: [[lbl([akarNyala(f, a.a), 'akar']), `Akarnya ${A(rapat(v))}.`], [lbl([akarNyala(a.w, 'فعل'), 'wazan alat'], [akarNyala(k, a.a), a.m]), `Nama alatnya ikut ${A(a.w)}: ${A(N(k))}.`]] }; }),
    G('alat-taip', 2, 'Taip ism alat', () => { const a = pick(ALAT.filter(x => !x.m.includes('atau'))); return { jenis: 'taip', q: soalan(`Taip perkataan Arab untuk <b>${a.m}</b>. Wazannya:`, a.w), terima: a.k, m: a.ms, c: [[lbl([rapat(a.a), 'akar', 'nyala'], [akarNyala(a.w, 'فعل'), 'wazan']), `Akarnya ${A(rapat(a.a))}. Masukkan ke dalam wazan.`], [lbl([akarNyala(a.k, a.a), a.m]), `Taip ${A(a.k)}. Baris tidak wajib.`]] }; }),
  ],
}];
