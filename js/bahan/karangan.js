// Karangan contoh untuk Kertas 1 Bahagian Tiga. Semuanya ditulis khas untuk app ini.
const baris = t => t.trim().split('\n').filter(Boolean).map(b => b.split('|').map(x => x.trim()));

// ---------- (أ) karangan bergambar rajah, sekurang-kurangnya 40 patah perkataan ----------
// cabang: kata kunci | maksud | ayat huraian | terjemahan
export const RAJAH = [{
  id: 'r1', tajuk: 'فَوَائِدُ الرِّيَاضَةِ', ms: 'Faedah sukan', tema: 'sukan',
  buka: ['لِلرِّيَاضَةِ فَوَائِدُ كَثِيرَةٌ فِي حَيَاتِنَا.', 'Sukan mempunyai banyak faedah dalam kehidupan kita.'],
  cabang: baris(`
تَقْوِيَةُ الجِسْمِ|menguatkan badan|أَوَّلًا، الرِّيَاضَةُ تُقَوِّي الجِسْمَ وَتَحْمِيهِ مِنَ الأَمْرَاضِ.|Pertama, sukan menguatkan badan dan melindunginya daripada penyakit.
تَنْشِيطُ العَقْلِ|mencergaskan akal|ثَانِيًا، الرِّيَاضَةُ تُنَشِّطُ العَقْلَ، فَيَفْهَمُ الطَّالِبُ دُرُوسَهُ بِسُهُولَةٍ.|Kedua, sukan mencergaskan akal, lalu pelajar memahami pelajarannya dengan mudah.
كَثْرَةُ الأَصْدِقَاءِ|ramai kawan|ثَالِثًا، يَجِدُ الإِنْسَانُ أَصْدِقَاءَ جُدُدًا فِي المَلْعَبِ.|Ketiga, seseorang mendapat kawan-kawan baharu di padang.
مَلْءُ وَقْتِ الفَرَاغِ|mengisi masa lapang|رَابِعًا، نَمْلَأُ وَقْتَ الفَرَاغِ بِعَمَلٍ مُفِيدٍ.|Keempat, kita mengisi masa lapang dengan kerja yang berfaedah.`),
  tutup: ['لِذَلِكَ، يَجِبُ عَلَيْنَا أَنْ نُمَارِسَ الرِّيَاضَةَ مَعَ الأُسْرَةِ أَوِ الأَصْدِقَاءِ كُلَّ أُسْبُوعٍ.', 'Oleh sebab itu, kita mesti bersukan bersama keluarga atau rakan setiap minggu.'],
}, {
  id: 'r2', tajuk: 'فَوَائِدُ الإِنْتَرْنِت', ms: 'Faedah internet', tema: 'teknologi',
  buka: ['الإِنْتَرْنِت وَسِيلَةٌ مُهِمَّةٌ فِي عَصْرِنَا.', 'Internet ialah kemudahan yang penting pada zaman kita.'],
  cabang: baris(`
البَحْثُ عَنِ المَعْلُومَاتِ|mencari maklumat|أَوَّلًا، يَبْحَثُ الطُّلَّابُ عَنِ المَعْلُومَاتِ فِي الإِنْتَرْنِت بِسُرْعَةٍ.|Pertama, para pelajar mencari maklumat di internet dengan cepat.
التَّوَاصُلُ مَعَ الأَقَارِبِ|berhubung dengan saudara-mara|ثَانِيًا، نَتَّصِلُ بِأَقَارِبِنَا فِي المُدُنِ البَعِيدَةِ بِالصَّوْتِ وَالصُّورَةِ.|Kedua, kita berhubung dengan saudara-mara di bandar yang jauh melalui suara dan gambar.
التَّسَوُّقُ|membeli-belah|ثَالِثًا، نَشْتَرِي مَا نَحْتَاجُ إِلَيْهِ وَنَحْنُ فِي البَيْتِ.|Ketiga, kita membeli apa yang diperlukan ketika berada di rumah.
قِرَاءَةُ الأَخْبَارِ|membaca berita|رَابِعًا، يَقْرَأُ النَّاسُ أَخْبَارَ العَالَمِ فِي هَوَاتِفِهِمْ كُلَّ صَبَاحٍ.|Keempat, orang ramai membaca berita dunia di telefon mereka setiap pagi.`),
  tutup: ['وَلَكِنْ يَجِبُ عَلَيْنَا أَنْ نَسْتَخْدِمَ الإِنْتَرْنِت بِحِكْمَةٍ.', 'Tetapi kita mesti menggunakan internet dengan bijak.'],
}, {
  id: 'r3', tajuk: 'طُرُقُ المُحَافَظَةِ عَلَى الصِّحَّةِ', ms: 'Cara menjaga kesihatan', tema: 'sihat',
  buka: ['الصِّحَّةُ نِعْمَةٌ عَظِيمَةٌ، وَيَجِبُ عَلَيْنَا أَنْ نُحَافِظَ عَلَيْهَا.', 'Kesihatan ialah nikmat yang besar, dan kita mesti menjaganya.'],
  cabang: baris(`
الغِذَاءُ المُتَوَازِنُ|makanan seimbang|أَوَّلًا، نَتَنَاوَلُ الخَضْرَاوَاتِ وَالفَوَاكِهَ وَنُقَلِّلُ السُّكَّرَ.|Pertama, kita makan sayur dan buah serta mengurangkan gula.
النَّوْمُ الكَافِي|tidur yang cukup|ثَانِيًا، نَنَامُ مُبَكِّرِينَ لِأَنَّ الجِسْمَ يَحْتَاجُ إِلَى الرَّاحَةِ.|Kedua, kita tidur awal kerana badan memerlukan rehat.
مُمَارَسَةُ الرِّيَاضَةِ|bersukan|ثَالِثًا، نُمَارِسُ الرِّيَاضَةَ مِثْلَ الجَرْيِ وَالسِّبَاحَةِ ثَلَاثَ مَرَّاتٍ فِي الأُسْبُوعِ.|Ketiga, kita bersukan seperti berlari dan berenang tiga kali seminggu.
النَّظَافَةُ|kebersihan|رَابِعًا، نَغْسِلُ أَيْدِيَنَا قَبْلَ الأَكْلِ وَبَعْدَهُ لِنَبْتَعِدَ عَنِ الأَمْرَاضِ.|Keempat, kita membasuh tangan sebelum dan selepas makan supaya terhindar daripada penyakit.`),
  tutup: ['فَالعَقْلُ السَّلِيمُ فِي الجِسْمِ السَّلِيمِ.', 'Akal yang sihat ada pada badan yang sihat.'],
}, {
  id: 'r4', tajuk: 'صِفَاتُ الطَّالِبِ المِثَالِيِّ', ms: 'Ciri pelajar contoh', tema: 'sekolah',
  buka: ['الطَّالِبُ المِثَالِيُّ قُدْوَةٌ لِأَصْدِقَائِهِ فِي المَدْرَسَةِ.', 'Pelajar contoh ialah teladan kepada rakan-rakannya di sekolah.'],
  cabang: baris(`
الِاجْتِهَادُ|kerajinan|أَوَّلًا، هُوَ يَجْتَهِدُ فِي دُرُوسِهِ كُلَّ يَوْمٍ وَلَا يُضَيِّعُ وَقْتَهُ.|Pertama, dia bersungguh-sungguh dalam pelajarannya setiap hari dan tidak membuang masa.
اِحْتِرَامُ المُعَلِّمِ|menghormati guru|ثَانِيًا، هُوَ يَحْتَرِمُ مُعَلِّمِيهِ وَيَسْتَمِعُ إِلَى شَرْحِهِمْ.|Kedua, dia menghormati guru-gurunya dan mendengar penerangan mereka.
تَنْظِيمُ الوَقْتِ|menyusun masa|ثَالِثًا، هُوَ يُنَظِّمُ وَقْتَهُ بَيْنَ المُذَاكَرَةِ وَالرَّاحَةِ.|Ketiga, dia menyusun masanya antara mengulang kaji dan berehat.
مُسَاعَدَةُ الأَصْدِقَاءِ|membantu kawan|رَابِعًا، هُوَ يُسَاعِدُ أَصْدِقَاءَهُ إِذَا لَمْ يَفْهَمُوا الدَّرْسَ.|Keempat, dia membantu kawan-kawannya jika mereka tidak faham pelajaran.`),
  tutup: ['كُلُّنَا نُرِيدُ أَنْ نَكُونَ مِثْلَ هَذَا الطَّالِبِ.', 'Kita semua mahu menjadi seperti pelajar ini.'],
}, {
  id: 'r5', tajuk: 'خُطُوَاتُ التَّسَوُّقِ عَبْرَ الإِنْتَرْنِت', ms: 'Langkah membeli dalam talian', tema: 'teknologi',
  buka: ['التَّسَوُّقُ عَبْرَ الإِنْتَرْنِت سَهْلٌ، وَلَهُ أَرْبَعُ خُطُوَاتٍ.', 'Membeli-belah melalui internet mudah, dan ada empat langkah.'],
  cabang: baris(`
اِخْتِيَارُ المَوْقِعِ|memilih laman|أَوَّلًا، نَخْتَارُ مَوْقِعًا مَعْرُوفًا يَثِقُ بِهِ النَّاسُ.|Pertama, kita memilih laman terkenal yang dipercayai orang ramai.
اِخْتِيَارُ البِضَاعَةِ|memilih barang|ثَانِيًا، نَخْتَارُ البِضَاعَةَ المُنَاسِبَةَ وَنَقْرَأُ آرَاءَ المُشْتَرِينَ.|Kedua, kita memilih barang yang sesuai dan membaca pendapat pembeli.
دَفْعُ الثَّمَنِ|membayar harga|ثَالِثًا، نَكْتُبُ العُنْوَانَ الصَّحِيحَ وَنَدْفَعُ الثَّمَنَ بِطَرِيقَةٍ آمِنَةٍ.|Ketiga, kita menulis alamat yang betul dan membayar harganya dengan cara yang selamat.
اِسْتِلَامُ البِضَاعَةِ|menerima barang|رَابِعًا، نَنْتَظِرُ أَيَّامًا قَلِيلَةً، ثُمَّ نَسْتَلِمُ البِضَاعَةَ فِي البَيْتِ.|Keempat, kita menunggu beberapa hari, kemudian menerima barang itu di rumah.`),
  tutup: ['وَمِنَ المُهِمِّ أَلَّا نُرْسِلَ كَلِمَةَ السِّرِّ إِلَى أَحَدٍ.', 'Penting juga untuk kita tidak menghantar kata laluan kepada sesiapa.'],
}, {
  id: 'r6', tajuk: 'العَمَلُ التَّطَوُّعِيُّ فِي دَارِ المُسِنِّينَ', ms: 'Kerja sukarela di rumah warga emas', tema: 'masyarakat',
  buka: ['زُرْنَا دَارَ المُسِنِّينَ مَعَ مُعَلِّمِينَا فِي الأُسْبُوعِ المَاضِي.', 'Kami melawat rumah warga emas bersama guru-guru kami pada minggu lepas.'],
  cabang: baris(`
تَنْظِيفُ الدَّارِ|membersihkan rumah itu|أَوَّلًا، نَظَّفْنَا الغُرَفَ وَالحَدِيقَةَ حَتَّى أَصْبَحَتِ الدَّارُ جَمِيلَةً.|Pertama, kami membersihkan bilik dan taman sehingga rumah itu menjadi cantik.
طَبْخُ الطَّعَامِ|memasak makanan|ثَانِيًا، طَبَخْنَا طَعَامَ الغَدَاءِ لِجَمِيعِ المُسِنِّينَ.|Kedua, kami memasak makanan tengah hari untuk semua warga emas.
الِاسْتِمَاعُ إِلَى القِصَصِ|mendengar cerita|ثَالِثًا، جَلَسْنَا مَعَهُمْ وَاسْتَمَعْنَا إِلَى قِصَصِهِمُ الجَمِيلَةِ.|Ketiga, kami duduk bersama mereka dan mendengar cerita mereka yang indah.
تَقْدِيمُ الهَدَايَا|memberi hadiah|رَابِعًا، قَدَّمْنَا لَهُمُ الهَدَايَا وَالفَوَاكِهَ الطَّازَجَةَ قَبْلَ أَنْ نَرْجِعَ.|Keempat, kami memberi mereka hadiah dan buah-buahan segar sebelum kami pulang.`),
  tutup: ['شَعَرْنَا بِالسَّعَادَةِ لِأَنَّ هَذَا العَمَلَ يَنْفَعُ الآخَرِينَ.', 'Kami berasa gembira kerana kerja ini bermanfaat kepada orang lain.'],
}, {
  id: 'r7', tajuk: 'بِرُّ الوَالِدَيْنِ', ms: 'Berbakti kepada ibu bapa', tema: 'keluarga',
  buka: ['بِرُّ الوَالِدَيْنِ وَاجِبٌ عَلَى كُلِّ ابْنٍ وَبِنْتٍ.', 'Berbakti kepada ibu bapa ialah kewajipan setiap anak lelaki dan anak perempuan.'],
  cabang: baris(`
الطَّاعَةُ|ketaatan|أَوَّلًا، نُطِيعُ الوَالِدَيْنِ فِي كُلِّ خَيْرٍ وَلَا نُغْضِبُهُمَا.|Pertama, kita mentaati ibu bapa dalam setiap kebaikan dan tidak membuat mereka marah.
الكَلَامُ بِأَدَبٍ|bercakap dengan beradab|ثَانِيًا، نَتَكَلَّمُ مَعَهُمَا بِأَدَبٍ وَلَا نَرْفَعُ أَصْوَاتَنَا.|Kedua, kita bercakap dengan mereka secara beradab dan tidak meninggikan suara.
المُسَاعَدَةُ فِي البَيْتِ|membantu di rumah|ثَالِثًا، نُسَاعِدُهُمَا فِي تَنْظِيفِ البَيْتِ وَالحَدِيقَةِ يَوْمَ العُطْلَةِ.|Ketiga, kita membantu mereka membersihkan rumah dan taman pada hari cuti.
الدُّعَاءُ|berdoa|رَابِعًا، نَدْعُو لَهُمَا بِالصِّحَّةِ وَالسَّعَادَةِ بَعْدَ كُلِّ صَلَاةٍ.|Keempat, kita mendoakan kesihatan dan kebahagiaan mereka selepas setiap solat.`),
  tutup: ['فَالوَالِدَانِ تَعِبَا كَثِيرًا مِنْ أَجْلِنَا مُنْذُ الصِّغَرِ.', 'Ibu bapa telah banyak bersusah payah demi kita sejak kecil.'],
}, {
  id: 'r8', tajuk: 'الِاسْتِعْدَادُ لِلِامْتِحَانِ', ms: 'Persediaan menghadapi peperiksaan', tema: 'sekolah',
  buka: ['يَسْتَعِدُّ الطَّالِبُ المُجْتَهِدُ لِلِامْتِحَانِ قَبْلَ مَوْعِدِهِ بِشُهُورٍ.', 'Pelajar yang rajin bersedia untuk peperiksaan beberapa bulan sebelum tarikhnya.'],
  cabang: baris(`
كِتَابَةُ الجَدْوَلِ|menulis jadual|أَوَّلًا، هُوَ يَكْتُبُ جَدْوَلًا لِلمُذَاكَرَةِ كُلَّ أُسْبُوعٍ وَيَعْمَلُ بِهِ.|Pertama, dia menulis jadual mengulang kaji setiap minggu dan mengikutnya.
مُرَاجَعَةُ الدُّرُوسِ|mengulang kaji pelajaran|ثَانِيًا، هُوَ يُرَاجِعُ دُرُوسَهُ بَعْدَ صَلَاةِ العِشَاءِ.|Kedua, dia mengulang kaji pelajarannya selepas solat Isyak.
حَلُّ الأَسْئِلَةِ|menjawab soalan latihan|ثَالِثًا، هُوَ يَحُلُّ أَسْئِلَةَ السَّنَوَاتِ المَاضِيَةِ مَعَ أَصْدِقَائِهِ.|Ketiga, dia menjawab soalan tahun-tahun lepas bersama rakan-rakannya.
النَّوْمُ المُبَكِّرُ|tidur awal|رَابِعًا، هُوَ يَنَامُ مُبَكِّرًا لِيَكُونَ نَشِيطًا فِي الصَّبَاحِ.|Keempat, dia tidur awal supaya cergas pada waktu pagi.`),
  tutup: ['وَمَنِ اجْتَهَدَ فِي دِرَاسَتِهِ نَجَحَ فِي حَيَاتِهِ.', 'Sesiapa yang bersungguh-sungguh dalam pelajarannya akan berjaya dalam hidupnya.'],
}];

// ---------- (ب) karangan sekurang-kurangnya 120 patah perkataan ----------
// Bahagian yang wajib ada bagi setiap format
export const FORMAT = {
  rencana: { n: 'Rencana', ar: 'مَقَالٌ', perlu: [['العُنْوَانُ', 'tajuk'], ['المُقَدِّمَةُ', 'pembuka: perkenalkan tajuk'], ['العَرْضُ', 'isi: tiga hingga empat perenggan, satu idea setiap perenggan'], ['الخَاتِمَةُ', 'penutup: rumusan dan harapan']] },
  laporan: { n: 'Laporan', ar: 'تَقْرِيرٌ', perlu: [['العُنْوَانُ', 'tajuk laporan'], ['المُقَدِّمَةُ', 'program apa, bila, di mana, siapa yang hadir'], ['الهَدَفُ', 'tujuan program'], ['سَيْرُ البَرْنَامَجِ', 'perjalanan program ikut urutan masa'], ['الخَاتِمَةُ', 'kesan dan cadangan'], ['اِسْمُ الكَاتِبِ وَالتَّارِيخُ', 'nama penulis, jawatan dan tarikh']] },
  ucapan: { n: 'Ucapan', ar: 'كَلِمَةٌ', perlu: [['النِّدَاءُ', 'panggilan kepada hadirin'], ['التَّحِيَّةُ', 'salam'], ['المَوْضُوعُ', 'nyatakan tajuk ucapan'], ['العَرْضُ', 'isi, dan sapa hadirin sekali-sekala'], ['الخَاتِمَةُ', 'penutup, terima kasih dan salam']] },
  surat: { n: 'Surat', ar: 'رِسَالَةٌ', perlu: [['اِسْمُ المُرْسِلِ وَعُنْوَانُهُ', 'nama dan alamat pengirim'], ['التَّارِيخُ', 'tarikh'], ['المُرْسَلُ إِلَيْهِ', 'penerima'], ['التَّحِيَّةُ', 'salam dan tanya khabar'], ['العَرْضُ', 'isi surat'], ['الخَاتِمَةُ', 'penutup dan salam'], ['التَّوْقِيعُ', 'tandatangan atau nama']] },
  dialog: { n: 'Dialog', ar: 'حِوَارٌ', perlu: [['العُنْوَانُ', 'tajuk'], ['أَسْمَاءُ المُتَكَلِّمِينَ', 'nama penutur di awal setiap baris'], ['التَّحِيَّةُ', 'mulakan dengan salam'], ['العَرْضُ', 'soal jawab yang bersambung'], ['الخَاتِمَةُ', 'akhiri dengan terima kasih atau salam']] },
};
// Setiap bahagian bermula dengan "# nama". Baris: ayat | terjemahan | penutur (dialog)
const bahagian = t => t.trim().split(/\n?# /).filter(Boolean).map(b => { const [n, ...L] = b.split('\n'); return { n: n.trim(), ayat: baris(L.join('\n')) }; });
export const KARANGAN = [{
  id: 'k1', format: 'rencana', tema: 'sukan', tajuk: 'أَهَمِّيَّةُ الرِّيَاضَةِ فِي حَيَاةِ الطَّالِبِ', ms: 'Kepentingan sukan dalam kehidupan pelajar',
  teks: bahagian(`
# Pembuka
الرِّيَاضَةُ جُزْءٌ مُهِمٌّ مِنْ حَيَاةِ الطَّالِبِ.|Sukan ialah sebahagian yang penting daripada kehidupan pelajar.
وَهِيَ لَيْسَتْ لَعِبًا فَقَطْ، بَلْ هِيَ تَرْبِيَةٌ لِلجِسْمِ وَالعَقْلِ وَالأَخْلَاقِ.|Sukan bukan sekadar permainan, tetapi mendidik badan, akal dan akhlak.
# Isi 1: kesihatan
أَوَّلًا، الرِّيَاضَةُ تُحَافِظُ عَلَى صِحَّةِ الطَّالِبِ.|Pertama, sukan menjaga kesihatan pelajar.
فَالطَّالِبُ الَّذِي يَجْرِي أَوْ يَسْبَحُ كُلَّ أُسْبُوعٍ لَا يَمْرَضُ كَثِيرًا.|Pelajar yang berlari atau berenang setiap minggu jarang sakit.
وَهُوَ يَأْتِي إِلَى المَدْرَسَةِ نَشِيطًا كُلَّ صَبَاحٍ.|Dia datang ke sekolah dengan cergas setiap pagi.
وَجِسْمُهُ القَوِيُّ يُسَاعِدُهُ عَلَى القِيَامِ بِوَاجِبَاتِهِ.|Badannya yang kuat membantunya melaksanakan tugasannya.
# Isi 2: pelajaran
ثَانِيًا، الرِّيَاضَةُ تُسَاعِدُ الطَّالِبَ عَلَى الدِّرَاسَةِ.|Kedua, sukan membantu pelajar dalam pelajaran.
بَعْدَ سَاعَاتٍ طَوِيلَةٍ أَمَامَ الكُتُبِ يَشْعُرُ الطَّالِبُ بِالتَّعَبِ.|Selepas berjam-jam di hadapan buku, pelajar berasa letih.
وَاللَّعِبُ مَعَ الأَصْدِقَاءِ يُعِيدُ إِلَيْهِ النَّشَاطَ، فَيَفْهَمُ الدُّرُوسَ بِسُهُولَةٍ.|Bermain bersama rakan mengembalikan kecergasannya, lalu dia memahami pelajaran dengan mudah.
# Isi 3: akhlak
ثَالِثًا، الرِّيَاضَةُ تَغْرِسُ الأَخْلَاقَ الحَسَنَةَ فِي نَفْسِ الطَّالِبِ.|Ketiga, sukan menanam akhlak yang baik dalam diri pelajar.
فَاللَّاعِبُ يَتَعَلَّمُ التَّعَاوُنَ مَعَ فَرِيقِهِ وَاحْتِرَامَ الحَكَمِ.|Pemain belajar bekerjasama dengan pasukannya dan menghormati pengadil.
وَيَتَعَلَّمُ أَيْضًا الصَّبْرَ عِنْدَ الهَزِيمَةِ وَالتَّوَاضُعَ عِنْدَ الفَوْزِ.|Dia juga belajar bersabar ketika kalah dan merendah diri ketika menang.
# Penutup
فِي الخِتَامِ، يَجِبُ عَلَى كُلِّ طَالِبٍ أَنْ يَخْتَارَ رِيَاضَةً يُحِبُّهَا وَيُمَارِسَهَا مَرَّتَيْنِ فِي الأُسْبُوعِ.|Sebagai penutup, setiap pelajar mesti memilih sukan yang disukainya dan melakukannya dua kali seminggu.
وَيُمْكِنُهُ أَنْ يَبْدَأَ بِالمَشْيِ أَوْ رُكُوبِ الدَّرَّاجَةِ مَعَ أُسْرَتِهِ.|Dia boleh bermula dengan berjalan kaki atau menunggang basikal bersama keluarganya.
وَعَلَى المَدْرَسَةِ أَنْ تُوَفِّرَ المَلَاعِبَ وَالمُدَرِّبِينَ، لِأَنَّ الصِّحَّةَ رَأْسُ مَالِ النَّجَاحِ.|Sekolah pula mesti menyediakan padang dan jurulatih, kerana kesihatan ialah modal kejayaan.`),
}, {
  id: 'k2', format: 'laporan', tema: 'masyarakat', tajuk: 'تَقْرِيرٌ عَنْ حَمْلَةِ النَّظَافَةِ التَّطَوُّعِيَّةِ فِي قَرْيَةِ السَّلَامِ', ms: 'Laporan gotong-royong sukarela di Kampung as-Salam',
  teks: bahagian(`
# Pembuka: apa, bila, di mana, siapa
أَقَامَتْ جَمْعِيَّةُ اللُّغَةِ العَرَبِيَّةِ فِي مَدْرَسَتِنَا حَمْلَةَ النَّظَافَةِ فِي قَرْيَةِ السَّلَامِ يَوْمَ السَّبْتِ، العَاشِرَ مِنْ يُولْيُو.|Persatuan Bahasa Arab sekolah kami mengadakan gotong-royong di Kampung as-Salam pada hari Sabtu, 10 Julai.
شَارَكَ فِي هَذَا البَرْنَامَجِ خَمْسُونَ طَالِبًا وَخَمْسَةُ مُعَلِّمِينَ.|Program ini disertai oleh lima puluh orang pelajar dan lima orang guru.
# Tujuan
كَانَ هَدَفُ البَرْنَامَجِ مُسَاعَدَةَ أَهْلِ القَرْيَةِ بَعْدَ الفَيَضَانِ، وَتَشْجِيعَ الطُّلَّابِ عَلَى العَمَلِ التَّطَوُّعِيِّ.|Tujuan program ini ialah membantu penduduk kampung selepas banjir, dan menggalakkan pelajar membuat kerja sukarela.
# Perjalanan program
بَدَأَ البَرْنَامَجُ فِي السَّاعَةِ الثَّامِنَةِ صَبَاحًا بِكَلِمَةٍ قَصِيرَةٍ مِنْ رَئِيسِ القَرْيَةِ.|Program bermula pada pukul lapan pagi dengan ucapan ringkas daripada ketua kampung.
ثُمَّ انْقَسَمَ المُشَارِكُونَ إِلَى ثَلَاثِ مَجْمُوعَاتٍ.|Kemudian para peserta berpecah kepada tiga kumpulan.
نَظَّفَتِ المَجْمُوعَةُ الأُولَى المَسْجِدَ وَالمَدْرَسَةَ.|Kumpulan pertama membersihkan masjid dan sekolah.
وَجَمَعَتِ المَجْمُوعَةُ الثَّانِيَةُ القُمَامَةَ مِنَ الشَّوَارِعِ.|Kumpulan kedua mengutip sampah di jalan-jalan.
وَوَزَّعَتِ المَجْمُوعَةُ الثَّالِثَةُ الطَّعَامَ وَالمَلَابِسَ عَلَى الأُسَرِ الفَقِيرَةِ.|Kumpulan ketiga mengagihkan makanan dan pakaian kepada keluarga miskin.
بَعْدَ صَلَاةِ الظُّهْرِ تَنَاوَلَ الجَمِيعُ الغَدَاءَ مَعًا فِي سَاحَةِ المَسْجِدِ.|Selepas solat Zuhur, semua orang makan tengah hari bersama-sama di perkarangan masjid.
وَانْتَهَى البَرْنَامَجُ فِي السَّاعَةِ الخَامِسَةِ مَسَاءً.|Program berakhir pada pukul lima petang.
# Penutup: kesan dan cadangan
نَجَحَ البَرْنَامَجُ نَجَاحًا كَبِيرًا، فَأَصْبَحَتِ القَرْيَةُ نَظِيفَةً وَفَرِحَ أَهْلُهَا.|Program ini sangat berjaya. Kampung itu menjadi bersih dan penduduknya gembira.
وَشَكَرَ رَئِيسُ القَرْيَةِ الطُّلَّابَ وَالمُعَلِّمِينَ عَلَى هَذَا العَمَلِ الكَبِيرِ.|Ketua kampung berterima kasih kepada para pelajar dan guru atas usaha yang besar ini.
وَتَعَلَّمَ الطُّلَّابُ مَعْنَى التَّعَاوُنِ وَخِدْمَةِ المُجْتَمَعِ.|Para pelajar belajar erti kerjasama dan khidmat kepada masyarakat.
نَرْجُو أَنْ تُقَامَ هَذِهِ الحَمْلَةُ كُلَّ سَنَةٍ.|Kami berharap gotong-royong ini diadakan setiap tahun.
# Nama penulis dan tarikh
كَتَبَهُ: أَحْمَدُ بْنُ يُوسُفَ، كَاتِبُ الجَمْعِيَّةِ|Ditulis oleh: Ahmad bin Yusuf, setiausaha persatuan
التَّارِيخُ: ١٢ يُولْيُو ٢٠٢٧|Tarikh: 12 Julai 2027`),
}, {
  id: 'k3', format: 'ucapan', tema: 'guru', tajuk: 'كَلِمَةٌ فِي يَوْمِ المُعَلِّمِ', ms: 'Ucapan pada Hari Guru',
  teks: bahagian(`
# Panggilan dan salam
سَعَادَةَ المُدِيرِ، حَضَرَاتِ المُعَلِّمِينَ وَالمُعَلِّمَاتِ، أَيُّهَا الطُّلَّابُ الأَعِزَّاءُ.|Yang dihormati pengetua, guru-guru sekalian, dan para pelajar yang dikasihi.
السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ.|Semoga kesejahteraan, rahmat dan keberkatan Allah dilimpahkan kepada anda semua.
# Pembuka
يَسُرُّنِي أَنْ أَقِفَ أَمَامَكُمْ فِي هَذَا اليَوْمِ السَّعِيدِ لِأَتَكَلَّمَ عَنْ فَضْلِ المُعَلِّمِ.|Saya gembira dapat berdiri di hadapan anda pada hari yang bahagia ini untuk bercakap tentang jasa guru.
وَنَحْنُ نَحْتَفِلُ بِيَوْمِ المُعَلِّمِ كُلَّ سَنَةٍ لِنَشْكُرَ مُعَلِّمِينَا.|Kita menyambut Hari Guru setiap tahun untuk berterima kasih kepada guru-guru kita.
# Isi 1: guru memberi ilmu
أَيُّهَا الحَاضِرُونَ، المُعَلِّمُ هُوَ الَّذِي يُعَلِّمُنَا القِرَاءَةَ وَالكِتَابَةَ.|Hadirin sekalian, gurulah yang mengajar kita membaca dan menulis.
كُلُّ طَبِيبٍ وَكُلُّ مُهَنْدِسٍ كَانَ طَالِبًا أَمَامَ مُعَلِّمِهِ.|Setiap doktor dan setiap jurutera pernah menjadi pelajar di hadapan gurunya.
لَوْلَا المُعَلِّمُ مَا قَرَأْنَا كِتَابًا وَلَا كَتَبْنَا رِسَالَةً.|Kalau bukan kerana guru, kita tidak dapat membaca buku dan tidak dapat menulis surat.
# Isi 2: guru mendidik
وَالمُعَلِّمُ مِثْلُ الوَالِدِ، فَهُوَ يَنْصَحُنَا إِذَا أَخْطَأْنَا وَيُشَجِّعُنَا إِذَا تَعِبْنَا.|Guru umpama bapa. Dia menasihati kita apabila kita tersilap dan menggalakkan kita apabila kita letih.
وَهُوَ يَبْقَى أَحْيَانًا فِي المَدْرَسَةِ حَتَّى المَسَاءِ لِيُسَاعِدَ الطُّلَّابَ الضُّعَفَاءَ.|Kadang-kadang dia tinggal di sekolah hingga petang untuk membantu pelajar yang lemah.
وَهُوَ يَفْرَحُ لِنَجَاحِنَا وَيَحْزَنُ لِفَشَلِنَا.|Dia gembira dengan kejayaan kita dan sedih dengan kegagalan kita.
# Isi 3: kewajipan kita
أَيُّهَا الأَصْدِقَاءُ، مِنْ وَاجِبِنَا أَنْ نَحْتَرِمَ مُعَلِّمِينَا وَنَعْمَلَ بِنَصَائِحِهِمْ.|Rakan-rakan, kewajipan kita ialah menghormati guru dan mengikut nasihat mereka.
فَلْنَجْتَهِدْ فِي دِرَاسَتِنَا، وَلْنَدْخُلِ الفَصْلَ قَبْلَ المُعَلِّمِ، وَلْنَسْتَمِعْ إِلَيْهِ جَيِّدًا.|Maka marilah kita bersungguh-sungguh dalam pelajaran, masuk ke kelas sebelum guru, dan mendengarnya dengan baik.
وَأَجْمَلُ هَدِيَّةٍ لِلمُعَلِّمِ هِيَ نَجَاحُ طُلَّابِهِ.|Hadiah yang paling indah bagi guru ialah kejayaan para pelajarnya.
# Penutup
فِي الخِتَامِ، أَقُولُ لِمُعَلِّمِينَا بِاسْمِ جَمِيعِ الطُّلَّابِ: شُكْرًا جَزِيلًا عَلَى كُلِّ شَيْءٍ.|Sebagai penutup, saya katakan kepada guru-guru kami bagi pihak semua pelajar: terima kasih yang tidak terhingga atas segala-galanya.
نَسْأَلُ اللَّهَ أَنْ يَحْفَظَكُمْ وَيُبَارِكَ فِي أَعْمَارِكُمْ.|Kami memohon kepada Allah agar memelihara anda dan memberkati umur anda.
وَالسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ.|Semoga kesejahteraan, rahmat dan keberkatan Allah dilimpahkan kepada anda semua.`),
}, {
  id: 'k4', format: 'surat', tema: 'universiti', tajuk: 'رِسَالَةٌ إِلَى صَدِيقٍ عَنِ الدِّرَاسَةِ فِي الجَامِعَةِ', ms: 'Surat kepada kawan tentang pengajian di universiti',
  teks: bahagian(`
# Nama dan alamat pengirim, tarikh
سُلَيْمَانُ بْنُ حَسَنٍ، ١٥ شَارِعُ الزُّهُورِ، كُوَالَا لُمْبُور|Sulaiman bin Hassan, 15 Jalan az-Zuhur, Kuala Lumpur
٢٠ أُغُسْطُس ٢٠٢٧|20 Ogos 2027
# Penerima dan salam
إِلَى صَدِيقِي العَزِيزِ عُمَرَ،|Kepada sahabatku yang dikasihi, Umar,
السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ.|Semoga kesejahteraan, rahmat dan keberkatan Allah dilimpahkan kepada kamu.
# Pembuka
كَيْفَ حَالُكَ وَحَالُ أُسْرَتِكَ؟ أَرْجُو أَنْ تَكُونُوا جَمِيعًا بِخَيْرٍ.|Apa khabar kamu dan keluarga? Saya berharap kamu semua sihat.
أَكْتُبُ إِلَيْكَ هَذِهِ الرِّسَالَةَ لِأُخْبِرَكَ عَنْ دِرَاسَتِي فِي الجَامِعَةِ.|Saya menulis surat ini untuk memberitahu kamu tentang pengajian saya di universiti.
# Isi 1: universiti
بَدَأْتُ الدِّرَاسَةَ قَبْلَ شَهْرَيْنِ فِي كُلِّيَّةِ اللُّغَاتِ.|Saya memulakan pengajian dua bulan yang lalu di Fakulti Bahasa.
وَأَنَا أَدْرُسُ اللُّغَةَ العَرَبِيَّةَ لِأَنَّنِي أُرِيدُ أَنْ أَكُونَ مُتَرْجِمًا.|Saya mempelajari bahasa Arab kerana saya mahu menjadi penterjemah.
الجَامِعَةُ كَبِيرَةٌ وَجَمِيلَةٌ، وَفِيهَا مَكْتَبَةٌ وَاسِعَةٌ وَمَلَاعِبُ كَثِيرَةٌ.|Universiti ini besar dan cantik. Di dalamnya ada perpustakaan yang luas dan banyak padang.
# Isi 2: kehidupan harian
أَسْكُنُ مَعَ ثَلَاثَةِ طُلَّابٍ، وَنَحْنُ نَتَعَاوَنُ فِي كُلِّ شَيْءٍ.|Saya tinggal bersama tiga orang pelajar, dan kami bekerjasama dalam semua perkara.
نَذْهَبُ إِلَى المُحَاضَرَاتِ فِي الصَّبَاحِ، وَنُرَاجِعُ الدُّرُوسَ فِي المَسَاءِ.|Kami pergi ke kuliah pada waktu pagi, dan mengulang kaji pelajaran pada waktu petang.
وَفِي نِهَايَةِ الأُسْبُوعِ نَلْعَبُ كُرَةَ القَدَمِ أَوْ نَطْبُخُ طَعَامًا مَعًا.|Pada hujung minggu, kami bermain bola sepak atau memasak makanan bersama-sama.
# Isi 3: cabaran dan nasihat
كَانَ الأُسْبُوعُ الأَوَّلُ صَعْبًا، لِأَنَّ الأَسَاتِذَةَ يَتَكَلَّمُونَ بِالعَرَبِيَّةِ دَائِمًا.|Minggu pertama memang sukar, kerana para pensyarah sentiasa bertutur dalam bahasa Arab.
وَلَكِنِّي الآنَ أَفْهَمُ أَكْثَرَ كَلَامِهِمْ.|Tetapi sekarang saya faham kebanyakan percakapan mereka.
أَنْصَحُكَ يَا صَدِيقِي بِأَنْ تَجْتَهِدَ فِي الِامْتِحَانِ لِتَدْرُسَ مَعِي فِي السَّنَةِ القَادِمَةِ.|Saya nasihatkan kamu, sahabatku, supaya bersungguh-sungguh dalam peperiksaan agar kamu belajar bersama saya pada tahun hadapan.
# Penutup
بَلِّغْ سَلَامِي إِلَى وَالِدَيْكَ، وَأَنْتَظِرُ رِسَالَتَكَ قَرِيبًا.|Sampaikan salam saya kepada ibu bapa kamu, dan saya menunggu surat kamu tidak lama lagi.
وَالسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ.|Semoga kesejahteraan, rahmat dan keberkatan Allah dilimpahkan kepada kamu.
# Tandatangan
صَدِيقُكَ المُخْلِصُ، سُلَيْمَانُ|Sahabatmu yang ikhlas, Sulaiman`),
}, {
  id: 'k5', format: 'dialog', tema: 'teknologi', tajuk: 'حِوَارٌ بَيْنَ طَالِبَيْنِ عَنِ الإِنْتَرْنِت', ms: 'Dialog antara dua orang pelajar tentang internet',
  teks: bahagian(`
# Salam dan pembuka
السَّلَامُ عَلَيْكُمْ يَا إِبْرَاهِيمُ. لِمَاذَا أَنْتَ مُتْعَبٌ اليَوْمَ؟|Assalamualaikum Ibrahim. Mengapakah kamu letih hari ini?|يُوسُفُ
وَعَلَيْكُمُ السَّلَامُ يَا يُوسُفُ. جَلَسْتُ أَمَامَ الإِنْتَرْنِت حَتَّى السَّاعَةِ الثَّانِيَةِ لَيْلًا.|Waalaikumussalam Yusuf. Saya duduk melayari internet hingga pukul dua pagi.|إِبْرَاهِيمُ
# Isi 1: masalah
هَلْ كُنْتَ تَبْحَثُ عَنْ مَعْلُومَاتٍ لِلوَاجِبِ؟|Adakah kamu mencari maklumat untuk kerja rumah?|يُوسُفُ
لَا، كُنْتُ أَلْعَبُ مَعَ أَصْدِقَائِي، وَنَسِيتُ الوَاجِبَ.|Tidak, saya bermain dengan kawan-kawan saya, dan saya terlupa kerja rumah.|إِبْرَاهِيمُ
هَذَا خَطَأٌ يَا أَخِي. الإِنْتَرْنِت مُفِيدٌ إِذَا أَحْسَنَّا اسْتِخْدَامَهُ.|Itu silap, saudaraku. Internet berfaedah jika kita menggunakannya dengan baik.|يُوسُفُ
# Isi 2: guna dengan betul
وَكَيْفَ تَسْتَخْدِمُهُ أَنْتَ؟|Bagaimanakah kamu menggunakannya?|إِبْرَاهِيمُ
أَقْرَأُ فِيهِ الأَخْبَارَ، وَأُشَاهِدُ شَرْحَ الدُّرُوسِ، وَأَسْأَلُ مُعَلِّمِي عَمَّا لَا أَفْهَمُ.|Saya membaca berita, menonton penerangan pelajaran, dan bertanya guru saya tentang perkara yang saya tidak faham.|يُوسُفُ
وَهَلْ تَلْعَبُ أَحْيَانًا؟|Adakah kamu bermain kadang-kadang?|إِبْرَاهِيمُ
نَعَمْ، أَلْعَبُ سَاعَةً وَاحِدَةً فَقَطْ فِي يَوْمِ العُطْلَةِ.|Ya, saya bermain satu jam sahaja pada hari cuti.|يُوسُفُ
# Isi 3: nasihat
أُرِيدُ أَنْ أَكُونَ مِثْلَكَ، فَمَاذَا أَفْعَلُ؟|Saya mahu menjadi seperti kamu. Apakah yang patut saya buat?|إِبْرَاهِيمُ
أَوَّلًا، اُكْتُبْ جَدْوَلًا لِيَوْمِكَ. ثَانِيًا، ضَعْ هَاتِفَكَ بَعِيدًا عَنْكَ عِنْدَ المُذَاكَرَةِ.|Pertama, tulis jadual harian kamu. Kedua, letakkan telefon jauh daripada kamu ketika mengulang kaji.|يُوسُفُ
وَثَالِثًا، لَا تَسْتَخْدِمِ الهَاتِفَ قَبْلَ النَّوْمِ.|Ketiga, jangan gunakan telefon sebelum tidur.|يُوسُفُ
وَمَاذَا أَفْعَلُ إِذَا دَعَانِي أَصْدِقَائِي إِلَى اللَّعِبِ؟|Apakah yang patut saya buat apabila kawan-kawan mengajak saya bermain?|إِبْرَاهِيمُ
قُلْ لَهُمْ: سَأَلْعَبُ مَعَكُمْ بَعْدَ أَنْ أَكْتُبَ وَاجِبِي.|Katakan kepada mereka: Saya akan bermain dengan kamu selepas saya menyiapkan kerja rumah saya.|يُوسُفُ
فِكْرَةٌ جَيِّدَةٌ! سَأَبْدَأُ مِنَ اليَوْمِ إِنْ شَاءَ اللَّهُ.|Idea yang baik! Saya akan mula hari ini, insya-Allah.|إِبْرَاهِيمُ
# Penutup
وَفَّقَكَ اللَّهُ. هَيَّا بِنَا إِلَى الفَصْلِ، فَقَدْ بَدَأَ الدَّرْسُ.|Semoga Allah memberi taufik kepada kamu. Mari ke kelas, pelajaran sudah bermula.|يُوسُفُ
شُكْرًا عَلَى نَصِيحَتِكَ يَا صَدِيقِي.|Terima kasih atas nasihat kamu, sahabatku.|إِبْرَاهِيمُ`),
}, {
  id: 'k6', format: 'rencana', tema: 'maruah', tajuk: 'المُحَافَظَةُ عَلَى الكَرَامَةِ', ms: 'Menjaga maruah diri',
  teks: bahagian(`
# Pembuka
الكَرَامَةُ أَغْلَى مَا يَمْلِكُهُ الإِنْسَانُ.|Maruah ialah perkara paling berharga yang dimiliki manusia.
المَالُ إِذَا ضَاعَ قَدْ يَعُودُ، أَمَّا الكَرَامَةُ فَإِذَا ضَاعَتْ صَعُبَ رُجُوعُهَا.|Harta yang hilang mungkin kembali, tetapi maruah yang hilang sukar dikembalikan.
# Isi 1: menjaga lidah
أَوَّلًا، نُحَافِظُ عَلَى كَرَامَتِنَا بِحِفْظِ اللِّسَانِ.|Pertama, kita menjaga maruah dengan menjaga lidah.
فَلَا نَكْذِبُ، وَلَا نَتَكَلَّمُ عَنْ عُيُوبِ النَّاسِ.|Kita tidak berbohong, dan tidak bercakap tentang keaiban orang.
وَإِذَا غَضِبْنَا سَكَتْنَا حَتَّى لَا نَقُولَ كَلَامًا نَنْدَمُ عَلَيْهِ.|Apabila marah, kita diam supaya tidak mengeluarkan kata-kata yang akan kita sesali.
# Isi 2: pakaian
ثَانِيًا، نَلْبَسُ المَلَابِسَ النَّظِيفَةَ المُنَاسِبَةَ فِي كُلِّ مَكَانٍ.|Kedua, kita memakai pakaian yang bersih dan sesuai di setiap tempat.
فَالنَّاسُ يَحْتَرِمُونَ مَنْ يَحْتَرِمُ نَفْسَهُ.|Orang ramai menghormati sesiapa yang menghormati dirinya.
وَالنَّظَافَةُ وَالأَدَبُ زِينَةُ الإِنْسَانِ.|Kebersihan dan adab ialah perhiasan manusia.
# Isi 3: kawan
ثَالِثًا، نَخْتَارُ الأَصْدِقَاءَ الصَّالِحِينَ.|Ketiga, kita memilih kawan-kawan yang soleh.
فَالصَّدِيقُ السَّيِّئُ يَأْخُذُ صَاحِبَهُ إِلَى أَمَاكِنَ سَيِّئَةٍ، وَالصَّدِيقُ الصَّالِحُ يَنْصَحُهُ.|Kawan yang buruk membawa temannya ke tempat yang buruk, manakala kawan yang soleh menasihatinya.
فَلْنَسْأَلْ أَنْفُسَنَا: هَلْ يُقَرِّبُنَا هَذَا الصَّدِيقُ مِنَ الخَيْرِ؟|Maka tanyalah diri kita: Adakah kawan ini mendekatkan kita kepada kebaikan?
# Isi 4: media sosial
رَابِعًا، نَحْذَرُ عِنْدَ اسْتِخْدَامِ وَسَائِلِ التَّوَاصُلِ.|Keempat, kita berhati-hati ketika menggunakan media sosial.
فَلَا نَنْشُرُ صُورَةً لَا تَلِيقُ، لِأَنَّ مَا نَنْشُرُهُ يَبْقَى سَنَوَاتٍ طَوِيلَةً.|Kita tidak menyiarkan gambar yang tidak sopan, kerana apa yang disiarkan kekal bertahun-tahun.
# Isi 5: kerja
خَامِسًا، نَعْمَلُ بِجِدٍّ لِنَعْتَمِدَ عَلَى أَنْفُسِنَا.|Kelima, kita bekerja dengan bersungguh-sungguh supaya kita berdikari.
وَالعَمَلُ الحَلَالُ شَرَفٌ وَلَوْ كَانَ بَسِيطًا.|Kerja yang halal ialah satu kemuliaan walaupun ringkas.
# Penutup
فِي الخِتَامِ، كَرَامَةُ الشَّابِّ مِنْ كَرَامَةِ أُسْرَتِهِ وَوَطَنِهِ.|Sebagai penutup, maruah seorang pemuda ialah sebahagian daripada maruah keluarga dan negaranya.
فَلْنُحَافِظْ عَلَيْهَا فِي البَيْتِ وَالمَدْرَسَةِ، وَأَمَامَ النَّاسِ وَفِي غِيَابِهِمْ.|Maka marilah kita menjaganya di rumah dan di sekolah, di hadapan orang dan ketika mereka tiada.
وَبِذَلِكَ نَعِيشُ سُعَدَاءَ وَيَثِقُ بِنَا النَّاسُ.|Dengan itu, kita hidup bahagia dan dipercayai orang.`),
}, {
  id: 'k7', format: 'rencana', tema: 'akhlak', tajuk: 'الأَخْلَاقُ الكَرِيمَةُ سِرُّ السَّعَادَةِ', ms: 'Akhlak mulia rahsia kebahagiaan',
  teks: bahagian(`
# Pembuka
كُلُّ إِنْسَانٍ يَبْحَثُ عَنِ السَّعَادَةِ.|Setiap manusia mencari kebahagiaan.
بَعْضُ النَّاسِ يَظُنُّونَ أَنَّهَا فِي المَالِ، وَلَكِنَّهَا فِي الأَخْلَاقِ الكَرِيمَةِ.|Sebahagian orang menyangka ia ada pada harta, tetapi ia ada pada akhlak yang mulia.
# Isi 1: jujur
مِنَ الأَخْلَاقِ الكَرِيمَةِ الصِّدْقُ.|Antara akhlak yang mulia ialah kejujuran.
فَالصَّادِقُ يُحِبُّهُ النَّاسُ وَيَثِقُونَ بِهِ فِي كُلِّ أَمْرٍ.|Orang yang jujur disukai dan dipercayai orang dalam segala urusan.
أَمَّا الكَاذِبُ فَلَا يُصَدِّقُهُ أَحَدٌ وَلَوْ قَالَ الحَقَّ.|Orang yang berbohong pula tidak dipercayai sesiapa walaupun dia berkata benar.
لِذَلِكَ، نَقُولُ الحَقَّ دَائِمًا فِي البَيْتِ وَالمَدْرَسَةِ.|Oleh sebab itu, kita sentiasa berkata benar di rumah dan di sekolah.
# Isi 2: amanah
وَمِنْهَا الأَمَانَةُ، فَالتَّاجِرُ الأَمِينُ لَا يَغُشُّ المُشْتَرِينَ.|Antaranya juga ialah amanah. Peniaga yang amanah tidak menipu pembeli.
وَالطَّالِبُ الأَمِينُ لَا يَنْظُرُ إِلَى وَرَقَةِ صَدِيقِهِ فِي الِامْتِحَانِ.|Pelajar yang amanah tidak melihat kertas kawannya dalam peperiksaan.
وَإِذَا وَجَدْنَا مَالًا فِي الطَّرِيقِ بَحَثْنَا عَنْ صَاحِبِهِ.|Apabila kita menjumpai wang di jalan, kita mencari pemiliknya.
# Isi 3: belas kasihan
وَمِنْهَا الرَّحْمَةُ، فَنُسَاعِدُ الفَقِيرَ، وَنَعْطِفُ عَلَى الصَّغِيرِ، وَنَحْتَرِمُ الكَبِيرَ.|Antaranya juga ialah belas kasihan. Kita membantu orang miskin, menyayangi yang kecil, dan menghormati yang tua.
وَلَا نَنْسَى الحَيَوَانَ، فَهُوَ أَيْضًا يَحْتَاجُ إِلَى الطَّعَامِ وَالمَاءِ.|Kita juga tidak melupakan haiwan, kerana ia juga memerlukan makanan dan air.
# Isi 4: dari mana kita belajar
نَتَعَلَّمُ هَذِهِ الأَخْلَاقَ فِي البَيْتِ وَالمَدْرَسَةِ وَمِنَ الأَصْدِقَاءِ.|Kita mempelajari akhlak ini di rumah, di sekolah dan daripada rakan-rakan.
فَالوَالِدَانِ وَالمُعَلِّمُونَ قُدْوَةٌ لِلأَبْنَاءِ، وَالأَبْنَاءُ يَفْعَلُونَ مَا يَرَوْنَ.|Ibu bapa dan guru ialah teladan bagi anak-anak, dan anak-anak membuat apa yang mereka lihat.
وَالِابْتِسَامَةُ وَالسَّلَامُ وَكَلِمَةُ الشُّكْرِ أَعْمَالٌ صَغِيرَةٌ، وَلَكِنَّ أَثَرَهَا كَبِيرٌ.|Senyuman, salam dan ucapan terima kasih ialah perbuatan yang kecil, tetapi kesannya besar.
# Penutup
فِي الخِتَامِ، الأَخْلَاقُ أَجْمَلُ مِنَ الثِّيَابِ الغَالِيَةِ.|Sebagai penutup, akhlak lebih indah daripada pakaian yang mahal.
وَالسَّعَادَةُ لَا تُشْتَرَى بِالمَالِ.|Kebahagiaan tidak boleh dibeli dengan wang.
فَلْنَبْدَأْ بِأَنْفُسِنَا اليَوْمَ، وَلْنَكُنْ مِثَالًا حَسَنًا لِغَيْرِنَا.|Maka marilah kita mulakan dengan diri sendiri hari ini, dan menjadi contoh yang baik kepada orang lain.`),
}, {
  id: 'k8', format: 'rencana', tema: 'keluarga', tajuk: 'دَوْرُ الوَالِدَيْنِ فِي نَجَاحِ الأَبْنَاءِ', ms: 'Peranan ibu bapa dalam kejayaan anak-anak',
  teks: bahagian(`
# Pembuka
البَيْتُ هُوَ المَدْرَسَةُ الأُولَى، وَالوَالِدَانِ هُمَا المُعَلِّمَانِ الأَوَّلَانِ.|Rumah ialah sekolah yang pertama, dan ibu bapa ialah dua guru yang pertama.
لِذَلِكَ، لَهُمَا دَوْرٌ كَبِيرٌ فِي نَجَاحِ أَبْنَائِهِمَا، لِأَنَّ النَّجَاحَ يَبْدَأُ مِنَ البَيْتِ.|Oleh sebab itu, mereka mempunyai peranan yang besar dalam kejayaan anak-anak mereka, kerana kejayaan bermula dari rumah.
# Isi 1: menyediakan keperluan
أَوَّلًا، يُوَفِّرُ الوَالِدَانِ الطَّعَامَ وَالمَلَابِسَ وَالكُتُبَ.|Pertama, ibu bapa menyediakan makanan, pakaian dan buku.
وَهُمَا يَعْمَلَانِ كُلَّ يَوْمٍ مِنْ أَجْلِ أَوْلَادِهِمَا.|Mereka bekerja setiap hari demi anak-anak mereka.
وَيُوَفِّرَانِ أَيْضًا مَكَانًا هَادِئًا لِلمُذَاكَرَةِ.|Mereka juga menyediakan tempat yang tenang untuk mengulang kaji.
# Isi 2: mengikuti pelajaran
ثَانِيًا، يُتَابِعَانِ دِرَاسَةَ أَبْنَائِهِمَا.|Kedua, mereka mengikuti perkembangan pelajaran anak-anak.
فَيَسْأَلَانِ عَنِ الوَاجِبَاتِ، وَيَحْضُرَانِ اجْتِمَاعَاتِ المَدْرَسَةِ، وَيَتَكَلَّمَانِ مَعَ المُعَلِّمِينَ.|Mereka bertanya tentang kerja rumah, menghadiri mesyuarat sekolah, dan bercakap dengan guru-guru.
فَإِذَا عَرَفَا أَنَّ الِابْنَ ضَعِيفٌ فِي مَادَّةٍ سَاعَدَاهُ فِي الحَالِ.|Apabila mereka tahu anak lemah dalam sesuatu mata pelajaran, mereka membantunya dengan segera.
# Isi 3: memberi galakan
ثَالِثًا، يُشَجِّعَانِ الأَبْنَاءَ بِالكَلَامِ الطَّيِّبِ.|Ketiga, mereka menggalakkan anak-anak dengan kata-kata yang baik.
وَكَلِمَةٌ طَيِّبَةٌ مِنَ الأُمِّ قَدْ تُغَيِّرُ يَوْمَهُ كُلَّهُ.|Sepatah kata yang baik daripada ibu mungkin mengubah seluruh harinya.
إِذَا نَجَحَ الِابْنُ فَرِحَا مَعَهُ، وَإِذَا فَشِلَ سَاعَدَاهُ عَلَى إِصْلَاحِ أَخْطَائِهِ.|Apabila anak berjaya, mereka gembira bersamanya. Apabila dia gagal, mereka membantunya membetulkan kesilapan.
# Isi 4: meluangkan masa
رَابِعًا، يَجْلِسَانِ مَعَ الأُسْرَةِ كُلَّ مَسَاءٍ دُونَ هَاتِفٍ.|Keempat, mereka duduk bersama keluarga setiap petang tanpa telefon.
فَالكَلَامُ الجَمِيلُ يُقَرِّبُ القُلُوبَ، وَالِابْنُ يَحْتَاجُ إِلَى مَنْ يَسْتَمِعُ إِلَيْهِ.|Kata-kata yang indah merapatkan hati, dan anak memerlukan orang yang mendengarnya.
وَهُمَا قُدْوَةٌ لَهُ، فَإِذَا قَرَأَ الأَبُ كِتَابًا أَحَبَّ الِابْنُ القِرَاءَةَ.|Mereka ialah teladan baginya. Apabila ayah membaca buku, anak akan suka membaca.
# Penutup
فِي الخِتَامِ، عَلَى الأَبْنَاءِ أَنْ يَشْكُرُوا وَالِدَيْهِمْ وَيَجْتَهِدُوا فِي الدِّرَاسَةِ.|Sebagai penutup, anak-anak mesti berterima kasih kepada ibu bapa mereka dan bersungguh-sungguh dalam pelajaran.
فَنَجَاحُهُمْ هُوَ أَكْبَرُ فَرْحَةٍ لِلوَالِدَيْنِ.|Kejayaan mereka ialah kegembiraan terbesar bagi ibu bapa.`),
}, {
  id: 'k9', format: 'ucapan', tema: 'sihat', tajuk: 'كَلِمَةٌ عَنِ المُحَافَظَةِ عَلَى الصِّحَّةِ', ms: 'Ucapan tentang menjaga kesihatan',
  teks: bahagian(`
# Panggilan dan salam
حَضَرَاتِ المُعَلِّمِينَ وَالمُعَلِّمَاتِ، أَيُّهَا الأَصْدِقَاءُ الأَعِزَّاءُ.|Guru-guru yang dihormati, rakan-rakan yang dikasihi.
السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ.|Semoga kesejahteraan, rahmat dan keberkatan Allah dilimpahkan kepada anda semua.
# Pembuka
مَوْضُوعُ كَلِمَتِي اليَوْمَ هُوَ المُحَافَظَةُ عَلَى الصِّحَّةِ.|Tajuk ucapan saya hari ini ialah menjaga kesihatan.
هَلْ تَعْلَمُونَ أَنَّ كَثِيرًا مِنَ الأَمْرَاضِ سَبَبُهَا الطَّعَامُ؟|Tahukah anda bahawa banyak penyakit berpunca daripada makanan?
# Isi 1: makanan
لِذَلِكَ، عَلَيْنَا أَوَّلًا أَنْ نُقَلِّلَ السُّكَّرَ وَالمِلْحَ، وَنُكْثِرَ مِنَ الخَضْرَاوَاتِ وَالفَوَاكِهِ.|Oleh sebab itu, pertama, kita mesti mengurangkan gula dan garam, dan memperbanyakkan sayur serta buah.
وَالفَطُورُ وَجْبَةٌ مُهِمَّةٌ، فَلَا تَذْهَبُوا إِلَى المَدْرَسَةِ جَائِعِينَ.|Sarapan ialah hidangan yang penting, maka janganlah pergi ke sekolah dalam keadaan lapar.
# Isi 2: bergerak
ثَانِيًا، الجِسْمُ يَحْتَاجُ إِلَى الحَرَكَةِ.|Kedua, badan memerlukan pergerakan.
فَاتْرُكُوا المِصْعَدَ، وَامْشُوا إِلَى الأَمَاكِنِ القَرِيبَةِ.|Maka tinggalkanlah lif, dan berjalanlah ke tempat-tempat yang dekat.
وَالرِّيَاضَةُ ثَلَاثَ مَرَّاتٍ فِي الأُسْبُوعِ تَكْفِي لِتَقْوِيَةِ القَلْبِ.|Bersukan tiga kali seminggu sudah cukup untuk menguatkan jantung.
# Isi 3: tidur
ثَالِثًا، النَّوْمُ دَوَاءٌ بِلَا ثَمَنٍ.|Ketiga, tidur ialah ubat tanpa bayaran.
فَنَامُوا مُبَكِّرِينَ، وَلَا تَسْهَرُوا أَمَامَ الشَّاشَاتِ.|Maka tidurlah awal, dan jangan berjaga malam di hadapan skrin.
فَالنَّوْمُ الكَافِي يُنَشِّطُ العَقْلَ، وَيُسَاعِدُنَا عَلَى فَهْمِ الدُّرُوسِ.|Tidur yang cukup mencergaskan akal, dan membantu kita memahami pelajaran.
# Isi 4: rokok
رَابِعًا، اِبْتَعِدُوا عَنِ التَّدْخِينِ، فَهُوَ يَضُرُّ القَلْبَ وَيُضَيِّعُ المَالَ.|Keempat, jauhilah rokok, kerana ia memudaratkan jantung dan membazirkan wang.
# Penutup
أَيُّهَا الأَصْدِقَاءُ، الصِّحَّةُ نِعْمَةٌ لَا يَعْرِفُ قِيمَتَهَا إِلَّا المَرِيضُ.|Rakan-rakan, kesihatan ialah nikmat yang nilainya hanya diketahui oleh orang sakit.
وَالإِنْسَانُ السَّلِيمُ يَعْمَلُ وَيَدْرُسُ وَيُسَاعِدُ أُسْرَتَهُ.|Orang yang sihat boleh bekerja, belajar dan membantu keluarganya.
فَلْنُحَافِظْ عَلَى صِحَّتِنَا اليَوْمَ قَبْلَ أَنْ نَنْدَمَ غَدًا.|Maka marilah kita menjaga kesihatan kita hari ini sebelum kita menyesal esok.
شُكْرًا لَكُمْ عَلَى حُسْنِ الِاسْتِمَاعِ.|Terima kasih kerana sudi mendengar dengan baik.
وَالسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ.|Semoga kesejahteraan, rahmat dan keberkatan Allah dilimpahkan kepada anda semua.`),
}, {
  id: 'k10', format: 'rencana', tema: 'remaja', tajuk: 'مُشْكِلَاتُ الشَّبَابِ وَحُلُولُهَا', ms: 'Masalah remaja dan penyelesaiannya',
  teks: bahagian(`
# Pembuka
الشَّبَابُ قُوَّةُ الوَطَنِ وَأَمَلُ المُسْتَقْبَلِ.|Remaja ialah kekuatan negara dan harapan masa depan.
وَلَكِنَّهُمْ يُوَاجِهُونَ مُشْكِلَاتٍ كَثِيرَةً فِي هَذَا العَصْرِ.|Tetapi mereka menghadapi banyak masalah pada zaman ini.
# Isi 1: ketagihan telefon
المُشْكِلَةُ الأُولَى هِيَ الإِدْمَانُ عَلَى الهَاتِفِ.|Masalah pertama ialah ketagihan telefon.
بَعْضُ الشَّبَابِ يَلْعَبُونَ حَتَّى مُنْتَصَفِ اللَّيْلِ، فَيَتَأَخَّرُونَ عَنِ المَدْرَسَةِ.|Sebahagian remaja bermain hingga tengah malam, lalu lewat ke sekolah.
فَتَتْعَبُ عُيُونُهُمْ، وَتَقِلُّ دَرَجَاتُهُمْ فِي الِامْتِحَانِ.|Akibatnya, mata mereka letih, dan markah mereka merosot dalam peperiksaan.
# Isi 2: kawan yang buruk
المُشْكِلَةُ الثَّانِيَةُ هِيَ الأَصْدِقَاءُ السَّيِّئُونَ.|Masalah kedua ialah kawan-kawan yang buruk.
كَثِيرٌ مِنَ الشَّبَابِ بَدَؤُوا التَّدْخِينَ لِأَنَّ أَصْدِقَاءَهُمْ يُدَخِّنُونَ.|Ramai remaja mula merokok kerana kawan-kawan mereka merokok.
وَالصَّدِيقُ مِرْآةُ صَدِيقِهِ، فَيَجِبُ أَنْ نَخْتَارَهُ بِعِنَايَةٍ.|Kawan ialah cermin bagi kawannya, maka kita mesti memilihnya dengan teliti.
# Isi 3: masa lapang
المُشْكِلَةُ الثَّالِثَةُ هِيَ الفَرَاغُ.|Masalah ketiga ialah masa lapang.
فَالشَّابُّ الَّذِي لَا عَمَلَ لَهُ يَقْضِي وَقْتَهُ فِي الشَّوَارِعِ.|Remaja yang tiada kerja menghabiskan masanya di jalanan.
وَقَدْ يَقَعُ فِي مُشْكِلَاتٍ أَكْبَرَ.|Dia mungkin terjebak dalam masalah yang lebih besar.
# Penyelesaian
لِحَلِّ هَذِهِ المُشْكِلَاتِ، يَجِبُ عَلَى الوَالِدَيْنِ أَنْ يَسْتَمِعَا إِلَى أَبْنَائِهِمَا كُلَّ يَوْمٍ.|Untuk menyelesaikan masalah ini, ibu bapa mesti mendengar anak-anak mereka setiap hari.
وَيَجِبُ عَلَى المَدْرَسَةِ أَنْ تُقِيمَ أَنْشِطَةً مُفِيدَةً فِي أَيَّامِ العُطْلَةِ.|Sekolah pula mesti mengadakan aktiviti yang berfaedah pada hari cuti.
وَعَلَى الشَّابِّ نَفْسِهِ أَنْ يَخْتَارَ أَصْدِقَاءَهُ وَيَضَعَ هَدَفًا لِحَيَاتِهِ.|Remaja itu sendiri mesti memilih kawan-kawannya dan menetapkan matlamat hidupnya.
وَالحُكُومَةُ أَيْضًا تُسَاعِدُ الشَّبَابَ بِبِنَاءِ المَلَاعِبِ وَالمَكْتَبَاتِ فِي كُلِّ مَدِينَةٍ.|Kerajaan juga membantu remaja dengan membina padang dan perpustakaan di setiap bandar.
# Penutup
فِي الخِتَامِ، إِذَا صَلَحَ الشَّبَابُ صَلَحَ الوَطَنُ.|Sebagai penutup, apabila baik golongan remaja, baiklah negara.
فَلْنَتَعَاوَنْ جَمِيعًا، الأُسْرَةُ وَالمَدْرَسَةُ وَالمُجْتَمَعُ، حَتَّى يَعِيشَ شَبَابُنَا حَيَاةً سَعِيدَةً.|Maka marilah kita semua bekerjasama, iaitu keluarga, sekolah dan masyarakat, supaya remaja kita menjalani kehidupan yang bahagia.`),
}, {
  id: 'k11', format: 'laporan', tema: 'sukan', tajuk: 'تَقْرِيرٌ عَنْ بُطُولَةِ كُرَةِ القَدَمِ بَيْنَ المَدَارِسِ', ms: 'Laporan kejohanan bola sepak antara sekolah',
  teks: bahagian(`
# Pembuka: apa, bila, di mana, siapa
أُقِيمَتْ بُطُولَةُ كُرَةِ القَدَمِ بَيْنَ المَدَارِسِ فِي مَلْعَبِ المَدِينَةِ يَوْمَ الأَحَدِ، الثَّالِثَ مِنْ أُكْتُوبَر.|Kejohanan bola sepak antara sekolah diadakan di padang bandar pada hari Ahad, 3 Oktober.
شَارَكَتْ فِيهَا ثَمَانِي مَدَارِسَ، وَحَضَرَ كَثِيرٌ مِنَ الآبَاءِ وَالأُمَّهَاتِ.|Lapan buah sekolah menyertainya, dan ramai ibu bapa hadir.
# Tujuan
هَدَفُ البُطُولَةِ تَشْجِيعُ الطُّلَّابِ عَلَى الرِّيَاضَةِ وَتَقْوِيَةُ العَلَاقَاتِ بَيْنَ المَدَارِسِ.|Tujuan kejohanan ini ialah menggalakkan pelajar bersukan dan menguatkan hubungan antara sekolah.
# Perjalanan program
اِفْتَتَحَ مُدِيرُ التَّعْلِيمِ البُطُولَةَ فِي السَّاعَةِ التَّاسِعَةِ صَبَاحًا.|Pengarah Pendidikan merasmikan kejohanan pada pukul sembilan pagi.
لَعِبَ فَرِيقُ مَدْرَسَتِنَا ثَلَاثَ مُبَارَيَاتٍ، وَوَصَلَ إِلَى المُبَارَاةِ الأَخِيرَةِ.|Pasukan sekolah kami bermain dalam tiga perlawanan, dan mara ke perlawanan akhir.
كَانَتِ المُبَارَاةُ الأَخِيرَةُ صَعْبَةً، لِأَنَّ الفَرِيقَ الآخَرَ كَانَ قَوِيًّا.|Perlawanan akhir itu sukar, kerana pasukan yang satu lagi kuat.
وَفَازَ فَرِيقُنَا بِهَدَفٍ وَاحِدٍ سَجَّلَهُ اللَّاعِبُ حَمْزَةُ فِي الدَّقِيقَةِ الأَخِيرَةِ.|Pasukan kami menang dengan satu gol yang dijaringkan oleh Hamzah pada minit terakhir.
وَكَانَ الجُمْهُورُ يُشَجِّعُ اللَّاعِبِينَ بِحَمَاسَةٍ.|Para penonton pula menyokong para pemain dengan bersemangat.
ثُمَّ وَزَّعَ مُدِيرُ التَّعْلِيمِ المِيدَالِيَّاتِ وَالجَوَائِزَ عَلَى الفَائِزِينَ.|Kemudian Pengarah Pendidikan mengagihkan pingat dan hadiah kepada para pemenang.
# Penutup: kesan dan cadangan
اِنْتَهَتِ البُطُولَةُ فِي السَّاعَةِ السَّادِسَةِ مَسَاءً، وَرَجَعَ الجَمِيعُ مَسْرُورِينَ.|Kejohanan berakhir pada pukul enam petang, dan semua orang pulang dengan gembira.
تَعَلَّمَ اللَّاعِبُونَ أَنَّ الفَوْزَ يَحْتَاجُ إِلَى التَّدْرِيبِ وَالتَّعَاوُنِ.|Para pemain belajar bahawa kemenangan memerlukan latihan dan kerjasama.
وَنَقْتَرِحُ أَنْ تُقَامَ البُطُولَةُ القَادِمَةُ فِي عُطْلَةِ نِهَايَةِ العَامِ.|Kami mencadangkan agar kejohanan akan datang diadakan pada cuti akhir tahun.
وَنَشْكُرُ كُلَّ مَنْ سَاعَدَ عَلَى نَجَاحِ هَذَا البَرْنَامَجِ.|Kami berterima kasih kepada semua yang membantu menjayakan program ini.
# Nama penulis dan tarikh
كَتَبَتْهُ: مَرْيَمُ بِنْتُ عَلِيٍّ، كَاتِبَةُ نَادِي الرِّيَاضَةِ|Ditulis oleh: Maryam binti Ali, setiausaha Kelab Sukan
التَّارِيخُ: ٥ أُكْتُوبَر ٢٠٢٧|Tarikh: 5 Oktober 2027`),
}, {
  id: 'k12', format: 'rencana', tema: 'guru', tajuk: 'أُرِيدُ أَنْ أَكُونَ مُعَلِّمًا', ms: 'Saya mahu menjadi guru',
  teks: bahagian(`
# Pembuka
يُرِيدُ بَعْضُ الطُّلَّابِ أَنْ يَكُونُوا أَطِبَّاءَ أَوْ مُهَنْدِسِينَ، وَأُرِيدُ أَنَا أَنْ أَكُونَ مُعَلِّمًا.|Sebahagian pelajar mahu menjadi doktor atau jurutera, manakala saya mahu menjadi guru.
فَالتَّعْلِيمُ مِهْنَةٌ شَرِيفَةٌ يَحْتَاجُ إِلَيْهَا كُلُّ مُجْتَمَعٍ.|Pendidikan ialah kerjaya mulia yang diperlukan oleh setiap masyarakat.
# Isi 1: guru menyebarkan ilmu
أَوَّلًا، المُعَلِّمُ يَنْشُرُ العِلْمَ.|Pertama, guru menyebarkan ilmu.
فَكُلُّ طَبِيبٍ وَوَزِيرٍ وَجُنْدِيٍّ كَانَ طَالِبًا أَمَامَ مُعَلِّمٍ.|Setiap doktor, menteri dan askar pernah menjadi pelajar di hadapan seorang guru.
# Isi 2: guru mendidik akhlak
ثَانِيًا، المُعَلِّمُ يُرَبِّي طُلَّابَهُ قَبْلَ أَنْ يَشْرَحَ لَهُمُ الدُّرُوسَ.|Kedua, guru mendidik para pelajarnya sebelum menerangkan pelajaran kepada mereka.
فَهُوَ يُعَلِّمُهُمُ الصِّدْقَ وَالنِّظَامَ وَاحْتِرَامَ الكِبَارِ.|Dia mengajar mereka kejujuran, disiplin dan sikap menghormati orang tua.
# Isi 3: guru juga belajar
ثَالِثًا، المُعَلِّمُ يَتَعَلَّمُ كُلَّ يَوْمٍ، لِأَنَّ أَسْئِلَةَ الطُّلَّابِ لَا تَنْتَهِي.|Ketiga, guru belajar setiap hari, kerana soalan pelajar tidak pernah habis.
فَهُوَ يَقْرَأُ الكُتُبَ الجَدِيدَةَ لِيُجِيبَ عَنْهَا جَوَابًا صَحِيحًا.|Dia membaca buku-buku baharu supaya dapat menjawabnya dengan betul.
# Isi 4: cabaran
وَلَكِنَّ هَذِهِ المِهْنَةَ لَيْسَتْ سَهْلَةً.|Tetapi kerjaya ini tidak mudah.
يُصَحِّحُ المُعَلِّمُ الدَّفَاتِرَ فِي اللَّيْلِ، وَيَصْبِرُ عَلَى أَخْطَاءِ طُلَّابِهِ فِي النَّهَارِ.|Guru menyemak buku latihan pada waktu malam, dan bersabar dengan kesilapan para pelajarnya pada waktu siang.
وَلَكِنَّ تَعَبَهُ يَزُولُ عِنْدَمَا يَرَى نَجَاحَهُمْ.|Tetapi keletihannya hilang apabila dia melihat kejayaan mereka.
# Isi 5: persediaan saya
لِذَلِكَ، يَجِبُ أَنْ أَجْتَهِدَ فِي دُرُوسِي حَتَّى أَدْخُلَ الجَامِعَةَ.|Oleh sebab itu, saya mesti bersungguh-sungguh dalam pelajaran sehingga saya masuk universiti.
وَيَجِبُ أَيْضًا أَنْ أَتَعَلَّمَ الصَّبْرَ وَحُسْنَ الكَلَامِ.|Saya juga mesti belajar bersabar dan bertutur dengan baik.
وَأَنَا الآنَ أُسَاعِدُ أَخِي الصَّغِيرَ فِي وَاجِبَاتِهِ كُلَّ مَسَاءٍ.|Sekarang saya membantu adik lelaki saya membuat kerja rumahnya setiap petang.
# Penutup
فِي الخِتَامِ، أَشْكُرُ كُلَّ مُعَلِّمٍ عَلَّمَنِي.|Sebagai penutup, saya berterima kasih kepada setiap guru yang mengajar saya.
وَأَرْجُو أَنْ أَقِفَ يَوْمًا أَمَامَ طُلَّابِي كَمَا يَقِفُ مُعَلِّمِي أَمَامِي الآنَ.|Saya berharap suatu hari nanti saya berdiri di hadapan pelajar saya sebagaimana guru saya berdiri di hadapan saya sekarang.`),
}];

// ---------- frasa siap pakai ----------
export const FRASA_KARANGAN = [
  { n: 'Membuka karangan', isi: baris(`
مِنَ المَعْرُوفِ أَنَّ الصِّحَّةَ مُهِمَّةٌ|Sedia maklum bahawa kesihatan itu penting
فِي هَذَا العَصْرِ|pada zaman ini
يَسُرُّنِي أَنْ أَتَكَلَّمَ عَنْ|saya gembira untuk bercakap tentang
أَكْتُبُ إِلَيْكَ هَذِهِ الرِّسَالَةَ لِأُخْبِرَكَ عَنْ|saya menulis surat ini untuk memberitahu kamu tentang`) },
  { n: 'Menyusun isi', isi: baris(`
أَوَّلًا، ثَانِيًا، ثَالِثًا|pertama, kedua, ketiga
بِالإِضَافَةِ إِلَى ذَلِكَ|selain itu
عَلَى سَبِيلِ المِثَالِ|sebagai contoh
مِنْ جِهَةٍ أُخْرَى|dari sudut yang lain`) },
  { n: 'Memberi sebab dan akibat', isi: baris(`
لِأَنَّ|kerana (diikuti isim yang manshub)
لِذَلِكَ|oleh sebab itu
بِسَبَبِ|disebabkan oleh (diikuti isim yang majrur)
حَتَّى|supaya, sehingga (diikuti mudhari' yang manshub)`) },
  { n: 'Memberi pendapat dan nasihat', isi: baris(`
فِي رَأْيِي|pada pendapat saya
يَجِبُ عَلَيْنَا أَنْ|kita mesti
يَنْبَغِي لَنَا أَنْ|kita sepatutnya
مِنَ المُهِمِّ أَنْ|penting untuk`) },
  { n: 'Menutup karangan', isi: baris(`
فِي الخِتَامِ|sebagai penutup
نَرْجُو أَنْ|kami berharap agar
شُكْرًا لَكُمْ عَلَى حُسْنِ الِاسْتِمَاعِ|terima kasih kerana sudi mendengar dengan baik
وَالسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ|salam penutup`) },
];

// ---------- skema penandaan (ikut skema percubaan SBP 2026) ----------
export const SKEMA120 = [
  { id: 'kosa', n: 'Kosa kata dan ejaan', had: 10, aras: [[[8, 9, 10], 'Cemerlang', 'Perkataan pelbagai dan tepat. Hampir tiada silap ejaan.'], [[4, 5, 6, 7], 'Baik', 'Perkataan biasa yang betul. Ada beberapa silap ejaan.'], [[2, 3], 'Lemah', 'Perkataan terhad, banyak silap ejaan, atau lari daripada tajuk.']] },
  { id: 'tata', n: 'Tatabahasa', had: 7, aras: [[[6, 7], 'Cemerlang', 'Jantina, bilangan, baris akhir dan huruf jar hampir semua betul.'], [[3, 4, 5], 'Baik', 'Ada beberapa silap, tetapi ayat masih jelas.'], [[2], 'Lemah', 'Banyak silap sehingga ayat susah difahami.']] },
  { id: 'gaya', n: 'Gaya bahasa', had: 5, aras: [[[5], 'Cemerlang', 'Ayat lancar, ada frasa menarik dan kata hubung.'], [[3, 4], 'Baik', 'Ayat betul tetapi biasa.'], [[2], 'Lemah', 'Ayat pendek yang berulang.']] },
  { id: 'susun', n: 'Susunan dan format', had: 3, aras: [[[3], 'Cemerlang', 'Pembuka, isi dan penutup bersambung. Format lengkap.'], [[2], 'Baik', 'Susunan ada, tetapi format kurang satu atau dua bahagian.'], [[1], 'Lemah', 'Idea bercampur atau tiada format.']] },
];
// Had markah kosa kata jika karangan terlalu pendek: [bilangan perkataan kurang daripada, had]
export const HAD_KOSA = [[10, 0], [20, 4], [30, 5], [40, 6], [50, 7]];
export const hadKosa = n => (HAD_KOSA.find(([k]) => n < k) || [0, 10])[1];
// Teks penuh untuk kiraan dan paparan
export const ayatRajah = r => [r.buka, ...r.cabang.map(c => [c[2], c[3]]), r.tutup];
export const ayatKarangan = k => k.teks.flatMap(b => b.ayat);
