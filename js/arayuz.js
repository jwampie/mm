// Panel, harita menüsü, pafta kenarı, küçük harita, bildirimler
import { DURAKLAR, TURLER, BECERILER } from './veri.js';
import { TURKIYE, OTOYOLLAR, GISELER } from './cografya.js';

export const $ = (s) => document.querySelector(s);
const el = (ad, oz = {}, ...ic) => { const e = document.createElement(ad); for (const [k, v] of Object.entries(oz)) if (k in e && k !== 'style') e[k] = v; else e.setAttribute(k, v); e.append(...ic); return e; };
const bag = (b, ana) => el('a', { className: 'bag' + (ana ? ' ana' : ''), href: b.url, ...(b.indir ? { download: '' } : b.url.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener' }) }, b.ad);
const cerceve = (url, ad, sinif = '') => el('div', { className: 'gomulu ' + sinif }, el('iframe', { src: url, title: ad, allow: 'autoplay; fullscreen; encrypted-media; picture-in-picture; xr-spatial-tracking', referrerPolicy: 'strict-origin-when-cross-origin' }));

function agnoCiz() {
  const v = [['2018', 3.5], ['2019', 1.99], ['2020', 1.36], ['2021', 2.51], ['2022', 2.44], ['2025', 2.69]], X = (i) => 34 + i * 98, Y = (a) => 190 - a * 42, yol = v.map(([, a], i) => `${i ? 'L' : 'M'}${X(i)} ${Y(a)}`).join('');
  return `<svg class="grafik" viewBox="0 0 560 226" role="img" aria-label="AGNO: ${v.map((a) => a.join(' yılında ')).join(', ')}" stroke-width="0"><path d="${yol}L${X(5)} 190L${X(0)} 190Z" fill="#cfe0f2"/><path d="${yol}" stroke="#0d4f9e" stroke-width="4"/>${v.map(([y, a], i) => `<circle cx="${X(i)}" cy="${Y(a)}" r="7" fill="#fff" stroke="#0d4f9e" stroke-width="4"/><text x="${X(i)}" y="${Y(a) - 17}" text-anchor="middle">${a.toFixed(2)}</text><text class="yil" x="${X(i)}" y="214" text-anchor="middle">${y}</text>`).join('')}</svg>`;
}
function agCiz() {
  const P = (a) => { let s = ''; for (let i = 0; i < a.length; i += 2) s += `${i ? 'L' : 'M'}${((a[i] - 25.4) * 28.6).toFixed(1)} ${((42.4 - a[i + 1]) * 36.8).toFixed(1)}`; return s; };
  return `<svg class="grafik ag" viewBox="0 0 560 250" role="img" aria-label="Türkiye otoyol ağı ve gişeler" stroke-width="0"><path d="${TURKIYE.map(P).join('Z')}Z" fill="#fff"/><path d="${OTOYOLLAR.map(P).join('')}" stroke="#d8443c" stroke-width="3.6" stroke-linejoin="round"/>${GISELER.map(([b, e]) => `<circle cx="${((b - 25.4) * 28.6).toFixed(1)}" cy="${((42.4 - e) * 36.8).toFixed(1)}" r="1.3" fill="#1d2b33"/>`).join('')}</svg>`;
}
const html = (s) => { const t = document.createElement('template'); t.innerHTML = s; return t.content; };

const BLOK = {
  p: (b) => el('p', {}, b.x),
  h: (b) => el('h3', {}, b.x),
  liste: (b) => el('dl', {}, ...b.x.map(([a, c]) => el('div', {}, el('dt', {}, a), el('dd', {}, c)))),
  zaman: (b) => el('ol', { className: 'zaman' }, ...b.x.map(([z, a, c]) => el('li', {}, el('small', {}, z), el('b', {}, a), ...(c ? [el('p', {}, c)] : [])))),
  sayi: (b) => el('div', { className: 'sayi' }, ...b.x.map(([n, a]) => el('div', {}, el('b', {}, n), el('span', {}, a)))),
  etiket: (b) => el('ul', { className: 'etiket' }, ...b.x.map((a) => el('li', {}, a))),
  link: (b) => bag(b),
  linkler: (b) => el('div', { className: 'linkler' }, ...b.x.map(([ad, url]) => bag({ ad, url }))),
  gom: (b) => { const d = el('button', { className: 'bag ana', onclick: () => d.replaceWith(cerceve(b.url, b.ad)) }, b.ad); return d; },
  yt: (b) => { const kutu = el('div', { className: 'video-sec' }), yer = el('div', {}); b.x.forEach((k, i) => kutu.append(el('button', { 'aria-pressed': 'false', onclick: (e) => { kutu.querySelectorAll('button').forEach((q) => q.setAttribute('aria-pressed', q === e.currentTarget)); yer.replaceChildren(cerceve(`https://www.youtube-nocookie.com/embed/${k}?autoplay=1`, `Video ${i + 1}`, 'video')); yer.style.marginTop = '12px'; } }, b.x.length > 1 ? `Bölüm ${i + 1}` : 'Videoyu oynat'))); return el('div', {}, kutu, yer); },
  gorev: (b) => el('div', { className: 'gorev-bas' }, el('p', {}, b.x), el('button', { className: 'bag ana', onclick: () => document.dispatchEvent(new CustomEvent('gorev')) }, b.ad)),
  agno: () => html(agnoCiz()),
  otoyol: () => html(agCiz()),
  beceri: () => el('div', { className: 'beceri' }, ...BECERILER.map(([a, c, y, r]) => el('div', {}, el('b', {}, el('span', {}, a), el('span', {}, `%${y}`)), el('p', {}, c), el('i', { style: `--c:${r};--y:${y}%` })))),
  cizim: (b) => el('figure', {}, el('img', { className: 'cizim', src: b.url, alt: b.ad, loading: 'lazy' }), el('figcaption', {}, b.ad)),
};

// ---------------------------------------------------------------- panel
const panel = $('#panel'); let acik = null, kapanis, odakGeri = null;
export const panelAcik = () => acik;
export function panelAc(d, olay) {
  clearTimeout(kapanis); panel.classList.remove('gidiyor'); acik = d; panel.hidden = false; document.body.classList.add('panelde'); panel.style.setProperty('--renk', TURLER[d.tur].renk);
  $('#p-ad').textContent = d.ad; $('#p-tarih').textContent = d.tarih; const g = $('#p-govde'); g.replaceChildren(el('p', { className: 'ozet' }, d.ozet), ...d.govde.map((b) => BLOK[b.t](b))); g.scrollTop = 0;
  odakGeri = document.activeElement; g.focus({ preventScroll: true }); history.replaceState(null, '', '#' + d.id); olay?.();
}
export function panelKapat() {
  if (!acik) return; acik = null; document.body.classList.remove('panelde'); panel.classList.add('gidiyor'); history.replaceState(null, '', location.pathname + location.search);
  kapanis = setTimeout(() => { panel.hidden = true; panel.classList.remove('gidiyor'); $('#p-govde').replaceChildren(); }, 290); (odakGeri?.isConnected && odakGeri !== document.body ? odakGeri : $('#sahne')).focus({ preventScroll: true });
}

// ---------------------------------------------------------------- harita menüsü
const menu = $('#menu'), pinler = {}, satirlar = {};
export const menuAcik = () => !menu.hidden;
export function menuKur(pafta, git) {
  if (pafta) { $('.pafta canvas').replaceWith(pafta); } else $('.pafta')?.remove();
  for (const [t, { ad, renk }] of Object.entries(TURLER)) {
    const ul = el('ul'); DURAKLAR.filter((d) => d.tur === t).forEach((d) => {
      const sec = (v) => () => { pinler[d.id]?.classList.toggle('secili', v); s.classList.toggle('secili', v); }, s = el('button', { className: 'satir', onclick: () => git(d.id), onmouseenter: () => sec(true)(), onmouseleave: () => sec(false)() }, el('span', {}, d.ad), el('small', {}, d.tarih)); satirlar[d.id] = s; ul.append(el('li', {}, s));
      if (pafta) { const p = el('button', { 'data-ad': d.ad, 'aria-label': d.ad, onclick: () => git(d.id), onmouseenter: () => sec(true)(), onmouseleave: () => sec(false)() }); p.style.cssText = `left:${(d.konum[0] / pafta.S + 0.5) * 100}%;top:${(d.konum[1] / pafta.S + 0.5) * 100}%;--renk:${renk}`; pinler[d.id] = p; $('#pinler').append(p); }
    }); const b = el('section', { style: `--renk:${renk}` }, el('h3', {}, ad), ul); $('#gruplar').append(b);
  }
}
export function menuAc(oy, aci, S) { menu.hidden = false; if (oy) { const b = $('#ben'); b.style.left = `${(oy.x / S + 0.5) * 100}%`; b.style.top = `${(oy.z / S + 0.5) * 100}%`; b.style.transform = `rotate(${Math.PI - aci}rad)`; } menu.focus({ preventScroll: true }); }
export function menuKapat() { menu.hidden = true; $('#sahne').focus({ preventScroll: true }); }
export function gezildi(id, n) { pinler[id]?.classList.add('gezildi'); satirlar[id]?.classList.add('gezildi'); $('#sayac').textContent = `${n}/${DURAKLAR.length}`; }

// ---------------------------------------------------------------- bildirim, istem
let bz; export function bildir(m, sure = 2200) { const b = $('#bildirim'); b.textContent = m; b.classList.add('acik'); clearTimeout(bz); bz = setTimeout(() => b.classList.remove('acik'), sure); }
let sonIstem = ''; export function istem(m, renk) { const a = m ? m + renk : ''; if (a === sonIstem) return; sonIstem = a; const i = $('#istem'); i.hidden = !m; if (m) { i.querySelector('span').textContent = m; i.style.setProperty('--renk', renk); i.style.animation = 'none'; void i.offsetWidth; i.style.animation = ''; } }

// ---------------------------------------------------------------- pafta kenarı: konumla kayan koordinat cetveli (UTM 35T, YTÜ Davutpaşa çevresi)
const DOGU = 658600, KUZEY = 4542900, cu = $('#cetvel-ust'), cs = $('#cetvel-sol'), binlik = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
let cw = 0, ch = 0, dp = 1;
function cetvelBoyut() { dp = Math.min(2, devicePixelRatio || 1); cw = cu.clientWidth; ch = cs.clientHeight; cu.width = cw * dp; cu.height = 22 * dp; cs.width = 22 * dp; cs.height = ch * dp; sonC = ''; }
let sonC = ''; addEventListener('resize', cetvelBoyut);
export function cetvel(x, z) {
  if (innerWidth <= 820) return; if (!cw) cetvelBoyut(); const k = `${x.toFixed(1)},${z.toFixed(1)}`; if (k === sonC) return; sonC = k;
  for (const [c, L, m, dik] of [[cu.getContext('2d'), cw, DOGU + x, 0], [cs.getContext('2d'), ch, KUZEY - z, 1]]) {
    c.setTransform(dp, 0, 0, dp, 0, 0); c.clearRect(0, 0, dik ? 22 : L, dik ? L : 22); if (dik) { c.translate(0, L); c.rotate(-Math.PI / 2); } c.fillStyle = '#1d2b33'; c.font = '600 12.5px Overpass, sans-serif'; const P = 13, ilk = Math.ceil(m - L / 2 / P);
    for (let i = ilk; i <= m + L / 2 / P; i++) { const q = (i - m) * P + L / 2, b = i % 10 === 0; c.fillRect(q, b ? 8 : i % 5 === 0 ? 14 : 18, b ? 1.5 : 1, 22); if (b) c.fillText(binlik(i), q + 6, 14); }
  }
}

// ---------------------------------------------------------------- küçük harita
const mc = $('#minik canvas').getContext('2d');
export function minik(pafta, oy, aci, duraklar, arac, noktalar) {
  const b = 300, g = 110, s = pafta.width / pafta.S, w = g * s; mc.fillStyle = '#78b0c8'; mc.fillRect(0, 0, b, b); mc.drawImage(pafta, (oy.x - g / 2) * s + pafta.width / 2, (oy.z - g / 2) * s + pafta.height / 2, w, w, 0, 0, b, b);
  const k = b / g; for (const d of duraklar) { const x = (d.x - oy.x) * k + b / 2, y = (d.z - oy.z) * k + b / 2; if (x < -10 || y < -10 || x > b + 10 || y > b + 10) continue; mc.fillStyle = d.gezildi ? '#fff' : TURLER[d.tur].renk; mc.strokeStyle = d.gezildi ? TURLER[d.tur].renk : '#fff'; mc.lineWidth = 4; mc.beginPath(); mc.arc(x, y, 9, 0, 7); mc.fill(); mc.stroke(); }
  for (const n of noktalar || []) { const x = Math.max(16, Math.min(b - 16, (n.x - oy.x) * k + b / 2)), y = Math.max(16, Math.min(b - 16, (n.z - oy.z) * k + b / 2)); for (const [r, w] of [['#fff', 12], ['#e8642c', 6]]) { mc.strokeStyle = r; mc.lineWidth = w; mc.beginPath(); mc.arc(x, y, 12, 0, 7); mc.stroke(); } }
  if (arac) { const sn = (v) => Math.max(18, Math.min(b - 18, v * k + b / 2)), x = sn(arac.x - oy.x), y = sn(arac.z - oy.z); mc.save(); mc.translate(x, y); mc.rotate(Math.PI - arac.aci); mc.fillStyle = '#1f62b0'; mc.strokeStyle = '#fff'; mc.lineWidth = 5; mc.beginPath(); mc.roundRect(-9, -15, 18, 30, 5); mc.stroke(); mc.fill(); mc.fillStyle = '#fff'; mc.fillRect(-6, -7, 12, 5); mc.restore(); }
  mc.save(); mc.translate(b / 2, b / 2); mc.rotate(Math.PI - aci); mc.fillStyle = '#d8443c'; mc.strokeStyle = '#fff'; mc.lineWidth = 5; mc.beginPath(); mc.moveTo(0, -17); mc.lineTo(13, 14); mc.lineTo(0, 7); mc.lineTo(-13, 14); mc.closePath(); mc.stroke(); mc.fill(); mc.restore();
}
