// Bab: sifat (na't), idhafah, kata ganti dan kata tunjuk.
import { A, P, S, G, KOSONG, soalan, lbl, tukar, lajur, jadual, senarai, pick, shuffle, ambil, BIL, DIRI_BIL, NAMA_BIL, akhirN, NAMA_KES, tandaKes, SEBAB_KES, rangka, temu, sebut, sebutMs, sifatBil, sifatMs, besarkan, kecilkan, jamakMs, benda, milik, SAMBUNG, mudhari, hujung, pangkal, tunggal, dua, ramaiL, DIRI, DHAMIR, MAKSUD_DIRI, ayat } from '../bina.js';
import { ORANG, SALIM, BENDA, KERJA, SIFAT_ORANG, SIFAT_BENDA } from '../kata.js';

const W = (k, n = 1) => A(hujung(k, n));
const sesuai = b => pick(SIFAT_BENDA.filter(t => b.s.includes(t.k)));
const kesLain = kes => ({ r: 'n', n: 'r', j: 'r' })[kes];

// ---------- idhafah ----------
const MUDHAF = [
  ['بَاب', 'بَيْت', 'pintu rumah'], ['مِفْتَاح', 'سَيَّارَة', 'kunci kereta'], ['كِتَاب', 'طَالِب', 'buku pelajar'], ['مُدِير', 'مَدْرَسَة', 'pengetua sekolah'], ['غُرْفَة', 'نَوْم', 'bilik tidur'],
  ['سَاعَة', 'حَائِط', 'jam dinding'], ['وَقْت', 'صَلَاة', 'waktu solat'], ['شَاطِئ', 'بَحْر', 'tepi laut'], ['قَائِد', 'فَرِيق', 'ketua pasukan'], ['مَكْتَبَة', 'جَامِعَة', 'perpustakaan universiti'],
  ['نَظَافَة', 'بِيئَة', 'kebersihan alam sekitar'], ['مَلْعَب', 'مَدْرَسَة', 'padang sekolah'], ['حَقِيبَة', 'مُعَلِّم', 'beg guru'], ['طَبِيب', 'أَسْنَان', 'doktor gigi'], ['بَرْنَامَج', 'تِلْفَاز', 'rancangan televisyen'], ['عَاصِمَة', 'دَوْلَة', 'ibu negara'],
];
const PETUGAS = [['مُعَلِّم', 'مَدْرَسَة', 'guru sekolah'], ['مُهَنْدِس', 'شَرِكَة', 'jurutera syarikat'], ['لَاعِب', 'فَرِيق', 'pemain pasukan'], ['مُوَظَّف', 'مَكْتَب', 'kakitangan pejabat'], ['مُدَرِّب', 'فَرِيق', 'jurulatih pasukan'], ['مُحَاضِر', 'جَامِعَة', 'pensyarah universiti'], ['مُشْرِف', 'مَكْتَبَة', 'penyelia perpustakaan']];
const gabung = (m, i, kes = 'r') => ayat(tunggal(m, kes, 'idh'), tunggal(i, 'j', 'al'));

// ---------- kata tunjuk ----------
const TUNJUK = { l1: 'هَذَا', p1: 'هَذِهِ', l2: 'هَذَانِ', p2: 'هَاتَانِ', lR: 'هَؤُلَاءِ', pR: 'هَؤُلَاءِ' }, TUNJUK_JAUH = { l1: 'ذَلِكَ', p1: 'تِلْكَ', lR: 'أُولَئِكَ', pR: 'أُولَئِكَ' };

// Benda yang biasa dimiliki seseorang
const MILIK = ['buku', 'pen', 'rumah', 'telefon', 'komputer', 'baju', 'kereta', 'beg', 'bilik', 'basikal', 'jam', 'sekolah'];

export default [{
  id: 'sifat', n: 'Kata sifat', ar: 'النَّعْتُ وَالمَنْعُوتُ', aras: 1, kira: { a1: 20, a2: 9, d: 3 },
  apa: 'Sifat meniru kata nama di depannya',
  kunci: ['Sifat datang selepas kata nama.', `Ia meniru empat perkara: ${A('ال')}, jantina, bilangan dan baris akhir.`, 'Benda yang banyak guna sifat bentuk seorang perempuan.'],
  jerat: `${A('البَيْتُ كَبِيرٌ')} ialah ayat: rumah itu besar. ${A('البَيْتُ الكَبِيرُ')} hanya frasa: rumah yang besar itu.`,
  corak: [[lbl(['اِسْمٌ', 'kata nama', 'nyala'], ['صِفَةٌ', 'sama empat perkara', 'jadi']), 'Umum'], [lbl(['الِاسْمُ', 'kata nama', 'nyala'], ['الصِّفَةُ', 'ada ال juga', 'jadi']), 'Khusus']],
  kad: [
    P('Kata nama dahulu, sifat kemudian', 'Sama seperti bahasa Melayu: "pelajar rajin". Kata sifat dipanggil <b>na\'t</b>, dan kata nama di depannya dipanggil <b>man\'ut</b>.', lbl(['الطَّالِبُ', 'pelajar', 'nyala'], ['المُجْتَهِدُ', 'yang rajin', 'jadi'])),
    P(`Tiru yang pertama: ${A('ال')}`, `Jika kata nama ada ${A('ال')}, sifatnya pun ada. Jika kata nama bertanwin, sifatnya pun bertanwin.`, lajur(lbl([hujung('بَيْتٌ', 1, 'nyala')], [hujung('كَبِيرٌ'), 'sebuah rumah besar']), lbl([pangkal('البَيْتُ', 2, 'nyala')], [pangkal('الكَبِيرُ', 2), 'rumah yang besar itu']))),
    S(`Pilih sifat yang sesuai.${A(`المَسْجِدُ ${KOSONG}`, 'besar')}Maksud: masjid yang lama itu`, [A('القَدِيمُ'), A('قَدِيمٌ')], `${A('المَسْجِدُ')} ada ${A('ال')}, jadi sifatnya pun ada.`),
    P('Tiru yang kedua: jantina', `Kata nama perempuan, sifatnya pun perempuan. Tambah ${A('ة')}.`, jadual(['Lelaki', 'Perempuan'], ['وَلَدٌ صَالِحٌ', A('بِنْتٌ ' + hujung('صَالِحَةٌ'))], ['بَابٌ كَبِيرٌ', A('مَدْرَسَةٌ ' + hujung('كَبِيرَةٌ'))])),
    P('Tiru yang ketiga: bilangan', 'Seorang, dua orang atau ramai. Hujung sifat ikut hujung kata nama.', jadual(['Bilangan', 'Contoh'], ['dua', A(hujung('طَالِبَانِ', 2, 'nyala') + ' ' + hujung('مُجْتَهِدَانِ', 2))], ['ramai lelaki', A(hujung('مُعَلِّمُونَ', 2, 'nyala') + ' ' + hujung('مُجْتَهِدُونَ', 2))], ['ramai perempuan', A(hujung('طَالِبَاتٌ', 2, 'nyala') + ' ' + hujung('مُجْتَهِدَاتٌ', 2))])),
    S(`Pilih sifat yang sesuai.${A(`البِنْتَانِ ${KOSONG}`, 'besar')}`, [A('المُهَذَّبَتَانِ'), A('المُهَذَّبَانِ'), A('المُهَذَّبَةُ')], 'Dua orang perempuan, jadi sifatnya pun dua dan perempuan.'),
    P('Tiru yang keempat: baris akhir', 'Bila baris kata nama berubah kerana kedudukannya, sifat ikut berubah sekali.', senarai([hujung('حَضَرَ الطَّالِبُ', 1, 'nyala') + ' ' + hujung('المُجْتَهِدُ'), 'marfu\': pembuat'], [hujung('شَكَرْتُ الطَّالِبَ', 1, 'nyala') + ' ' + hujung('المُجْتَهِدَ'), 'manshub: yang dikenakan'], [hujung('سَلَّمْتُ عَلَى الطَّالِبِ', 1, 'nyala') + ' ' + hujung('المُجْتَهِدِ'), 'majrur: selepas huruf jar'])),
    S(`Pilih sifat yang sesuai.${A(`دَخَلْتُ المَسْجِدَ ${KOSONG}`, 'besar')}`, [A('الجَمِيلَ'), A('الجَمِيلُ'), A('جَمِيلًا')], `${A('المَسْجِدَ')} ada ${A('ال')} dan fathah. Sifatnya tiru kedua-duanya.`),
    P('Perangkap: benda yang banyak', 'Benda yang banyak dikira <b>seorang perempuan</b>. Jadi sifatnya bentuk seorang perempuan.', lbl(['كُتُبٌ', 'buku-buku', 'nyala'], ['مُفِيدَةٌ', 'yang berfaedah', 'jadi'])),
    S(`Pilih sifat yang sesuai.${A(`قَرَأْتُ الكُتُبَ ${KOSONG}`, 'besar')}`, [A('الجَدِيدَةَ'), A('الجَدِيدَ'), A('الجَدِيدِينَ')], 'Buku-buku ialah benda yang banyak, manshub, dan ada ال.'),
  ],
  kamus: [['na\'t', 'Kata sifat yang mengikut kata nama. Dipanggil juga shifah.'], ['man\'ut', 'Kata nama yang diberi sifat.']],
  nota: [
    { h: `Sifat meniru empat perkara: ${A('ال')}, jantina, bilangan, baris akhir.`, c: `${A('الطَّالِبَتَانِ المُجْتَهِدَتَانِ')}`, g: ['sifat-orang', 'sifat-satu', 'sifat-silap'] },
    { h: 'Benda yang banyak: sifat bentuk seorang perempuan.', c: `${A('مَدَارِسُ كَبِيرَةٌ')}: sekolah-sekolah besar`, g: ['sifat-banyak'], awas: 1 },
    { h: `Beza frasa dan ayat ialah ${A('ال')} pada perkataan kedua.`, c: `${A('الدَّرْسُ السَّهْلُ')} pelajaran yang mudah itu. ${A('الدَّرْسُ سَهْلٌ')} pelajaran itu mudah.`, g: ['sifat-beza'], awas: 1 },
  ],
  soalan: [
    G('sifat-satu', 1, 'Sifat untuk satu benda', () => {
      const b = pick(BENDA), t = sesuai(b), kes = pick(['r', 'n', 'j']), rupa = pick(['al', 'nun']), n = tunggal(b.t, kes, rupa), j = b.p ? 'p1' : 'l1', x = b.p ? 'l1' : 'p1';
      const [d, ms] = { r: rupa === 'al' ? ['أَيْنَ', `Di manakah ${b.m} yang ${t.m} itu?`] : ['هُنَاكَ', `Di sana ada ${b.m} yang ${t.m}.`], n: ['شَاهَدْتُ', `Saya melihat ${b.m} yang ${t.m}${rupa === 'al' ? ' itu' : ''}.`], j: ['نَظَرْتُ إِلَى', `Saya melihat ${b.m} yang ${t.m}${rupa === 'al' ? ' itu' : ''}.`] }[kes], a = sifatBil(t, j, kes, rupa);
      return { q: soalan(`Pilih kata sifat yang sesuai.`, `${temu(d, n)} ${n} ${KOSONG}${kes === 'r' && rupa === 'al' ? '؟' : '.'}`), a, w: [rupa === 'al' ? sifatBil(t, j, 'r', 'nun') : sifatBil(t, j, kes, 'al'), sifatBil(t, x, kes, rupa), sifatBil(t, j, kesLain(kes), rupa)], m: ms, c: [
        [lbl([d], [n, 'kata nama', 'nyala'], [KOSONG, 'sifat']), 'Sifat mesti meniru kata nama di depannya.'],
        [jadual(null, [A('ال') + '?', rupa === 'al' ? 'ada' : 'tiada, bertanwin'], ['Jantina', b.p ? 'perempuan' : 'lelaki'], ['Baris', NAMA_KES[kes]]), `Semak ${A(n)} satu demi satu.`],
        [lbl([n], [a, 'sama semuanya', 'jadi']), `Jawapannya ${A(a)}.`]] };
    }),
    G('sifat-orang', 1, 'Sifat untuk orang', () => {
      const o = pick(SALIM), j = pick(BIL), t = pick(SIFAT_ORANG.filter(t => t.l !== 'نَاجِح')), kes = pick(['r', 'n', 'j']), k = rangka(kes, j), n = sebut(o, j, kes), a = sifatBil(t, j, kes, 'al');
      const w = ambil([sifatBil(t, j, 'r', 'nun'), ...BIL.filter(b => b !== j).map(b => sifatBil(t, b, kes, 'al'))].filter(x => x !== a), 3);
      return { q: soalan('Pilih kata sifat yang sesuai.', `${temu(k.depan, n)} ${n} ${KOSONG} ${k.ekor}.`), a, w, m: k.ms(sebutMs(o, j, sifatMs(t, j))), c: [
        [lbl([temu(k.depan, n)], [n, 'kata nama', 'nyala'], [KOSONG, 'sifat'], [k.ekor]), 'Tengok kata nama di depan tempat kosong.'],
        [jadual(null, [A('ال') + '?', 'ada'], ['Siapa', NAMA_BIL[j]], ['Kes', `${NAMA_KES[kes]}, tanda ${tandaKes(j, kes)}`]), 'Semak apa yang perlu ditiru.'],
        [lbl([hujung(n, akhirN(j), 'nyala')], [hujung(a, akhirN(j)), 'hujungnya sama']), `Jawapannya ${A(a)}.`]] };
    }),
    G('sifat-banyak', 2, 'Sifat untuk benda yang banyak', () => {
      const b = pick(BENDA), t = sesuai(b), kes = pick(['r', 'n', 'j']), n = benda(b, 1, kes), a = sifatBil(t, 'p1', kes, 'al'), [d, ms] = { r: ['أَيْنَ', `Di manakah ${jamakMs(b.m)} yang ${t.m} itu?`], n: ['شَاهَدْتُ', `Saya melihat ${jamakMs(b.m)} yang ${t.m} itu.`], j: ['نَظَرْتُ إِلَى', `Saya melihat ${jamakMs(b.m)} yang ${t.m} itu.`] }[kes];
      return { q: soalan('Pilih kata sifat yang sesuai.', `${temu(d, n)} ${n} ${KOSONG}${kes === 'r' ? '؟' : '.'}`), a, w: [sifatBil(t, 'l1', kes, 'al'), sifatBil(t, 'lR', kes, 'al'), sifatBil(t, 'p1', kesLain(kes), 'al')], m: ms, c: [
        [lbl([benda(b, 0, kes), 'satu'], [n, 'banyak', 'nyala']), `${A(n)} ialah benda yang banyak, bukan manusia.`],
        [lbl([n, 'dikira seorang perempuan', 'nyala'], [KOSONG, `${NAMA_KES[kes]}, ada ال`]), 'Jadi sifatnya bentuk seorang perempuan.'],
        [lbl([n], [hujung(a), tandaKes('p1', kes)]), `Jawapannya ${A(a)}.`]] };
    }),
    G('sifat-beza', 2, 'Beza "yang besar" dan "besar"', () => {
      const b = pick(BENDA), t = sesuai(b), j = b.p ? 'p1' : 'l1', n = tunggal(b.t, 'r', 'al'), x = pick([0, 1]), f = `${n} ${sifatBil(t, j, 'r', 'al')}`, y = `${n} ${sifatBil(t, j)}`, u = `${tunggal(b.t, 'r', 'nun')} ${sifatBil(t, j)}`;
      return { q: soalan(`Pilih yang bermaksud: <b>${x ? `${besarkan(b.m)} itu ${t.m}.` : `${b.m} yang ${t.m} itu`}</b>`), a: x ? y : f, w: [x ? f : y, u], c: [
        [lbl([n, b.m, 'nyala'], [sifatBil(t, j, 'r', 'al'), 'ada ال: yang ' + t.m]), 'Kedua-duanya ada ال: frasa sahaja, belum jadi ayat.'],
        [lbl([n, b.m, 'nyala'], [sifatBil(t, j), 'tiada ال: berita']), `Yang kedua tiada ${A('ال')}: ayat lengkap, mubtada' dan khabar.`],
        [A(x ? y : f), x ? 'Soalan minta ayat, jadi pilih yang tiada ال pada perkataan kedua.' : 'Soalan minta frasa "yang", jadi kedua-duanya ada ال.']] };
    }),
    G('sifat-silap', 2, 'Betulkan sifat yang silap', () => {
      const o = pick(SALIM), j = pick(['l2', 'lR', 'p1', 'p2', 'pR']), t = pick(SIFAT_ORANG.filter(t => t.l !== 'نَاجِح')), kes = pick(['r', 'n', 'j']), k = rangka(kes, j), n = sebut(o, j, kes), a = sifatBil(t, j, kes, 'al');
      const W0 = ambil([sifatBil(t, j, 'r', 'nun'), sifatBil(t, j[0] === 'l' ? 'p' + j[1] : 'l' + j[1], kes, 'al'), sifatBil(t, j[0] + '1', kes, 'al'), sifatBil(t, 'lR', kes, 'al')].filter(x => x !== a), 3);
      return { q: soalan('Perkataan bergaris silap. Pilih yang betul.', `${temu(k.depan, n)} ${n} <u>${W0[0]}</u> ${k.ekor}.`), a, w: W0.slice(1), m: k.ms(sebutMs(o, j, sifatMs(t, j))), c: [
        [lbl([n, NAMA_BIL[j], 'nyala'], [W0[0], 'silap', 'buang']), 'Bandingkan dengan kata nama di depannya. Ada yang tidak sama.'],
        [jadual(null, [A('ال') + '?', 'mesti ada'], ['Siapa', NAMA_BIL[j]], ['Kes', NAMA_KES[kes]]), 'Ini yang perlu ditiru.'],
        [lbl([n], [a, 'betul', 'jadi']), `Tulis ${A(a)}.`]] };
    }),
  ],
}, {
  id: 'idhafah', n: 'Idhafah: gabungan dua kata nama', ar: 'الإِضَافَةُ', aras: 1, kira: { a1: 11, a2: 15, d: 1 },
  apa: 'Pintu rumah, buku pelajar, guru sekolah',
  kunci: [`Kata pertama (mudhaf): tiada ${A('ال')}, tiada tanwin.`, 'Kata kedua (mudhaf ilaih): sentiasa majrur.', 'Dua orang dan ramai lelaki: buang nun pada mudhaf.'],
  jerat: `${A('مُعَلِّمُونَ المَدْرَسَةِ')} silap. Nun mesti dibuang: ${A('مُعَلِّمُو المَدْرَسَةِ')}.`,
  corak: [[lbl(['مُضَافٌ', 'tiada ال, tiada tanwin', 'nyala'], ['المُضَافُ إِلَيْهِ', 'majrur', 'jadi']), 'Dua kata nama jadi satu']],
  kad: [
    P('Dua kata nama jadi satu', 'Bila dua kata nama digabungkan seperti "pintu rumah", yang pertama dipanggil <b>mudhaf</b> dan yang kedua <b>mudhaf ilaih</b>.', lbl(['بَابُ', 'pintu (mudhaf)', 'nyala'], ['البَيْتِ', 'rumah (mudhaf ilaih)', 'jadi'])),
    P('Mudhaf buang hiasan', `Kata pertama tidak boleh ada ${A('ال')} dan tidak boleh bertanwin.`, tukar('بَابٌ', 'بَابُ البَيْتِ')),
    S('Yang mana bermaksud "buku pelajar"?', [A('كِتَابُ الطَّالِبِ'), A('الكِتَابُ الطَّالِبِ'), A('كِتَابٌ الطَّالِبِ')], `Mudhaf tiada ${A('ال')} dan tiada tanwin.`),
    P('Mudhaf ilaih sentiasa majrur', 'Kata kedua sentiasa berbaris bawah. Tidak kira kedudukan ayat itu.', lbl(['مُدِيرُ', 'pengetua'], [hujung('المَدْرَسَةِ'), 'kasrah'])),
    P('Mudhaf ikut kedudukannya', 'Baris mudhaf boleh berubah: dhammah, fathah atau kasrah. Mudhaf ilaih tetap majrur.', senarai([hujung('حَضَرَ مُدِيرُ', 1) + ' المَدْرَسَةِ', 'Pengetua sekolah hadir.'], [hujung('شَاهَدْتُ مُدِيرَ', 1) + ' المَدْرَسَةِ', 'Saya melihat pengetua sekolah.'], [hujung('سَلَّمْتُ عَلَى مُدِيرِ', 1) + ' المَدْرَسَةِ', 'Saya memberi salam kepada pengetua sekolah.'])),
    S(`Pilih yang betul.${A(`هَذَا بَابُ ${KOSONG}`, 'besar')}`, [A('المَسْجِدِ'), A('المَسْجِدُ'), A('المَسْجِدَ')], 'Mudhaf ilaih sentiasa majrur.'),
    P('Buang nun', 'Bentuk dua dan ramai lelaki berakhir dengan nun. Bila jadi mudhaf, nun itu dibuang.', jadual(['Asal', 'Selepas idhafah'], ['مُعَلِّمُونَ', A(hujung('مُعَلِّمُو', 1) + ' المَدْرَسَةِ')], ['مُعَلِّمَانِ', A(hujung('مُعَلِّمَا', 1) + ' المَدْرَسَةِ')], ['مُعَلِّمِينَ', A(hujung('مُعَلِّمِي', 1) + ' المَدْرَسَةِ')])),
    S(`Pilih yang betul.${A(`حَضَرَ ${KOSONG} الفَرِيقِ`, 'besar')}`, [A('لَاعِبُو'), A('لَاعِبُونَ'), A('اللَّاعِبُونَ')], 'Ramai pemain pasukan. Buang nun kerana ia mudhaf.'),
    P('Kata ganti sebagai mudhaf ilaih', 'Pemilik boleh berupa kata ganti yang bersambung. Peraturannya sama: tiada ال, tiada tanwin, tiada nun.', lbl(['كِتَابُهُ', 'bukunya'], ['مَدْرَسَتِي', 'sekolah saya'], ['مُعَلِّمُونَا', 'guru-guru kami'])),
  ],
  kamus: [['idhafah', 'Gabungan dua kata nama, seperti "pintu rumah".'], ['mudhaf', 'Kata pertama dalam idhafah.'], ['mudhaf ilaih', 'Kata kedua dalam idhafah. Sentiasa majrur.']],
  nota: [
    { h: `Mudhaf: tiada ${A('ال')}, tiada tanwin.`, c: `${A('بَابُ البَيْتِ')}. Bukan ${A('البَابُ البَيْتِ')}.`, g: ['idhafah-gabung', 'idhafah-erti'] },
    { h: 'Mudhaf ilaih sentiasa majrur.', c: `${A('مَاءُ البَحْرِ')}, ${A('كِتَابُ المُعَلِّمِينَ')}`, g: ['idhafah-ilaih'] },
    { h: 'Buang nun pada mudhaf.', c: `${A('لَاعِبُو الفَرِيقِ')}, ${A('طَالِبَا الجَامِعَةِ')}`, g: ['idhafah-nun', 'idhafah-silap'], awas: 1 },
  ],
  soalan: [
    G('idhafah-erti', 1, 'Pilih frasa idhafah', () => { const [m, i, ms] = pick(MUDHAF), a = gabung(m, i); return { q: soalan(`Pilih yang bermaksud <b>${ms}</b>.`), a, w: [`${tunggal(m, 'r', 'al')} ${tunggal(i, 'r', 'al')}`, gabung(i, m), `${tunggal(m, 'r', 'nun')} ${tunggal(i, 'r', 'al')}`], m: besarkan(ms), c: [[lbl([tunggal(m, 'r', 'nun'), 'kata pertama', 'nyala'], [tunggal(i, 'r', 'al'), 'kata kedua']), `"${besarkan(ms)}" ada dua kata nama. Yang pertama ialah ${A(tunggal(m, 'r', 'nun'))}.`], [lbl([hujung(tunggal(m, 'r', 'idh'), 1, 'nyala'), 'tiada ال, tiada tanwin'], [hujung(tunggal(i, 'j', 'al')), 'kasrah']), 'Buang tanwin pada yang pertama. Yang kedua berbaris kasrah.'], [A(a), `Jawapannya ${A(a)}.`]] }; }),
    G('idhafah-gabung', 1, 'Gabungkan dua perkataan', () => { const [m, i, ms] = pick(MUDHAF), a = gabung(m, i), M = tunggal(m, 'r', 'al'), I = tunggal(i, 'r', 'al'); return { q: soalan('Gabungkan jadi satu frasa idhafah.', `${M} + ${I}`), a, w: [`${M} ${tunggal(i, 'j', 'al')}`, `${tunggal(m, 'r', 'nun')} ${tunggal(i, 'j', 'al')}`, `${tunggal(m, 'r', 'idh')} ${I}`], m: besarkan(ms), c: [[lbl([M, 'buang ال', 'buang'], [I]), `Kata pertama jadi mudhaf. Buang ${A('ال')}, dan jangan letak tanwin.`], [lbl([tunggal(m, 'r', 'idh'), 'mudhaf', 'nyala'], [hujung(tunggal(i, 'j', 'al')), 'majrur']), 'Kata kedua jadi mudhaf ilaih. Tukar baris akhirnya kepada kasrah.'], [A(a), `Hasilnya ${A(a)}: ${ms}.`]] }; }),
    G('idhafah-ilaih', 1, 'Baris mudhaf ilaih', () => {
      const [m, i, ms] = pick(MUDHAF), a = tunggal(i, 'j', 'al'), kes = pick(['r', 'n', 'j']), M = tunggal(m, kes, 'idh'), d = { r: 'هَذَا', n: 'ذَكَرَ المُعَلِّمُ', j: 'تَكَلَّمْتُ عَنْ' }[kes], D = kes === 'r' && m.endsWith('ة') ? 'هَذِهِ' : d;
      return { q: soalan('Pilih bentuk yang betul.', `${temu(D, M)} ${temu(M, a)} ${KOSONG}.`), a, w: [tunggal(i, 'r', 'al'), tunggal(i, 'n', 'al')], m: { r: `Ini ${ms}.`, n: `Guru itu menyebut ${ms}.`, j: `Saya bercakap tentang ${ms}.` }[kes], c: [[lbl([D], [M, 'mudhaf', 'nyala'], [KOSONG, 'mudhaf ilaih']), `${A(M)} tiada ${A('ال')} dan tiada tanwin. Ia mudhaf.`], [lbl([M, NAMA_KES[kes]], [hujung(a), 'sentiasa kasrah']), 'Baris mudhaf boleh berubah. Mudhaf ilaih sentiasa majrur.'], [lbl([D], [M], [a, 'majrur', 'jadi']), `Jawapannya ${A(a)}.`]] };
    }),
    G('idhafah-nun', 2, 'Buang nun pada mudhaf', () => {
      const [m, i, ms] = pick(PETUGAS), dR = pick(['l2', 'lR']), kes = pick(['r', 'n', 'j']), k = rangka(kes, dR), f = dR === 'l2' ? dua : ramaiL, I = tunggal(i, 'j', 'al'), siap = x => temu(x, I), a = siap(f(m, kes, 'idh'));
      return { q: soalan('Pilih bentuk yang betul.', `${temu(k.depan, a)} ${KOSONG} ${I} ${k.ekor}.`), a, w: [f(m, kes, 'nun'), f(m, kes, 'al'), siap(f(m, kes === 'r' ? 'n' : 'r', 'idh'))], m: k.ms(`${dR === 'l2' ? 'Dua orang' : 'Para'} ${ms}`), c: [[lbl([f(m, kes, 'nun'), dR === 'l2' ? 'dua orang' : 'ramai', 'nyala'], [I, 'mudhaf ilaih']), `${SEBAB_KES[kes]}. Bentuk asalnya ${A(f(m, kes, 'nun'))}.`], [tukar(hujung(f(m, kes, 'nun'), 1, 'buang'), f(m, kes, 'idh')), 'Ia jadi mudhaf, jadi buang nun di hujung.'], [lbl([a, 'tanpa nun', 'jadi'], [I]), `Jawapannya ${A(a)}.`]] };
    }),
    G('idhafah-silap', 2, 'Betulkan mudhaf yang silap', () => {
      const [m, i, ms] = pick(PETUGAS), kes = pick(['r', 'n', 'j']), k = rangka(kes, 'lR'), I = tunggal(i, 'j', 'al'), a = ramaiL(m, kes, 'idh'), x = ramaiL(m, kes, 'nun');
      return { q: soalan('Perkataan bergaris silap. Pilih yang betul.', `${temu(k.depan, x)} <u>${x}</u> ${I} ${k.ekor}.`), a, w: [ramaiL(m, kes, 'al'), ramaiL(m, kes === 'r' ? 'n' : 'r', 'idh')], m: k.ms(`Para ${ms}`), c: [[lbl([x, 'ada nun', 'buang'], [I, 'mudhaf ilaih']), 'Dua kata nama digabungkan. Yang pertama ialah mudhaf.'], [tukar(hujung(x, 1, 'buang'), a), 'Mudhaf tidak boleh ada nun jamak. Buang nun.'], [lbl([a, NAMA_KES[kes], 'jadi'], [I]), `Tulis ${A(a)}.`]] };
    }),
  ],
}, {
  id: 'ganti', n: 'Kata ganti dan kata tunjuk', ar: 'الضَّمِيرُ وَاسْمُ الإِشَارَةِ', aras: 1, kira: { a1: 17 },
  apa: 'Ini, itu, dia, dan "nya" yang bersambung',
  kunci: [`Dekat: ${A('هَذَا')} lelaki, ${A('هَذِهِ')} perempuan, ${A('هَؤُلَاءِ')} ramai orang.`, `"Nya": ${A('ـهُ')} lelaki, ${A('ـهَا')} perempuan, ${A('ـهُمْ')} mereka.`, `Benda yang banyak guna ${A('هَذِهِ')} dan ${A('ـهَا')}.`],
  jerat: `${A('هَؤُلَاءِ كُتُبٌ')} silap. Buku-buku ialah benda, jadi ${A('هَذِهِ كُتُبٌ')}.`,
  corak: [[lbl(['هَذَا', 'ini', 'nyala'], ['طَالِبٌ', 'ikut jantina dan bilangan', 'jadi']), 'Kata tunjuk'], [lbl([hujung('كِتَابُهُ'), 'bukunya (lelaki)'], [hujung('كِتَابُهَا', 2), 'bukunya (perempuan)']), 'Kata ganti bersambung']],
  kad: [
    P('Kata tunjuk dekat', 'Perkataan "ini" berubah ikut jantina dan bilangan.', jadual(['', 'Lelaki', 'Perempuan'], ['satu', 'هَذَا', 'هَذِهِ'], ['dua', 'هَذَانِ', 'هَاتَانِ'], ['ramai orang', 'هَؤُلَاءِ', 'هَؤُلَاءِ'])),
    S(`Pilih kata tunjuk yang sesuai.${A(`${KOSONG} مُعَلِّمَةٌ`, 'besar')}`, [A('هَذِهِ'), A('هَذَا'), A('هَؤُلَاءِ')], 'Seorang guru perempuan.'),
    P('Kata tunjuk jauh', '"Itu" untuk satu lelaki, satu perempuan dan ramai orang.', lbl(['ذَلِكَ', 'lelaki'], ['تِلْكَ', 'perempuan'], ['أُولَئِكَ', 'ramai orang'])),
    P('Benda yang banyak', `Ingat peraturan emas: benda yang banyak dikira seorang perempuan. Jadi guna ${A('هَذِهِ')} atau ${A('تِلْكَ')}.`, lbl(['هَذِهِ', 'ini', 'jadi'], ['كُتُبٌ', 'buku-buku', 'nyala'])),
    S(`Pilih kata tunjuk yang sesuai.${A(`${KOSONG} مَدَارِسُ كَبِيرَةٌ`, 'besar')}`, [A('هَذِهِ'), A('هَؤُلَاءِ'), A('هَذَا')], 'Sekolah-sekolah ialah benda yang banyak.'),
    P('Kata ganti yang bersambung', '"Buku saya", "bukunya", "buku anda". Dalam bahasa Arab, pemiliknya disambung di hujung kata nama.', jadual(['Pemilik', 'Contoh'], ['dia (lelaki)', W('كِتَابُهُ')], ['dia (perempuan)', W('كِتَابُهَا', 2)], ['mereka (lelaki)', W('كِتَابُهُمْ', 2)], ['anda', W('كِتَابُكَ')], ['saya', W('كِتَابِي')], ['kami', W('كِتَابُنَا', 2)])),
    S(`Pilih yang sesuai.${A(`فَاطِمَةُ طَالِبَةٌ مُجْتَهِدَةٌ. ${KOSONG} كَبِيرٌ.`, 'besar')}Rumahnya besar.`, [A('بَيْتُهَا'), A('بَيْتُهُ'), A('بَيْتُهُمْ')], 'Pemiliknya Fatimah, seorang perempuan.'),
    P('Ta marbutah jadi ta biasa', `Bila disambung dengan kata ganti, ${A('ة')} dibuka jadi ${A('ت')}.`, tukar(hujung('مَدْرَسَةٌ', 1, 'nyala'), 'مَدْرَسَتُهُ')),
    P('Selepas kasrah', `Jika huruf sebelumnya kasrah, ${A('ـهُ')} disebut ${A('ـهِ')}, dan ${A('ـهُمْ')} disebut ${A('ـهِمْ')}.`, lbl(['فِي بَيْتِهِ', 'di rumahnya', 'jadi'], ['مِنْ مَدْرَسَتِهِمْ', 'dari sekolah mereka', 'jadi'])),
  ],
  kamus: [['isim isyarah', 'Kata tunjuk: ini, itu.'], ['dhamir muttashil', 'Kata ganti yang bersambung di hujung perkataan.'], ['dhamir munfashil', 'Kata ganti yang berdiri sendiri, seperti هُوَ.']],
  nota: [
    { h: 'Kata tunjuk ikut jantina dan bilangan.', c: `${A('هَذَا وَلَدٌ')}, ${A('هَذِهِ بِنْتٌ')}, ${A('هَذَانِ وَلَدَانِ')}, ${A('هَؤُلَاءِ أَوْلَادٌ')}`, g: ['ganti-tunjuk', 'ganti-silap'] },
    { h: 'Kata ganti ikut pemiliknya, bukan ikut benda yang dimiliki.', c: `${A('أَحْمَدُ وَسَيَّارَتُهُ')}: kereta perempuan, tetapi pemiliknya lelaki.`, g: ['ganti-milik'], awas: 1 },
    { h: 'Benda yang banyak: هَذِهِ, تِلْكَ, هِيَ, ـهَا.', c: `${A('هَذِهِ الكُتُبُ جَدِيدَةٌ')}`, g: ['ganti-tunjuk'], awas: 1 },
    { h: 'Fi\'il di belakang memberitahu kata ganti di depan.', c: `${A('أَنْتِ تَكْتُبِينَ')}, ${A('نَحْنُ نَكْتُبُ')}`, g: ['ganti-fiil'] },
  ],
  soalan: [
    G('ganti-tunjuk', 1, 'Pilih kata tunjuk', () => {
      const org = pick([0, 1, 1]), o = pick(ORANG), j = pick(BIL), b = pick(BENDA), r = pick([0, 1]), t = sesuai(b), jauh = pick([0, 0, 1]) && !(org && j[1] === '2'), T = jauh ? TUNJUK_JAUH : TUNJUK, kunci = org ? j : r || b.p ? 'p1' : 'l1', a = T[kunci];
      const s = org ? sebut(o, j, 'r', 'nun') : `${benda(b, r, 'r', 'nun')} ${sifatBil(t, r || b.p ? 'p1' : 'l1')}`, ms = org ? `${j[1] === '1' ? (o.m === 'anak' ? 'seorang anak' : 'seorang ' + o.m) : j[1] === '2' ? 'dua orang ' + o.m : 'para ' + o.m}${j[0] === 'l' ? ' lelaki' : ' perempuan'}` : `${r ? jamakMs(b.m) : b.m} yang ${t.m}`;
      const w = shuffle([...new Set(Object.values(T))].filter(x => x !== a && !(org && j === 'lR' && x === T.p1))).slice(0, 3);
      return { q: soalan(`Pilih kata tunjuk yang sesuai (${jauh ? 'jauh: itu' : 'dekat: ini'}).`, `${KOSONG} ${s}.`), a, w, m: `${jauh ? 'Itu' : 'Ini'} ${ms.replace('para anak', 'anak-anak')}.`, c: [
        [lbl([KOSONG, '?', 'nyala'], [s, org ? NAMA_BIL[j] : r ? 'benda yang banyak' : b.p ? 'satu benda (perempuan)' : 'satu benda (lelaki)']), 'Tengok kata nama selepas tempat kosong.'],
        [jadual(null, ...Object.entries(T).filter(([k]) => k !== 'pR').map(([k, v]) => [{ l1: 'satu lelaki', p1: 'satu perempuan, benda banyak', l2: 'dua lelaki', p2: 'dua perempuan', lR: 'ramai orang' }[k], v])), 'Padankan dengan jadual.'],
        [lbl([a, 'sesuai', 'jadi'], [s]), `Jawapannya ${A(a)}.`]] };
    }),
    G('ganti-milik', 1, 'Kata ganti pemilik', () => {
      const o = pick(ORANG), j = pick(BIL), b = pick(BENDA.filter(b => MILIK.includes(b.m))), t = sesuai(b), d = DIRI_BIL[j], s = sebut(o, j), a = milik(b.t, d), w = ambil(['huwa', 'hiya', 'hum', 'hunna', 'humaL'].filter(x => SAMBUNG[x] !== SAMBUNG[d] && !(x === 'hiya' && j === 'lR' && !o.salim)), 3).map(x => milik(b.t, x)), sf = sifatBil(t, b.p ? 'p1' : 'l1');
      return { q: soalan('Pilih perkataan yang sesuai.', `${s} ${KOSONG} ${sf}.`), a, w, m: `${sebutMs(o, j)}, ${b.m} ${j[1] === '1' ? 'nya' : 'mereka'} ${t.m}.`.replace(' nya', 'nya'), c: [
        [lbl([s, `pemilik: ${NAMA_BIL[j]}`, 'nyala'], [KOSONG], [sf]), `Siapa pemilik ${b.m} itu? ${A(s)}.`],
        [lbl([DHAMIR[d], MAKSUD_DIRI[d]], [SAMBUNG[d], 'bersambung', 'nyala']), `Kata ganti untuk ${NAMA_BIL[j]} ialah ${A(DHAMIR[d])}. Bila bersambung jadi ${A('ـ' + SAMBUNG[d])}.`],
        [lbl([s], [hujung(a, SAMBUNG[d].replace(/[\u064b-\u0652]/g, '').length), 'ikut pemilik'], [sf]), `Jawapannya ${A(a)}.${b.p ? ` ${A('ة')} dibuka jadi ${A('ت')}.` : ''}`]] };
    }),
    G('ganti-fiil', 1, 'Kata ganti ikut fi\'il', () => {
      const v = pick(KERJA.filter(v => !v.r)), d = pick(DIRI), k = mudhari(v, d), w = shuffle([...new Set(DIRI.filter(x => mudhari(v, x) !== k).map(x => DHAMIR[x]))].filter(x => !DIRI.some(y => DHAMIR[y] === x && mudhari(v, y) === k))).slice(0, 3), sah = DIRI.filter(x => mudhari(v, x) === k), a = DHAMIR[d];
      return { q: soalan('Pilih kata ganti yang sesuai.', `${KOSONG} ${k} ${v.o[0]}.`), a, w, m: `${besarkan(MAKSUD_DIRI[d].replace(/ \(.*/, ''))} ${v.m} ${v.o[1]}.`, c: [
        [lbl([KOSONG], [k, 'fi\'il', 'nyala'], [v.o[0]]), 'Tengok huruf depan dan hujung fi\'il.'],
        [jadual(null, ['أَنَا', mudhari(v, 'ana')], ['نَحْنُ', mudhari(v, 'nahnu')], ['هُمْ', mudhari(v, 'hum')], ['هُنَّ', mudhari(v, 'hunna')], ['أَنْتِ', mudhari(v, 'anti')], ['أَنْتُمْ', mudhari(v, 'antum')]), 'Setiap kata ganti ada bentuk fi\'ilnya.'],
        [lbl([a, 'sesuai', 'jadi'], [k]), sah.length > 1 ? `Bentuk ini digunakan untuk ${[...new Set(sah.map(x => DHAMIR[x]))].map(x => A(x)).join(' dan ')}. Dalam pilihan, yang ada ialah ${A(a)}.` : `Hanya ${A(a)} yang sepadan.`]] };
    }),
    G('ganti-silap', 2, 'Betulkan kata tunjuk yang silap', () => {
      const b = pick(BENDA), t = sesuai(b), r = pick([0, 1]), n = benda(b, r), sf = sifatBil(t, r || b.p ? 'p1' : 'l1'), a = r || b.p ? 'هَذِهِ' : 'هَذَا', x = r ? 'هَؤُلَاءِ' : b.p ? 'هَذَا' : 'هَذِهِ', w = r ? ['هَذَا', 'هَاتَانِ'] : ['هَؤُلَاءِ', 'هَذَانِ'];
      return { q: soalan('Perkataan bergaris silap. Pilih yang betul.', `<u>${x}</u> ${n} ${sf}.`), a, w, m: `${besarkan(r ? jamakMs(b.m) : b.m)} ini ${t.m}.`, c: [
        [lbl([x, 'silap', 'buang'], [n, r ? 'benda yang banyak' : b.p ? 'perempuan' : 'lelaki', 'nyala'], [sf]), `Tengok ${A(n)}.`],
        [lbl([a, 'betul', 'jadi'], [n], [sf]), r ? `${A('هَؤُلَاءِ')} untuk manusia sahaja. Benda yang banyak guna ${A('هَذِهِ')}.` : `Kata tunjuknya mesti ${b.p ? 'perempuan' : 'lelaki'}: ${A(a)}.`]] };
    }),
  ],
}];
