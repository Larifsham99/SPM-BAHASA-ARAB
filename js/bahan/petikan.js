// Petikan kefahaman untuk Kertas 1 Bahagian Dua. Semuanya ditulis khas untuk app ini, tidak disalin daripada mana-mana kertas.
const baris = t => t.trim().split('\n').filter(Boolean).map(b => b.split('|').map(x => x.trim()));
// Perenggan dipisahkan oleh baris kosong. Setiap baris: ayat Arab | terjemahan | penutur (untuk dialog)
const teks = t => t.trim().split(/\n\s*\n/).map(baris);
// soal: soalan | maksud | jawapan pendek | pilihan salah ; pilihan salah | jawapan penuh | maksud jawapan | ayat ke berapa
const soal = t => baris(t).map(([q, m, p, w, j, mj, y]) => ({ q, m, p, w: w.split(';').map(x => x.trim()), j, mj, y: +y - 1 }));
const kata = t => baris(t).map(([k, m, j, mj, lain = '']) => ({ k, m, j, mj, lain: lain ? lain.split(';').map(x => x.trim()) : [] }));
// keluar: perkara diminta | maksud | ayat | jawapan ; jawapan | pilihan salah ; pilihan salah
const keluar = t => baris(t).map(([q, m, y, a, w]) => ({ q, m, y: +y - 1, a: a.split(';').map(x => x.trim()), w: w.split(';').map(x => x.trim()) }));
const NYA = { 'مَرْفُوعٌ': 'رَفْعِهِ', 'مَنْصُوبٌ': 'نَصْبِهِ', 'مَجْرُورٌ': 'جَرِّهِ', 'مَجْزُومٌ': 'جَزْمِهِ' };
// irab: perkataan | ayat | kedudukan dan kes | tanda | sebab
const irab = t => baris(t).map(([k, y, nama, tanda, sebab]) => ({ k, y: +y - 1, nama, tanda, sebab, penuh: `${nama} وَعَلَامَةُ ${NYA[Object.keys(NYA).find(x => nama.includes(x))]} ${tanda}` }));
const letak = t => baris(t).map(([k, y, sebab]) => ({ k, y: +y - 1, sebab }));

export const PETIKAN = [{
  id: 'p1', tajuk: 'يَوْمٌ رِيَاضِيٌّ فِي مَدْرَسَتِنَا', ms: 'Hari sukan di sekolah kami', tema: 'sukan', idea: 'i5',
  teks: teks(`
أَقَامَتْ مَدْرَسَتُنَا يَوْمًا رِيَاضِيًّا فِي الأُسْبُوعِ المَاضِي.|Sekolah kami mengadakan hari sukan pada minggu lepas.
حَضَرَ المُدِيرُ وَالمُعَلِّمُونَ وَالآبَاءُ إِلَى المَلْعَبِ مُبَكِّرِينَ.|Pengetua, guru-guru dan bapa-bapa hadir awal ke padang.
بَدَأَ البَرْنَامَجُ فِي السَّاعَةِ الثَّامِنَةِ صَبَاحًا.|Program itu bermula pada pukul lapan pagi.
جَلَسَ الجُمْهُورُ تَحْتَ الأَشْجَارِ، وَكَانَ الجَوُّ جَمِيلًا.|Para penonton duduk di bawah pokok, dan cuaca pada hari itu cantik.

شَارَكَ الطُّلَّابُ فِي مُسَابَقَاتٍ كَثِيرَةٍ مِثْلِ الجَرْيِ وَالسِّبَاحَةِ وَكُرَةِ القَدَمِ.|Para pelajar menyertai banyak pertandingan seperti lari, renang dan bola sepak.
كَانَ اللَّاعِبُونَ نَشِيطِينَ، وَكَانَ الآبَاءُ يُشَجِّعُونَهُمْ بِأَصْوَاتٍ عَالِيَةٍ.|Para pemain cergas, dan bapa-bapa menyokong mereka dengan suara yang kuat.
فَازَ الفَرِيقُ الأَخْضَرُ بِالمَرْكَزِ الأَوَّلِ، لِأَنَّ لَاعِبِيهِ تَدَرَّبُوا كُلَّ يَوْمٍ.|Pasukan hijau mendapat tempat pertama, kerana para pemainnya berlatih setiap hari.
وَزَّعَ المُدِيرُ الجَوَائِزَ عَلَى الفَائِزِينَ فِي نِهَايَةِ البَرْنَامَجِ.|Pengetua mengagihkan hadiah kepada para pemenang pada akhir program.
وَحَصَلَ صَدِيقِي حَمْزَةُ عَلَى مِيدَالِيَّةٍ ذَهَبِيَّةٍ فِي السِّبَاحَةِ، فَفَرِحَ بِهَا فَرَحًا شَدِيدًا.|Kawan saya Hamzah mendapat pingat emas dalam acara renang, lalu dia amat gembira.

الرِّيَاضَةُ مُهِمَّةٌ فِي حَيَاتِنَا، فَهِيَ تُقَوِّي الجِسْمَ وَتُنَشِّطُ العَقْلَ.|Sukan penting dalam kehidupan kita, kerana ia menguatkan badan dan mencergaskan akal.
نَتَعَلَّمُ مِنْهَا أَيْضًا التَّعَاوُنَ وَالصَّبْرَ وَاحْتِرَامَ الآخَرِينَ.|Kita juga belajar daripadanya kerjasama, kesabaran dan sikap menghormati orang lain.
لِذَلِكَ، يَنْبَغِي لِلطُّلَّابِ أَنْ يُمَارِسُوا الرِّيَاضَةَ ثَلَاثَ مَرَّاتٍ فِي الأُسْبُوعِ.|Oleh sebab itu, para pelajar sepatutnya bersukan tiga kali seminggu.
وَعَلَى المَدَارِسِ أَنْ تُقِيمَ مِثْلَ هَذَا البَرْنَامَجِ كُلَّ سَنَةٍ، حَتَّى يَعْرِفَ الطُّلَّابُ قِيمَةَ الصِّحَّةِ.|Sekolah-sekolah pula mesti mengadakan program seperti ini setiap tahun, supaya para pelajar tahu nilai kesihatan.`),
  soal: soal(`
مَتَى أَقَامَتِ المَدْرَسَةُ اليَوْمَ الرِّيَاضِيَّ؟|Bilakah sekolah itu mengadakan hari sukan?|فِي الأُسْبُوعِ المَاضِي|كُلَّ يَوْمٍ ; فِي نِهَايَةِ الشَّهْرِ|أَقَامَتِ المَدْرَسَةُ اليَوْمَ الرِّيَاضِيَّ فِي الأُسْبُوعِ المَاضِي.|Sekolah itu mengadakan hari sukan pada minggu lepas.|1
مَنْ حَضَرَ إِلَى المَلْعَبِ مُبَكِّرًا؟|Siapakah yang hadir awal ke padang?|المُدِيرُ وَالمُعَلِّمُونَ وَالآبَاءُ|الوَزِيرُ وَالأَطِبَّاءُ ; الفَرِيقُ الأَخْضَرُ وَحْدَهُ|حَضَرَ المُدِيرُ وَالمُعَلِّمُونَ وَالآبَاءُ إِلَى المَلْعَبِ مُبَكِّرِينَ.|Pengetua, guru-guru dan bapa-bapa hadir awal ke padang.|2
فِيمَ شَارَكَ الطُّلَّابُ؟|Dalam apakah para pelajar mengambil bahagian?|فِي مُسَابَقَاتٍ كَثِيرَةٍ|فِي تَوْزِيعِ الجَوَائِزِ ; فِي تَنْظِيفِ المَلْعَبِ|شَارَكَ الطُّلَّابُ فِي مُسَابَقَاتٍ كَثِيرَةٍ مِثْلِ الجَرْيِ وَالسِّبَاحَةِ وَكُرَةِ القَدَمِ.|Para pelajar menyertai banyak pertandingan seperti lari, renang dan bola sepak.|5
لِمَاذَا فَازَ الفَرِيقُ الأَخْضَرُ؟|Mengapakah pasukan hijau menang?|لِأَنَّ لَاعِبِيهِ تَدَرَّبُوا كُلَّ يَوْمٍ|لِأَنَّ المُدِيرَ شَجَّعَهُمْ ; لِأَنَّ لَاعِبِيهِ أَكْبَرُ مِنَ الآخَرِينَ|فَازَ الفَرِيقُ الأَخْضَرُ لِأَنَّ لَاعِبِيهِ تَدَرَّبُوا كُلَّ يَوْمٍ.|Pasukan hijau menang kerana para pemainnya berlatih setiap hari.|7
اُذْكُرِ اثْنَتَيْنِ مِنْ فَوَائِدِ الرِّيَاضَةِ.|Sebutkan dua faedah sukan.|تَقْوِيَةُ الجِسْمِ وَتَنْشِيطُ العَقْلِ|تَوْفِيرُ المَالِ وَالوَقْتِ ; زِيَادَةُ الطَّعَامِ وَالنَّوْمِ|مِنْ فَوَائِدِ الرِّيَاضَةِ تَقْوِيَةُ الجِسْمِ وَتَنْشِيطُ العَقْلِ.|Antara faedah sukan ialah menguatkan badan dan mencergaskan akal.|10
كَمْ مَرَّةً يَنْبَغِي لِلطُّلَّابِ أَنْ يُمَارِسُوا الرِّيَاضَةَ فِي الأُسْبُوعِ؟|Berapa kali seminggu pelajar sepatutnya bersukan?|ثَلَاثَ مَرَّاتٍ|مَرَّةً وَاحِدَةً ; ثَمَانِيَ مَرَّاتٍ|يَنْبَغِي لِلطُّلَّابِ أَنْ يُمَارِسُوا الرِّيَاضَةَ ثَلَاثَ مَرَّاتٍ فِي الأُسْبُوعِ.|Para pelajar sepatutnya bersukan tiga kali seminggu.|12`),
  sinonim: kata(`
كَثِيرَةٍ|banyak|عَدِيدَةٍ|banyak|مُتَعَدِّدَةٍ
الجِسْمَ|badan|البَدَنَ|badan
مُهِمَّةٌ|penting|ضَرُورِيَّةٌ|penting, perlu`),
  antonim: kata(`
بَدَأَ|bermula|اِنْتَهَى|tamat|خَتَمَ
نِهَايَةِ|akhir|بِدَايَةِ|permulaan|أَوَّلِ
تُقَوِّي|menguatkan|تُضْعِفُ|melemahkan`),
  keluar: keluar(`
جَمْعَ مُذَكَّرٍ سَالِمًا|jamak lelaki yang berakhir waw nun atau ya nun|2|المُعَلِّمُونَ ; مُبَكِّرِينَ ; اللَّاعِبُونَ ; نَشِيطِينَ ; الفَائِزِينَ ; الآخَرِينَ|المُدِيرُ ; المَلْعَبِ
خَبَرَ كَانَ|khabar kana|6|نَشِيطِينَ ; جَمِيلًا ; يُشَجِّعُونَهُمْ|اللَّاعِبُونَ ; أَصْوَاتٍ
مَصْدَرًا عَلَى وَزْنِ تَفَاعُل|masdar ikut wazan تَفَاعُل|11|التَّعَاوُنَ|الصَّبْرَ ; احْتِرَامَ`),
  irab: irab(`
الطُّلَّابُ|5|فَاعِلٌ مَرْفُوعٌ|الضَّمَّةُ|Ia yang menyertai, selepas fi'il شَارَكَ.
الجَوَائِزَ|8|مَفْعُولٌ بِهِ مَنْصُوبٌ|الفَتْحَةُ|Ia yang diagihkan oleh pengetua.`),
  baris: letak(`
مُسَابَقَاتٍ|5|Selepas huruf jar فِي, jadi majrur. Tiada ال, jadi kasratain.
الفَائِزِينَ|8|Selepas huruf jar عَلَى. Jamak lelaki, jadi berakhir ya dan nun fathah.`),
  kata: baris(`
المَلْعَبُ|padang
مُسَابَقَاتٌ|pertandingan
السِّبَاحَةُ|renang
يُشَجِّعُ|menyokong, menggalakkan
المَرْكَزُ الأَوَّلُ|tempat pertama
تَدَرَّبَ|berlatih
وَزَّعَ|mengagihkan
يُمَارِسُ|melakukan, mengamalkan`),
}, {
  id: 'p2', tajuk: 'الإِنْتَرْنِت: نِعْمَةٌ أَمْ خَطَرٌ؟', ms: 'Internet: nikmat atau bahaya?', tema: 'teknologi', idea: 'i6',
  teks: teks(`
الإِنْتَرْنِت وَسِيلَةٌ حَدِيثَةٌ يَسْتَخْدِمُهَا النَّاسُ فِي جَمِيعِ أَنْحَاءِ العَالَمِ.|Internet ialah kemudahan moden yang digunakan oleh manusia di seluruh dunia.
يَسْتَفِيدُ الطُّلَّابُ مِنْهَا فِي الدِّرَاسَةِ، فَهُمْ يَبْحَثُونَ عَنِ المَعْلُومَاتِ بِسُرْعَةٍ وَسُهُولَةٍ.|Para pelajar mendapat manfaat daripadanya dalam pelajaran, kerana mereka mencari maklumat dengan cepat dan mudah.
وَيَتَّصِلُ النَّاسُ بِأَقَارِبِهِمُ البَعِيدِينَ بِالصَّوْتِ وَالصُّورَةِ.|Orang ramai juga berhubung dengan saudara-mara yang jauh melalui suara dan gambar.
وَيَشْتَرُونَ مَا يَحْتَاجُونَ إِلَيْهِ وَهُمْ جَالِسُونَ فِي بُيُوتِهِمْ.|Mereka membeli apa yang diperlukan sambil duduk di rumah.
وَيَتَعَلَّمُ كَثِيرٌ مِنَ الشَّبَابِ اللُّغَاتِ وَالطَّبْخَ وَالتَّصْوِيرَ مِنَ الإِنْتَرْنِت بِلَا ثَمَنٍ.|Ramai anak muda juga belajar bahasa, memasak dan fotografi daripada internet secara percuma.

وَلَكِنَّ لِلإِنْتَرْنِت أَضْرَارًا كَثِيرَةً أَيْضًا.|Tetapi internet juga mempunyai banyak mudarat.
بَعْضُ الشَّبَابِ يَقْضُونَ سَاعَاتٍ طَوِيلَةً أَمَامَ الشَّاشَةِ، فَيُهْمِلُونَ دُرُوسَهُمْ وَصِحَّتَهُمْ.|Sebahagian anak muda menghabiskan masa berjam-jam di hadapan skrin, lalu mengabaikan pelajaran dan kesihatan mereka.
وَبَعْضُهُمْ يُصَدِّقُونَ كُلَّ خَبَرٍ دُونَ أَنْ يَتَأَكَّدُوا مِنْهُ.|Sebahagian mereka pula mempercayai setiap berita tanpa memastikannya.
وَقَدْ يَسْرِقُ المُجْرِمُونَ أَمْوَالَ النَّاسِ بِرِسَالَةٍ وَاحِدَةٍ.|Penjenayah pula mungkin mencuri wang orang ramai dengan satu mesej sahaja.

يَجِبُ عَلَى الوَالِدَيْنِ أَنْ يُرَاقِبَا أَبْنَاءَهُمَا عِنْدَ اسْتِخْدَامِ الإِنْتَرْنِت.|Ibu bapa wajib memantau anak-anak mereka ketika menggunakan internet.
وَعَلَى الطَّالِبِ أَنْ يُنَظِّمَ وَقْتَهُ وَيَخْتَارَ المَوَاقِعَ المُفِيدَةَ فَقَطْ.|Pelajar pula mesti menyusun masanya dan memilih laman yang berfaedah sahaja.
وَعَلَيْهِ أَنْ يَسْأَلَ مُعَلِّمَهُ إِذَا شَكَّ فِي خَبَرٍ أَوْ رِسَالَةٍ.|Dia juga mesti bertanya kepada gurunya apabila ragu tentang sesuatu berita atau mesej.
فَالإِنْتَرْنِت مِثْلُ السِّكِّينِ: تَنْفَعُ مَنْ يُحْسِنُ اسْتِخْدَامَهَا، وَتَضُرُّ مَنْ يُسِيءُ اسْتِخْدَامَهَا.|Internet umpama pisau: ia bermanfaat kepada orang yang pandai menggunakannya, dan memudaratkan orang yang menyalahgunakannya.`),
  soal: soal(`
مَا الإِنْتَرْنِت؟|Apakah internet?|وَسِيلَةٌ حَدِيثَةٌ يَسْتَخْدِمُهَا النَّاسُ|كِتَابٌ قَدِيمٌ يَقْرَؤُهُ الطُّلَّابُ ; مَكَانٌ بَعِيدٌ يَزُورُهُ النَّاسُ|الإِنْتَرْنِت وَسِيلَةٌ حَدِيثَةٌ يَسْتَخْدِمُهَا النَّاسُ فِي جَمِيعِ أَنْحَاءِ العَالَمِ.|Internet ialah kemudahan moden yang digunakan oleh manusia di seluruh dunia.|1
كَيْفَ يَبْحَثُ الطُّلَّابُ عَنِ المَعْلُومَاتِ فِي الإِنْتَرْنِت؟|Bagaimanakah para pelajar mencari maklumat di internet?|بِسُرْعَةٍ وَسُهُولَةٍ|بِبُطْءٍ وَصُعُوبَةٍ ; بِالصَّوْتِ العَالِي|يَبْحَثُ الطُّلَّابُ عَنِ المَعْلُومَاتِ فِي الإِنْتَرْنِت بِسُرْعَةٍ وَسُهُولَةٍ.|Para pelajar mencari maklumat di internet dengan cepat dan mudah.|2
بِمَ يَتَّصِلُ النَّاسُ بِأَقَارِبِهِمُ البَعِيدِينَ؟|Dengan apakah orang ramai berhubung dengan saudara-mara yang jauh?|بِالصَّوْتِ وَالصُّورَةِ|بِالحَافِلَةِ وَالقِطَارِ ; بِالكُتُبِ وَالدَّفَاتِرِ|يَتَّصِلُ النَّاسُ بِأَقَارِبِهِمُ البَعِيدِينَ بِالصَّوْتِ وَالصُّورَةِ.|Orang ramai berhubung dengan saudara-mara yang jauh melalui suara dan gambar.|3
أَيْنَ يَقْضِي بَعْضُ الشَّبَابِ سَاعَاتٍ طَوِيلَةً؟|Di manakah sebahagian anak muda menghabiskan masa berjam-jam?|أَمَامَ الشَّاشَةِ|فِي المَكْتَبَةِ ; عِنْدَ أَقَارِبِهِمْ|يَقْضِي بَعْضُ الشَّبَابِ سَاعَاتٍ طَوِيلَةً أَمَامَ الشَّاشَةِ.|Sebahagian anak muda menghabiskan masa berjam-jam di hadapan skrin.|7
مَاذَا يَجِبُ عَلَى الوَالِدَيْنِ؟|Apakah yang wajib dilakukan oleh ibu bapa?|أَنْ يُرَاقِبَا أَبْنَاءَهُمَا|أَنْ يَشْتَرِيَا هَاتِفًا جَدِيدًا ; أَنْ يَتْرُكَا الإِنْتَرْنِت|يَجِبُ عَلَى الوَالِدَيْنِ أَنْ يُرَاقِبَا أَبْنَاءَهُمَا عِنْدَ اسْتِخْدَامِ الإِنْتَرْنِت.|Ibu bapa wajib memantau anak-anak mereka ketika menggunakan internet.|10
اُذْكُرِ اثْنَيْنِ مِنْ وَاجِبَاتِ الطَّالِبِ عِنْدَ اسْتِخْدَامِ الإِنْتَرْنِت.|Sebutkan dua kewajipan pelajar ketika menggunakan internet.|تَنْظِيمُ الوَقْتِ وَاخْتِيَارُ المَوَاقِعِ المُفِيدَةِ|تَصْدِيقُ الأَخْبَارِ وَإِرْسَالُهَا ; إِهْمَالُ الدُّرُوسِ وَالصِّحَّةِ|مِنْ وَاجِبَاتِ الطَّالِبِ عِنْدَ اسْتِخْدَامِ الإِنْتَرْنِت تَنْظِيمُ الوَقْتِ وَاخْتِيَارُ المَوَاقِعِ المُفِيدَةِ.|Antara kewajipan pelajar ketika menggunakan internet ialah menyusun masa dan memilih laman yang berfaedah.|11`),
  sinonim: kata(`
جَمِيعِ|semua, seluruh|كُلِّ|semua
حَدِيثَةٌ|moden|جَدِيدَةٌ|baharu|مُعَاصِرَةٌ
المُفِيدَةَ|berfaedah|النَّافِعَةَ|bermanfaat`),
  antonim: kata(`
سُهُولَةٍ|kemudahan|صُعُوبَةٍ|kesusahan
البَعِيدِينَ|yang jauh|القَرِيبِينَ|yang dekat
طَوِيلَةً|panjang, lama|قَصِيرَةً|pendek, singkat`),
  keluar: keluar(`
ظَرْفَ مَكَانٍ|kata tempat|7|أَمَامَ|الشَّاشَةِ ; سَاعَاتٍ
اسْمًا مُثَنًّى|kata nama yang bermaksud dua|10|الوَالِدَيْنِ|أَبْنَاءَهُمَا ; اسْتِخْدَامِ
مَصْدَرًا عَلَى وَزْنِ اسْتِفْعَال|masdar ikut wazan اِسْتِفْعَال|10|اسْتِخْدَامِ ; اسْتِخْدَامَهَا|أَبْنَاءَهُمَا ; الوَالِدَيْنِ`),
  irab: irab(`
النَّاسُ|3|فَاعِلٌ مَرْفُوعٌ|الضَّمَّةُ|Ia yang berhubung, selepas fi'il يَتَّصِلُ.
الشَّاشَةِ|7|مُضَافٌ إِلَيْهِ مَجْرُورٌ|الكَسْرَةُ|Ia datang selepas zharaf أَمَامَ.`),
  baris: letak(`
المَعْلُومَاتِ|2|Selepas huruf jar عَنْ, jadi majrur.
يُنَظِّمَ|11|Ada أَنْ di depannya, jadi manshub dengan fathah.`),
  kata: baris(`
وَسِيلَةٌ|kemudahan, cara
أَنْحَاءُ العَالَمِ|seluruh dunia
يَبْحَثُ عَنْ|mencari
يَتَّصِلُ بِـ|berhubung dengan
أَضْرَارٌ|mudarat
يُهْمِلُ|mengabaikan
يُصَدِّقُ|mempercayai
يَتَأَكَّدُ مِنْ|memastikan
يُرَاقِبُ|memantau
السِّكِّينُ|pisau
يُسِيءُ اسْتِخْدَامَهَا|menyalahgunakannya`),
}, {
  id: 'p3', tajuk: 'زِيَارَةٌ إِلَى دَارِ المُسِنِّينَ', ms: 'Lawatan ke rumah warga emas', tema: 'masyarakat', idea: 'i7',
  teks: teks(`
فِي العُطْلَةِ المَدْرَسِيَّةِ زَارَ ثَلَاثُونَ طَالِبًا دَارَ المُسِنِّينَ مَعَ مُعَلِّمَيْنِ.|Pada cuti sekolah, tiga puluh orang pelajar melawat rumah warga emas bersama dua orang guru.
سَافَرُوا بِالحَافِلَةِ، وَوَصَلُوا إِلَى الدَّارِ قَبْلَ الظُّهْرِ.|Mereka pergi dengan bas, dan tiba di rumah itu sebelum tengah hari.
اِسْتَقْبَلَهُمْ مُدِيرُ الدَّارِ مُبْتَسِمًا، ثُمَّ شَرَحَ لَهُمْ حَيَاةَ المُسِنِّينَ اليَوْمِيَّةَ.|Pengurus rumah itu menyambut mereka sambil tersenyum, kemudian menerangkan kehidupan harian warga emas.
فِي الدَّارِ عِشْرُونَ جَدًّا وَجَدَّةً، وَأَكْبَرُهُمْ فِي التِّسْعِينَ مِنْ عُمْرِهِ.|Di rumah itu ada dua puluh orang datuk dan nenek, dan yang paling tua berumur sembilan puluh tahun.

بَدَأَ الطُّلَّابُ عَمَلَهُمْ بِجِدٍّ.|Para pelajar memulakan kerja mereka dengan bersungguh-sungguh.
نَظَّفَ بَعْضُهُمُ الغُرَفَ وَالحَدِيقَةَ، وَطَبَخَ الآخَرُونَ طَعَامَ الغَدَاءِ.|Sebahagian mereka membersihkan bilik dan taman, manakala yang lain memasak makanan tengah hari.
بَعْدَ الغَدَاءِ جَلَسُوا مَعَ المُسِنِّينَ يَسْتَمِعُونَ إِلَى قِصَصِهِمْ.|Selepas makan tengah hari, mereka duduk bersama warga emas sambil mendengar cerita mereka.
قَالَتْ إِحْدَى الجَدَّاتِ: "أَنْتُمْ مِثْلُ أَحْفَادِي، وَزِيَارَتُكُمْ أَجْمَلُ هَدِيَّةٍ."|Salah seorang nenek berkata: "Kamu semua seperti cucu-cucu saya, dan lawatan kamu ialah hadiah yang paling indah."
ثُمَّ أَنْشَدَ الطُّلَّابُ أَنَاشِيدَ جَمِيلَةً، وَقَدَّمُوا لِكُلِّ وَاحِدٍ مِنَ المُسِنِّينَ سَلَّةً مِنَ الفَوَاكِهِ.|Kemudian para pelajar menyampaikan nasyid yang indah, dan memberikan sebakul buah-buahan kepada setiap warga emas.

شَعَرَ الطُّلَّابُ بِالسَّعَادَةِ رَغْمَ التَّعَبِ.|Para pelajar berasa gembira walaupun letih.
تَعَلَّمُوا أَنَّ العَمَلَ التَّطَوُّعِيَّ لَا يَحْتَاجُ إِلَى مَالٍ كَثِيرٍ، بَلْ يَحْتَاجُ إِلَى قَلْبٍ رَحِيمٍ.|Mereka belajar bahawa kerja sukarela tidak memerlukan wang yang banyak, tetapi memerlukan hati yang penyayang.
وَعَدَ الطُّلَّابُ بِأَنْ يَعُودُوا إِلَى الدَّارِ مَرَّةً أُخْرَى.|Para pelajar berjanji untuk kembali ke rumah itu sekali lagi.
قَالَ أَحَدُهُمْ: "كُنْتُ أَظُنُّ أَنَّنِي جِئْتُ لِأُعْطِيَ، وَلَكِنِّي رَجَعْتُ وَقَدْ أَخَذْتُ كَثِيرًا."|Salah seorang daripada mereka berkata: "Saya sangka saya datang untuk memberi, tetapi saya pulang setelah menerima banyak perkara."`),
  soal: soal(`
كَمْ طَالِبًا زَارَ دَارَ المُسِنِّينَ؟|Berapakah pelajar yang melawat rumah warga emas?|ثَلَاثُونَ طَالِبًا|عِشْرُونَ طَالِبًا ; ثَلَاثَةُ طُلَّابٍ|زَارَ ثَلَاثُونَ طَالِبًا دَارَ المُسِنِّينَ.|Tiga puluh orang pelajar melawat rumah warga emas.|1
كَيْفَ سَافَرَ الطُّلَّابُ إِلَى الدَّارِ؟|Bagaimanakah para pelajar pergi ke rumah itu?|بِالحَافِلَةِ|بِالقِطَارِ ; بِالطَّائِرَةِ|سَافَرَ الطُّلَّابُ إِلَى الدَّارِ بِالحَافِلَةِ.|Para pelajar pergi ke rumah itu dengan bas.|2
مَنِ اسْتَقْبَلَ الطُّلَّابَ؟|Siapakah yang menyambut para pelajar?|مُدِيرُ الدَّارِ|إِحْدَى الجَدَّاتِ ; مُدِيرُ المَدْرَسَةِ|اِسْتَقْبَلَ مُدِيرُ الدَّارِ الطُّلَّابَ.|Pengurus rumah itu menyambut para pelajar.|3
اُذْكُرِ اثْنَيْنِ مِنْ أَعْمَالِ الطُّلَّابِ فِي الدَّارِ.|Sebutkan dua kerja yang dibuat oleh pelajar di rumah itu.|تَنْظِيفُ الغُرَفِ وَطَبْخُ الطَّعَامِ|شِرَاءُ الهَدَايَا وَبَيْعُهَا ; إِصْلَاحُ الحَافِلَةِ وَغَسْلُهَا|مِنْ أَعْمَالِ الطُّلَّابِ فِي الدَّارِ تَنْظِيفُ الغُرَفِ وَطَبْخُ الطَّعَامِ.|Antara kerja pelajar di rumah itu ialah membersihkan bilik dan memasak makanan.|6
مَاذَا فَعَلَ الطُّلَّابُ بَعْدَ الغَدَاءِ؟|Apakah yang dibuat oleh pelajar selepas makan tengah hari?|جَلَسُوا مَعَ المُسِنِّينَ|رَجَعُوا إِلَى المَدْرَسَةِ ; نَامُوا فِي الحَدِيقَةِ|بَعْدَ الغَدَاءِ جَلَسَ الطُّلَّابُ مَعَ المُسِنِّينَ يَسْتَمِعُونَ إِلَى قِصَصِهِمْ.|Selepas makan tengah hari, para pelajar duduk bersama warga emas sambil mendengar cerita mereka.|7
إِلَامَ يَحْتَاجُ العَمَلُ التَّطَوُّعِيُّ؟|Kepada apakah kerja sukarela memerlukan?|إِلَى قَلْبٍ رَحِيمٍ|إِلَى مَالٍ كَثِيرٍ ; إِلَى سَيَّارَةٍ جَدِيدَةٍ|يَحْتَاجُ العَمَلُ التَّطَوُّعِيُّ إِلَى قَلْبٍ رَحِيمٍ.|Kerja sukarela memerlukan hati yang penyayang.|11`),
  sinonim: kata(`
العُطْلَةِ|cuti|الإِجَازَةِ|cuti
السَّعَادَةِ|kebahagiaan|السُّرُورِ|kegembiraan|الفَرَحِ
يَعُودُوا|mereka kembali|يَرْجِعُوا|mereka pulang`),
  antonim: kata(`
قَبْلَ|sebelum|بَعْدَ|selepas
كَثِيرٍ|banyak|قَلِيلٍ|sedikit
التَّعَبِ|keletihan|الرَّاحَةِ|kerehatan|النَّشَاطِ`),
  keluar: keluar(`
حَالًا|hal, iaitu keadaan semasa kerja dibuat|3|مُبْتَسِمًا|اليَوْمِيَّةَ ; مُدِيرُ
اسْمًا مُثَنًّى|kata nama yang bermaksud dua|1|مُعَلِّمَيْنِ|المُسِنِّينَ ; ثَلَاثُونَ
نَعْتًا|kata sifat|11|التَّطَوُّعِيَّ ; كَثِيرٍ ; رَحِيمٍ ; المَدْرَسِيَّةِ ; اليَوْمِيَّةَ ; أُخْرَى ; جَمِيلَةً|قَلْبٍ ; مَالٍ`),
  irab: irab(`
الغُرَفَ|6|مَفْعُولٌ بِهِ مَنْصُوبٌ|الفَتْحَةُ|Ia yang dibersihkan.
المُسِنِّينَ|7|مُضَافٌ إِلَيْهِ مَجْرُورٌ|اليَاءُ|Ia datang selepas مَعَ, dan ia jamak lelaki.`),
  baris: letak(`
يَسْتَمِعُونَ|7|Fi'il mudhari' bagi "mereka", jadi berakhir waw dan nun fathah.
التَّطَوُّعِيَّ|11|Sifat ini ikut العَمَلَ yang manshub sebagai isim أَنَّ.`),
  kata: baris(`
دَارُ المُسِنِّينَ|rumah warga emas
الحَافِلَةُ|bas
اِسْتَقْبَلَ|menyambut
بِجِدٍّ|dengan bersungguh-sungguh
الآخَرُونَ|yang lain
قِصَصٌ|cerita
أَحْفَادٌ|cucu-cucu
رَغْمَ|walaupun
بَلْ|bahkan, tetapi
قَلْبٌ رَحِيمٌ|hati yang penyayang
وَعَدَ|berjanji`),
}, {
  id: 'p4', tajuk: 'مُعَلِّمَتِي أَمِينَةُ', ms: 'Guru saya, Aminah', tema: 'sekolah', idea: 'i4',
  teks: teks(`
مَا زِلْتُ أَذْكُرُ الأُسْتَاذَةَ أَمِينَةَ، مُعَلِّمَةَ اللُّغَةِ العَرَبِيَّةِ فِي مَدْرَسَتِي.|Saya masih mengingati Ustazah Aminah, guru bahasa Arab di sekolah saya.
كُنْتُ طَالِبًا ضَعِيفًا فِي هَذِهِ المَادَّةِ، وَكُنْتُ أَخَافُ مِنَ الِامْتِحَانِ.|Dahulu saya pelajar yang lemah dalam mata pelajaran ini, dan saya takut akan peperiksaan.
لَمْ تَغْضَبْ مِنِّي يَوْمًا، بَلْ كَانَتْ تَجْلِسُ بِجَانِبِي وَتَشْرَحُ الدَّرْسَ مَرَّةً بَعْدَ مَرَّةٍ.|Dia tidak pernah memarahi saya. Dia duduk di sebelah saya dan menerangkan pelajaran berulang kali.
كَانَتْ تُحْضِرُ لَنَا صُوَرًا وَقِصَصًا قَصِيرَةً، فَأَصْبَحَ الدَّرْسُ مُمْتِعًا.|Dia membawakan kami gambar dan cerita pendek, lalu pelajaran menjadi seronok.

قَالَتْ لِي: "تَعَلَّمْ خَمْسَ كَلِمَاتٍ جَدِيدَةٍ كُلَّ يَوْمٍ، وَسَتَنْجَحُ."|Dia berkata kepada saya: "Pelajarilah lima perkataan baharu setiap hari, dan kamu akan berjaya."
عَمِلْتُ بِنَصِيحَتِهَا، فَكَتَبْتُ الكَلِمَاتِ فِي دَفْتَرٍ صَغِيرٍ وَحَفِظْتُهَا قَبْلَ النَّوْمِ.|Saya mengikut nasihatnya. Saya menulis perkataan itu dalam buku nota kecil dan menghafalnya sebelum tidur.
بَعْدَ سِتَّةِ أَشْهُرٍ أَصْبَحْتُ أَقْرَأُ النُّصُوصَ بِسُهُولَةٍ.|Selepas enam bulan, saya sudah boleh membaca petikan dengan mudah.
وَفِي آخِرِ السَّنَةِ حَصَلْتُ عَلَى نَتِيجَةٍ مُمْتَازَةٍ.|Pada akhir tahun, saya mendapat keputusan yang cemerlang.
فَرِحَ وَالِدَايَ بِنَجَاحِي، وَقَالَ أَبِي: "هَذَا بِفَضْلِ اللَّهِ ثُمَّ بِفَضْلِ مُعَلِّمَتِكَ."|Ibu bapa saya gembira dengan kejayaan saya, dan ayah saya berkata: "Ini dengan kurnia Allah, kemudian dengan jasa guru kamu."

أَنَا الآنَ مُتَرْجِمٌ فِي شَرِكَةٍ كَبِيرَةٍ، وَأَتَكَلَّمُ العَرَبِيَّةَ كُلَّ يَوْمٍ.|Sekarang saya seorang penterjemah di sebuah syarikat besar, dan saya bertutur dalam bahasa Arab setiap hari.
فِي يَوْمِ المُعَلِّمِ المَاضِي زُرْتُ أُسْتَاذَتِي وَشَكَرْتُهَا، فَبَكَتْ مِنَ الفَرَحِ.|Pada Hari Guru yang lalu, saya melawat guru saya dan berterima kasih kepadanya, lalu dia menangis kegembiraan.
إِنَّ المُعَلِّمَ المُخْلِصَ يُغَيِّرُ حَيَاةَ طُلَّابِهِ.|Sesungguhnya guru yang ikhlas mengubah kehidupan para pelajarnya.`),
  soal: soal(`
مَنِ الأُسْتَاذَةُ أَمِينَةُ؟|Siapakah Ustazah Aminah?|مُعَلِّمَةُ اللُّغَةِ العَرَبِيَّةِ|مُتَرْجِمَةٌ فِي شَرِكَةٍ ; طَالِبَةٌ ضَعِيفَةٌ|الأُسْتَاذَةُ أَمِينَةُ مُعَلِّمَةُ اللُّغَةِ العَرَبِيَّةِ فِي مَدْرَسَةِ الكَاتِبِ.|Ustazah Aminah ialah guru bahasa Arab di sekolah penulis.|1
مِمَّ كَانَ الكَاتِبُ يَخَافُ؟|Dari apakah penulis berasa takut dahulu?|مِنَ الِامْتِحَانِ|مِنَ المُعَلِّمَةِ ; مِنَ النَّوْمِ|كَانَ الكَاتِبُ يَخَافُ مِنَ الِامْتِحَانِ.|Dahulu penulis takut akan peperiksaan.|2
بِمَ نَصَحَتِ الأُسْتَاذَةُ الكَاتِبَ؟|Apakah nasihat Ustazah itu kepada penulis?|بِأَنْ يَتَعَلَّمَ خَمْسَ كَلِمَاتٍ كُلَّ يَوْمٍ|بِأَنْ يَنَامَ مُبَكِّرًا كُلَّ يَوْمٍ ; بِأَنْ يَعْمَلَ فِي شَرِكَةٍ كَبِيرَةٍ|نَصَحَتِ الأُسْتَاذَةُ الكَاتِبَ بِأَنْ يَتَعَلَّمَ خَمْسَ كَلِمَاتٍ جَدِيدَةٍ كُلَّ يَوْمٍ.|Ustazah itu menasihati penulis supaya mempelajari lima perkataan baharu setiap hari.|5
مَتَى حَفِظَ الكَاتِبُ الكَلِمَاتِ؟|Bilakah penulis menghafal perkataan itu?|قَبْلَ النَّوْمِ|بَعْدَ الغَدَاءِ ; فِي يَوْمِ المُعَلِّمِ|حَفِظَ الكَاتِبُ الكَلِمَاتِ قَبْلَ النَّوْمِ.|Penulis menghafal perkataan itu sebelum tidur.|6
مَا عَمَلُ الكَاتِبِ الآنَ؟|Apakah kerja penulis sekarang?|مُتَرْجِمٌ فِي شَرِكَةٍ|مُعَلِّمٌ فِي مَدْرَسَةٍ ; مُدِيرٌ فِي جَامِعَةٍ|الكَاتِبُ الآنَ مُتَرْجِمٌ فِي شَرِكَةٍ كَبِيرَةٍ.|Sekarang penulis ialah penterjemah di sebuah syarikat besar.|10
لِمَاذَا بَكَتِ الأُسْتَاذَةُ أَمِينَةُ؟|Mengapakah Ustazah Aminah menangis?|مِنَ الفَرَحِ لِأَنَّ الكَاتِبَ زَارَهَا وَشَكَرَهَا|مِنَ الحُزْنِ لِأَنَّ الكَاتِبَ لَمْ يَنْجَحْ ; مِنَ الغَضَبِ لِأَنَّ الكَاتِبَ تَأَخَّرَ|بَكَتِ الأُسْتَاذَةُ أَمِينَةُ مِنَ الفَرَحِ لِأَنَّ الكَاتِبَ زَارَهَا وَشَكَرَهَا.|Ustazah Aminah menangis kegembiraan kerana penulis melawat dan berterima kasih kepadanya.|11`),
  sinonim: kata(`
السَّنَةِ|tahun|العَامِ|tahun
الفَرَحِ|kegembiraan|السُّرُورِ|kegembiraan|السَّعَادَةِ
تَشْرَحُ|menerangkan|تُوَضِّحُ|menjelaskan|تُبَيِّنُ`),
  antonim: kata(`
ضَعِيفًا|lemah|قَوِيًّا|kuat|مُمْتَازًا ; مُتَفَوِّقًا
صَغِيرٍ|kecil|كَبِيرٍ|besar
آخِرِ|akhir|أَوَّلِ|awal|بِدَايَةِ`),
  keluar: keluar(`
اسْمَ إِنَّ|isim inna|12|المُعَلِّمَ|طُلَّابِهِ ; حَيَاةَ
فِعْلًا مُضَارِعًا مَجْزُومًا|fi'il mudhari' yang majzum|3|تَغْضَبْ|تَجْلِسُ ; تَشْرَحُ
فِعْلَ أَمْرٍ|fi'il suruhan|5|تَعَلَّمْ|قَالَتْ ; سَتَنْجَحُ`),
  irab: irab(`
النُّصُوصَ|7|مَفْعُولٌ بِهِ مَنْصُوبٌ|الفَتْحَةُ|Ia yang dibaca oleh penulis.
يُغَيِّرُ|12|فِعْلٌ مُضَارِعٌ مَرْفُوعٌ|الضَّمَّةُ|Tiada huruf nashab atau jazm di depannya.`),
  baris: letak(`
نَتِيجَةٍ|8|Selepas huruf jar عَلَى, jadi majrur. Tiada ال, jadi kasratain.
المُخْلِصَ|12|Sifat ini ikut المُعَلِّمَ yang manshub selepas إِنَّ.`),
  kata: baris(`
مَا زِلْتُ|saya masih
المَادَّةُ|mata pelajaran
بِجَانِبِي|di sebelah saya
مَرَّةً بَعْدَ مَرَّةٍ|berulang kali
نَصِيحَةٌ|nasihat
دَفْتَرٌ|buku nota
النُّصُوصُ|petikan-petikan
مُتَرْجِمٌ|penterjemah
بَكَتْ|dia menangis
يُغَيِّرُ|mengubah`),
}, {
  id: 'p5', tajuk: 'عِنْدَ الطَّبِيبِ', ms: 'Berjumpa doktor', tema: 'sihat', idea: 'i8',
  teks: teks(`
أَهْلًا يَا عَلِيُّ. مَاذَا بِكَ؟|Selamat datang, Ali. Apakah masalah kamu?|الطَّبِيبُ
أَشْعُرُ بِالتَّعَبِ دَائِمًا، وَلَا أَسْتَطِيعُ أَنْ أَجْرِيَ مَعَ أَصْدِقَائِي.|Saya sentiasa berasa letih, dan saya tidak mampu berlari bersama rakan-rakan saya.|عَلِيٌّ
مَاذَا تَأْكُلُ كُلَّ يَوْمٍ؟|Apakah yang kamu makan setiap hari?|الطَّبِيبُ
آكُلُ الوَجَبَاتِ السَّرِيعَةَ وَأَشْرَبُ العَصِيرَ الحُلْوَ، وَلَا أُحِبُّ الخَضْرَاوَاتِ.|Saya makan makanan segera dan minum jus manis, dan saya tidak suka sayur-sayuran.|عَلِيٌّ
وَمَتَى تَنَامُ؟|Bilakah pula kamu tidur?|الطَّبِيبُ
أَنَامُ فِي السَّاعَةِ الوَاحِدَةِ لَيْلًا، لِأَنَّنِي أَلْعَبُ بِالهَاتِفِ.|Saya tidur pada pukul satu pagi, kerana saya bermain telefon.|عَلِيٌّ
هَذِهِ هِيَ المُشْكِلَةُ. زَادَ وَزْنُكَ كَثِيرًا، وَالسُّمْنَةُ تُسَبِّبُ أَمْرَاضَ القَلْبِ.|Inilah masalahnya. Berat badan kamu banyak bertambah, dan kegemukan menyebabkan penyakit jantung.|الطَّبِيبُ
مَاذَا أَفْعَلُ يَا دُكْتُورُ؟ أُرِيدُ أَنْ أَكُونَ سَلِيمًا.|Apakah yang patut saya buat, doktor? Saya mahu menjadi sihat.|عَلِيٌّ
لَا تَخَفْ يَا عَلِيُّ، فَالعِلَاجُ سَهْلٌ إِذَا صَبَرْتَ.|Jangan takut, Ali. Rawatannya mudah jika kamu bersabar.|الطَّبِيبُ
أَوَّلًا، تَنَاوَلِ الفَوَاكِهَ وَالخَضْرَاوَاتِ فِي كُلِّ وَجْبَةٍ.|Pertama, ambillah buah-buahan dan sayur-sayuran dalam setiap hidangan.|الطَّبِيبُ
ثَانِيًا، اِمْشِ نِصْفَ سَاعَةٍ بَعْدَ العَصْرِ. ثَالِثًا، لَا تَنَمْ مُتَأَخِّرًا.|Kedua, berjalanlah setengah jam selepas Asar. Ketiga, jangan tidur lewat.|الطَّبِيبُ
وَهَلْ أَتْرُكُ الوَجَبَاتِ السَّرِيعَةَ كُلَّهَا؟|Adakah saya mesti meninggalkan semua makanan segera?|عَلِيٌّ
كُلْهَا مَرَّةً وَاحِدَةً فِي الشَّهْرِ فَقَطْ، وَاشْرَبِ المَاءَ بَدَلَ العَصِيرِ.|Makanlah sekali sebulan sahaja, dan minumlah air sebagai ganti jus.|الطَّبِيبُ
هَلْ أَحْتَاجُ إِلَى الدَّوَاءِ؟|Adakah saya memerlukan ubat?|عَلِيٌّ
لَا، أَنْتَ لَا تَحْتَاجُ إِلَى الدَّوَاءِ الآنَ. اِرْجِعْ إِلَيَّ بَعْدَ شَهْرَيْنِ.|Tidak, kamu tidak memerlukan ubat sekarang. Kembalilah kepada saya selepas dua bulan.|الطَّبِيبُ
شُكْرًا يَا دُكْتُورُ. سَأَعْمَلُ بِنَصِيحَتِكَ.|Terima kasih, doktor. Saya akan mengikut nasihat doktor.|عَلِيٌّ`),
  soal: soal(`
بِمَ يَشْعُرُ عَلِيٌّ دَائِمًا؟|Apakah yang sentiasa dirasai oleh Ali?|بِالتَّعَبِ|بِالجُوعِ ; بِالفَرَحِ|يَشْعُرُ عَلِيٌّ دَائِمًا بِالتَّعَبِ.|Ali sentiasa berasa letih.|2
مَاذَا يَأْكُلُ عَلِيٌّ كُلَّ يَوْمٍ؟|Apakah yang dimakan oleh Ali setiap hari?|الوَجَبَاتِ السَّرِيعَةَ|الفَوَاكِهَ وَالخَضْرَاوَاتِ ; السَّمَكَ وَالأَرُزَّ|يَأْكُلُ عَلِيٌّ الوَجَبَاتِ السَّرِيعَةَ كُلَّ يَوْمٍ.|Ali makan makanan segera setiap hari.|4
مَاذَا تُسَبِّبُ السُّمْنَةُ؟|Apakah yang disebabkan oleh kegemukan?|أَمْرَاضَ القَلْبِ|قُوَّةَ الجِسْمِ ; ضَعْفَ البَصَرِ|تُسَبِّبُ السُّمْنَةُ أَمْرَاضَ القَلْبِ.|Kegemukan menyebabkan penyakit jantung.|7
اُذْكُرِ اثْنَتَيْنِ مِنْ نَصَائِحِ الطَّبِيبِ لِعَلِيٍّ.|Sebutkan dua nasihat doktor kepada Ali.|تَنَاوُلُ الفَوَاكِهِ وَالمَشْيُ بَعْدَ العَصْرِ|شُرْبُ العَصِيرِ وَالنَّوْمُ مُتَأَخِّرًا ; تَرْكُ المَدْرَسَةِ وَاللَّعِبِ|مِنْ نَصَائِحِ الطَّبِيبِ لِعَلِيٍّ تَنَاوُلُ الفَوَاكِهِ وَالخَضْرَاوَاتِ وَالمَشْيُ نِصْفَ سَاعَةٍ بَعْدَ العَصْرِ.|Antara nasihat doktor kepada Ali ialah mengambil buah dan sayur serta berjalan setengah jam selepas Asar.|11
هَلْ يَحْتَاجُ عَلِيٌّ إِلَى الدَّوَاءِ الآنَ؟|Adakah Ali memerlukan ubat sekarang?|لَا، لَا يَحْتَاجُ إِلَى الدَّوَاءِ|نَعَمْ، يَحْتَاجُ إِلَى الدَّوَاءِ ; نَعَمْ، بَعْدَ كُلِّ وَجْبَةٍ|لَا، لَا يَحْتَاجُ عَلِيٌّ إِلَى الدَّوَاءِ الآنَ.|Tidak, Ali tidak memerlukan ubat sekarang.|15
مَتَى يَرْجِعُ عَلِيٌّ إِلَى الطَّبِيبِ؟|Bilakah Ali akan kembali kepada doktor?|بَعْدَ شَهْرَيْنِ|بَعْدَ أُسْبُوعٍ ; بَعْدَ سَنَةٍ|يَرْجِعُ عَلِيٌّ إِلَى الطَّبِيبِ بَعْدَ شَهْرَيْنِ.|Ali akan kembali kepada doktor selepas dua bulan.|15`),
  sinonim: kata(`
أَفْعَلُ|saya buat|أَعْمَلُ|saya buat|أَصْنَعُ
أَسْتَطِيعُ|saya mampu|أَقْدِرُ|saya mampu
سَلِيمًا|sihat|صَحِيحًا|sihat|مُعَافًى`),
  antonim: kata(`
زَادَ|bertambah|نَقَصَ|berkurang|قَلَّ
أُحِبُّ|saya suka|أَكْرَهُ|saya benci
مُتَأَخِّرًا|lewat|مُبَكِّرًا|awal`),
  keluar: keluar(`
فِعْلَ أَمْرٍ|fi'il suruhan|11|اِمْشِ ; تَنَاوَلِ ; اِرْجِعْ ; اشْرَبِ|تَنَمْ ; ثَانِيًا
فِعْلًا مُضَارِعًا مَنْصُوبًا|fi'il mudhari' yang manshub|8|أَكُونَ ; أَجْرِيَ|أُرِيدُ ; أَفْعَلُ
اسْمًا مُثَنًّى|kata nama yang bermaksud dua|15|شَهْرَيْنِ|الدَّوَاءِ ; الآنَ`),
  irab: irab(`
الخَضْرَاوَاتِ|4|مَفْعُولٌ بِهِ مَنْصُوبٌ|الكَسْرَةُ|Ia yang tidak disukai Ali. Jamak dengan alif dan ta manshub dengan kasrah.
القَلْبِ|7|مُضَافٌ إِلَيْهِ مَجْرُورٌ|الكَسْرَةُ|Penyakit bagi jantung: kata kedua dalam idhafah.`),
  baris: letak(`
المُشْكِلَةُ|7|Ia khabar dalam ayat هَذِهِ هِيَ, jadi marfu'.
الدَّوَاءِ|14|Selepas huruf jar إِلَى, jadi majrur.`),
  kata: baris(`
مَاذَا بِكَ؟|apakah masalah kamu?
الوَجَبَاتُ السَّرِيعَةُ|makanan segera
العَصِيرُ الحُلْوُ|jus manis
الخَضْرَاوَاتُ|sayur-sayuran
الوَزْنُ|berat badan
السُّمْنَةُ|kegemukan
تُسَبِّبُ|menyebabkan
سَلِيمٌ|sihat
نِصْفُ سَاعَةٍ|setengah jam
شَهْرَانِ|dua bulan`),
}, {
  id: 'p6', tajuk: 'اِخْتِيَارُ التَّخَصُّصِ فِي الجَامِعَةِ', ms: 'Memilih bidang pengajian di universiti', tema: 'kerjaya', idea: 'i1',
  teks: teks(`
بَعْدَ الِامْتِحَانِ يُفَكِّرُ كَثِيرٌ مِنَ الطُّلَّابِ فِي الدِّرَاسَةِ الجَامِعِيَّةِ.|Selepas peperiksaan, ramai pelajar memikirkan pengajian di universiti.
اِخْتِيَارُ التَّخَصُّصِ قَرَارٌ مُهِمٌّ، لِأَنَّهُ يُؤَثِّرُ فِي مُسْتَقْبَلِ الطَّالِبِ.|Memilih bidang pengajian ialah keputusan yang penting, kerana ia mempengaruhi masa depan pelajar.

عَلَى الطَّالِبِ أَنْ يَعْرِفَ مُيُولَهُ وَقُدُرَاتِهِ قَبْلَ التَّسْجِيلِ.|Pelajar mesti mengenali minat dan kebolehannya sebelum mendaftar.
فَالطَّالِبُ الَّذِي يُحِبُّ الأَرْقَامَ يَنْجَحُ فِي الهَنْدَسَةِ أَوِ المُحَاسَبَةِ.|Pelajar yang suka nombor berjaya dalam bidang kejuruteraan atau perakaunan.
وَالطَّالِبُ الَّذِي يُحِبُّ مُسَاعَدَةَ المَرْضَى يُنَاسِبُهُ الطِّبُّ أَوِ التَّمْرِيضُ.|Pelajar yang suka membantu pesakit pula sesuai dengan bidang perubatan atau kejururawatan.
وَعَلَيْهِ أَيْضًا أَنْ يَسْأَلَ مُعَلِّمِيهِ وَوَالِدَيْهِ، لِأَنَّ خِبْرَتَهُمْ أَوْسَعُ مِنْ خِبْرَتِهِ.|Dia juga mesti bertanya kepada guru-guru dan ibu bapanya, kerana pengalaman mereka lebih luas daripada pengalamannya.
وَيُمْكِنُهُ أَنْ يَزُورَ الجَامِعَةَ فِي اليَوْمِ المَفْتُوحِ لِيَرَى القَاعَاتِ وَالمُخْتَبَرَاتِ بِنَفْسِهِ.|Dia juga boleh melawat universiti pada hari terbuka untuk melihat sendiri dewan dan makmalnya.

لَا يَنْبَغِي أَنْ يَخْتَارَ الطَّالِبُ تَخَصُّصًا لِأَنَّ صَدِيقَهُ اخْتَارَهُ.|Pelajar tidak sepatutnya memilih sesuatu bidang hanya kerana kawannya memilih bidang itu.
بَعْضُ الطُّلَّابِ تَرَكُوا الجَامِعَةَ فِي السَّنَةِ الأُولَى، لِأَنَّهُمْ لَمْ يُحِبُّوا دِرَاسَتَهُمْ.|Sebahagian pelajar meninggalkan universiti pada tahun pertama, kerana mereka tidak menyukai pengajian mereka.
خَسِرُوا الوَقْتَ وَالمَالَ، ثُمَّ بَدَؤُوا مِنْ جَدِيدٍ فِي تَخَصُّصٍ آخَرَ.|Mereka kerugian masa dan wang, kemudian bermula semula dalam bidang yang lain.
كُلُّ دِرَاسَةٍ تَحْتَاجُ إِلَى صَبْرٍ وَاجْتِهَادٍ، وَلَا يَصْبِرُ الإِنْسَانُ عَلَى مَا لَا يُحِبُّ.|Setiap pengajian memerlukan kesabaran dan kesungguhan, dan manusia sukar bersabar dengan perkara yang tidak disukainya.
مَنْ أَحَبَّ عَمَلَهُ أَتْقَنَهُ، وَمَنْ أَتْقَنَ عَمَلَهُ نَجَحَ فِي حَيَاتِهِ.|Sesiapa yang menyukai kerjanya akan melakukannya dengan baik, dan sesiapa yang melakukan kerjanya dengan baik akan berjaya dalam hidupnya.`),
  soal: soal(`
مَتَى يُفَكِّرُ الطُّلَّابُ فِي الدِّرَاسَةِ الجَامِعِيَّةِ؟|Bilakah pelajar memikirkan pengajian di universiti?|بَعْدَ الِامْتِحَانِ|فِي السَّنَةِ الأُولَى ; قَبْلَ النَّوْمِ|يُفَكِّرُ الطُّلَّابُ فِي الدِّرَاسَةِ الجَامِعِيَّةِ بَعْدَ الِامْتِحَانِ.|Para pelajar memikirkan pengajian di universiti selepas peperiksaan.|1
لِمَاذَا يَكُونُ اخْتِيَارُ التَّخَصُّصِ قَرَارًا مُهِمًّا؟|Mengapakah memilih bidang pengajian satu keputusan yang penting?|لِأَنَّهُ يُؤَثِّرُ فِي مُسْتَقْبَلِ الطَّالِبِ|لِأَنَّ الجَامِعَةَ بَعِيدَةٌ ; لِأَنَّ التَّسْجِيلَ صَعْبٌ|اِخْتِيَارُ التَّخَصُّصِ قَرَارٌ مُهِمٌّ لِأَنَّهُ يُؤَثِّرُ فِي مُسْتَقْبَلِ الطَّالِبِ.|Memilih bidang pengajian ialah keputusan yang penting kerana ia mempengaruhi masa depan pelajar.|2
مَاذَا يَجِبُ أَنْ يَعْرِفَ الطَّالِبُ قَبْلَ التَّسْجِيلِ؟|Apakah yang mesti diketahui oleh pelajar sebelum mendaftar?|مُيُولَهُ وَقُدُرَاتِهِ|أَسْمَاءَ أَصْدِقَائِهِ ; ثَمَنَ الكُتُبِ|يَجِبُ أَنْ يَعْرِفَ الطَّالِبُ مُيُولَهُ وَقُدُرَاتِهِ قَبْلَ التَّسْجِيلِ.|Pelajar mesti mengetahui minat dan kebolehannya sebelum mendaftar.|3
فِيمَ يَنْجَحُ الطَّالِبُ الَّذِي يُحِبُّ الأَرْقَامَ؟|Dalam bidang apakah pelajar yang suka nombor berjaya?|فِي الهَنْدَسَةِ أَوِ المُحَاسَبَةِ|فِي الطِّبِّ أَوِ التَّمْرِيضِ ; فِي التَّرْجَمَةِ أَوِ التَّعْلِيمِ|يَنْجَحُ الطَّالِبُ الَّذِي يُحِبُّ الأَرْقَامَ فِي الهَنْدَسَةِ أَوِ المُحَاسَبَةِ.|Pelajar yang suka nombor berjaya dalam bidang kejuruteraan atau perakaunan.|4
مَنِ الَّذِينَ يَسْأَلُهُمُ الطَّالِبُ قَبْلَ اخْتِيَارِ التَّخَصُّصِ؟|Siapakah yang ditanya oleh pelajar sebelum memilih bidang?|مُعَلِّمِيهِ وَوَالِدَيْهِ|المَرْضَى وَالأَطِبَّاءَ ; أَصْدِقَاءَهُ فَقَطْ|يَسْأَلُ الطَّالِبُ مُعَلِّمِيهِ وَوَالِدَيْهِ قَبْلَ اخْتِيَارِ التَّخَصُّصِ.|Pelajar bertanya kepada guru-guru dan ibu bapanya sebelum memilih bidang.|6
لِمَاذَا تَرَكَ بَعْضُ الطُّلَّابِ الجَامِعَةَ؟|Mengapakah sebahagian pelajar meninggalkan universiti?|لِأَنَّهُمْ لَمْ يُحِبُّوا دِرَاسَتَهُمْ|لِأَنَّهُمْ نَجَحُوا فِي حَيَاتِهِمْ ; لِأَنَّهُمْ خَافُوا مِنَ المُعَلِّمِينَ|تَرَكَ بَعْضُ الطُّلَّابِ الجَامِعَةَ لِأَنَّهُمْ لَمْ يُحِبُّوا دِرَاسَتَهُمْ.|Sebahagian pelajar meninggalkan universiti kerana mereka tidak menyukai pengajian mereka.|9`),
  sinonim: kata(`
مُهِمٌّ|penting|ضَرُورِيٌّ|penting, perlu
مُسَاعَدَةَ|membantu|مُعَاوَنَةَ|membantu|إِعَانَةَ
السَّنَةِ|tahun|العَامِ|tahun`),
  antonim: kata(`
يُحِبُّ|suka|يَكْرَهُ|benci|يُبْغِضُ
نَجَحَ|berjaya|فَشِلَ|gagal|رَسَبَ
الأُولَى|pertama|الأَخِيرَةِ|terakhir`),
  keluar: keluar(`
اسْمَ تَفْضِيلٍ|kata perbandingan "lebih"|6|أَوْسَعُ|خِبْرَتَهُمْ ; أَيْضًا
مَصْدَرًا عَلَى وَزْنِ افْتِعَال|masdar ikut wazan اِفْتِعَال|2|اِخْتِيَارُ ; الِامْتِحَانِ|التَّخَصُّصِ ; مُسْتَقْبَلِ
مُضَافًا وَمُضَافًا إِلَيْهِ|mudhaf dan mudhaf ilaih|2|مُسْتَقْبَلِ الطَّالِبِ ; اِخْتِيَارُ التَّخَصُّصِ|قَرَارٌ مُهِمٌّ ; يُؤَثِّرُ فِي`),
  irab: irab(`
قَرَارٌ|2|خَبَرٌ مَرْفُوعٌ|الضَّمَّةُ|Ia bercerita tentang mubtada' اِخْتِيَارُ التَّخَصُّصِ.
الطَّالِبُ|8|فَاعِلٌ مَرْفُوعٌ|الضَّمَّةُ|Ia yang memilih, selepas fi'il يَخْتَارَ.`),
  baris: letak(`
يُؤَثِّرُ|2|Mudhari' tanpa huruf nashab atau jazm, jadi marfu'.
التَّسْجِيلِ|3|Selepas zharaf قَبْلَ, jadi mudhaf ilaih yang majrur.`),
  kata: baris(`
يُفَكِّرُ فِي|memikirkan
التَّخَصُّصُ|bidang pengajian
قَرَارٌ|keputusan
يُؤَثِّرُ فِي|mempengaruhi
مُيُولٌ|minat
قُدُرَاتٌ|kebolehan
التَّسْجِيلُ|pendaftaran
الهَنْدَسَةُ|kejuruteraan
المُحَاسَبَةُ|perakaunan
التَّمْرِيضُ|kejururawatan
أَتْقَنَ|melakukan dengan baik`),
}, {
  id: 'p7', tajuk: 'التَّسَوُّقُ عَبْرَ الإِنْتَرْنِت', ms: 'Membeli-belah dalam talian', tema: 'teknologi', idea: 'i2',
  teks: teks(`
اِنْتَشَرَ التَّسَوُّقُ عَبْرَ الإِنْتَرْنِت بَيْنَ النَّاسِ فِي السَّنَوَاتِ الأَخِيرَةِ.|Membeli-belah melalui internet semakin meluas dalam kalangan orang ramai sejak beberapa tahun kebelakangan ini.
يُفَضِّلُهُ المَشْغُولُونَ لِأَنَّهُ يُوَفِّرُ الوَقْتَ وَالجُهْدَ.|Orang yang sibuk lebih suka cara ini kerana ia menjimatkan masa dan tenaga.
يَشْتَرُونَ المَلَابِسَ وَالكُتُبَ وَالطَّعَامَ فِي أَيِّ وَقْتٍ يُرِيدُونَ.|Mereka membeli pakaian, buku dan makanan pada bila-bila masa yang mereka mahu.
يَخْتَارُ المُشْتَرِي البِضَاعَةَ مِنَ الشَّاشَةِ، وَيَدْفَعُ الثَّمَنَ، ثُمَّ تَصِلُ إِلَى بَابِ بَيْتِهِ.|Pembeli memilih barang daripada skrin dan membayar harganya, kemudian barang itu tiba di pintu rumahnya.
وَالأَسْعَارُ فِي الإِنْتَرْنِت أَقَلُّ أَحْيَانًا مِنْ أَسْعَارِ السُّوقِ.|Harga di internet kadang-kadang lebih rendah daripada harga di pasar.

وَلَكِنَّ المُشْتَرِيَ قَدْ يَقَعُ فِي مُشْكِلَاتٍ.|Tetapi pembeli mungkin menghadapi masalah.
اِشْتَرَى خَالِدٌ هَاتِفًا رَخِيصًا مِنْ مَوْقِعٍ مَجْهُولٍ، فَوَصَلَهُ حَجَرٌ بَدَلَ الهَاتِفِ!|Khalid membeli telefon yang murah dari laman yang tidak dikenali, lalu yang sampai kepadanya ialah batu, bukan telefon!
كَتَبَ خَالِدٌ إِلَى البَائِعِ مَرَّاتٍ كَثِيرَةً، وَلَكِنَّهُ لَمْ يُجِبْ.|Khalid menulis kepada penjual itu berkali-kali, tetapi dia tidak menjawab.
لَمْ يَسْتَطِعْ خَالِدٌ أَنْ يَسْتَرِدَّ مَالَهُ، فَحَزِنَ حُزْنًا شَدِيدًا.|Khalid tidak dapat memperoleh semula wangnya, lalu dia amat sedih.

لِذَلِكَ يَنْصَحُ الخُبَرَاءُ المُسْتَهْلِكِينَ بِثَلَاثَةِ أُمُورٍ.|Oleh sebab itu, para pakar menasihati pengguna dengan tiga perkara.
أَوَّلُهَا قِرَاءَةُ آرَاءِ المُشْتَرِينَ السَّابِقِينَ، وَثَانِيهَا الشِّرَاءُ مِنْ مَوْقِعٍ مَعْرُوفٍ.|Pertama, membaca pendapat pembeli yang terdahulu. Kedua, membeli dari laman yang dikenali.
وَثَالِثُهَا أَلَّا يُرْسِلَ المُشْتَرِي كَلِمَةَ السِّرِّ إِلَى أَحَدٍ.|Ketiga, pembeli tidak menghantar kata laluan kepada sesiapa.
فَالمُسْتَهْلِكُ الذَّكِيُّ يُفَكِّرُ قَبْلَ أَنْ يَدْفَعَ، وَلَا يَثِقُ بِكُلِّ إِعْلَانٍ يَرَاهُ.|Pengguna yang bijak berfikir sebelum membayar, dan tidak mempercayai setiap iklan yang dilihatnya.`),
  soal: soal(`
لِمَاذَا يُفَضِّلُ المَشْغُولُونَ التَّسَوُّقَ عَبْرَ الإِنْتَرْنِت؟|Mengapakah orang yang sibuk lebih suka membeli-belah melalui internet?|لِأَنَّهُ يُوَفِّرُ الوَقْتَ وَالجُهْدَ|لِأَنَّ البِضَاعَةَ أَغْلَى ; لِأَنَّهُمْ يُحِبُّونَ السُّوقَ|يُفَضِّلُ المَشْغُولُونَ التَّسَوُّقَ عَبْرَ الإِنْتَرْنِت لِأَنَّهُ يُوَفِّرُ الوَقْتَ وَالجُهْدَ.|Orang yang sibuk lebih suka membeli-belah melalui internet kerana ia menjimatkan masa dan tenaga.|2
إِلَى أَيْنَ تَصِلُ البِضَاعَةُ؟|Ke manakah barang itu tiba?|إِلَى بَابِ بَيْتِ المُشْتَرِي|إِلَى السُّوقِ القَرِيبِ ; إِلَى مَكْتَبِ الخُبَرَاءِ|تَصِلُ البِضَاعَةُ إِلَى بَابِ بَيْتِ المُشْتَرِي.|Barang itu tiba di pintu rumah pembeli.|4
مَاذَا اشْتَرَى خَالِدٌ؟|Apakah yang dibeli oleh Khalid?|هَاتِفًا رَخِيصًا|حَجَرًا كَبِيرًا ; حَاسُوبًا جَدِيدًا|اِشْتَرَى خَالِدٌ هَاتِفًا رَخِيصًا مِنْ مَوْقِعٍ مَجْهُولٍ.|Khalid membeli telefon yang murah dari laman yang tidak dikenali.|7
لِمَاذَا حَزِنَ خَالِدٌ؟|Mengapakah Khalid sedih?|لِأَنَّهُ لَمْ يَسْتَطِعْ أَنْ يَسْتَرِدَّ مَالَهُ|لِأَنَّ الهَاتِفَ كَانَ غَالِيًا ; لِأَنَّهُ نَسِيَ كَلِمَةَ السِّرِّ|حَزِنَ خَالِدٌ لِأَنَّهُ لَمْ يَسْتَطِعْ أَنْ يَسْتَرِدَّ مَالَهُ.|Khalid sedih kerana dia tidak dapat memperoleh semula wangnya.|9
مَنْ يَنْصَحُ المُسْتَهْلِكِينَ؟|Siapakah yang menasihati pengguna?|الخُبَرَاءُ|المَشْغُولُونَ ; خَالِدٌ|يَنْصَحُ الخُبَرَاءُ المُسْتَهْلِكِينَ.|Para pakar menasihati pengguna.|10
اُذْكُرِ اثْنَتَيْنِ مِنْ نَصَائِحِ الخُبَرَاءِ.|Sebutkan dua nasihat pakar.|قِرَاءَةُ آرَاءِ المُشْتَرِينَ وَالشِّرَاءُ مِنْ مَوْقِعٍ مَعْرُوفٍ|دَفْعُ الثَّمَنِ مَرَّتَيْنِ وَشِرَاءُ الرَّخِيصِ ; الشِّرَاءُ لَيْلًا وَتَرْكُ السُّوقِ|مِنْ نَصَائِحِ الخُبَرَاءِ قِرَاءَةُ آرَاءِ المُشْتَرِينَ السَّابِقِينَ وَالشِّرَاءُ مِنْ مَوْقِعٍ مَعْرُوفٍ.|Antara nasihat pakar ialah membaca pendapat pembeli yang terdahulu dan membeli dari laman yang dikenali.|11`),
  sinonim: kata(`
الثَّمَنَ|harga|السِّعْرَ|harga
البِضَاعَةَ|barang|السِّلْعَةَ|barang
النَّاسِ|orang ramai|البَشَرِ|manusia`),
  antonim: kata(`
رَخِيصًا|murah|غَالِيًا|mahal
الشِّرَاءُ|membeli|البَيْعُ|menjual
مَجْهُولٍ|tidak dikenali|مَعْرُوفٍ|dikenali|مَشْهُورٍ`),
  keluar: keluar(`
اسْمَ مَفْعُولٍ|isim maf'ul|7|مَجْهُولٍ ; المَشْغُولُونَ ; مَعْرُوفٍ|حَجَرٌ ; رَخِيصًا
اسْمَ فَاعِلٍ عَلَى وَزْنِ مُسْتَفْعِل|isim fa'il ikut wazan مُسْتَفْعِل|10|المُسْتَهْلِكِينَ|الخُبَرَاءُ ; أُمُورٍ
فِعْلًا مُضَارِعًا مَجْزُومًا|fi'il mudhari' yang majzum|9|يَسْتَطِعْ ; يُجِبْ|يَسْتَرِدَّ ; حَزِنَ`),
  irab: irab(`
الوَقْتَ|2|مَفْعُولٌ بِهِ مَنْصُوبٌ|الفَتْحَةُ|Ia yang dijimatkan.
يَخْتَارُ|4|فِعْلٌ مُضَارِعٌ مَرْفُوعٌ|الضَّمَّةُ|Tiada huruf nashab atau jazm di depannya.`),
  baris: letak(`
التَّسَوُّقُ|1|Ia fa'il bagi اِنْتَشَرَ, jadi marfu'.
الخُبَرَاءُ|10|Ia fa'il bagi يَنْصَحُ, jadi marfu'.`),
  kata: baris(`
اِنْتَشَرَ|meluas, tersebar
التَّسَوُّقُ|membeli-belah
يُفَضِّلُ|lebih suka
يُوَفِّرُ|menjimatkan
الجُهْدُ|tenaga, usaha
البِضَاعَةُ|barang
مَجْهُولٌ|tidak dikenali
حَجَرٌ|batu
يَسْتَرِدُّ|mendapatkan semula
الخُبَرَاءُ|para pakar
آرَاءٌ|pendapat
كَلِمَةُ السِّرِّ|kata laluan`),
}, {
  id: 'p8', tajuk: 'جَزِيرَةٌ بِلَا قُمَامَةٍ', ms: 'Pulau tanpa sampah', tema: 'alam', idea: 'i3',
  teks: teks(`
كَانَتْ جَزِيرَةُ الوَرْدِ جَزِيرَةً جَمِيلَةً يَزُورُهَا السُّيَّاحُ كُلَّ عَامٍ.|Pulau al-Ward dahulu sebuah pulau yang cantik dan dilawati pelancong setiap tahun.
كَانَ مَاءُ البَحْرِ أَزْرَقَ صَافِيًا، وَكَانَتِ الأَسْمَاكُ المُلَوَّنَةُ كَثِيرَةً.|Air lautnya biru dan jernih, dan ikan yang berwarna-warni sangat banyak.
وَلَكِنَّ شَاطِئَهَا أَصْبَحَ وَسِخًا، لِأَنَّ بَعْضَ الزُّوَّارِ يَرْمُونَ القُمَامَةَ فِيهِ.|Tetapi pantainya menjadi kotor, kerana sebahagian pelawat membuang sampah di situ.
مَاتَتِ الأَسْمَاكُ، وَقَلَّ عَدَدُ السُّيَّاحِ، وَخَسِرَ التُّجَّارُ أَمْوَالَهُمْ.|Ikan-ikan mati, bilangan pelancong berkurang, dan para peniaga kerugian.
أَغْلَقَ كَثِيرٌ مِنَ التُّجَّارِ دَكَاكِينَهُمْ، وَسَافَرَ الشَّبَابُ إِلَى المَدِينَةِ لِلعَمَلِ.|Ramai peniaga menutup kedai mereka, dan golongan muda pergi ke bandar untuk bekerja.

اِجْتَمَعَ أَهْلُ الجَزِيرَةِ فِي المَسْجِدِ، وَقَرَّرُوا أَنْ يُنَظِّفُوا الشَّاطِئَ مَعًا.|Penduduk pulau itu berkumpul di masjid, dan membuat keputusan untuk membersihkan pantai bersama-sama.
خَرَجَ الرِّجَالُ وَالنِّسَاءُ وَالأَطْفَالُ كُلَّ يَوْمِ جُمُعَةٍ لِجَمْعِ القُمَامَةِ.|Kaum lelaki, perempuan dan kanak-kanak keluar setiap hari Jumaat untuk mengutip sampah.
وَوَضَعَتِ الحُكُومَةُ سِلَالًا كَبِيرَةً، وَفَرَضَتْ غَرَامَةً عَلَى مَنْ يَرْمِي القُمَامَةَ.|Kerajaan pula meletakkan tong yang besar, dan mengenakan denda kepada sesiapa yang membuang sampah.
وَعَلَّمَتِ المَدْرَسَةُ الأَطْفَالَ كَيْفَ يَصْنَعُونَ أَشْيَاءَ مُفِيدَةً مِنَ الزُّجَاجَاتِ القَدِيمَةِ.|Sekolah pula mengajar kanak-kanak cara membuat barang yang berguna daripada botol lama.

بَعْدَ سَنَةٍ وَاحِدَةٍ أَصْبَحَ الشَّاطِئُ نَظِيفًا، وَرَجَعَ السُّيَّاحُ إِلَى الجَزِيرَةِ.|Selepas setahun, pantai itu menjadi bersih, dan para pelancong kembali ke pulau itu.
وَأَصْبَحَتِ الجَزِيرَةُ مِثَالًا لِلقُرَى الأُخْرَى.|Pulau itu menjadi contoh kepada kampung-kampung yang lain.
قَالَ رَئِيسُ الجَزِيرَةِ: "البِيئَةُ أَمَانَةٌ فِي أَيْدِينَا، فَلْنُحَافِظْ عَلَيْهَا."|Ketua pulau itu berkata: "Alam sekitar ialah amanah di tangan kita, maka marilah kita menjaganya."`),
  soal: soal(`
كَيْفَ كَانَتِ الجَزِيرَةُ قَدِيمًا؟|Bagaimanakah keadaan pulau itu dahulu?|كَانَتْ جَمِيلَةً|كَانَتْ وَسِخَةً ; كَانَتْ بِلَا مَاءٍ|كَانَتِ الجَزِيرَةُ جَمِيلَةً يَزُورُهَا السُّيَّاحُ كُلَّ عَامٍ.|Pulau itu dahulu cantik dan dilawati pelancong setiap tahun.|1
لِمَاذَا أَصْبَحَ الشَّاطِئُ وَسِخًا؟|Mengapakah pantai itu menjadi kotor?|لِأَنَّ بَعْضَ الزُّوَّارِ يَرْمُونَ القُمَامَةَ فِيهِ|لِأَنَّ الأَسْمَاكَ كَثِيرَةٌ ; لِأَنَّ الحُكُومَةَ فَرَضَتْ غَرَامَةً|أَصْبَحَ الشَّاطِئُ وَسِخًا لِأَنَّ بَعْضَ الزُّوَّارِ يَرْمُونَ القُمَامَةَ فِيهِ.|Pantai itu menjadi kotor kerana sebahagian pelawat membuang sampah di situ.|3
أَيْنَ اجْتَمَعَ أَهْلُ الجَزِيرَةِ؟|Di manakah penduduk pulau itu berkumpul?|فِي المَسْجِدِ|عَلَى الشَّاطِئِ ; فِي المَدْرَسَةِ|اِجْتَمَعَ أَهْلُ الجَزِيرَةِ فِي المَسْجِدِ.|Penduduk pulau itu berkumpul di masjid.|6
مَتَى خَرَجَ أَهْلُ الجَزِيرَةِ لِجَمْعِ القُمَامَةِ؟|Bilakah penduduk pulau itu keluar untuk mengutip sampah?|كُلَّ يَوْمِ جُمُعَةٍ|كُلَّ يَوْمِ أَحَدٍ ; كُلَّ سَنَةٍ|خَرَجَ أَهْلُ الجَزِيرَةِ لِجَمْعِ القُمَامَةِ كُلَّ يَوْمِ جُمُعَةٍ.|Penduduk pulau itu keluar untuk mengutip sampah setiap hari Jumaat.|7
مَاذَا فَعَلَتِ الحُكُومَةُ؟|Apakah yang dilakukan oleh kerajaan?|وَضَعَتْ سِلَالًا كَبِيرَةً وَفَرَضَتْ غَرَامَةً|بَنَتْ مَسْجِدًا جَدِيدًا ; بَاعَتِ الأَسْمَاكَ لِلتُّجَّارِ|وَضَعَتِ الحُكُومَةُ سِلَالًا كَبِيرَةً وَفَرَضَتْ غَرَامَةً عَلَى مَنْ يَرْمِي القُمَامَةَ.|Kerajaan meletakkan tong yang besar dan mengenakan denda kepada sesiapa yang membuang sampah.|8
مَنْ رَجَعَ إِلَى الجَزِيرَةِ بَعْدَ سَنَةٍ؟|Siapakah yang kembali ke pulau itu selepas setahun?|السُّيَّاحُ|التُّجَّارُ ; رَئِيسُ الجَزِيرَةِ|رَجَعَ السُّيَّاحُ إِلَى الجَزِيرَةِ بَعْدَ سَنَةٍ.|Para pelancong kembali ke pulau itu selepas setahun.|10`),
  sinonim: kata(`
عَامٍ|tahun|سَنَةٍ|tahun
أَهْلُ|penduduk|سُكَّانُ|penduduk
رَجَعَ|kembali|عَادَ|kembali`),
  antonim: kata(`
وَسِخًا|kotor|نَظِيفًا|bersih
قَلَّ|berkurang|كَثُرَ|menjadi banyak|زَادَ ; اِزْدَادَ
خَسِرَ|rugi|رَبِحَ|untung`),
  keluar: keluar(`
خَبَرَ أَصْبَحَ|khabar ashbaha|3|وَسِخًا ; نَظِيفًا ; مِثَالًا|القُمَامَةَ ; بَعْضَ
مُضَافًا وَمُضَافًا إِلَيْهِ|mudhaf dan mudhaf ilaih|6|أَهْلُ الجَزِيرَةِ ; جَزِيرَةُ الوَرْدِ ; رَئِيسُ الجَزِيرَةِ ; عَدَدُ السُّيَّاحِ|الشَّاطِئَ مَعًا ; فِي المَسْجِدِ
نَعْتًا|kata sifat|8|كَبِيرَةً ; جَمِيلَةً ; وَاحِدَةٍ ; المُلَوَّنَةُ ; مُفِيدَةً ; القَدِيمَةِ ; الأُخْرَى|سِلَالًا ; غَرَامَةً`),
  irab: irab(`
يُنَظِّفُوا|6|فِعْلٌ مُضَارِعٌ مَنْصُوبٌ|حَذْفُ النُّونِ|Ada أَنْ di depannya, dan pembuatnya "mereka".
السُّيَّاحُ|10|فَاعِلٌ مَرْفُوعٌ|الضَّمَّةُ|Mereka yang kembali, selepas fi'il رَجَعَ.`),
  baris: letak(`
الأَسْمَاكُ|4|Ia fa'il bagi مَاتَتْ, jadi marfu'.
الحُكُومَةُ|8|Ia fa'il bagi وَضَعَتْ, jadi marfu'.`),
  kata: baris(`
السُّيَّاحُ|para pelancong
الشَّاطِئُ|pantai
وَسِخٌ|kotor
يَرْمُونَ|mereka membuang
القُمَامَةُ|sampah
قَلَّ|berkurang
خَسِرَ|rugi
قَرَّرَ|membuat keputusan
سِلَالٌ|bakul, tong sampah
فَرَضَتْ غَرَامَةً|mengenakan denda
أَمَانَةٌ|amanah`),
}];

// ---------- petikan pendek untuk mencari idea utama ----------
// Setiap idea: ayat idea | terjemahan | ayat huraian | terjemahan
const idea = t => baris(t).map(([a, m, h, mh]) => ({ a, m, h, mh }));
export const IDEA = [{
  id: 'i1', tanya: 'فَوَائِدِ الرِّيَاضَةِ', ms: 'faedah sukan', buka: ['الرِّيَاضَةُ نَشَاطٌ يُحِبُّهُ الكِبَارُ وَالصِّغَارُ.', 'Sukan ialah aktiviti yang disukai oleh orang dewasa dan kanak-kanak.'],
  isi: idea(`
الرِّيَاضَةُ تُقَوِّي الجِسْمَ وَتَحْمِيهِ مِنَ الأَمْرَاضِ.|Sukan menguatkan badan dan melindunginya daripada penyakit.|فَالَّذِي يَجْرِي كُلَّ صَبَاحٍ لَا يَتْعَبُ بِسُرْعَةٍ.|Orang yang berlari setiap pagi tidak cepat letih.
الرِّيَاضَةُ تُنَشِّطُ العَقْلَ.|Sukan mencergaskan akal.|فَالطَّالِبُ يَرْجِعُ إِلَى دُرُوسِهِ بَعْدَ اللَّعِبِ وَهُوَ مُسْتَعِدٌّ لِلفَهْمِ.|Pelajar kembali kepada pelajarannya selepas bermain dalam keadaan bersedia untuk faham.
الرِّيَاضَةُ تُعَلِّمُ الإِنْسَانَ التَّعَاوُنَ.|Sukan mengajar manusia bekerjasama.|فَلَاعِبُ كُرَةِ القَدَمِ لَا يَفُوزُ وَحْدَهُ.|Pemain bola sepak tidak menang seorang diri.`),
}, {
  id: 'i2', tanya: 'أَهَمِّيَّةِ العَمَلِ التَّطَوُّعِيِّ', ms: 'kepentingan kerja sukarela', buka: ['يُشَارِكُ كَثِيرٌ مِنَ الشَّبَابِ فِي العَمَلِ التَّطَوُّعِيِّ اليَوْمَ.', 'Ramai anak muda menyertai kerja sukarela hari ini.'],
  isi: idea(`
العَمَلُ التَّطَوُّعِيُّ يُسَاعِدُ المُحْتَاجِينَ.|Kerja sukarela membantu orang yang memerlukan.|فَضَحَايَا الفَيَضَانِ يَحْصُلُونَ عَلَى الطَّعَامِ وَالمَلَابِسِ.|Mangsa banjir mendapat makanan dan pakaian.
العَمَلُ التَّطَوُّعِيُّ يَغْرِسُ الأَخْلَاقَ الكَرِيمَةَ فِي نُفُوسِ الشَّبَابِ.|Kerja sukarela menanam akhlak mulia dalam jiwa anak muda.|فَهُمْ يَصْبِرُونَ عَلَى الحَرِّ وَالتَّعَبِ وَلَا يَطْلُبُونَ أَجْرًا.|Mereka sabar menahan panas dan letih, dan tidak meminta upah.
العَمَلُ التَّطَوُّعِيُّ يُقَوِّي العَلَاقَاتِ بَيْنَ أَفْرَادِ المُجْتَمَعِ.|Kerja sukarela menguatkan hubungan antara anggota masyarakat.|فَالجِيرَانُ يَتَعَارَفُونَ عِنْدَ تَنْظِيفِ القَرْيَةِ مَعًا.|Jiran-jiran saling mengenali ketika membersihkan kampung bersama-sama.`),
}, {
  id: 'i3', tanya: 'طُرُقِ المُحَافَظَةِ عَلَى الصِّحَّةِ', ms: 'cara menjaga kesihatan', buka: ['الصِّحَّةُ نِعْمَةٌ لَا يَعْرِفُ قِيمَتَهَا إِلَّا المَرِيضُ.', 'Kesihatan ialah nikmat yang nilainya hanya diketahui oleh orang sakit.'],
  isi: idea(`
يَجِبُ عَلَيْنَا أَنْ نَتَنَاوَلَ غِذَاءً مُتَوَازِنًا.|Kita mesti mengambil makanan yang seimbang.|فَالطَّبَقُ الجَيِّدُ فِيهِ خَضْرَاوَاتٌ وَفَوَاكِهُ وَسَمَكٌ.|Pinggan yang baik mengandungi sayur, buah dan ikan.
يَجِبُ عَلَيْنَا أَنْ نَنَامَ نَوْمًا كَافِيًا.|Kita mesti tidur secukupnya.|فَالشَّابُّ يَحْتَاجُ إِلَى ثَمَانِي سَاعَاتٍ كُلَّ لَيْلَةٍ.|Anak muda memerlukan lapan jam setiap malam.
يَجِبُ عَلَيْنَا أَنْ نَبْتَعِدَ عَنِ التَّدْخِينِ.|Kita mesti menjauhi rokok.|فَدُخَانُ السَّجَائِرِ يَضُرُّ المُدَخِّنَ وَمَنْ حَوْلَهُ.|Asap rokok memudaratkan perokok dan orang di sekelilingnya.`),
}, {
  id: 'i4', tanya: 'صِفَاتِ الطَّالِبِ النَّاجِحِ', ms: 'ciri pelajar yang berjaya', buka: ['كُلُّ طَالِبٍ يُرِيدُ النَّجَاحَ، وَلَكِنَّ النَّجَاحَ لَا يَأْتِي بِلَا عَمَلٍ.', 'Setiap pelajar mahukan kejayaan, tetapi kejayaan tidak datang tanpa usaha.'],
  isi: idea(`
الطَّالِبُ النَّاجِحُ يُنَظِّمُ وَقْتَهُ.|Pelajar yang berjaya menyusun masanya.|فَهُوَ يَكْتُبُ جَدْوَلًا لِلمُذَاكَرَةِ وَاللَّعِبِ وَالنَّوْمِ.|Dia menulis jadual untuk mengulang kaji, bermain dan tidur.
الطَّالِبُ النَّاجِحُ يَحْتَرِمُ مُعَلِّمِيهِ.|Pelajar yang berjaya menghormati guru-gurunya.|فَهُوَ لَا يَتَكَلَّمُ عِنْدَمَا يَشْرَحُ المُعَلِّمُ الدَّرْسَ.|Dia tidak bercakap apabila guru menerangkan pelajaran.
الطَّالِبُ النَّاجِحُ لَا يَيْأَسُ عِنْدَ الفَشَلِ.|Pelajar yang berjaya tidak berputus asa ketika gagal.|فَإِذَا حَصَلَ عَلَى دَرَجَةٍ ضَعِيفَةٍ سَأَلَ مُعَلِّمَهُ عَنْ أَخْطَائِهِ.|Apabila mendapat markah yang rendah, dia bertanya gurunya tentang kesilapannya.`),
}, {
  id: 'i5', tanya: 'أَضْرَارِ الإِدْمَانِ عَلَى الهَاتِفِ', ms: 'mudarat ketagihan telefon', buka: ['الهَاتِفُ الذَّكِيُّ مُفِيدٌ، وَلَكِنَّ الإِدْمَانَ عَلَيْهِ مُشْكِلَةٌ كَبِيرَةٌ.', 'Telefon pintar berfaedah, tetapi ketagihan kepadanya ialah masalah besar.'],
  isi: idea(`
الإِدْمَانُ عَلَى الهَاتِفِ يُضْعِفُ الصِّحَّةَ.|Ketagihan telefon melemahkan kesihatan.|فَالعَيْنُ تَتْعَبُ مِنَ النَّظَرِ إِلَى الشَّاشَةِ سَاعَاتٍ طَوِيلَةً.|Mata letih kerana melihat skrin berjam-jam lamanya.
الإِدْمَانُ عَلَى الهَاتِفِ يُضَيِّعُ وَقْتَ الطَّالِبِ.|Ketagihan telefon membuang masa pelajar.|فَبَعْضُ الطُّلَّابِ يَلْعَبُونَ حَتَّى مُنْتَصَفِ اللَّيْلِ.|Sebahagian pelajar bermain hingga tengah malam.
الإِدْمَانُ عَلَى الهَاتِفِ يُبْعِدُ الإِنْسَانَ عَنْ أُسْرَتِهِ.|Ketagihan telefon menjauhkan manusia daripada keluarganya.|فَكُلُّ وَاحِدٍ يَنْظُرُ إِلَى هَاتِفِهِ عَلَى مَائِدَةِ الطَّعَامِ.|Setiap orang melihat telefonnya di meja makan.`),
}, {
  id: 'i6', tanya: 'وَاجِبَاتِنَا نَحْوَ الوَالِدَيْنِ', ms: 'kewajipan kita terhadap ibu bapa', buka: ['تَعِبَ الوَالِدَانِ كَثِيرًا مِنْ أَجْلِ أَوْلَادِهِمَا.', 'Ibu bapa telah banyak bersusah payah demi anak-anak mereka.'],
  isi: idea(`
يَجِبُ عَلَيْنَا أَنْ نُسَاعِدَ الوَالِدَيْنِ فِي البَيْتِ.|Kita mesti membantu ibu bapa di rumah.|فَالِابْنُ يَكْنِسُ الأَرْضَ وَالبِنْتُ تَغْسِلُ الأَطْبَاقَ.|Anak lelaki menyapu lantai dan anak perempuan membasuh pinggan.
يَجِبُ عَلَيْنَا أَنْ نَتَكَلَّمَ مَعَ الوَالِدَيْنِ بِأَدَبٍ.|Kita mesti bercakap dengan ibu bapa secara beradab.|فَلَا نَرْفَعُ أَصْوَاتَنَا أَمَامَهُمَا.|Kita tidak meninggikan suara di hadapan mereka.
يَجِبُ عَلَيْنَا أَنْ نَرْعَى الوَالِدَيْنِ عِنْدَ الكِبَرِ.|Kita mesti menjaga ibu bapa apabila mereka tua.|فَالأَبُ المَرِيضُ يَحْتَاجُ إِلَى مَنْ يَأْخُذُهُ إِلَى الطَّبِيبِ.|Ayah yang sakit memerlukan orang yang membawanya berjumpa doktor.`),
}, {
  id: 'i7', tanya: 'أَسْبَابِ حَوَادِثِ الطُّرُقِ', ms: 'punca kemalangan jalan raya', buka: ['تَقَعُ حَوَادِثُ الطُّرُقِ كُلَّ يَوْمٍ فِي بِلَادِنَا.', 'Kemalangan jalan raya berlaku setiap hari di negara kita.'],
  isi: idea(`
مِنْ أَسْبَابِ الحَوَادِثِ السُّرْعَةُ الزَّائِدَةُ.|Antara punca kemalangan ialah kelajuan yang berlebihan.|فَالسَّائِقُ المُسْرِعُ لَا يَسْتَطِيعُ أَنْ يَقِفَ فَجْأَةً.|Pemandu yang laju tidak mampu berhenti secara tiba-tiba.
مِنْ أَسْبَابِ الحَوَادِثِ اسْتِخْدَامُ الهَاتِفِ عِنْدَ القِيَادَةِ.|Antara punca kemalangan ialah menggunakan telefon ketika memandu.|فَرِسَالَةٌ قَصِيرَةٌ تَشْغَلُ السَّائِقَ عَنِ الطَّرِيقِ.|Satu mesej pendek melalaikan pemandu daripada jalan.
مِنْ أَسْبَابِ الحَوَادِثِ القِيَادَةُ عِنْدَ التَّعَبِ.|Antara punca kemalangan ialah memandu ketika letih.|فَقَدْ يَنَامُ السَّائِقُ وَهُوَ يَقُودُ السَّيَّارَةَ لَيْلًا.|Pemandu mungkin tertidur sambil memandu kereta pada waktu malam.`),
}, {
  id: 'i8', tanya: 'طُرُقِ المُحَافَظَةِ عَلَى البِيئَةِ', ms: 'cara menjaga alam sekitar', buka: ['البِيئَةُ النَّظِيفَةُ حَقٌّ لِكُلِّ إِنْسَانٍ.', 'Alam sekitar yang bersih ialah hak setiap manusia.'],
  isi: idea(`
نُحَافِظُ عَلَى البِيئَةِ بِوَضْعِ القُمَامَةِ فِي مَكَانِهَا.|Kita menjaga alam sekitar dengan meletakkan sampah di tempatnya.|فَالقُمَامَةُ فِي النَّهْرِ تَقْتُلُ الأَسْمَاكَ.|Sampah di dalam sungai membunuh ikan.
نُحَافِظُ عَلَى البِيئَةِ بِزَرْعِ الأَشْجَارِ.|Kita menjaga alam sekitar dengan menanam pokok.|فَالشَّجَرَةُ الوَاحِدَةُ تَجْعَلُ الهَوَاءَ أَنْقَى.|Sebatang pokok menjadikan udara lebih bersih.
نُحَافِظُ عَلَى البِيئَةِ بِتَقْلِيلِ اسْتِخْدَامِ البِلَاسْتِيك.|Kita menjaga alam sekitar dengan mengurangkan penggunaan plastik.|فَالكِيسُ الوَاحِدُ يَبْقَى فِي الأَرْضِ مِئَاتِ السِّنِينَ.|Sebuah beg plastik kekal di dalam tanah selama ratusan tahun.`),
}];
