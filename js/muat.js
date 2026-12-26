// Popup "Download percuma" untuk yang belum pasang app. Keluar sebaik app dibuka.
export const HARI_TUNDA = 7;
const KUNCI = 'spm-arab-muat';
// terus: pelayar sendiri boleh pasang. iphone: Apple hanya benarkan melalui menu Kongsi. luar: pelayar dalam app lain tidak boleh pasang.
export function cara({ ua = '', sentuh = 0, tawaran = false } = {}) {
  if (tawaran) return 'terus';
  if (/Instagram|FBAN|FBAV|FB_IAB|musical_ly|Bytedance|TikTok|Threads/i.test(ua)) return 'luar';
  return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && sentuh > 1) ? 'iphone' : /Android/.test(ua) ? 'android' : null; // android: Chrome belum beri tawaran, jadi tunjuk jalan menu
}
export const boleh = ({ cara, dalamApp = false, rekod = {}, kini = Date.now() }) => !!cara && !dalamApp && !rekod.siap && !(rekod.tunda && kini - rekod.tunda < HARI_TUNDA * 864e5);

const baca = () => { try { return JSON.parse(localStorage.getItem(KUNCI)) || {}; } catch { return {}; } };
const tulis = r => { try { localStorage.setItem(KUNCI, JSON.stringify(r)); } catch { /* mod peribadi */ } };
// Sifar berjubah, dengan shaddah sebagai mahkota. Lukisan yang sama dalam ikon.svg.
export const WIRA = '<path d="M26 21C17 31 11 42 4 50c5-1 8 0 11 4 3-3 7-4 11-1 4-3 8-3 11 0l1-32z" fill="#ff6a3d"/><path d="M26 23C20 34 16 45 15 54c3-3 7-4 11-1l4-31z" fill="#d9481f"/><ellipse cx="38" cy="36" rx="13" ry="17" fill="#083f4c" stroke="#ffc83d" stroke-width="8.5"/><path d="M20 28c6-3 12-2 18 1 6-3 12-4 18-1 1 6-2 12-8 12-5 0-8-2-10-5-3 3-6 5-11 5-5 0-8-6-7-12z" fill="#ff6a3d"/><path d="M25 31.5c4-1 7 0 9 3-3 3-8 2-9-3zM51 31.5c-4-1-7 0-9 3 3 3 8 2 9-3z" fill="#fff"/><path d="M30.5 5v2.5a3.8 3.8 0 0 0 7.5 0 3.8 3.8 0 0 0 7.5 0V5" fill="none" stroke="#ffc83d" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>';
const LUKISAN = `<svg class="muat-wira" viewBox="0 0 64 64" aria-hidden="true">${WIRA}</svg>`;
const KONGSI = '<svg viewBox="0 0 24 24" role="img" aria-label="ikon kotak dengan anak panah ke atas"><path d="M12 15V3M8 7l4-4 4 4M8 10H5v11h14V10h-3"/></svg>';
const LANGKAH = {
  iphone: `<ol><li>Tekan <b>Kongsi</b> ${KONGSI} pada pelayar. Jika tiada, tekan <b>⋯</b> dahulu.</li><li>Pilih <b>Tambah ke Skrin Utama</b> (Add to Home Screen).</li><li>Tekan <b>Tambah</b> (Add).</li></ol><p class="kecil">Kemajuan dalam pelayar ini tidak dibawa ke app.</p>`,
  android: '<ol><li>Tekan menu <b>⋮</b> pada pelayar.</li><li>Pilih <b>Pasang app</b> atau <b>Tambah ke skrin utama</b> (Install app / Add to Home screen).</li><li>Tekan <b>Pasang</b> (Install).</li></ol>',
  luar: '<ol><li>Tekan menu <b>⋯</b> di penjuru skrin.</li><li>Pilih <b>Buka dalam pelayar</b> (Open in browser).</li><li>Di sana, tekan <b>Download percuma</b>.</li></ol>',
};
let tawaran = null, kotak = null, tunggu;

const caraKini = () => cara({ ua: navigator.userAgent, sentuh: navigator.maxTouchPoints, tawaran: !!tawaran });
function buka() {
  const alat = /Android|iPhone|iPad|iPod|Mobile/.test(navigator.userAgent) || navigator.maxTouchPoints > 1 ? 'telefon' : 'komputer';
  let siap = false;
  const k = kotak = document.createElement('dialog'); k.className = 'muat'; k.setAttribute('aria-labelledby', 'muat-t');
  k.innerHTML = `${LUKISAN}<div class="muat-isi"><h2 id="muat-t">Download app ini dengan percuma</h2><div class="muat-kata"><p>Terus buka dari skrin ${alat} anda. Boleh belajar walaupun tiada internet.</p></div><button class="btn kuning" data-ya>Download percuma</button><button class="btn-teks" data-nanti>Nanti dulu</button></div>`;
  k.addEventListener('close', () => { tulis(siap || baca().siap ? { siap: 1 } : { tunda: Date.now() }); k.remove(); if (kotak === k) kotak = null; });
  k.addEventListener('click', e => { if (e.target === k) k.close(); }); // sentuh di luar
  k.querySelector('[data-nanti]').onclick = () => k.close();
  const ya = k.querySelector('[data-ya]');
  ya.onclick = async () => {
    const c = caraKini(); // tawaran mungkin baru sampai semasa popup terbuka
    if (c === 'terus') {
      const t = tawaran; tawaran = null; ya.disabled = true; // satu tawaran hanya boleh diguna sekali
      try { await t.prompt(); siap = (await t.userChoice).outcome === 'accepted'; } catch { /* pelayar menolak: tunda */ }
      return k.close();
    }
    k.querySelector('h2').textContent = c === 'luar' ? 'Buka dalam pelayar dahulu' : 'Tiga langkah sahaja';
    k.querySelector('.muat-kata').innerHTML = LANGKAH[c];
    ya.textContent = c === 'luar' ? 'Faham' : 'Sudah tambah';
    ya.onclick = () => { siap = c !== 'luar'; k.close(); };
  };
  document.body.append(k); k.showModal();
}
// Jangan ganggu pelajaran, latihan atau kertas: tunggu pelajar keluar ke halaman biasa.
const sibuk = () => document.body.classList.contains('fokus') || /^#(kertas|tulis)-/.test(location.hash);
function tawar() {
  clearTimeout(tunggu);
  tunggu = setTimeout(() => {
    const dalamApp = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    if (!kotak && !sibuk() && boleh({ cara: caraKini(), dalamApp, rekod: baca() })) buka();
  }, 300);
}
export function mula() {
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); tawaran = e; const r = baca(); if (r.siap) tulis({}); tawar(); }); // tawaran datang semula: app sudah dibuang
  addEventListener('appinstalled', () => { tawaran = null; tulis({ siap: 1 }); kotak?.close(); });
  addEventListener('hashchange', () => { kotak?.close(); tawar(); });
  tawar();
}
