// Karakter (mavi kapüşonlu Melih), harita kanadı ve Pascal
import { T, Kil, kutu, sil, koni, kure, yarimKure, kapsul, simit, tuval, sonum, cubuk } from './kil.js';
import { DUNYA } from './cografya.js';

export function karakterYap() {
  const kok = new T.Group(), govde = new T.Group(); kok.add(govde);
  const TEN = '#f6c9a8', MAVI = '#7fb3d8', KOYU = '#699fc6', SAC = '#6b432b', PAN = '#2a2f35', BEYAZ = '#fbfaf6';
  const g = new Kil();
  g.ekle(kapsul(0.23, 0.26, 18), MAVI, [0, 0.92, 0], [0, 0, 0], [1.08, 1, 0.82]).ekle(sil(0.245, 0.235, 0.1, 20), KOYU, [0, 0.72, 0], [0, 0, 0], [1.02, 1, 0.8]);
  g.ekle(kutu(0.3, 0.14, 0.1, 0.05), KOYU, [0, 0.84, 0.165]).ekle(simit(0.145, 0.065, 20), MAVI, [0, 1.19, -0.01], [Math.PI / 2 - 0.12, 0, 0]).ekle(kure(0.17, 14), KOYU, [0, 1.12, -0.17], [0, 0, 0], [1.05, 0.85, 0.6]);
  for (const x of [-0.05, 0.05]) g.ekle(sil(0.009, 0.009, 0.15, 6), BEYAZ, [x, 1.06, 0.2], [0.1, 0, 0]);
  govde.add(g.bitir());

  const bas = new T.Group(); bas.position.y = 1.24; const b = new Kil();
  b.ekle(sil(0.08, 0.09, 0.12), TEN, [0, 0, 0]).ekle(kure(0.265, 28), TEN, [0, 0.24, 0], [0, 0, 0], [1, 1.03, 0.97]);
  for (const x of [-1, 1]) b.ekle(kure(0.055, 12), TEN, [x * 0.262, 0.22, 0], [0, 0, 0], [0.6, 1, 0.9]).ekle(kure(0.03, 12), '#2c211b', [x * 0.095, 0.23, 0.243], [0, 0, 0], [0.8, 1.25, 0.5]).ekle(kutu(0.07, 0.016, 0.02, 0.005), SAC, [x * 0.095, 0.305, 0.24], [0, 0, x * -0.12]);
  b.ekle(kure(0.026, 10), '#eeb592', [0, 0.18, 0.256]).ekle(simit(0.042, 0.009, 12, Math.PI), '#b9694f', [0, 0.125, 0.236], [0, 0, Math.PI]);
  b.ekle(yarimKure(0.288, 1.75, 28), SAC, [0, 0.262, -0.022], [-0.42, 0, 0]);
  [[-0.17, 0.4, 0.17, 0.12, 0.5], [-0.05, 0.435, 0.2, 0.13, 0.7], [0.08, 0.42, 0.2, 0.12, 0.8], [0.18, 0.38, 0.15, 0.1, 1], [0.02, 0.5, 0.06, 0.16, 0.4], [0.21, 0.34, 0.02, 0.1, 0.2], [-0.21, 0.35, 0.02, 0.1, -0.2], [0, 0.4, -0.18, 0.17, 0]].forEach(([x, y, z, r, a]) => b.ekle(kure(r, 14), SAC, [x, y, z], [0.3, 0, a], [1.25, 0.62, 1]));
  bas.add(b.bitir()); govde.add(bas);

  const uzuv = (x, y, ciz) => { const u = new T.Group(); u.position.set(x, y, 0); const k = new Kil(); ciz(k); u.add(k.bitir()); govde.add(u); return u; };
  const kol = (s) => uzuv(s * 0.25, 1.1, (k) => k.ekle(kapsul(0.083, 0.3, 14), MAVI, [s * 0.015, -0.17, 0]).ekle(sil(0.074, 0.074, 0.06), KOYU, [s * 0.015, -0.39, 0]).ekle(kure(0.07, 12), TEN, [s * 0.015, -0.455, 0.01]));
  const bacak = (s) => uzuv(s * 0.115, 0.68, (k) => k.ekle(kapsul(0.1, 0.4, 14), PAN, [0, -0.25, 0]).ekle(sil(0.088, 0.08, 0.07), '#1d2125', [0, -0.52, 0]).ekle(kutu(0.18, 0.12, 0.33, 0.055), BEYAZ, [0, -0.6, 0.055]).ekle(kutu(0.19, 0.04, 0.35, 0.02), '#dcd9d0', [0, -0.655, 0.055]));
  const solK = kol(1), sagK = kol(-1), solB = bacak(1), sagB = bacak(-1);
  // drone kumandası: iki elle göğüs hizasında tutulur
  const kumanda = new T.Group(); {
    const k = new Kil(); k.ekle(kutu(0.34, 0.06, 0.2, 0.03), '#2b3137').ekle(kutu(0.2, 0.15, 0.02, 0.01), '#20262b', [0, 0.1, 0.08], [0.45, 0, 0]).ekle(kutu(0.17, 0.12, 0.012, 0), '#7fd1ff', [0, 0.103, 0.069], [0.45, 0, 0]);
    for (const x of [-1, 1]) { k.ekle(sil(0.012, 0.012, 0.05, 8), '#8d979e', [x * 0.1, 0.05, -0.03]).ekle(kure(0.02, 8), '#e8642c', [x * 0.1, 0.08, -0.03]); cubuk(k, [x * 0.14, 0.02, 0.09], [x * 0.17, 0.2, 0.14], 0.009, '#39424a'); }
    kumanda.add(k.bitir()); kumanda.position.set(0, 0.91, 0.43); kumanda.visible = false; govde.add(kumanda);
  }

  // ---- katlanır harita kanadı
  const W = 4.4, D = 1.9, PN = 6, harita = tuval(1024, 440, (x, w, h) => {
    x.fillStyle = '#8fc7ea'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 2; for (let i = 1; i < 18; i++) { x.beginPath(); x.moveTo((i * w) / 18, 0); x.lineTo((i * w) / 18, h); x.stroke(); } for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo(0, (i * h) / 8); x.lineTo(w, (i * h) / 8); x.stroke(); }
    x.fillStyle = '#fffdf5'; for (const p of DUNYA) { x.beginPath(); for (let i = 0; i < p.length; i += 2) x[i ? 'lineTo' : 'moveTo'](((p[i] + 180) / 360) * w, ((82 - p[i + 1]) / 145) * h); x.fill(); }
    x.strokeStyle = '#fffdf5'; x.lineWidth = 26; x.strokeRect(0, 0, w, h); x.fillStyle = '#d8443c'; x.beginPath(); x.arc(((29 + 180) / 360) * w, ((82 - 41) / 145) * h, 10, 0, 7); x.fill();
  });
  const kanat = new T.Group(), pg = [], mat = new T.MeshStandardMaterial({ map: harita, side: T.DoubleSide, roughness: 0.9 });
  const y = (u) => 0.75 - Math.pow(u * 2 - 1, 2) * 0.62;
  for (let i = 0; i < PN; i++) {
    const u0 = i / PN, u1 = (i + 1) / PN, kat = (n) => (n % 2 ? 0.11 : -0.04), a = [(u0 - 0.5) * W, y(u0) + kat(i)], c = [(u1 - 0.5) * W, y(u1) + kat(i + 1)];
    const ge = new T.BufferGeometry(); ge.setAttribute('position', new T.Float32BufferAttribute([a[0], a[1], -D / 2, c[0], c[1], -D / 2, c[0], c[1] + 0.06, D / 2, a[0], a[1], -D / 2, c[0], c[1] + 0.06, D / 2, a[0], a[1] + 0.06, D / 2], 3));
    ge.setAttribute('uv', new T.Float32BufferAttribute([u0, 0, u1, 0, u1, 1, u0, 0, u1, 1, u0, 1], 2)); ge.computeVertexNormals(); pg.push(ge);
  }
  const bez = new T.Mesh(T.mergeGeometries(pg), mat); bez.castShadow = true; kanat.add(bez);
  const ip = new Kil(); for (const x of [-1, 1]) for (const z of [-0.75, 0.75]) cubuk(ip, [x * 0.26, -0.72, 0.02], [x * 1.45, 0.42, z], 0.012, '#39424a'); ip.ekle(sil(0.02, 0.02, 0.66, 8), '#39424a', [0, -0.72, 0.02], [0, 0, Math.PI / 2]); kanat.add(ip.bitir());
  kanat.position.y = 2.32; kanat.scale.setScalar(0.001); kok.add(kanat);

  const s = { f: 0, kanat: 0, yat: 0 };
  return {
    kok, kafa: bas, kumanda(v) { kumanda.visible = v; },
    // d: { hiz, yerde, suzul, dikey, donus }
    guncelle(t, dt, d) {
      s.f += dt * (5 + d.hiz * 0.92); const yur = Math.min(1, d.hiz / 4), kos = Math.min(1, Math.max(0, (d.hiz - 7) / 4));
      s.kanat = sonum(s.kanat, d.suzul ? 1 : 0, d.suzul ? 9 : 14, dt); kanat.visible = s.kanat > 0.02; kanat.scale.set(s.kanat, Math.max(0.001, s.kanat), Math.max(0.001, 0.3 + s.kanat * 0.7)); kanat.rotation.z = Math.sin(t * 2.1) * 0.03;
      s.yat = sonum(s.yat, T.MathUtils.clamp(d.donus * 0.22, -0.5, 0.5), 6, dt);
      const k = s.kanat, A = Math.sin(s.f) * yur * (0.75 + kos * 0.35), hed = (g, x, z, h = 14) => { g.rotation.x = sonum(g.rotation.x, x, h, dt); g.rotation.z = sonum(g.rotation.z, z, h, dt); };
      if (kumanda.visible) { hed(solK, -1.08, -0.2); hed(sagK, -1.08, 0.2); hed(solB, 0, 0.03); hed(sagB, 0, -0.03); }
      else if (d.suzul) { hed(solK, -3.02, 0.12); hed(sagK, -3.02, -0.12); const q = Math.sin(t * 3) * 0.12; hed(solB, 0.5 + q, 0.05, 6); hed(sagB, 0.72 - q, -0.05, 6); }
      else if (!d.yerde) { hed(solK, -0.7, 0.9); hed(sagK, -0.7, -0.9); hed(solB, -0.6, 0); hed(sagB, 0.4, 0); }
      else { hed(solK, -A * 0.9, 0.1 + kos * 0.12, 22); hed(sagK, A * 0.9, -0.1 - kos * 0.12, 22); hed(solB, A, 0, 22); hed(sagB, -A, 0, 22); }
      govde.position.y = d.yerde ? Math.abs(Math.cos(s.f)) * 0.05 * yur : 0; kok.rotation.z = s.yat * (d.suzul ? 1 : 0.25);
      govde.rotation.x = sonum(govde.rotation.x, d.suzul ? 0.28 : kos * 0.16 + yur * 0.05, 8, dt); bas.rotation.x = -govde.rotation.x * 0.6 + (d.hiz < 0.3 ? Math.sin(t * 1.3) * 0.02 : 0);
      govde.scale.y = 1 + (d.hiz < 0.3 && d.yerde ? Math.sin(t * 2) * 0.006 : 0);
    },
  };
}

// ------------------------------------------------------------ Pascal: siyah pug
export function pascalYap() {
  const kok = new T.Group(), g = new Kil(), S = '#2c2b2f', M = '#17161a';
  g.ekle(kapsul(0.2, 0.3, 16), S, [0, 0.4, 0], [Math.PI / 2, 0, 0], [1, 1, 1.02]).ekle(kure(0.21), S, [0, 0.44, 0.2]).ekle(simit(0.17, 0.028, 20), '#d8443c', [0, 0.52, 0.28], [0.5, 0, 0]).ekle(kure(0.035, 8), '#f0b400', [0, 0.4, 0.42]); kok.add(g.bitir());
  const bas = new T.Group(); bas.position.set(0, 0.64, 0.36); const b = new Kil(); b.ekle(kure(0.2, 20), S, [0, 0, 0], [0, 0, 0], [1.05, 0.95, 0.95]).ekle(kure(0.11, 14), M, [0, -0.05, 0.15], [0, 0, 0], [1.1, 0.8, 0.8]).ekle(kure(0.03, 8), '#000', [0, 0.0, 0.24]).ekle(kutu(0.05, 0.02, 0.07, 0.01), '#f08a92', [0, -0.13, 0.22], [0.5, 0, 0]);
  for (const x of [-1, 1]) b.ekle(kure(0.048, 12), '#0c0b0d', [x * 0.1, 0.035, 0.165]).ekle(kure(0.014, 6), '#fff', [x * 0.09, 0.055, 0.208]).ekle(koni(0.075, 0.14, 4), M, [x * 0.16, 0.13, 0.04], [0.9, 0, x * -0.9], [1, 1, 0.5]); bas.add(b.bitir()); kok.add(bas);
  const kuy = new T.Group(); kuy.position.set(0, 0.55, -0.32); kuy.add(new Kil().ekle(simit(0.07, 0.032, 14, 5), M, [0, 0.06, 0], [0, Math.PI / 2, 0]).bitir()); kok.add(kuy);
  const ay = [[-0.12, 0.2], [0.12, 0.2], [-0.12, -0.2], [0.12, -0.2]].map(([x, z]) => { const a = new T.Group(); a.position.set(x, 0.32, z); a.add(new Kil().ekle(kapsul(0.052, 0.18), S, [0, -0.15, 0]).ekle(kure(0.062, 10), M, [0, -0.26, 0.02]).bitir()); kok.add(a); return a; });
  let f = 0; return { kok, guncelle(t, dt, hiz, mutlu) { f += dt * (4 + hiz * 2.4); const y = Math.min(1, hiz / 2); ay.forEach((a, i) => { a.rotation.x = Math.sin(f + (i % 3 ? Math.PI : 0)) * 0.7 * y; }); kuy.rotation.y = Math.sin(t * (mutlu ? 19 : 7)) * (mutlu ? 0.8 : 0.35); bas.rotation.z = Math.sin(t * 0.9) * 0.1; kok.children[0].position.y = Math.abs(Math.sin(f)) * 0.04 * y; } };
}
