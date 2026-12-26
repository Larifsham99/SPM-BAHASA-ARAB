// Bab: fi'il amr dan larangan, fi'il mudhari' manshub dan majzum.
import { A, P, S, G, KOSONG, soalan, lbl, tukar, jadual, senarai, pick, shuffle, ambil, DIRI_BIL, NAMA_BIL, sebut, sebutMs, besarkan, kecilkan, milik, mudhari, amr, hujung, pangkal, DHAMIR, MAKSUD_DIRI, buang } from '../bina.js';
import { SALIM, ORANG, KERJA, kerja } from '../kata.js';

const W = (k, n = 1) => A(hujung(k, n));
const ANDA = ['anta', 'antumaL', 'antum', 'anti', 'antumaP', 'antunna'];
const SERU = { anta: [['يَا مُحَمَّدُ', 'Wahai Muhammad'], ['يَا وَلَدُ', 'Wahai budak lelaki'], ['يَا طَالِبُ', 'Wahai pelajar']], anti: [['يَا فَاطِمَةُ', 'Wahai Fatimah'], ['يَا بِنْتُ', 'Wahai budak perempuan'], ['يَا طَالِبَةُ', 'Wahai pelajar perempuan']], antumaL: [['يَا وَلَدَانِ', 'Wahai dua budak lelaki'], ['يَا طَالِبَانِ', 'Wahai dua pelajar']], antumaP: [['يَا بِنْتَانِ', 'Wahai dua budak perempuan'], ['يَا طَالِبَتَانِ', 'Wahai dua pelajar perempuan']], antum: [['يَا أَوْلَادُ', 'Wahai budak-budak'], ['يَا طُلَّابُ', 'Wahai para pelajar'], ['يَا مُسْلِمُونَ', 'Wahai orang Islam']], antunna: [['يَا بَنَاتُ', 'Wahai budak-budak perempuan'], ['يَا طَالِبَاتُ', 'Wahai para pelajar perempuan']] };
const SIAPA = { anta: 'seorang lelaki', anti: 'seorang perempuan', antumaL: 'dua orang', antumaP: 'dua orang', antum: 'ramai lelaki', antunna: 'ramai perempuan' };
// [fi'il, pelengkap, terjemahan suruhan]. Pelengkap bertanda * ialah benda milik orang yang disuruh.
const SURUH = [['نَظَّفَ', 'غُرْفَة*', 'bersihkan bilik anda'], ['رَتَّبَ', 'كُتُب*', 'susun buku-buku anda'], ['رَاجَعَ', 'دُرُوس*', 'ulang kaji pelajaran anda'], ['أَحْضَرَ', 'كِتَاب*', 'bawa buku anda'], ['اِسْتَخْدَمَ', 'قَلَم*', 'gunakan pen anda'], ['اِحْتَرَمَ', 'مُعَلِّم*', 'hormati guru anda'], ['سَاعَدَ', 'صَدِيق*', 'bantu kawan anda'], ['أَغْلَقَ', 'هَاتِف*', 'tutup telefon anda'], ['غَسَلَ', 'ثَوْب*', 'basuh baju anda'], ['اِنْتَظَرَ', 'صَدِيق*', 'tunggu kawan anda'],
  ['ذَهَبَ', 'إِلَى المَسْجِدِ', 'pergi ke masjid'], ['جَلَسَ', 'فِي القَاعَةِ', 'duduk di dalam dewan'], ['اِسْتَمَعَ', 'إِلَى النَّصِيحَةِ', 'dengar nasihat itu'], ['حَافَظَ', 'عَلَى الصِّحَّةِ', 'jaga kesihatan'], ['اِبْتَعَدَ', 'عَنِ الكَسَلِ', 'jauhi kemalasan'], ['اِجْتَهَدَ', 'فِي العَمَلِ', 'bersungguh-sungguh dalam kerja'], ['تَكَلَّمَ', 'بِأَدَبٍ', 'bercakap dengan sopan'], ['اِشْتَرَكَ', 'فِي النَّشَاطِ', 'sertai aktiviti itu'], ['كَتَبَ', 'رِسَالَةً', 'tulis sepucuk surat'], ['بَحَثَ', 'عَنِ الكِتَابِ', 'cari buku itu']];
const LARANG = [['لَعِبَ', 'فِي الشَّارِعِ', 'bermain di jalan'], ['خَرَجَ', 'مِنَ الفَصْلِ', 'keluar dari bilik darjah'], ['شَرِبَ', 'مَاءً بَارِدًا', 'minum air sejuk'], ['تَكَلَّمَ', 'بِصَوْتٍ عَالٍ', 'bercakap dengan suara kuat'], ['جَلَسَ', 'عَلَى الأَرْضِ', 'duduk di atas lantai'], ['اِسْتَخْدَمَ', 'هَاتِف*', 'gunakan telefon anda'], ['سَافَرَ', 'فِي اللَّيْلِ', 'mengembara pada waktu malam'], ['رَكِبَ', 'دَرَّاجَةً قَدِيمَةً', 'menaiki basikal lama'], ['غَسَلَ', 'سَيَّارَة*', 'basuh kereta anda'], ['أَغْلَقَ', 'نَافِذَة*', 'tutup tingkap anda'], ['نَظَرَ', 'إِلَى الشَّمْسِ', 'melihat matahari'], ['اِبْتَعَدَ', 'عَنْ أُسْرَة*', 'menjauhi keluarga anda']];
const lengkap = (o, d) => o.endsWith('*') ? o.split(' ').map(x => x.endsWith('*') ? milik(x.slice(0, -1), d, o.includes(' ') ? 'j' : 'n') : x).join(' ') : o;
const JADUAL_AMR = v => jadual(null, ...['anta', 'anti', 'antumaL', 'antum', 'antunna'].map(d => [DHAMIR[d], amr(v, d)]));

// ---------- alat nashab dan jazam ----------
const NASHAB = [['أَنْ', 'untuk, supaya'], ['لَنْ', 'tidak akan'], ['كَيْ', 'supaya'], ['حَتَّى', 'sehingga, supaya']];
const TUJUAN = [['المَكْتَبَةِ', 'perpustakaan', 'بَحَثَ'], ['المَلْعَبِ', 'padang', 'شَاهَدَ'], ['الجَامِعَةِ', 'universiti', 'دَرَسَ'], ['المَسْجِدِ', 'masjid', 'حَفِظَ'], ['المَدِينَةِ', 'bandar', 'شَارَكَ'], ['القَاعَةِ', 'dewan', 'اِسْتَقْبَلَ'], ['البَيْتِ', 'rumah', 'رَاجَعَ']];
const DIA = ['l1', 'l2', 'lR', 'p1', 'p2', 'pR'], LAZIM = KERJA.filter(v => !v.r);
// Perbuatan baik tidak dijadikan ayat nafi, supaya tiada ayat seperti "tidak menghormati ibu bapa".
const BAIK = new Set(['ذَهَبَ', 'حَفِظَ', 'شَكَرَ', 'سَاعَدَ', 'حَافَظَ', 'سَافَرَ', 'أَكْرَمَ', 'شَجَّعَ', 'تَكَلَّمَ', 'اِجْتَهَدَ', 'اِحْتَرَمَ', 'اِسْتَمَعَ', 'اِبْتَعَدَ', 'اِسْتَقْبَلَ', 'رَاجَعَ', 'فَهِمَ', 'دَرَسَ']), NAFI = LAZIM.filter(v => !BAIK.has(v.k));
const punca = { manshub: 'manshub', majzum: 'majzum', marfu: 'marfu\'' };
const cara5 = (d, kes) => /^(hum|antum)$|[LP]$|^anti$/.test(d) ? 'Bentuk ini berakhir dengan nun. Bila manshub atau majzum, nun itu <b>dibuang</b>.' : /unna$/.test(d) ? 'Nun ramai perempuan tidak dibuang. Bentuknya kekal.' : kes === 'manshub' ? 'Tukar dhammah di hujung kepada <b>fathah</b>.' : 'Tukar dhammah di hujung kepada <b>sukun</b>.';
const ekor = k => /[او]$/.test(k) || /نَ$/.test(k) ? 2 : 1;
const lain3 = (v, d, a) => [...new Set([mudhari(v, d), mudhari(v, d, 'manshub'), mudhari(v, d, 'majzum'), ...shuffle(['huwa', 'humaL', 'hum', 'hiya', 'hunna']).map(x => mudhari(v, x, 'manshub'))])].filter(x => x !== a).slice(0, 3);

export default [{
  id: 'amr', n: 'Suruhan dan larangan', ar: 'فِعْلُ الأَمْرِ وَالنَّهْيُ', aras: 2, kira: { a1: 13 },
  apa: 'Tulislah, dan jangan tulis',
  kunci: ['Amr dibina daripada mudhari\': buang huruf depan, matikan hujung.', 'Hujung amr ikut orang yang disuruh.', `Larangan: ${A('لَا')} + mudhari' majzum.`],
  jerat: `Selepas ${A('لَا')} larangan, nun dibuang: ${A('لَا تَلْعَبُوا')}, bukan ${A('لَا تَلْعَبُونَ')}.`,
  corak: [[lbl(['اُكْتُبْ', 'amr', 'jadi'], ['يَا طَالِبُ', 'orang yang disuruh', 'nyala']), 'Suruhan'], [lbl(['لَا', 'jangan', 'nyala'], ['تَكْتُبْ', 'mudhari\' majzum', 'jadi']), 'Larangan']],
  kad: [
    P('Suruhan kepada seorang', 'Untuk menyuruh seorang lelaki, hujung fi\'il amr bersukun.', lbl([hujung('اِجْلِسْ'), 'duduklah'], [hujung('اِفْتَحْ'), 'bukalah'], [hujung('نَظِّفْ'), 'bersihkanlah'])),
    P('Hujung ikut orang yang disuruh', 'Perempuan, dua orang dan ramai ada hujung masing-masing.', jadual(['Siapa', 'Amr'], ['seorang lelaki', W('اُكْتُبْ')], ['seorang perempuan', W('اُكْتُبِي')], ['dua orang', W('اُكْتُبَا')], ['ramai lelaki', W('اُكْتُبُوا', 2)], ['ramai perempuan', W('اُكْتُبْنَ')])),
    S(`Pilih fi'il amr yang sesuai.${A(`${KOSONG} إِلَى المَسْجِدِ يَا فَاطِمَةُ`, 'besar')}`, [A('اِذْهَبِي'), A('اِذْهَبْ'), A('اِذْهَبُوا')], 'Fatimah seorang perempuan. Hujungnya ya.'),
    P('Cara bina amr', '1. Ambil mudhari\'.<br>2. Buang huruf depan.<br>3. Matikan huruf akhir.<br>4. Jika huruf pertama sukun, tambah alif di depan supaya boleh dibaca.', tukar('يَجْلِسُ', 'جْلِسْ', 'اِجْلِسْ')),
    P('Alif berbaris apa?', 'Tengok huruf kedua terakhir pada mudhari\'. Jika dhammah, alif berbaris dhammah. Jika tidak, kasrah.', jadual(['Mudhari\'', 'Amr'], ['يَكْتُبُ', W2('اُكْتُبْ')], ['يَفْتَحُ', W2('اِفْتَحْ')], ['يَجْلِسُ', W2('اِجْلِسْ')])),
    P(`Wazan ${A('أَفْعَلَ')} guna hamzah`, `Fi'il seperti ${A('أَرْسَلَ')} dan ${A('أَغْلَقَ')} ada hamzah berbaris fathah pada amrnya. Jangan tinggalkan hamzah itu.`, lbl([pangkal('أَرْسِلْ'), 'hantarlah'], [pangkal('أَغْلِقْ'), 'tutuplah'])),
    S(`Pilih fi'il amr yang sesuai.${A(`${KOSONG} يَا أَوْلَادُ`, 'besar')}`, [A('اِجْتَهِدُوا'), A('اِجْتَهَدُوا'), A('اِجْتَهِدْنَ')], 'Ramai lelaki, jadi waw dan alif. Huruf ha berkasrah kerana suruhan.'),
    P('Larangan', `Letak ${A('لَا')} di depan mudhari', kemudian majzumkan. Hujungnya sama seperti amr.`, jadual(['Siapa', 'Larangan'], ['seorang lelaki', A('لَا ' + hujung('تَلْعَبْ'))], ['seorang perempuan', A('لَا ' + hujung('تَلْعَبِي'))], ['ramai lelaki', A('لَا ' + hujung('تَلْعَبُوا', 2))], ['ramai perempuan', A('لَا ' + hujung('تَلْعَبْنَ'))])),
    S(`Pilih yang betul.${A(`لَا ${KOSONG} البَابَ يَا طُلَّابُ`, 'besar')}`, [A('تَفْتَحُوا'), A('تَفْتَحُونَ'), A('اِفْتَحُوا')], `Selepas ${A('لَا')} larangan, buang nun.`),
  ],
  kamus: [['amr', 'Fi\'il suruhan.'], ['nahyi', 'Larangan: لَا + mudhari\' majzum.'], ['munada', 'Orang yang diseru selepas يَا.']],
  nota: [
    { h: 'Hujung amr ikut orang yang disuruh.', c: `${A('اُكْتُبْ، اُكْتُبِي، اُكْتُبَا، اُكْتُبُوا، اُكْتُبْنَ')}`, g: ['amr-pilih', 'amr-siapa', 'amr-taip'] },
    { h: `${A('لَا')} larangan: majzum.`, c: `${A('لَا تَكْتُبْ')}, ${A('لَا تَكْتُبُوا')}`, g: ['amr-larang', 'amr-silap'], awas: 1 },
    { h: `Amr bagi ${A('أَفْعَلَ')} mesti ada hamzah.`, c: `${A('أَرْسِلْ')}, ${A('أَحْضِرْ')}, ${A('أَغْلِقْ')}`, g: ['amr-taip', 'amr-pilih'], awas: 1 },
  ],
  soalan: [
    G('amr-pilih', 1, 'Pilih fi\'il amr', () => {
      const [k, o, ms] = pick(SURUH), v = kerja(k), d = pick(ANDA), [s, sm] = pick(SERU[d]), a = amr(v, d), w = ambil(ANDA.map(x => amr(v, x)).filter(x => x !== a), 3);
      return { q: soalan('Pilih fi\'il amr yang sesuai.', `${KOSONG} ${lengkap(o, d)}، ${s}.`), a, w, m: `${besarkan(ms)}, ${kecilkan(sm)}.`, c: [[lbl([KOSONG], [lengkap(o, d)], [s, SIAPA[d], 'nyala']), `Tengok siapa yang diseru: ${SIAPA[d]}.`], [JADUAL_AMR(v), 'Setiap orang ada hujungnya.'], [lbl([hujung(a, ekor(a)), SIAPA[d]], [lengkap(o, d)], [s]), `Jawapannya ${A(a)}.`]] };
    }),
    G('amr-siapa', 1, 'Siapa yang disuruh', () => {
      const [k, o, ms] = pick(SURUH.filter(x => !x[1].endsWith('*'))), v = kerja(k), d = pick(['anta', 'anti', 'antumaL', 'antum', 'antunna']), [s, sm] = pick(SERU[d]), k1 = amr(v, d), w = ambil(['anta', 'anti', 'antumaL', 'antum', 'antunna'].filter(x => x !== d), 3).map(x => pick(SERU[x])[0]);
      return { q: soalan('Pilih orang yang sesuai diseru.', `${k1} ${o}، ${KOSONG}.`), a: s, w, m: `${besarkan(ms)}, ${kecilkan(sm)}.`, c: [[lbl([hujung(k1, ekor(k1), 'nyala'), 'tengok hujungnya'], [o], [KOSONG]), 'Hujung fi\'il amr memberitahu siapa yang disuruh.'], [JADUAL_AMR(v), `${A(k1)} untuk ${SIAPA[d]}.`], [lbl([k1], [o], [s, SIAPA[d], 'jadi']), `Jawapannya ${A(s)}.`]] };
    }),
    G('amr-taip', 2, 'Taip fi\'il amr', () => {
      const v = kerja(pick(SURUH)[0]), d = pick(['anta', 'anta', 'anti', 'antum']), a = amr(v, d);
      return { jenis: 'taip', q: soalan(`Tukar kepada fi'il amr untuk ${A(DHAMIR[d])}.`, v.y), terima: a, m: `Maksud fi'il: ${v.m}`, c: [[lbl([pangkal(v.y, 1, 'buang'), 'buang huruf depan']), 'Mulakan dengan mudhari\'. Buang huruf ya di depan.'], [lbl([amr(v, 'anta'), 'untuk seorang lelaki']), v.k.startsWith('أ') ? `Wazan ${A('أَفْعَلَ')}: letak hamzah berbaris fathah di depan.` : /^ا/.test(a) ? 'Huruf pertama sukun, jadi tambah alif di depan.' : 'Huruf pertama sudah berbaris, jadi tidak perlu alif.'], [lbl([hujung(a, ekor(a)), SIAPA[d]]), `Hujungnya untuk ${SIAPA[d]}: ${A(a)}.`]] };
    }),
    G('amr-larang', 2, 'Pilih bentuk larangan', () => {
      const [k, o, ms] = pick(LARANG), v = kerja(k), d = pick(ANDA), [s, sm] = pick(SERU[d]), a = mudhari(v, d, 'majzum'), w = [...new Set([mudhari(v, d), amr(v, d), ...shuffle(ANDA).map(x => mudhari(v, x, 'majzum'))])].filter(x => x !== a).slice(0, 3);
      return { q: soalan('Pilih bentuk yang betul untuk melarang.', `لَا ${KOSONG} ${lengkap(o, d)}، ${s}.`), a, w, m: `Jangan ${ms}, ${kecilkan(sm)}.`, c: [[lbl(['لَا', 'jangan', 'nyala'], [KOSONG, 'mudhari\' majzum'], [lengkap(o, d)], [s, SIAPA[d], 'nyala']), `${A('لَا')} larangan memajzumkan mudhari'. Orang yang dilarang: ${SIAPA[d]}.`], [tukar(mudhari(v, d), a), cara5(d, 'majzum')], [lbl(['لَا'], [a, 'majzum', 'jadi'], [lengkap(o, d)], [s]), `Jawapannya ${A(a)}.`]] };
    }),
    G('amr-silap', 2, 'Betulkan larangan yang silap', () => {
      const [k, o, ms] = pick(LARANG), v = kerja(k), d = pick(['anti', 'antum', 'antumaL', 'anta']), [s, sm] = pick(SERU[d]), a = mudhari(v, d, 'majzum'), x = mudhari(v, d);
      return { q: soalan('Perkataan bergaris silap. Pilih yang betul.', `لَا <u>${x}</u> ${lengkap(o, d)}، ${s}.`), a, w: [...new Set([amr(v, d), ...shuffle(ANDA).map(y => mudhari(v, y, 'majzum'))])].filter(y => y !== a).slice(0, 2), m: `Jangan ${ms}, ${kecilkan(sm)}.`, c: [[lbl(['لَا', 'jangan', 'nyala'], [hujung(x, 1, 'buang'), 'masih marfu\'']), `Selepas ${A('لَا')} larangan, mudhari' mesti majzum.`], [tukar(x, a), cara5(d, 'majzum')]] };
    }),
  ],
}, {
  id: 'mudhari', n: 'Mudhari\' manshub dan majzum', ar: 'نَصْبُ المُضَارِعِ وَجَزْمُهُ', aras: 2, kira: { a1: 14, a2: 6, d: 4 },
  apa: `Selepas ${A('لَنْ، أَنْ، كَيْ، لَمْ')}, hujung fi'il berubah`,
  kunci: [`${A('أَنْ، لَنْ، كَيْ، حَتَّى، لِـ')}: manshub, tanda fathah.`, `${A('لَمْ')} dan ${A('لَا')} larangan: majzum, tanda sukun.`, 'Bentuk yang ada nun: buang nun. Kecuali ramai perempuan.'],
  jerat: `${A('لَمْ يَذْهَبُونَ')} silap. Buang nun dan tambah alif: ${A('لَمْ يَذْهَبُوا')}.`,
  corak: [[lbl(['لَنْ', 'alat', 'nyala'], [hujung('يَكْتُبَ'), 'fathah']), 'Manshub'], [lbl(['لَمْ', 'alat', 'nyala'], [hujung('يَكْتُبْ'), 'sukun']), 'Majzum'], [lbl(['لَنْ، لَمْ', 'alat', 'nyala'], [hujung('يَكْتُبُوا', 1), 'nun dibuang']), 'Lima fi\'il']],
  kad: [
    P('Asalnya dhammah', 'Fi\'il mudhari\' yang bersendirian berakhir dengan dhammah. Ia dipanggil marfu\'.', lbl([hujung('يَكْتُبُ'), 'marfu\''])),
    P('Alat yang memberi fathah', 'Lima perkataan ini membuat mudhari\' selepasnya <b>manshub</b>: hujungnya fathah.', jadual(null, ['أَنْ', 'untuk, supaya'], ['لَنْ', 'tidak akan'], ['كَيْ', 'supaya'], ['حَتَّى', 'sehingga, supaya'], ['لِـ', 'untuk'])),
    S(`Pilih yang betul.${A(`لَنْ ${KOSONG} الوَلَدُ`, 'besar')}`, [A('يَلْعَبَ'), A('يَلْعَبُ'), A('يَلْعَبْ')], `${A('لَنْ')} memberi fathah.`),
    P('Alat yang memberi sukun', `${A('لَمْ')} bermaksud "tidak" untuk masa lepas. Ia membuat mudhari' <b>majzum</b>: hujungnya sukun.`, lbl(['لَمْ', 'tidak', 'nyala'], [hujung('يَكْتُبْ'), 'majzum'], ['أَحْمَدُ', 'Ahmad'])),
    S(`Pilih yang betul.${A(`الطَّالِبُ لَمْ ${KOSONG} إِلَى المَدْرَسَةِ`, 'besar')}`, [A('يَذْهَبْ'), A('يَذْهَبُ'), A('ذَهَبَ')], `${A('لَمْ')} diikuti mudhari' yang bersukun, walaupun maksudnya masa lepas.`),
    P('Lima fi\'il yang ada nun', 'Bentuk dua orang, ramai lelaki dan "anda perempuan" berakhir dengan nun. Bila manshub atau majzum, nun itu dibuang.', jadual(['Marfu\'', 'Manshub, majzum'], ['يَكْتُبُونَ', W('يَكْتُبُوا', 2)], ['يَكْتُبَانِ', W('يَكْتُبَا')], ['تَكْتُبِينَ', W('تَكْتُبِي')])),
    S(`Pilih yang betul.${A(`يُرِيدُ الطُّلَّابُ أَنْ ${KOSONG}`, 'besar')}`, [A('يَنْجَحُوا'), A('يَنْجَحُونَ'), A('يَنْجَحُ')], `${A('أَنْ')} membuang nun. Tambah alif selepas waw.`),
    P('Yang tidak berubah', 'Nun ramai perempuan tidak pernah dibuang.', lbl(['لَنْ', ''], ['يَكْتُبْنَ', 'kekal', 'nyala'], ['لَمْ', ''], ['يَكْتُبْنَ', 'kekal', 'nyala'])),
  ],
  kamus: [['manshub (fi\'il)', 'Mudhari\' selepas أَنْ dan kawan-kawannya. Tandanya fathah atau buang nun.'], ['majzum', 'Mudhari\' selepas لَمْ atau لَا larangan. Tandanya sukun atau buang nun.'], ['af\'al khamsah', 'Lima bentuk mudhari\' yang berakhir dengan nun: dua orang (2 bentuk), ramai lelaki (2 bentuk), anda perempuan.']],
  nota: [
    { h: `${A('أَنْ، لَنْ، كَيْ، حَتَّى، لِـ')}: fathah.`, c: `${A('أُرِيدُ أَنْ أَذْهَبَ')}: saya ingin pergi.`, g: ['mudhari-nashab', 'mudhari-tiga', 'mudhari-tujuan'] },
    { h: `${A('لَمْ')}: sukun.`, c: `${A('لَمْ أَذْهَبْ')}: saya tidak pergi.`, g: ['mudhari-jazam', 'mudhari-tiga', 'mudhari-alat'] },
    { h: 'Buang nun pada lima fi\'il.', c: `${A('لَنْ يَذْهَبُوا، لَمْ يَذْهَبَا، لَمْ تَذْهَبِي')}`, g: ['mudhari-silap', 'mudhari-nashab', 'mudhari-jazam'], awas: 1 },
  ],
  soalan: [
    G('mudhari-nashab', 1, `Fi'il selepas أَنْ dan لَنْ`, () => {
      const o = pick(ORANG), j = pick(DIA), mahu = pick([0, 1]), v = pick(mahu ? LAZIM : NAFI), d = DIRI_BIL[j], a = mudhari(v, d, 'manshub'), s = sebut(o, j), S1 = sebutMs(o, j), w = lain3(v, d, a);
      const depan = mahu ? `${j[0] === 'l' ? 'يُرِيدُ' : 'تُرِيدُ'} ${s} أَنْ` : `${s} لَنْ`;
      return { q: soalan('Pilih fi\'il yang betul.', `${depan} ${KOSONG} ${v.o[0]}.`), a, w, m: `${S1} ${mahu ? 'ingin' : 'tidak akan'} ${v.m} ${v.o[1]}.`, c: [[lbl([s, NAMA_BIL[j]], [mahu ? 'أَنْ' : 'لَنْ', 'memanshubkan', 'nyala'], [KOSONG]), `${A(mahu ? 'أَنْ' : 'لَنْ')} membuat mudhari' manshub.`], [tukar(mudhari(v, d), a), cara5(d, 'manshub')], [lbl([mahu ? 'أَنْ' : 'لَنْ'], [hujung(a, ekor(a)), 'manshub'], [v.o[0]]), `Jawapannya ${A(a)}.`]] };
    }),
    G('mudhari-jazam', 1, `Fi'il selepas لَمْ`, () => {
      const o = pick(ORANG), j = pick(DIA), v = pick(NAFI), d = DIRI_BIL[j], a = mudhari(v, d, 'majzum'), s = sebut(o, j), al = v.o[0].startsWith('ا'), w = lain3(v, d, a), obj = al ? '' : ` ${v.o[0]}`;
      return { q: soalan('Pilih fi\'il yang betul.', `${s} لَمْ ${KOSONG}${obj}.`), a, w, m: `${sebutMs(o, j)} tidak ${v.m}${al ? '' : ' ' + v.o[1]}.`, c: [[lbl([s, NAMA_BIL[j]], ['لَمْ', 'memajzumkan', 'nyala'], [KOSONG]), `${A('لَمْ')} membuat mudhari' majzum.`], [tukar(mudhari(v, d), a), cara5(d, 'majzum')], [lbl(['لَمْ'], [hujung(a, ekor(a)), 'majzum'], ...(al ? [] : [[v.o[0]]])), `Jawapannya ${A(a)}.`]] };
    }),
    G('mudhari-tujuan', 2, `Tujuan dengan لِـ dan كَيْ`, () => {
      const o = pick(ORANG), j = pick(DIA), [t, tm, k] = pick(TUJUAN), v = kerja(k), d = DIRI_BIL[j], li = pick([0, 1]), a0 = mudhari(v, d, 'manshub'), pakai = x => li ? 'لِ' + x : x, a = pakai(a0), s = sebut(o, j), w = lain3(v, d, a0).map(pakai);
      return { q: soalan('Pilih bentuk yang betul.', `${j[0] === 'l' ? 'ذَهَبَ' : 'ذَهَبَتِ'} ${s} إِلَى ${t} ${li ? '' : 'كَيْ '}${KOSONG} ${v.o[0]}.`), a, w, m: `${sebutMs(o, j)} pergi ke ${tm} untuk ${v.m} ${v.o[1]}.`, c: [[lbl([s, NAMA_BIL[j]], ['إِلَى ' + t], [li ? 'لِـ' : 'كَيْ', 'untuk, supaya', 'nyala'], [KOSONG]), `${A(li ? 'لِـ' : 'كَيْ')} memberitahu tujuan. Fi'il selepasnya manshub.`], [tukar(mudhari(v, d), a0), cara5(d, 'manshub')], [lbl([a, 'manshub', 'jadi'], [v.o[0]]), `Jawapannya ${A(a)}.`]] };
    }),
    G('mudhari-tiga', 2, 'Marfu\', manshub atau majzum', () => {
      const o = pick(ORANG), j = pick(['l1', 'p1']), v = pick(NAFI.filter(v => v.h)), d = DIRI_BIL[j], kes = pick(['marfu', 'manshub', 'majzum']), T = { marfu: ['', 'Tiada alat di depan'], manshub: ['لَنْ', 'لَنْ'], majzum: ['لَمْ', 'لَمْ'] }[kes], a = mudhari(v, d, kes), s = sebut(o, j);
      return { q: soalan('Pilih baris hujung yang betul.', `${s} ${T[0]} ${KOSONG} ${v.o[0]}.`.replace(/\s+/g, ' ')), a, w: ['marfu', 'manshub', 'majzum'].filter(x => x !== kes).map(x => mudhari(v, d, x)), m: `${sebutMs(o, j)} ${{ marfu: '', manshub: 'tidak akan ', majzum: 'tidak ' }[kes]}${v.m} ${v.o[1]}.`, c: [[lbl([s], ...(T[0] ? [[T[0], 'alat', 'nyala']] : []), [KOSONG], [v.o[0]]), T[0] ? `Ada ${A(T[0])} di depan fi'il.` : 'Tiada alat di depan fi\'il.'], [jadual(null, ['tiada alat', 'marfu\': dhammah'], ['لَنْ، أَنْ، كَيْ', 'manshub: fathah'], ['لَمْ', 'majzum: sukun']), `Jadi fi'il ini ${punca[kes]}.`], [lbl([hujung(a), punca[kes]]), `Jawapannya ${A(a)}.`]] };
    }),
    G('mudhari-alat', 2, 'Pilih alat yang sesuai', () => {
      const o = pick(ORANG), j = pick(['l1', 'p1']), v = pick(NAFI.filter(v => v.h)), d = DIRI_BIL[j], kes = pick(['manshub', 'majzum']), a = kes === 'manshub' ? 'لَنْ' : 'لَمْ', k = mudhari(v, d, kes), s = sebut(o, j);
      return { q: soalan('Pilih perkataan yang sesuai dengan baris fi\'il.', `${s} ${KOSONG} ${k} ${v.o[0]}.`), a, w: [a === 'لَنْ' ? 'لَمْ' : 'لَنْ', 'سَوْفَ'], m: `${sebutMs(o, j)} ${kes === 'manshub' ? 'tidak akan' : 'tidak'} ${v.m} ${v.o[1]}.`, c: [[lbl([KOSONG], [hujung(k, 1, 'nyala'), kes === 'manshub' ? 'fathah' : 'sukun']), 'Tengok baris hujung fi\'il.'], [jadual(null, ['لَنْ', 'fathah'], ['لَمْ', 'sukun'], ['سَوْفَ', 'dhammah']), `Hujungnya ${kes === 'manshub' ? 'fathah' : 'sukun'}, jadi alatnya ${A(a)}.`]] };
    }),
    G('mudhari-silap', 2, 'Betulkan fi\'il yang silap', () => {
      const o = pick(ORANG), j = pick(['l2', 'lR', 'p2']), v = pick(NAFI), d = DIRI_BIL[j], [t, m] = pick([['لَمْ', 'tidak'], ['لَنْ', 'tidak akan']]), kes = t === 'لَمْ' ? 'majzum' : 'manshub', x = mudhari(v, d), a = mudhari(v, d, kes), s = sebut(o, j);
      return { q: soalan('Perkataan bergaris silap. Pilih yang betul.', `${s} ${t} <u>${x}</u> ${v.o[0]}.`), a, w: [mudhari(v, 'huwa', kes), j === 'lR' ? mudhari(v, 'humaL', kes) : mudhari(v, 'hum', kes)], m: `${sebutMs(o, j)} ${m} ${v.m} ${v.o[1]}.`, c: [[lbl([s], [t, 'alat', 'nyala'], [hujung(x, 1, 'buang'), 'nun masih ada']), `Ada ${A(t)}, tetapi nun belum dibuang.`], [tukar(x, a), `Buang nun${j === 'lR' ? ' dan tambah alif selepas waw' : ''}.`]] };
    }),
  ],
}];
function W2(k) { return A(pangkal(k)); }
