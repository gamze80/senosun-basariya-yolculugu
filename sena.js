/* Sena: basamakları çıkan küçük karakter. Görünümü değiştirmek için yalnızca SENA_RENK yeterli. */
const SENA_RENK = { sac: '#4a2b20', ten: '#f3c9a8', yanak: '#e99a86', cubbe: 'var(--cubbe)', yaka: '#c22f4b', ayakkabi: '#2a1b2e' };
/* durus: 'yuru' (basamakta), 'sevin' (konu geçildi), 'calis' (konu kaldı, kitap başında) */
function senaCiz(durus) {
  const r = SENA_RENK, kol = d => `<path d="${d}" fill="none" stroke="${r.cubbe}" stroke-width="8" stroke-linecap="round"/>`, el = (x, y) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${r.ten}"/>`;
  const bacak = (x, s) => `<g class="${s}"><path d="M${x} 72v11" stroke="${r.ten}" stroke-width="5" stroke-linecap="round"/><path d="M${x - 2} 86h7" stroke="${r.ayakkabi}" stroke-width="5" stroke-linecap="round"/></g>`;
  const kollar = {
    yuru: kol('M21 48L15 61') + el(14, 64) + kol('M43 48L51 57') + el(53, 59),
    sevin: kol('M21 47L10 33') + el(8, 30) + kol('M43 47L54 33') + el(56, 30),
    calis: kol('M21 48L22 60') + kol('M43 48L42 60') + `<path d="M17 57l15 4 15-4v12l-15 4-15-4z" fill="#fff" stroke="${r.ayakkabi}" stroke-width="1.6" stroke-linejoin="round"/><path d="M32 61v12" stroke="${r.ayakkabi}" stroke-width="1.6"/>` + el(18, 65) + el(46, 65)
  }[durus];
  const goz = durus === 'sevin' ? `<path d="M24.5 26q2-3 4 0M35.5 26q2-3 4 0" fill="none" stroke="${r.ayakkabi}" stroke-width="1.8" stroke-linecap="round"/>` : `<circle cx="26.6" cy="${durus === 'calis' ? 27 : 25.5}" r="1.7" fill="${r.ayakkabi}"/><circle cx="37.4" cy="${durus === 'calis' ? 27 : 25.5}" r="1.7" fill="${r.ayakkabi}"/>`;
  const agiz = durus === 'sevin' ? `<path d="M27.5 30.5h9q-.8 5-4.500 5t-4.500-5z" fill="#a3283d"/>` : `<path d="M28.500 31.200q3.500 3 7 0" fill="none" stroke="#a3283d" stroke-width="1.700" stroke-linecap="round"/>`;
  return `<path d="M14.500 27C12 5 52 5 49.500 27q-.5 12 3 20-9 4-20.500 4t-20.500-4q3.500-8 3-20z" fill="${r.sac}"/>${bacak(27, 'b1')}${bacak(36, 'b2')}
  <path d="M23 42h18q5 1 6 7l4 25H13l4-25q1-6 6-7z" fill="${r.cubbe}"/><path d="M24.500 42L32 56l7.500-14 4 1.500L34.500 74h-5L20.500 43.500z" fill="${r.yaka}"/><path d="M27.500 41L32 49.500 36.500 41z" fill="#fff"/>
  <circle cx="32" cy="25.500" r="12.800" fill="${r.ten}"/><path d="M18.800 25C18 10 44 7 45.200 25q-5-1.500-8.200-7.500-6 7-18.200 7.500z" fill="${r.sac}"/>
  <circle cx="23.800" cy="30" r="2" fill="${r.yanak}" opacity=".65"/><circle cx="40.200" cy="30" r="2" fill="${r.yanak}" opacity=".65"/>${goz}${agiz}${kollar}`;
}
const sena = (durus, boy) => `<svg class="sena ${durus}" viewBox="0 0 64 90" width="${boy * 64 / 90}" height="${boy}" aria-hidden="true">${senaCiz(durus)}</svg>`;
