// Her durağın 3D modeli. Ön yüz +z yönüdür. Hepsi kod: hazır model ya da resim yok.
// o = { grup, kutu(), daire(), her(), taban, durak } : dunya.js tarafından verilir.
import { T, Kil, ortak, kilMat, isikMat, camMat, kutu, sil, koni, kure, yarimKure, kapsul, simit, boru, torna, kalip, cokgen, cubuk, tuval, pano, sigdir, YAZI, rastgele } from './kil.js';
import { DUNYA, TURKIYE, OTOYOLLAR, GISELER } from './cografya.js';
import { DEKOFIBER, MM_MONOGRAM } from './logolar.js';
import { BLOKLAR } from './santiye_veri.js';
import { devrilen } from './fizik.js';

const P2 = Math.PI / 2;

// ------------------------------------------------------------ ortak eşyalar
function totalStation(k, x, z, s = 1, y = 0) {
  const p = (a, b, c) => [x + a * s, y + b * s, z + c * s];
  for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5; cubuk(k, p(Math.cos(a) * 0.1, 1.35, Math.sin(a) * 0.1), p(Math.cos(a) * 0.55, 0, Math.sin(a) * 0.55), 0.045 * s, '#e3c27a', 0.03 * s); cubuk(k, p(Math.cos(a) * 0.36, 0.5, Math.sin(a) * 0.36), p(Math.cos(a) * 0.56, 0, Math.sin(a) * 0.56), 0.05 * s, '#3b4248'); }
  k.ekle(sil(0.2, 0.2, 0.07), '#3b4248', p(0, 1.38, 0), [0, 0, 0], s).ekle(sil(0.13, 0.16, 0.12), '#f0b400', p(0, 1.47, 0), [0, 0, 0], s);
  k.ekle(kutu(0.09, 0.42, 0.2, 0.03), '#f0b400', p(-0.17, 1.74, 0), [0, 0, 0], s).ekle(kutu(0.09, 0.42, 0.2, 0.03), '#f0b400', p(0.17, 1.74, 0), [0, 0, 0], s).ekle(kutu(0.42, 0.08, 0.2, 0.03), '#3b4248', p(0, 1.55, 0), [0, 0, 0], s);
  k.ekle(kutu(0.23, 0.22, 0.3, 0.05), '#f4f1e8', p(0, 1.78, 0), [0.12, 0, 0], s).ekle(sil(0.08, 0.08, 0.2), '#22282d', p(0, 1.76, 0.2), [P2 + 0.12, 0, 0], s).ekle(simit(0.15, 0.025, 12, Math.PI), '#3b4248', p(0, 1.95, 0), [0, 0, 0], s);
}
function saksi(k, x, y, z, s = 1, renk = '#e9e4da') {
  k.ekle(sil(0.22, 0.16, 0.34), renk, [x, y + 0.17 * s, z], [0, 0, 0], s);
  for (let i = 0; i < 7; i++) { const a = i * 0.9; k.ekle(kure(0.2, 10), i % 2 ? '#4f9a5c' : '#66b36c', [x + Math.cos(a) * 0.2 * s, y + (0.55 + (i % 3) * 0.17) * s, z + Math.sin(a) * 0.2 * s], [0.5 * Math.sin(a), 0, -0.6 * Math.cos(a)], [0.55 * s, 1.3 * s, 0.55 * s]); }
}
function koltuk(k, x, z, a) {
  const c = Math.cos(a), s = Math.sin(a), d = (p, q) => [x + p * c + q * s, z - p * s + q * c];
  for (let i = 0; i < 5; i++) { const b = i * 1.257; cubuk(k, [x, 0.42, z], [x + Math.cos(b) * 0.4, 0.34, z + Math.sin(b) * 0.4], 0.035, '#2b3137'); k.ekle(kure(0.06, 8), '#1c2125', [x + Math.cos(b) * 0.4, 0.34, z + Math.sin(b) * 0.4]); }
  k.ekle(sil(0.05, 0.05, 0.4), '#8b949b', [x, 0.6, z]).ekle(kutu(0.68, 0.14, 0.66), '#2f363c', [x, 0.84, z], [0, a, 0]);
  const [bx, bz] = d(0, 0.34); k.ekle(kutu(0.62, 0.85, 0.12), '#39424a', [bx, 1.35, bz], [0, a, 0]);
}
function monitor(grup, k, x, y, z, a, w, doku) {
  const h = w * 0.58, nx = Math.sin(a), nz = Math.cos(a);
  k.ekle(kutu(w + 0.1, h + 0.1, 0.07), '#20262b', [x, y + h / 2 + 0.22, z], [0, a, 0]).ekle(sil(0.04, 0.04, 0.3), '#39424a', [x - nx * 0.05, y + 0.15, z - nz * 0.05]).ekle(kutu(0.42, 0.04, 0.26), '#39424a', [x, y + 0.02, z], [0, a, 0]);
  const e = pano(w, h, doku, true); e.position.set(x + nx * 0.042, y + h / 2 + 0.22, z + nz * 0.042); e.rotation.y = a; grup.add(e);
}
function cerceve(grup, k, x, y, z, a, w, h, ciz, renk = '#6b4327') {
  k.ekle(kutu(w + 0.14, h + 0.14, 0.07, 0.02), renk, [x, y, z], [0, a, 0]);
  const e = pano(w, h, tuval(Math.round(w * 220), Math.round(h * 220), ciz)); e.position.set(x + Math.sin(a) * 0.041, y, z + Math.cos(a) * 0.041); e.rotation.y = a; grup.add(e);
}
// yon: yan duvarın tarafı. Laboratuvar (+1) ve stüdyo (-1) yan yana gelince |__| biçiminde tek oda olur.
function oda(o, duvar, zeminRenk, yon) {
  const k = new Kil(), W = 10, D = 8.4;
  k.ekle(kutu(W + 0.5, 0.34, D + 0.5, 0.14), '#4c545b', [0, 0.1, 0]);
  for (let i = 0; i < 12; i++) k.ekle(kutu(W / 12 - 0.03, 0.06, D, 0.01), i % 3 ? zeminRenk[0] : zeminRenk[1], [-W / 2 + (i + 0.5) * W / 12, 0.29, 0]);
  k.ekle(kutu(W + 0.5, 4.4, 0.26, 0.02), duvar[0], [0, 2.4, -D / 2 - 0.08]).ekle(kutu(0.26, 4.4, D + 0.1, 0.1), duvar[1], [yon * (W / 2 + 0.08), 2.4, 0]);
  k.ekle(kutu(W, 0.16, 0.06, 0.02), '#fff7ea', [0, 0.42, -D / 2 + 0.06]).ekle(kutu(0.06, 0.16, D, 0.02), '#fff7ea', [yon * (W / 2 - 0.06), 0.42, 0]);
  o.kutu(0, 0, W + 0.5, D + 0.5, 0.32); o.kutu(0, -D / 2 - 0.1, W + 0.4, 0.4, 4.6); o.kutu(yon * (W / 2 + 0.1), 0, 0.4, D, 4.6);
  return k;
}
function masa(k, o, x, z, w, d, renk = '#c98f5a') {
  k.ekle(kutu(w, 0.12, d), renk, [x, 1.12, z]);
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.ekle(kutu(0.1, 0.78, 0.1, 0.02), '#39424a', [x + a * (w / 2 - 0.12), 0.7, z + b * (d / 2 - 0.12)]);
  o.kutu(x, z, w, d, 1.18);
}
const kod = (x, w, h) => { const r = rastgele(4); x.fillStyle = '#17202a'; x.fillRect(0, 0, w, h); const c = ['#7fd1ff', '#ffd479', '#9be29b', '#f59a9a', '#c9d3dc']; for (let i = 0; i < 13; i++) { let a = 22 + (r() * 3 | 0) * 22; x.fillStyle = '#506070'; x.fillRect(6, 14 + i * 21, 8, 8); while (a < w - 60 && r() > 0.14) { const b = 14 + r() * 60; x.fillStyle = c[(r() * 5) | 0]; x.fillRect(a, 14 + i * 21, b, 8); a += b + 9; } } };
const dem = (x, w, h) => { const im = x.createImageData(w, h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const v = (Math.sin(i / 48) + Math.cos(j / 37 + i / 80) + Math.sin((i + j) / 60)) / 6 + 0.5, q = Math.floor(v * 9) / 9, o = (j * w + i) * 4; im.data.set([60 + 190 * q, 170 + 40 * Math.sin(q * 3), 110 - 50 * q + 60 * (1 - q), 255], o); } x.putImageData(im, 0, 0); };

// ------------------------------------------------------------ GENEL
export function yazici(o) {
  const k = new Kil();
  k.ekle(kutu(5, 0.5, 3.8, 0.2), '#f7f3e6', [0, 0.2, 0]).ekle(kutu(4, 1.5, 2.7, 0.22), '#2f373e', [0, 1.2, 0]).ekle(kutu(3.6, 0.3, 2.3, 0.12), '#434d55', [0, 2.02, -0.05]);
  k.ekle(kutu(2.9, 0.42, 0.3, 0.05), '#15191c', [0, 1.1, 1.28]).ekle(kutu(3, 0.1, 1.5, 0.04), '#434d55', [0, 0.82, 1.95], [0.12, 0, 0]).ekle(kutu(2.7, 1.1, 0.12, 0.04), '#434d55', [0, 2.6, -1.05], [-0.35, 0, 0]);
  ['#4fc36e', '#f0b400', '#d8443c'].forEach((c, i) => k.ekle(sil(0.09, 0.09, 0.08), c, [1.15 + i * 0.26, 2.2, 0.8]));
  o.grup.add(k.bitir()); o.kutu(0, 0, 5, 3.8, 0.45); o.kutu(0, 0, 4, 2.7, 2.1);
  const cv = tuval(420, 560, (x, w, h) => {
    x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#00704a'; x.font = `800 58px ${YAZI}`; x.fillText('Melih Mavi', 34, 84); x.fillStyle = '#4a5259'; x.font = `500 27px ${YAZI}`; x.fillText('Harita mühendisi', 34, 124);
    for (let i = 0; i < 15; i++) { x.fillStyle = i % 5 ? '#cfd5d8' : '#00704a'; x.fillRect(34, 164 + i * 25, i % 5 ? 220 + ((i * 67) % 130) : 110, i % 5 ? 9 : 12); }
  });
  const kagit = pano(2.4, 3.2, cv); kagit.material.side = T.DoubleSide; kagit.rotation.x = -P2 + 0.12; o.grup.add(kagit);
  const arka = new T.Mesh(kutu(2.3, 1.7, 0.03, 0), new T.MeshStandardMaterial({ color: '#fff' })); arka.position.set(0, 3.1, -1.2); arka.rotation.x = -0.35; o.grup.add(arka);
  o.her((t) => { const a = Math.min(1, (t % 7) / 2.6); kagit.position.set(0, 1.02 - a * 0.14, 0.15 + a * 1.75); });
}

// ------------------------------------------------------------ MÜHENDİSLİK
export function lab(o) {
  const g = o.grup, k = oda(o, ['#ecd9c6', '#e2ccb6'], ['#a8764f', '#b5835a'], 1);
  k.ekle(kutu(5, 0.04, 3.6, 0.02), '#d9c3a0', [-0.6, 0.34, 0.8]);
  masa(k, o, -0.4, -3.2, 5.6, 1.5); masa(k, o, -4.2, -2.1, 1.5, 3.4);
  monitor(g, k, 0.8, 1.18, -3.4, -0.12, 1.7, tuval(512, 296, kod)); monitor(g, k, -1.3, 1.18, -3.45, 0.1, 1.9, tuval(512, 296, dem));
  k.ekle(kutu(1.1, 0.06, 0.36, 0.03), '#2b3137', [-0.1, 1.22, -2.75]).ekle(kutu(0.16, 0.06, 0.25, 0.03), '#f4f1e8', [-0.95, 1.22, -2.75]);
  k.ekle(sil(0.13, 0.12, 0.28), '#ffffff', [1.9, 1.32, -2.8]).ekle(simit(0.08, 0.025, 12), '#ffffff', [1.76, 1.32, -2.8]);
  k.ekle(kutu(0.9, 0.7, 0.8), '#3a4249', [-4.2, 1.54, -3.2]).ekle(yarimKure(0.34), '#f0b400', [-4.2, 1.9, -3.2], [0, 0, 0], [1, 0.95, 1.15]).ekle(sil(0.44, 0.44, 0.04), '#f0b400', [-4.2, 1.92, -3.14]).ekle(kutu(0.1, 0.1, 0.7, 0.04), '#ffd24a', [-4.2, 2.24, -3.2]);
  k.ekle(kutu(3, 0.09, 0.6, 0.03), '#a8764f', [2.9, 3.1, -3.85]);
  ['#0d4f9e', '#d8443c', '#1f9d62', '#f0b400', '#39424a'].forEach((c, i) => k.ekle(kutu(0.16, 0.62 - (i % 3) * 0.06, 0.4, 0.02), c, [2.6 - i * 0.19, 3.45 - (i % 3) * 0.03, -3.85]));
  k.ekle(kure(0.36), '#3f94d1', [3.8, 3.66, -3.8]).ekle(kure(0.3, 10), '#69b35a', [3.92, 3.72, -3.66], [0, 0, 0], [0.7, 1, 0.8]).ekle(simit(0.42, 0.02, 24), '#c98f5a', [3.8, 3.66, -3.8], [0, 0.5, 0.4]).ekle(sil(0.16, 0.2, 0.08), '#6b4327', [3.8, 3.2, -3.8]);
  saksi(k, 1.6, 3.14, -3.85, 0.6); saksi(k, -4.3, 1.18, -1, 0.8);
  totalStation(k, 3.7, 1.3, 1.3, 0.3); o.daire(3.7, 1.3, 0.55, 3.2);
  koltuk(k, -0.4, -1.4, -0.4); o.daire(-0.4, -1.4, 0.35, 1.6);
  k.ekle(sil(0.5, 0.42, 0.75), '#a5713f', [-3.9, 0.68, 1.6]); o.daire(-3.9, 1.6, 0.5, 1.6);
  for (let i = 0; i < 6; i++) k.ekle(sil(0.09, 0.09, 1.5), '#fffaf0', [-3.9 + Math.cos(i) * 0.23, 1.3, 1.6 + Math.sin(i) * 0.23], [Math.sin(i) * 0.14, 0, -Math.cos(i) * 0.14]);
  const belge = (renk) => (x, w, h) => { x.fillStyle = '#fffaf0'; x.fillRect(0, 0, w, h); x.strokeStyle = renk; x.lineWidth = 8; x.strokeRect(16, 16, w - 32, h - 32); x.fillStyle = '#b9b2a2'; for (let i = 0; i < 5; i++) x.fillRect(w * 0.22, h * (0.28 + i * 0.1), w * 0.56, 5); x.fillStyle = renk; x.beginPath(); x.arc(w / 2, h * 0.82, h * 0.07, 0, 7); x.fill(); };
  cerceve(g, k, -2.6, 3.3, -4.02, 0, 1.5, 1.1, belge('#f0b400')); cerceve(g, k, -4.2, 3.4, -4.02, 0, 0.8, 1.05, belge('#0d4f9e'));
  cerceve(g, k, 4.85, 2.9, 0.6, -P2, 3, 2, (x, w, h) => { dem(x, w, h); x.strokeStyle = '#fff'; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); }, '#39424a');
  const fener = new Kil(isikMat).ekle(kutu(1.5, 0.05, 0.16, 0.02), '#fff3cf', [-0.4, 2.98, -3.9]); g.add(fener.bitir(false));
  g.add(k.bitir()); o.isik(-0.5, 3.4, -1, '#ffdca8');
}

// YTÜ Davutpaşa'daki taş bina (eski kışla): ortabahçeyi saran iki katlı kanatlar. Uzunluğu kısaltılmış, kat yüksekliği insana göre.
export function ytu(o) {
  const k = new Kil(), g = o.grup, X = 14, Z = 8.5, T0 = 2.8, XI = X - T0, ZI = Z - T0, XO = X - T0 / 2, ZO = Z - T0 / 2, KAPI = 1.5, SACAK = 4.4, MAHYA = 5.55, TAS = '#c6c8c4', KOYU = '#9ea19d', KIREMIT = ['#b5452c', '#9f3a24'];
  // kanatlar: [x, z, en, boy]
  const kanat = []; for (const s of [-1, 1]) { kanat.push([s * (KAPI + X) / 2, ZO, X - KAPI, T0], [s * (1.6 + X) / 2, -ZO, X - 1.6, T0]); for (const q of [-1, 1]) kanat.push([s * XO, q * (KAPI + ZI) / 2, T0, ZI - KAPI]); }
  for (const [x, z, w, d] of kanat) {
    k.ekle(kutu(w, SACAK + 1.2, d, 0), TAS, [x, SACAK / 2 - 0.6, z]).ekle(kutu(w + 0.12, 0.34, d + 0.12, 0.03), KOYU, [x, 0.17, z]).ekle(kutu(w + 0.1, 0.1, d + 0.1, 0.02), KOYU, [x, 2.22, z]).ekle(kutu(w + 0.5, 0.14, d + 0.5, 0.03), '#e2e1da', [x, SACAK - 0.06, z]);
    o.kutu(x, z, w, d, SACAK + 0.15); for (const [t, h] of [[0.75, 0.8], [0.35, 0.4]]) o.kutu(x, z, w > d ? w : w * t, w > d ? d * t : d, MAHYA - h);
  }
  // kemerli kapılar: önde ve iki yanda
  const kemer = new T.Shape(); kemer.moveTo(-KAPI, SACAK); kemer.lineTo(-KAPI, 2); kemer.absarc(0, 2, KAPI, Math.PI, 0, true); kemer.lineTo(KAPI, SACAK);
  const soye = new T.Shape(); soye.moveTo(-KAPI - 0.3, 0); soye.lineTo(-KAPI - 0.3, 2); soye.absarc(0, 2, KAPI + 0.3, Math.PI, 0, true); soye.lineTo(KAPI + 0.3, 0); soye.lineTo(KAPI, 0); soye.lineTo(KAPI, 2); soye.absarc(0, 2, KAPI, 0, Math.PI, false); soye.lineTo(-KAPI, 0);
  for (const [x, z, a] of [[0, ZO, 0], [XO, 0, P2], [-XO, 0, -P2]]) {
    const c = Math.cos(a), s = Math.sin(a), D = (p, q) => [x + p * c + q * s, z - p * s + q * c], yer = (p, h, q) => { const [u, v] = D(p, q); return [u, h, v]; };
    k.ekle(kalip(kemer, T0, 0, 14), TAS, yer(0, 0, -T0 / 2), [0, a, 0]).ekle(kalip(soye, 0.14, 0, 14), '#e8e6de', yer(0, 0, T0 / 2), [0, a, 0]).ekle(kalip(soye, 0.14, 0, 14), '#e8e6de', yer(0, 0, -T0 / 2 - 0.14), [0, a, 0]).ekle(kutu(KAPI * 2 + 0.1, 0.14, T0 + 0.5, 0.03), '#e2e1da', yer(0, SACAK - 0.06, 0), [0, a, 0]);
    for (const p of [-1, 1]) { k.ekle(kutu(0.09, 2.5, 1.15, 0.02), '#3a3f42', yer(p * (KAPI - 0.06), 1.28, 0.1), [0, a, 0]); for (const h of [0.6, 1.9]) k.ekle(kutu(0.12, 0.08, 1.1, 0), '#8d979e', yer(p * (KAPI - 0.07), h, 0.1), [0, a, 0]); }
    const yan = a !== 0; o.kutu(x, z, yan ? T0 : KAPI * 2, yan ? KAPI * 2 : T0, SACAK + 0.15, 0, o.taban + 3.1); o.kutu(x, z, yan ? T0 * 0.45 : KAPI * 2, yan ? KAPI * 2 : T0 * 0.45, MAHYA - 0.45, 0, o.taban + 3.1);
  }
  // kapı önü babaları: yaya geçer, araç geçmez
  for (const [x, z, a] of [[0, Z + 0.7, 0], [X + 0.7, 0, P2], [-X - 0.7, 0, P2], [0, -Z - 0.7, 0]]) for (const p of [-0.75, 0.75]) { const u = x + p * Math.cos(a), v = z - p * Math.sin(a); k.ekle(sil(0.1, 0.12, 0.8, 12), '#39424a', [u, 0.4, v]).ekle(kure(0.12, 10), '#39424a', [u, 0.82, v]).ekle(sil(0.112, 0.112, 0.1, 12), '#f4f1e8', [u, 0.62, v]); o.daire(u, v, 0.12, 0.9); }
  // kiremit çatı: köşelerde kesintisiz döner, sıra sıra iki ton
  const yuzey = (n, renk) => { const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(n.flat(), 3)); G.computeVertexNormals(); k.ekle(G, renk); };
  const ara = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), egimli = (a, b, c, d) => { for (let i = 0; i < 7; i++) { const t = i / 7, e = (i + 1) / 7, p = [ara(a, d, t), ara(b, c, t), ara(b, c, e), ara(a, d, e)], [u, v, w, z] = p, yon = (v[2] - u[2]) * (w[0] - u[0]) - (v[0] - u[0]) * (w[2] - u[2]); yuzey(yon > 0 ? [u, v, w, u, w, z] : [u, w, v, u, z, w], KIREMIT[i & 1]); } };
  const S = 0.36, dis = [X + S, Z + S], ic = [XI - S, ZI - S], ek = SACAK + 0.02;
  const cati = (ex, p0, p1, sg) => { // ex: kanat x ekseninde mi; p0..p1: boy aralığı uçları [dış, mahya, iç]
    const n = (u, h, v) => (ex ? [u, h, v] : [v, h, u]), [d, m, q] = ex ? [dis[1], ZO, ic[1]] : [dis[0], XO, ic[0]];
    egimli(n(p0[0], ek, sg * d), n(p1[0], ek, sg * d), n(p1[1], MAHYA, sg * m), n(p0[1], MAHYA, sg * m)); egimli(n(p0[2], ek, sg * q), n(p1[2], ek, sg * q), n(p1[1], MAHYA, sg * m), n(p0[1], MAHYA, sg * m)); cubuk(k, n(p0[1], MAHYA, sg * m), n(p1[1], MAHYA, sg * m), 0.1, '#8f3420');
  };
  const ux = [dis[0], XO, ic[0]], uz = [dis[1], ZO, ic[1]], eksi = (a) => a.map((v) => -v), kes = [1.8, 1.8, 1.8];
  cati(true, eksi(ux), ux, 1); cati(false, eksi(uz), uz, 1); cati(false, eksi(uz), uz, -1); cati(true, eksi(ux), eksi(kes), -1); cati(true, kes, ux, -1);
  for (const a of [-1, 1]) { for (const b of [-1, 1]) { cubuk(k, [a * XO, MAHYA, b * ZO], [a * dis[0], ek + 0.04, b * dis[1]], 0.09, '#8f3420'); } const u = a * 1.62, p = [[u, SACAK, -ZO - T0 / 2], [u, SACAK, -ZO + T0 / 2], [u, MAHYA - 0.08, -ZO]]; yuzey([...p, p[0], p[2], p[1]], TAS); }
  // pencereler: üst kat uzun, alt kat kısa; hepsi kemerli
  const sekil = (w, h) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - w / 2); s.absarc(0, h - w / 2, w / 2, 0, Math.PI, false); return s; };
  const yerler = [], inis = [], yuz = (cx, cz, a, yari) => { const c = Math.cos(a), s = Math.sin(a); let n = 0; for (let u = 2.55; u < yari - 0.5; u += 1.42, n++) for (const q of [-1, 1]) { yerler.push([cx + q * u * c, cz - q * u * s, a]); if (n % 3 === 2) inis.push([cx + q * (u + 0.71) * c + 0.07 * s, cz - q * (u + 0.71) * s + 0.07 * c]); } };
  yuz(0, Z, 0, X); yuz(0, -Z, Math.PI, X); yuz(X, 0, P2, Z); yuz(-X, 0, -P2, Z); yuz(0, ZI, Math.PI, XI); yuz(0, -ZI, 0, XI); yuz(XI, 0, -P2, ZI); yuz(-XI, 0, P2, ZI);
  inis.forEach(([x, z]) => k.ekle(sil(0.045, 0.045, SACAK - 0.1, 6), '#f4f3ee', [x, SACAK / 2, z]));
  const camM = new T.MeshStandardMaterial({ color: '#3f5c6c', roughness: 0.35, emissive: '#ffc36b', emissiveIntensity: 0 }), O3 = new T.Object3D();
  for (const [h, y0] of [[1.42, 2.55], [1.05, 0.75]]) {
    const w = 0.6, f = new Kil().ekle(kalip(sekil(w + 0.26, h + 0.2), 0.05, 0, 6), '#adb0ac', [0, -0.06, 0]).ekle(kutu(w + 0.34, 0.07, 0.16, 0), '#e8e6de', [0, -0.07, 0.04]).ekle(kalip(sekil(w, h), 0.075, 0, 6), '#fbfaf5').ekle(kutu(0.04, h - 0.1, 0.03, 0), '#fbfaf5', [0, h / 2, 0.095]); for (const t of [0.36, 0.68]) f.ekle(kutu(w - 0.08, 0.035, 0.03, 0), '#fbfaf5', [0, h * t, 0.095]);
    const cam = new T.ExtrudeGeometry(sekil(w - 0.13, h - 0.13), { depth: 0.02, bevelEnabled: false, curveSegments: 6 }).translate(0, 0.065, 0.065), kaynak = f.bitir();
    for (const [geo, mat] of [[kaynak.geometry, kaynak.material], [cam, camM]]) { const im = new T.InstancedMesh(geo, mat, yerler.length); yerler.forEach(([x, z, a], i) => { O3.position.set(x, y0, z); O3.rotation.y = a; O3.updateMatrix(); im.setMatrixAt(i, O3.matrix); }); im.receiveShadow = true; im.computeBoundingSphere(); g.add(im); }
  }
  o.her(() => { camM.emissiveIntensity = ortak.uGece.value * 0.95; });
  // ortabahçe: çim, çevre yolu, oval ve çaprazlar (temsilî)
  const bahce = pano(XI * 2, ZI * 2, tuval(2048, 1042, (x, w, h) => {
    const m = w / (XI * 2), cx = w / 2, cy = h / 2; for (let i = 0; i < 16; i++) { x.fillStyle = i & 1 ? '#86bd62' : '#7fb65b'; x.fillRect((i * w) / 16, 0, w / 16 + 1, h); }
    const cizgi = () => { x.beginPath(); x.rect(m * 0.5, m * 0.5, w - m, h - m); x.moveTo(0, cy); x.lineTo(w, cy); x.moveTo(cx, 0); x.lineTo(cx, h); x.ellipse(cx, cy, m * 6.6, m * 3.5, 0, 0, 7); for (const s of [-1, 1]) { x.moveTo(cx - s * (cx - m * 0.5), m * 0.5); x.lineTo(cx - s * m * 4.4, cy - m * 2.6); x.moveTo(cx + s * (cx - m * 0.5), h - m * 0.5); x.lineTo(cx + s * m * 4.4, cy + m * 2.6); } x.stroke(); };
    x.lineJoin = 'round'; x.strokeStyle = '#b9b7a8'; x.lineWidth = m * 1.02; cizgi(); x.strokeStyle = '#e9e4d4'; x.lineWidth = m * 0.86; cizgi(); x.fillStyle = '#e9e4d4'; x.beginPath(); x.arc(cx, cy, m * 2.9, 0, 7); x.fill();
  })); bahce.rotation.x = -P2; bahce.position.y = 0.06; bahce.receiveShadow = true; g.add(bahce);
  // destek kazıklı genç çamlar
  [[-9, 2.9], [-8.2, -2.4], [8.4, 3], [9, -2.3], [-3.2, 4.3], [3.4, -4.3], [4.6, 4.2], [-4.4, -4.2]].forEach(([x, z], i) => {
    const q = 0.85 + (i % 3) * 0.13; cubuk(k, [x, 0, z], [x + 0.06, 1.3 * q, z], 0.06, '#8a6244', 0.045); for (const a of [0.4, 2.6]) cubuk(k, [x + Math.cos(a) * 0.36, 0, z + Math.sin(a) * 0.36], [x + 0.03, 0.85 * q, z], 0.028, '#d9c79a');
    [[0, 1.75, 0, 0.5], [0.3, 1.5, 0.14, 0.33], [-0.28, 1.48, -0.16, 0.35]].forEach(([a, h, b, r], j) => k.ekle(new T.IcosahedronGeometry(r * q, 1), ['#4f9a4c', '#5fab55', '#458b46'][(i + j) % 3], [x + a * q, h * q, z + b * q], [0, i + j, 0], [1, 0.8, 1])); o.daire(x, z, 0.14, 2);
  });
  // avlunun ortasında amblem, iki yanında ölçüm aletleri
  const A = 0.72, AY = 2.75;
  k.ekle(kutu(3.4, 0.4, 2.2, 0.1), '#e9e3d4', [0, 0.2, 0]).ekle(kutu(2.6, 0.6, 1.3, 0.1), '#fbf8f0', [0, 0.65, 0]).ekle(sil(2.55 * A, 2.55 * A, 0.3, 56), '#cbb26a', [0, AY, 0], [P2, 0, 0]); o.kutu(0, 0, 3.4, 2.2, 0.4); o.kutu(0, 0, 2.6, 1.3, 0.95); o.kutu(0, 0, 3.2, 0.3, AY + 1.8);
  const amblem = tuval(1024, 1024, (x, w) => {
    const c = w / 2; x.fillStyle = '#fff'; x.beginPath(); x.arc(c, c, c, 0, 7); x.fill(); x.fillStyle = '#23235f'; x.beginPath(); x.arc(c, c, 372, 0, 7); x.fill();
    x.strokeStyle = '#cbb26a'; x.lineWidth = 13; x.beginPath(); x.arc(c, c, 386, 0, 7); x.stroke(); x.beginPath(); x.arc(c, c, 500, 0, 7); x.stroke(); x.lineWidth = 12; x.lineJoin = 'round';
    x.beginPath(); for (let i = 0; i <= 12; i++) { const a = -P2 + (i * 5 * Math.PI * 2) / 12; x[i ? 'lineTo' : 'moveTo'](c + Math.cos(a) * 330, c + Math.sin(a) * 330); } x.stroke();
    x.fillStyle = '#23235f'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `800 66px ${YAZI}`;
    const s = 'YILDIZ TEKNİK ÜNİVERSİTESİ', y = 4.1; [...s].forEach((h, i) => { const a = -y / 2 + (i / (s.length - 1)) * y; x.save(); x.translate(c + Math.sin(a) * 443, c - Math.cos(a) * 443); x.rotate(a); x.fillText(h, 0, 0); x.restore(); }); x.fillText('1911', c, c + 444);
  });
  for (const s of [1, -1]) { const d = new T.Mesh(new T.CircleGeometry(2.44 * A, 56), new T.MeshStandardMaterial({ map: amblem, roughness: 0.7 })); d.position.set(0, AY, 0.156 * s); if (s < 0) d.rotation.y = Math.PI; g.add(d); }
  totalStation(k, 6.6, 1.7, 1.25); o.daire(6.6, 1.7, 0.6, 2.6);
  const NX = -6.6, NZ = 1.7; for (let i = 0; i < 3; i++) { const a = i * 2.094; cubuk(k, [NX, 1.3, NZ], [NX + Math.cos(a) * 0.6, 0, NZ + Math.sin(a) * 0.6], 0.035, '#39424a'); }
  k.ekle(sil(0.04, 0.04, 2.6), '#e8e5dc', [NX, 1.3, NZ]).ekle(sil(0.3, 0.34, 0.14, 20), '#3f8a5f', [NX, 2.65, NZ]).ekle(yarimKure(0.3), '#f4f1e8', [NX, 2.71, NZ], [0, 0, 0], [1, 0.45, 1]).ekle(kutu(0.3, 0.45, 0.1), '#39424a', [NX + 0.2, 1.45, NZ + 0.06]); o.daire(NX, NZ, 0.45, 2.7);
  g.add(k.bitir());
  // uydu sinyali: alıcıdan yayılan halkalar
  const hal = [0, 1, 2].map(() => { const m = new T.Mesh(new T.TorusGeometry(1, 0.03, 6, 32), new T.MeshBasicMaterial({ color: '#3fae7a', transparent: true })); m.rotation.x = P2; m.position.set(NX, 3, NZ); g.add(m); return m; });
  o.her((t) => hal.forEach((m, i) => { const a = (t * 0.45 + i / 3) % 1; m.scale.setScalar(0.25 + a * 1.2); m.position.y = 2.85 + a * 1.3; m.material.opacity = (1 - a) * 0.8; }));
}

export function yukseklisans(o) {
  const k = new Kil(), g = o.grup, W = 17, D = 10.5, sz = 3.5;
  // kep ve diploma
  k.ekle(sil(2.6, 2.9, 0.8, 36), '#fbf8f0', [0, 0.4, -7.4]).ekle(sil(1.15, 1.3, 1.1, 28), '#1f3a5f', [0, 2.1, -7.4], [0.12, 0, 0]).ekle(kutu(4, 0.18, 4, 0.04), '#25466f', [0, 2.85, -7.35], [0.12, 0.785, 0]).ekle(sil(0.16, 0.16, 0.14), '#f0b400', [0, 2.98, -7.35]);
  k.ekle(boru([[0, 3, -7.35], [0.9, 3.02, -6.5], [1.5, 2.8, -5.85], [1.6, 1.9, -5.8]], 0.05), '#f0b400').ekle(koni(0.2, 0.8, 12), '#f0b400', [1.6, 1.6, -5.8]);
  k.ekle(sil(0.36, 0.36, 3, 24), '#f6e3b4', [-3.6, 0.5, -6.6], [0, 0.5, P2]).ekle(sil(0.39, 0.39, 0.35, 24), '#d8443c', [-3.6, 0.5, -6.6], [0, 0.5, P2]);
  o.daire(0, -7.4, 2.7, 0.8); o.daire(0, -7.4, 1.6, 2.95);
  // saha
  k.ekle(kutu(W + 1, 0.2, D + 1, 0.1), '#d7d0bf', [0, 0.02, sz]);
  for (const s of [-1, 1]) { const x = s * (W / 2 - 0.6); cubuk(k, [x, 0.1, sz - 1.7], [x, 1.9, sz - 1.7], 0.07, '#fff'); cubuk(k, [x, 0.1, sz + 1.7], [x, 1.9, sz + 1.7], 0.07, '#fff'); cubuk(k, [x, 1.9, sz - 1.7], [x, 1.9, sz + 1.7], 0.07, '#fff'); for (let i = 0; i < 9; i++) cubuk(k, [x, 1.9, sz - 1.7 + i * 0.425], [x + s * 0.8, 0.1, sz - 1.7 + i * 0.425], 0.013, '#f4f4f4'); o.daire(x, sz - 1.7, 0.12, 2); o.daire(x, sz + 1.7, 0.12, 2); }
  const saha = pano(W, D, tuval(1024, 632, (x, w, h) => {
    for (let i = 0; i < 12; i++) { x.fillStyle = i % 2 ? '#5fae5b' : '#6cba64'; x.fillRect((i * w) / 12, 0, w / 12 + 1, h); }
    x.strokeStyle = '#fff'; x.lineWidth = 6; x.strokeRect(34, 22, w - 68, h - 44); x.beginPath(); x.moveTo(w / 2, 22); x.lineTo(w / 2, h - 22); x.stroke(); x.beginPath(); x.arc(w / 2, h / 2, 82, 0, 7); x.stroke(); for (const a of [34, w - 34 - 130]) x.strokeRect(a, h / 2 - 150, 130, 300);
  })); saha.rotation.x = -P2; saha.position.set(0, 0.135, sz); saha.receiveShadow = true; g.add(saha); o.kutu(0, sz, W + 1, D + 1, 0.12); g.add(k.bitir());
  // nokta bulutu: sahanın dijital ikizi
  const n = 2600, po = new Float32Array(n * 3), co = new Float32Array(n * 3), r = rastgele(9), c = new T.Color();
  for (let i = 0; i < n; i++) { const x = (r() - 0.5) * W, z = (r() - 0.5) * D, y = 0.4 + Math.max(0, Math.sin(x * 0.7) + Math.cos(z * 0.9)) * 0.45; po.set([x, y, z], i * 3); c.setHSL(0.62 - y * 0.42, 0.75, 0.5).toArray(co, i * 3); }
  const b = new T.BufferGeometry(); b.setAttribute('position', new T.BufferAttribute(po, 3)); b.setAttribute('color', new T.BufferAttribute(co, 3));
  const bulut = new T.Points(b, new T.PointsMaterial({ size: 0.11, vertexColors: true })); bulut.position.set(0, 4.4, sz); g.add(bulut);
  const tarama = new T.Mesh(new T.BoxGeometry(0.06, 0.06, D), new T.MeshBasicMaterial({ color: '#ffffff' })); g.add(tarama);
  // top
  const top = new T.Mesh(new T.IcosahedronGeometry(0.3, 2), new T.MeshStandardMaterial({ color: '#fff', roughness: 0.5 })); top.castShadow = true; g.add(top);
  const yama = new Kil(); new T.IcosahedronGeometry(0.3, 0).attributes.position.array.forEach((v, i, a) => { if (i % 9 === 0) yama.ekle(kure(0.1, 7), '#22282d', [a[i] * 0.78, a[i + 1] * 0.78, a[i + 2] * 0.78]); }); top.add(yama.bitir());
  const kon = new T.Vector3(0, 0.43, sz), hiz = new T.Vector3(), oy = new T.Vector3(); let gol = 0;
  o.her((t, dt, oyuncu, hizO) => {
    bulut.position.y = 4.4 + Math.sin(t * 0.8) * 0.15; const tx = Math.sin(t * 0.6) * W / 2; tarama.position.set(tx, 4.2, sz);
    oy.copy(oyuncu); g.worldToLocal(oy); const dx = kon.x - oy.x, dz = kon.z - oy.z, d = Math.hypot(dx, dz);
    if (d < 0.75 && Math.abs(oy.y - 0.1) < 1) { const v = 3.5 + hizO * 1.25; hiz.set((dx / (d || 1)) * v, 2 + hizO * 0.16, (dz / (d || 1)) * v); o.ses('vur'); }
    hiz.y -= 14 * dt; kon.addScaledVector(hiz, dt); if (kon.y < 0.43) { kon.y = 0.43; hiz.y = Math.abs(hiz.y) > 1 ? -hiz.y * 0.5 : 0; const s = Math.exp(-0.9 * dt); hiz.x *= s; hiz.z *= s; }
    if (Math.abs(kon.z - sz) > D / 2) { kon.z = sz + Math.sign(kon.z - sz) * D / 2; hiz.z *= -0.6; }
    if (Math.abs(kon.x) > W / 2 - 0.6) { if (!gol && Math.abs(kon.z - sz) < 1.7 && kon.y < 1.9) { gol = 1.6; o.bildir('Gol!'); o.ses('gol'); } else if (!gol && Math.abs(kon.x) > W / 2) { kon.x = Math.sign(kon.x) * W / 2; hiz.x *= -0.6; } }
    if (gol) { hiz.x *= 0.9; gol -= dt; if (gol <= 0) { gol = 0; kon.set(0, 2, sz); hiz.set(0, 0, 0); } }
    top.rotation.z -= hiz.x * dt * 3; top.rotation.x += hiz.z * dt * 3; top.position.copy(kon);
  });
}

function dunyaMaskesi(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff';
  for (const p of DUNYA) { x.beginPath(); for (let i = 0; i < p.length; i += 2) x[i ? 'lineTo' : 'moveTo'](((p[i] + 180) / 360) * w, ((90 - p[i + 1]) / 180) * h); x.fill(); } return c;
}
export function kure_(o) {
  const g = o.grup, k = new Kil(), w = 1024, h = 512, mas = dunyaMaskesi(w, h), v = mas.getContext('2d').getImageData(0, 0, w, h).data;
  const doku = tuval(w, h, (x) => {
    x.fillStyle = '#2f8fc9'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,.28)'; x.lineWidth = 1.5; for (let i = 1; i < 24; i++) { x.beginPath(); x.moveTo((i * w) / 24, 0); x.lineTo((i * w) / 24, h); x.stroke(); } for (let i = 1; i < 12; i++) { x.beginPath(); x.moveTo(0, (i * h) / 12); x.lineTo(w, (i * h) / 12); x.stroke(); }
    const r = ['#8fce62', '#a6d66b', '#79c05e', '#c4dc78']; DUNYA.forEach((p, n) => { x.fillStyle = x.strokeStyle = r[n % 4]; x.beginPath(); for (let i = 0; i < p.length; i += 2) x[i ? 'lineTo' : 'moveTo'](((p[i] + 180) / 360) * w, ((90 - p[i + 1]) / 180) * h); x.fill(); x.lineWidth = 2; x.stroke(); }); x.fillStyle = '#f7fafa'; x.fillRect(0, h * 0.93, w, h);
  });
  const s = new T.SphereGeometry(3.9, 160, 90), p = s.attributes.position, uv = s.attributes.uv;
  for (let i = 0; i < p.count; i++) { const a = Math.min(w - 1, (uv.getX(i) * w) | 0), b = Math.min(h - 1, Math.max(0, ((1 - uv.getY(i)) * h) | 0)), m = v[(b * w + a) * 4 + 3] > 100 ? 1.045 : 1; p.setXYZ(i, p.getX(i) * m, p.getY(i) * m, p.getZ(i) * m); } s.computeVertexNormals();
  const d = new T.Mesh(s, new T.MeshStandardMaterial({ map: doku, roughness: 0.75 })); d.castShadow = true; const eg = new T.Group(); eg.position.y = 5.7; eg.rotation.z = -0.41; eg.add(d);
  const pim = new Kil().ekle(koni(0.16, 0.7, 10), '#d8443c', [0, 0.35, 0], [Math.PI, 0, 0]).ekle(kure(0.28, 14), '#d8443c', [0, 0.85, 0]).bitir(); // İstanbul
  const fi = (90 - 41) * Math.PI / 180, te = (29 + 180) * Math.PI / 180; pim.position.set(-4.05 * Math.cos(te) * Math.sin(fi), 4.05 * Math.cos(fi), 4.05 * Math.sin(te) * Math.sin(fi)); pim.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), pim.position.clone().normalize()); d.add(pim); g.add(eg);
  k.ekle(sil(2.2, 2.7, 0.5, 40), '#fbf8f0', [0, 0.25, 0]).ekle(sil(0.35, 0.6, 1.2), '#c98f5a', [0, 0.9, 0]).ekle(simit(4.5, 0.14, 60, Math.PI * 1.12), '#c98f5a', [0, 5.7, 0], [0, 0, -P2 - 0.41 - 0.18]);
  [-1, 1].forEach((q) => k.ekle(kure(0.24), '#c98f5a', [Math.sin(0.41) * 4.45 * q, 5.7 + Math.cos(0.41) * 4.45 * q, 0]));
  g.add(k.bitir()); o.daire(0, 0, 2.5, 0.5); o.daire(0, 0, 3.4, 10, o.taban + 2.3); o.daire(0, 0, 0.6, 2);
  o.her((t) => { d.rotation.y = t * 0.22; });
}
export { kure_ as kure };

export function otoyol(o) {
  const g = o.grup, k = new Kil(), m = new T.Group(); m.position.set(0, 2.35, 0); m.rotation.x = 0.62; g.add(m);
  const K = 0.72, X = (b) => (b - 35.4) * 0.777 * K, Y = (e) => (e - 39) * K;
  const t = new Kil(); t.ekle(kutu(13.4, 5.6, 0.3, 0.12), '#3a8fc4', [0, 0.05, -0.25]);
  TURKIYE.forEach((p) => { const a = []; for (let i = 0; i < p.length - 2; i += 2) a.push([X(p[i]), Y(p[i + 1])]); t.ekle(kalip(cokgen(a), 0.28, 0.02), '#f1efcf', [0, 0, -0.08], [0, 0, 0], 1, '#c9a96a'); });
  m.add(t.bitir());
  const yol = new Kil(isikMat), uzun = [];
  OTOYOLLAR.forEach((p) => { let L = 0; for (let i = 0; i < p.length - 2; i += 2) { const a = [X(p[i]), Y(p[i + 1])], b = [X(p[i + 2]), Y(p[i + 3])], l = Math.hypot(a[0] - b[0], a[1] - b[1]); L += l; if (l < 0.02) continue; yol.ekle(new T.BoxGeometry(l + 0.03, 0.055, 0.05), '#e0483a', [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.25], [0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])]); } uzun.push([L, p]); });
  GISELER.forEach(([b, e]) => yol.ekle(new T.OctahedronGeometry(0.05), '#ffffff', [X(b), Y(e), 0.3])); m.add(yol.bitir(false));
  uzun.sort((a, b) => b[0] - a[0]);
  const araba = uzun.slice(0, 7).map(([, p], i) => { const v = []; for (let j = 0; j < p.length; j += 2) v.push(new T.Vector3(X(p[j]), Y(p[j + 1]), 0.34)); const e = new T.CurvePath(); for (let j = 0; j < v.length - 1; j++) e.add(new T.LineCurve3(v[j], v[j + 1])); const q = new T.Mesh(new T.SphereGeometry(0.1, 10, 8), new T.MeshBasicMaterial({ color: '#ffd24a' })); m.add(q); return { e, q, L: e.getLength(), i }; });
  k.ekle(kutu(1, 1.8, 1.6), '#39424a', [-4, 0.8, -0.5]).ekle(kutu(1, 1.8, 1.6), '#39424a', [4, 0.8, -0.5]).ekle(kutu(10.5, 0.3, 2.6, 0.1), '#fbf8f0', [0, 0.08, -0.3]); g.add(k.bitir());
  o.kutu(0, -0.3, 10.5, 2.6, 0.25); o.kutu(0, -0.4, 13, 3.6, 3.9);
  o.her((z) => araba.forEach((a) => { const s = (z * 0.5 / a.L + a.i * 0.13) % 2; a.q.position.copy(a.e.getPoint(s < 1 ? s : 2 - s)); }));
}

// ------------------------------------------------------------ DENEYİM
export function kgmBinasi(o) {
  const g = o.grup, k = new Kil(), Z = -5, r = rastgele(12);
  // ---- gövde planı (x, z): önde V biçimli cam burun
  const plan = [[-2.7, 3], [0, 3.8], [2.7, 3], [5.1, 0.7], [5.1, -2.9], [3.1, -4.1], [-3.1, -4.1], [-5.1, -2.9], [-5.1, 0.7]];
  const prizma = (olcek, h, y, renk, yan = renk) => k.ekle(kalip(cokgen(plan.map(([x, z]) => [x * olcek, -z * olcek])), h, 0), renk, [0, y, Z], [-P2, 0, 0], 1, yan);
  // cepheye yapışık parça: A-B kenarı üzerinde u konumu (0-1), w genişlik, h yükseklik
  const cephe = (i, u, w, h, y, renk, d = 0.06, egik = 0) => { const A = plan[i], B = plan[(i + 1) % plan.length], x = A[0] + (B[0] - A[0]) * u, z = A[1] + (B[1] - A[1]) * u; let nx = B[1] - A[1], nz = A[0] - B[0]; if (nx * x + nz * z < 0) { nx = -nx; nz = -nz; } const L = Math.hypot(nx, nz); k.ekle(new T.BoxGeometry(w, h, d).rotateX(egik), renk, [x + (nx / L) * (d / 2 + Math.abs(egik) * 0.36), y, Z + z + (nz / L) * (d / 2 + Math.abs(egik) * 0.36)], [0, Math.atan2(nx, nz), 0]); };
  const ALU = '#bccbd8', ACIK = '#dde8f0', CAM = ['#1f7f8c', '#2a94a0', '#17697a', '#3aa9b0', '#57bcc4'], cam = () => CAM[(r() * 5) | 0], T0 = 4.1, KAT = 1.28, N = 6, UST = T0 + KAT * N;
  prizma(0.84, 3.4, 0.8, '#c9c3b4'); prizma(1, UST - T0 + 0.3, T0 - 0.1, ALU);
  for (const i of [0, 1]) { for (let j = 0; j < 3; j++) for (let q = 0; q < N * 2; q++) cephe(i, 0.19 + j * 0.31, 0.68, KAT / 2 - 0.04, T0 + 0.25 + (q + 0.5) * KAT / 2, cam(), 0.05); for (let j = 0; j < 4; j++) cephe(i, 0.035 + j * 0.31, 0.17, UST - T0 + 0.2, (UST + T0) / 2 + 0.1, ACIK, 0.2); }
  for (const [i, w, n] of [[2, 2.7, 4], [8, 2.7, 4], [3, 3, 4], [7, 3, 4], [5, 5.4, 7], [4, 1.8, 3], [6, 1.8, 3]]) for (let q = 0; q < N; q++) { for (let j = 0; j < n; j++) cephe(i, 0.5 + ((j + 0.5) / n - 0.5) * 0.84, w / n - 0.05, 0.62, T0 + 0.5 + q * KAT, cam(), 0.05, r() < 0.09 ? -0.3 : 0); cephe(i, 0.5, w * 1.12, 0.035, T0 + 1.12 + q * KAT, '#aeb6bb', 0.03); }
  // saçak ve çekme kat
  prizma(1.08, 0.28, UST + 0.12, '#98a7b3'); prizma(1.2, 0.5, UST + 0.38, '#b3c1cc', '#cfdbe4'); prizma(0.76, 1.25, UST + 0.85, ACIK, ALU); prizma(0.8, 0.14, UST + 2.05, ACIK);
  for (const y of [1.2, 1.65]) k.ekle(kutu(3.2, 0.2, 0.1, 0), '#2b4650', [0, UST + y, Z + 2.62]);
  // ---- giriş: sahanlık, sütunlar, döner kapı, sundurma
  k.ekle(kutu(9.4, 0.9, 5.4, 0.04), '#cfc6b3', [0, 0.45, Z + 2.9]); o.kutu(0, Z + 2.9, 9.4, 5.4, 0.9); o.kutu(0, Z - 0.6, 9.6, 6.6, UST + 0.9);
  for (const x of [-3.9, -2.4, 2.4, 3.9]) { k.ekle(kutu(0.5, 2.9, 0.5, 0.03), '#ddd6c6', [x, 2.3, Z + 4.7]); o.kutu(x, Z + 4.7, 0.5, 0.5, 3.8); }
  k.ekle(kutu(4.4, 2.7, 0.14, 0), '#b9b2a2', [0, 2.2, Z + 3.22]).ekle(sil(0.85, 0.85, 2.3, 24), '#2f5f6b', [0, 2.05, Z + 3.35]).ekle(sil(0.95, 0.95, 0.26, 24), '#c3cace', [0, 3.3, Z + 3.35]).ekle(kutu(0.9, 2.1, 0.1, 0), '#2b4650', [-1.6, 1.95, Z + 3.31]).ekle(kutu(0.9, 2.1, 0.1, 0), '#2b4650', [1.6, 1.95, Z + 3.31]);
  for (const a of [-0.8, -0.27, 0.27, 0.8]) k.ekle(kutu(0.05, 2.3, 0.05, 0), '#dfe4e6', [Math.sin(a) * 0.86, 2.05, Z + 3.35 + Math.cos(a) * 0.86]);
  k.ekle(kutu(11, 0.85, 3.6, 0.05), '#c3cace', [0, 4.15, Z + 4.4]).ekle(kutu(11.4, 0.06, 4, 0), '#a9dbe0', [0, 4.72, Z + 4.5]); for (let i = 0; i < 9; i++) k.ekle(kutu(0.07, 0.2, 3.9, 0), '#8d979e', [-5 + i * 1.25, 4.64, Z + 4.5]);
  const tabela = pano(10.8, 0.8, tuval(1620, 120, (x, w, h) => {
    x.fillStyle = '#d3d9dc'; x.fillRect(0, 0, w, h); x.strokeStyle = '#aeb6bb'; x.lineWidth = 2; for (const a of [160, 600, 1010, 1460]) { x.beginPath(); x.moveTo(a, 0); x.lineTo(a, h); x.stroke(); }
    x.fillStyle = '#1b2a44'; x.textAlign = 'center'; x.textBaseline = 'middle'; sigdir(x, 'KARAYOLLARI 1. BÖLGE MÜDÜRLÜĞÜ', 1230, 78, 800); x.fillText('KARAYOLLARI 1. BÖLGE MÜDÜRLÜĞÜ', w / 2, h / 2 + 6);
    x.fillStyle = '#fff'; x.strokeStyle = '#d8443c'; x.lineWidth = 6; x.beginPath(); x.arc(80, 60, 45, 0, 7); x.fill(); x.stroke(); x.setLineDash([5, 8]); x.beginPath(); x.arc(80, 60, 32, 0, 7); x.stroke(); x.setLineDash([]); x.fillStyle = '#d8443c'; x.beginPath(); x.arc(80, 60, 14, 0, 7); x.fill();
    x.fillStyle = '#4a2a1c'; x.beginPath(); x.arc(w - 80, 60, 48, 0, 7); x.fill(); x.fillStyle = '#f2842f'; x.beginPath(); x.moveTo(w - 80, 20); x.lineTo(w - 46, 88); x.lineTo(w - 114, 88); x.fill(); x.fillStyle = '#4a2a1c'; x.fillRect(w - 84, 34, 8, 14); x.fillRect(w - 84, 56, 8, 24);
  }), true); tabela.position.set(0, 4.15, Z + 6.21); g.add(tabela); o.levha(tabela);
  const isik = new Kil(isikMat); for (const x of [-3.4, -1.2, 1.2, 3.4]) isik.ekle(kutu(1, 0.04, 0.2, 0), '#fff0c8', [x, 3.71, Z + 5.2]); g.add(isik.bitir(false));
  // granit merdiven, rampa duvarları, korkuluk, çit bitkileri
  for (let i = 0; i < 6; i++) { const h = 0.9 - i * 0.15, w = 5.4 + i * 0.36, z = Z + 5.6 + i * 0.36; k.ekle(kutu(w, h, 0.4, 0.015), i % 2 ? '#a8694f' : '#b77a5c', [0, h / 2, z]).ekle(kutu(w + 0.04, 0.04, 0.44, 0), '#8a4f3a', [0, h, z]); o.kutu(0, z, w, 0.42, h); }
  cubuk(k, [0, 0.9, Z + 5.6], [0, 1.8, Z + 5.6], 0.035, '#c3cace'); cubuk(k, [0, 0.1, Z + 7.5], [0, 1, Z + 7.5], 0.035, '#c3cace'); cubuk(k, [0, 1.8, Z + 5.6], [0, 1, Z + 7.5], 0.035, '#c3cace');
  for (const s of [-1, 1]) { k.ekle(kutu(2.6, 0.95, 0.25, 0.03), '#e3dac6', [s * 4.9, 0.47, Z + 5.9], [0, s * -0.12, 0]); o.kutu(s * 4.9, Z + 5.9, 2.6, 0.3, 1.2); for (const y of [1.25, 1.6]) cubuk(k, [s * 3.7, y, Z + 5.75], [s * 6.15, y, Z + 6.05], 0.03, '#c3cace'); for (let i = 0; i < 4; i++) cubuk(k, [s * (3.7 + i * 0.81), 0.9, Z + 5.75 + i * 0.1], [s * (3.7 + i * 0.81), 1.6, Z + 5.75 + i * 0.1], 0.025, '#c3cace'); for (let i = 0; i < 5; i++) k.ekle(kure(0.48, 12), i % 2 ? '#4f9a5c' : '#66b36c', [s * 5.6, 0.42, Z + 5 - i * 0.75]); }
  // beton yangın merdiveni
  for (let i = 0; i < 9; i++) { k.ekle(kutu(2.1, 0.2, 2.4, 0), '#b5b1a6', [-6.5, 0.1 + i * 1.28, Z - 2.6]).ekle(kutu(2.1, 0.45, 0.08, 0), '#a39e92', [-6.5, 0.55 + i * 1.28, Z - 1.42]); if (i < 8) k.ekle(kutu(1.8, 0.12, 0.7, 0), '#9b968b', [-6.5, 0.75 + i * 1.28, Z - 2.1 - (i % 2) * 0.9], [0, 0, (i % 2 ? 1 : -1) * 0.5]); }
  for (const [x, z] of [[-7.45, -1.5], [-5.55, -1.5], [-7.45, -3.7], [-5.55, -3.7]]) k.ekle(kutu(0.24, 10.5, 0.24, 0), '#aaa598', [x, 5.2, Z + z]); o.kutu(-6.5, Z - 2.6, 2.3, 2.6, 10.6);
  // yelpaze parke taşı
  const parke = pano(13, 5.4, tuval(1300, 540, (x, w, h) => { x.fillStyle = '#dcd8cc'; x.fillRect(0, 0, w, h); for (let j = 8; j >= -1; j--) for (let i = -1; i < 11; i++) { const cx = i * 130 + (j & 1) * 65, cy = j * 65 + 65; x.fillStyle = (i + j) & 1 ? '#dcd8cc' : '#e5e1d6'; x.beginPath(); x.arc(cx, cy, 65, Math.PI, 0); x.fill(); x.lineWidth = 1.5; x.strokeStyle = '#c2bdb0'; for (const q of [16, 32, 48]) { x.beginPath(); x.arc(cx, cy, q, Math.PI, 0); x.stroke(); } x.lineWidth = 7; x.strokeStyle = '#5b6064'; x.setLineDash([8, 3]); x.beginPath(); x.arc(cx, cy, 63, Math.PI, 0); x.stroke(); x.setLineDash([]); } })); parke.rotation.x = -P2; parke.position.set(0, 0.04, Z + 10.2); parke.receiveShadow = true; g.add(parke);

  // ---- binanın yanında yol çalışması
  const yol = new T.Group(), YX = 9, YZ = -1.5, s = new T.Group(); yol.position.set(YX, 0, YZ); yol.rotation.y = -P2; g.add(yol);
  k.ekle(kutu(3.9, 0.16, 12, 0.05), '#4a5259', [YX, 0.02, YZ]).ekle(kutu(3.92, 0.2, 5, 0.05), '#343b41', [YX, 0.06, YZ - 3.5]); o.kutu(YX, YZ, 3.9, 12, 0.12);
  for (const [x, z] of [[7.4, 5], [8.5, 5.2], [9.6, 5.2], [10.7, 5], [7, 2.6], [7, 0.4]]) { const mesh = new Kil().ekle(kutu(0.62, 0.07, 0.62), '#e8642c', [0, 0.05, 0]).ekle(koni(0.25, 0.85), '#f2742f', [0, 0.48, 0]).ekle(sil(0.11, 0.16, 0.17), '#fff', [0, 0.52, 0]).bitir(); mesh.position.set(x, 0, z); g.add(mesh); devrilen.push({ mesh, engel: o.daire(x, z, 0.25, 0.8) }); }
  const a = new Kil(); a.ekle(kutu(2.1, 0.8, 1.5, 0.15), '#f0b400', [0.5, 1.35, 0]).ekle(kutu(1.1, 0.12, 1.5), '#39424a', [0.1, 2.9, 0]).ekle(kutu(0.5, 0.5, 0.8), '#39424a', [0.1, 1.95, 0]).ekle(kutu(1.1, 0.35, 0.3), '#f0b400', [-1, 1.15, 0]).ekle(sil(0.06, 0.06, 0.8), '#39424a', [1.1, 2, 0.4]);
  [[-0.35, -0.65], [-0.35, 0.65], [0.55, -0.65], [0.55, 0.65]].forEach(([x, z]) => a.ekle(sil(0.04, 0.04, 1.3), '#39424a', [x, 2.3, z])); s.add(a.bitir());
  const teker = [-1.4, 1.1].map((x) => { const w = new Kil().ekle(sil(0.72, 0.72, 1.6, 28), '#7b858c', [0, 0, 0], [P2, 0, 0]).ekle(kutu(0.2, 1.2, 1.64, 0.02), '#9aa4ab').bitir(); w.position.set(x, 0.72, 0); s.add(w); return w; });
  s.position.set(0, 0.12, 0); yol.add(s);
  // uyarı levhası
  const uc = new T.Shape(); uc.moveTo(-1, 0); uc.lineTo(1, 0); uc.lineTo(0, 1.73); const ic = cokgen([[-0.7, 0.17], [0.7, 0.17], [0, 1.4]]);
  k.ekle(sil(0.06, 0.06, 2.2), '#9aa4ab', [9, 1.1, 6]).ekle(kalip(uc, 0.06, 0.03), '#d8443c', [9, 2, 6.02]).ekle(kalip(ic, 0.03, 0.01), '#fff', [9, 2, 6.12]).ekle(kure(0.12), '#22282d', [8.96, 2.95, 6.17], [0, 0, 0], [1, 1, 0.3]).ekle(kutu(0.16, 0.45, 0.03, 0.01), '#22282d', [8.9, 2.62, 6.17], [0, 0, 0.35]).ekle(kutu(0.5, 0.07, 0.03, 0.01), '#22282d', [9.12, 2.5, 6.18], [0, 0, -0.7]); o.daire(9, 6, 0.15, 3);
  totalStation(k, -8.2, 3.4, 1.2); o.daire(-8.2, 3.4, 0.5, 2.6); g.add(k.bitir());
  const e = o.daire(YX, YZ, 1.3, 2.9), v = new T.Vector3(); let son = 0;
  o.her((t) => { const x = Math.sin(t * 0.35) * 2.9; s.position.x = x; teker.forEach((w) => { w.rotation.z -= (x - son) / 0.72; }); son = x; v.set(x, 0, 0); yol.localToWorld(v); e.x = v.x; e.z = v.z; });
}

// 500 Evler: avluyu çeviren yedi blok. Konturlar, perdeler ve kat sayıları gerçek projeden (santiye_veri.js).
// Üst üste binen küçük kolonları ayıklar: 1/4 ölçekte katlar açık okunsun
const seyrelt = (K) => K.slice().sort((a, b) => b[2] * b[3] - a[2] * a[3]).reduce((L, [u, v, w, d]) => { const e = w > 0.2 || d > 0.2 ? 0.75 : 1.15; if (!L.some((q) => Math.max(Math.abs(q[0] - u) - (q[2] + w) / 2, Math.abs(q[1] - v) - (q[3] + d) / 2) < e)) L.push([u, v, w, d]); return L; }, []);
const isci = (k, x, y, z, a = 0, yelek = '#ff7a1a') => { const d = (p, q) => [x + p * Math.cos(a) + q * Math.sin(a), z - p * Math.sin(a) + q * Math.cos(a)]; for (const s of [-0.11, 0.11]) { const [u, w] = d(s, 0); k.ekle(sil(0.08, 0.07, 0.6, 8), '#2f3b52', [u, y + 0.3, w]); } for (const s of [-0.27, 0.27]) { const [u, w] = d(s, 0.05); k.ekle(kapsul(0.065, 0.36, 8), '#39424a', [u, y + 0.86, w], [0.25, a, 0]); } k.ekle(kapsul(0.2, 0.3), yelek, [x, y + 0.85, z]).ekle(sil(0.215, 0.215, 0.06, 14), '#f4f1e8', [x, y + 0.82, z]).ekle(kure(0.15, 12), '#e8b48c', [x, y + 1.3, z]).ekle(yarimKure(0.18), '#ffffff', [x, y + 1.33, z]).ekle(sil(0.22, 0.22, 0.03, 14), '#ffffff', [x, y + 1.34, z]); };
function kuleVinc(o, x, z, H, renk, boy, faz) {
  const k = new Kil(); for (const [a, b] of [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]]) k.ekle(kutu(0.13, H, 0.13, 0), renk, [x + a, H / 2, z + b]);
  for (let i = 0; i < H; i++) { const s = i % 2 ? 1 : -1; for (const e of [-0.5, 0.5]) { cubuk(k, [x + e, i, z - 0.5 * s], [x + e, i + 1, z + 0.5 * s], 0.035, renk); cubuk(k, [x - 0.5 * s, i, z + e], [x + 0.5 * s, i + 1, z + e], 0.035, renk); } }
  for (let i = 0; i < 3; i++) k.ekle(kutu(2 - i * 0.15, 0.4, 2 - i * 0.15, 0.03), '#c9c6bd', [x, 0.2 + i * 0.42, z]); o.kutu(x, z, 1.2, 1.2, H); o.grup.add(k.bitir());
  const kol = new T.Group(), q = new Kil(), n = Math.round(boy / 0.9); kol.position.set(x, H, z); const m = -boy / 2 + 0.9;
  q.ekle(kutu(boy, 0.12, 0.12, 0), renk, [m, 0.35, -0.35]).ekle(kutu(boy, 0.12, 0.12, 0), renk, [m, 0.35, 0.35]).ekle(kutu(boy - 1, 0.12, 0.12, 0), renk, [m + 0.4, 1.05, 0]).ekle(kutu(3.2, 0.2, 0.9, 0), renk, [2.1, 0.35, 0]).ekle(kutu(1.1, 1.3, 1, 0.05), '#b5b1a6', [3.2, 0, 0]).ekle(kutu(0.9, 1.1, 0.9), '#fbf8f0', [-0.7, -0.3, 0.75]).ekle(kutu(0.7, 0.5, 0.04, 0), '#3d5a6b', [-0.7, -0.15, 1.2]).ekle(kutu(0.2, 2.6, 0.2, 0), renk, [0, 1.5, 0]);
  for (let i = 0; i < n; i++) for (const s of [-1, 1]) cubuk(q, [0.9 - i * 0.9, 0.35, s * 0.35], [0.45 - i * 0.9, 1.05, 0], 0.03, renk);
  cubuk(q, [0, 2.8, 0], [-boy * 0.66, 1.05, 0], 0.03, '#39424a'); cubuk(q, [0, 2.8, 0], [3.2, 0.45, 0], 0.03, '#39424a'); kol.add(q.bitir());
  const yuk = new Kil().ekle(sil(0.02, 0.02, 3.2, 6), '#39424a', [0, 1.9, 0]).ekle(kutu(0.3, 0.3, 0.3), '#f0b400', [0, 0.35, 0]).ekle(kutu(2, 0.14, 0.5, 0.02), '#8a4a30').ekle(kutu(2, 0.12, 0.4, 0.02), '#a35a3a', [0, 0.13, 0]).bitir(); kol.add(yuk); o.grup.add(kol);
  o.her((t) => { kol.rotation.y = faz + Math.sin(t * 0.11 + faz * 3) * 0.9; yuk.position.set(-boy * 0.55 + Math.sin(t * 0.19 + faz) * boy * 0.24, -3.1, 0); yuk.rotation.y = t * 0.2; });
}
// Çitteki görseller: projenin bitmiş hâli (tuğla kaide, gri kuşak, açık renk üst katlar, yeşil avlu). Hepsi çizim.
const PROJE_ADI = 'Güngören Tozkoparan 4. Etap 3. Kısım';
function bitmisHal(tip) {
  return tuval(1280, 480, (x, w, h) => {
    const r = rastgele(31 + tip), zem = 330, D = (c, a, b, e, f) => { x.fillStyle = c; x.fillRect(a, b, e, f); };
    const gok = x.createLinearGradient(0, 0, 0, zem); gok.addColorStop(0, '#3f8fd0'); gok.addColorStop(1, '#d4ebf5'); x.fillStyle = gok; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse(120 + r() * 1000, 30 + r() * 50, 40 + r() * 60, 10 + r() * 12, 0, 0, 7); x.fill(); }
    // blok: a sol, W en, kat sayısı, K kat yüksekliği, n pencere dizisi
    const blok = (a, W, kat, K, n, ust, golge) => {
      const b = zem - kat * K, pen = W / n; D(ust, a, b, W, kat * K); D('#8a9094', a, zem - 3 * K, W, K); D('#a9573a', a, zem - 2 * K, W, 2 * K);
      x.fillStyle = 'rgba(70,30,18,.25)'; for (let y = zem - 2 * K; y < zem; y += 5) x.fillRect(a, y, W, 1); D('#5b6266', a - 5, zem - 3 * K - 5, W + 10, 7); D('#f4f5f3', a - 7, b - 9, W + 14, 10);
      for (let i = 0; i < n; i++) { const bal = i === n - 1, px = a + i * pen; if (i) D('rgba(90,96,100,.35)', px, b, 2, (kat - 3) * K); for (let j = 0; j < kat; j++) { const y = b + j * K; if (bal) { D('#4c555b', px + pen * 0.1, y + K * 0.12, pen * 0.9, K * 0.82); D('#86a9bd', px + pen * 0.18, y + K * 0.18, pen * 0.6, K * 0.5); D('#f4f5f3', px, y + K * 0.92, pen + 8, K * 0.1); x.fillStyle = '#2b3137'; for (let q = 0; q < pen + 6; q += 4) x.fillRect(px + q, y + K * 0.6, 1, K * 0.33); x.fillRect(px, y + K * 0.58, pen + 7, 2); } else { D('#2b3137', px + pen * 0.26, y + K * 0.2, pen * 0.5, K * 0.62); D(r() < 0.3 ? '#dfe8ea' : '#7fa6bd', px + pen * 0.3, y + K * 0.25, pen * 0.18, K * 0.52); D('#8fb4c8', px + pen * 0.51, y + K * 0.25, pen * 0.2, K * 0.52); } } }
      if (golge) { const q = x.createLinearGradient(a, 0, a + W, 0); q.addColorStop(0, 'rgba(20,35,55,.28)'); q.addColorStop(1, 'rgba(20,35,55,0)'); x.fillStyle = q; x.fillRect(a, b, W, kat * K); }
    };
    D('#78ad4a', 0, zem, w, h - zem);
    if (tip === 0) { blok(40, 330, 8, 27, 7, '#e7dcc6', 1); blok(366, 120, 8, 29, 3, '#dfe5e8'); blok(560, 620, 8, 33, 11, '#e3e8ea'); D('#f7f8f6', 800, zem - 8 * 33 - 12, 44, 8 * 33 + 12); D('#2b3137', 1010, zem - 62, 60, 62); x.fillStyle = '#fff'; x.font = `800 30px ${YAZI}`; x.textAlign = 'center'; x.fillText('K', 1040, zem - 70); }
    if (tip === 1) { blok(-30, 300, 8, 31, 6, '#dfe5e8', 1); blok(300, 520, 8, 22, 12, '#e7dcc6'); blok(850, 470, 8, 34, 8, '#e3e8ea'); }
    if (tip === 2) { blok(60, 250, 7, 24, 6, '#e3e8ea'); blok(330, 260, 8, 28, 6, '#e7dcc6', 1); blok(620, 260, 8, 31, 6, '#dfe5e8'); blok(910, 320, 8, 34, 7, '#e7dcc6', 1); }
    // avlu: taş yollar, oyun alanı, ağaçlar, aydınlatma
    x.fillStyle = '#d9d6cd'; x.beginPath(); x.moveTo(0, zem + 4); x.lineTo(w, zem + 4); x.lineTo(w, zem + 18); x.lineTo(760, zem + 18); x.lineTo(900, h); x.lineTo(640, h); x.lineTo(640, zem + 18); x.lineTo(0, zem + 18); x.fill();
    if (tip === 1) { x.fillStyle = '#c4553a'; x.beginPath(); x.ellipse(330, zem + 52, 170, 24, 0, 0, 7); x.fill(); D('#f0b400', 270, zem - 2, 10, 50); D('#f0b400', 350, zem - 2, 10, 50); x.fillStyle = '#2a7fd0'; x.beginPath(); x.moveTo(255, zem); x.lineTo(315, zem - 34); x.lineTo(375, zem); x.fill(); x.strokeStyle = '#d8443c'; x.lineWidth = 12; x.beginPath(); x.moveTo(360, zem + 8); x.lineTo(430, zem + 50); x.stroke(); }
    for (let i = 0; i < 15; i++) { const a = 30 + i * 86 + r() * 30, y = zem + 26 + r() * 40, q = 0.7 + r() * 0.6; if (a > 620 && a < 880) continue; D('#6d5138', a - 2, y - 46 * q, 4, 46 * q); for (let j = 0; j < 7; j++) { x.fillStyle = ['#5f9a3c', '#86b84f', '#a5c95c'][j % 3]; x.beginPath(); x.arc(a + (r() - 0.5) * 30 * q, y - (48 + r() * 30) * q, (9 + r() * 7) * q, 0, 7); x.fill(); } }
    for (const a of [610, 905]) { D('#2b3137', a, zem - 30, 4, 80); D('#2b3137', a - 10, zem - 32, 24, 5); }
    // künye
    D('#ffffff', 0, h - 74, w, 74); D('#1f7a4d', 0, h - 80, w, 6); x.fillStyle = '#12395b'; x.textBaseline = 'middle'; x.textAlign = 'left'; sigdir(x, PROJE_ADI, 800, 42, 800); x.fillText(PROJE_ADI, 28, h - 35); x.textAlign = 'right'; x.font = `700 34px ${YAZI}`; x.fillStyle = '#1f7a4d'; x.fillText('Emlak Konut | Belbeton', w - 28, h - 35);
  });
}
export function santiye(o) {
  const g = o.grup, KAT = 2, BT = ['#cfd0cc', '#c3c5c2', '#d8d8d3'], r = rastgele(500), PAS = '#8a4a30', YESIL = '#4fd13c', TUGLA = '#d9673c';
  // çamurlu, teker izli zemin
  const yer = new T.Mesh(new T.CircleGeometry(18.2, 64).rotateX(-P2), new T.MeshLambertMaterial({ map: tuval(1024, 1024, (x, w) => {
    x.fillStyle = '#b5a68c'; x.fillRect(0, 0, w, w); for (let i = 0; i < 900; i++) { x.fillStyle = ['rgba(150,132,108,.35)', 'rgba(206,194,168,.4)', 'rgba(140,138,130,.3)'][i % 3]; x.beginPath(); x.ellipse(r() * w, r() * w, 8 + r() * 46, 6 + r() * 22, r() * 3, 0, 7); x.fill(); }
    x.strokeStyle = 'rgba(105,90,72,.5)'; x.lineWidth = 9; x.setLineDash([7, 5]); for (const e of [0, 34, 70, 104]) { x.beginPath(); x.moveTo(470 + e, 1024); x.bezierCurveTo(440 + e, 820, 360 + e, 700, 480 + e * 0.8, 540 + e * 0.4); x.bezierCurveTo(600, 420 + e, 760, 520 + e, 860, 640 + e); x.stroke(); } }) })); yer.position.y = 0.035; yer.receiveShadow = true; g.add(yer);

  // ---- bloklar
  for (const [ad, b] of Object.entries(BLOKLAR)) {
    const G = new T.Group(), k = new Kil(), c = Math.cos(b.a), s = Math.sin(b.a), W = (u, v) => [b.x + u * c + v * s, b.z - u * s + v * c]; G.position.set(b.x, 0, b.z); G.rotation.y = b.a; g.add(G);
    const sekil = cokgen(b.kontur.map(([u, v]) => [u, -v])), dose = (y, h, renk, yan = renk) => k.ekle(kalip(sekil, h, 0), renk, [0, y, 0], [-P2, 0, 0], 1, yan), N = b.kat, UST = 0.3 + N * KAT;
    const engel = (ust, alt) => b.zemin.forEach(([u, v, w, d]) => o.kutu(...W(u, v), w, d, ust, b.a, alt));
    if (ad === 'C6') { // henüz başlamadı: aplikasyon kazıkları ve ip iskelesi
      b.kontur.forEach(([u, v], i) => { const q = b.kontur[(i + 1) % b.kontur.length]; k.ekle(sil(0.035, 0.035, 0.6, 6), i % 2 ? '#d8443c' : '#ff7a1a', [u, 0.3, v]); cubuk(k, [u, 0.5, v], [q[0], 0.5, q[1]], 0.014, '#ffffff'); cubuk(k, [u, 0.05, v], [q[0], 0.05, q[1]], 0.045, '#ffffff'); }); G.add(k.bitir()); continue;
    }
    dose(0.02, 0.28, '#b9b8b2'); engel(0.3, -99);
    if (ad === 'B12') { // temel donatısı
      b.zemin.forEach(([u, v, w, d]) => { for (let i = 0.1; i < w; i += 0.28) k.ekle(kutu(0.035, 0.04, d - 0.1, 0), PAS, [u - w / 2 + i, 0.36, v]); for (let i = 0.1; i < d; i += 0.28) k.ekle(kutu(w - 0.1, 0.04, 0.035, 0), '#a35a3a', [u, 0.4, v - d / 2 + i]); });
      for (let i = 0; i < 12; i++) { const [u, v, w, d] = b.zemin[i % b.zemin.length]; k.ekle(kutu(0.2, 0.9, 0.2, 0.02), PAS, [u + (r() - 0.5) * w * 0.8, 0.8, v + (r() - 0.5) * d * 0.8]); } G.add(k.bitir()); continue;
    }
    seyrelt(b.kolon).forEach(([u, v, w, d], i) => {
      const boy = Math.max(w, d), h = UST - 0.3; k.ekle(new T.BoxGeometry(w, h, d), boy > 0.5 ? '#aeb2b1' : '#c6c8c4', [u, 0.3 + h / 2, v]); o.kutu(...W(u, v), w, d, UST, b.a);
      if (N === 1) { const R = boy > 0.6 ? '#b8433a' : '#f0a81c', e = 0.16; k.ekle(new T.BoxGeometry(w + e, 1.5, d + e), R, [u, UST + 0.75, v]); for (const y of [0.3, 0.75, 1.2]) k.ekle(new T.BoxGeometry(w + e + 0.06, 0.07, d + e + 0.06), boy > 0.6 ? '#7d2c26' : '#3b4248', [u, UST + y, v]); o.kutu(...W(u, v), w + e, d + e, UST + 1.5, b.a); }
      const f = boy > 0.5 ? 4 : 2; for (let j = 0; j < f; j++) { const p = f > 1 ? (j / (f - 1) - 0.5) * 0.8 : 0; k.ekle(new T.BoxGeometry(0.03, 0.7 + (i % 3) * 0.12, 0.03), PAS, [u + p * w, UST + (N === 1 ? 1.7 : 0.35), v + p * d]); }
    });
    for (let i = 1; i <= N; i++) { const t = 0.3 + i * KAT; dose(t - 0.24, 0.24, i === N ? '#e2e1db' : '#b4b6b3', '#e4e4df'); engel(t, o.taban + t - 0.2); }
    // katlarda gazbeton ve tuğla paletleri (duvarı başlayan bloklar)
    if (N > 6) for (let i = 0; i < N - 2; i++) b.zemin.forEach(([u, v, w, d]) => { if (w < 0.8 || d < 0.5) return; for (let j = 0; j < Math.max(1, Math.round(w * d / 3.2)); j++) { if (r() < 0.22) continue; const e = r() < 0.5 ? -1 : 1, R = r() < 0.24 ? TUGLA : YESIL; k.ekle(new T.BoxGeometry(0.5, 0.55, 0.42), R, [u + e * (w / 2 - 0.42), 0.6 + i * KAT, v + (r() - 0.5) * d * 0.8]); } });
    // en üst kat: iskele dikmeleri, taşan kalıp ahşapları, demir demetleri
    b.kontur.forEach(([u, v], i) => { const q = b.kontur[(i + 1) % b.kontur.length], L = Math.hypot(q[0] - u, q[1] - v), n = Math.floor(L / 0.45), yat = Math.abs(q[0] - u) > Math.abs(q[1] - v); for (let j = 1; j < n; j++) { const f = j / n, a = u + (q[0] - u) * f, e = v + (q[1] - v) * f; if (N < 7) { k.ekle(new T.BoxGeometry(yat ? 0.07 : 0.75, 0.07, yat ? 0.75 : 0.07), '#e0b04a', [a, UST - 0.23, e]); if (j % 2) k.ekle(new T.BoxGeometry(0.045, KAT - 0.2, 0.045), '#a8793f', [a * 0.95, UST - KAT / 2 - 0.1, e * 0.95]); } else if (j % 2) k.ekle(new T.BoxGeometry(0.04, 0.6, 0.04), '#f0b400', [a, UST + 0.3, e]); } });
    if (N > 1) for (let i = 0; i < 7; i++) { const [u, v, w, d] = b.zemin[(i * 3) % b.zemin.length]; if (w < 1) continue; k.ekle(new T.BoxGeometry(1.1, 0.12, 0.28), i % 3 ? PAS : '#d9a441', [u + (r() - 0.5) * (w - 1), UST + 0.07, v + (r() - 0.5) * d * 0.5], [0, r() * 3, 0]); }
    G.add(k.bitir());
  }

  // ---- saha
  const k = new Kil(), kon = (x, z, a, n, cati) => { for (let i = 0; i < n; i++) { const y = 0.1 + i * 1.55, d = (p, q) => [x + p * Math.cos(a) + q * Math.sin(a), z - p * Math.sin(a) + q * Math.cos(a)]; k.ekle(kutu(5.4, 1.5, 2, 0.04), '#f4f5f2', [x, y + 0.75, z], [0, a, 0]).ekle(kutu(5.46, 0.1, 2.06, 0), '#9fb4c4', [x, y + 1.5, z], [0, a, 0]); for (const p of [-2, -0.7, 0.7, 2]) { const [u, v] = d(p, 1.01), kapi = !i && p === 0.7; k.ekle(kutu(kapi ? 0.6 : 0.65, kapi ? 1.2 : 0.55, 0.05, 0), kapi ? '#5b6b78' : '#4b7f9b', [u, y + (kapi ? 0.62 : 0.85), v], [0, a, 0]); } } k.ekle(kalip(cokgen([[-1.2, 0], [1.2, 0], [0, 0.5]]), 5.7, 0), cati, [x - Math.cos(a) * 2.85, 0.1 + n * 1.55, z + Math.sin(a) * 2.85], [0, a + P2, 0]); o.kutu(x, z, 5.5, 2.1, 0.4 + n * 1.55, a); };
  kon(6.5, -13.4, -0.45, 2, '#3f7fb0'); kon(11.9, -9.6, -0.85, 1, '#b8323a');
  // tel çit: direkler, örgü tel ve dışına asılan bitmiş hâl görselleri
  const R = 17.7, KAPI = 0.2, orgu = tuval(64, 64, (x) => { x.strokeStyle = '#8f9aa1'; x.lineWidth = 5; x.beginPath(); x.moveTo(-4, -4); x.lineTo(68, 68); x.moveTo(68, -4); x.lineTo(-4, 68); x.stroke(); }); orgu.wrapS = orgu.wrapT = T.RepeatWrapping; orgu.repeat.set(330, 6);
  const tel = new T.Mesh(new T.CylinderGeometry(R, R, 2, 90, 1, true, KAPI, Math.PI * 2 - KAPI * 2), new T.MeshLambertMaterial({ map: orgu, transparent: true, side: T.DoubleSide, depthWrite: false })); tel.position.y = 1.05; g.add(tel);
  const DN = 44; for (let i = 0; i <= DN; i++) { const f = KAPI + ((Math.PI * 2 - KAPI * 2) * i) / DN, u = Math.sin(f) * R, v = Math.cos(f) * R, q = f + (Math.PI * 2 - KAPI * 2) / DN, uc = !i || i === DN; k.ekle(sil(uc ? 0.09 : 0.05, uc ? 0.09 : 0.05, uc ? 2.5 : 2.2, 8), '#7f8a91', [u, uc ? 1.25 : 1.1, v]); if (i === DN) break; const u2 = Math.sin(q) * R, v2 = Math.cos(q) * R; for (const y of [0.1, 2.05]) cubuk(k, [u, y, v], [u2, y, v2], 0.03, '#9aa5ac'); o.kutu((u + u2) / 2, (v + v2) / 2, 2.5, 0.14, 2.1, (f + q) / 2); }
  const DOKU = [0, 1, 2].map(bitmisHal); for (const [f, w, n] of [[0.46, 6.4, 0], [-0.46, 6.4, 1], [0.87, 5, 2], [-0.87, 5, 0], [1.5, 5, 1], [-1.5, 5, 2], [2.2, 5, 0], [-2.2, 5, 1], [2.85, 5, 2], [-2.85, 5, 0]]) {
    const h = w * 0.375, d = Math.cos(w / 2 / R) * R + 0.35 + (w / 2) ** 2 / (2 * R), u = Math.sin(f) * d, v = Math.cos(f) * d, p = pano(w, h, DOKU[n], true); p.position.set(Math.sin(f) * (d + 0.06), h / 2 + 0.3, Math.cos(f) * (d + 0.06)); p.rotation.y = f; g.add(p); o.levha(p); k.ekle(kutu(w + 0.12, h + 0.12, 0.08, 0), '#eef1f2', [u, h / 2 + 0.3, v], [0, f, 0]); o.kutu(u, v, w, 0.3, h + 0.3, f);
  }
  // malzeme: gazbeton, tuğla, kalıp ahşabı, boru kangalları, demir
  for (let i = 0; i < 9; i++) k.ekle(kutu(0.8, 0.7, 0.7, 0.03), YESIL, [-7.2 + (i % 3) * 0.86, 0.4 + ((i / 3) | 0) * 0.72, 12.6]); o.kutu(-6.34, 12.6, 2.6, 0.8, 2.2);
  for (let i = 0; i < 6; i++) k.ekle(kutu(0.9, 0.5, 0.6, 0.03), TUGLA, [-4 + (i % 3) * 1, 0.3 + (i > 2 ? 0.52 : 0), 14.4], [0, 0.1 * (i % 2), 0]); o.kutu(-3, 14.4, 3, 0.7, 1.1);
  for (let i = 0; i < 4; i++) k.ekle(simit(0.42, 0.1), '#2463c9', [-8.6 + (i % 2) * 0.9, 0.12 + (i > 1 ? 0.2 : 0), 11], [P2, 0, 0]);
  for (let i = 0; i < 14; i++) k.ekle(kutu(3.4, 0.07, 0.07, 0), i % 2 ? PAS : '#6e3a27', [-3.4 + r() * 0.3, 0.1 + (i % 3) * 0.08, 0.4 + (i % 7) * 0.13], [0, 0.5, 0]); for (let i = 0; i < 8; i++) k.ekle(kutu(2.2, 0.1, 0.16, 0), '#e8b93c', [0.2, 0.1 + ((i / 4) | 0) * 0.11, -1.3 + (i % 4) * 0.2], [0, -0.6, 0]);
  k.ekle(kutu(1.7, 1.1, 1, 0.08), '#f0c21c', [-7.6, 0.6, -5.6], [0, 0.6, 0]).ekle(kutu(0.5, 0.2, 0.5), '#39424a', [-7.6, 1.2, -5.6]); o.kutu(-7.6, -5.6, 1.7, 1, 1.25, 0.6);
  // ekip ve ölçü aletleri
  totalStation(k, -8.6, -12, 1.05); o.daire(-8.6, -12, 0.5, 2.3); isci(k, -9.1, 0.04, -12.7, 0.7, '#c8e600'); isci(k, -0.2, 0.04, -7.4, 3.6); cubuk(k, [0.2, 0, -7.2], [0.2, 2, -7.2], 0.025, '#d8443c'); k.ekle(sil(0.12, 0.12, 0.08, 14), '#ffffff', [0.2, 1.75, -7.2], [P2, 0, 0]);
  isci(k, -1.6, 0.04, 13, 0.4, '#c8e600'); isci(k, 2.6, 0.4, -5, 1.2); isci(k, 5, 0.4, -6.4, -1); isci(k, -2.6, 2.3, 6.2, 0.3); isci(k, -0.8, 2.3, 3.7, 2.2, '#c8e600'); isci(k, 6.6, 8.3, 11, 0.2); isci(k, 12.4, 10.3, 3.4, -0.5, '#c8e600');
  g.add(k.bitir());

  // ---- ekskavatör
  const e = new T.Group(), alt = new Kil(), S = '#f0a81c', K = '#2b3137'; e.position.set(-4.6, 0.04, 10.2); e.rotation.y = 0.9; for (const x of [-0.75, 0.75]) { alt.ekle(kutu(0.5, 0.62, 2.7, 0.28), K, [x, 0.33, 0]); for (let i = 0; i < 5; i++) alt.ekle(sil(0.17, 0.17, 0.54, 12), '#56616a', [x, 0.28, -0.9 + i * 0.45], [0, 0, P2]); } alt.ekle(kutu(1.2, 0.3, 1.2), '#56616a', [0, 0.6, 0]); e.add(alt.bitir()); o.kutu(-4.6, 10.2, 2, 2.7, 1.9, 0.9);
  const ust = new T.Group(), q = new Kil().ekle(kutu(1.8, 0.75, 2, 0.12), S, [0, 1.15, -0.4]).ekle(kutu(0.75, 1.1, 1, 0.1), K, [-0.5, 1.75, 0.3]).ekle(kutu(0.78, 0.5, 0.8, 0.04), '#7fc4dc', [-0.5, 1.85, 0.36]).ekle(kutu(1.7, 0.5, 0.5, 0.1), K, [0, 1.15, -1.4]); ust.add(q.bitir());
  const bom = new T.Group(), bk = new Kil(), dir = new T.Group(), dk = new Kil(); bom.position.set(0.25, 1.4, 0.5); cubuk(bk, [0, 0, 0], [0, 1.5, 1.3], 0.17, S); cubuk(bk, [0, 1.5, 1.3], [0, 1.3, 2.5], 0.14, S); cubuk(bk, [0, 0.2, 0.6], [0, 1.3, 1.4], 0.06, '#c3c9cd'); bom.add(bk.bitir()); dir.position.set(0, 1.3, 2.5); cubuk(dk, [0, 0.2, -0.1], [0, -1.4, 0.35], 0.12, S); dk.ekle(kutu(0.7, 0.5, 0.5, 0.08), K, [0, -1.6, 0.2], [0.4, 0, 0]); for (const x of [-0.24, 0, 0.24]) dk.ekle(koni(0.06, 0.25, 6), '#c3c9cd', [x, -1.88, 0.05], [Math.PI, 0, 0]); dir.add(dk.bitir()); bom.add(dir); ust.add(bom); e.add(ust); g.add(e);
  o.her((t) => { ust.rotation.y = Math.sin(t * 0.35) * 0.55; bom.rotation.x = Math.sin(t * 0.7) * 0.14 + 0.05; dir.rotation.x = Math.sin(t * 0.7 + 1.2) * 0.4; });

  kuleVinc(o, 4.6, 2, 21, '#2463c9', 11, 0.6); kuleVinc(o, -6, -1.4, 24, '#f0b400', 12, -2.4); kuleVinc(o, 11.4, -5, 18, '#2463c9', 9, 2.2);
  o.isik(0, 6, 2, '#ffe2b0');
}

export function droneYap() {
  const d = new T.Group(), b = new Kil(); b.ekle(kutu(0.9, 0.34, 1.3, 0.16), '#e9ecee').ekle(kutu(0.5, 0.12, 0.7), '#39424a', [0, 0.2, 0]).ekle(kure(0.2), '#22282d', [0, -0.22, 0.5]).ekle(sil(0.09, 0.09, 0.1), '#2f8fc9', [0, -0.22, 0.69], [P2, 0, 0]);
  const per = []; for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { cubuk(b, [x * 0.3, 0, z * 0.4], [x * 1.1, 0.1, z * 1.05], 0.06, '#c3c9cd'); b.ekle(sil(0.13, 0.13, 0.24), '#39424a', [x * 1.1, 0.16, z * 1.05]).ekle(kutu(0.05, 0.5, 0.05, 0), '#39424a', [x * 0.45, -0.35, z * 0.4]); const p = new Kil().ekle(kutu(1.3, 0.02, 0.1, 0), '#56616a').ekle(kutu(0.1, 0.02, 1.3, 0), '#56616a').bitir(false); p.position.set(x * 1.1, 0.3, z * 1.05); d.add(p); per.push(p); } d.add(b.bitir());
  return { kok: d, pervane(dt) { per.forEach((p, i) => { p.rotation.y += dt * 34 * (i % 3 ? 1 : -1); }); } };
}
export function iha(o) {
  const g = o.grup, k = new Kil(); k.ekle(sil(3.3, 3.5, 0.3, 44), '#fbf8f0', [0, 0.12, 0]); o.daire(0, 0, 3.4, 0.27);
  const h = new T.Mesh(new T.CircleGeometry(3.1, 44), new T.MeshStandardMaterial({ map: tuval(512, 512, (x) => { x.fillStyle = '#39424a'; x.fillRect(0, 0, 512, 512); x.strokeStyle = '#ffd24a'; x.lineWidth = 20; x.beginPath(); x.arc(256, 256, 205, 0, 7); x.stroke(); x.fillStyle = '#fff'; x.font = `800 270px ${YAZI}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('H', 256, 276); }) })); h.rotation.x = -P2; h.position.y = 0.28; h.receiveShadow = true; g.add(h); g.add(k.bitir());
  const { kok: d, pervane } = droneYap(); d.scale.setScalar(1.35); g.add(d); o.durak.drone = d; let son = 0;
  const isin = new T.Mesh(new T.ConeGeometry(2, 4.2, 4, 1, true), new T.MeshBasicMaterial({ color: '#7fd1ff', transparent: true, opacity: 0.2, side: T.DoubleSide, depthWrite: false })); isin.rotation.y = P2 / 2; isin.position.y = -2.3; d.add(isin);
  o.her((t) => { d.position.set(Math.sin(t * 0.5) * 1.9, 5.6 + Math.sin(t * 1.3) * 0.25, Math.sin(t) * 1.1); d.rotation.set(Math.cos(t) * 0.1, Math.sin(t * 0.25) * 0.8, -Math.cos(t * 0.5) * 0.14); pervane(t - son); son = t; });
}

export function sinirag(o) {
  const g = o.grup, k = new Kil(), kat = [4, 5, 5, 3], N = [], bag = []; k.ekle(kutu(8.4, 0.5, 3, 0.2), '#fbf8f0', [0, 0.2, 0]); o.kutu(0, 0, 8.4, 3, 0.45);
  kat.forEach((n, i) => { N.push([]); for (let j = 0; j < n; j++) { const p = [-3.3 + i * 2.2, 3.2 + (j - (n - 1) / 2) * 1.05, Math.sin(j * 2 + i) * 0.45]; N[i].push(p); k.ekle(kure(0.32), ['#2a7fd0', '#f4f1e8', '#f4f1e8', '#f0b400'][i], p); } });
  for (let i = 0; i < 3; i++) N[i].forEach((a) => N[i + 1].forEach((b) => { cubuk(k, a, b, 0.022, '#8d979e'); bag.push([a, b]); })); for (const x of [-3.3, 3.3]) cubuk(k, [x, 0.4, 0], [x, 1.8, 0], 0.07, '#39424a'); g.add(k.bitir());
  const im = new T.InstancedMesh(new T.SphereGeometry(0.09, 8, 6), new T.MeshBasicMaterial({ color: '#d8443c' }), 26), m = new T.Matrix4(); im.frustumCulled = false; g.add(im);
  o.her((t) => { for (let i = 0; i < 26; i++) { const c = t * 0.9 + i * 0.37, [a, b] = bag[(i * 7 + Math.floor(c) * 13) % bag.length], f = c % 1; m.makeTranslation(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f); im.setMatrixAt(i, m); } im.instanceMatrix.needsUpdate = true; });
}

// ------------------------------------------------------------ TASARIM
export function studyo(o) {
  const g = o.grup, k = oda(o, ['#57483f', '#4c3f37'], ['#8a5b3c', '#956544'], -1);
  k.ekle(kutu(4.6, 0.04, 3.4, 0.02), '#e6d9c2', [0.4, 0.34, 1.3]); [[-0.8, 1.2, 0.3], [0.3, 1.8, -0.4], [0.9, 0.8, 0.9]].forEach(([x, z, a]) => k.ekle(kutu(0.7, 0.02, 0.95, 0), '#fffdf6', [x, 0.37, z], [0, a, 0]));
  masa(k, o, -1, -3.2, 5.4, 1.5);
  monitor(g, k, -2.4, 1.18, -3.4, 0.15, 1.5, tuval(512, 296, (x, w, h) => { x.fillStyle = '#f6f6f4'; x.fillRect(0, 0, w, h); x.fillStyle = '#7b4526'; x.fillRect(0, 0, w, 34); ['#f0b400', '#d8443c', '#2a7fd0'].forEach((c, i) => { x.fillStyle = c; x.fillRect(30 + i * 156, 70, 138, 96); x.fillStyle = '#c9c4ba'; x.fillRect(30 + i * 156, 184, 110, 9); x.fillRect(30 + i * 156, 204, 84, 9); }); }));
  monitor(g, k, 0, 1.18, -3.3, -0.05, 1.8, tuval(512, 296, (x, w, h) => { x.fillStyle = '#2b3137'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.fillRect(90, 24, 330, 248); x.save(); x.translate(115, 30); x.scale(2.9, 2.9); x.fillStyle = '#7b4526'; x.fill(new Path2D(MM_MONOGRAM)); x.restore(); }));
  k.ekle(sil(0.13, 0.11, 0.3), '#39424a', [1.3, 1.33, -2.9]); ['#d8443c', '#f0b400', '#2a7fd0', '#1f9d62'].forEach((c, i) => k.ekle(sil(0.02, 0.02, 0.45, 6), c, [1.3 + Math.cos(i * 1.6) * 0.06, 1.62, -2.9 + Math.sin(i * 1.6) * 0.06], [Math.sin(i) * 0.15, 0, Math.cos(i) * 0.15]));
  cubuk(k, [1.45, 1.18, -3.5], [1.2, 2.2, -3.4], 0.025, '#22282d'); cubuk(k, [1.2, 2.2, -3.4], [0.8, 2.5, -2.95], 0.025, '#22282d'); k.ekle(koni(0.2, 0.28), '#22282d', [0.76, 2.45, -2.9]);
  koltuk(k, -1, -1.5, -0.3); o.daire(-1, -1.5, 0.35, 1.6);
  // şövale
  cubuk(k, [2.6, 0.3, -2.2], [3.1, 3.4, -2.8], 0.05, '#c98f5a'); cubuk(k, [4, 0.3, -2.4], [3.3, 3.4, -2.8], 0.05, '#c98f5a'); cubuk(k, [3.2, 0.3, -3.7], [3.2, 3.2, -2.8], 0.05, '#c98f5a'); k.ekle(kutu(1.7, 0.1, 0.22), '#c98f5a', [3.25, 1.25, -2.3]); o.daire(3.2, -2.7, 0.6, 3);
  cerceve(g, k, 3.22, 2.2, -2.42, 0, 1.4, 1.8, (x, w, h) => { x.fillStyle = '#efe6d4'; x.fillRect(0, 0, w, h); x.fillStyle = '#e0a458'; x.beginPath(); x.arc(w * 0.62, h * 0.28, 42, 0, 7); x.fill(); [['#9aa7a0', 0.5], ['#6d7f78', 0.64], ['#3d4f4b', 0.8]].forEach(([c, y], i) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, h); x.lineTo(0, h * y); for (let a = 0; a <= 8; a++) x.lineTo((a * w) / 8, h * (y + (a % 2 ? -0.1 : 0.02) + i * 0.01)); x.lineTo(w, h); x.fill(); }); }, '#fbf8f0');
  k.ekle(kure(0.85), '#30373d', [3.5, 0.75, 1.5], [0, 0, 0], [1.1, 0.72, 1.1]).ekle(kure(0.6), '#39424a', [3.85, 1.25, 1.2], [0, 0, 0], [1, 0.9, 1]); o.daire(3.5, 1.5, 0.8, 1.25);
  k.ekle(kutu(2.2, 0.09, 0.55, 0.03), '#a8764f', [3.3, 3.75, -3.85]); saksi(k, 2.6, 3.8, -3.85, 0.8, '#d98a5f'); k.ekle(kutu(0.5, 0.34, 0.3), '#22282d', [3.5, 3.97, -3.85]).ekle(sil(0.13, 0.13, 0.22), '#39424a', [3.5, 3.97, -3.62], [P2, 0, 0]);
  saksi(k, -4.3, 0.32, -3.3, 1.9, '#fbf8f0'); o.daire(-4.3, -3.3, 0.45, 2); saksi(k, -4.3, 0.32, 3, 1.5, '#d98a5f'); o.daire(-4.3, 3, 0.4, 1.6);
  cerceve(g, k, -0.6, 3.5, -4.02, 0, 2.2, 1.2, (x, w, h) => { x.fillStyle = '#e8dcc8'; x.fillRect(0, 0, w, h); const r = rastgele(2); ['#7b4526', '#f0b400', '#fff', '#39424a', '#d8443c', '#fff', '#2a7fd0', '#c98f5a'].forEach((c, i) => { x.save(); x.translate(60 + (i % 4) * 112, 62 + (i > 3) * 130); x.rotate((r() - 0.5) * 0.2); x.fillStyle = c; x.fillRect(-42, -46, 84, 92); x.restore(); }); }, '#39424a');
  // neon
  const neon = pano(3.2, 2.2, tuval(640, 440, (x) => { x.textAlign = 'center'; x.font = `italic 300 112px ${YAZI}`; x.shadowColor = '#ff9d4d'; x.shadowBlur = 30; x.fillStyle = '#ffe9c9'; ['Create', 'your', 'vision'].forEach((s, i) => { x.fillText(s, 320, 125 + i * 118); x.fillText(s, 320, 125 + i * 118); }); }), true); neon.material.transparent = true; neon.position.set(-4.9, 2.9, 0.2); neon.rotation.y = P2; g.add(neon);
  g.add(k.bitir()); o.isik(0, 3.4, -0.5, '#ffb36b');
}

// SVG yollarını (y aşağı) kalınlaştırıp düzgün yüzey yönüyle döndürür
function svgKalip(sekiller, d, s, cx, cy) {
  return sekiller.map((q) => { const g = new T.ExtrudeGeometry(q, { depth: d / s, bevelEnabled: false, curveSegments: 6 }), p = g.attributes.position.array; for (let i = 0; i < p.length; i += 3) { p[i] = (p[i] - cx) * s; p[i + 1] = -(p[i + 1] - cy) * s; p[i + 2] *= s; } for (let i = 0; i < p.length; i += 9) for (let j = 0; j < 3; j++) { const a = p[i + 3 + j]; p[i + 3 + j] = p[i + 6 + j]; p[i + 6 + j] = a; } g.computeVertexNormals(); return g; });
}
export function dekofiber(o) {
  const g = o.grup, k = new Kil(); k.ekle(kutu(10.6, 0.5, 3.6, 0.2), '#e9e3d4', [0, 0.2, 0]); o.kutu(0, 0, 10.6, 3.6, 0.45); o.kutu(0, -0.9, 9.8, 0.8, 6.8);
  k.ekle(kutu(9.8, 6.4, 0.3, 0.05), '#3a322c', [0, 3.6, -1.1]); for (let i = 0; i < 28; i++) k.ekle(sil(0.15, 0.15, 6.2, 10), i < 5 || i > 22 ? '#b98a5c' : '#4b4038', [-4.6 + i * 0.341, 3.6, -0.95]);
  const L = new T.SVGLoader().parse(DEKOFIBER), s = 0.0088, kut = new T.Box2();
  L.paths.forEach((p) => p.toShapes().forEach((q) => { kut.setFromPoints(q.getPoints()); const x = (kut.min.x + kut.max.x) / 2, y = (kut.min.y + kut.max.y) / 2, sari = y > 270 ? x > 428 : x > 455; svgKalip([q], 0.3, s, 426, 230).forEach((e) => k.ekle(e, sari ? '#ffe98a' : '#ffffff', [0, 3.65, -0.72])); }));
  // panel numuneleri
  ['#b98a5c', '#8d979e', '#e6d9c2'].forEach((c, i) => { for (let j = 0; j < 5; j++) k.ekle(sil(0.09, 0.09, 2, 8), c, [-5.6 + j * 0.17, 1.1, 1.8 + i * 0.05 + i * 0.75], [-0.18, 0, 0]); });
  g.add(k.bitir());
}

export function dovme(o) {
  const g = o.grup, k = new Kil(), m = new Kil(); k.ekle(sil(3.2, 3.5, 0.5, 44), '#fbf8f0', [0, 0.2, 0]); o.daire(0, 0, 3.3, 0.45);
  k.ekle(sil(2.3, 2.3, 0.3, 48), '#ffffff', [0, 3.2, -1.2], [P2, 0, 0]).ekle(simit(2.3, 0.1, 48), '#39424a', [0, 3.2, -1.2]).ekle(kutu(1.4, 0.8, 0.8), '#39424a', [0, 0.75, -1.2]); o.kutu(0, -1.2, 4.4, 0.5, 5.4);
  const p = new T.ShapePath(), L = new T.SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${MM_MONOGRAM}"/></svg>`); L.paths.forEach((q) => svgKalip(q.toShapes(), 0.22, 0.037, 48.4, 40.7).forEach((e) => k.ekle(e, '#22282d', [0, 3.2, -1.06])));
  for (const [x, c] of [[-2.1, '#22282d'], [-1.2, '#d8443c'], [2.2, '#2a7fd0']]) { k.ekle(sil(0.34, 0.34, 0.7), c, [x, 0.8, 1.5]).ekle(koni(0.2, 0.45), '#fbf8f0', [x, 1.35, 1.5]); o.daire(x, 1.5, 0.35, 1.4); } g.add(k.bitir());
  // dövme makinesi
  m.ekle(koni(0.07, 0.7, 10), '#c3c9cd', [0, -0.35, 0], [Math.PI, 0, 0]).ekle(sil(0.2, 0.12, 0.6), '#8d979e', [0, 0.25, 0]).ekle(sil(0.27, 0.27, 1), '#7b4526', [0, 1, 0]); for (let i = 0; i < 5; i++) m.ekle(simit(0.27, 0.03, 18), '#5b321b', [0, 0.65 + i * 0.17, 0], [P2, 0, 0]);
  m.ekle(sil(0.1, 0.1, 0.8), '#c3c9cd', [0, 1.85, 0]).ekle(kutu(1.7, 0.16, 0.5), '#b98a3c', [0.55, 2.1, 0]).ekle(kutu(0.16, 1.5, 0.5), '#b98a3c', [1.35, 2.8, 0]).ekle(kutu(1.5, 0.1, 0.36), '#c3c9cd', [0.6, 3.35, 0]); for (const x of [0.45, 0.95]) m.ekle(sil(0.21, 0.21, 0.95), '#d8443c', [x, 2.7, 0]).ekle(sil(0.24, 0.24, 0.07), '#22282d', [x, 3.2, 0]).ekle(sil(0.24, 0.24, 0.07), '#22282d', [x, 2.2, 0]);
  const M = m.bitir(), K = new T.Group(); K.add(M); M.rotation.z = -0.35; K.scale.setScalar(0.85); g.add(K);
  o.her((t) => { const a = t * 0.8; K.position.set(1.1 * Math.sin(a) , 1.15 + Math.abs(Math.sin(t * 26)) * 0.035, 1.1 + 0.5 * Math.sin(a * 2)); });
}

export function nanopol(o) {
  const g = o.grup, k = new Kil(); k.ekle(sil(3, 3.3, 0.5, 44), '#fbf8f0', [0, 0.2, 0]); o.daire(0, 0, 3.1, 0.45); o.daire(0, 0, 2.3, 4.2);
  k.ekle(torna([[0, 0], [2.15, 0], [2.2, 0.25], [1.75, 1.35], [1.35, 2.1], [0, 2.1]], 40), '#2c9a5b', [0, 0.6, 0]).ekle(sil(1.35, 1.35, 0.02, 40), '#7ccf6b', [0, 2.71, 0]).ekle(simit(0.72, 0.12, 30), '#e7f6f5', [0, 6.3, 0], [P2, 0, 0]);
  const c = new T.Mesh(torna([[0.01, 0], [2.3, 0], [2.42, 0.3], [0.68, 3.9], [0.62, 5.7]], 48), camMat); c.position.y = 0.5; c.renderOrder = 3; g.add(c);
  [[-4, 1.8, '#7ccf6b', 1], [3.9, 2.1, '#2a7fd0', 0.8], [4.6, 0.4, '#f0b400', 0.62]].forEach(([x, z, r, s]) => { k.ekle(kure(0.75), r, [x, 0.75 * s, z], [0, 0, 0], s).ekle(sil(0.2, 0.24, 0.9), '#e7f6f5', [x, 1.75 * s, z], [0, 0, 0], s).ekle(simit(0.22, 0.05, 16), '#c9e4e3', [x, 2.2 * s, z], [P2, 0, 0], s); o.daire(x, z, 0.7 * s, 1.8 * s); }); g.add(k.bitir());
  const im = new T.InstancedMesh(new T.SphereGeometry(1, 12, 9), new T.MeshStandardMaterial({ color: '#7ccf6b', roughness: 0.3 }), 18), m = new T.Matrix4(); im.frustumCulled = false; g.add(im);
  o.her((t) => { for (let i = 0; i < 18; i++) { const a = (t * 0.16 + i / 18) % 1, r = (0.08 + (i % 4) * 0.055) * Math.min(1, a * 6) * Math.min(1, (1 - a) * 5), y = 2.7 + a * 6.2, w = y < 4 ? 0.7 : 0.3; m.makeScale(r, r, r).setPosition(Math.sin(i * 4 + t) * w, y, Math.cos(i * 3 + t * 0.7) * w); im.setMatrixAt(i, m); } im.instanceMatrix.needsUpdate = true; });
}

export function mutantik(o) {
  const g = o.grup, k = new Kil(), h = new Kil(), a = [], b = [], H = 8.6; k.ekle(sil(2.4, 2.8, 0.6, 40), '#fbf8f0', [0, 0.25, 0]).ekle(sil(1.5, 1.7, 0.3, 40), '#2f4f74', [0, 0.65, 0]); g.add(k.bitir()); o.daire(0, 0, 2.5, 0.55); o.daire(0, 0, 1.5, 9);
  for (let i = 0; i <= 40; i++) { const t = (i / 40) * Math.PI * 3.2, y = (i / 40) * H; a.push([Math.cos(t) * 1.5, y, Math.sin(t) * 1.5]); b.push([-Math.cos(t) * 1.5, y, -Math.sin(t) * 1.5]); }
  h.ekle(boru(a, 0.24, 90), '#2f4f74').ekle(boru(b, 0.24, 90), '#3d658f'); [a[0], b[0], a[40], b[40]].forEach((p) => h.ekle(kure(0.24), '#2f4f74', p));
  const r = ['#d8443c', '#f2842f', '#f0b400', '#9ccb3c', '#1fa39a', '#2a9fd0']; for (let i = 1; i < 20; i++) { const p = a[i * 2], q = b[i * 2], c = [0, p[1], 0]; cubuk(h, p, c, 0.11, r[i % 6]); cubuk(h, c, q, 0.11, r[(i + 3) % 6]); }
  const m = h.bitir(); m.position.y = 1.1; g.add(m); o.her((t) => { m.rotation.y = t * 0.5; });
}

const kalpSekli = (s) => { const p = new T.Shape(); p.moveTo(0, -1.25 * s); p.bezierCurveTo(-0.5 * s, -0.8 * s, -1.5 * s, -0.1 * s, -1.5 * s, 0.6 * s); p.bezierCurveTo(-1.5 * s, 1.45 * s, -0.4 * s, 1.6 * s, 0, 0.75 * s); p.bezierCurveTo(0.4 * s, 1.6 * s, 1.5 * s, 1.45 * s, 1.5 * s, 0.6 * s); p.bezierCurveTo(1.5 * s, -0.1 * s, 0.5 * s, -0.8 * s, 0, -1.25 * s); return p; };
export function yesil(o) {
  const g = o.grup, k = new Kil(); k.ekle(kutu(8.4, 0.5, 3.4, 0.2), '#fbf8f0', [0, 0.2, 0]).ekle(sil(2.6, 2.6, 0.5, 56), '#17cfa0', [0, 3.4, -0.4], [P2, 0, 0]).ekle(kutu(1.6, 0.7, 1), '#0f9d7a', [0, 0.7, -0.4]); o.kutu(0, 0, 8.4, 3.4, 0.45); o.kutu(0, -0.4, 5, 0.6, 6);
  const ekran = (i) => tuval(300, 620, (x, w, h) => { x.fillStyle = ['#e9fbf5', '#12362d'][i]; x.fillRect(0, 0, w, h); x.fillStyle = '#17cfa0'; x.beginPath(); x.arc(w / 2, 180, 86, 0, 7); x.fill(); x.strokeStyle = i ? '#17cfa0' : '#22282d'; x.lineWidth = 9; x.beginPath(); for (let a = 0; a <= 12; a++) x.lineTo(24 + a * 21, 350 + [0, 0, -8, 0, 46, -70, 24, 0, 0, -12, 0, 0, 0][a]); x.stroke(); for (let a = 0; a < 3; a++) { x.fillStyle = i ? '#1d5244' : '#fff'; x.beginPath(); x.roundRect(24, 430 + a * 58, w - 48, 44, 14); x.fill(); } });
  [[-3.3, 0.25, 0], [3.3, -0.25, 1]].forEach(([x, a, i]) => { k.ekle(kutu(1.5, 2.9, 0.16, 0.14), '#22282d', [x, 2, 0.5], [0, a, 0]); const e = pano(1.32, 2.7, ekran(i), true); e.position.set(x + Math.sin(a) * 0.09, 2, 0.5 + Math.cos(a) * 0.09); e.rotation.y = a; g.add(e); o.kutu(x, 0.5, 1.5, 0.3, 3.4); }); g.add(k.bitir());
  const q = new Kil().ekle(kalip(kalpSekli(0.92), 0.28, 0.12, 20), '#1d2a27').ekle(kalip(kalpSekli(0.62), 0.12, 0.05, 20), '#17cfa0', [0, 0.06, 0.36]).bitir(); q.position.set(0, 3.25, -0.12); g.add(q);
  o.her((t) => { const a = (t * 1.1) % 1; q.scale.setScalar(1 + 0.09 * Math.exp(-a * 9) * Math.sin(a * 22) + 0.03 * Math.max(0, Math.sin(a * 6.28))); });
}

export function kamp(o) {
  const g = o.grup, k = new Kil();
  // karavan
  const v = new T.Shape(); v.moveTo(-2.6, 0.2); v.lineTo(2.6, 0.2); v.quadraticCurveTo(3.05, 0.3, 3, 1.2); v.quadraticCurveTo(2.9, 2.7, 1.6, 2.8); v.lineTo(-1.7, 2.8); v.quadraticCurveTo(-3, 2.7, -3, 1.2); v.quadraticCurveTo(-3, 0.3, -2.6, 0.2);
  const K = [-3.6, -5.2]; k.ekle(kalip(v, 2.3, 0.1, 10), '#fbf6ea', [K[0], 0.5, K[1] - 1.2]).ekle(kutu(6.06, 0.5, 2.56, 0.1), '#3f9a8c', [K[0], 1.35, K[1]]).ekle(kutu(0.95, 2, 0.1), '#3f9a8c', [K[0] + 1.6, 1.85, K[1] + 1.25]).ekle(kutu(1.9, 0.95, 0.1), '#9fd8e6', [K[0] - 1, 2.35, K[1] + 1.24]).ekle(kutu(2.1, 1.12, 0.06), '#fff', [K[0] - 1, 2.35, K[1] + 1.21]);
  for (const x of [-1.2, 1.2]) for (const z of [-1.1, 1.1]) k.ekle(sil(0.48, 0.48, 0.3), '#22282d', [K[0] + x * 0.4, 0.48, K[1] + z], [P2, 0, 0]).ekle(sil(0.22, 0.22, 0.32), '#c3c9cd', [K[0] + x * 0.4, 0.48, K[1] + z], [P2, 0, 0]);
  cubuk(k, [K[0] + 3, 0.6, K[1]], [K[0] + 4.2, 0.45, K[1]], 0.07, '#39424a'); for (let i = 0; i < 7; i++) k.ekle(kutu(0.6, 0.05, 2, 0), i % 2 ? '#f2742f' : '#fff7e6', [K[0] - 1.8 + i * 0.6, 3 - 0, K[1] + 2.15], [0.22, 0, 0]); for (const x of [-2, 2]) cubuk(k, [K[0] + x, 0, K[1] + 3.1], [K[0] + x, 2.8, K[1] + 3.1], 0.04, '#c98f5a'); o.kutu(K[0], K[1], 6.2, 2.6, 3.4);
  // çadır
  const c = cokgen([[-2, 0], [2, 0], [0, 2.5]]), C = [5, -3.8]; k.ekle(kalip(c, 3.6, 0.03), '#e8a13c', [C[0] + 1.3, 0.02, C[1] - 1.3], [0, -0.75, 0], 1, '#f2b85a').ekle(kalip(cokgen([[-0.85, 0], [0.85, 0], [0, 1.9]]), 0.05, 0.01), '#6b4327', [C[0] - 1.18, 0.02, C[1] + 1.35], [0, -0.75, 0]); o.kutu(C[0], C[1], 4, 3.6, 2.2, -0.75);
  // ateş, kütükler, masa
  for (let i = 0; i < 9; i++) k.ekle(new T.DodecahedronGeometry(0.24), '#9a928a', [Math.cos(i * 0.7) * 0.95, 0.12, 1.4 + Math.sin(i * 0.7) * 0.95]); for (let i = 0; i < 4; i++) k.ekle(sil(0.1, 0.1, 1.2, 8), '#7a4d2e', [0, 0.25, 1.4], [P2 - 0.3, i * 0.785, 0]); o.daire(0, 1.4, 0.9, 0.5);
  [[-2.5, 1.2, 0.2], [2.4, 2.1, 1.3], [0.6, 4, 1.5]].forEach(([x, z, a]) => { k.ekle(sil(0.3, 0.3, 1.8, 14), '#94643f', [x, 0.3, z], [P2, 0, a]).ekle(sil(0.26, 0.26, 1.82, 14), '#d9b384', [x, 0.3, z], [P2, 0, a]); o.daire(x, z, 0.5, 0.58); });
  // logo tabelası
  cubuk(k, [-7, 0, 1], [-7, 3, 1], 0.1, '#7a4d2e'); cubuk(k, [-4.4, 0, 1.6], [-4.4, 3, 1.6], 0.1, '#7a4d2e'); o.daire(-7, 1, 0.15, 3); o.daire(-4.4, 1.6, 0.15, 3);
  const tb = pano(2.5, 1.2, tuval(640, 306, (x, w, h) => { x.fillStyle = '#e9cf9f'; x.fillRect(0, 0, w, h); x.fillStyle = '#6b4327'; x.textAlign = 'center'; sigdir(x, 'Bizim Köy İbrice', 580, 80, 800); x.fillText('Bizim Köy İbrice', 320, 140); x.font = `500 42px ${YAZI}`; x.fillText('Karavan & Kamp Alanı', 320, 212); })); tb.material.side = T.DoubleSide; tb.position.set(-5.7, 2.3, 1.3); tb.rotation.y = -0.23; g.add(tb);
  g.add(k.bitir());
  // ışık zinciri ve alev
  const iz = new Kil(isikMat), A = [-3.6, 3.6, -3], B = [3.8, 2.7, -2.6]; for (let i = 0; i <= 12; i++) { const t = i / 12; iz.ekle(kure(0.1, 8), ['#ffe08a', '#ffb36b', '#ff8f7a'][i % 3], [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t - Math.sin(t * Math.PI) * 0.8, A[2] + (B[2] - A[2]) * t]); } g.add(iz.bitir(false));
  const alev = ['#ff7a2f', '#ffb03b', '#ffe28a'].map((r, i) => { const m = new T.Mesh(koni(0.46 - i * 0.13, 1.3 - i * 0.3, 9), new T.MeshBasicMaterial({ color: r })); m.position.set(0, 0.8 - i * 0.12, 1.4 + i * 0.12); g.add(m); return m; });
  o.her((t) => alev.forEach((m, i) => { m.scale.set(1 + Math.sin(t * 9 + i * 2) * 0.12, 1 + Math.sin(t * 13 + i) * 0.2, 1 + Math.cos(t * 10 + i) * 0.12); m.rotation.y = t * (i + 1); })); o.isik(0, 1.6, 1.6, '#ff9a4d');
}

export function gemi(o) {
  const g = o.grup, k = new Kil(), su = -o.taban;
  for (let i = 0; i < 46; i++) k.ekle(kutu(3.6, 0.14, 0.58, 0.03), i % 3 ? '#c39a6b' : '#b58a5c', [0, 0.1, -3 - i * 0.64]); o.kutu(0, -17.6, 3.6, 30, 0.18);
  for (let i = 0; i < 8; i++) for (const x of [-1.6, 1.6]) { k.ekle(sil(0.15, 0.17, 6), '#8a6244', [x, -2.2, -4 - i * 3.8]); if (i % 2) k.ekle(kure(0.2), '#fbf8f0', [x, 0.85, -4 - i * 3.8]); } g.add(k.bitir());
  const s = new T.Group(), b = new Kil(), q = new T.Shape(); q.moveTo(-2.3, -9); q.lineTo(2.3, -9); q.quadraticCurveTo(3, 2, 2.6, 5); q.quadraticCurveTo(1.8, 9, 0, 12); q.quadraticCurveTo(-1.8, 9, -2.6, 5); q.quadraticCurveTo(-3, 2, -2.3, -9);
  b.ekle(kalip(q, 2.4, 0.15, 12), '#c01f2e', [0, 2.2, 0], [P2, 0, 0]).ekle(kalip(q, 0.5, 0.17, 12), '#fbf8f0', [0, 2.75, 0], [P2, 0, 0]).ekle(kalip(q, 0.06, 0, 12), '#c39a6b', [0, 2.88, 0], [P2, 0, 0], [0.94, 0.96, 1]);
  b.ekle(kutu(3.9, 1.5, 9, 0.2), '#fbf8f0', [0, 3.6, -2.4]).ekle(kutu(3.3, 1.3, 6.4, 0.2), '#fff', [0, 4.9, -2.8]).ekle(kutu(2.8, 1.1, 2.4, 0.2), '#fbf8f0', [0, 6, -0.6]).ekle(kutu(2.6, 0.5, 0.1), '#22343f', [0, 6.1, 0.62]);
  for (const z of [-3.2, -5]) b.ekle(sil(0.62, 0.72, 2.2, 24), '#c01f2e', [0, 6.6, z]).ekle(sil(0.65, 0.65, 0.35, 24), '#22282d', [0, 7.6, z]); cubuk(b, [0, 2.8, 8], [0, 8, 7.4], 0.08, '#c39a6b'); cubuk(b, [0, 2.8, -8], [0, 7, -8], 0.08, '#c39a6b'); s.add(b.bitir());
  const w = new Kil(isikMat); for (const x of [-1, 1]) { for (let i = 0; i < 8; i++) w.ekle(sil(0.2, 0.2, 0.06), '#ffe9b0', [x * 1.97, 3.7, -6.2 + i * 1.08], [0, 0, P2]); for (let i = 0; i < 6; i++) w.ekle(sil(0.17, 0.17, 0.06), '#ffe9b0', [x * 1.67, 5, -5.4 + i * 1.03], [0, 0, P2]); }
  for (let i = 0; i <= 20; i++) { const t = i / 20; w.ekle(kure(0.11, 8), ['#ffe08a', '#7fe0a0', '#ff7a6b'][i % 3], [0, 8 - t - Math.sin(t * Math.PI) * -1.1, 7.4 - t * 15.4]); } s.add(w.bitir(false));
  // üç kanatlı BEST pervanesi
  const pr = new Kil(); for (let i = 0; i < 3; i++) { const a = i * 2.094, f = new T.Shape(); f.moveTo(0.1, 0.1); f.quadraticCurveTo(1, 0.9, 1.9, 0.5); f.quadraticCurveTo(1.2, 0, 0.3, -0.25); pr.ekle(kalip(f, 0.14, 0.03), '#8f1420', [0, 0, 0], [0, 0, a]); } pr.ekle(kure(0.36), '#fbf8f0', [0, 0, 0.08]); const pm = pr.bitir(); pm.position.set(2.1, 8.1, -15); pm.scale.setScalar(0.9);
  const dr = new Kil(); dr.ekle(sil(0.1, 0.12, 8), '#fbf8f0', [2.1, 4, -15.2]); g.add(dr.bitir(), pm);
  s.position.set(-5.6, su - 0.2, -20); g.add(s); o.kutu(-5.6, -21, 5.2, 18, su + 2.8 + o.taban - o.taban); o.kutu(-5.6, -22.4, 3.9, 9, su + 4.3); o.kutu(-5.6, -22.8, 3.3, 6.4, su + 5.4);
  o.her((t) => { s.position.y = su - 0.2 + Math.sin(t * 0.8) * 0.12; s.rotation.z = Math.sin(t * 0.6) * 0.018; s.rotation.x = Math.sin(t * 0.5) * 0.01; pm.rotation.z = -t * 0.9; });
}

export function ekonomi(o) {
  const g = o.grup, k = new Kil(), u = []; k.ekle(kutu(7.6, 0.5, 3, 0.2), '#fbf8f0', [0.9, 0.2, -1.2]); o.kutu(0.9, -1.2, 7.6, 3, 0.45);
  [1.5, 2.6, 2.1, 3.8, 5.2].forEach((h, i) => { const x = -1.9 + i * 1.4; k.ekle(kutu(1, h, 1, 0.08), ['#9ad7ee', '#6cc3e6', '#45afdc', '#2a93c9', '#23477c'][i], [x, 0.45 + h / 2, -1.4]); o.kutu(x, -1.4, 1, 1, h + 0.45); u.push([x, h + 1.15, -1.4]); });
  for (let i = 0; i < 4; i++) cubuk(k, u[i], u[i + 1], 0.07, '#d8443c'); u.forEach((p) => k.ekle(kure(0.18), '#d8443c', p)); g.add(k.bitir());
  // dinozor tayfa
  const d = new T.Group(), b = new Kil(), Y = '#6fb04f', A = '#cfe3a0'; b.ekle(kure(0.95), Y, [0, 1.7, 0], [0.25, 0, 0], [0.85, 1, 1.15]).ekle(kure(0.75), A, [0, 1.6, 0.32], [0.25, 0, 0], [0.8, 1, 1]);
  [[0.62, -0.95, 1.4], [0.46, -1.6, 1.2], [0.31, -2.15, 1.1], [0.17, -2.6, 1.15]].forEach(([r, z, y]) => b.ekle(kure(r, 14), Y, [0, y, z], [0, 0, 0], [0.8, 0.85, 1.3]));
  for (const x of [-0.55, 0.55]) b.ekle(kure(0.48, 14), '#62a045', [x, 1.15, -0.1], [0, 0, 0], [0.6, 1.1, 0.95]).ekle(kapsul(0.17, 0.5), '#62a045', [x, 0.55, -0.1]).ekle(kutu(0.4, 0.2, 0.75, 0.1), '#62a045', [x, 0.1, 0.12]).ekle(kapsul(0.09, 0.3), Y, [x * 1.1, 1.95, 0.95], [1.1, 0, 0]); for (let i = 0; i < 6; i++) b.ekle(koni(0.15, 0.36, 6), '#f0b400', [0, 2.65 - i * 0.2 - i * i * 0.012, -0.35 - i * 0.4], [-0.6, 0, 0]); d.add(b.bitir());
  const f = new T.Group(), e = new Kil(); e.ekle(kapsul(0.4, 0.6), Y, [0, 0.1, 0.1], [0.4, 0, 0]).ekle(kutu(0.95, 0.75, 1.35, 0.28), Y, [0, 0.75, 0.6]).ekle(kutu(0.85, 0.22, 1.15, 0.1), A, [0, 0.33, 0.62], [0.12, 0, 0]); for (const x of [-1, 1]) { e.ekle(kure(0.17, 12), '#fff', [x * 0.43, 0.98, 0.5]).ekle(kure(0.1, 10), '#22282d', [x * 0.54, 0.99, 0.56]).ekle(kure(0.05, 8), '#3f6e2c', [x * 0.2, 0.98, 1.26]); for (let i = 0; i < 4; i++) e.ekle(koni(0.06, 0.15, 6), '#fff', [x * 0.38, 0.46, 0.5 + i * 0.2], [Math.PI, 0, 0]); } f.add(e.bitir()); f.position.set(0, 2.4, 0.55); d.add(f);
  d.position.set(-4.3, 0, 0.8); d.rotation.y = 0.7; d.scale.setScalar(1.35); g.add(d); o.daire(-4.3, 0.8, 1.3, 4.6);
  const v = new T.Vector3(); o.her((t, dt, oy) => { v.copy(oy); g.worldToLocal(v); const a = Math.atan2(v.x + 4.3, v.z - 0.8) - 0.7, yk = Math.hypot(v.x + 4.3, v.z - 0.8) < 14; f.rotation.y += ((yk ? Math.max(-0.9, Math.min(0.9, Math.atan2(Math.sin(a), Math.cos(a)))) : Math.sin(t * 0.7) * 0.4) - f.rotation.y) * Math.min(1, dt * 4); f.rotation.x = Math.sin(t * 2) * 0.06; d.position.y = Math.abs(Math.sin(t * 2)) * 0.04; });
}

export function tablet(o) {
  const g = o.grup, k = new Kil(), W = 12, D = 7.6; k.ekle(kutu(W + 2.2, 0.4, D + 0.8, 0.18), '#39424a', [-0.5, 0.18, 0]); for (let i = 0; i < 6; i++) k.ekle(kutu(0.9, 0.1, 0.7, 0.05), '#59646c', [-W / 2 - 0.75, 0.4, -2.6 + i * 1.02 + (i > 2 ? 0.2 : 0)]); o.kutu(-0.5, 0, W + 2.2, D + 0.8, 0.38);
  const b = 100, doku = tuval(W * b, D * b, () => {}), x = doku.x; x.lineCap = x.lineJoin = 'round';
  const temiz = () => { x.fillStyle = '#f9f7f0'; x.fillRect(0, 0, W * b, D * b); x.strokeStyle = '#dfe3e0'; x.lineWidth = 2; for (let i = 1; i < W; i++) { x.beginPath(); x.moveTo(i * b, 0); x.lineTo(i * b, D * b); x.stroke(); } for (let i = 1; i < D; i++) { x.beginPath(); x.moveTo(0, i * b); x.lineTo(W * b, i * b); x.stroke(); } x.fillStyle = '#a9b2b2'; x.font = `600 46px ${YAZI}`; x.textAlign = 'center'; x.fillText('Üstünde yürü, çiz', (W * b) / 2, D * b - 46); doku.needsUpdate = true; }; temiz();
  const e = pano(W, D, doku); e.rotation.x = -P2; e.position.y = 0.395; e.receiveShadow = true; g.add(e);
  // 2013'ün faresi ve piksel blokları
  k.ekle(kapsul(0.75, 1.1, 20), '#f4f1e8', [8, 0.35, 2], [P2, 0, 0.3], [1, 1, 0.75]).ekle(sil(0.12, 0.12, 0.25), '#39424a', [7.82, 0.85, 1.35], [0, 0.3, P2]); o.daire(8, 2, 0.9, 0.9); [[0, 0, '#6fb04f'], [1, 0, '#8a6244'], [0, 1, '#8a6244'], [0.5, 0.5, '#6fb04f', 1]].forEach(([a, c, r, y = 0]) => { k.ekle(kutu(0.98, 0.98, 0.98, 0), r, [7.4 + a, 0.49 + y, -3.4 + c]); }); o.kutu(7.9, -2.9, 2, 2, 1); o.kutu(7.9, -2.9, 1, 1, 2); g.add(k.bitir());
  const p = new Kil(); p.ekle(koni(0.2, 0.7), '#22282d', [0, 0.35, 0], [Math.PI, 0, 0]).ekle(sil(0.3, 0.2, 1, 20), '#59646c', [0, 1.2, 0]).ekle(sil(0.3, 0.3, 3.2, 20), '#39424a', [0, 3.2, 0]).ekle(kure(0.3), '#39424a', [0, 4.8, 0]).ekle(kutu(0.14, 0.8, 0.1, 0.04), '#8d979e', [0, 2.3, 0.28]); const kalem = p.bitir(); kalem.rotation.set(-0.35, 0, -0.45); g.add(kalem);
  const v = new T.Vector3(); let son = null, renk = 0, kp = 0; const R = ['#d8443c', '#0d4f9e', '#1f9d62', '#f0b400', '#7b4526'];
  o.her((t, dt, oy) => {
    v.copy(oy); g.worldToLocal(v); const ic = Math.abs(v.x) < W / 2 && Math.abs(v.z) < D / 2 && Math.abs(v.y - 0.38) < 0.3;
    if (ic) { const a = [(v.x + W / 2) * b, (v.z + D / 2) * b]; if (!son) { x.strokeStyle = R[renk++ % 5]; son = a; } if (Math.hypot(a[0] - son[0], a[1] - son[1]) > 8) { x.lineWidth = 17; x.beginPath(); x.moveTo(...son); x.lineTo(...a); x.stroke(); son = a; doku.needsUpdate = true; } kalem.position.lerp(v.set(v.x + 1.1, 0.42, v.z - 0.9), Math.min(1, dt * 6)); }
    else { son = null; kp = t * 0.7; kalem.position.lerp(v.set(Math.sin(kp) * 2.6, 0.45, Math.sin(kp * 2) * 1.3 - 0.6), Math.min(1, dt * 3)); }
  });
}

// Yeni projeler için hazır kaide
export function kaide(o) {
  const k = new Kil(); k.ekle(kutu(4.6, 0.5, 4.6, 0.2), '#e9e3d4', [0, 0.2, 0]).ekle(kutu(3.2, 1, 3.2, 0.2), '#fbf8f0', [0, 0.9, 0]); o.grup.add(k.bitir()); o.kutu(0, 0, 4.6, 4.6, 0.45); o.kutu(0, 0, 3.2, 3.2, 1.4);
  const m = new Kil().ekle(new T.IcosahedronGeometry(1.3, 0), '#f0b400').bitir(); o.grup.add(m); o.her((t) => { m.position.y = 3.4 + Math.sin(t) * 0.2; m.rotation.y = t * 0.5; });
}
