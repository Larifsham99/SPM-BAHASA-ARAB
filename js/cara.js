// Tunjuk cara: penerangan beranimasi, satu langkah satu masa.
// Penjana soalan beri c: [[papan, ayat], …]. Papan = perkataan yang ditunjukkan, ayat = kenapa.
export function cara(tempat, z, huruf, tutup) {
  const K = z.c; let i = 0;
  tempat.innerHTML = `<section class="cara" aria-label="Tunjuk cara">
    <div class="baris antara"><h3 class="cr-no" tabindex="-1"></h3>${tutup ? '<button class="cr-tutup">Tutup</button>' : ''}</div>
    <div class="cr-titik" aria-hidden="true">${K.map(() => '<i></i>').join('')}</div>
    ${z.f ? `<div class="cr-fig">${z.f}</div>` : ''}<ol class="cr-papan"></ol><p class="cr-kata" aria-live="polite"></p>
    <div class="cr-kawal"><button class="btn" data-c="-1">Sebelum</button><button class="btn" data-c="0">Main semula</button><button class="btn utama" data-c="1">Seterusnya</button></div></section>`;
  const $ = s => tempat.querySelector(s), papan = $('.cr-papan'), T = tempat.querySelectorAll('.cr-titik i');
  const lukis = () => {
    const akhir = i === K.length - 1;
    papan.innerHTML = K.slice(0, i + 1).map(([p], j) => `<li class="${j === i ? 'kini' : ''}">${p}</li>`).join('') + (akhir ? `<li class="cr-jwb"><span>Jawapan${huruf ? ` <b>${huruf}</b>` : ''}</span><span>${z.jwb}</span></li>` : '');
    const L = papan.querySelectorAll('.kini .nyala,.kini .jadi,.kini .buang'), jarak = Math.min(.35, 2 / L.length);
    L.forEach((e, j) => { e.style.animationDelay = `${(.35 + j * jarak).toFixed(2)}s`; });
    if (akhir) papan.lastElementChild.style.animationDelay = `${(.7 + L.length * jarak).toFixed(2)}s`;
    $('.cr-no').textContent = `Langkah ${i + 1} / ${K.length}`; $('.cr-kata').innerHTML = K[i][1];
    T.forEach((t, j) => { t.className = j <= i ? 'g' : ''; });
    $('[data-c="-1"]').disabled = !i; $('[data-c="1"]').hidden = akhir;
  };
  tempat.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
    i = Math.max(0, Math.min(K.length - 1, i + +b.dataset.c)); lukis();
    if (b.hidden || b.disabled) $('[data-c="0"]').focus({ preventScroll: true });
    $('.cr-kawal').scrollIntoView({ block: 'nearest' });
  });
  if (tutup) $('.cr-tutup').onclick = () => { tempat.innerHTML = ''; tutup(); };
  lukis(); $('.cr-no').focus({ preventScroll: true }); $('.cara').scrollIntoView({ block: 'nearest' });
}
