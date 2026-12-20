// Dünyayı kurar: ışık, durakların yerleşimi, levhalar, trafik, gişe, bulutlar, hava akımları, Pascal
import { T, Kil, isikMat, ortak, MOBIL, kutu, sil, koni, kure, kalip, cokgen, cubuk, tuval, pano, sigdir, levhaDoku, YAZI, rastgele, sonum, kar01 } from './kil.js';
import { DURAKLAR, TURLER } from './veri.js';
import { yukseklik, meydanYap, araziYap, denizYap, gokYap, cimYap, agacYap, cevreYolu, yolKotu, MEYDAN, OTOPARK } from './arazi.js';
import { daire, kutuEngel, devrilen } from './fizik.js';
import * as modeller from './modeller.js';
import { kopruYap } from './kopru.js';
import { peyzajYap, lambaYap } from './peyzaj.js';
import { pascalYap } from './karakter.js';

export const AKIMLAR = [[-23, 28], [-42.4, 49.6], [-72, -2], [72, 2], [40, 44], [22, -56], [-96, 46], [104, 14]].map(([x, z]) => ({ x, z, y: yukseklik(x, z), r: 3.6 }));

export function dunyaKur(sahne, olay) {
  const her = [], levhalar = [], isiklar = [], duraklar = [];
  // ---- ışık ve gök
  const R = { gunUst: new T.Color('#4aa3d8'), geceUst: new T.Color('#0a1533'), gunSis: new T.Color('#d3ecef'), geceSis: new T.Color('#2c4470'), gunes: new T.Color('#fff0d2'), ay: new T.Color('#8fabf0') };
  const u = { uUst: { value: R.gunUst.clone() }, uSis: { value: R.gunSis.clone() }, uGunes: { value: new T.Vector3(0.5, 0.6, 0.62).normalize() } };
  sahne.fog = new T.Fog(u.uSis.value, 120, 430);
  const gok = gokYap(u), yari = new T.HemisphereLight('#eef7ff', '#d8cba8', 2.5), dolgu = new T.DirectionalLight('#ffeedd', 0.7), gunes = new T.DirectionalLight('#fff0d2', 2.7), G = MOBIL ? 42 : 72;
  gunes.castShadow = true; gunes.shadow.mapSize.setScalar(MOBIL ? 1024 : 2048); Object.assign(gunes.shadow.camera, { left: -G, right: G, top: G, bottom: -G, near: 10, far: 330 }); gunes.shadow.bias = -0.0006; gunes.shadow.normalBias = 0.06;
  sahne.add(gok, yari, gunes, gunes.target, dolgu, araziYap(), meydanYap(), denizYap(u.uSis), cimYap(), agacYap(daire));

  // ---- duraklar
  const my = yukseklik(MEYDAN.x, MEYDAN.z);
  for (const d of DURAKLAR) {
    const [x, z] = d.konum, taban = yukseklik(x, z), aci = d.bakis ?? Math.atan2(-x, 14 - z), grup = new T.Group(); grup.position.set(x, taban, z); grup.rotation.y = aci; sahne.add(grup); const O = d.olcek || 1, model = new T.Group(); model.scale.setScalar(O); grup.add(model); grup.updateMatrixWorld();
    const c = Math.cos(aci), s = Math.sin(aci), D = (a, b) => [x + a * c + b * s, z - a * s + b * c], yerel = [];
    const o = { grup: model, taban, durak: d, ses: olay.ses, bildir: olay.bildir, levha: (m) => levhalar.push(m.material), her: (f) => yerel.push(f),
      kutu: (a, b, w, h, ust, r = 0, alt = -99) => kutuEngel(...D(a * O, b * O), w * O, h * O, aci + r, taban + ust * O, alt),
      daire: (a, b, r, ust, alt = -99) => daire(...D(a * O, b * O), r * O, taban + ust * O, alt),
      isik: (a, b, e, renk) => { if (MOBIL) return; const p = new T.PointLight(renk, 0, 16, 1.4); p.position.set(a, b, e); model.add(p); isiklar.push(p); } };
    (modeller[d.model] || modeller.kaide)(o);
    // levha
    if (d.levha !== false) {
    const lx = -d.r * 0.62, lz = d.r - 0.5, lv = new Kil(), L = new T.Group(); L.position.set(lx, 0, lz); L.rotation.y = 0.28; const Q = O < 1 ? 0.62 : 1; L.scale.setScalar(Q);
    lv.ekle(kutu(3.7, 1.14, 0.08, 0.03), '#b7bdc0', [0, 2.25, -0.03]); for (const a of [-1.2, 1.2]) lv.ekle(sil(0.05, 0.05, 2.7, 10), '#8d979e', [a, 1.35, -0.1]); L.add(lv.bitir());
    const yz = pano(3.6, 1.05, levhaDoku(d.ad, d.tarih, TURLER[d.tur].renk), true); levhalar.push(yz.material); yz.position.set(0, 2.25, 0.02); L.add(yz); grup.add(L); for (const a of [-1.2, 1.2]) daire(...D(lx + a * Q, lz), 0.1, taban + 3 * Q);
    }
    // iğne
    let ig = new Kil().ekle(kure(0.62, 24), TURLER[d.tur].renk, [0, 1.35, 0]).ekle(koni(0.5, 1.25, 24), TURLER[d.tur].renk, [0, 0.58, 0], [Math.PI, 0, 0]).ekle(kure(0.3, 16), '#ffffff', [0, 1.4, 0.42]).ekle(kure(0.3, 16), '#ffffff', [0, 1.4, -0.42]); ig.mat = isikMat; ig = ig.bitir(false); ig.position.y = d.yuk + 1.2; grup.add(ig);
    const on = D(0, d.r + 1.5);
    duraklar.push({ ...d, x, z, taban, aci, grup, yerel, igne: ig, on: { x: on[0], z: on[1] }, gezildi: false });
  }

  sahne.updateMatrixWorld(true); devrilen.forEach((d) => sahne.attach(d.mesh)); // dubalar serbestçe savrulabilsin

  // ---- isim: MELİH MAVİ
  const H = 3.5, S = 0.14, harf = {
    M: [0.95, [[0, 0], [0.24, 0], [0.24, 0.6], [0.475, 0.24], [0.71, 0.6], [0.71, 0], [0.95, 0], [0.95, 1], [0.73, 1], [0.475, 0.6], [0.22, 1], [0, 1]]], E: [0.62, [[0, 0], [0.62, 0], [0.62, 0.22], [0.24, 0.22], [0.24, 0.39], [0.56, 0.39], [0.56, 0.61], [0.24, 0.61], [0.24, 0.78], [0.62, 0.78], [0.62, 1], [0, 1]]],
    L: [0.6, [[0, 0], [0.6, 0], [0.6, 0.22], [0.24, 0.22], [0.24, 1], [0, 1]]], İ: [0.24, [[0, 0], [0.24, 0], [0.24, 1], [0, 1]]], H: [0.78, [[0, 0], [0.24, 0], [0.24, 0.39], [0.54, 0.39], [0.54, 0], [0.78, 0], [0.78, 1], [0.54, 1], [0.54, 0.61], [0.24, 0.61], [0.24, 1], [0, 1]]],
    A: [0.92, [[0, 0], [0.25, 0], [0.31, 0.18], [0.61, 0.18], [0.67, 0], [0.92, 0], [0.59, 1], [0.33, 1]], [[0.37, 0.38], [0.46, 0.68], [0.55, 0.38]]], V: [0.92, [[0.33, 0], [0.59, 0], [0.92, 1], [0.67, 1], [0.46, 0.34], [0.25, 1], [0, 1]]] };
  const isim = new Kil(), olc = (p) => p.map(([a, b]) => [a * H, b * H]), NZ = -9;
  const kelime = (w, bas) => { let x = bas; for (const h of w) { const [g, dis, ic] = harf[h], q = cokgen(olc(dis)); if (ic) q.holes.push(cokgen(olc(ic))); isim.ekle(kalip(q, 0.95, 0.07), '#ffffff', [x, my + 0.5, NZ - 0.5], [0, 0, 0], 1, '#0d4f9e'); if (h === 'İ') isim.ekle(kalip(cokgen(olc([[0, 1.1], [0.24, 1.1], [0.24, 1.32], [0, 1.32]])), 0.95, 0.07), '#ffffff', [x, my + 0.5, NZ - 0.5], [0, 0, 0], 1, '#d8443c'); kutuEngel(x + (g * H) / 2, NZ, g * H, 1, 0, my + 0.5 + H); x += (g + S) * H; } return x - S * H; };
  const g1 = [0.95, 0.62, 0.6, 0.24, 0.78].reduce((a, b) => a + b + S, -S) * H, b1 = -2.3 - g1, s2 = kelime('MAVİ', 2.3); kelime('MELİH', b1);
  for (const [a, b, t] of [[b1, -2.3, 'Harita mühendisi'], [2.3, s2, 'Tasarımcı']]) { const w = b - a + 0.9, m = (a + b) / 2; isim.ekle(kutu(w, 0.7, 2.4, 0.14), '#f3ead0', [m, my + 0.2, NZ]); kutuEngel(m, NZ, w, 2.4, 0, my + 0.55); const y = pano(w - 0.6, 0.42, tuval(1400, 56, (x, W, h) => { x.fillStyle = '#f3ead0'; x.fillRect(0, 0, W, h); x.fillStyle = '#0d4f9e'; x.font = `700 46px ${YAZI}`; x.textBaseline = 'middle'; x.fillText(t, 4, h / 2 + 4); })); y.position.set(m, my + 0.31, NZ + 1.21); sahne.add(y); }
  sahne.add(isim.bitir());

  // ---- yön levhası, lambalar, zirve
  const es = new Kil(), gl = new Kil(isikMat), dk = { x: -8.5, z: 7.5 }; es.ekle(sil(0.09, 0.11, 4.6), '#8d979e', [dk.x, my + 2.3, dk.z]); daire(dk.x, dk.z, 0.2, my + 4.6);
  [['Mühendislik', TURLER.bilim.renk, -1, 4.1], ['Tasarım', TURLER.sanat.renk, 1, 3.3], ['Zirve', TURLER.genel.renk, 0, 2.5]].forEach(([t, r, yon, y]) => {
    const p = pano(2.9, 0.72, tuval(640, 160, (x, w, h) => { const ok = () => { x.beginPath(); if (yon < 0) { x.moveTo(6, h / 2); x.lineTo(76, 6); x.lineTo(w - 6, 6); x.lineTo(w - 6, h - 6); x.lineTo(76, h - 6); } else if (yon > 0) { x.moveTo(w - 6, h / 2); x.lineTo(w - 76, 6); x.lineTo(6, 6); x.lineTo(6, h - 6); x.lineTo(w - 76, h - 6); } else x.rect(6, 6, w - 12, h - 12); x.closePath(); }; ok(); x.fillStyle = r; x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 10; x.stroke(); x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.textAlign = 'center'; sigdir(x, t, 430, 88, 800); x.fillText(t, w / 2 - yon * 16, h / 2 + 7); if (!yon) { x.beginPath(); x.moveTo(76, 44); x.lineTo(108, 92); x.lineTo(44, 92); x.fill(); x.fillRect(68, 88, 16, 30); } }), true);
    levhalar.push(p.material); p.material.transparent = true; p.material.side = T.DoubleSide; p.position.set(dk.x + yon * 1.1, my + y, dk.z + 0.12); sahne.add(p);
  });
  const lamba = (x, z) => lambaYap(es, gl, x, z);
  for (let i = 0; i < 8; i++) { if (i === 1 || i === 2) continue; /* oda girişi */ const a = (i / 8) * Math.PI * 2 + 0.39; lamba(Math.cos(a) * 13, 12 + Math.sin(a) * 13); }
  [[-26, 14.5], [-33, 17], [-66, 13], [28, 8.5], [52, 10], [74, 17], [52, 50], [2.6, -24], [-3, -40]].forEach(([x, z]) => lamba(x, z));
  { // park levhası
    const c = Math.cos(OTOPARK.aci), s = Math.sin(OTOPARK.aci), x = OTOPARK.x - 2.6 * c - 2.6 * s, z = OTOPARK.z + 2.6 * s - 2.6 * c, y = yukseklik(x, z); es.ekle(sil(0.05, 0.05, 2.5, 10), '#8d979e', [x, y + 1.25, z]); daire(x, z, 0.1, y + 2.5);
    const l = pano(0.85, 0.85, tuval(256, 256, (q, w, h) => { q.fillStyle = '#fff'; q.fillRect(0, 0, w, h); q.fillStyle = '#0d4f9e'; q.fillRect(12, 12, w - 24, h - 24); q.fillStyle = '#fff'; q.font = `800 190px ${YAZI}`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('P', w / 2, h / 2 + 14); }), true); l.material.side = T.DoubleSide; levhalar.push(l.material); l.position.set(x, y + 2.2, z + 0.07); sahne.add(l);
  }
  const zy = yukseklik(0, -91); es.ekle(kutu(1.6, 0.5, 1.6, 0.06), '#cfcac0', [0, zy + 0.2, -92]).ekle(sil(0.34, 0.5, 1.7, 4), '#fbf8f0', [0, zy + 1.25, -92], [0, Math.PI / 4, 0]).ekle(sil(0.07, 0.07, 0.12), '#b98a3c', [0, zy + 2.15, -92]).ekle(sil(0.05, 0.05, 6.4), '#8d979e', [2.2, zy + 3.1, -93]); kutuEngel(0, -92, 1.6, 1.6, 0, zy + 0.45); kutuEngel(0, -92, 0.8, 0.8, 0, zy + 2.1); daire(2.2, -93, 0.12, zy + 6);
  const bayrak = new T.Mesh(new T.PlaneGeometry(2.1, 1.4, 14, 1), new T.MeshLambertMaterial({ color: '#d8443c', side: T.DoubleSide })); bayrak.position.set(3.28, zy + 5.5, -93); sahne.add(bayrak); const bp = bayrak.geometry.attributes.position; her.push((t) => { for (let i = 0; i < bp.count; i++) { const x = bp.getX(i) + 1.05; bp.setZ(i, Math.sin(t * 5 - x * 3) * 0.14 * x); } bp.needsUpdate = true; });

  // ---- gişe
  const uz = cevreYolu.getLength(); let gs = 0, en = 1e9; for (let i = 0; i < 400; i++) { const p = cevreYolu.getPointAt(i / 400), d = Math.hypot(p.x + 62, p.z + 57); if (d < en) { en = d; gs = i / 400; } }
  const gp = cevreYolu.getPointAt(gs), gt = cevreYolu.getTangentAt(gs), ga = Math.atan2(gt.x, gt.z), gy = yukseklik(gp.x, gp.z), gg = new T.Group(); gg.position.set(gp.x, gy, gp.z); gg.rotation.y = ga; sahne.add(gg);
  const gk = new Kil(), gd = (a, b) => [gp.x + a * Math.cos(ga) + b * Math.sin(ga), gp.z - a * Math.sin(ga) + b * Math.cos(ga)]; gk.ekle(kutu(13, 0.7, 6, 0.12), '#fbf8f0', [0, 5.6, 0]).ekle(kutu(13.1, 0.2, 6.1, 0.06), '#f0b400', [0, 5.3, 0]);
  for (const x of [-5.4, 0, 5.4]) { const w = x ? 1.5 : 0.7; gk.ekle(kutu(w + 0.3, 0.6, 6.4, 0.15), '#d7d3c8', [x, -0.02, 0]).ekle(kutu(w, 2.4, 2, 0.1), x ? '#f7f3e6' : '#39424a', [x, 1.4, 0]).ekle(kutu(w + 0.04, 0.8, 1.5, 0.04), '#7fc4dc', [x, 1.9, 0]); for (const z of [-2.5, 2.5]) gk.ekle(sil(0.16, 0.16, 5.4), '#fbf8f0', [x, 2.7, z]); kutuEngel(...gd(x, 0), w + 0.2, 5.6, ga, gy + 2.6); }
  gg.add(gk.bitir()); for (const s of [1, -1]) { const l = pano(6.4, 0.9, tuval(900, 126, (x, w, h) => { x.fillStyle = '#00704a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#fff'; x.lineWidth = 5; x.strokeRect(8, 8, w - 16, h - 16); x.fillStyle = '#fff'; x.font = `800 66px ${YAZI}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Otoyol gişeleri', w / 2, h / 2 + 5); })); l.position.set(0, 6.35, 3.02 * s); if (s < 0) l.rotation.y = Math.PI; gg.add(l); }
  const kol = [-1, 1].map((s) => { const p = new T.Group(); p.position.set(s * 4.55, 1.15, s * 2.4); const k = new Kil(); for (let i = 0; i < 7; i++) k.ekle(kutu(0.58, 0.12, 0.08, 0.02), i % 2 ? '#fff' : '#d8443c', [-s * (0.3 + i * 0.58), 0, 0]); p.add(k.bitir()); gg.add(p); return p; });

  peyzajYap(sahne, her); kopruYap(sahne, her);

  // ---- trafik
  const arabaYap = (renk, tip) => { const k = new Kil(), L = tip ? 5.4 : 3.4; if (tip) k.ekle(kutu(1.9, 2, 3.6, 0.12), '#fbf8f0', [0, 1.6, -0.85]).ekle(kutu(1.8, 1.5, 1.5, 0.2), renk, [0, 1.25, 1.85]).ekle(kutu(1.6, 0.6, 0.1), '#2b3a45', [0, 1.6, 2.58]); else k.ekle(kutu(1.65, 0.6, L, 0.2), renk, [0, 0.68, 0]).ekle(kutu(1.42, 0.6, 1.9, 0.22), '#2b3a45', [0, 1.14, -0.15]).ekle(kutu(1.36, 0.1, 1.5, 0.05), renk, [0, 1.46, -0.15]);
    for (const x of [-0.8, 0.8]) { for (const z of [-L * 0.3, L * 0.3]) k.ekle(sil(0.35, 0.35, 0.26, 16), '#22282d', [x, 0.35, z], [0, 0, Math.PI / 2]).ekle(sil(0.17, 0.17, 0.28, 12), '#c3c9cd', [x, 0.35, z], [0, 0, Math.PI / 2]); } const m = k.bitir(), f = new Kil(isikMat); for (const x of [-0.55, 0.55]) f.ekle(kutu(0.3, 0.14, 0.06, 0.02), '#fff3cf', [x, 0.75, L / 2 + (tip ? -0.06 : 0.01)]).ekle(kutu(0.3, 0.14, 0.06, 0.02), '#ff5a4a', [x, 0.75, -L / 2 + (tip ? 0.04 : -0.01)]); m.add(f.bitir(false)); return m; };
  const arabalar = ['#d8443c', '#2a7fd0', '#f0b400', '#fbf8f0', '#1fa39a', '#7a5cc2', '#e8642c', '#39424a', '#9ccb3c', '#d8443c'].slice(0, MOBIL ? 6 : 10).map((r, i) => { const m = arabaYap(r, i % 4 === 3), e = daire(0, 0, 1.15, 0); sahne.add(m); return { m, e, s: ((i * 0.618) % 1) * uz, y: i % 2 ? 1 : -1, v: 7, hiz: 7 }; });
  const ot = new T.Vector3(), op = new T.Vector3();
  her.push((t, dt, oy) => {
    let ac = [0, 0];
    for (const a of arabalar) {
      let dur = false; const k = a.s / uz; cevreYolu.getPointAt(k, op); cevreYolu.getTangentAt(k, ot).multiplyScalar(a.y); const x = op.x - ot.z * 1.85, z = op.z + ot.x * 1.85, dx = oy.x - x, dz = oy.z - z, ile = dx * ot.x + dz * ot.z, yan = Math.abs(dx * ot.z - dz * ot.x);
      if (ile > 0 && ile < (oy.arac ? 11 : 7) && yan < (oy.arac ? 2.5 : 1.8) && Math.abs(oy.y - a.m.position.y) < 2) dur = true;
      if (oy.park) { const px = oy.park.x - x, pz = oy.park.z - z, pi = px * ot.x + pz * ot.z; if (pi > 0 && pi < 7.5 && Math.abs(px * ot.z - pz * ot.x) < 2.2 && Math.abs(oy.park.y - a.m.position.y) < 2) dur = true; } // yolda bırakılan pickup
      for (const b of arabalar) if (b !== a && b.y === a.y) { const f = (((b.s - a.s) * a.y) % uz + uz) % uz; if (f < 8.5) dur = true; }
      a.hiz = sonum(a.hiz, dur ? 0 : a.v, dur ? 7 : 1.5, dt); a.s = (a.s + a.hiz * a.y * dt + uz) % uz;
      const y = yolKotu(a.s, x, z), on = yolKotu(a.s + a.y * 1.4, x + ot.x * 1.4, z + ot.z * 1.4), ar = yolKotu(a.s - a.y * 1.4, x - ot.x * 1.4, z - ot.z * 1.4); a.m.position.set(x, Math.max(y, (on + ar) / 2) + 0.03, z); a.m.rotation.set(-Math.atan2(on - ar, 2.8), Math.atan2(ot.x, ot.z), 0, 'YXZ'); a.e.x = x; a.e.z = z; a.e.ust = y + 1.5; a.e.alt = y - 0.3;
      if (Math.hypot(x - gp.x, z - gp.z) < 11) ac[a.y > 0 ? 0 : 1] = 1;
    }
    if (oy.arac && Math.hypot(oy.x - gp.x, oy.z - gp.z) < 16) ac = [1, 1];
    kol.forEach((q, i) => { const s = i ? 1 : -1; q.rotation.z = sonum(q.rotation.z, ac[i] ? -s * 1.35 : 0, 5, dt); });
  });

  // ---- bulutlar, martılar
  const r = rastgele(5), bl = new Kil(); [[0, 0, 0, 3], [2.8, -0.3, 0.4, 2.3], [-2.9, -0.4, 0.2, 2.2], [1.2, 1.2, -0.5, 2.1], [-1.3, 0.9, 0.6, 1.9], [4.8, -0.9, 0, 1.4], [-4.7, -1, 0, 1.3]].forEach(([x, y, z, q]) => bl.ekle(kure(q, 14), '#ffffff', [x, y, z], [0, 0, 0], [1, 0.72, 0.9])); const bg = bl.bitir(false);
  const bm = new T.InstancedMesh(bg.geometry, new T.MeshLambertMaterial({ color: '#fff', emissive: '#cfdde4', emissiveIntensity: 0.55 }), 20), bo = new T.Object3D(), bk = [...Array(20)].map(() => ({ x: (r() - 0.5) * 460, y: 48 + r() * 34, z: (r() - 0.5) * 460, s: 0.9 + r() * 1.6, a: r() * 6 })); bm.frustumCulled = false; sahne.add(bm);
  her.push((t) => { bk.forEach((b, i) => { bo.position.set(((b.x + t * 1.3 + 260) % 520) - 260, b.y, b.z); bo.rotation.y = b.a; bo.scale.setScalar(b.s); bo.updateMatrix(); bm.setMatrixAt(i, bo.matrix); }); bm.instanceMatrix.needsUpdate = true; });
  const kg = new T.BufferGeometry(); kg.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0.28, 0, 0, -0.22, 1.25, 0, -0.12], 3)); const km = new T.MeshBasicMaterial({ color: '#ffffff', side: T.DoubleSide }); kg.computeVertexNormals();
  const marti = [...Array(9)].map((_, i) => { const m = new T.Group(), a = new T.Mesh(kg, km), b = new T.Mesh(kg, km); b.scale.x = -1; m.add(a, b); sahne.add(m); return { m, a, b, r: 22 + r() * 34, h: 14 + r() * 14, f: r() * 6, c: i % 2 ? [78, 108] : [-104, 72] }; });
  her.push((t) => marti.forEach((q) => { const a = t * 0.22 + q.f; q.m.position.set(q.c[0] + Math.cos(a) * q.r, q.h + Math.sin(t * 0.6 + q.f) * 1.5, q.c[1] + Math.sin(a) * q.r); q.m.rotation.y = -a; const k = Math.sin(t * 5 + q.f) * 0.45 * (0.5 + 0.5 * Math.sin(t * 0.5 + q.f)) + 0.12; q.a.rotation.z = k; q.b.rotation.z = -k; }));

  // ---- yükselen hava akımları
  const ag = new T.BufferGeometry(), ad = [], ab = []; AKIMLAR.forEach((a) => { for (let i = 0; i < 70; i++) { ad.push(a.x, a.y, a.z); ab.push(r(), r() * 6.28, 0.5 + r() * 0.5); } });
  ag.setAttribute('position', new T.Float32BufferAttribute(ad, 3)); ag.setAttribute('aB', new T.Float32BufferAttribute(ab, 3));
  const ap = new T.Points(ag, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: ortak, vertexShader: 'attribute vec3 aB; uniform float uZaman; varying float vA; void main(){ float f=fract(aB.x+uZaman*.11*aB.z); float a=aB.y+f*9.+uZaman*.5; vec3 p=position+vec3(cos(a)*3.4*aB.z,f*30.,sin(a)*3.4*aB.z); vA=smoothstep(0.,.08,f)*smoothstep(1.,.55,f); vec4 m=viewMatrix*vec4(p,1.); gl_PointSize=min(26.,170./-m.z); gl_Position=projectionMatrix*m; }', fragmentShader: 'varying float vA; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,1.,1.,smoothstep(.5,.2,d)*vA*.75); }' })); ap.frustumCulled = false; ap.renderOrder = 4; sahne.add(ap);
  const hz = new T.Mesh(new T.TorusGeometry(3.5, 0.06, 6, 48).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.8 })), hi = new T.InstancedMesh(hz.geometry, hz.material, AKIMLAR.length * 2); hi.frustumCulled = false; sahne.add(hi);
  her.push((t) => { AKIMLAR.forEach((a, i) => { for (let j = 0; j < 2; j++) { const f = (t * 0.35 + j / 2) % 1; bo.position.set(a.x, a.y + 0.25 + f * 2.4, a.z); bo.rotation.y = 0; bo.scale.setScalar(1 - f * 0.96); bo.updateMatrix(); hi.setMatrixAt(i * 2 + j, bo.matrix); } }); hi.instanceMatrix.needsUpdate = true; });

  // ---- Pascal
  const kamp = duraklar.find((d) => d.id === 'kamp'), pas = pascalYap(), pc = { x: kamp.on.x - 2, z: kamp.on.z, hiz: 0, a: 0, mutlu: 0 }; pas.kok.scale.setScalar(0.98); sahne.add(pas.kok);
  const pascal = { konum: pas.kok.position, sev() { pc.mutlu = 4; olay.ses('hav'); olay.bildir('Pascal seni sevdi'); } };
  her.push((t, dt, oy) => {
    const ko = Math.hypot(oy.x - kamp.x, oy.z - kamp.z) < 26; let hx, hz2; if (ko) { hx = oy.x; hz2 = oy.z; } else { hx = kamp.x + Math.sin(t * 0.11) * 7; hz2 = kamp.z + Math.cos(t * 0.17) * 6; }
    const dx = hx - pc.x, dz = hz2 - pc.z, d = Math.hypot(dx, dz), yak = oy.arac ? 3.9 : 1.9, ist = ko ? (d > yak ? Math.min(8.5, (d - yak + 0.4) * 2.4) : oy.arac && d < 3 ? -9 : 0) : d > 1 ? 1.4 : 0; pc.hiz = sonum(pc.hiz, ist, 6, dt); if (d > 0.1) { pc.x += (dx / d) * pc.hiz * dt; pc.z += (dz / d) * pc.hiz * dt; const h = Math.atan2(dx, dz); pc.a += Math.atan2(Math.sin(h - pc.a), Math.cos(h - pc.a)) * Math.min(1, dt * 8); }
    pc.mutlu = Math.max(0, pc.mutlu - dt); pas.kok.position.set(pc.x, yukseklik(pc.x, pc.z) + (pc.mutlu ? Math.abs(Math.sin(t * 11)) * 0.22 : 0), pc.z); pas.kok.rotation.y = pc.a; pas.guncelle(t, dt, pc.hiz, pc.mutlu > 0 || (ko && d < 3));
  });
  sahne.add(es.bitir(), gl.bitir(false));

  let gen = 1;
  return {
    duraklar, pascal, gunes, vurgu: null, oneCikan: null, // oneCikan: görevde gidilecek durağın id'si; vurgu: iğnesi büyütülecek durak türleri
    uzakGorus(k) { sahne.fog.near = kar01(120, 260, k); sahne.fog.far = kar01(430, 760, k); const g = k > 0.5 ? 2.4 : 1; if (g !== gen) { gen = g; Object.assign(gunes.shadow.camera, { left: -G * g, right: G * g, top: G * g, bottom: -G * g }); gunes.shadow.camera.updateProjectionMatrix(); } },
    guncelle(t, dt, oy, gece, kamera) {
      ortak.uZaman.value = t; ortak.uGece.value = gece;
      u.uUst.value.lerpColors(R.gunUst, R.geceUst, gece); u.uSis.value.lerpColors(R.gunSis, R.geceSis, gece); gunes.color.lerpColors(R.gunes, R.ay, gece); gunes.intensity = kar01(2.5, 0.95, gece); yari.intensity = kar01(2.5, 0.75, gece); dolgu.intensity = kar01(0.7, 0.15, gece); dolgu.position.copy(kamera.position).sub(oy).setY(20); isikMat.color.setScalar(kar01(0.94, 1.5, gece)); levhalar.forEach((m) => m.color.setScalar(kar01(0.96, 0.72, gece))); isiklar.forEach((p) => { p.intensity = gece * 26; }); bm.material.emissiveIntensity = kar01(0.55, 0.06, gece); km.color.setScalar(kar01(1, 0.4, gece));
      const go = oy.golge || oy, q = (2 * G * gen) / 1024, gx = Math.round(go.x / q) * q, gz = Math.round(go.z / q) * q; gunes.target.position.set(gx, oy.y * 0.5, gz); gunes.position.copy(u.uGunes.value).multiplyScalar(150).add(gunes.target.position); gok.position.copy(kamera.position);
      for (const f of her) f(t, dt, oy);
      for (const d of duraklar) { const m = Math.hypot(d.x - kamera.position.x, d.z - kamera.position.z); if (m < 115) for (const f of d.yerel) f(t, dt, oy, oy.hiz || 0); const s = this.vurgu ? (this.vurgu.includes(d.tur) ? 3.2 : 0.5) : d.id === this.oneCikan ? 2.6 : d.gezildi ? 0.6 : 1; d.igne.scale.setScalar(sonum(d.igne.scale.x, s, 4, dt)); d.igne.rotation.y = t * 0.8; d.igne.position.y = d.yuk + 1.2 + Math.sin(t * 1.6 + d.x) * 0.22; }
    },
  };
}
