// Peyzaj mimarisi: geçitler, alçak duvarlar, lambalar, sığınak ve yel değirmeni.
// Biçimler biyoma göre değişir: batıda köşeli yığma granit, ortada kesme taş, doğuda kemerli beyaz sıva ve terrakota.
import { T, Kil, isikMat, kutu, sil, koni, kure, kalip, cubuk, kar01, rastgele } from './kil.js';
import { DURAKLAR } from './veri.js';
import { yukseklik, biyom, karisim, patikalar, izVar, SIGINAK, DEGIRMEN } from './arazi.js';
import { daire, kutuEngel } from './fizik.js';

const TAS = ['#848c92', '#d5c9b2', '#fbf6ea'], KAPAK = ['#59626a', '#b59f7c', '#cf7448'], P2 = Math.PI / 2;

// Kemer açıklığı süperelips: n büyükken dikdörtgen söve, n = 2 iken tam yuvarlak kemer
function gecit(k, r, x, z, yaw) {
  const b = biyom(x, z), t = (b + 1) / 2, y = yukseklik(x, z) - 0.25, c = Math.cos(yaw), s = Math.sin(yaw), W = (a, e) => [x + a * c + e * s, z - a * s + e * c];
  const ac = 1.95, H = 3.3, n = 2 + 14 * (1 - t) ** 2, ayak = kar01(1.15, 0.6, t), der = kar01(1.35, 0.75, t), ust = kar01(0.85, 0.75, t), yay = kar01(0.1, 1.95, t), egik = kar01(0.35, 0, t);
  const sek = new T.Shape(); sek.moveTo(-ac - ayak - egik, 0); sek.lineTo(-ac, 0); sek.lineTo(-ac, H - yay);
  for (let i = 0; i <= 20; i++) { const a = Math.PI - (i / 20) * Math.PI, q = Math.cos(a), w = Math.abs(Math.sin(a)); sek.lineTo(Math.sign(q) * Math.abs(q) ** (2 / n) * ac, H - yay + w ** (2 / n) * yay); }
  sek.lineTo(ac, 0); sek.lineTo(ac + ayak + egik, 0); sek.lineTo(ac + ayak, H + ust); sek.lineTo(-ac - ayak, H + ust);
  const [gx, gz] = W(0, -der / 2); k.ekle(kalip(sek, der, 0.04), karisim(b, TAS), [gx, y, gz], [0, yaw, 0]);
  const G = 2 * (ac + ayak), ekle = (geo, renk, a, h, e, egim = 0) => { const [u, v] = W(a, e); k.ekle(geo.rotateZ(egim), renk, [u, y + h, v], [0, yaw, 0]); };
  if (t < 0.62) { // yığma taşlar yüzeyden taşar, doğuya doğru kaybolur
    const sayi = Math.round(26 * (1 - t / 0.62)) + 5;
    for (let i = 0; i < sayi; i++) { const yan = i % 2 ? 1 : -1, yuz = (i >> 1) % 2 ? 1 : -1; ekle(new T.BoxGeometry(0.4 + r() * 0.45, 0.28 + r() * 0.2, 0.16), karisim(b, [['#737c83', '#969ea3', '#8b8f8e'][i % 3], '#c9bb9f', '#ffffff']), yan * (ac + ayak * 0.55 + (r() - 0.5) * 0.3), 0.3 + r() * (H - 0.1), yuz * (der / 2 + 0.03), (r() - 0.5) * 0.08); }
    ekle(new T.BoxGeometry(G + 0.7, 0.34, der + 0.4), karisim(b, KAPAK), 0, H + ust + 0.15, 0, (1 - t) * 0.02);
  } else { // terrakota kiremit sırası
    const m = Math.round(G / 0.3); for (let i = 0; i < m; i++) ekle(sil(0.16, 0.16, der + 0.35, 8).rotateX(P2), i % 2 ? '#cf7448' : '#c0663c', -G / 2 + 0.15 + i * 0.3, H + ust + 0.04, 0);
    for (const q of [-1, 1]) ekle(kutu(ayak + 0.12, 0.2, der + 0.12), '#e9dfcb', q * (ac + ayak / 2), 0.35, 0);
  }
  for (const q of [-1, 1]) kutuEngel(...W(q * (ac + ayak / 2), 0), ayak, der, yaw, y + H + ust);
  kutuEngel(x, z, G, der, yaw, y + H + ust + 0.25, y + H - yay * 0.35);
  if (t > 0.7) for (let i = 0; i < 18; i++) { const a = i * 1.7, [u, v] = W(-ac - ayak * 0.6 + Math.cos(a) * 0.4, der / 2 + 0.08); k.ekle(kure(0.18 + r() * 0.14, 7), ['#d8468f', '#e66aa8', '#6f9a55'][i % 3], [u, y + H + 0.7 - r() * 1.9, v]); } // begonvil
}

// Durağın arkasını saran alçak duvar
function duvar(k, r, d) {
  const [x, z] = d.konum, b = biyom(x, z), t = (b + 1) / 2, R = d.r + 1.1, aci = d.bakis ?? Math.atan2(-x, 14 - z), boy = kar01(1.05, 0.8, t), n = Math.max(9, Math.round(R * 1.5)), yay = 1.15;
  for (let i = 0; i < n; i++) {
    const f = aci + Math.PI - yay + (2 * yay * (i + 0.5)) / n, u = x + Math.sin(f) * R, v = z + Math.cos(f) * R, w = (2 * yay * R) / n;
    if (izVar(u, v) || izVar(x + Math.sin(f) * (R + 1), z + Math.cos(f) * (R + 1))) continue; // patikaya yol ver
    const y = Math.min(yukseklik(u, v), yukseklik(x, z) + 0.1), kal = kar01(0.62, 0.36, t), B = boy * (i === 0 || i === n - 1 ? 0.55 : 1);
    if (t < 0.4) {
      for (let j = 0; j < 3; j++) { const h = B / 3; k.ekle(new T.BoxGeometry(w * (0.86 + r() * 0.2), h * 0.96, kal * (1 - j * 0.12)), karisim(b, [['#757e85', '#8f979c', '#a3a9aa'][(r() * 3) | 0], '#cbbd9f', '#ffffff']), [u, y + h * (j + 0.5) - 0.06, v], [0, f + (r() - 0.5) * 0.12, (r() - 0.5) * 0.05]); }
    } else {
      k.ekle(kutu(w + 0.06, B + 0.15, kal, kar01(0.02, 0.1, t)), karisim(b, TAS), [u, y + B / 2 - 0.08, v], [0, f, 0]);
      if (t > 0.62) k.ekle(sil(kal * 0.62, kal * 0.62, w + 0.06, 10).rotateZ(P2), i % 2 ? '#cf7448' : '#c4693f', [u, y + B - 0.02, v], [0, f, 0], [1, 0.45, 1]);
      else k.ekle(kutu(w + 0.08, 0.1, kal + 0.12, 0.02), karisim(b, KAPAK), [u, y + B, v], [0, f, 0]);
    }
    kutuEngel(u, v, w, kal, f, y + B);
  }
}

// Yol lambası: köşeli fenerden yuvarlak küreye
export function lambaYap(k, isik, x, z) {
  const b = biyom(x, z), t = (b + 1) / 2, y = yukseklik(x, z), n = t < 0.3 ? 4 : t < 0.45 ? 6 : t < 0.6 ? 10 : 18, renk = karisim(b, ['#2f3840', '#39424a', '#7a4a35']), d = [0, P2 / 2, 0];
  k.ekle(sil(kar01(0.3, 0.2, t), kar01(0.4, 0.28, t), 0.45, n), karisim(b, TAS), [x, y + 0.15, z], d).ekle(sil(0.06, 0.1, 3.4, n), renk, [x, y + 1.7, z], d).ekle(sil(0.26, 0.12, 0.12, n), renk, [x, y + 3.4, z], d);
  if (n < 10) { isik.ekle(sil(0.2, 0.16, 0.5, n), '#ffe7b0', [x, y + 3.72, z], d); k.ekle(koni(0.42, 0.32, n), renk, [x, y + 4.12, z], d); }
  else { isik.ekle(kure(0.24 + (t - 0.5) * 0.12, 14), '#ffe7b0', [x, y + 3.72, z]); k.ekle(koni(0.34, 0.2, 14), renk, [x, y + 4.05, z]); }
  daire(x, z, 0.2, y + 4);
}

function siginak(k, isik, r) { // alpin sığınak: granit kaide, dik çatı
  const { x, z } = SIGINAK, y = yukseklik(x, z), a = 1.9, c = Math.cos(a), s = Math.sin(a), W = (p, q, e) => [x + p * c + e * s, y + q, z - p * s + e * c], D = [0, a, 0];
  k.ekle(kutu(4.6, 0.9, 5, 0.04), '#7c858b', W(0, 0.35, 0), D);
  for (let i = 0; i < 22; i++) k.ekle(new T.BoxGeometry(0.5 + r() * 0.4, 0.3, 0.14), i % 3 ? '#8f979c' : '#6d767d', W((r() - 0.5) * 4, 0.2 + r() * 0.45, (i % 2 ? 1 : -1) * 2.5), D);
  const uc = new T.Shape([[-2.1, 0], [2.1, 0], [0, 3.6]].map((p) => new T.Vector2(...p))); k.ekle(kalip(uc, 4.3, 0), '#9b6a45', W(0, 0.8, -2.15), D);
  for (const q of [-1, 1]) k.ekle(new T.BoxGeometry(0.16, 4.6, 5.2).rotateZ(q * 0.528), '#48525a', W(q * 1.2, 2.72, 0), D);
  k.ekle(kutu(0.95, 1.7, 0.1, 0.02), '#5a3b28', W(0, 1.65, 2.2), D).ekle(sil(0.2, 0.2, 1.3, 6), '#7c858b', W(0.9, 3.9, -1), D);
  isik.ekle(kutu(0.7, 0.5, 0.06, 0), '#ffe2a0', W(0, 3.1, 2.19), D);
  for (let i = 0; i < 2; i++) k.ekle(new T.BoxGeometry(1.5, 0.3, 0.5), '#8f979c', W(0, 0.55 - i * 0.28, 2.75 + i * 0.45), D);
  kutuEngel(x, z, 4.6, 5, a, y + 0.8); kutuEngel(x, z, 2.6, 4.4, a, y + 3.2);
}

function degirmen(sahne, her, k, isik) { // yel değirmeni: beyaz sıva, terrakota külah
  const { x, z } = DEGIRMEN, y = yukseklik(x, z), a = -2.1, W = (p, q, e) => [x + p * Math.cos(a) + e * Math.sin(a), y + q, z - p * Math.sin(a) + e * Math.cos(a)];
  k.ekle(sil(2.5, 2.6, 0.5, 32), '#e9dcc2', [x, y + 0.15, z]).ekle(sil(1.45, 1.9, 5, 28), '#fdf9f0', [x, y + 2.8, z]).ekle(koni(1.75, 1.5, 28), '#cf7448', [x, y + 6, z]).ekle(sil(1.56, 1.5, 0.16, 28), '#e9dcc2', [x, y + 5.25, z]);
  const kapi = new T.Shape(); kapi.moveTo(-0.45, 0); kapi.lineTo(0.45, 0); kapi.lineTo(0.45, 1.2); kapi.absarc(0, 1.2, 0.45, 0, Math.PI); k.ekle(kalip(kapi, 0.2, 0.02), '#2f7f9e', W(0, 0.4, 1.68), [0, a, 0]);
  isik.ekle(kutu(0.4, 0.5, 0.1), '#ffe2a0', W(0, 3.3, 1.66), [0, a, 0]);
  for (let i = 0; i < 12; i++) { const f = a + 0.5 + i * 0.48; k.ekle(kure(0.3, 8), ['#d8468f', '#7ba35c', '#e66aa8'][i % 3], [x + Math.sin(f) * 2.2, y + 0.5, z + Math.cos(f) * 2.2]); }
  daire(x, z, 2.5, y + 0.4); daire(x, z, 1.8, y + 5.4);
  const p = new T.Group(), q = new Kil(); p.position.set(...W(0, 5, 2.1)); p.rotation.y = a; q.ekle(sil(0.1, 0.1, 0.9, 10).rotateX(P2), '#7a4a35', [0, 0, -0.3]);
  for (let i = 0; i < 8; i++) { const f = (i * Math.PI) / 4; cubuk(q, [0, 0, 0], [Math.cos(f) * 2.7, Math.sin(f) * 2.7, 0], 0.04, '#7a4a35'); q.ekle(kalip(new T.Shape([[0.7, 0], [2.6, 0], [2.5, 0.95]].map((v) => new T.Vector2(...v))), 0.02, 0), '#fffaf0', [0, 0, 0], [0, 0, f]); }
  const pervane = q.bitir(); p.add(pervane); sahne.add(p); her.push((t) => { pervane.rotation.z = -t * 0.55; });
}

export function peyzajYap(sahne, her) {
  const k = new Kil(), isik = new Kil(isikMat), r = rastgele(77);
  // geçitler: patika üzerinde ölçütün sıfırlandığı yere, yola dik kurulur
  const kur = (i, f) => { const e = patikalar[i]; let en = 1e9, s = 0; for (let j = 0; j <= 200; j++) { const v = Math.abs(f(e.getPointAt(j / 200))); if (v < en) { en = v; s = j / 200; } } const p = e.getPointAt(s), q = e.getTangentAt(s); gecit(k, r, p.x, p.z, Math.atan2(q.x, q.z)); };
  const ara = (x, z) => patikalar.findIndex((e) => e.points[1].x === x && e.points[1].z === z), dogu = ara(18, 13);
  kur(ara(-18, 13), (p) => p.x + 22); kur(ara(-60, 20), (p) => p.x + 63); kur(ara(-38.3, -11.5), (p) => Math.hypot(p.x + 46, p.z + 22));
  kur(dogu, (p) => p.x - 25); kur(dogu, (p) => p.x - 49); kur(dogu, (p) => p.x - 73);
  DURAKLAR.filter((d) => !d.meydan && !d.olcek && !d.kutu && !['belbeton', 'best', 'otoyol'].includes(d.id)).forEach((d) => duvar(k, r, d));
  // taş babaları (batı)
  for (const [x, z] of [[-30, 20], [-70, 12], [-74, -38], [-38, -32], [-98, 48], [-64, -14], [-16, -66]]) { let y = yukseklik(x, z) - 0.05; for (let i = 0; i < 6; i++) { const q = 0.5 - i * 0.075; k.ekle(new T.DodecahedronGeometry(q), ['#7f888e', '#9aa1a4', '#b0b4b3'][i % 3], [x + (r() - 0.5) * 0.08, y + q * 0.4, z], [r(), r() * 6, 0], [1.15, 0.5, 1]); y += q * 0.72; } daire(x, z, 0.5, y); }
  siginak(k, isik, r); degirmen(sahne, her, k, isik);
  sahne.add(k.bitir(), isik.bitir(false));
}
