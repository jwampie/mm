// Pickup: modeli, oyuncak araba hissinde sürüşü, toz, devrilen dubalar.
// Yön kuralı oyuncuyla aynı: aci = 0 iken burun +z'ye bakar; sağ taraf (-cos, sin).
import { T, Kil, isikMat, camMat, ortak, MOBIL, kutu, sil, cubuk, kalip, tuval, pano, sonum, kar01, YAZI } from './kil.js';
import { yukseklik, yuzey, biyom, karisim, OTOPARK } from './arazi.js';
import { DURAKLAR } from './veri.js';
import { zemin, carpis, kutuEngel, devrilen } from './fizik.js';
import { cal } from './ses.js';

const DINGIL = 1.32, IZ = 0.78, TEKER = 0.42, P2 = Math.PI / 2, BOS = -999;
// Yüzeye göre en yüksek hız (m/s), ivme ve yanal tutuş
const YUZEY = { asfalt: [23, 13, 9], patika: [16, 12, 6], cim: [12, 10, 4.6], kum: [8.5, 8, 3.2] };
// Aracın girmediği dar yerler: önünde inilir
const YASAK = [['lab', 6.6], ['studyo', 6.6], ['belbeton', 18.4]].map(([id, r]) => { const [x, z] = DURAKLAR.find((d) => d.id === id).konum; return { x, z, r }; });
const AVLU = DURAKLAR.find((d) => d.id === 'ytu').konum; // ortabahçeye araç çağrılmaz, kapılardan çıkamaz

function modelYap() {
  const kok = new T.Group(), govde = new T.Group(), k = new Kil(), B = '#1f62b0', K = '#262d33', G = '#c3c9cd', far = new Kil(isikMat); kok.add(govde);
  k.ekle(kutu(1.4, 0.22, 4, 0.05), K, [0, 0.5, 0]);
  // kaput, ön yüz, tamponlar
  k.ekle(kutu(1.78, 0.46, 1.3, 0.14), B, [0, 0.94, 1.42]).ekle(kutu(1.2, 0.05, 0.95, 0.02), '#2a72c6', [0, 1.18, 1.42]).ekle(kutu(1.1, 0.24, 0.08, 0.03), K, [0, 0.95, 2.06]).ekle(kutu(0.9, 0.04, 0.1, 0), G, [0, 0.95, 2.08]).ekle(kutu(1.86, 0.26, 0.26, 0.08), G, [0, 0.6, 2.1]).ekle(kutu(1.8, 0.2, 0.2, 0.06), G, [0, 0.58, -2.24]);
  // kabin: alt gövde, direkler, tavan
  k.ekle(kutu(1.8, 0.66, 1.44, 0.1), B, [0, 0.9, 0.12]).ekle(kutu(1.56, 0.12, 1.16, 0.05), B, [0, 2, 0.02]).ekle(kutu(1.5, 0.36, 0.16, 0.06), K, [0, 1.12, 0.62]);
  for (const s of [-1, 1]) { cubuk(k, [s * 0.82, 1.18, 0.82], [s * 0.72, 1.98, 0.5], 0.05, B); cubuk(k, [s * 0.82, 1.18, -0.56], [s * 0.72, 1.98, -0.5], 0.06, B); cubuk(k, [s * 0.83, 1.18, 0.1], [s * 0.74, 1.98, 0.05], 0.035, K); k.ekle(kutu(0.14, 0.2, 0.26, 0.05), K, [s * 1.02, 1.3, 0.66]).ekle(kutu(0.03, 0.05, 0.22, 0), G, [s * 0.91, 1.02, -0.22]).ekle(kutu(0.03, 0.5, 0.025, 0), '#17508f', [s * 0.905, 0.92, 0.72]).ekle(kutu(0.06, 0.1, 3.1, 0.02), K, [s * 0.9, 0.56, 0]); }
  cubuk(k, [0.36, 1.2, 0.58], [0.36, 1.32, 0.42], 0.03, K); k.ekle(new T.TorusGeometry(0.16, 0.025, 8, 20), K, [0.36, 1.34, 0.4], [-0.5, 0, 0]);
  // açık kasa: ileride ekipman buraya bağlanacak
  k.ekle(kutu(1.66, 0.08, 1.6, 0), '#39424a', [0, 0.76, -1.42]).ekle(kutu(1.78, 0.5, 0.09, 0.03), B, [0, 1, -2.18]).ekle(kutu(1.7, 0.56, 0.08, 0.02), B, [0, 1.02, -0.62]); for (const s of [-1, 1]) k.ekle(kutu(0.12, 0.5, 1.6, 0.04), B, [s * 0.84, 1, -1.42]).ekle(kutu(0.16, 0.05, 1.62, 0.02), K, [s * 0.84, 1.27, -1.42]); for (let i = 0; i < 6; i++) k.ekle(kutu(0.05, 0.03, 1.55, 0), '#4d5861', [-0.62 + i * 0.25, 0.81, -1.42]);
  for (const s of [-1, 1]) { cubuk(k, [s * 0.66, 1.28, -0.7], [s * 0.62, 2.04, -0.66], 0.04, K); for (const z of [-DINGIL, DINGIL]) { const c = new T.Shape(); c.absarc(0, 0, 0.6, 0, Math.PI); c.absarc(0, 0, 0.48, Math.PI, 0, true); k.ekle(kalip(c, 0.2, 0.01), '#17508f', [s * 0.84 - 0.1, 0.44, z], [0, P2, 0]); } } cubuk(k, [-0.62, 2.04, -0.66], [0.62, 2.04, -0.66], 0.04, K);
  govde.add(k.bitir());
  for (const s of [-1, 1]) far.ekle(kutu(0.3, 0.18, 0.08, 0.03), '#fff6d8', [s * 0.7, 0.97, 2.06]).ekle(kutu(0.12, 0.09, 0.05, 0), '#ffb03a', [s * 0.84, 0.8, 2.04]); govde.add(far.bitir(false));
  const stopMat = new T.MeshBasicMaterial({ color: '#8e2018' }), stop = []; for (const s of [-1, 1]) { const m = new T.Mesh(new T.BoxGeometry(0.16, 0.34, 0.06), stopMat); m.position.set(s * 0.8, 1, -2.22); govde.add(m); stop.push(m); }
  const cam = new T.Mesh(new T.BoxGeometry(1.5, 0.72, 1.02), camMat); cam.position.set(0, 1.6, 0.06); cam.renderOrder = 3; govde.add(cam);
  for (const [z, d] of [[2.24, 0], [-2.35, Math.PI]]) { const p = pano(0.62, 0.15, tuval(310, 75, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#1b4fae'; x.fillRect(0, 0, 34, h); x.fillStyle = '#14181b'; x.font = `800 54px ${YAZI}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('34 MLH 34', w / 2 + 16, h / 2 + 4); })); p.position.set(0, 0.6, z); p.rotation.y = d; govde.add(p); }
  // far huzmesi (ucuz sahte ışık)
  const huzme = new T.Mesh(new T.PlaneGeometry(6.5, 11).rotateX(-P2), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: 0, blending: T.AdditiveBlending, map: tuval(128, 256, (x, w, h) => { const g = x.createRadialGradient(w / 2, h * 0.95, 4, w / 2, h * 0.6, h * 0.62); g.addColorStop(0, 'rgba(255,236,190,1)'); g.addColorStop(1, 'rgba(255,236,190,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(w * 0.36, h); x.lineTo(w * 0.64, h); x.lineTo(w, 0); x.lineTo(0, 0); x.fill(); }) })); huzme.position.set(0, 0.22, 7.6); huzme.rotation.y = Math.PI; huzme.renderOrder = 3; kok.add(huzme);
  const teker = [[IZ, DINGIL], [-IZ, DINGIL], [IZ, -DINGIL], [-IZ, -DINGIL]].map(([x, z], i) => { const yon = new T.Group(), q = new Kil().ekle(sil(TEKER, TEKER, 0.3, 22).rotateZ(P2), '#20262b').ekle(sil(0.25, 0.25, 0.32, 14).rotateZ(P2), G); for (let j = 0; j < 5; j++) q.ekle(new T.BoxGeometry(0.33, 0.07, 0.4), '#8d979e', [0, 0, 0], [(j * Math.PI) / 5, 0, 0]); const m = q.bitir(); yon.position.set(x, TEKER, z); yon.add(m); kok.add(yon); return { yon, m, on: i < 2 }; });
  const kasa = new T.Group(); kasa.position.set(0, 0.82, -1.42); govde.add(kasa);
  const koltuk = new T.Group(); koltuk.position.set(0.36, 0.42, 0); koltuk.scale.setScalar(0.72); govde.add(koltuk);
  return { kok, govde, teker, stopMat, huzme, kasa, koltuk };
}

function tozYap(sahne) {
  const N = MOBIL ? 70 : 150, g = new T.BufferGeometry(), A = {}; let i = 0;
  for (const [ad, n] of [['position', 3], ['aHiz', 3], ['aRenk', 3], ['aBas', 2]]) { A[ad] = new T.BufferAttribute(new Float32Array(N * n).fill(ad === 'aBas' ? -99 : 0), n); g.setAttribute(ad, A[ad]); }
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: ortak, vertexShader: 'attribute vec3 aHiz,aRenk; attribute vec2 aBas; uniform float uZaman; varying float vA; varying vec3 vC; void main(){ float t=uZaman-aBas.x, f=t/1.1; vC=aRenk; vA=step(0.,f)*step(f,1.)*(1.-f)*.6; vec3 p=position+aHiz*(1.-exp(-t*2.))*.5; vec4 q=viewMatrix*vec4(p,1.); gl_PointSize=vA>0.?aBas.y*(.5+f*1.6)*420./-q.z:0.; gl_Position=projectionMatrix*q; }', fragmentShader: 'uniform float uGece; varying float vA; varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vC*mix(1.,.35,uGece),smoothstep(.5,.1,d)*vA);\n#include <colorspace_fragment>\n}' });
  const nok = new T.Points(g, m), c = new T.Color(); nok.frustumCulled = false; nok.renderOrder = 4; sahne.add(nok);
  return (x, y, z, vx, vy, vz, renk, boy) => { const r = () => Math.random() - 0.5; A.position.setXYZ(i, x + r() * 0.3, y + 0.15, z + r() * 0.3); A.aHiz.setXYZ(i, vx + r() * 2, vy + Math.random() * 1.4, vz + r() * 2); c.set(renk); A.aRenk.setXYZ(i, c.r, c.g, c.b); A.aBas.setXY(i, ortak.uZaman.value, boy * (0.7 + Math.random() * 0.6)); for (const a of Object.values(A)) a.needsUpdate = true; i = (i + 1) % N; };
}

export function aracYap(sahne, bildir) {
  const m = modelYap(), toz = tozYap(sahne), s = { x: OTOPARK.x, y: 0, z: OTOPARK.z, aci: OTOPARK.aci, vx: 0, vy: 0, vz: 0, hiz: 0, yan: 0, dir: 0, yerde: true, suruluyor: false, egX: 0, egZ: 0, yatX: 0, yatZ: 0, don: 0, suda: 0, tozSay: 0, vurus: 0, durgun: false };
  let guvenli = { x: s.x, z: s.z, aci: s.aci, y: 99 }; sahne.add(m.kok);
  // park hâlindeyken üstüne çıkılabilen iki kutu: gövde/kasa ve kabin
  const E = [kutuEngel(0, 0, 1.8, 4.3, 0, BOS), kutuEngel(0, 0, 1.6, 1.3, 0, BOS)], f = new T.Vector3();
  const engelKur = (var_) => { const c = Math.cos(s.aci), q = Math.sin(s.aci); E.forEach((e, i) => { e.x = s.x; e.z = s.z; e.c = c; e.s = q; e.ust = var_ ? s.y + (i ? 2.06 : 0.86) : BOS; }); };
  const nokta = (yan, ileri) => [s.x + yan * Math.cos(s.aci) + ileri * Math.sin(s.aci), s.z - yan * Math.sin(s.aci) + ileri * Math.cos(s.aci)];
  const tabanlar = (y) => [[IZ, DINGIL], [-IZ, DINGIL], [IZ, -DINGIL], [-IZ, -DINGIL]].map(([a, b]) => zemin(...nokta(a, b), y));
  function yerlestir(x, z, aci, yuk = 0, ust = 99) { engelKur(false); Object.assign(s, { x, z, aci, vx: 0, vz: 0, vy: 0, hiz: 0, yan: 0, suda: 0, dir: 0 }); const h = tabanlar(ust); s.y = h.reduce((a, b) => a + b, 0) / 4 + yuk; s.yerde = !yuk; s.durgun = false; }
  // Araç buraya sığıyor mu: su, eğim, engel ve dar alan denetimi
  function uygun(x, z, aci, y) {
    const b = { ...s }; engelKur(false); Object.assign(s, { x, z, aci }); const h = tabanlar(y + 1), en = Math.min(...h), ust = Math.max(...h), p = { x: 0, y: ust, z: 0 }; let ok = en > 0.3 && ust - en < 1.3 && Math.abs(ust - y) < 4 && Math.hypot(x, z) < 160 && Math.hypot(x - AVLU[0], z - AVLU[1]) > 11.5 && !YASAK.some((q) => Math.hypot(q.x - x, q.z - z) < q.r + 2);
    for (const i of [-1.5, 0, 1.5]) { const [a, c] = nokta(0, i); p.x = a; p.z = c; carpis(p, 1.05); if (Math.hypot(p.x - a, p.z - c) > 0.02) ok = false; }
    Object.assign(s, b); engelKur(!s.suruluyor); return ok;
  }

  function carpma() {
    for (const i of [1.15, -1.15]) {
      const [a, c] = nokta(0, i); f.set(a, Math.max(s.y, zemin(a, c, s.y + 0.1)), c); carpis(f, 0.95); for (const q of YASAK) { const d = Math.hypot(f.x - q.x, f.z - q.z) || 0.01; if (d < q.r + 0.95) { f.x = q.x + ((f.x - q.x) / d) * (q.r + 0.95); f.z = q.z + ((f.z - q.z) / d) * (q.r + 0.95); } }
      const dx = f.x - a, dz = f.z - c, d = Math.hypot(dx, dz); if (d < 1e-4) continue; const nx = dx / d, nz = dz / d, v = s.vx * nx + s.vz * nz; s.x += dx; s.z += dz;
      s.don += (nx * Math.cos(s.aci) - nz * Math.sin(s.aci)) * Math.sign(i) * Math.min(1.2, -Math.min(0, v) * 0.12);
      if (v < 0) { s.vx -= nx * v * 1.25; s.vz -= nz * v * 1.25; if (v < -4 && s.vurus <= 0) { cal('vur'); s.vurus = 0.4; for (let j = 0; j < 8; j++) toz(a - nx * 0.9, s.y + 0.3, c - nz * 0.9, nx * 3, 1.5, nz * 3, '#e8e4da', 0.35); } }
    }
  }
  function devir(dt, t) {
    for (const d of devrilen) {
      const p = d.mesh.position; if (!d.ilk) { d.ilk = { p: p.clone(), q: d.mesh.quaternion.clone(), ust: d.engel.ust }; d.v = new T.Vector3(); d.ek = new T.Vector3(); }
      if (s.suruluyor && Math.hypot(s.vx, s.vz) > 1.2 && Math.abs(p.y - s.y) < 1.5) { const dx = p.x - s.x, dz = p.z - s.z, il = dx * Math.sin(s.aci) + dz * Math.cos(s.aci), ya = dx * Math.cos(s.aci) - dz * Math.sin(s.aci); if (Math.abs(il) < 2.6 && Math.abs(ya) < 1.25) { d.v.set(s.vx * 0.75 + ya * 2, 2.5 + Math.abs(s.hiz) * 0.16, s.vz * 0.75 - ya); d.ek.set(d.v.z, 0, -d.v.x).normalize(); d.dus = t; d.ucan = true; d.engel.ust = BOS; cal('vur'); } }
      if (d.ucan) { d.v.y -= 18 * dt; p.addScaledVector(d.v, dt); d.mesh.rotateOnWorldAxis(d.ek, dt * (2 + d.v.length())); const h = Math.max(yukseklik(p.x, p.z), -0.6) + 0.22; if (p.y < h) { p.y = h; d.v.y *= -0.35; d.v.x *= 0.6; d.v.z *= 0.6; if (d.v.length() < 0.8) { d.ucan = false; d.mesh.quaternion.setFromUnitVectors(f.set(0, 1, 0), d.v.set(d.v.x || 1, 0, d.v.z).normalize()); } } }
      else if (d.dus && t - d.dus > 14 && Math.hypot(d.ilk.p.x - s.x, d.ilk.p.z - s.z) > 16) { p.copy(d.ilk.p); d.mesh.quaternion.copy(d.ilk.q); d.engel.ust = d.ilk.ust; d.dus = 0; } // ortalık sakinleşince yerine dik
    }
  }

  function adim(dt, gaz, yon, fren) {
    const c = Math.cos(s.aci), q = Math.sin(s.aci); let il = s.vx * q + s.vz * c, ya = s.vx * c - s.vz * q; const tur = s.yerde ? yuzey(s.x, s.z, s.y) : 'hava', [enHiz, ivme, tutus] = YUZEY[tur] || [99, 0, 0]; s.tur = tur;
    s.dir = sonum(s.dir, yon * (0.6 / (1 + Math.abs(il) * 0.085)), 8, dt);
    if (s.yerde) {
      const hedef = gaz >= 0 ? enHiz : -6.5, ters = gaz * il < -0.4;
      if (fren) il = sonum(il, 0, 1.5, dt); else if (ters) il -= Math.sign(il) * Math.min(Math.abs(il), 24 * dt); else if (Math.abs(gaz) > 0.05) il += gaz * ivme * Math.max(0, 1 - il / hedef) * dt;
      if (!fren && Math.abs(gaz) <= 0.05) il = sonum(il, 0, 0.75, dt); if (Math.abs(il) > enHiz) il = sonum(il, Math.sign(il) * enHiz, 2.4, dt);
      il -= 13 * Math.sin(s.egX) * dt * (Math.abs(il) > 0.3 || Math.abs(gaz) > 0.05 ? 1 : 0);
      ya = sonum(ya, 0, fren ? 1.3 : tutus, dt); s.aci -= (il / 2.6) * Math.tan(s.dir) * (fren ? 1.55 : 1) * dt;
      if (Math.abs(il) < 0.12 && Math.abs(gaz) <= 0.05) il = 0;
    }
    s.aci += s.don * dt; s.don = sonum(s.don, 0, 5, dt); s.vx = il * q + ya * c; s.vz = il * c - ya * q; s.x += s.vx * dt; s.z += s.vz * dt; carpma();
    const r = Math.hypot(s.x, s.z); if (r > 168) { s.x *= 168 / r; s.z *= 168 / r; s.vx *= 0.5; s.vz *= 0.5; }
    s.ivme = (il - s.hiz) / dt; s.hiz = il; s.yan = ya;
    // taban, eğim, havada kalma
    const h = tabanlar(s.y + 0.1), on = (h[0] + h[1]) / 2, ar = (h[2] + h[3]) / 2, yer = (on + ar) / 2; s.vy -= 22 * dt; const yeni = s.y + s.vy * dt;
    if (yeni <= yer || (s.yerde && s.y - yer < 0.4)) { if (!s.yerde && s.vy < -5) { cal('vur'); s.yatX += 0.06; } s.y = s.yerde ? sonum(s.y, yer, 20, dt) : yer; s.vy = 0; s.yerde = true; const a = Math.atan2(on - ar, DINGIL * 2), b = Math.atan2((h[0] + h[2] - h[1] - h[3]) / 2, IZ * 2); s.egX = sonum(s.egX, Math.max(-0.7, Math.min(0.7, a)), 12, dt); s.egZ = sonum(s.egZ, Math.max(-0.5, Math.min(0.5, b)), 12, dt); } else { s.y = yeni; s.yerde = false; s.egX = sonum(s.egX, -0.15, 1, dt); }
    s.vurus -= dt;
  }
  function yolaKoy(mesaj) { yerlestir(guvenli.x, guvenli.z, guvenli.aci, 1.2, guvenli.y); bildir(mesaj || 'Pickup yola geri kondu'); }

  yerlestir(s.x, s.z, s.aci); engelKur(true);
  return {
    s, kok: m.kok, kasa: m.kasa, koltuk: m.koltuk, yolaKoy,
    bin() { s.suruluyor = true; s.durgun = false; engelKur(false); },
    in() { s.suruluyor = false; },
    // Kapının yanında boş bir yer: önce sol, sonra sağ, arka
    inisYeri() { for (const [a, b] of [[1.75, 0], [-1.75, 0], [0, -3.1], [0, 3.1]]) { const [x, z] = nokta(a, b), p = { x, y: zemin(x, z, s.y + 0.6), z }; if (yukseklik(x, z) < -0.5 && p.y < 0) continue; carpis(p, 0.36); if (Math.hypot(p.x - x, p.z - z) < 0.05 && Math.abs(p.y - s.y) < 1.3) return p; } return null; },
    // Oyuncunun yakınında uygun bir yere getirir
    cagir(o, yonu) { for (const R of [4, 5.5, 7.5]) for (let i = 0; i < 12; i++) { const a = yonu + 0.7 + (i * Math.PI) / 6, x = o.x + Math.sin(a) * R, z = o.z + Math.cos(a) * R; for (const b of [yonu, yonu + P2]) if (uygun(x, z, b, o.y)) { yerlestir(x, z, b, 2.2, o.y + 1); return true; } } return false; },
    guncelle(t, dt, g) {
      const gaz = s.suruluyor ? g.gaz : 0, fren = s.suruluyor ? g.fren : true;
      if (!s.durgun) {
        const n = Math.max(1, Math.ceil((Math.hypot(s.vx, s.vz) * dt) / 0.35)); for (let i = 0; i < n; i++) adim(dt / n, gaz, s.suruluyor ? g.yon : 0, fren);
        // denize düşünce biraz batar, sonra yola döner
        if (s.y < -0.55 && yukseklik(s.x, s.z) < -0.5) { s.vx *= 1 - 2.5 * dt; s.vz *= 1 - 2.5 * dt; s.y = Math.max(s.y, -0.9); s.suda += dt; if (s.suda < 0.5) toz(s.x, 0.1, s.z, 0, 4, 0, '#ffffff', 0.8); if (s.suda > 0.9) yolaKoy('Pickup denizden çıkarıldı, yola geri kondu'); } else s.suda = 0;
        if (s.yerde && (s.tur === 'asfalt' || s.tur === 'patika') && Math.abs(s.yan) < 2 && Math.hypot(s.x - guvenli.x, s.z - guvenli.z) > 5 && !YASAK.some((q) => Math.hypot(q.x - s.x, q.z - s.z) < q.r + 3)) guvenli = { x: s.x, z: s.z, aci: s.aci, y: s.y + 1 };
        if (!s.suruluyor && s.yerde && Math.abs(s.hiz) < 0.15 && Math.abs(s.yan) < 0.15 && s.vy === 0) { s.vx = s.vz = s.hiz = s.yan = 0; s.durgunluk = (s.durgunluk || 0) + dt; if (s.durgunluk > 0.6) { s.durgun = true; s.durgunluk = 0; engelKur(true); } }
      }
      devir(dt, t);
      // toz: batıda mıcır, doğuda kum; asfaltta yalnız kayınca duman
      const hv = Math.hypot(s.vx, s.vz), kay = Math.abs(s.yan) > 2.6 || (fren && hv > 6); if (s.yerde && s.suruluyor && hv > 3.5 && (kay || s.tur !== 'asfalt')) { s.tozSay += dt * (s.tur === 'cim' && !kay ? 9 : 30); while (s.tozSay > 1) { s.tozSay--; const [x, z] = nokta(Math.random() < 0.5 ? IZ : -IZ, -DINGIL - 0.3); toz(x, s.y, z, s.vx * 0.25, 0.8, s.vz * 0.25, s.tur === 'asfalt' ? '#e3e6e6' : karisim(biyom(x, z), ['#a7a9a4', '#cfbd93', '#f0d9a6']), s.tur === 'kum' ? 0.8 : 0.55); } }
      // görünüş
      s.yatX = sonum(s.yatX, Math.max(-0.05, Math.min(0.05, -(s.ivme || 0) * 0.004)), 7, dt); s.yatZ = sonum(s.yatZ, Math.max(-0.08, Math.min(0.08, s.hiz * s.dir * 0.016 + s.yan * 0.01)), 7, dt); if (s.durgun) s.yatX = s.yatZ = 0;
      m.kok.position.set(s.x, s.y, s.z); m.kok.rotation.set(-s.egX, s.aci, s.egZ, 'YXZ'); m.govde.rotation.set(s.yatX, 0, s.yatZ); m.govde.position.y = s.suruluyor && hv < 1 ? Math.sin(t * 42) * 0.004 : 0;
      s.tek = (s.tek || 0) + (s.hiz * dt) / TEKER; for (const w of m.teker) { w.m.rotation.x = s.tek; if (w.on) w.yon.rotation.y = -s.dir; }
      m.stopMat.color.set(s.suruluyor && (g.fren || gaz * s.hiz < -0.4) ? '#ff3b28' : '#8e2018'); m.huzme.material.opacity = sonum(m.huzme.material.opacity, s.suruluyor ? ortak.uGece.value * 0.55 : 0, 5, dt); m.huzme.visible = m.huzme.material.opacity > 0.01;
    },
  };
}
