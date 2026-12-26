// Bank kosa kata mengikut tema SPM. Setiap baris: perkataan | jamak atau mudhari' | maksud.
const T = (id, n, teks) => ({ id, n, kata: teks.trim().split('\n').map(b => { const [a, j, m] = b.split('|').map(x => x.trim()); return { a, j, m, t: id }; }) });
export const TEMA = [
  T('keluarga', 'Keluarga dan rumah', `
أُسْرَةٌ|أُسَرٌ|keluarga
أَبٌ|آبَاءٌ|ayah
أُمٌّ|أُمَّهَاتٌ|ibu
وَالِدَانِ||ibu bapa
اِبْنٌ|أَبْنَاءٌ|anak lelaki
بِنْتٌ|بَنَاتٌ|anak perempuan
أَخٌ|إِخْوَةٌ|saudara lelaki
أُخْتٌ|أَخَوَاتٌ|saudara perempuan
جَدٌّ|أَجْدَادٌ|datuk
جَدَّةٌ|جَدَّاتٌ|nenek
عَمٌّ|أَعْمَامٌ|bapa saudara (sebelah ayah)
عَمَّةٌ|عَمَّاتٌ|ibu saudara (sebelah ayah)
خَالٌ|أَخْوَالٌ|bapa saudara (sebelah ibu)
خَالَةٌ|خَالَاتٌ|ibu saudara (sebelah ibu)
قَرِيبٌ|أَقَارِبُ|saudara-mara
طِفْلٌ|أَطْفَالٌ|kanak-kanak
شَابٌّ|شَبَابٌ|pemuda
رَجُلٌ|رِجَالٌ|orang lelaki
اِمْرَأَةٌ|نِسَاءٌ|orang perempuan
صَدِيقٌ|أَصْدِقَاءُ|kawan
جَارٌ|جِيرَانٌ|jiran
ضَيْفٌ|ضُيُوفٌ|tetamu
بَيْتٌ|بُيُوتٌ|rumah
غُرْفَةٌ|غُرَفٌ|bilik
مَطْبَخٌ|مَطَابِخُ|dapur
حَيَاةٌ||kehidupan
سَعَادَةٌ||kebahagiaan
مَحَبَّةٌ||kasih sayang
طَاعَةٌ||ketaatan
رِعَايَةٌ||penjagaan
مَسْؤُولِيَّةٌ|مَسْؤُولِيَّاتٌ|tanggungjawab
هَدِيَّةٌ|هَدَايَا|hadiah`),
  T('sekolah', 'Sekolah dan ilmu', `
مَدْرَسَةٌ|مَدَارِسُ|sekolah
فَصْلٌ|فُصُولٌ|bilik darjah
مُعَلِّمٌ|مُعَلِّمُونَ|guru
أُسْتَاذٌ|أَسَاتِذَةٌ|ustaz, profesor
طَالِبٌ|طُلَّابٌ|pelajar
مُدِيرٌ|مُدِيرُونَ|pengetua, pengurus
مَكْتَبَةٌ|مَكْتَبَاتٌ|perpustakaan
كِتَابٌ|كُتُبٌ|buku
دَرْسٌ|دُرُوسٌ|pelajaran
وَاجِبٌ|وَاجِبَاتٌ|tugasan, kewajipan
اِمْتِحَانٌ|اِمْتِحَانَاتٌ|peperiksaan
سُؤَالٌ|أَسْئِلَةٌ|soalan
جَوَابٌ|أَجْوِبَةٌ|jawapan
مَادَّةٌ|مَوَادُّ|mata pelajaran
لُغَةٌ|لُغَاتٌ|bahasa
كَلِمَةٌ|كَلِمَاتٌ|perkataan, ucapan
جُمْلَةٌ|جُمَلٌ|ayat
عِلْمٌ|عُلُومٌ|ilmu
مَعْرِفَةٌ|مَعَارِفُ|pengetahuan
قِرَاءَةٌ||pembacaan
كِتَابَةٌ||penulisan
مُذَاكَرَةٌ||mengulang kaji
نَجَاحٌ||kejayaan
فَشَلٌ||kegagalan
نَتِيجَةٌ|نَتَائِجُ|keputusan
دَرَجَةٌ|دَرَجَاتٌ|markah
جَائِزَةٌ|جَوَائِزُ|hadiah kemenangan
مُسَابَقَةٌ|مُسَابَقَاتٌ|pertandingan
نَشَاطٌ|أَنْشِطَةٌ|aktiviti
قَاعَةٌ|قَاعَاتٌ|dewan
سَاحَةٌ|سَاحَاتٌ|perkarangan
مُخْتَبَرٌ|مُخْتَبَرَاتٌ|makmal
بَرْنَامَجٌ|بَرَامِجُ|program
مُسْتَقْبَلٌ||masa depan
هَدَفٌ|أَهْدَافٌ|matlamat`),
  T('sihat', 'Badan dan kesihatan', `
صِحَّةٌ||kesihatan
جِسْمٌ|أَجْسَامٌ|badan
عَقْلٌ|عُقُولٌ|akal
قَلْبٌ|قُلُوبٌ|hati, jantung
رَأْسٌ|رُؤُوسٌ|kepala
عَيْنٌ|عُيُونٌ|mata
أُذُنٌ|آذَانٌ|telinga
يَدٌ|أَيْدٍ|tangan
قَدَمٌ|أَقْدَامٌ|kaki
سِنٌّ|أَسْنَانٌ|gigi
مَرَضٌ|أَمْرَاضٌ|penyakit
مَرِيضٌ|مَرْضَى|pesakit
طَبِيبٌ|أَطِبَّاءُ|doktor
مُمَرِّضَةٌ|مُمَرِّضَاتٌ|jururawat
مُسْتَشْفًى|مُسْتَشْفَيَاتٌ|hospital
دَوَاءٌ|أَدْوِيَةٌ|ubat
عِلَاجٌ||rawatan
وِقَايَةٌ||pencegahan
نَوْمٌ||tidur
رَاحَةٌ||rehat
تَعَبٌ||keletihan
نَظَافَةٌ||kebersihan
غِذَاءٌ|أَغْذِيَةٌ|makanan berkhasiat
سُمْنَةٌ||kegemukan
تَدْخِينٌ||merokok
عَادَةٌ|عَادَاتٌ|tabiat
قُوَّةٌ||kekuatan
ضَعْفٌ||kelemahan
سَلِيمٌ||sihat, sejahtera
مُتَوَازِنٌ||seimbang`),
  T('sukan', 'Sukan', `
رِيَاضَةٌ|رِيَاضَاتٌ|sukan
لَاعِبٌ|لَاعِبُونَ|pemain
فَرِيقٌ|فِرَقٌ|pasukan
مُدَرِّبٌ|مُدَرِّبُونَ|jurulatih
مُبَارَاةٌ|مُبَارَيَاتٌ|perlawanan
مَلْعَبٌ|مَلَاعِبُ|padang permainan
كُرَةٌ|كُرَاتٌ|bola
كُرَةُ القَدَمِ||bola sepak
كُرَةُ السَّلَّةِ||bola keranjang
سِبَاحَةٌ||berenang
جَرْيٌ||berlari
مَشْيٌ||berjalan kaki
سِبَاقٌ|سِبَاقَاتٌ|perlumbaan
تَدْرِيبٌ|تَدْرِيبَاتٌ|latihan
فَوْزٌ||kemenangan
هَزِيمَةٌ||kekalahan
فَائِزٌ|فَائِزُونَ|pemenang
جُمْهُورٌ|جَمَاهِيرُ|para penonton
حَكَمٌ|حُكَّامٌ|pengadil
مِيدَالِيَّةٌ|مِيدَالِيَّاتٌ|pingat
لِيَاقَةٌ||kecergasan
تَسَلُّقُ الجِبَالِ||mendaki gunung
رُكُوبُ الدَّرَّاجَةِ||menunggang basikal
سُرْعَةٌ||kelajuan
مُنَافَسَةٌ|مُنَافَسَاتٌ|persaingan
بُطُولَةٌ|بُطُولَاتٌ|kejohanan
بَطَلٌ|أَبْطَالٌ|juara, wira
تَشْجِيعٌ||galakan, sorakan`),
  T('teknologi', 'Internet dan teknologi', `
الإِنْتَرْنِت||internet
تِكْنُولُوجِيَا||teknologi
حَاسُوبٌ|حَوَاسِيبُ|komputer
هَاتِفٌ|هَوَاتِفُ|telefon
هَاتِفٌ ذَكِيٌّ||telefon pintar
شَاشَةٌ|شَاشَاتٌ|skrin
مَوْقِعٌ|مَوَاقِعُ|laman, tapak
شَبَكَةٌ|شَبَكَاتٌ|rangkaian
رِسَالَةٌ|رَسَائِلُ|surat, mesej
بَرِيدٌ إِلِكْتُرُونِيٌّ||e-mel
مَعْلُومَةٌ|مَعْلُومَاتٌ|maklumat
خَبَرٌ|أَخْبَارٌ|berita
صُورَةٌ|صُوَرٌ|gambar
وَسِيلَةٌ|وَسَائِلُ|cara, kemudahan
وَسَائِلُ التَّوَاصُلِ||media sosial
مُسْتَخْدِمٌ|مُسْتَخْدِمُونَ|pengguna
اِسْتِخْدَامٌ||penggunaan
بَحْثٌ|بُحُوثٌ|carian, kajian
اِتِّصَالٌ|اِتِّصَالَاتٌ|perhubungan
خِدْمَةٌ|خِدْمَاتٌ|perkhidmatan
فَائِدَةٌ|فَوَائِدُ|faedah
ضَرَرٌ|أَضْرَارٌ|mudarat
خَطَرٌ|أَخْطَارٌ|bahaya
إِدْمَانٌ||ketagihan
سَلْبِيٌّ||negatif
إِيجَابِيٌّ||positif
عَصْرٌ|عُصُورٌ|zaman
عَالَمٌ||dunia
كَلِمَةُ السِّرِّ||kata laluan`),
  T('kerjaya', 'Universiti dan kerjaya', `
جَامِعَةٌ|جَامِعَاتٌ|universiti
كُلِّيَّةٌ|كُلِّيَّاتٌ|fakulti, kolej
تَخَصُّصٌ|تَخَصُّصَاتٌ|bidang pengkhususan
شَهَادَةٌ|شَهَادَاتٌ|sijil
مِنْحَةٌ|مِنَحٌ|biasiswa
دِرَاسَةٌ|دِرَاسَاتٌ|pengajian
تَخَرُّجٌ||tamat pengajian
مُحَاضَرَةٌ|مُحَاضَرَاتٌ|kuliah
مُحَاضِرٌ|مُحَاضِرُونَ|pensyarah
عَمَلٌ|أَعْمَالٌ|kerja, amalan
مِهْنَةٌ|مِهَنٌ|pekerjaan
وَظِيفَةٌ|وَظَائِفُ|jawatan
مُوَظَّفٌ|مُوَظَّفُونَ|kakitangan
مُهَنْدِسٌ|مُهَنْدِسُونَ|jurutera
شُرْطِيٌّ|شُرْطَةٌ|anggota polis
جُنْدِيٌّ|جُنُودٌ|askar
تَاجِرٌ|تُجَّارٌ|peniaga
فَلَّاحٌ|فَلَّاحُونَ|petani
سَائِقٌ|سَائِقُونَ|pemandu
مُتَرْجِمٌ|مُتَرْجِمُونَ|penterjemah
مُحَامٍ|مُحَامُونَ|peguam
شَرِكَةٌ|شَرِكَاتٌ|syarikat
مَكْتَبٌ|مَكَاتِبُ|pejabat, meja
رَاتِبٌ|رَوَاتِبُ|gaji
خِبْرَةٌ|خِبْرَاتٌ|pengalaman
مَهَارَةٌ|مَهَارَاتٌ|kemahiran
فُرْصَةٌ|فُرَصٌ|peluang
اِجْتِمَاعٌ|اِجْتِمَاعَاتٌ|mesyuarat, perjumpaan
طُمُوحٌ|طُمُوحَاتٌ|cita-cita`),
  T('akhlak', 'Akhlak dan maruah', `
خُلُقٌ|أَخْلَاقٌ|akhlak
أَدَبٌ|آدَابٌ|adab
صِدْقٌ||kejujuran
أَمَانَةٌ||amanah
إِخْلَاصٌ||keikhlasan
اِحْتِرَامٌ||penghormatan
تَعَاوُنٌ||kerjasama
تَوَاضُعٌ||sifat merendah diri
صَبْرٌ||kesabaran
شُكْرٌ||kesyukuran, terima kasih
كَرَمٌ||kemurahan hati
رَحْمَةٌ||belas kasihan
عَدْلٌ||keadilan
شَجَاعَةٌ||keberanian
كَذِبٌ||pembohongan
خِيَانَةٌ||pengkhianatan
تَكَبُّرٌ||kesombongan
كَسَلٌ||kemalasan
غَضَبٌ||kemarahan
حَسَدٌ||kedengkian
كَرَامَةٌ||maruah
مُرُوءَةٌ||maruah, budi pekerti mulia
قُدْوَةٌ||contoh teladan
مُجْتَهِدٌ|مُجْتَهِدُونَ|rajin
مُخْلِصٌ|مُخْلِصُونَ|ikhlas
صَادِقٌ|صَادِقُونَ|jujur
كَرِيمٌ|كُرَمَاءُ|pemurah, mulia
شُجَاعٌ|شُجْعَانٌ|berani
مُهَذَّبٌ|مُهَذَّبُونَ|beradab
نَصِيحَةٌ|نَصَائِحُ|nasihat
خَيْرٌ||kebaikan
شَرٌّ||kejahatan`),
  T('masyarakat', 'Masyarakat dan sukarela', `
مُجْتَمَعٌ|مُجْتَمَعَاتٌ|masyarakat
مُوَاطِنٌ|مُوَاطِنُونَ|warganegara
وَطَنٌ|أَوْطَانٌ|tanah air
شَعْبٌ|شُعُوبٌ|rakyat
حُكُومَةٌ|حُكُومَاتٌ|kerajaan
وَزِيرٌ|وُزَرَاءُ|menteri
مُتَطَوِّعٌ|مُتَطَوِّعُونَ|sukarelawan
عَمَلٌ تَطَوُّعِيٌّ||kerja sukarela
جَمْعِيَّةٌ|جَمْعِيَّاتٌ|persatuan
مُنَظَّمَةٌ|مُنَظَّمَاتٌ|pertubuhan
فَقِيرٌ|فُقَرَاءُ|orang miskin
غَنِيٌّ|أَغْنِيَاءُ|orang kaya
يَتِيمٌ|أَيْتَامٌ|anak yatim
مِسْكِينٌ|مَسَاكِينُ|orang yang susah
مُسِنٌّ|مُسِنُّونَ|warga emas
دَارُ الأَيْتَامِ||rumah anak yatim
دَارُ المُسِنِّينَ||rumah warga emas
مُسَاعَدَةٌ|مُسَاعَدَاتٌ|bantuan
تَبَرُّعٌ|تَبَرُّعَاتٌ|derma
صَدَقَةٌ|صَدَقَاتٌ|sedekah
فَيَضَانٌ|فَيَضَانَاتٌ|banjir
ضَحِيَّةٌ|ضَحَايَا|mangsa
حَرِيقٌ|حَرَائِقُ|kebakaran
حَادِثٌ|حَوَادِثُ|kemalangan
مُشْكِلَةٌ|مُشْكِلَاتٌ|masalah
حَلٌّ|حُلُولٌ|penyelesaian
سَلَامٌ||keamanan, salam
أَمْنٌ||keselamatan
قَانُونٌ|قَوَانِينُ|undang-undang
وَحْدَةٌ||perpaduan`),
  T('alam', 'Alam dan perjalanan', `
بِيئَةٌ|بِيئَاتٌ|alam sekitar
طَبِيعَةٌ||alam semula jadi
شَجَرَةٌ|أَشْجَارٌ|pokok
زَهْرَةٌ|زُهُورٌ|bunga
نَهْرٌ|أَنْهَارٌ|sungai
بَحْرٌ|بِحَارٌ|laut
جَبَلٌ|جِبَالٌ|gunung
شَاطِئٌ|شَوَاطِئُ|pantai
جَزِيرَةٌ|جُزُرٌ|pulau
غَابَةٌ|غَابَاتٌ|hutan
سَمَاءٌ|سَمَاوَاتٌ|langit
أَرْضٌ|أَرَاضٍ|bumi, tanah
هَوَاءٌ||udara
مَطَرٌ|أَمْطَارٌ|hujan
شَمْسٌ||matahari
قَمَرٌ|أَقْمَارٌ|bulan di langit
تَلَوُّثٌ||pencemaran
قُمَامَةٌ||sampah
إِعَادَةُ التَّدْوِيرِ||kitar semula
رِحْلَةٌ|رِحْلَاتٌ|lawatan, perjalanan
سَفَرٌ|أَسْفَارٌ|pengembaraan
سِيَاحَةٌ||pelancongan
سَائِحٌ|سُيَّاحٌ|pelancong
فُنْدُقٌ|فَنَادِقُ|hotel
مَطَارٌ|مَطَارَاتٌ|lapangan terbang
طَائِرَةٌ|طَائِرَاتٌ|kapal terbang
قِطَارٌ|قِطَارَاتٌ|kereta api
حَافِلَةٌ|حَافِلَاتٌ|bas
سَفِينَةٌ|سُفُنٌ|kapal laut
مُتْحَفٌ|مَتَاحِفُ|muzium
مَنْظَرٌ|مَنَاظِرُ|pemandangan
مَدِينَةٌ|مُدُنٌ|bandar
قَرْيَةٌ|قُرًى|kampung
دَوْلَةٌ|دُوَلٌ|negara
مَالِيزِيَا||Malaysia`),
  T('makanan', 'Makanan dan beli-belah', `
طَعَامٌ|أَطْعِمَةٌ|makanan
مَاءٌ|مِيَاهٌ|air
أَرُزٌّ||nasi, beras
خُبْزٌ||roti
لَحْمٌ|لُحُومٌ|daging
سَمَكٌ|أَسْمَاكٌ|ikan
دَجَاجٌ||ayam
بَيْضٌ||telur
حَلِيبٌ||susu
شَايٌ||teh
قَهْوَةٌ||kopi
عَصِيرٌ||jus
سُكَّرٌ||gula
مِلْحٌ||garam
فَاكِهَةٌ|فَوَاكِهُ|buah-buahan
خَضْرَاوَاتٌ||sayur-sayuran
تُفَّاحٌ||epal
مَوْزٌ||pisang
فَطُورٌ||sarapan
غَدَاءٌ||makan tengah hari
عَشَاءٌ||makan malam
مَطْعَمٌ|مَطَاعِمُ|restoran
سُوقٌ|أَسْوَاقٌ|pasar
دُكَّانٌ|دَكَاكِينُ|kedai
سِعْرٌ|أَسْعَارٌ|harga
مَالٌ|أَمْوَالٌ|wang, harta
بِضَاعَةٌ|بَضَائِعُ|barangan
بَائِعٌ|بَائِعُونَ|penjual
مُسْتَهْلِكٌ|مُسْتَهْلِكُونَ|pengguna barangan
مَلَابِسُ||pakaian
حِذَاءٌ|أَحْذِيَةٌ|kasut
تَخْفِيضٌ|تَخْفِيضَاتٌ|potongan harga`),
  T('masa', 'Masa dan hari', `
يَوْمٌ|أَيَّامٌ|hari
أُسْبُوعٌ|أَسَابِيعُ|minggu
شَهْرٌ|أَشْهُرٌ|bulan
سَنَةٌ|سَنَوَاتٌ|tahun
عَامٌ|أَعْوَامٌ|tahun
سَاعَةٌ|سَاعَاتٌ|jam
دَقِيقَةٌ|دَقَائِقُ|minit
وَقْتٌ|أَوْقَاتٌ|masa
صَبَاحٌ||pagi
ظُهْرٌ||tengah hari
مَسَاءٌ||petang
لَيْلٌ||malam
نَهَارٌ||siang
أَمْسِ||semalam
اليَوْمَ||hari ini
غَدًا||esok
الآنَ||sekarang
دَائِمًا||sentiasa
أَحْيَانًا||kadang-kadang
عُطْلَةٌ|عُطَلٌ|cuti
عِيدٌ|أَعْيَادٌ|hari raya
الأَحَدُ||Ahad
الِاثْنَيْنِ||Isnin
الثُّلَاثَاءُ||Selasa
الأَرْبِعَاءُ||Rabu
الخَمِيسُ||Khamis
الجُمُعَةُ||Jumaat
السَّبْتُ||Sabtu`),
  T('sifat', 'Kata sifat', `
كَبِيرٌ|كِبَارٌ|besar
صَغِيرٌ|صِغَارٌ|kecil
جَدِيدٌ|جُدُدٌ|baharu
قَدِيمٌ|قُدَمَاءُ|lama
جَمِيلٌ||cantik
طَوِيلٌ|طِوَالٌ|panjang, tinggi
قَصِيرٌ|قِصَارٌ|pendek
سَهْلٌ||mudah
صَعْبٌ||susah
كَثِيرٌ||banyak
قَلِيلٌ||sedikit
بَعِيدٌ||jauh
غَالٍ||mahal
رَخِيصٌ||murah
حَارٌّ||panas
بَارِدٌ||sejuk
سَرِيعٌ||laju, cepat
بَطِيءٌ||perlahan
قَوِيٌّ|أَقْوِيَاءُ|kuat
ضَعِيفٌ|ضُعَفَاءُ|lemah
نَظِيفٌ||bersih
وَسِخٌ||kotor
وَاسِعٌ||luas
ضَيِّقٌ||sempit
سَعِيدٌ|سُعَدَاءُ|bahagia
حَزِينٌ||sedih
مَشْغُولٌ|مَشْغُولُونَ|sibuk
مُفِيدٌ||berfaedah
ضَارٌّ||memudaratkan
مُهِمٌّ||penting
مُخْتَلِفٌ||berbeza
مَشْهُورٌ|مَشْهُورُونَ|terkenal
مُنَاسِبٌ||sesuai
مُمْتِعٌ||menyeronokkan
مُزْدَحِمٌ||sesak
هَادِئٌ||tenang
مُمْتَازٌ|مُمْتَازُونَ|cemerlang`),
  T('kerja', 'Kata kerja yang kerap', `
ذَهَبَ|يَذْهَبُ|pergi
رَجَعَ|يَرْجِعُ|pulang
وَصَلَ|يَصِلُ|tiba
أَكَلَ|يَأْكُلُ|makan
شَرِبَ|يَشْرَبُ|minum
تَنَاوَلَ|يَتَنَاوَلُ|mengambil makanan
نَامَ|يَنَامُ|tidur
اِسْتَيْقَظَ|يَسْتَيْقِظُ|bangun
قَرَأَ|يَقْرَأُ|membaca
كَتَبَ|يَكْتُبُ|menulis
قَالَ|يَقُولُ|berkata
سَأَلَ|يَسْأَلُ|bertanya
أَجَابَ|يُجِيبُ|menjawab
زَارَ|يَزُورُ|melawat
اِشْتَرَى|يَشْتَرِي|membeli
بَاعَ|يَبِيعُ|menjual
أَحَبَّ|يُحِبُّ|suka
أَرَادَ|يُرِيدُ|mahu
اِسْتَطَاعَ|يَسْتَطِيعُ|mampu
بَدَأَ|يَبْدَأُ|bermula
اِنْتَهَى|يَنْتَهِي|tamat
سَاعَدَ|يُسَاعِدُ|membantu
شَارَكَ|يُشَارِكُ|menyertai
اِحْتَرَمَ|يَحْتَرِمُ|menghormati
حَافَظَ|يُحَافِظُ|menjaga
اِهْتَمَّ|يَهْتَمُّ|mengambil berat
اِعْتَنَى|يَعْتَنِي|merawat, menjaga
شَجَّعَ|يُشَجِّعُ|menggalakkan
نَصَحَ|يَنْصَحُ|menasihati
شَكَرَ|يَشْكُرُ|berterima kasih
فَازَ|يَفُوزُ|menang
نَجَحَ|يَنْجَحُ|berjaya
خَسِرَ|يَخْسَرُ|kalah, rugi
تَعَلَّمَ|يَتَعَلَّمُ|belajar
اِجْتَهَدَ|يَجْتَهِدُ|bersungguh-sungguh
اِبْتَعَدَ|يَبْتَعِدُ|menjauhi
مَارَسَ|يُمَارِسُ|melakukan, mengamalkan
أَقَامَ|يُقِيمُ|mengadakan
نَظَّمَ|يُنَظِّمُ|menganjurkan
أَلْقَى|يُلْقِي|menyampaikan ucapan
اِنْتَظَرَ|يَنْتَظِرُ|menunggu
شَاهَدَ|يُشَاهِدُ|menonton
اِسْتَمَعَ|يَسْتَمِعُ|mendengar
شَعَرَ|يَشْعُرُ|berasa
فَرِحَ|يَفْرَحُ|gembira
حَزِنَ|يَحْزَنُ|sedih
أَصْبَحَ|يُصْبِحُ|menjadi
اِسْتَخْدَمَ|يَسْتَخْدِمُ|menggunakan
اِخْتَارَ|يَخْتَارُ|memilih
تَرَكَ|يَتْرُكُ|meninggalkan`),
  T('hubung', 'Kata hubung untuk karangan', `
أَوَّلًا||pertama
ثَانِيًا||kedua
ثَالِثًا||ketiga
أَخِيرًا||akhir sekali
ثُمَّ||kemudian
لِأَنَّ||kerana
لِذَلِكَ||oleh sebab itu
وَلَكِنْ||tetapi
أَيْضًا||juga
كَذَلِكَ||begitu juga
مِثْلُ||seperti
بِسَبَبِ||disebabkan oleh
مِنْ أَجْلِ||demi
عَلَى سَبِيلِ المِثَالِ||sebagai contoh
بِالإِضَافَةِ إِلَى ذَلِكَ||selain itu
فِي الخِتَامِ||sebagai penutup
يَجِبُ عَلَيْنَا أَنْ||kita wajib
يَنْبَغِي أَنْ||sepatutnya
مِنَ المُهِمِّ أَنْ||penting untuk
عِنْدَمَا||apabila
مَعَ||bersama
بِدُونِ||tanpa
جِدًّا||sangat
كُلُّ||setiap, semua
بَعْضُ||sebahagian
كَثِيرٌ مِنْ||banyak daripada`),
];
export const KATA = TEMA.flatMap(t => t.kata);

// Sama maksud dan berlawanan. Setiap baris: perkataan dalam ayat | maksudnya | jawapan | maksud jawapan | ayat | terjemahan | jawapan lain yang diterima
const D = teks => teks.trim().split('\n').map(b => { const [k, m, j, mj, ay, ms, lain = ''] = b.split('|').map(x => x.trim()); return { k, m, j, mj, ay, ms, lain: lain ? lain.split('،').map(x => x.trim()) : [] }; });
export const SINONIM = D(`
تَنَاوَلَ|makan|أَكَلَ|makan|تَنَاوَلَ الوَلَدُ الفَطُورَ|Budak lelaki itu makan sarapan.
النَّجَاحِ|kejayaan|الفَوْزِ|kemenangan|الِاجْتِهَادُ سَبَبُ النَّجَاحِ|Kesungguhan ialah punca kejayaan.
يُسَاعِدُ|membantu|يُعَاوِنُ|membantu|يُسَاعِدُ الطَّالِبُ صَدِيقَهُ|Pelajar itu membantu kawannya.|يُعِينُ
جَيِّدٌ|baik|حَسَنٌ|baik|هَذَا عَمَلٌ جَيِّدٌ|Ini kerja yang baik.
عَلَّمَ|mengajar|دَرَّسَ|mengajar|عَلَّمَ الأُسْتَاذُ الطُّلَّابَ|Ustaz itu mengajar para pelajar.
عَظِيمَةٌ|besar|كَبِيرَةٌ|besar|الصِّحَّةُ نِعْمَةٌ عَظِيمَةٌ|Kesihatan ialah nikmat yang besar.
الطُّلَّابُ|para pelajar|التَّلَامِيذُ|para murid|دَخَلَ الطُّلَّابُ الفَصْلَ|Para pelajar masuk ke bilik darjah.
دَارُ|rumah|بَيْتُ|rumah|هَذِهِ دَارُ جَدِّي|Ini rumah datuk saya.|مَنْزِلُ
مُتَنَوِّعَةٌ|pelbagai|مُخْتَلِفَةٌ|berbeza-beza|فِي السُّوقِ أَطْعِمَةٌ مُتَنَوِّعَةٌ|Di pasar ada pelbagai makanan.
كَثِيرَةٌ|banyak|عَدِيدَةٌ|banyak|لِلرِّيَاضَةِ فَوَائِدُ كَثِيرَةٌ|Sukan mempunyai banyak faedah.
الأُسْرَةُ|keluarga|العَائِلَةُ|keluarga|سَافَرَتِ الأُسْرَةُ إِلَى القَرْيَةِ|Keluarga itu pergi ke kampung.
اللَّوَازِمَ|barang keperluan|الأَدَوَاتِ|peralatan|اِشْتَرَى أَحْمَدُ اللَّوَازِمَ المَدْرَسِيَّةَ|Ahmad membeli barang keperluan sekolah.
السُّرُورُ|kegembiraan|الفَرَحُ|kegembiraan|ظَهَرَ السُّرُورُ عَلَى وَجْهِ الأَبِ|Kegembiraan jelas pada wajah ayah itu.
المَأْكُولَاتِ|makanan|الأَطْعِمَةَ|makanan|أُحِبُّ المَأْكُولَاتِ الصِّحِّيَّةَ|Saya suka makanan yang sihat.
البَدَنَ|badan|الجِسْمَ|badan|الرِّيَاضَةُ تُقَوِّي البَدَنَ|Sukan menguatkan badan.
وَسِيلَةٌ|cara|طَرِيقَةٌ|cara|القِرَاءَةُ وَسِيلَةٌ لِلتَّعَلُّمِ|Membaca ialah satu cara untuk belajar.
اسْتِخْدَامَ|penggunaan|اِسْتِعْمَالَ|penggunaan|تَعَلَّمْتُ اسْتِخْدَامَ الحَاسُوبِ|Saya belajar menggunakan komputer.
البَضَائِعَ|barangan|السِّلَعَ|barangan|يَبِيعُ التَّاجِرُ البَضَائِعَ|Peniaga itu menjual barangan.
يَحْتَرِسُ|berhati-hati|يَحْذَرُ|berwaspada|يَحْتَرِسُ السَّائِقُ مِنَ الحَوَادِثِ|Pemandu itu berhati-hati agar tidak kemalangan.
تَعِيشُ|tinggal|تَسْكُنُ|tinggal|تَعِيشُ جَدَّتِي فِي القَرْيَةِ|Nenek saya tinggal di kampung.
الجَوَائِزَ|hadiah|الهَدَايَا|hadiah|وَزَّعَ المُدِيرُ الجَوَائِزَ|Pengetua itu mengagihkan hadiah.
الأَطْفَالُ|kanak-kanak|الصِّغَارُ|anak-anak kecil|يَلْعَبُ الأَطْفَالُ فِي الحَدِيقَةِ|Kanak-kanak bermain di taman.|الأَوْلَادُ
عَصْرِنَا|zaman kita|زَمَنِنَا|zaman kita|الهَاتِفُ مُهِمٌّ فِي عَصْرِنَا|Telefon penting pada zaman kita.
مَنَافِعُ|manfaat|فَوَائِدُ|faedah|لِلمَاءِ مَنَافِعُ كَثِيرَةٌ|Air mempunyai banyak manfaat.
سَعِيدٌ|gembira|مَسْرُورٌ|gembira|الطَّالِبُ سَعِيدٌ بِنَجَاحِهِ|Pelajar itu gembira dengan kejayaannya.|فَرِحٌ
المُفِيدَةَ|berfaedah|النَّافِعَةَ|bermanfaat|أَقْرَأُ الكُتُبَ المُفِيدَةَ|Saya membaca buku yang berfaedah.
رَجَعَ|pulang|عَادَ|kembali|رَجَعَ الأَبُ مِنَ العَمَلِ|Ayah itu pulang dari tempat kerja.
جَلَسَ|duduk|قَعَدَ|duduk|جَلَسَ الضَّيْفُ عَلَى الكُرْسِيِّ|Tetamu itu duduk di atas kerusi.
حَضَرَ|hadir|جَاءَ|datang|حَضَرَ الوَزِيرُ إِلَى المَدْرَسَةِ|Menteri itu hadir ke sekolah.
سَنَةٍ|tahun|عَامٍ|tahun|نَزُورُ مَكَّةَ كُلَّ سَنَةٍ|Kami melawat Makkah setiap tahun.
مُعَلِّمٌ|guru|مُدَرِّسٌ|guru|أَبِي مُعَلِّمٌ فِي المَدْرَسَةِ|Ayah saya seorang guru di sekolah.|أُسْتَاذٌ
أَرْسَلَ|menghantar|بَعَثَ|menghantar|أَرْسَلَ أَخِي رِسَالَةً|Abang saya menghantar sepucuk surat.
العُطْلَةِ|cuti|الإِجَازَةِ|cuti|سَافَرْنَا فِي أَيَّامِ العُطْلَةِ|Kami mengembara pada hari cuti.
ثَمَنُ|harga|سِعْرُ|harga|مَا ثَمَنُ هَذَا القَمِيصِ؟|Berapakah harga baju ini?
ضَرُورِيٌّ|penting, perlu|مُهِمٌّ|penting|المَاءُ ضَرُورِيٌّ لِلجِسْمِ|Air penting untuk badan.
غَنِيٌّ|kaya|ثَرِيٌّ|kaya|التَّاجِرُ رَجُلٌ غَنِيٌّ|Peniaga itu seorang yang kaya.
طَرِيقِ|jalan|سَبِيلِ|jalan|الِاجْتِهَادُ أَوَّلُ طَرِيقِ النَّجَاحِ|Kesungguhan ialah permulaan jalan kejayaan.
مُتَفَوِّقٌ|cemerlang|مُمْتَازٌ|cemerlang|أَحْمَدُ طَالِبٌ مُتَفَوِّقٌ|Ahmad ialah pelajar yang cemerlang.
شَاهَدْتُ|melihat|رَأَيْتُ|melihat|شَاهَدْتُ مَنْظَرًا جَمِيلًا|Saya melihat pemandangan yang cantik.
تَشْجِيعِ|galakan|حَثِّ|dorongan|شَكَرْتُ أَبِي عَلَى تَشْجِيعِ إِخْوَتِي|Saya berterima kasih kepada ayah kerana menggalakkan adik-beradik saya.
`);
export const ANTONIM = D(`
الصِّحَّةِ|kesihatan|المَرَضِ|penyakit|الرِّيَاضَةُ سَبَبُ الصِّحَّةِ|Sukan ialah punca kesihatan.
الصَّبَاحِ|pagi|المَسَاءِ|petang|أَجْرِي فِي الصَّبَاحِ|Saya berlari pada waktu pagi.
يَسْتَطِيعُ|mampu|يَعْجِزُ|tidak mampu|يَسْتَطِيعُ أَحْمَدُ السِّبَاحَةَ|Ahmad mampu berenang.
الِافْتِتَاحِ|perasmian, pembukaan|الِاخْتِتَامِ|penutupan|حَضَرْتُ حَفْلَ الِافْتِتَاحِ|Saya menghadiri majlis perasmian.|الخِتَامِ
الفُقَرَاءَ|orang miskin|الأَغْنِيَاءَ|orang kaya|زَارَ المُدِيرُ الفُقَرَاءَ|Pengetua itu melawat orang miskin.
يَدْخُلُ|masuk|يَخْرُجُ|keluar|يَدْخُلُ المُعَلِّمُ الفَصْلَ|Guru itu masuk ke bilik darjah.
سَعِيدٌ|gembira|حَزِينٌ|sedih|هَذَا الوَلَدُ سَعِيدٌ|Budak lelaki ini gembira.
مُفِيدَةٌ|berfaedah|ضَارَّةٌ|memudaratkan|هَذِهِ العَادَةُ مُفِيدَةٌ|Tabiat ini berfaedah.
سَهْلَةٌ|mudah|صَعْبَةٌ|susah|هَذِهِ الأَسْئِلَةُ سَهْلَةٌ|Soalan-soalan ini mudah.
كَبِيرَةٌ|besar|صَغِيرَةٌ|kecil|مَدْرَسَتِي كَبِيرَةٌ|Sekolah saya besar.
أَجْمَلُ|lebih cantik|أَقْبَحُ|lebih hodoh|هَذَا المَنْظَرُ أَجْمَلُ مِنْ ذَلِكَ|Pemandangan ini lebih cantik daripada itu.
اِفْتَتَحَ|merasmikan pembukaan|اِخْتَتَمَ|menutup majlis|اِفْتَتَحَ الوَزِيرُ البَرْنَامَجَ|Menteri itu merasmikan pembukaan program.
القَوِيَّ|kuat|الضَّعِيفَ|lemah|يُحِبُّ النَّاسُ اللَّاعِبَ القَوِيَّ|Orang ramai menyukai pemain yang kuat.
نِهَايَةِ|akhir|بِدَايَةِ|permulaan|زُرْتُ جَدِّي فِي نِهَايَةِ الشَّهْرِ|Saya melawat datuk pada akhir bulan.
نَزَلَ|turun|صَعِدَ|naik|نَزَلَ الرَّجُلُ مِنَ الجَبَلِ|Lelaki itu turun dari gunung.
تَقْلِيلُ|mengurangkan|تَكْثِيرُ|memperbanyakkan|يَجِبُ تَقْلِيلُ السُّكَّرِ|Gula perlu dikurangkan.|زِيَادَةُ
السَّلْبِيَّةِ|negatif|الإِيجَابِيَّةِ|positif|اِبْتَعِدْ عَنِ العَادَاتِ السَّلْبِيَّةِ|Jauhilah tabiat negatif.
قَصِيرَةً|pendek|طَوِيلَةً|panjang|كَانَتِ الرِّحْلَةُ قَصِيرَةً|Perjalanan itu pendek.
كَثِيرٌ|banyak|قَلِيلٌ|sedikit|عَدَدُ الزُّوَّارِ كَثِيرٌ|Bilangan pelawat ramai.
الشِّرَاءَ|membeli|البَيْعَ|menjual|أُحِبُّ الشِّرَاءَ مِنْ هَذَا السُّوقِ|Saya suka membeli di pasar ini.
رَخِيصٌ|murah|غَالٍ|mahal|هَذَا القَمِيصُ رَخِيصٌ|Baju ini murah.
السُّرُورَ|kegembiraan|الحُزْنَ|kesedihan|النَّجَاحُ يَجْلِبُ السُّرُورَ|Kejayaan membawa kegembiraan.
بَدَأَ|bermula|اِنْتَهَى|tamat|بَدَأَ الدَّرْسُ فِي السَّاعَةِ الثَّامِنَةِ|Pelajaran bermula pada pukul lapan.
الخَيْرَ|kebaikan|الشَّرَّ|kejahatan|يُحِبُّ المُؤْمِنُ الخَيْرَ|Orang beriman menyukai kebaikan.
يَجْتَمِعُ|berkumpul|يَتَفَرَّقُ|bersurai|يَجْتَمِعُ الطُّلَّابُ فِي السَّاحَةِ|Para pelajar berkumpul di perkarangan.
الشَّبَابُ|golongan muda|الشُّيُوخُ|golongan tua|الشَّبَابُ قُوَّةُ الوَطَنِ|Golongan muda ialah kekuatan negara.|المُسِنُّونَ، الكِبَارُ
قَبْلَ|sebelum|بَعْدَ|selepas|أَغْسِلُ يَدَيَّ قَبْلَ الأَكْلِ|Saya membasuh tangan sebelum makan.
مُبَكِّرًا|awal|مُتَأَخِّرًا|lewat|حَضَرَ المُعَلِّمُ مُبَكِّرًا|Guru itu hadir awal.
الكَسَلُ|kemalasan|النَّشَاطُ|kecergasan|الكَسَلُ سَبَبُ الفَشَلِ|Kemalasan ialah punca kegagalan.|الِاجْتِهَادُ، الجِدُّ
النَّجَاحُ|kejayaan|الفَشَلُ|kegagalan|النَّجَاحُ هَدَفُ كُلِّ طَالِبٍ|Kejayaan ialah matlamat setiap pelajar.
الصِّدْقُ|kejujuran|الكَذِبُ|pembohongan|الصِّدْقُ خُلُقٌ كَرِيمٌ|Kejujuran ialah akhlak yang mulia.
النَّهَارِ|siang|اللَّيْلِ|malam|يَعْمَلُ النَّاسُ فِي النَّهَارِ|Orang bekerja pada waktu siang.
فَوْقَ|di atas|تَحْتَ|di bawah|الكِتَابُ فَوْقَ المَكْتَبِ|Buku itu di atas meja.
أَمَامَ|di hadapan|خَلْفَ|di belakang|السَّيَّارَةُ أَمَامَ البَيْتِ|Kereta itu di hadapan rumah.|وَرَاءَ
قَرِيبٌ|dekat|بَعِيدٌ|jauh|المَسْجِدُ قَرِيبٌ مِنْ بَيْتِي|Masjid itu dekat dengan rumah saya.
جَدِيدٌ|baharu|قَدِيمٌ|lama|هَذَا الهَاتِفُ جَدِيدٌ|Telefon ini baharu.
نَظِيفَةٌ|bersih|وَسِخَةٌ|kotor|هَذِهِ الغُرْفَةُ نَظِيفَةٌ|Bilik ini bersih.|قَذِرَةٌ
بَارِدٌ|sejuk|حَارٌّ|panas|الجَوُّ بَارِدٌ اليَوْمَ|Cuaca sejuk hari ini.
وَاسِعٌ|luas|ضَيِّقٌ|sempit|هَذَا الفَصْلُ وَاسِعٌ|Bilik darjah ini luas.
فَتَحَ|membuka|أَغْلَقَ|menutup|فَتَحَ الوَلَدُ النَّافِذَةَ|Budak lelaki itu membuka tingkap.
ضَحِكَ|ketawa|بَكَى|menangis|ضَحِكَ الطِّفْلُ|Kanak-kanak itu ketawa.
كَرِيمٌ|pemurah|بَخِيلٌ|kedekut|جَارِي رَجُلٌ كَرِيمٌ|Jiran saya seorang yang pemurah.
شُجَاعٌ|berani|جَبَانٌ|penakut|الجُنْدِيُّ رَجُلٌ شُجَاعٌ|Askar itu seorang yang berani.
حَاضِرٌ|hadir|غَائِبٌ|tidak hadir|أَحْمَدُ حَاضِرٌ اليَوْمَ|Ahmad hadir hari ini.
المَاضِي|lepas|القَادِمِ|akan datang|سَافَرْتُ فِي الأُسْبُوعِ المَاضِي|Saya mengembara pada minggu lepas.
حَيَاةَ|kehidupan|مَوْتَ|kematian|لَا حَيَاةَ بِلَا مَاءٍ|Tiada kehidupan tanpa air.
يَتَأَخَّرُ|lewat|يُبَكِّرُ|datang awal|يَتَأَخَّرُ الطَّالِبُ عَنِ المَدْرَسَةِ|Pelajar itu lewat ke sekolah.
يُسْرِعُ|melajukan|يُبْطِئُ|memperlahankan|يُسْرِعُ السَّائِقُ فِي الطَّرِيقِ|Pemandu itu memandu laju di jalan raya.
`);
