// Cadangan dan laporan soalan. Selagi ALAMAT kosong, borang buka WhatsApp dengan mesej siap ditulis.
// Isi ALAMAT (https) bila dashboard admin siap: mesej disimpan dalam peranti dulu, dibuang hanya selepas pelayan sahkan terima.
export const ALAMAT = '';
export const TELEFON = '60107708277';
export const JENIS = ['Pujian', 'Soalan silap', 'Tidak faham', 'Cadangan', 'Lain-lain'];
export const HAD = 1000;
// Ayat siap untuk Pujian. Pelajar pilih sendiri yang sesuai; boleh pilih lebih daripada satu.
export const PUJIAN = [
  'Alhamdulillah, aplikasi yang sangat membantu. Dah mula rasa seronok dengan Bahasa Arab 😍😍',
  'Lurve sangat dia punya fungsi... tersangat membantu 😍😍',
  'Terbaik! Penerangan dia senang faham, step by step 👍',
  'Dulu takut Bahasa Arab, sekarang dah makin yakin nak jawab SPM 💪',
  'Suka sangat bahagian Tunjuk cara, baru faham kenapa barisnya berubah 🤩',
  'Best sangat app ni! Nak ajak kawan-kawan guna sekali 🔥',
];

const KUNCI = 'spm-arab-cadangan';
export function kotak({ alamat = ALAMAT, simpanan = globalThis.localStorage, ambil = globalThis.fetch } = {}) {
  const baca = () => { try { const L = JSON.parse(simpanan.getItem(KUNCI) || '[]'); return Array.isArray(L) ? L : []; } catch { return []; } };
  const tulis = L => { try { simpanan.setItem(KUNCI, JSON.stringify(L)); return true; } catch { return false; } };
  const buang = id => tulis(baca().filter(z => z.id !== id));
  let jalan = null;
  const kosongkan = async () => {
    for (const z of baca()) {
      try {
        // text/plain: permintaan ringkas, jadi pelayar tidak perlu semakan CORS awal. Badan tetap JSON.
        const r = await ambil(alamat, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(z), signal: AbortSignal.timeout(15000) });
        if (!r.ok) return; buang(z.id);
      } catch { return; } // tiada internet: cuba lagi nanti
    }
  };
  const hantar = () => alamat ? jalan ||= kosongkan().finally(() => { jalan = null; }) : Promise.resolve();
  // Pulangkan 'sampai', 'simpan' atau 'gagal'.
  const tambah = async (jenis, mesej, soalan = null) => {
    const id = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    if (!tulis([...baca(), { id, masa: new Date().toISOString(), jenis, mesej: mesej.trim().slice(0, HAD), soalan }])) return 'gagal';
    await hantar(); if (baca().some(z => z.id === id)) await hantar(); // pusingan pertama mungkin bermula sebelum mesej ini masuk
    return baca().some(z => z.id === id) ? 'simpan' : 'sampai';
  };
  return { baca, tambah, hantar };
}
// Soalan HTML jadi teks biasa untuk dibaca admin.
export const teks = h => h.replace(/<svg.*?<\/svg>/gs, ' [rajah] ').replace(/<span class="kosong".*?<\/span>/gs, ' ____ ').replace(/<u>(.*?)<\/u>/gs, '[$1]').replace(/<\/?(?:bdi|span class="(?:nyala|jadi|buang)")[^>]*>/g, '').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

const AYAT = {
  'Pujian': 'Nak kongsi sikit pengalaman guna app ni 😊',
  'Soalan silap': 'Saya rasa ada soalan yang silap dalam app ini.',
  'Tidak faham': 'Ada bahagian dalam app ini yang saya kurang faham.',
  'Cadangan': 'Saya ada cadangan untuk app ini.',
  'Lain-lain': 'Saya ingin beri maklum balas tentang app ini.',
};
export function ayatWhatsApp(jenis, mesej, soalan = null) {
  const B = ['Hai admin ARAB ZERO TO HERO : SPM 👋', AYAT[jenis], `*${jenis}*\n${mesej.trim().slice(0, HAD)}`];
  if (soalan) B.push([`*Soalan yang dimaksudkan*\n${soalan.soalan}`, ...soalan.pilihan.map((p, i) => `${'ABCD'[i]}. ${p}`), `Jawapan app: ${soalan.jawapan}`, soalan.dipilih && `Jawapan saya: ${soalan.dipilih}`, `Rujukan: ${soalan.rujuk} (bank ${soalan.bank})`].filter(Boolean).join('\n'));
  return [...B, 'Terima kasih!'].join('\n\n');
}
export const pautanWhatsApp = (...a) => `https://wa.me/${TELEFON}?text=${encodeURIComponent(ayatWhatsApp(...a))}`;

let peti; const ambilPeti = () => { if (!peti) { let s; try { s = localStorage; } catch { s = null; } peti = kotak({ simpanan: s, ambil: (...a) => fetch(...a) }); } return peti; };
const KATA = { sampai: 'Mesej anda sudah sampai kepada kami.', simpan: 'Disimpan dalam peranti ini. App akan hantar kemudian, bila boleh.' };
const TANYA = j => j === 'Pujian' ? 'Atau tulis ayat sendiri' : 'Apa yang anda ingin sampaikan?';
// Pasang borang dalam elemen h. soalan: maklumat soalan yang dilaporkan, atau null.
export function borang(h, soalan = null) {
  const senarai = soalan ? JENIS.filter(j => j !== 'Pujian') : JENIS; let jenis = senarai[0];
  h.innerHTML = `<form class="borang"><div class="jenis" role="group" aria-label="Jenis">${senarai.map(j => `<button type="button" data-jenis="${j}" aria-pressed="${j === jenis}">${j}</button>`).join('')}</div>
    ${soalan ? '' : `<div class="puji" role="group" aria-label="Ayat pujian"><p>Pilih ayat yang sesuai dengan anda:</p>${PUJIAN.map(p => `<button type="button" data-puji aria-pressed="false">${p}</button>`).join('')}</div>`}
    <label><span class="tanya">${soalan ? 'Apa yang tidak betul?' : TANYA(jenis)}</span><textarea rows="4" maxlength="${HAD}" required></textarea></label>
    <p class="pudar kecil">${ALAMAT ? 'Tidak perlu tulis nama, sekolah atau nombor telefon.' : 'WhatsApp akan terbuka dengan mesej siap ditulis. Anda hanya perlu tekan hantar. Kami akan nampak nombor WhatsApp anda.'}${soalan ? ' Soalan ini disertakan sekali.' : ''}</p><p class="ralat" role="alert"></p><div><button class="btn utama">${ALAMAT ? 'Hantar' : 'Hantar melalui WhatsApp'}</button></div></form>`;
  const f = h.querySelector('form'), t = f.querySelector('textarea'), r = f.querySelector('.ralat'), b = f.querySelector('.utama');
  const puji = f.querySelector('.puji'), ayat = [...f.querySelectorAll('[data-puji]')];
  const pilih = (q, ya) => {
    if (ya && !t.value.includes(q.textContent)) t.value = `${t.value.trim()} ${q.textContent}`.trim();
    if (!ya) t.value = t.value.replace(q.textContent, '').replace(/ {2,}/g, ' ').trim();
    q.setAttribute('aria-pressed', ya); r.textContent = '';
  };
  ayat.forEach(q => q.onclick = () => pilih(q, q.getAttribute('aria-pressed') !== 'true'));
  t.oninput = () => ayat.forEach(q => q.setAttribute('aria-pressed', t.value.includes(q.textContent)));
  f.querySelectorAll('[data-jenis]').forEach(b => b.onclick = () => { jenis = b.dataset.jenis; if (!soalan) { puji.hidden = jenis !== 'Pujian'; if (puji.hidden) ayat.forEach(q => q.getAttribute('aria-pressed') === 'true' && pilih(q, false)); f.querySelector('.tanya').textContent = TANYA(jenis); } f.querySelectorAll('[data-jenis]').forEach(q => q.setAttribute('aria-pressed', q === b)); });
  f.noValidate = true;
  f.onsubmit = async e => {
    e.preventDefault(); r.textContent = '';
    if (!t.value.trim()) { r.textContent = jenis === 'Pujian' ? 'Sila pilih satu ayat atau tulis sedikit dahulu.' : 'Sila tulis sedikit dahulu sebelum hantar.'; return t.focus(); }
    if (!ALAMAT) {
      const u = pautanWhatsApp(jenis, t.value, soalan); window.open(u, '_blank', 'noopener');
      let s = h.querySelector('.maklum');
      if (!s) { s = document.createElement('div'); s.className = 'maklum ok'; s.setAttribute('role', 'status'); f.after(s); }
      // Borang dikekalkan: app tidak boleh tahu sama ada mesej betul-betul dihantar.
      s.innerHTML = '<h3>Satu langkah lagi.</h3><p>Sila tekan hantar dalam WhatsApp supaya mesej sampai pada kami. Terima kasih banyak!</p><p><a target="_blank" rel="noopener">WhatsApp tidak terbuka? Tekan di sini</a></p>';
      s.querySelector('a').href = u; return;
    }
    b.disabled = true; const k = await ambilPeti().tambah(jenis, t.value, soalan);
    if (k === 'gagal') { b.disabled = false; r.textContent = 'Mesej tidak dapat disimpan dalam pelayar ini. Cuba tutup mod peribadi, kemudian hantar lagi.'; return; }
    h.innerHTML = `<div class="maklum ok" role="status" tabindex="-1"><h3>Terima kasih.</h3><p>${KATA[k]}</p></div>`; h.firstChild.focus({ preventScroll: true });
  };
}
export const LAPOR = '<details class="kad lapor"><summary>Soalan ini silap? Lapor</summary><div id="lapor"></div></details>';
export function mula() { const h = () => ambilPeti().hantar(); h(); addEventListener('online', h); }
