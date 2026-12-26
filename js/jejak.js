// Jejak halaman yang dilawati, selari dengan sejarah pelayar, supaya butang kembali dalam app dan butang kembali telefon sepakat.
export function jejak(awal = []) {
  const L = Array.isArray(awal) ? awal : []; let n = -1;
  return {
    // no: kedudukan daripada history.state bila pengguna undur atau maju. ganti: halaman semasa ditukar, bukan ditambah.
    masuk(h, no = null, ganti = false) {
      if (no != null) { n = no; if (L[n]?.h !== h) L[n] = { h, y: 0 }; }
      else { if (!ganti || n < 0) n++; L.length = n; L[n] = { h, y: 0 }; }
      return n;
    },
    // Berapa langkah undur ke lawatan terdekat halaman h. 0 jika tiada.
    jarak(h) { for (let k = n - 1; k >= 0; k--) if (L[k]?.h === h) return k - n; return 0; },
    sebelum: () => L[n - 1]?.h,
    tanda(y) { if (L[n]) L[n].y = y; },
    skrol: () => L[n]?.y || 0,
    data: () => L,
  };
}
