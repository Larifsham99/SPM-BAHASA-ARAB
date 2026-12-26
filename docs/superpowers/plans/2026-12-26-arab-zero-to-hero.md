# ARAB ZERO TO HERO Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** App latihan Bahasa Arab SPM 2361 yang lengkap, luar talian, dengan kertas penuh.

**Architecture:** ES modules tanpa langkah binaan. Bank kata (`kata.js`) dan enjin (`sorof.js`) menjana ayat. Penjana soalan (`soalan/*.js`) memulangkan objek soalan. `app.js` melukis dan menyimpan.

**Tech Stack:** HTML, CSS, JavaScript, `node --test`, tiada pakej.

**Spec:** `docs/superpowers/specs/2026-12-26-arab-zero-to-hero-design.md`

## Global Constraints

- Semua kunci simpanan dan cache bermula `spm-arab-`.
- App memanggil pengguna "anda". Tiada "kau", "aku", "korang".
- Setiap teks Arab ditulis berbaris penuh dan dibalut `<bdi class="ar" lang="ar" dir="rtl">`.
- Satu soalan, satu jawapan betul. Benih sama, soalan sama.
- Jumlah kertas: 30 + 35 + 35 = 100.

## Review Focus

1. Murid menaip tanpa baris atau dengan papan kekunci telefon: jawapan betul mesti diterima, hamzah tertinggal mesti ditegur.
2. Telefon kecil (360 px): ayat Arab panjang tidak terpotong, papan kekunci tidak menutup jawapan.
3. App ditutup separuh jalan: latihan dan kertas boleh disambung.
4. Simpanan pelayar disekat atau rosak: app tetap jalan.
5. Tiada internet selepas buka sekali: semua skrin dan fon tetap ada.

## Tasks

1. **Enjin huruf dan sorof.** `js/kit.js` (rawak berbenih), `js/arab.js` (`buang`, `sama`, `belah`, `A`, `warna`), `js/sorof.js` (`fiil(kerja, masa, diri)`, `isim(kata, bilangan, kes, bentuk)`, `isiWazan(wazan, akar)`), `js/kata.js`. Ujian: tasrif dibanding dengan data `libqutrub`.
2. **Topik dan pelajaran.** `js/topik.js`, `js/belajar.js`, `js/nota.js`. Ujian: setiap topik lengkap, bilangan ikut `klasifikasi.json`.
3. **Penjana soalan.** `js/soalan/*.js`, digabung dalam `js/soalan.js` (`SOALAN`, `buat`, `nilai`). Ujian: 200 benih setiap penjana.
4. **Petikan dan karangan.** `js/petikan.js`, `js/karangan.js`. Ujian: panjang, bahagian lengkap, perkataan yang dikeluarkan memang ada dalam petikan.
5. **Kertas.** `js/kertas.js` (`kertas(benih)`), `js/hamzah.js`. Ujian: 100 markah untuk 200 benih.
6. **Skrin.** `index.html`, `gaya.css`, `js/app.js`, `js/papan.js`, `js/cara.js`, `js/latih.js`, `sw.js`.
7. **Semakan akhir.** Playwright telefon, desktop, gelap, luar talian. Semakan baris dengan `qalsadi`.
