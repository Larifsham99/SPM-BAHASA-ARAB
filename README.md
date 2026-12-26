# ARAB ZERO TO HERO : SPM

Belajar Bahasa Arab SPM (2361, KSSM) dari kosong, kemudian berlatih hingga yakin menjawab kertas penuh. Boleh digunakan tanpa internet.

Alamat app: https://larifsham99.github.io/SPM-BAHASA-ARAB/

## Apa yang ada

- **Asas**: 9 pelajaran untuk yang belum pernah faham Bahasa Arab (baris dan bunyi, jenis kata, lelaki dan perempuan, dua dan ramai, tanwin, kata ganti diri, tiga jenis fi'il, sebab baris berubah, akar kata). Setiap satu ada 5 soalan pendek.
- **26 topik**, disusun daripada senang kepada susah. Setiap topik ada tiga langkah: Belajar (satu kad satu idea), Cuba dengan bantuan (3 soalan, petunjuk dibuka), dan Latihan (8 soalan, arasnya naik turun ikut jawapan). Topik menulis ada langkah keempat, iaitu Tulis sendiri.
- **161 jenis soalan** yang dibina baharu setiap kali: pilih jawapan, susun ayat, taip perkataan, letak baris, dan bina ayat.
- **Lubang congkak**: satu jawapan betul tanpa petunjuk, satu guli. 8 daripada 10 betul, topik siap.
- **Papan kekunci Arab** dalam app, lengkap dengan hamzah dan baris. Papan kekunci telefon juga boleh digunakan.
- **Tunjuk cara**: penerangan beranimasi, satu langkah satu masa, menggunakan perkataan dalam soalan itu sendiri. Dibuka sebelum menjawab dikira sebagai dibantu.
- **Maksud perkataan**: perkataan susah dalam soalan boleh dibuka maksudnya, dan setiap ayat ada terjemahannya.
- **Nota kaki**: 114 hukum dengan contoh dan contoh silap. Ada di tab Nota (boleh dicari), di halaman topik, dan di bawah setiap soalan.
- **Kamus**: 453 perkataan dalam 14 tema, dengan kad hafalan.
- **Baca dan tiru**: 8 petikan, 8 karangan pendek bergambar rajah, dan 12 contoh karangan (rencana, laporan, ucapan, surat, dialog). Tekan satu ayat untuk melihat maksudnya.
- **Kertas penuh**: 100 markah, 2 jam 30 minit, tiga bahagian (30, 35, 35), dengan jam dan skema. Boleh juga dibuat satu bahagian sahaja. Jawapan bertulis ditanda sendiri dengan panduan skema.
- **Ulang yang salah**: soalan yang salah datang semula selepas 1, 3 dan 7 hari.
- **Latihan campuran, Prestasi dan Skor**: menunjukkan topik yang perlu banyak dilatih, mata, hari berturut-turut dan skor terbaik.
- **Sambung semula**: pelajaran, latihan, karangan dan kertas yang belum siap disimpan.
- **Pasang percuma**: popup keluar bagi yang belum memasang app, tetapi tidak semasa pelajaran, latihan atau kertas.

Kemajuan disimpan dalam pelayar pada peranti itu sahaja. Tiada akaun dan tiada data dihantar.

## Had yang perlu diketahui

- Kandungan ditulis khas untuk app ini dan diuji dengan ujian automatik, tetapi **perlu disemak oleh guru Bahasa Arab** sebelum digunakan secara meluas.
- Format kertas diambil daripada 17 set kertas percubaan negeri 2026 dan skema percubaan, kerana tiada dokumen format rasmi ditemui dalam talian. Sumber dan hadnya ada dalam `docs/kajian.md`.
- Ujian lisan (2361/2) belum ada.

## Jalankan

    npm start    # http://localhost:8000
    npm test     # semak semua soalan, ejaan, baris dan skrin

Tiada langkah bina dan tiada pakej perlu dipasang. Ujian memerlukan Node.js 22.

## GitHub Pages

Settings > Pages > Deploy from a branch, pilih `main` dan folder `/ (root)`, kemudian Save.

App ini dan app Matematik berkongsi alamat `larifsham99.github.io`, jadi pelayar menyimpan data kedua-duanya di tempat yang sama. Semua kunci simpanan dan simpanan luar talian app ini mesti bermula dengan `spm-arab`, supaya tidak mengganggu app Matematik.

Setiap kali fail baharu ditambah, masukkan namanya dalam senarai `F` di `sw.js` dan naikkan nombor `C`. Ujian akan gagal kalau ada fail yang tertinggal.

## Cadangan pengguna

`ALAMAT` dalam `js/cadangan.js` kosong, jadi borang membuka WhatsApp ke nombor `TELEFON` dengan mesej siap ditulis. App tidak menyimpan apa-apa. Kalau pelayan dipasang kelak, isi `ALAMAT` dengan alamatnya (https). Cadangan yang gagal dihantar akan menunggu dalam pelayar dan dicuba semula.

## Susunan

| Fail | Isi |
|---|---|
| `js/bab/` | Pelajaran, nota dan penjana soalan bagi setiap bab |
| `js/bahan/` | Kosa kata, petikan, karangan dan frasa |
| `js/kata.js`, `js/sorof.js` | Bank kata teras, dan enjin yang membentuk fi'il dan isim |
| `js/arab.js`, `js/ejaan.js` | Baris, perbandingan jawapan, dan semakan ejaan |
| `js/isi.js` | Menggabungkan semua topik dan membina satu soalan |
| `js/kertas.js`, `js/ujian.js` | Pemasang kertas penuh, dan skrin kertas |
| `js/latih.js`, `js/jawab.js` | Skrin latihan, dan cara menjawab setiap jenis soalan |
| `js/cara.js` | Tunjuk cara: pemain animasi |
| `js/papan.js` | Papan kekunci Arab |
| `js/pustaka.js` | Kamus, kad hafalan, nota dan bacaan |
| `js/suara.js` | Butang Dengar (hanya jika peranti ada suara Arab) |
| `js/prestasi.js`, `js/skor.js` | Tahap topik, soalan campuran dan rekod skor |
| `js/simpan.js`, `js/jejak.js` | Simpanan kemajuan, dan jejak halaman untuk butang kembali |
| `js/muat.js`, `js/cadangan.js` | Popup pasang app, dan kotak cadangan |
| `js/app.js`, `js/ui.js`, `gaya.css` | Antara muka |
| `sw.js` | Simpanan luar talian |
| `docs/` | Kajian format kertas, reka bentuk dan pelan |

Fon Baloo 2, Lexend dan Scheherazade New digunakan di bawah lesen SIL Open Font. Lesennya ada dalam `fonts/`.
