// 1. Köprü: çevre yolunun denizi geçtiği yerde iki kuleli asma köprü. Üstünden hem trafik hem yürüyen geçer.
import { T, Kil, isikMat, ortak, kutu, sil, kure, kalip, cokgen, cubuk, boru, tuval, kar01 } from './kil.js';
import { cevreYolu, KOPRU, yukseklik } from './arazi.js';
import { daire, kutuEngel } from './fizik.js';

const CELIK = '#d3dade', KOYU = '#aab5bc', YARI = 4.75, KABLO = 5.2; // yarı genişlikler (m)

export function kopruYap(sahne, her) {
  const { s0, s1, kot } = KOPRU, L = s1 - s0, uz = cevreYolu.getLength(), k = new Kil(), isik = new Kil(isikMat);
  const yer = (s) => { const p = cevreYolu.getPointAt(s / uz), t = cevreYolu.getTangentAt(s / uz); return { x: p.x, z: p.z, tx: t.x, tz: t.z, y: kot(s), yaw: Math.atan2(t.x, t.z) }; };
  // q noktasından yana a, ileri b metre
  const ote = (q, a, b = 0) => [q.x + a * Math.cos(q.yaw) + b * Math.sin(q.yaw), q.z - a * Math.sin(q.yaw) + b * Math.cos(q.yaw)];

  // ---- tabliye
  const n = Math.round(L / 1.6), d = L / n;
  for (let i = 0; i < n; i++) {
    const s = s0 + (i + 0.5) * d, q = yer(s), eg = -Math.atan2(kot(s + d / 2) - kot(s - d / 2), d), b = d + 0.1;
    const parca = (w, h, a, y, renk, boy = b) => { const [x, z] = ote(q, a); k.ekle(new T.BoxGeometry(w, h, boy).rotateX(eg), renk, [x, q.y + y, z], [0, q.yaw, 0]); };
    parca(YARI * 2, 0.4, 0, -0.26, CELIK); parca(6.4, 0.5, 0, -0.66, KOYU); parca(7.4, 0.05, 0, -0.03, '#4a5259');
    for (const y of [-1, 1]) { parca(0.14, 0.02, y * 3.5, 0.01, '#ffffff'); parca(0.1, 0.07, y * 4.65, 1.02, CELIK); parca(0.05, 0.05, y * 4.65, 0.55, CELIK); parca(0.09, 1.05, y * 4.65, 0.5, KOYU, 0.09); }
    if (i % 3 === 0) parca(0.2, 0.02, 0, 0.01, '#ffffff', 2.2);
    kutuEngel(q.x, q.z, YARI * 2, d + 0.1, q.yaw, q.y, q.y - 0.9);
    for (const y of [-1, 1]) kutuEngel(...ote(q, y * 4.65), 0.1, d, q.yaw, q.y + 1, q.y - 0.4);
    // kıyıya yakın uçlarda dolgu, yan açıklıklarda ayak
    const zem = yukseklik(q.x, q.z), bos = q.y - zem;
    if (zem > 0.3 && bos < 2) { const h = bos + 1.6; parca(YARI * 2 - 0.3, h, 0, -0.4 - h / 2, '#cfc6b3'); }
  }

  // ---- kuleler
  const kz = [33, -25], ks = kz.map((z) => { let en = 1e9, s = 0; for (let i = 0; i <= 400; i++) { const c = s0 + (L * i) / 400, f = Math.abs(yer(c).z - z); if (f < en) { en = f; s = c; } } return s; }), TEPE = 27;
  for (const s of ks) {
    const q = yer(s);
    for (const y of [-1, 1]) {
      const [x, z] = ote(q, y * (KABLO + 0.25)); k.ekle(sil(0.62, 0.92, TEPE + 4, 4).rotateY(Math.PI / 4), CELIK, [x, TEPE / 2 - 2, z], [0, q.yaw, 0]).ekle(kutu(1.3, 0.5, 1.7, 0.1), KOYU, [x, TEPE + 0.1, z], [0, q.yaw, 0]);
      k.ekle(kutu(3, 2.6, 4, 0.15), '#cfc6b3', [x, -0.5, z], [0, q.yaw, 0]); kutuEngel(x, z, 1.15, 1.15, q.yaw, TEPE + 0.35); kutuEngel(x, z, 3, 4, q.yaw, 0.8);
      isik.ekle(kure(0.2, 12), '#ff5a4a', [x, TEPE + 0.6, z]);
    }
    for (const [y, h] of [[TEPE - 1, 1.5], [(TEPE + q.y) / 2 + 1.2, 1.2], [q.y - 1.5, 1.1]]) k.ekle(kutu(KABLO * 2 - 0.2, h, 0.85, 0.06), CELIK, [q.x, y, q.z], [0, q.yaw, 0]);
    kutuEngel(q.x, q.z, KABLO * 2, 0.9, q.yaw, TEPE - 0.25, TEPE - 1.75);
  }
  for (let s = s0 + 6; s < s1 - 4; s += 6) { if (s > ks[0] - 4 && s < ks[1] + 4) continue; const q = yer(s), z0 = yukseklik(q.x, q.z); if (q.y - z0 < 1.6) continue; for (const a of [-2.6, 2.6]) { const [x, z] = ote(q, a), h = q.y - z0 + 0.6; k.ekle(sil(0.4, 0.4, h), '#cfc6b3', [x, q.y - 0.8 - h / 2, z]); daire(x, z, 0.4, q.y - 0.8); } }

  // ---- ana kablolar, askılar, gece ışıkları
  const orta = (ks[0] + ks[1]) / 2, yariA = (ks[1] - ks[0]) / 2, dip = kot(orta) + 1.7, tepe = TEPE + 0.3;
  const kabloY = (s) => (s < ks[0] ? kar01(kot(s0) + 0.4, tepe, (s - s0) / (ks[0] - s0)) : s > ks[1] ? kar01(tepe, kot(s1) + 0.4, (s - ks[1]) / (s1 - ks[1])) : dip + (tepe - dip) * ((s - orta) / yariA) ** 2);
  const lamba = [];
  for (const y of [-1, 1]) {
    const uc = (s) => { const [x, z] = ote(yer(s), y * (s === s0 || s === s1 ? KABLO + 0.5 : KABLO)); return [x, kabloY(s), z]; };
    const duz = (a, b, f) => a.map((v, i) => kar01(v, b[i], f)); // yan açıklıkta kablo gergin ve düz
    const nok = (s) => (s < ks[0] ? duz(uc(s0), uc(ks[0]), (s - s0) / (ks[0] - s0)) : s > ks[1] ? duz(uc(ks[1]), uc(s1), (s - ks[1]) / (s1 - ks[1])) : uc(s));
    for (const [a, b, m] of [[s0, ks[0], 6], [ks[0], ks[1], 30], [ks[1], s1, 6]]) k.ekle(boru(Array.from({ length: m + 1 }, (_, i) => nok(a + ((b - a) * i) / m)), 0.13, m * 2), CELIK);
    for (let i = 1; i < 26; i++) { const s = ks[0] + ((ks[1] - ks[0]) * i) / 26, [x, ust, z] = nok(s), alt = kot(s) - 0.2; k.ekle(new T.BoxGeometry(0.06, ust - alt, 0.06), '#e6eaec', [x, (ust + alt) / 2, z]); }
    for (const s of [s0, s1]) { const q = yer(s), [x, z] = ote(q, y * (KABLO + 0.6)); k.ekle(kutu(1.5, 2.4, 2.6, 0.12), '#cfc6b3', [x, q.y - 0.5, z], [0, q.yaw, 0]); kutuEngel(x, z, 1.5, 2.6, q.yaw, q.y + 0.7); }
    for (let i = 0; i <= 84; i++) { const s = s0 + (L * i) / 84, [x, v, z] = nok(s); lamba.push([x, v + 0.16, z, i / 84]); }
    for (let i = 0; i < 6; i++) { const q = yer(s0 + L * ((i + 0.5 + y * 0.12) / 6)), [x, z] = ote(q, y * 4.4), [u, w] = ote(q, y * 3.2); cubuk(k, [x, q.y, z], [x, q.y + 4, z], 0.06, KOYU); cubuk(k, [x, q.y + 4, z], [u, q.y + 4.25, w], 0.045, KOYU); isik.ekle(kutu(0.5, 0.08, 0.24, 0.02), '#fff0c8', [u, q.y + 4.2, w], [0, q.yaw, 0]); }
  }
  const im = new T.InstancedMesh(kure(0.24, 8), new T.MeshBasicMaterial({ fog: false }), lamba.length), o = new T.Object3D(), c = new T.Color();
  lamba.forEach(([x, y, z], i) => { o.position.set(x, y, z); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c); }); im.frustumCulled = false; sahne.add(im);
  her.push((t) => { const g = ortak.uGece.value; im.visible = g > 0.04; if (!im.visible) return; lamba.forEach((l, i) => { const f = 0.5 + 0.5 * Math.sin(l[3] * 9 - t * 0.9); im.setColorAt(i, c.setHSL(0.62 + f * 0.37, 1, 0.66).multiplyScalar(g * 1.9)); }); im.instanceColor.needsUpdate = true; });

  sahne.add(k.bitir(), isik.bitir(false)); vapurYap(sahne, her);
}

// Şehir hatları vapuru: köprünün açığında tur atar
function vapurYap(sahne, her) {
  const v = new Kil(), gv = new Kil(isikMat), g = new T.Group();
  const govde = (w, l, h, y, renk, yan) => v.ekle(kalip(cokgen([[-w, -l], [w, -l], [w, l * 0.5], [w * 0.6, l * 0.82], [0, l], [-w * 0.6, l * 0.82], [-w, l * 0.5]]), h, 0), renk, [0, y, 0], [-Math.PI / 2, 0, Math.PI], 1, yan);
  govde(2.2, 9, 1.1, -0.4, '#39424a', '#22282d'); govde(2.25, 9.1, 0.5, 0.7, '#c9a36c', '#ffffff');
  v.ekle(kutu(3.9, 1.5, 12.4, 0.12), '#ffffff', [0, 1.9, 0.4]).ekle(kutu(4.3, 0.14, 13.4, 0.04), '#e9e4d6', [0, 2.7, 0.4]).ekle(kutu(3.5, 1.3, 9, 0.12), '#ffffff', [0, 3.4, 0.2]).ekle(kutu(3.9, 0.14, 10, 0.04), '#e9e4d6', [0, 4.1, 0.2]).ekle(kutu(2.3, 1, 1.7, 0.12), '#ffffff', [0, 4.6, -3]);
  v.ekle(sil(0.62, 0.7, 1.7), '#f0b400', [0, 4.95, 0.8]).ekle(sil(0.64, 0.64, 0.4), '#22282d', [0, 5.85, 0.8]).ekle(sil(0.04, 0.04, 2.2, 8), '#8d979e', [0, 5.8, -3]);
  for (const s of [-1, 1]) { for (let i = 0; i < 9; i++) gv.ekle(kutu(0.04, 0.6, 0.8, 0), '#3d5a6b', [s * 1.96, 2, -4.6 + i * 1.25]); for (let i = 0; i < 6; i++) gv.ekle(kutu(0.04, 0.5, 0.8, 0), '#3d5a6b', [s * 1.76, 3.45, -3.1 + i * 1.3]); }
  const kopuk = new T.Mesh(new T.PlaneGeometry(3.4, 11).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: 0.65, map: tuval(64, 256, (x, w, h) => { const d = x.createLinearGradient(0, 0, 0, h); d.addColorStop(0, '#fff'); d.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = d; x.beginPath(); x.moveTo(w * 0.3, 0); x.lineTo(w * 0.7, 0); x.lineTo(w, h); x.lineTo(0, h); x.fill(); }) }));
  kopuk.renderOrder = 2; kopuk.rotation.y = Math.PI; g.add(v.bitir(), gv.bitir(false)); sahne.add(g); g.add(kopuk);
  // gövdenin burnu -z'de kurulu: kıç +z, köpük arkada
  kopuk.rotation.y = 0; kopuk.position.set(0, 0.12, 14);
  her.push((t) => { const a = t * 0.055 + 2.6, x = -158 + Math.cos(a) * 18, z = 4 + Math.sin(a) * 50, dx = -Math.sin(a) * 18, dz = Math.cos(a) * 50; g.position.set(x, 0.1 + Math.sin(t * 1.1) * 0.08, z); g.rotation.set(0, Math.atan2(-dx, -dz), Math.sin(t * 0.8) * 0.015); });
}
