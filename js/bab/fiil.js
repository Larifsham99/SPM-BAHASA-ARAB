// Bab: fi'il dan fa'il, mubtada' dan khabar.
import { A, P, S, G, KOSONG, soalan, lbl, lajur, jadual, senarai, pick, shuffle, BIL, DIRI_BIL, NAMA_BIL, akhirN, sebut, sebutMs, sifatBil, sifatMs, besarkan, jamakMs, benda, mudhari, hujung, pangkal } from '../bina.js';
import { ORANG, SALIM, KERJA, BENDA, SIFAT_ORANG, SIFAT_BENDA } from '../kata.js';

const SEORANG = KERJA.filter(v => !v.r), satu = j => j[0] === 'l' ? 'huwa' : 'hiya';
const maksud = (o, j, v) => `${sebutMs(o, j)} ${v.m} ${v.o[1]}.`;
// Pengecoh fi'il yang pasti salah. Jamak taksir boleh menerima bentuk ta, jadi bentuk itu tidak dijadikan pengecoh.
const salahAwal = (o, j) => ({ l1: ['hiya', 'hum', 'humaL'], l2: ['humaL', 'hiya', 'hum'], lR: o.salim ? ['hum', 'hiya', 'humaL'] : ['hum', 'humaL', 'hunna'], p1: ['huwa', 'hunna', 'hum'], p2: ['humaP', 'huwa', 'hunna'], pR: ['hunna', 'huwa', 'hum'] })[j];
const salahAkhir = { l1: ['humaL', 'hum', 'hiya'], l2: ['huwa', 'hum', 'humaP'], lR: ['huwa', 'humaL', 'hunna'], p1: ['huwa', 'humaP', 'hunna'], p2: ['hiya', 'humaL', 'hunna'], pR: ['hiya', 'hum', 'humaP'] };
const HURUF1 = { l: 'Lelaki, jadi mula dengan ya (يـ)', p: 'Perempuan, jadi mula dengan ta (تـ)' };

export default [{
  id: 'fiil', n: 'Fi\'il dan fa\'il', ar: 'الفِعْلُ وَالفَاعِلُ', aras: 1, kira: { a1: 26, a2: 2, d: 4 },
  apa: 'Padankan kata kerja dengan orang yang membuatnya',
  kunci: ['Fi\'il di depan: sentiasa bentuk seorang. Pilih ya atau ta sahaja.', 'Pembuat di depan: fi\'il ikut jantina dan bilangan.', 'Fa\'il marfu\' (dhammah), maf\'ul bih manshub (fathah).'],
  jerat: `${A('يَذْهَبُونَ الطُّلَّابُ')} silap. Bila fi'il di depan, buang tanda ramai: ${A('يَذْهَبُ الطُّلَّابُ')}.`,
  corak: [[lbl(['فِعْلٌ', 'bentuk seorang', 'nyala'], ['فَاعِلٌ', 'dhammah'], ['مَفْعُولٌ بِهِ', 'fathah']), 'Fi\'il di depan'], [lbl(['فَاعِلُ الكِتَابَةِ', 'pembuat'], ['فِعْلٌ', 'ikut jantina dan bilangan', 'nyala']), 'Pembuat di depan']],
  kad: [
    P('Ayat bermula dengan kata kerja', 'Ayat Arab biasanya bermula dengan <b>fi\'il</b>, iaitu kata kerja. Selepas itu barulah <b>fa\'il</b>, iaitu orang yang membuatnya.', lbl(['يَكْتُبُ', 'menulis', 'nyala'], ['الطَّالِبُ', 'pelajar itu'], ['الدَّرْسَ', 'pelajaran'])),
    P('Tengok baris huruf akhir', 'Fa\'il berakhir dengan dhammah. Benda yang dibuat dipanggil <b>maf\'ul bih</b>, dan ia berakhir dengan fathah. Baris inilah yang memberitahu siapa buat apa.', lbl(['يَكْتُبُ', 'fi\'il'], [hujung('الطَّالِبُ'), 'fa\'il'], [hujung('الدَّرْسَ'), 'maf\'ul bih'])),
    S(`Siapa yang membantu dalam ayat ini?${A('يُسَاعِدُ الوَلَدُ الأُمَّ', 'besar')}`, ['Anak lelaki', 'Ibu'], `${A('الوَلَدُ')} berakhir dengan dhammah, jadi dialah pembuatnya.`),
    P('Lelaki guna ya, perempuan guna ta', 'Untuk kerja yang sedang atau akan dibuat, huruf pertama fi\'il memberitahu jantina pembuatnya.', lajur(lbl([pangkal('يَكْتُبُ'), 'dia menulis'], ['الطَّالِبُ', 'lelaki']), lbl([pangkal('تَكْتُبُ'), 'dia menulis'], ['الطَّالِبَةُ', 'perempuan']))),
    P('Kerja yang sudah berlaku', `Untuk pembuat perempuan, tambah ta mati di hujung fi'il. Jika perkataan selepasnya ada ${A('ال')}, ta itu disebut dengan kasrah.`, lajur(lbl(['ذَهَبَ', 'sudah pergi'], ['الطَّالِبُ', 'lelaki']), lbl([hujung('ذَهَبَتِ'), 'sudah pergi'], ['الطَّالِبَةُ', 'perempuan']))),
    S(`Pilih fi'il yang sesuai.${A(`${KOSONG} البِنْتُ الطَّعَامَ`, 'besar')}`, [A('تَطْبُخُ'), A('يَطْبُخُ')], `${A('البِنْتُ')} ialah anak perempuan. Mula dengan ta.`),
    P('Ramai pun, fi\'il tetap satu', 'Ini peraturan yang paling kerap diuji. Bila fi\'il di <b>depan</b>, bentuknya sentiasa untuk seorang. Tidak kira pembuatnya dua orang atau ramai.', lajur(lbl(['يَكْتُبُ', '', 'nyala'], ['الطَّالِبُ', 'seorang']), lbl(['يَكْتُبُ', '', 'nyala'], ['الطَّالِبَانِ', 'dua orang']), lbl(['يَكْتُبُ', '', 'nyala'], ['الطُّلَّابُ', 'ramai']))),
    S('Yang mana betul?', [A('يَلْعَبُ اللَّاعِبُونَ'), A('يَلْعَبُونَ اللَّاعِبُونَ')], 'Fi\'il di depan, jadi guna bentuk seorang.'),
    P('Bila pembuat di depan', 'Sekarang terbalik. Pembuat disebut dahulu, jadi fi\'il selepasnya mesti menunjukkan jantina <b>dan</b> bilangan.', jadual(['Pembuat', 'Fi\'il'], ['الطَّالِبُ', hujungJ('يَكْتُبُ', 1)], ['الطَّالِبَانِ', hujungJ('يَكْتُبَانِ', 2)], ['الطُّلَّابُ', hujungJ('يَكْتُبُونَ', 2)], ['الطَّالِبَةُ', hujungJ('تَكْتُبُ', 1)], ['الطَّالِبَتَانِ', hujungJ('تَكْتُبَانِ', 2)], ['الطَّالِبَاتُ', hujungJ('يَكْتُبْنَ', 1)])),
    S(`Pilih fi'il yang sesuai.${A(`المُعَلِّمُونَ ${KOSONG} فِي المَكْتَبِ`, 'besar')}`, [A('يَعْمَلُونَ'), A('يَعْمَلُ'), A('يَعْمَلْنَ')], 'Pembuat di depan dan ramai lelaki, jadi fi\'il berakhir dengan waw dan nun.'),
  ],
  kamus: [['fi\'il', 'Kata kerja. Contoh: menulis, pergi.'], ['fa\'il', 'Orang atau benda yang membuat kerja. Baris akhirnya dhammah.'], ['maf\'ul bih', 'Orang atau benda yang dikenakan kerja. Baris akhirnya fathah.'], ['mufrad', 'Bentuk untuk satu.'], ['jamak', 'Bentuk untuk tiga ke atas.']],
  nota: [
    { h: 'Fi\'il di depan pembuat: guna bentuk seorang.', c: `${A('يَذْهَبُ الطُّلَّابُ')} dan ${A('تَذْهَبُ الطَّالِبَاتُ')}`, g: ['fiil-awal', 'fiil-fail', 'fiil-silap', 'fiil-susun'] },
    { h: 'Pembuat lelaki: ya. Pembuat perempuan: ta.', c: `${A('يَقْرَأُ الوَلَدُ')}, ${A('تَقْرَأُ البِنْتُ')}`, g: ['fiil-awal', 'fiil-fail', 'fiil-silap'] },
    { h: 'Fa\'il marfu\', maf\'ul bih manshub.', c: `${A('شَكَرَ المُعَلِّمُونَ المُدِيرَ')}: para guru yang berterima kasih.`, g: ['fiil-kes', 'fiil-susun'] },
    { h: 'Jamak lelaki berakhir ونَ sebagai fa\'il dan ينَ sebagai maf\'ul bih.', c: `${A('حَضَرَ المُعَلِّمُونَ')}, ${A('شَكَرْتُ المُعَلِّمِينَ')}`, g: ['fiil-kes'] },
    { h: 'Jangan tulis tanda ramai pada fi\'il yang berada di depan.', c: `${A('يَلْعَبُونَ الأَوْلَادُ')} silap. Betul: ${A('يَلْعَبُ الأَوْلَادُ')}`, g: ['fiil-awal', 'fiil-silap'], awas: 1 },
  ],
  soalan: [
    G('fiil-awal', 1, 'Fi\'il di depan pembuat', () => {
      const o = pick(ORANG), j = pick(['l2', 'lR', 'p1', 'p2', 'pR']), v = pick(j[1] === '1' ? SEORANG : KERJA), a = mudhari(v, satu(j)), s = sebut(o, j);
      return { q: soalan('Pilih fi\'il yang betul.', `${KOSONG} ${s} ${v.o[0]}.`), a, w: salahAwal(o, j).map(d => mudhari(v, d)), m: maksud(o, j, v), c: [
        [lbl([KOSONG, 'fi\'il', 'nyala'], [s, 'pembuat'], [v.o[0]]), `Tempat kosong berada di depan pembuat. Jadi fi'il guna bentuk seorang sahaja${j[1] === '1' ? '' : ', walaupun pembuatnya ' + (j[1] === '2' ? 'dua orang' : 'ramai')}.`],
        [lbl([s, NAMA_BIL[j], 'nyala']), `${HURUF1[j[0]]}.`],
        [lbl([pangkal(a), 'bentuk seorang'], [s], [v.o[0]]), `Jawapannya ${A(a)}.`]] };
    }),
    G('fiil-fail', 1, 'Pilih pembuat yang sesuai', () => {
      const o = pick(SALIM), g = pick(['l', 'p']), j = g + pick(['1', '2', 'R']), v = pick(SEORANG), k = mudhari(v, satu(j)), lain = g === 'l' ? 'p' : 'l';
      return { q: soalan('Pilih pembuat yang sesuai dengan fi\'il.', `${k} ${KOSONG} ${v.o[0]}.`), a: sebut(o, j), w: ['1', '2', 'R'].map(b => sebut(o, lain + b)), m: maksud(o, j, v), c: [
        [lbl([pangkal(k, 1, 'nyala'), 'huruf pertama'], [KOSONG], [v.o[0]]), `Fi'il bermula dengan ${g === 'l' ? 'ya' : 'ta'}. Pembuatnya mesti ${g === 'l' ? 'lelaki' : 'perempuan'}.`],
        [lbl([k, 'bentuk seorang'], [KOSONG, 'bilangan bebas', 'nyala']), 'Fi\'il di depan tidak memberitahu bilangan. Jadi tengok jantina sahaja.'],
        [lbl([k], [sebut(o, j), NAMA_BIL[j], 'jadi'], [v.o[0]]), `Hanya ${A(sebut(o, j))} yang ${g === 'l' ? 'lelaki' : 'perempuan'}.`]] };
    }),
    G('fiil-kes', 2, 'Fa\'il atau maf\'ul bih', () => {
      const v = pick(KERJA.filter(v => ['شَكَرَ', 'سَاعَدَ', 'اِحْتَرَمَ', 'اِسْتَقْبَلَ', 'أَكْرَمَ', 'شَجَّعَ'].includes(v.k))), o = pick(SALIM), j = pick(['lR', 'l2']), buat = pick([0, 1]), k = mudhari(v, 'huwa'), kerja = v.m.replace('berterima kasih', 'berterima kasih kepada');
      const a = sebut(o, j, buat ? 'r' : 'n'), nama = sebutMs(o, j).toLowerCase(), m = buat ? `${sebutMs(o, j)} ${kerja} pengetua.` : `Pengetua itu ${kerja} ${nama}.`;
      const bentuk = buat ? `${KOSONG} المُدِيرَ` : `المُدِيرُ ${KOSONG}`, lain = j === 'lR' ? 'l2' : 'lR';
      return { q: soalan('Pilih bentuk yang betul.', `${k} ${bentuk}.`), a, w: [sebut(o, j, buat ? 'n' : 'r'), sebut(o, lain, buat ? 'n' : 'r'), sebut(o, buat ? 'pR' : 'l1', buat ? 'j' : 'r')], m, c: [
        [lbl([k, 'fi\'il'], ...(buat ? [[KOSONG, '?', 'nyala'], [hujung('المُدِيرَ', 1, 'nyala'), 'fathah: maf\'ul bih']] : [[hujung('المُدِيرُ', 1, 'nyala'), 'dhammah: fa\'il'], [KOSONG, '?', 'nyala']])), buat ? `${A('المُدِيرَ')} berakhir dengan fathah, jadi dia yang dikenakan kerja. Tempat kosong ialah pembuat, iaitu fa'il.` : `${A('المُدِيرُ')} sudah jadi pembuat. Tempat kosong ialah yang dikenakan kerja, iaitu maf'ul bih.`],
        [jadual(['', 'Fa\'il (marfu\')', 'Maf\'ul bih (manshub)'], ['Dua orang', 'ـَانِ', 'ـَيْنِ'], ['Ramai', 'ـُونَ', 'ـِينَ']), `Kita perlukan bentuk ${buat ? 'marfu\'' : 'manshub'}.`],
        [lbl([k], ...(buat ? [[hujung(a, 2), 'fa\'il'], ['المُدِيرَ']] : [['المُدِيرُ'], [hujung(a, 2), 'maf\'ul bih']])), `Jawapannya ${A(a)}. ${m}`]] };
    }),
    G('fiil-silap', 2, 'Betulkan fi\'il yang silap', () => {
      const o = pick(ORANG), j = pick(['l2', 'lR', 'p2', 'pR']), v = pick(KERJA), a = mudhari(v, satu(j)), s = sebut(o, j), W = salahAwal(o, j).map(d => mudhari(v, d)), x = W[0];
      return { q: soalan('Perkataan bergaris silap. Pilih yang betul.', `<u>${x}</u> ${s} ${v.o[0]}.`), a, w: W.slice(1), m: maksud(o, j, v), c: [
        [lbl([x, 'silap', 'buang'], [s, 'pembuat'], [v.o[0]]), 'Fi\'il ini berada di depan pembuat, tetapi ada tanda dua atau ramai. Itu yang silap.'],
        [lbl([s, NAMA_BIL[j], 'nyala']), `${HURUF1[j[0]]}. Guna bentuk seorang.`],
        [lbl([a, 'betul', 'jadi'], [s], [v.o[0]]), `Tulis ${A(a)}.`]] };
    }),
    G('fiil-susun', 2, 'Susun fi\'il, fa\'il dan maf\'ul bih', () => {
      const v = pick(KERJA.filter(v => !v.r && !v.o[0].includes(' '))), o = pick(ORANG), j = pick(BIL), k = mudhari(v, satu(j)), s = sebut(o, j), [w, ms] = pick([['فِي الصَّبَاحِ', 'pada waktu pagi'], ['فِي المَسَاءِ', 'pada waktu petang'], ['كُلَّ يَوْمٍ', 'setiap hari']]);
      return { jenis: 'susun', q: soalan('Susun jadi ayat. Mulakan dengan fi\'il.'), kata: [k, s, v.o[0], w], terima: [[k, s, w, v.o[0]], [k, v.o[0], s, w]], m: `${maksud(o, j, v).slice(0, -1)} ${ms}.`, c: [
        [lbl([k, 'fi\'il', 'nyala']), 'Cari kata kerja dahulu. Letak di depan.'],
        [lbl([k], [hujung(s, akhirN(j, o.salim), 'nyala'), 'fa\'il: marfu\'']), 'Selepas fi\'il, cari pembuatnya. Barisnya marfu\'.'],
        [lbl([k], [s], [hujung(v.o[0], 1, 'nyala'), 'maf\'ul bih: fathah'], [w, 'masa']), 'Akhir sekali benda yang dibuat, kemudian masa.']] };
    }),
  ],
}, {
  id: 'mubtada', n: 'Mubtada\' dan khabar', ar: 'المُبْتَدَأُ وَالخَبَرُ', aras: 1, kira: { a1: 25, a2: 2, d: 1 },
  apa: 'Ayat yang bermula dengan kata nama, dan beritanya',
  kunci: ['Mubtada\' ialah kata nama di awal ayat. Khabar ialah beritanya.', 'Khabar ikut mubtada\' dalam jantina dan bilangan.', 'Benda yang ramai dikira sebagai seorang perempuan.'],
  jerat: `${A('الكُتُبُ جَدِيدٌ')} silap. Buku-buku ialah benda yang ramai, jadi khabarnya ${A('جَدِيدَةٌ')}.`,
  corak: [[lbl(['المُبْتَدَأُ', 'ada ال, dhammah', 'nyala'], ['خَبَرٌ', 'tiada ال, dhammatain', 'jadi']), 'Khabar satu perkataan'], [lbl(['المُبْتَدَأُ', 'dhammah'], ['فِعْلٌ', 'ikut jantina dan bilangan', 'jadi']), 'Khabar daripada fi\'il']],
  kad: [
    P('Ayat bermula dengan kata nama', 'Perkataan pertama dipanggil <b>mubtada\'</b>, iaitu benda yang hendak diceritakan. Berita tentangnya dipanggil <b>khabar</b>.', lbl(['الطَّالِبُ', 'pelajar itu (mubtada\')', 'nyala'], ['مُجْتَهِدٌ', 'rajin (khabar)', 'jadi'])),
    P('Tiada perkataan "ialah"', 'Bahasa Arab tidak perlu perkataan "ialah" atau "adalah". Dua kata nama yang marfu\' sudah cukup jadi satu ayat.', senarai(['البَيْتُ كَبِيرٌ', 'Rumah itu besar.'], ['المُعَلِّمَةُ مُخْلِصَةٌ', 'Guru perempuan itu ikhlas.'])),
    S(`Mana satu khabar?${A('الحَدِيقَةُ جَمِيلَةٌ', 'besar')}`, [A('جَمِيلَةٌ'), A('الحَدِيقَةُ')], 'Taman itulah yang diceritakan. Beritanya: cantik.'),
    P('Khabar ikut jantina', `Mubtada' perempuan, khabar pun perempuan. Tanda perempuan yang biasa ialah ta marbutah (${A('ة')}).`, lajur(lbl(['المُعَلِّمُ', 'lelaki'], ['مُخْلِصٌ', 'ikhlas']), lbl([hujung('المُعَلِّمَةُ', 1, 'nyala'), 'perempuan'], [hujung('مُخْلِصَةٌ'), 'ikhlas']))),
    P('Khabar ikut bilangan', 'Dua orang dan ramai orang ada hujung perkataan masing-masing. Khabar meniru hujung itu.', jadual(['Mubtada\'', 'Khabar'], ['المُعَلِّمُ', 'مُخْلِصٌ'], ['المُعَلِّمَانِ', hujungJ('مُخْلِصَانِ', 2)], ['المُعَلِّمُونَ', hujungJ('مُخْلِصُونَ', 2)], ['المُعَلِّمَةُ', hujungJ('مُخْلِصَةٌ', 1)], ['المُعَلِّمَتَانِ', hujungJ('مُخْلِصَتَانِ', 3)], ['المُعَلِّمَاتُ', hujungJ('مُخْلِصَاتٌ', 2)])),
    S(`Pilih khabar yang sesuai.${A(`اللَّاعِبُونَ ${KOSONG}`, 'besar')}`, [A('مَاهِرُونَ'), A('مَاهِرٌ'), A('مَاهِرَاتٌ')], 'Ramai lelaki, jadi khabar pun berakhir dengan waw dan nun.'),
    P('Benda yang ramai', 'Ini perangkap yang kerap keluar. Bila yang ramai itu <b>bukan manusia</b>, khabarnya guna bentuk seorang perempuan.', lajur(lbl(['الكُتُبُ', 'buku-buku', 'nyala'], ['جَدِيدَةٌ', 'baharu', 'jadi']), lbl(['البُيُوتُ', 'rumah-rumah', 'nyala'], ['كَبِيرَةٌ', 'besar', 'jadi']))),
    S(`Pilih khabar yang sesuai.${A(`الدُّرُوسُ ${KOSONG}`, 'besar')}`, [A('سَهْلَةٌ'), A('سَهْلٌ'), A('سَهْلُونَ')], 'Pelajaran-pelajaran bukan manusia. Guna bentuk seorang perempuan.'),
    P('Khabar boleh jadi fi\'il', 'Khabar boleh berupa kata kerja. Pembuatnya sudah di depan, jadi fi\'il ikut jantina dan bilangannya.', lbl(['المُتَطَوِّعُونَ', 'para sukarelawan', 'nyala'], ['يُسَاعِدُونَ', 'membantu', 'jadi'], ['الفُقَرَاءَ', 'orang miskin'])),
  ],
  kamus: [['mubtada\'', 'Kata nama di awal ayat yang hendak diceritakan. Marfu\'.'], ['khabar', 'Berita tentang mubtada\'. Marfu\'.'], ['khabar mufrad', 'Khabar satu perkataan sahaja, bukan fi\'il dan bukan frasa.'], ['mudzakkar', 'Lelaki, atau perkataan yang dikira lelaki.'], ['mu\'annats', 'Perempuan, atau perkataan yang dikira perempuan.']],
  nota: [
    { h: 'Mubtada\' dan khabar kedua-duanya marfu\'.', c: `${A('المُدِيرُ مُخْلِصٌ')}: pengetua itu ikhlas.`, g: ['khabar-sifat', 'khabar-susun'] },
    { h: 'Khabar ikut mubtada\' dalam jantina dan bilangan.', c: `${A('المُعَلِّمَتَانِ مُخْلِصَتَانِ')}`, g: ['khabar-sifat', 'mubtada-cari', 'khabar-silap'] },
    { h: 'Khabar daripada fi\'il ikut jantina dan bilangan juga.', c: `${A('الطَّالِبَاتُ يَكْتُبْنَ')}, ${A('الطُّلَّابُ يَكْتُبُونَ')}`, g: ['khabar-fiil', 'mubtada-cari', 'khabar-silap'] },
    { h: 'Jamak bukan manusia dikira seorang perempuan.', c: `${A('الكُتُبُ مُفِيدَةٌ')}: buku-buku itu berfaedah.`, g: ['khabar-benda'], awas: 1 },
    { h: `Khabar biasanya tiada ${A('ال')}.`, c: `${A('البَيْتُ كَبِيرٌ')} ialah ayat. ${A('البَيْتُ الكَبِيرُ')} belum jadi ayat.`, g: ['khabar-susun', 'khabar-sifat'], awas: 1 },
  ],
  soalan: [
    G('khabar-sifat', 1, 'Khabar ikut mubtada\'', () => {
      const o = pick(ORANG), j = pick(BIL), t = pick(SIFAT_ORANG), s = sebut(o, j), a = sifatBil(t, j), W = shuffle(BIL.filter(b => b !== j && !(j === 'lR' && b === 'p1'))).slice(0, 3);
      return { q: soalan('Pilih khabar yang sesuai.', `${s} ${KOSONG}.`), a, w: W.map(b => sifatBil(t, b)), m: `${sebutMs(o, j)} ${sifatMs(t, j)}.`, c: [
        [lbl([s, 'mubtada\'', 'nyala'], [KOSONG, 'khabar']), 'Khabar mesti sama jantina dan bilangan dengan mubtada\'.'],
        [lbl([hujung(s, akhirN(j, o.salim), 'nyala'), NAMA_BIL[j]]), `Tengok hujung ${A(s)}: ${NAMA_BIL[j]}.`],
        [lbl([s], [hujung(a, akhirN(j)), NAMA_BIL[j]]), `Khabar yang sama ialah ${A(a)}.`]] };
    }),
    G('khabar-fiil', 1, 'Fi\'il selepas pembuat', () => {
      const o = pick(ORANG), j = pick(BIL), v = pick(j[1] === '1' ? SEORANG : KERJA), s = sebut(o, j), a = mudhari(v, DIRI_BIL[j]), W = salahAkhir[j].filter(d => !(j === 'lR' && !o.salim && d === 'hiya'));
      return { q: soalan('Pilih fi\'il yang betul.', `${s} ${KOSONG} ${v.o[0]}.`), a, w: W.map(d => mudhari(v, d)), m: maksud(o, j, v), c: [
        [lbl([s, 'pembuat', 'nyala'], [KOSONG, 'fi\'il'], [v.o[0]]), 'Pembuat di depan. Jadi fi\'il mesti ikut jantina dan bilangan.'],
        [lbl([s, NAMA_BIL[j], 'nyala']), `${A(s)} ialah ${NAMA_BIL[j]}.`],
        [lbl([s], [hujung(a, akhirN(j)), NAMA_BIL[j]], [v.o[0]]), `Bentuk untuk ${NAMA_BIL[j]} ialah ${A(a)}.`]] };
    }),
    G('mubtada-cari', 2, 'Pilih mubtada\' yang sesuai', () => {
      const o = pick(SALIM), j = pick(BIL), v = pick(j[1] === '1' ? SEORANG : KERJA), k = mudhari(v, DIRI_BIL[j]), W = shuffle(BIL.filter(b => b !== j)).slice(0, 3);
      return { q: soalan('Pilih mubtada\' yang sesuai.', `${KOSONG} ${k} ${v.o[0]}.`), a: sebut(o, j), w: W.map(b => sebut(o, b)), m: maksud(o, j, v), c: [
        [lbl([KOSONG, 'siapa?'], [k, 'fi\'il', 'nyala'], [v.o[0]]), 'Fi\'il di belakang memberitahu jantina dan bilangan pembuatnya.'],
        [lbl([hujung(k, akhirN(j), 'nyala'), NAMA_BIL[j]]), `Bentuk ${A(k)} digunakan untuk ${NAMA_BIL[j]}.`],
        [lbl([sebut(o, j), NAMA_BIL[j], 'jadi'], [k], [v.o[0]]), `Mubtada' yang sepadan ialah ${A(sebut(o, j))}.`]] };
    }),
    G('khabar-benda', 2, 'Khabar untuk benda yang ramai', () => {
      const b = pick(BENDA), t = pick(SIFAT_BENDA.filter(t => b.s.includes(t.k))), s = benda(b, 1), a = sifatBil(t, 'p1');
      return { q: soalan('Pilih khabar yang sesuai.', `${s} ${KOSONG}.`), a, w: ['l1', 'lR', 'l2'].map(j => sifatBil(t, j)), m: `${besarkan(jamakMs(b.m))} itu ${t.m}.`, c: [
        [lbl([benda(b, 0), 'satu'], [s, 'banyak', 'nyala']), `${A(s)} ialah jamak bagi ${A(benda(b, 0))}. Ia benda, bukan manusia.`],
        [lbl([s, 'dikira seorang perempuan', 'nyala'], [KOSONG]), 'Jamak bukan manusia dikira sebagai seorang perempuan.'],
        [lbl([s], [hujung(a), 'bentuk perempuan']), `Jadi khabarnya ${A(a)}.`]] };
    }),
    G('khabar-silap', 2, 'Betulkan khabar yang silap', () => {
      const o = pick(ORANG), j = pick(['l2', 'lR', 'p1', 'p2', 'pR']), t = pick(SIFAT_ORANG), s = sebut(o, j), a = sifatBil(t, j), W = shuffle(BIL.filter(b => b !== j && !(j === 'lR' && b === 'p1'))).slice(0, 4).map(b => sifatBil(t, b));
      return { q: soalan('Perkataan bergaris silap. Pilih yang betul.', `${s} <u>${W[0]}</u>.`), a, w: W.slice(1), m: `${sebutMs(o, j)} ${sifatMs(t, j)}.`, c: [
        [lbl([s, NAMA_BIL[j], 'nyala'], [W[0], 'silap', 'buang']), 'Bandingkan khabar dengan mubtada\'. Jantina atau bilangannya tidak sama.'],
        [lbl([hujung(s, akhirN(j, o.salim), 'nyala'), NAMA_BIL[j]]), `Mubtada' ialah ${NAMA_BIL[j]}, jadi khabar pun begitu.`],
        [lbl([s], [a, 'betul', 'jadi']), `Tulis ${A(a)}.`]] };
    }),
    G('khabar-susun', 2, 'Susun mubtada\' dan khabar', () => {
      const o = pick(ORANG), j = pick(BIL), s = sebut(o, j), [t, x, ms] = pick([['مُجْتَهِد', 'فِي العَمَلِ', 'rajin dalam kerja'], ['مَاهِر', 'فِي السِّبَاحَةِ', 'mahir dalam renang'], ['مَشْهُور', 'فِي المَدِينَةِ', 'terkenal di bandar']]), a = sifatBil(SIFAT_ORANG.find(z => z.l === t), j);
      return { jenis: 'susun', q: soalan('Susun jadi ayat. Mulakan dengan mubtada\'.'), kata: [s, a, ...x.split(' ')], m: `${sebutMs(o, j)} ${ms}.`, c: [
        [lbl([s, 'mubtada\'', 'nyala']), `Mubtada' ada ${A('ال')} dan berada di depan.`],
        [lbl([s], [a, 'khabar', 'jadi']), `Khabar tiada ${A('ال')}. Ia datang selepas mubtada'.`],
        [lbl([s], [a], [x, 'keterangan', 'nyala']), `Huruf jar ${A('فِي')} mesti di depan kata namanya. Letak di hujung ayat.`]] };
    }),
  ],
}];
function hujungJ(k, n) { return A(hujung(k, n)); }
