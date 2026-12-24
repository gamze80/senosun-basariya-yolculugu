/* Senoş'un Başarıya Yolculuğu
   GECME: geçme oranı, SORU: test başına soru sayısı */
{
const GECME = 0.85, SORU = 50, ANAHTAR = 'senos-v1';
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const N = KONULAR.length;                       // [ders, başlık, ilkSayfa, sonSayfa, kartSayısı, soruSayısı]
const HARF = 'ABCDE';

/* ---------- kayıt ---------- */
// t[k] = {g:geçtiği tur, son:son yüzde, d:deneme, r:son denendiği tur, s:{soru:[görülme, sonYanlışMı]}, b:[hatalı sorular], o:[öğrenilen kartlar]}
const bos = () => ({ v: 1, tur: 1, kuyruk: KONULAR.map((_, i) => i), t: {}, test: null, gecmis: [] });
let S = bos();
const SURUM = 2;                                 // kart ve soru setinin sürümü
// Set değişince soru ve kart numaraları da değişir: puanlar ve turlar kalır, soru geçmişi sıfırlanır
function uyarla(x) { if (x.sv !== SURUM) { for (const k in x.t) Object.assign(x.t[k], { s: {}, b: [], o: [] }); x.test = null; x.sv = SURUM; } return x; }
S.sv = SURUM;
try { const x = JSON.parse(localStorage.getItem(ANAHTAR)); if (gecerli(x)) S = uyarla(x); } catch (e) {}
function gecerli(x) { return !!(x && x.v === 1 && Array.isArray(x.kuyruk) && x.kuyruk.every(i => Number.isInteger(i) && i >= 0 && i < N) && x.t && typeof x.t === 'object' && x.tur > 0 && Array.isArray(x.gecmis)); }
let kayitVar = true;
function kaydet() { try { localStorage.setItem(ANAHTAR, JSON.stringify(S)); } catch (e) { kayitVar = false; } }
const yeniKon = () => ({ g: 0, son: null, d: 0, r: 0, s: {}, b: [], o: [] });
const kon = k => S.t[k] || yeniKon();                    // yalnızca okur
const yaz = k => S.t[k] || (S.t[k] = yeniKon());          // yazmadan önce
const durum = k => { const x = S.t[k]; return !x ? '' : x.g ? 'gecti' : x.d ? 'kaldi' : ''; };
const gecen = () => KONULAR.filter((_, i) => durum(i) === 'gecti').length;
const bekleyen = () => S.kuyruk.filter(k => !kon(k).g && kon(k).r < S.tur);     // bu turda henüz çözülmemiş
const kalan = () => S.kuyruk.filter(k => !kon(k).g && kon(k).r >= S.tur);       // bu turda öğrenilemedi
const yuzde = a => String(Math.floor(a / N * 1000) / 10).replace('.', ',');
function sonrakiTur() {
  const yeni = KONULAR.map((_, i) => i).filter(i => !kon(i).g);
  if (!yeni.length) return;
  S.gecmis.push([S.tur, S.kuyruk.length, yeni.length]);
  S.tur++; S.kuyruk = yeni; S.test = null; kaydet();
}

/* ---------- konu verisi ---------- */
const V = {}, bekle = {};
window.KONU = (k, d) => { V[k] = d; if (bekle[k]) { bekle[k].forEach(f => f(d)); delete bekle[k]; } };
function yukle(k) {
  return new Promise((ok, no) => {
    if (V[k]) return ok(V[k]);
    if (bekle[k]) return bekle[k].push(ok);
    bekle[k] = [ok];
    const s = document.createElement('script');
    s.src = 'data/ders' + String(k === 'on' ? 0 : KONULAR[k][0]).padStart(2, '0') + '.js';     // dersin bütün konularını getirir
    s.onerror = () => { delete bekle[k]; s.remove(); no(); };
    document.head.append(s);
  });
}

/* ---------- basamaklar: her ders bir basamak, eni konu sayısı, sarısı biten konular ---------- */
const dersK = DERS.map((_, d) => KONULAR.map((_, i) => i).filter(i => KONULAR[i][0] === d));
let anim = 0;
function yolCiz(kok, once, simdi) {
  const W = kok.clientWidth, dar = W < 560, H = dar ? 216 : 264, SY = dar ? 66 : 84, ev = dar ? 44 : 72, bina = ev + SY * .62, ic = W - bina, dh = dar ? 8 : 11, alt = 14;
  let x = 0, h = ''; const sinir = [];
  DERS.forEach((ad, d) => {
    const n = dersK[d].length, g = dersK[d].filter(i => durum(i) === 'gecti').length, w = ic * n / N, yy = H - alt - 26 - dh * d, boy = H - alt - yy;
    h += `<g class="kol" data-ders="${d}"><title>${esc(ad)}: ${g} / ${n}</title><rect x="${x}" y="${yy}" width="${w - 2}" height="${boy}" fill="var(--soft)"/><rect x="${x}" y="${yy + boy * (1 - g / n)}" width="${w - 2}" height="${boy * g / n}" fill="var(--sun)"/><path d="M${x} ${yy}h${w - 2}" stroke="var(--ink)" stroke-width="2"/></g>`;
    sinir.push([x, yy]); x += w;
  });
  const ty = H - alt - 26 - dh * DERS.length, u = ev / 40, bx = W - ev;
  h += `<rect x="${ic}" y="${ty}" width="${bina}" height="${H - alt - ty}" fill="var(--soft)"/><path d="M${ic} ${ty}h${bina}" stroke="var(--ink)" stroke-width="2"/>
  <g transform="translate(${bx} ${ty - 34 * u}) scale(${u})" fill="var(--ink)"><path d="M1 12L20 1l19 11v3H1z"/><path d="M5 17h4v11H5zM14 17h4v11h-4zM22 17h4v11h-4zM31 17h4v11h-4zM2 30h36v3H2z"/></g>
  <path d="M0 ${H - 5}H${W}" stroke="var(--line)" stroke-width="4"/><path class="iz" stroke="var(--sun)" stroke-width="4"/>
  <g class="kisi"><svg class="sena yuru" width="${SY * 64 / 90}" height="${SY}" viewBox="0 0 64 90">${senaCiz(simdi >= 1 ? 'sevin' : 'yuru')}</svg></g>`;
  kok.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="progressbar" aria-label="Yolculuk" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.floor(simdi * 100)}">${h}</svg>`;
  const kisi = kok.querySelector('.kisi'), iz = kok.querySelector('.iz'), sw = SY * 64 / 90;
  const zemin = px => { let y = sinir[0][1]; for (const [a, b] of sinir) if (px >= a) y = b; return px >= ic ? ty : y; };
  const koy = (o, zip) => {
    const px = sw / 2 + (ic + sw * .42 - sw / 2) * o, py = zemin(px + 1);
    kisi.setAttribute('transform', `translate(${px - sw / 2} ${py - SY + 1 - (zip || 0)})`); iz.setAttribute('d', `M0 ${H - 5}H${o >= 1 ? W : o ? px : 0}`);
  };
  cancelAnimationFrame(anim);
  if (once === simdi || matchMedia('(prefers-reduced-motion:reduce)').matches) return koy(simdi);
  kisi.classList.add('adim'); koy(once);
  const t0 = performance.now(), sure = 1400;
  (function ad(t) { const z = Math.min(1, Math.max(0, (t - t0) / sure)), e = z * z * (3 - 2 * z); koy(once + (simdi - once) * e, Math.abs(Math.sin(z * Math.PI * 4)) * 5); if (z < 1 && kok.isConnected) anim = requestAnimationFrame(ad); else kisi.classList.remove('adim'); })(t0);
}
addEventListener('resize', () => { const e = app.querySelector('.yol'); if (e && e.clientWidth !== +e.dataset.w) { e.dataset.w = e.clientWidth; const o = gecen() / N; yolCiz(e, o, o); } });

/* ---------- ana sayfa ---------- */
let acikDers = null, sonOran = null;
const sirada = () => S.test && !kon(S.test.k).g ? S.test.k : bekleyen()[0];
function ana() {
  const g = gecen(), o = g / N, bk = bekleyen(), kl = kalan(), s = sirada();
  if (acikDers === null) acikDers = s != null ? KONULAR[s][0] : -1;
  let blok;
  if (g === N) blok = `<h2>Başardın Senoş. 161 konunun hepsi tamam.</h2><p class="mut">Tekrar için istediğin konuyu aşağıdan açabilirsin.</p>`;
  else if (s != null) { const k = KONULAR[s], y = S.test && S.test.k === s; blok = `<small class="mut">${y ? 'Yarım kalan test' : esc(DERS[k[0]])}</small><h2>${esc(k[1])}</h2><p class="mut k">${y ? `${S.test.i + 1}. sorudasın, 50 soru` : `${k[4]} kart, notun ${k[2]}-${k[3]}. sayfaları`}</p><button class="ana" data-git="k${s}">${y ? 'Teste devam et' : kon(s).o.length ? 'Çalışmaya devam et' : 'Çalışmaya başla'}</button>`; }
  else blok = `<h2>${S.tur}. tur bitti, ${kl.length} konu kaldı</h2><p class="mut k">Yeni turda yalnızca %85’in altında kalan konular açılır.</p><button class="ana" data-is="tur">${S.tur + 1}. tura başla</button>`;
  app.innerHTML = `<div class="wrap bas"><h1>Senoş’un Başarıya Yolculuğu</h1><div class="yol"></div>
  <p class="oran sayi"><b>%${yuzde(g)}</b><span class="mut">${N} konunun ${g} tanesi öğrenildi</span></p>
  <section class="sira">${blok}</section>
  ${g === N ? '' : `<p class="turnot mut k">${S.tur}. tur: ${bk.length} konu sırada${kl.length ? `, ${kl.length} konu ${S.tur + 1}. tura kaldı` : ''}.</p>`}
  ${DERS.map((ad, d) => `<details data-d="${d}" ${acikDers === d ? 'open' : ''}><summary><span>${esc(ad)}</span><span class="sayi">${dersK[d].filter(i => durum(i) === 'gecti').length} / ${dersK[d].length}</span></summary>${dersK[d].map(i => {
    const x = kon(i), du = durum(i);
    return `<button class="konu ${du} ${i === s ? 'simdi' : ''}" data-git="k${i}"><span>${esc(KONULAR[i][1])}</span><span class="sayi">${du === 'gecti' ? `Öğrenildi, %${x.son}` : du === 'kaldi' ? `Öğrenilemedi, %${x.son}` : i === s ? 'Sırada' : ''}</span></button>`;
  }).join('')}</details>`).join('')}
  <footer>${kayitVar ? '' : '<p style="color:var(--no)">Bu tarayıcı ilerlemeyi kaydetmiyor. Çıkmadan önce yedek al.</p>'}
    ${S.gecmis.length ? `<p>${S.gecmis.map(x => `${x[0]}. turda ${x[1]} konudan ${x[1] - x[2]} tanesi geçildi.`).join(' ')}</p>` : ''}
    <div class="row"><button class="yazi" data-is="yedek">Yedek al veya geri yükle</button>${bk.length && kl.length ? '<button class="yazi" data-is="erken">Turu erken bitir</button>' : ''}<button class="yazi" data-git="onsoz">Notun önsözü ve içindekiler</button></div><div id="ek"></div>
    <p>İlerleme yalnızca bu tarayıcıda saklanır. Kaynak: Bahadır Ustaoğlu, Adli Hâkim ve Savcı Yardımcılığı Sınavlarına Yönelik Hızlı Tekrar Notları, Kasım 2026. Sorular bu nottan üretildi, resmî sınav sorusu değildir.</p></footer></div>`;
  const y = app.querySelector('.yol'); y.dataset.w = y.clientWidth; yolCiz(y, sonOran === null ? o : sonOran, o); sonOran = o;
  app.querySelectorAll('details').forEach(e => e.ontoggle = () => { if (e.open) acikDers = +e.dataset.d; });
}
function yedek() {
  const e = document.getElementById('ek');
  e.innerHTML = `<div class="kutu"><label for="yed">Bu kodu kopyalayıp kendine gönder. Başka bir cihazda buraya yapıştırıp geri yükleyebilirsin.</label><textarea id="yed" rows="4"></textarea><div class="row" style="gap:12px"><button data-is="kopya">Kopyala</button><button data-is="geri">Geri yükle</button></div><p id="yedm" role="status"></p></div>`;
  e.querySelector('#yed').value = JSON.stringify(S);
}

/* ---------- konu: kartlar, notun tamamı, test ---------- */
let kk = null, sira = [], ki = 0, gizle = false, sekme = 'kart';
const yukleniyor = '<div class="wrap bos"><p class="mut">Konu yükleniyor…</p></div>';
const hataE = '<div class="wrap bos"><h2>Konu yüklenemedi</h2><p class="mut">Bağlantını kontrol edip yeniden dene.</p><div class="row"><button class="ana" data-is="yeniden">Yeniden dene</button><button data-git="ana">Konulara dön</button></div></div>';
async function konuAc(k) {
  if (!V[k]) app.innerHTML = yukleniyor;
  try { await yukle(k); } catch (e) { app.innerHTML = hataE; return; }
  if (location.hash !== '#k' + k) return;
  if (kk !== k) { kk = k; const o = kon(k).o; sira = V[k].k.map((_, i) => i).filter(i => !o.includes(i)); ki = 0; sekme = 'kart'; }
  if (S.test && S.test.k === k) return testCiz();
  konuCiz();
}
async function onsoz() {
  if (!V.on) app.innerHTML = yukleniyor;
  try { await yukle('on'); } catch (e) { app.innerHTML = hataE; return; }
  if (location.hash === '#onsoz') app.innerHTML = ust('Önsöz ve içindekiler') + `<div class="wrap not">${notMetni(V.on.k)}</div>`;
}
// öncüllü sorularda I, II, III satırlarını liste olarak göster
const kok = t => { const l = t.split('\n'), r = l.filter(x => /^I{1,3}\. /.test(x)); return r.length < 2 ? esc(t) : esc(l[0]) + '<ol>' + r.map(x => { const i = x.indexOf('. '); return `<li><span>${x.slice(0, i + 1)}</span><span>${esc(x.slice(i + 2))}</span></li>`; }).join('') + '</ol>' + esc(l[l.length - 1]); };
const testHakki = k => S.kuyruk.includes(k) && !kon(k).g && kon(k).r < S.tur;
const ust = (ad, alt = '') => `<header class="ust"><div class="wrap"><button class="geri" data-git="ana" aria-label="Konulara dön">←</button><h1>${esc(ad)}</h1></div>${alt}</header>`;
function konuCiz() {
  const k = kk, T = V[k].k.length, sek = (id, ad) => `<button data-sek="${id}" ${sekme === id ? 'aria-current="page"' : ''}>${ad}</button>`;
  const bas = ust(KONULAR[k][1]) + `<nav class="wrap sek" aria-label="Konu bölümleri">${sek('kart', 'Kartlar')}${sek('not', 'Notun tamamı')}${sek('test', 'Test')}</nav><div class="cizgi"><i style="width:${kon(k).o.length / T * 100}%"></i></div>`;
  app.innerHTML = bas + (sekme === 'kart' ? kartlar(k) : sekme === 'not' ? `<div class="wrap not">${notMetni(V[k].k)}<div class="bos"><button class="ana" data-sek="test">Teste geç</button></div></div>` : testGiris(k));
}
function notMetni(K) {
  let s = -1, b = null;
  return K.map(c => {
    const a = c[1] !== s ? `<div class="sayfa">Sayfa ${c[1]}</div>` : ''; const h = c[0] !== b ? `<h2>${c[0]}</h2>` : ''; s = c[1]; b = c[0];
    return `${a}${h}${c[2]}`;
  }).join('');
}
function kartlar(k) {
  const D = V[k].k, T = D.length, og = kon(k).o.length;
  if (!sira.length) return `<div class="wrap bos">${sena('sevin', 96)}<h2>${T} kartın hepsini öğrendin</h2><p class="mut">Şimdi 50 soruluk testle kontrol edebilirsin.</p><div class="row"><button class="ana" data-sek="test">Teste geç</button><button data-is="bastan">Kartları baştan çalış</button></div></div>`;
  ki = Math.min(ki, sira.length - 1); const c = D[sira[ki]];
  return `<div class="wrap not ${gizle ? 'gizli' : ''}" style="min-height:calc(100vh - 190px)"><div class="arac"><span class="sayi">${og} / ${T} öğrenildi, sayfa ${c[1]}</span>${/<b>/.test(c[2]) ? `<button class="yazi" data-is="gizle" aria-pressed="${gizle}">${gizle ? 'Cevapları göster' : 'Cevapları gizle'}</button>` : ''}</div><section><h2>${c[0]}</h2>${c[2]}</section></div>
  <div class="alt"><div class="wrap"><button data-is="geriK" aria-label="Önceki kart" ${ki ? '' : 'disabled'}>←</button><button data-is="ileriK" aria-label="Sonraki kart" ${ki < sira.length - 1 ? '' : 'disabled'}>→</button><button class="es" data-is="tekrar">Tekrar</button><button class="ana" data-is="ogren">Öğrendim</button></div></div>`;
}
function testGiris(k) {
  const x = kon(k), hak = testHakki(k);
  return `<div class="wrap bos"><h2>50 soruluk konu testi</h2><dl><dt>Geçmek için</dt><dd>en az 43 doğru (%85)</dd><dt>Son sonuç</dt><dd>${x.d ? `%${x.son}, ${x.g ? 'öğrenildi' : 'öğrenilemedi'}` : 'henüz çözmedin'}</dd></dl>
  ${!hak && !x.g ? `<p>Bu konu ${S.tur + 1}. tura kaldı. Test o turda yeniden açılacak, o zamana kadar kartlara ve nota çalışabilirsin.</p>` : `<p class="mut">${x.g ? 'Konu öğrenildi. Bu test tekrar içindir, durumunu değiştirmez.' : 'Yarıda bırakırsan kaldığın sorudan devam edersin.'}</p><button class="ana" data-is="basla">Teste başla</button>`}</div>`;
}

/* ---------- test ---------- */
const kar = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
// soru: [tür (s: şık sırası sabit), bağlam, kök, şıklar, doğru, açıklama, sayfa, öncelik (3 olay, 2 notta 2024-2025 işaretli, 1 eski yıl)]
function testBasla(k) {
  const x = kon(k), q = V[k].s, id = kar(q.map((_, i) => i).filter(i => !x.b.includes(i)));
  // önce son seferde yanlış yapılanlar, sonra görülmemiş olay ve 2024-2025 soruları, sonra diğer yeniler, en son görülenler
  const p = i => { const s = x.s[i]; return s ? s[1] ? 0 : 2 + s[0] : q[i][7] >= 2 ? 1 : 2; };
  id.sort((a, b) => p(a) - p(b));
  const sec = kar(id.slice(0, SORU));
  S.test = { k, i: 0, q: sec.map(i => [i, q[i][0] === 's' ? q[i][3].map((_, j) => j) : kar(q[i][3].map((_, j) => j)), -1]) };
  kaydet(); testCiz();
}
function testCiz() {
  const T = S.test, k = T.k, [qi, per, cev] = T.q[T.i], q = V[k].s[qi], bitti = cev !== -1;
  if (!q) { S.test = null; kaydet(); return konuCiz(); }
  const n = T.q.filter(a => a[2] !== -2).length, y = T.q.filter(a => a[2] >= 0 && a[1][a[2]] !== V[k].s[a[0]][4]).length, hak = n - Math.ceil(n * GECME) - y;
  app.innerHTML = ust(KONULAR[k][1], `<div class="cizgi"><i style="width:${(T.i + (bitti ? 1 : 0)) / T.q.length * 100}%"></i></div>`) + `<div class="wrap" style="min-height:calc(100vh - 130px)">
  <div class="arac sayi" style="padding-top:16px"><span>Soru ${T.i + 1} / ${T.q.length}</span><span>${hak >= 0 ? `${hak} yanlış hakkın kaldı` : `<span style="color:var(--no)">${y} yanlış, geçme sınırı aşıldı</span>`}</span></div>
  <div class="soru">${q[1] ? `<small>${esc(q[1])}</small>` : ''}${kok(q[2])}</div>
  <div>${per.map((o, j) => { const d = bitti && o === q[4], z = bitti && j === cev && !d; return `<button class="sik ${d ? 'dogru' : z ? 'yanlis' : bitti ? 'sol' : ''}" data-sik="${j}" ${bitti ? 'disabled' : ''}><span>${HARF[j]}</span><span>${esc(q[3][o])}</span><em>${d ? 'Doğru' : z ? 'Senin cevabın' : ''}</em></button>`; }).join('')}</div>
  ${bitti ? `<div class="acik k" role="status">${cev === -2 ? '<p>Soru iptal edildi, puana katılmıyor.</p>' : ''}${q[5].split(' ‖ ').map(s => `<p>${esc(s)}</p>`).join('')}<div class="row mut"><span>Notun ${q[6]}. sayfası</span>${cev !== -2 ? '<button class="yazi k" data-is="hatali">Bu soru hatalı</button>' : ''}</div></div>` : ''}</div>
  ${bitti ? `<div class="alt"><div class="wrap"><button class="ana" data-is="sonraki">${T.i < T.q.length - 1 ? 'Sonraki soru' : 'Sonucu gör'}</button></div></div>` : ''}`;
}
function cevapla(j) { const a = S.test.q[S.test.i]; if (a[2] !== -1 || j >= a[1].length) return; a[2] = j; const y = scrollY; kaydet(); testCiz(); scrollTo(0, y); app.querySelector('[data-is=sonraki]').focus({ preventScroll: true }); }
let sonuc = null;
function bitir() {
  const T = S.test, k = T.k, x = yaz(k), Q = V[k].s, ge = T.q.filter(a => a[2] !== -2);
  const yan = []; let d = 0;
  ge.forEach(([qi, per, c]) => { const ok = per[c] === Q[qi][4]; if (ok) d++; else yan.push([qi, per[c]]); const s = x.s[qi] || (x.s[qi] = [0, 0]); s[0]++; s[1] = ok ? 0 : 1; });
  const o = ge.length ? d / ge.length : 0, once = gecen(), hak = testHakki(k), gecti = ge.length > 0 && o >= GECME;
  if (hak) { x.d++; x.r = S.tur; x.son = Math.floor(o * 100); if (gecti) x.g = S.tur; else x.o = []; }
  S.test = null; kk = null; kaydet();
  sonuc = { k, d, n: ge.length, o, gecti, hak, once, yan }; sonucCiz();
}
function sonucCiz() {
  const { k, d, n, o, gecti, hak, once, yan } = sonuc, g = gecen(), s = bekleyen()[0], Q = V[k].s;
  const metin = !hak ? 'Bu bir tekrar testiydi, konunun durumu değişmedi.' : gecti ? 'Konu öğrenildi. Bir adım daha yukarıdasın Senoş.' : `Konu öğrenilemedi, ${S.tur + 1}. tura kaldı. O turda önce yanlış yaptığın sorular gelecek.`;
  app.innerHTML = ust(KONULAR[k][1]) + `<div class="wrap"><div class="sonuc">${sena(gecti ? 'sevin' : 'calis', 112)}<div><b class="sayi">%${Math.floor(o * 100)}</b><p class="mut">${n} soruda ${d} doğru</p><p>${metin}</p></div></div>
  ${hak && gecti ? `<div class="yol"></div><p class="oran sayi" style="padding-bottom:24px"><b>%${yuzde(g)}</b><span class="mut">${N} konunun ${g} tanesi öğrenildi</span></p>` : ''}
  <div class="row" style="gap:12px;padding-bottom:32px">${!gecti && hak ? `<button class="ana" data-git="k${k}">Konuya yeniden çalış</button>${s != null ? `<button data-git="k${s}">Sıradaki konu</button>` : ''}` : s != null ? `<button class="ana" data-git="k${s}">Sıradaki konu</button>` : ''}<button data-git="ana">Yolculuğa dön</button></div>
  ${yan.length ? `<h2 style="padding-bottom:16px">${yan.length} yanlışın</h2>${yan.map(([qi, c]) => { const q = Q[qi]; return `<div class="hata">${q[1] ? `<small class="mut">${esc(q[1])}</small>` : ''}<div class="q" style="display:block">${kok(q[2])}</div><div><span>Cevabın</span><span>${esc(q[3][c])}</span><span>Doğrusu</span><span style="color:var(--ok)">${esc(q[3][q[4]])}</span></div><p class="k mut">${q[5].split(' ‖ ').map(esc).join('<br>')} (s. ${q[6]})</p></div>`; }).join('')}` : ''}</div>`;
  const y = app.querySelector('.yol'); if (y) { y.dataset.w = y.clientWidth; yolCiz(y, once / N, g / N); sonOran = g / N; }
}

/* ---------- gezinme ---------- */
function goster() {
  const m = /^#k(\d+)$/.exec(location.hash);
  if (m && +m[1] < N) { acikDers = KONULAR[+m[1]][0]; konuAc(+m[1]); } else if (location.hash === '#onsoz') onsoz(); else ana();
  scrollTo(0, 0);
}
function git(h) { if (location.hash === '#' + h) goster(); else location.hash = h; }
addEventListener('hashchange', goster);
const kart = () => { konuCiz(); scrollTo(0, 0); };
const IS = {
  tur() { sonrakiTur(); acikDers = null; ana(); scrollTo(0, 0); },
  erken() { const y = N - gecen(); document.getElementById('ek').innerHTML = `<div class="kutu"><p>${S.tur}. tur şimdi biter. Öğrenilmemiş ${y} konunun hepsi ${S.tur + 1}. tura geçer.</p><button data-is="tur" style="margin-top:12px">Turu bitir</button></div>`; },
  yeniden: goster, yedek,
  kopya() { const t = document.getElementById('yed'), m = document.getElementById('yedm'); t.select(); (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(() => m.textContent = 'Kopyalandı.', () => m.textContent = 'Kod seçildi, elle kopyalayabilirsin.'); },
  geri() { const m = document.getElementById('yedm'); try { const x = JSON.parse(document.getElementById('yed').value); if (!gecerli(x)) throw 0; S = uyarla(x); sonOran = null; acikDers = null; kaydet(); ana(); scrollTo(0, 0); } catch (e) { m.textContent = 'Bu kod okunamadı. Kodun tamamını yapıştırdığından emin ol.'; } },
  basla() { testBasla(kk); scrollTo(0, 0); },
  bastan() { yaz(kk).o = []; kaydet(); sira = V[kk].k.map((_, i) => i); ki = 0; kart(); },
  gizle() { gizle = !gizle; const y = scrollY; konuCiz(); scrollTo(0, y); },
  geriK() { ki--; kart(); }, ileriK() { ki++; kart(); },
  tekrar() { sira.push(sira.splice(ki, 1)[0]); if (ki >= sira.length - 1) ki = 0; kart(); },
  ogren() { const o = yaz(kk).o, i = sira.splice(ki, 1)[0]; if (!o.includes(i)) o.push(i); kaydet(); kart(); },
  sonraki() { if (S.test.i < S.test.q.length - 1) { S.test.i++; kaydet(); testCiz(); } else bitir(); scrollTo(0, 0); },
  hatali() { const a = S.test.q[S.test.i]; a[2] = -2; const b = yaz(S.test.k).b; if (!b.includes(a[0])) b.push(a[0]); kaydet(); testCiz(); }
};
app.addEventListener('click', e => {
  const b = e.target.closest('[data-git],[data-is],[data-sik],[data-sek],[data-ders]');
  if (b) {
    const d = b.dataset;
    if (d.git) git(d.git); else if (d.is) IS[d.is](); else if (d.sek) { sekme = d.sek; kart(); } else if (d.sik) cevapla(+d.sik);
    else { const x = app.querySelector(`details[data-d="${d.ders}"]`); if (x) { x.open = true; x.scrollIntoView({ block: 'start', behavior: 'smooth' }); } }
    return;
  }
  const g = e.target.closest('.gizli b'); if (g) g.classList.toggle('ac');
});
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || !S.test || !app.querySelector('.soru')) return;
  const j = 'abcde'.indexOf(e.key.toLowerCase()); if (j >= 0) cevapla(j);
});
goster();
}
