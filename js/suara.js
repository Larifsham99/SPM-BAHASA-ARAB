// Dengar sebutan dengan suara yang sudah ada dalam telefon. Butangnya muncul hanya jika peranti ada suara bahasa Arab.
let suara = null;
const cari = () => { try { const L = speechSynthesis.getVoices(); suara = L.find(v => /^ar[-_]SA/i.test(v.lang)) || L.find(v => /^ar\b/i.test(v.lang)) || null; } catch { suara = null; } document.body.classList.toggle('ada-suara', !!suara); };
export const sebutan = t => `<button type="button" class="dengar" data-sebut="${String(t).replace(/<[^>]+>/g, '').replace(/"/g, '&quot;')}" aria-label="Dengar sebutan"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg></button>`;
export const diam = () => { try { speechSynthesis.cancel(); } catch { /* tiada suara */ } };
export function sebut(t) { if (!suara) return; diam(); const u = new SpeechSynthesisUtterance(t); u.voice = suara; u.lang = suara.lang; u.rate = .8; speechSynthesis.speak(u); }
export function mula() {
  if (!('speechSynthesis' in globalThis)) return; cari(); speechSynthesis.addEventListener?.('voiceschanged', cari);
  addEventListener('click', e => { const b = e.target.closest?.('[data-sebut]'); if (b) { e.stopPropagation(); sebut(b.dataset.sebut); } }, true);
}
