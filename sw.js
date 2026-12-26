// Rangkaian dahulu, simpanan kedua. Berjalan tanpa internet selepas dibuka sekali.
// Tambah nombor versi setiap kali fail dalam senarai ini bertambah atau berkurang.
const C = 'spm-arab-v1', F = ['./', 'index.html', 'gaya.css', 'ikon.svg', 'ikon-192.png', 'manifest.webmanifest',
  ...['app', 'arab', 'bina', 'cadangan', 'cara', 'ejaan', 'isi', 'jawab', 'jejak', 'kata', 'kertas', 'kit', 'latih', 'muat', 'papan', 'prestasi', 'pustaka', 'simpan', 'skor', 'sorof', 'suara', 'ui', 'ujian'].map(f => `js/${f}.js`),
  ...['adad', 'asas', 'ayat', 'baca', 'fiil', 'jar', 'kana', 'karang', 'kerja', 'nama', 'wazan'].map(f => `js/bab/${f}.js`),
  ...['frasa', 'karangan', 'kosa', 'petikan'].map(f => `js/bahan/${f}.js`),
  ...['baloo-2-latin-700', 'lexend-latin-400', 'lexend-latin-600', 'scheherazade-new-arabic-400', 'scheherazade-new-latin-400'].map(f => `fonts/${f}-normal.woff2`)];
const TUNGGU = 4000; let lambatSampai = 0;
const simpanan = r => caches.open(C).then(c => c.match(r, { ignoreSearch: true }));
const rangkaian = e => fetch(e.request).then(r => { if (r.ok && r.type === 'basic') { const s = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, s))); } return r; });
addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
// App Matematik berkongsi alamat yang sama: buang simpanan milik app ini sahaja.
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C && x.startsWith('spm-arab')).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(location.origin)) return;
  // Talian terlalu perlahan: buka halaman daripada simpanan, dan fail-failnya ikut simpanan juga supaya versinya tidak bercampur.
  if (e.request.mode === 'navigate') return e.respondWith((async () => {
    const ada = await simpanan(e.request) || await simpanan('./'), net = rangkaian(e); if (!ada) return net;
    try { const r = await Promise.race([net, new Promise((_, x) => setTimeout(x, TUNGGU, 'lambat'))]); lambatSampai = 0; return r; } catch { net.catch(() => {}); lambatSampai = Date.now() + 2e4; return ada; }
  })());
  e.respondWith(Date.now() < lambatSampai ? simpanan(e.request).then(r => r || rangkaian(e)) : rangkaian(e).catch(async x => { const r = await simpanan(e.request); if (r) return r; throw x; }));
});
