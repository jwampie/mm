// İHA görevi: kumandayla drone uçur, taş binanın dört köşesinden fotoğraf çek, piste in, fotoğrafları laboratuvara aktar.
// Fotoğraflar temsilîdir: sahne yeniden çizilmez, basit bir izdüşümle tuvale boyanır.
import { T, MOBIL, tuval, pano, sonum, rastgele } from './kil.js';
import { droneYap } from './modeller.js';
import { zemin, carpis } from './fizik.js';
import { cal } from './ses.js';

const $ = (s) => document.querySelector(s), SARI = '#ffb52e', YESIL = '#1f9d62';
const EN = 14, BOY = 8.5, KANAT = 2.8, SACAK = 4.4, MAHYA = 5.55; // taş binanın ölçüleri (modeller.js, ytu)
const KOSE = [[1, 1], [1, -1], [-1, -1], [-1, 1]], YANAL = 2.8, DIKEY = 1.6, HEDEF_Y = 14, MENZIL = 46;

// Temsilî hava fotoğrafı: binanın köşeden görünüşünü tuvale izdüşürür
function fotograf(sx, sz, no) {
  return tuval(480, 320, (x, w, h) => {
    const c = new T.PerspectiveCamera(62, w / h, 0.1, 200), v = new T.Vector3(), r = rastgele(no + 3); c.position.set(sx * 19, 17, sz * 14); c.lookAt(0, 0, 0); c.updateMatrixWorld();
    const iz = (q) => { v.set(...q).project(c); return [(v.x * 0.5 + 0.5) * w, (0.5 - v.y * 0.5) * h]; }, uzak = (q) => Math.hypot(q[0] - c.position.x, q[1] - 17, q[2] - c.position.z);
    const ciz = (n, renk) => { x.fillStyle = renk; x.beginPath(); n.map(iz).forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](a, b)); x.closePath(); x.fill(); };
    x.fillStyle = '#82b368'; x.fillRect(0, 0, w, h);
    const A = EN - KANAT, B = BOY - KANAT, M = KANAT / 2, dort = (a, b, y) => [[-a, y, -b], [a, y, -b], [a, y, b], [-a, y, b]];
    ciz(dort(EN + 1.2, BOY + 1.2, 0), '#c9c8bd'); ciz(dort(A, B, 0), '#86bd62'); ciz(dort(A, 0.5, 0), '#ece6d6'); ciz(dort(0.5, B, 0), '#ece6d6'); ciz(dort(2.4, 1.8, 0), '#ece6d6');
    const yuz = [], halka = (a0, b0, y0, a1, b1, y1, renk) => { const p = dort(a0, b0, y0), q = dort(a1, b1, y1); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; yuz.push([[p[i], p[j], q[j], q[i]], renk[i % 2]]); } };
    halka(EN, BOY, 0, EN, BOY, SACAK, ['#c9cac5', '#aeb1ac']); halka(A, B, 0, A, B, SACAK, ['#b9bbb6', '#d2d3ce']); halka(EN + 0.3, BOY + 0.3, SACAK, EN - M, BOY - M, MAHYA, ['#c0492e', '#a63b24']); halka(A - 0.3, B - 0.3, SACAK, EN - M, BOY - M, MAHYA, ['#a63b24', '#c0492e']);
    const ort = (n) => n.reduce((a, q) => a + uzak(q), 0) / 4; yuz.sort((a, b) => ort(b[0]) - ort(a[0])).forEach(([n, renk]) => ciz(n, renk));
    for (let i = 0; i < 12; i++) { const a = r() * 6.28, [u, e] = iz([Math.cos(a) * (19 + r() * 9), 1.5, Math.sin(a) * (14 + r() * 9)]); x.fillStyle = i % 2 ? '#4f8f54' : '#5fa25c'; x.beginPath(); x.arc(u, e, 9 + r() * 8, 0, 7); x.fill(); }
    x.strokeStyle = '#fff'; x.lineWidth = 12; x.strokeRect(6, 6, w - 12, h - 12);
  });
}

// Taş binanın nokta bulutu: yüzeylere serpilen, yükseklikle renklenen noktalar (halı sahadakiyle aynı dil)
function bulutYap() {
  const n = MOBIL ? 4500 : 9000, r = rastgele(11), poz = new Float32Array(n * 3), renk = new Float32Array(n * 3), c = new T.Color(), A = EN - KANAT, B = BOY - KANAT, e = KANAT / 2;
  const cevre = (a, b) => { let u = r() * 4 * (a + b); if (u < 2 * a) return [u - a, b]; u -= 2 * a; if (u < 2 * a) return [u - a, -b]; u -= 2 * a; return u < 2 * b ? [a, u - b] : [-a, u - 3 * b]; };
  for (let i = 0; i < n; i++) {
    const s = r(); let x, y, z;
    if (s < 0.42) { const q = r() * 2 - 1; [x, z] = cevre(EN - e + q * e, BOY - e + q * e); y = MAHYA - Math.abs(q) * (MAHYA - SACAK); } // çatı
    else if (s < 0.78) { // dış ve iç duvarlar; pencere boşlukları açık kalır
      [x, z] = s < 0.66 ? cevre(EN, BOY) : cevre(A, B); y = r() * SACAK; const kat = (y > 2.55 && y < 3.95) || (y > 0.75 && y < 1.8); if (kat && (Math.abs(x) + Math.abs(z)) % 1.42 < 0.6) y = y > 2.2 ? 2.5 : 0.7; if (z > 0 && Math.abs(x) < 1.5 && y < 3.2) y = 3.3;
    } else if (s < 0.93) { x = (r() * 2 - 1) * A; z = (r() * 2 - 1) * B; y = r() * 0.12; } // ortabahçe
    else { const a = r() * 6.28, q = r() * 0.8; x = [-8.6, 8.6, -3.2, 3.4][i % 4] + Math.cos(a) * q; z = [2.9, -2.3, -4.2, 4.2][i % 4] + Math.sin(a) * q; y = 1.2 + r() * 1.1; } // çamlar
    if (z < -B && Math.abs(x) < 1.6) x += x < 0 ? -1.7 : 1.7; // arka kanattaki açıklık
    poz.set([x + (r() - 0.5) * 0.08, y, z + (r() - 0.5) * 0.08], i * 3); c.setHSL(0.6 - Math.min(1, y / MAHYA) * 0.58, 0.85, 0.56); c.toArray(renk, i * 3);
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(poz, 3)); g.setAttribute('color', new T.BufferAttribute(renk, 3)); g.setDrawRange(0, 0);
  const b = new T.Points(g, new T.PointsMaterial({ size: 0.058, vertexColors: true })); b.scale.setScalar(0.19); b.adet = n; return b;
}

export function gorevYap({ sahne, dunya, kar, p, o, K, tus, kolG, bildir, istem, odakla }) {
  const { duraklar } = dunya, bul = (id) => duraklar.find((d) => d.id === id), okul = bul('ytu'), iha = bul('iha'), lab = bul('lab');
  const s = { asama: '', cekilen: 0, konum: new T.Vector3() }, hiz = new T.Vector3(), D = droneYap(); D.kok.scale.setScalar(0.62); D.kok.visible = false; sahne.add(D.kok);
  const c = Math.cos(okul.aci), q = Math.sin(okul.aci), PIST_Y = iha.taban + 0.28 * 0.55, pist = { x: iha.x, z: iha.z };
  let kalkis = 0, ekran = null, gosteri = null, sonYazi = '', yukari = false, asagi = false, icinde = -1;

  // ---- hedef noktaları: havada halka ve yere inen ince ışık
  const halka = new T.TorusGeometry(2.1, 0.11, 8, 44).rotateX(Math.PI / 2), direk = new T.CylinderGeometry(0.06, 0.06, HEDEF_Y, 6).translate(0, -HEDEF_Y / 2, 0);
  const hedef = KOSE.map(([a, b]) => {
    const u = a * (EN + 3.5), v = b * (BOY + 3.5), x = okul.x + u * c + v * q, y = okul.taban + HEDEF_Y, z = okul.z - u * q + v * c, g = new T.Group();
    const mat = new T.MeshBasicMaterial({ color: SARI, fog: false }), h = new T.Mesh(halka, mat); g.add(h, new T.Mesh(direk, new T.MeshBasicMaterial({ color: SARI, transparent: true, opacity: 0.4, depthWrite: false }))); g.position.set(x, y, z); g.visible = false; sahne.add(g);
    return { g, h, mat, x, y, z, tamam: false };
  });
  const inis = new T.Mesh(new T.RingGeometry(1.75, 2.15, 44).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: SARI, transparent: true, depthWrite: false })); inis.position.set(pist.x, PIST_Y + 0.06, pist.z); inis.visible = false; sahne.add(inis);

  // ---- durum çubuğu
  const kutu = $('#gorev'), noktalar = [...kutu.querySelectorAll('.noktalar i')], ok = kutu.querySelector('.ok');
  const yaz = (b, m) => { if (b + m === sonYazi) return; sonYazi = b + m; kutu.querySelector('b').textContent = b; kutu.querySelector('p').textContent = m; };
  const okYon = (h, n) => { ok.style.transform = `rotate(${(K.yaw + Math.PI - Math.atan2(h.x - n.x, h.z - n.z)).toFixed(2)}rad)`; };
  const ucusModu = (ac) => { document.body.classList.toggle('gorevde', ac); $('#zipla').textContent = ac ? 'Yüksel' : 'Zıpla'; $('#istem kbd').textContent = ac ? 'F' : 'E'; istem(''); yukari = asagi = false; icinde = -1; tus.clear(); $('#tuslar').classList.toggle('gitti', !ac); kar.kumanda(ac); iha.igne.visible = !ac; };
  const dronePark = () => { D.kok.visible = false; iha.drone.visible = true; };

  function basla() {
    s.asama = 'cek'; s.cekilen = 0; hedef.forEach((h) => { h.tamam = false; h.g.visible = true; }); noktalar.forEach((n) => n.classList.remove('dolu')); ekran?.sil(); ekran = gosteri = null; dunya.oneCikan = null; inis.visible = false;
    iha.drone.visible = false; D.kok.visible = true; s.konum.set(pist.x, PIST_Y + 0.4, pist.z); hiz.set(0, 0, 0); kalkis = 0.9; ucusModu(true); kutu.hidden = false;
    odakla(Math.atan2(okul.x - pist.x, okul.z - pist.z) + Math.PI, 0.32, 8.5); cal('kanat');
  }
  function bitir(iptal) {
    ucusModu(false); hedef.forEach((h) => { h.g.visible = false; }); inis.visible = false; odakla(o.aci + Math.PI, 0.24, 7.5);
    if (iptal) { s.asama = ''; kutu.hidden = true; return dronePark(); }
    s.asama = 'lab'; dunya.oneCikan = 'lab'; cal('bitti'); bildir('Görev tamam. Şimdi eve dön, fotoğrafları laboratuvardaki bilgisayara at.', 7000);
  }
  function cek() {
    if (s.asama !== 'cek' || icinde < 0) return; const h = hedef[icinde]; h.tamam = true; h.g.visible = false; noktalar[s.cekilen++].classList.add('dolu'); cal('deklansor'); icinde = -1; istem('');
    const f = $('#flas'); f.classList.remove('yan'); void f.offsetWidth; f.classList.add('yan'); $('#tuslar').classList.add('gitti');
    if (s.cekilen === hedef.length) { s.asama = 'in'; inis.visible = true; }
  }

  // ---- laboratuvar: dört fotoğraf ve dönen nokta bulutu
  function aktar() {
    s.asama = 'islendi'; kutu.hidden = true; dunya.oneCikan = null; dronePark(); istem('');
    const g = new T.Group(), BX = -0.4, BZ = 1.1; let z = 0, basladi = false;
    const foto = KOSE.map(([a, b], i) => { const m = pano(1.62, 1.08, fotograf(a, b, i), true); m.material.side = T.DoubleSide; m.position.set(-2.95 + i * 1.8, 3.2, -2.55); m.scale.setScalar(0.001); g.add(m); return m; });
    const bulut = bulutYap(), cember = new T.Mesh(new T.RingGeometry(2.9, 3.03, 60).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#3fd0ff', transparent: true, opacity: 0, depthWrite: false })); bulut.position.set(BX, 1.35, BZ); cember.position.set(BX, 0.4, BZ); g.add(bulut, cember); lab.grup.add(g);
    ekran = {
      guncelle(dt) {
        z += dt; if (z > 11 || kolG.x || kolG.y || ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].some((k) => tus.has(k))) gosteri = null; foto.forEach((m, i) => { const t0 = 0.3 + i * 0.7; m.scale.setScalar(Math.max(0.001, T.MathUtils.smootherstep(z, t0, t0 + 0.5))); if (z > t0 && !m.acildi) { m.acildi = true; cal('deklansor'); } });
        const k = T.MathUtils.smoothstep(z, 3.4, 7.4); bulut.geometry.setDrawRange(0, Math.floor(bulut.adet * k * k)); bulut.rotation.y += dt * 0.45; cember.material.opacity = k * 0.8; if (k > 0 && !basladi) { basladi = true; cal('katman'); bildir('Dört fotoğraftan taş binanın nokta bulutu üretiliyor', 3600); }
      },
      sil() { lab.grup.remove(g); g.traverse((m) => { m.geometry?.dispose(); m.material?.map?.dispose(); m.material?.dispose(); }); },
    };
    gosteri = new T.Vector3(BX, 0.9, BZ - 0.6).applyAxisAngle(new T.Vector3(0, 1, 0), lab.aci).add(new T.Vector3(lab.x, lab.taban, lab.z)); odakla(lab.aci, 0.22, 8); // kamera bir süre gösteriye bakar, yürüyünce bırakır
  }

  const al = $('#alcal'); al.addEventListener('pointerdown', (e) => { e.preventDefault(); al.setPointerCapture(e.pointerId); asagi = true; }); for (const n of ['pointerup', 'pointercancel']) al.addEventListener(n, () => { asagi = false; });
  const bas = (...a) => (a.some((k) => tus.has(k)) ? 1 : 0);

  function uc(t, dt, kilit) {
    let ix = 0, iz = 0, iy = 0;
    if (!kilit) { ix = bas('KeyD', 'ArrowRight') - bas('KeyA', 'ArrowLeft') + kolG.x; iz = bas('KeyW', 'ArrowUp') - bas('KeyS', 'ArrowDown') - kolG.y; iy = (bas('Space') || yukari ? 1 : 0) - (bas('Shift') || asagi ? 1 : 0); const d = bas('KeyQ') - bas('KeyE'); if (d) { K.hy += d * dt * 1.7; K.elle = 1; } }
    const m = Math.hypot(ix, iz), n = s.konum; if (m > 1) { ix /= m; iz /= m; } kalkis -= dt; if (kalkis > 0) iy = 1;
    const a = K.yaw + Math.PI, sn = Math.sin(a), cs = Math.cos(a), H = 11; hiz.x = sonum(hiz.x, (sn * iz - cs * ix) * H, 3.2, dt); hiz.z = sonum(hiz.z, (cs * iz + sn * ix) * H, 3.2, dt); hiz.y = sonum(hiz.y, iy * 5.5, 4, dt); n.addScaledVector(hiz, dt); carpis(n, 0.6, 0.4);
    const dx = n.x - okul.x, dz = n.z - okul.z, L = Math.hypot(dx, dz); if (L > MENZIL) { n.x = okul.x + (dx / L) * MENZIL; n.z = okul.z + (dz / L) * MENZIL; }
    const yer = zemin(n.x, n.z, n.y) + 0.36; if (n.y <= yer) { n.y = yer; hiz.y = Math.max(0, hiz.y); } n.y = Math.min(n.y, okul.taban + 28);
    const il = hiz.x * sn + hiz.z * cs, ya = -hiz.x * cs + hiz.z * sn, r = D.kok.rotation; D.kok.position.set(n.x, n.y + Math.sin(t * 2.3) * 0.04, n.z); r.set(sonum(r.x, il * 0.032, 8, dt), a, sonum(r.z, ya * 0.032, 8, dt), 'YXZ'); D.pervane(dt, 1);
    const f = Math.atan2(n.x - p.x, n.z - p.z) - o.aci; o.aci += Math.atan2(Math.sin(f), Math.cos(f)) * Math.min(1, dt * 1.6); // pilot olduğu yerde drone'a döner
    if (s.asama === 'cek') {
      let en = 1e9, e = 0; hedef.forEach((h, i) => { if (h.tamam) return; const u = Math.hypot(h.x - n.x, h.z - n.z); if (u < en) { en = u; e = i; } h.h.scale.setScalar(1 + Math.sin(t * 3 + i) * 0.05); });
      const h = hedef[e], dy = h.y - n.y, yakin = en < YANAL, tam = yakin && Math.abs(dy) < DIKEY; hedef.forEach((v, i) => v.mat.color.set(i === e && tam ? YESIL : SARI)); if (tam !== icinde >= 0) istem(tam ? 'Fotoğraf çek' : '', YESIL); icinde = tam ? e : -1;
      okYon(h, n); yaz(tam ? 'Hazır, fotoğrafı çek' : yakin ? (dy > 0 ? `${Math.ceil(dy)} m yüksel` : `${Math.ceil(-dy)} m alçal`) : `Sıradaki köşe ${Math.round(en)} m`, `Yükseklik ${Math.max(0, Math.round(n.y - okul.taban))}/${HEDEF_Y} m`);
    } else {
      const u = Math.hypot(pist.x - n.x, pist.z - n.z), ust = u < 1.9; inis.material.opacity = 0.6 + Math.sin(t * 4) * 0.35; inis.material.color.set(ust ? YESIL : SARI); okYon(pist, n); yaz('Karakterin yanındaki piste in', ust ? 'Pistin üstündesin, alçal' : `${Math.round(u)} m`);
      if (ust && n.y < PIST_Y + 0.75) bitir(false);
    }
  }

  return {
    s, hedef, basla, cek, aktar, yuksel(v) { yukari = v; },
    iptal() { if (s.asama === 'cek' || s.asama === 'in') bitir(true); else if (s.asama === 'lab') { s.asama = ''; kutu.hidden = true; dunya.oneCikan = null; dronePark(); } },
    get gosteri() { return gosteri; },
    get ucuyor() { return s.asama === 'cek' || s.asama === 'in'; },
    get noktalar() { return s.asama === 'cek' ? hedef.filter((h) => !h.tamam) : s.asama === 'in' ? [pist] : null; },
    guncelle(t, dt, kilit) {
      ekran?.guncelle(dt); if (this.ucuyor) return uc(t, dt, kilit); if (s.asama !== 'lab') return;
      const L = Math.hypot(lab.x - p.x, lab.z - p.z), k = D.kok; okYon(lab, p); yaz('Fotoğrafları laboratuvara götür', L < 11 ? 'Bilgisayara atabilirsin' : `${Math.round(L)} m`); // drone pistte bekler
      k.position.y = sonum(k.position.y, PIST_Y + 0.36, 8, dt); k.rotation.x = sonum(k.rotation.x, 0, 8, dt); k.rotation.z = sonum(k.rotation.z, 0, 8, dt);
    },
  };
}
