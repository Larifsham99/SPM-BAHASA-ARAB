// Bab: bilangan (adad), jam, dan ayat pasif.
import { A, P, S, G, KOSONG, soalan, lbl, tukar, lajur, jadual, senarai, pick, shuffle, ambil, ri, besarkan, hujung, hurufKe, tunggal, madhi, madhiPasif, mudhariPasif, temu, angka, NAMA_KES } from '../bina.js';
import { kerja } from '../kata.js';

const V = { r: 'ُ', n: 'َ', j: 'ِ' };
// ---------- bilangan ----------
// [untuk benda lelaki, untuk benda perempuan]
const SATUAN = { 3: ['ثَلَاثَة', 'ثَلَاث'], 4: ['أَرْبَعَة', 'أَرْبَع'], 5: ['خَمْسَة', 'خَمْس'], 6: ['سِتَّة', 'سِتّ'], 7: ['سَبْعَة', 'سَبْع'], 8: ['ثَمَانِيَة', 'ثَمَانِي'], 9: ['تِسْعَة', 'تِسْع'], 10: ['عَشَرَة', 'عَشْر'] };
const PULUH = { 20: 'عِشْر', 30: 'ثَلَاث', 40: 'أَرْبَع', 50: 'خَمْس', 60: 'سِتّ', 70: 'سَبْع', 80: 'ثَمَان', 90: 'تِسْع' };
const satuan = (n, p, kes) => n === 8 && p ? (kes === 'n' ? 'ثَمَانِيَ' : 'ثَمَانِي') : SATUAN[n][p] + V[kes];
const belas = (n, p, kes = 'r') => n === 11 ? (p ? 'إِحْدَى عَشْرَةَ' : 'أَحَدَ عَشَرَ') : n === 12 ? (kes === 'r' ? (p ? 'اِثْنَتَا عَشْرَةَ' : 'اِثْنَا عَشَرَ') : (p ? 'اِثْنَتَيْ عَشْرَةَ' : 'اِثْنَيْ عَشَرَ')) : `${n === 18 && p ? 'ثَمَانِيَ' : SATUAN[n - 10][p] + 'َ'} ${p ? 'عَشْرَةَ' : 'عَشَرَ'}`;
const puluh = (n, kes) => PULUH[n] + (kes === 'r' ? 'ُونَ' : 'ِينَ');
// [tunggal, jamak, perempuan, maksud]
const BILANG = [['كِتَاب', 'كُتُب', 0, 'buku'], ['قَلَم', 'أَقْلَام', 0, 'pen'], ['بَيْت', 'بُيُوت', 0, 'rumah'], ['طَالِب', 'طُلَّاب', 0, 'pelajar lelaki'], ['رَجُل', 'رِجَال', 0, 'orang lelaki'], ['بَاب', 'أَبْوَاب', 0, 'pintu'], ['وَلَد', 'أَوْلَاد', 0, 'budak lelaki'], ['سَيَّارَة', 'سَيَّارَات', 1, 'kereta'], ['طَالِبَة', 'طَالِبَات', 1, 'pelajar perempuan'], ['غُرْفَة', 'غُرَف', 1, 'bilik'], ['سَاعَة', 'سَاعَات', 1, 'jam'], ['مَجَلَّة', 'مَجَلَّات', 1, 'majalah'], ['صُورَة', 'صُوَر', 1, 'gambar'], ['بِنْت', 'بَنَات', 1, 'budak perempuan'], ['حَافِلَة', 'حَافِلَات', 1, 'bas']];
const DEPAN = { r: ['هُنَاكَ', x => `Di sana ada ${x}.`], n: ['شَاهَدْتُ', x => `Saya melihat ${x}.`] };
const apa = p => p ? 'perempuan' : 'lelaki';
// ---------- jam ----------
const JAM = ['', 'الوَاحِدَةُ', 'الثَّانِيَةُ', 'الثَّالِثَةُ', 'الرَّابِعَةُ', 'الخَامِسَةُ', 'السَّادِسَةُ', 'السَّابِعَةُ', 'الثَّامِنَةُ', 'التَّاسِعَةُ', 'العَاشِرَةُ', 'الحَادِيَةَ عَشْرَةَ', 'الثَّانِيَةَ عَشْرَةَ'];
const pukul = (j, m) => `السَّاعَةُ ${JAM[m === 45 ? j % 12 + 1 : j]}${{ 0: '', 15: ' وَالرُّبْعُ', 30: ' وَالنِّصْفُ', 45: ' إِلَّا رُبْعًا' }[m]}`;
const MINIT = { 0: 'tepat', 15: 'suku', 30: 'setengah', 45: 'kurang suku ke pukul berikutnya' };
const muka = (j, m) => { const t = (d, r) => [100 + r * Math.sin(d * Math.PI / 180), 60 - r * Math.cos(d * Math.PI / 180)].map(x => x.toFixed(1)).join(' '); return `<svg class="gambar" viewBox="0 0 200 120" role="img" aria-label="Jam menunjukkan pukul ${j}${m ? '.' + m : ''}"><circle class="r" cx="100" cy="60" r="52"/>${Array.from({ length: 12 }, (_, i) => `<text x="${t((i + 1) * 30, 42).split(' ')[0]}" y="${(+t((i + 1) * 30, 42).split(' ')[1] + 4).toFixed(1)}">${i + 1}</text>`).join('')}<path class="g tebal" d="M100 60L${t((j % 12) * 30 + m / 2, 24)}"/><path class="g" d="M100 60L${t(m * 6, 34)}"/><circle class="t" cx="100" cy="60" r="3"/></svg>`; };

// ---------- pasif ----------
// [fi'il, benda, perempuan, maksud benda, maksud pasif, pembuat]
const PASIF = [['كَتَبَ', 'الرِّسَالَة', 1, 'surat', 'ditulis', 'الطَّالِبُ'], ['فَتَحَ', 'البَاب', 0, 'pintu', 'dibuka', 'الوَلَدُ'], ['غَسَلَ', 'السَّيَّارَة', 1, 'kereta', 'dibasuh', 'الأَبُ'], ['سَمِعَ', 'الخَبَر', 0, 'berita', 'didengar', 'الرَّجُلُ'], ['فَهِمَ', 'الدَّرْس', 0, 'pelajaran', 'difahami', 'الطَّالِبُ'], ['طَبَخَ', 'الطَّعَام', 0, 'makanan', 'dimasak', 'الرَّجُلُ'], ['شَرِبَ', 'المَاء', 0, 'air', 'diminum', 'الوَلَدُ'], ['نَظَّفَ', 'الغُرْفَة', 1, 'bilik', 'dibersihkan', 'العَامِلُ'], ['رَتَّبَ', 'الكُتُب', 1, 'buku-buku', 'disusun', 'المُعَلِّمُ'], ['قَدَّمَ', 'الهَدِيَّة', 1, 'hadiah', 'diberikan', 'المُدِيرُ'], ['نَظَّمَ', 'البَرْنَامَج', 0, 'program', 'dianjurkan', 'المُعَلِّمُ'], ['أَرْسَلَ', 'الرِّسَالَة', 1, 'surat', 'dihantar', 'الطَّالِبُ'], ['أَغْلَقَ', 'البَاب', 0, 'pintu', 'ditutup', 'الوَلَدُ'], ['أَحْضَرَ', 'الطَّعَام', 0, 'makanan', 'dibawa', 'الأَبُ'], ['اِسْتَخْدَمَ', 'الحَاسُوب', 0, 'komputer', 'digunakan', 'المُهَنْدِسُ'], ['اِسْتَقْبَلَ', 'الضَّيْف', 0, 'tetamu', 'disambut', 'المُدِيرُ'], ['أَكْرَمَ', 'الضَّيْف', 0, 'tetamu', 'dimuliakan', 'الرَّجُلُ']];
const pola = v => v.b === 1 ? jadual(['', 'Aktif', 'Pasif'], ['madhi', 'فَعَلَ', 'فُعِلَ'], ['mudhari\'', 'يَفْعَلُ', 'يُفْعَلُ']) : lbl([v.k, 'aktif'], [v.kp, 'pasif', 'jadi']);

export default [{
  id: 'adad', n: 'Bilangan', ar: 'العَدَدُ وَالمَعْدُودُ', aras: 2, kira: { a1: 3, a2: 7, d: 2 },
  apa: 'Tiga buku, lima belas pelajar, dan pukul berapa',
  kunci: ['3 hingga 10: angka <b>berlawan jantina</b>, benda jamak majrur.', '11 hingga 99: benda satu, manshub.', '100 dan 1000: benda satu, majrur.'],
  jerat: `${A('ثَلَاثُ كُتُبٍ')} silap. Buku ialah lelaki, jadi angkanya ada ${A('ة')}: ${A('ثَلَاثَةُ كُتُبٍ')}.`,
  corak: [[lbl(['خَمْسَةُ', 'berlawan jantina', 'nyala'], [hujung('كُتُبٍ'), 'jamak majrur']), '3 hingga 10'], [lbl(['خَمْسَةَ عَشَرَ', '', 'nyala'], [hujung('كِتَابًا', 2), 'satu, manshub']), '11 hingga 99'], [lbl(['مِئَةُ', '', 'nyala'], [hujung('كِتَابٍ'), 'satu, majrur']), '100 dan 1000']],
  kad: [
    P('Satu dan dua', 'Untuk satu dan dua, angka tidak perlu disebut. Bentuk perkataan sudah cukup.', lbl(['كِتَابٌ', 'sebuah buku'], ['كِتَابَانِ', 'dua buah buku'])),
    P('Tiga hingga sepuluh: berlawan', `Ini pelik tetapi mudah diingat. Benda <b>lelaki</b>, angkanya ada ${A('ة')}. Benda <b>perempuan</b>, angkanya tiada ${A('ة')}.`, lajur(lbl([hujung('خَمْسَةُ', 1, 'nyala'), 'ada ة'], ['كُتُبٍ', 'buku: lelaki']), lbl(['خَمْسُ', 'tiada ة', 'nyala'], ['سَيَّارَاتٍ', 'kereta: perempuan']))),
    P('Tengok bentuk satunya', `Jantina ditentukan daripada bentuk <b>satu</b>, bukan jamaknya. ${A('كُتُبٌ')} daripada ${A('كِتَابٌ')}, jadi lelaki.`, jadual(['Satu', 'Jantina', 'Lima'], ['كِتَابٌ', 'lelaki', 'خَمْسَةُ كُتُبٍ'], ['غُرْفَةٌ', 'perempuan', 'خَمْسُ غُرَفٍ'])),
    S(`Pilih angka yang sesuai: 4${A(`${KOSONG} طُلَّابٍ`, 'besar')}`, [A('أَرْبَعَةُ'), A('أَرْبَعُ'), A('أَرْبَعُونَ')], `${A('طَالِبٌ')} lelaki, jadi angkanya ada ${A('ة')}.`),
    P('Benda selepas 3 hingga 10', 'Bendanya jamak dan majrur.', lbl(['ثَلَاثَةُ', 'angka'], [hujung('أَقْلَامٍ'), 'jamak, kasratain'])),
    P('Sebelas hingga sembilan puluh sembilan', 'Bendanya <b>satu</b> dan <b>manshub</b>, walaupun jumlahnya banyak.', senarai([`خَمْسَةَ عَشَرَ ${hujung('كِتَابًا', 2)}`, '15 buah buku'], [`عِشْرُونَ ${hujung('طَالِبًا', 2)}`, '20 orang pelajar'], [`تِسْعُونَ ${hujung('سَيَّارَةً', 1)}`, '90 buah kereta'])),
    S(`Pilih yang betul: 20${A(`عِشْرُونَ ${KOSONG}`, 'besar')}`, [A('كِتَابًا'), A('كُتُبٍ'), A('كِتَابٍ')], 'Selepas 11 hingga 99, benda itu satu dan manshub.'),
    P('Belas: dua perkataan, dua fathah', '11 hingga 19 ada dua bahagian. Kedua-duanya berbaris fathah, kecuali 12. Bahagian kedua <b>sama</b> jantina dengan bendanya.', jadual(['', 'Lelaki', 'Perempuan'], ['11', 'أَحَدَ عَشَرَ', 'إِحْدَى عَشْرَةَ'], ['13', 'ثَلَاثَةَ عَشَرَ', 'ثَلَاثَ عَشْرَةَ'], ['15', 'خَمْسَةَ عَشَرَ', 'خَمْسَ عَشْرَةَ'])),
    P('Puluh: seperti jamak lelaki', 'Marfu\' dengan waw, manshub dan majrur dengan ya.', lbl([hujung('عِشْرُونَ', 2), 'marfu\''], [hujung('عِشْرِينَ', 2), 'manshub, majrur'])),
    P('Pukul berapa?', 'Jam guna angka tertib bentuk perempuan.', senarai(['السَّاعَةُ الثَّالِثَةُ', 'pukul 3.00'], ['السَّاعَةُ الثَّالِثَةُ وَالرُّبْعُ', 'pukul 3.15'], ['السَّاعَةُ الثَّالِثَةُ وَالنِّصْفُ', 'pukul 3.30'], ['السَّاعَةُ الرَّابِعَةُ إِلَّا رُبْعًا', 'pukul 3.45'])),
  ],
  kamus: [['adad', 'Angka atau bilangan.'], ['ma\'dud', 'Benda yang dibilang.'], ['tamyiz', 'Kata nama manshub yang menjelaskan maksud, seperti benda selepas 11 hingga 99.'], ...Object.entries(SATUAN).map(([n, [l, p]]) => [A(`${l}ٌ`), `${n}. Untuk benda perempuan: ${A(+n === 8 ? 'ثَمَانٍ' : p + 'ٌ')}.`]), ...Object.keys(PULUH).map(n => [A(puluh(+n, 'r')), `${n}.`]), [A('مِئَةٌ'), '100.'], [A('أَلْفٌ'), '1000.']],
  nota: [
    { h: '3 hingga 10: berlawan jantina, jamak majrur.', c: `${A('سَبْعَةُ أَبْوَابٍ')}, ${A('سَبْعُ سَاعَاتٍ')}`, g: ['adad-satuan', 'adad-benda', 'adad-baca'], awas: 1 },
    { h: '11 hingga 99: satu, manshub.', c: `${A('ثَلَاثَةَ عَشَرَ بَيْتًا')}, ${A('خَمْسُونَ سَيَّارَةً')}`, g: ['adad-benda', 'adad-belas', 'adad-puluh'] },
    { h: 'Puluh: waw marfu\', ya manshub dan majrur.', c: `${A('حَضَرَ عِشْرُونَ')}, ${A('شَاهَدْتُ عِشْرِينَ')}`, g: ['adad-puluh', 'adad-baca'] },
    { h: '100 dan 1000: satu, majrur.', c: `${A('مِئَةُ كِتَابٍ')}, ${A('أَلْفُ رَجُلٍ')}`, g: ['adad-benda'] },
    { h: 'Pukul: angka tertib bentuk perempuan.', c: `${A('السَّاعَةُ الثَّالِثَةُ وَالنِّصْفُ')}`, g: ['adad-jam'] },
  ],
  soalan: [
    G('adad-baca', 1, 'Baca angka', () => { const n = pick([3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40, 50, 60, 70, 80, 90]), nm = x => x > 10 ? puluh(x, 'r') : SATUAN[x][0] + 'ٌ', K = n > 10 ? Object.keys(PULUH) : Object.keys(SATUAN), w = shuffle(K.map(Number).filter(x => x !== n)).slice(0, 3); return { q: soalan(`Pilih perkataan bagi angka ini.`, angka(n)), a: nm(n), w: w.map(nm), m: `Angka ${n}`, c: [[lbl([angka(n), String(n), 'nyala']), `Kenal angkanya dahulu: ${n}.`], [jadual(null, ...(n > 10 ? [[20, 30], [40, 50], [60, 70], [80, 90]] : [[3, 4], [5, 6], [7, 8], [9, 10]]).map(([a, b]) => [String(a), nm(a), String(b), nm(b)])), `Dalam jadual, ${n} ialah ${A(nm(n))}.`]] }; }),
    G('adad-satuan', 1, 'Angka 3 hingga 10', () => {
      const n = ri(3, 10), [t, r, p, m] = pick(BILANG), kes = pick(['r', 'n']), [d, f] = DEPAN[kes], a = satuan(n, p, kes), w = [satuan(n, 1 - p, kes), satuan(n, 1 - p, kes === 'r' ? 'n' : 'r'), n === 8 && p ? 'ثَمَانُونَ' : satuan(n, p, kes === 'r' ? 'n' : 'r')];
      return { q: soalan(`Tulis angka <b>${n}</b> dengan perkataan.`, `${d} ${KOSONG} ${r}ٍ.`), a, w, m: f(`${n} ${m}`), c: [[lbl([tunggal(t, 'r', 'nun'), `bentuk satu: ${apa(p)}`, 'nyala'], [r + 'ٍ', 'jamak']), `Tengok bentuk satunya: ${A(tunggal(t, 'r', 'nun'))}, iaitu ${apa(p)}.`], [lbl([SATUAN[n][0] + 'ٌ', 'untuk benda lelaki'], [n === 8 ? 'ثَمَانٍ' : SATUAN[n][1] + 'ٌ', 'untuk benda perempuan']), 'Angka 3 hingga 10 berlawan jantina.'], [lbl([d], [a, NAMA_KES[kes], 'jadi'], [r + 'ٍ', 'majrur']), `Jawapannya ${A(a)}.`]] };
    }),
    G('adad-benda', 1, 'Benda selepas angka', () => {
      const [t, r, p, m] = pick(BILANG), n = pick([ri(3, 10), ri(13, 19), pick(Object.keys(PULUH).map(Number)), 100]), N = n < 11 ? satuan(n, p, 'r') : n < 20 ? belas(n, p) : n === 100 ? 'مِئَةُ' : puluh(n, 'r'), jm = r + 'ٍ', sn = tunggal(t, 'n', 'nun'), sj = tunggal(t, 'j', 'nun'), jn = tunggal(r, 'n', 'nun'), a = n < 11 ? jm : n < 100 ? sn : sj;
      return { q: soalan('Pilih bentuk yang betul.', `هُنَاكَ ${N} ${KOSONG}.`), a, w: [jm, sn, sj, r.endsWith('َات') ? tunggal(t, 'r', 'nun') : jn].filter(x => x !== a).slice(0, 3), m: `Di sana ada ${n} ${m}.`, c: [[lbl([N, String(n), 'nyala'], [KOSONG]), `Angkanya ${n}.`], [jadual(null, ['3 hingga 10', 'jamak, majrur'], ['11 hingga 99', 'satu, manshub'], ['100, 1000', 'satu, majrur']), 'Cari barisnya dalam jadual.'], [lbl([N], [a, n < 11 ? 'jamak, majrur' : n < 100 ? 'satu, manshub' : 'satu, majrur', 'jadi']), `Jawapannya ${A(a)}.`]] };
    }),
    G('adad-belas', 2, 'Angka 11 hingga 19', () => {
      const n = ri(11, 19), [t, , p, m] = pick(BILANG), a = belas(n, p), w = n < 13 ? [belas(n, 1 - p), belas(n === 11 ? 12 : 11, p), belas(ri(13, 19), p)] : [belas(n, 1 - p), `${n === 18 && p ? 'ثَمَانِيَ' : SATUAN[n - 10][p] + 'َ'} ${p ? 'عَشَرَ' : 'عَشْرَةَ'}`, `${SATUAN[n - 10][1 - p]}َ ${p ? 'عَشْرَةَ' : 'عَشَرَ'}`];
      return { q: soalan(`Tulis angka <b>${n}</b> dengan perkataan.`, `هُنَاكَ ${KOSONG} ${tunggal(t, 'n', 'nun')}.`), a, w, m: `Di sana ada ${n} ${m}.`, c: [[lbl([KOSONG, String(n)], [tunggal(t, 'n', 'nun'), apa(p), 'nyala']), `Bendanya ${apa(p)}.`], [n > 12 ? lbl([a.split(' ')[0], 'berlawan', 'nyala'], [a.split(' ')[1], 'sama', 'jadi']) : lbl([a.split(' ')[0], 'sama', 'jadi'], [a.split(' ')[1], 'sama', 'jadi']), n > 12 ? 'Bahagian pertama berlawan jantina. Bahagian kedua sama jantina.' : 'Bagi 11 dan 12, kedua-dua bahagian sama jantina dengan bendanya.'], [A(a), `Jawapannya ${A(a)}.`]] };
    }),
    G('adad-puluh', 2, 'Angka puluh', () => {
      const n = pick(Object.keys(PULUH).map(Number)), [t, r, , m] = pick(BILANG), kes = pick(['r', 'n']), [d, f] = DEPAN[kes], b = tunggal(t, 'n', 'nun'), a = puluh(n, kes);
      return { q: soalan(`Tulis angka <b>${n}</b> dengan perkataan.`, `${d} ${KOSONG} ${b}.`), a, w: [puluh(n, kes === 'r' ? 'n' : 'r'), PULUH[n] + 'َ', PULUH[n] + 'َةُ'], m: f(`${n} ${m}`), c: [[lbl([d, kes === 'r' ? 'di sana ada' : 'saya melihat', 'nyala'], [KOSONG, NAMA_KES[kes]]), kes === 'r' ? 'Angka ini marfu\'.' : 'Angka ini yang dilihat, jadi manshub.'], [lbl([hujung(puluh(n, 'r'), 2, 'nyala'), 'marfu\''], [hujung(puluh(n, 'n'), 2, 'nyala'), 'manshub, majrur']), 'Puluh berubah seperti jamak lelaki.'], [lbl([d], [a, String(n), 'jadi'], [b]), `Jawapannya ${A(a)}.`]] };
    }),
    G('adad-jam', 2, 'Pukul berapa?', () => {
      const j = ri(1, 12), m = pick([0, 15, 30, 45]), a = pukul(j, m), w = ambil([pukul(j % 12 + 1, m), pukul(j, m === 0 ? 30 : 0), pukul(j, m === 15 ? 45 : 15), pukul((j + 10) % 12 + 1, m)].filter(x => x !== a), 3);
      return { q: `<span class="tanya">Pukul berapa sekarang?</span>${muka(j, m)}`, a, w, m: `Pukul ${j}${m ? '.' + m : '.00'}`, c: [[muka(j, m), `Jarum pendek ${m ? 'melepasi' : 'tepat pada'} ${j}. Jarum panjang menunjukkan ${MINIT[m]}.`], [jadual(null, ['suku', 'وَالرُّبْعُ'], ['setengah', 'وَالنِّصْفُ'], ['kurang suku', 'إِلَّا رُبْعًا']), m === 45 ? `15 minit lagi pukul ${j % 12 + 1}. Sebut jam berikutnya, kemudian "kurang suku".` : 'Sebut jamnya dahulu, kemudian minitnya.'], [A(a), `Jawapannya ${A(a)}.`]] };
    }),
  ],
}, {
  id: 'pasif', n: 'Ayat pasif', ar: 'المَبْنِيُّ لِلمَجْهُولِ وَنَائِبُ الفَاعِلِ', aras: 3, kira: { a1: 2, a2: 1 },
  apa: 'Surat itu ditulis, pintu itu dibuka',
  kunci: ['Pasif madhi: huruf pertama dhammah, sebelum akhir kasrah.', 'Pasif mudhari\': huruf pertama dhammah, sebelum akhir fathah.', 'Bendanya jadi naib fa\'il: marfu\'.'],
  jerat: `${A('كُتِبَ الرِّسَالَةَ')} ada dua silap. Surat ialah perempuan dan mesti marfu': ${A('كُتِبَتِ الرِّسَالَةُ')}.`,
  corak: [[lbl(['فُعِلَ', 'fi\'il pasif', 'nyala'], ['نَائِبُ الفَاعِلِ', 'marfu\'', 'jadi']), 'Pembuat tidak disebut']],
  kad: [
    P('Pembuatnya tidak disebut', 'Kadang-kadang kita tidak tahu atau tidak mahu menyebut siapa pembuatnya. Bahasa Melayu guna "di-". Bahasa Arab menukar <b>baris</b> fi\'il.', lbl(['كَتَبَ', 'menulis'], [hujung('كُتِبَ', 3), 'ditulis'])),
    P('Madhi: u, i', 'Huruf pertama jadi dhammah. Huruf sebelum akhir jadi kasrah.', jadual(['Aktif', 'Pasif'], ['فَتَحَ', A(hurufKe('فُتِحَ', 0))], ['نَظَّفَ', A(hurufKe('نُظِّفَ', 0))], ['أَرْسَلَ', A(hurufKe('أُرْسِلَ', 0))])),
    P('Mudhari\': u, a', 'Huruf pertama jadi dhammah. Huruf sebelum akhir jadi fathah.', jadual(['Aktif', 'Pasif'], ['يَكْتُبُ', A(hurufKe('يُكْتَبُ', 0))], ['يَفْتَحُ', A(hurufKe('يُفْتَحُ', 0))], ['يُرْسِلُ', A(hurufKe('يُرْسَلُ', 2))])),
    S(`Pilih yang bermaksud "dibuka".`, [A('فُتِحَ'), A('فَتَحَ'), A('يَفْتَحُ')], 'Pasif madhi: dhammah, kemudian kasrah.'),
    P('Benda naik pangkat', 'Benda yang dikenakan kerja menggantikan tempat pembuat. Ia dipanggil <b>naib fa\'il</b>, dan barisnya marfu\'.', tukar('فَتَحَ الوَلَدُ البَابَ', 'فُتِحَ البَابُ')),
    S(`Pilih yang betul.${A(`كُتِبَ ${KOSONG}`, 'besar')}`, [A('الدَّرْسُ'), A('الدَّرْسَ'), A('الدَّرْسِ')], 'Naib fa\'il marfu\'.'),
    P('Fi\'il ikut jantina naib fa\'il', `Bila bendanya perempuan, tambah ta.`, lajur(lbl(['فُتِحَ', ''], ['البَابُ', 'lelaki']), lbl([hujung('فُتِحَتِ', 1), 'ada ta'], ['النَّافِذَةُ', 'perempuan']))),
  ],
  kamus: [['mabni lil majhul', 'Bentuk pasif. Pembuatnya tidak disebut.'], ['mabni lil ma\'lum', 'Bentuk aktif. Pembuatnya disebut.'], ['naib fa\'il', 'Pengganti pembuat dalam ayat pasif. Marfu\'.']],
  nota: [
    { h: 'Madhi pasif: dhammah di awal, kasrah sebelum akhir.', c: `${A('كُتِبَ، فُتِحَ، نُظِّفَ، أُرْسِلَ')}`, g: ['pasif-bentuk', 'pasif-kenal'] },
    { h: 'Mudhari\' pasif: dhammah di awal, fathah sebelum akhir.', c: `${A('يُكْتَبُ، يُفْتَحُ، يُنَظَّفُ')}`, g: ['pasif-bentuk', 'pasif-kenal', 'pasif-kini'] },
    { h: 'Naib fa\'il marfu\', dan fi\'il ikut jantinanya.', c: `${A('غُسِلَتِ السَّيَّارَةُ')}: kereta itu dibasuh.`, g: ['pasif-naib', 'pasif-ubah', 'pasif-jantina'], awas: 1 },
  ],
  soalan: [
    G('pasif-kenal', 1, 'Aktif atau pasif', () => { const [k, , , , m] = pick(PASIF), v = kerja(k), p = pick([0, 1]), md = pick([0, 1]), s = p ? (md ? v.kp : v.yp) : md ? v.k : v.y; return { q: soalan('Fi\'il ini aktif atau pasif?', s), a: p ? 'Pasif' : 'Aktif', w: [p ? 'Aktif' : 'Pasif'], m: p ? besarkan(m) : besarkan(v.m), c: [[pola(v), 'Bandingkan baris huruf pertama dan huruf sebelum akhir.'], [lbl([s, p ? 'pasif' : 'aktif', 'jadi']), p ? `Barisnya dhammah, kemudian ${md ? 'kasrah' : 'fathah'}. Ini pasif.` : 'Barisnya bukan corak pasif. Ini aktif.']] }; }),
    G('pasif-bentuk', 1, 'Tukar kepada pasif', () => { const [k, , , , m] = pick(PASIF), v = kerja(k), md = pick([0, 1]), a = md ? v.kp : v.yp; return { q: soalan('Tukar fi\'il ini kepada pasif.', md ? v.k : v.y), a, w: md ? [v.yp, v.y] : [v.kp, v.k], m: besarkan(m), c: [[pola(v), md ? 'Ini madhi: dhammah di awal, kasrah sebelum akhir.' : 'Ini mudhari\': dhammah di awal, fathah sebelum akhir.'], [tukar(md ? v.k : v.y, a), `Jawapannya ${A(a)}: ${m}. Masanya mesti sama.`]] }; }),
    G('pasif-naib', 1, 'Baris naib fa\'il', () => { const [k, n, p, b, m] = pick(PASIF), v = kerja(k), a = n + 'ُ', f = temu(madhiPasif(v, p ? 'hiya' : 'huwa'), a); return { q: soalan('Pilih yang betul.', `${f} ${KOSONG}.`), a, w: [n + 'َ', n + 'ِ'], m: `${besarkan(b)} itu ${m}.`, c: [[lbl([f, m, 'nyala'], [KOSONG, 'naib fa\'il']), `${A(f)} ialah fi'il pasif. Selepasnya naib fa'il.`], [lbl([f], [hujung(a), 'marfu\'']), `Naib fa'il marfu': ${A(a)}.`]] }; }),
    G('pasif-jantina', 2, 'Fi\'il pasif ikut jantina', () => { const [k, n, p, b, m] = pick(PASIF), v = kerja(k), s = n + 'ُ', f = d => temu(madhiPasif(v, d), s), a = f(p ? 'hiya' : 'huwa'); return { q: soalan('Pilih fi\'il pasif yang betul.', `${KOSONG} ${s}.`), a, w: [f(p ? 'huwa' : 'hiya'), temu(madhi(v, p ? 'hiya' : 'huwa'), s)], m: `${besarkan(b)} itu ${m}.`, c: [[lbl([KOSONG, m], [s, p ? (n === 'الكُتُب' ? 'benda banyak: perempuan' : 'perempuan') : 'lelaki', 'nyala']), `Naib fa'ilnya ${p ? 'perempuan' : 'lelaki'}.`], [lbl([a, p ? 'ada ta' : 'tiada ta', 'jadi'], [s]), `Jawapannya ${A(a)}.`]] }; }),
    G('pasif-ubah', 2, 'Ubah ayat aktif kepada pasif', () => {
      const [k, n, p, b, m, o] = pick(PASIF), v = kerja(k), f = temu(madhiPasif(v, p ? 'hiya' : 'huwa'), n + 'ُ'), a = `${f} ${n}ُ`;
      return { q: soalan('Pilih bentuk pasif bagi ayat ini.', `${temu(v.k, o)} ${o} ${n}َ.`), a, w: [`${f} ${n}َ`, `${temu(v.kp, o)} ${o} ${n}ُ`, `${temu(madhi(v, p ? 'hiya' : 'huwa'), n + 'ُ')} ${n}ُ`], m: `${besarkan(b)} itu ${m}.`, c: [[lbl([v.k, 'aktif'], [o, 'pembuat: dibuang', 'buang'], [n + 'َ', 'benda', 'nyala']), 'Buang pembuatnya.'], [lbl([f, 'pasif', 'jadi'], [hujung(n + 'ُ'), 'marfu\'']), `Tukar baris fi'il, kemudian jadikan bendanya marfu'${p ? '. Tambah ta kerana bendanya perempuan' : ''}.`], [A(a), `${besarkan(b)} itu ${m}.`]] };
    }),
    G('pasif-kini', 2, 'Pasif mudhari\'', () => { const [k, n, p, b, m] = pick(PASIF), v = kerja(k), d = p ? 'hiya' : 'huwa', a = mudhariPasif(v, d); return { q: soalan(`Lengkapkan: <b>${besarkan(b)} ${m} setiap hari.</b>`, `${KOSONG} ${n}ُ كُلَّ يَوْمٍ.`), a, w: [mudhariPasif(v, p ? 'huwa' : 'hiya'), temu(madhiPasif(v, d), n + 'ُ')], c: [[lbl([KOSONG], [n + 'ُ', p ? 'perempuan' : 'lelaki', 'nyala'], ['كُلَّ يَوْمٍ', 'setiap hari', 'nyala']), '"Setiap hari" perlukan mudhari\'.'], [lbl([a, m, 'jadi'], [n + 'ُ']), `Dhammah di awal, fathah sebelum akhir. Mula dengan ${p ? 'ta' : 'ya'}.`]] }; }),
  ],
}];
