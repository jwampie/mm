// Giriş noktası: sahne, kontroller, kamera, uçuş ve döngü
import { T, ortak, MOBIL, sonum, kar01 } from './kil.js';
import { DURAKLAR, TURLER, SUNUM } from './veri.js';
import * as A from './arayuz.js';
import { cal, sesAcKapa, sesGuncelle, motorSes } from './ses.js';
const { $ } = A;

const AZ = matchMedia('(prefers-reduced-motion: reduce)').matches;
const kayit = (() => { try { return new Set(JSON.parse(localStorage.getItem('gezilen') || '[]')); } catch { return new Set(); } })();

// 3D açılamazsa site düz liste olarak çalışır
function yedek(e) {
  console.error(e); document.body.classList.remove('yukleniyor'); document.body.classList.add('duz');
  for (const s of ['#araclar', '#minik', '#tuslar', '#dokunma', '#d-sunum', '#m-kapat', '#cerceve']) $(s).style.display = 'none';
  $('#gruplar').replaceChildren(); $('#menu').style.gridTemplateColumns = 'minmax(0, 720px)'; $('#menu').style.justifyContent = 'center';
  A.menuKur(null, (id) => A.panelAc(DURAKLAR.find((d) => d.id === id))); A.menuAc(); $('#p-kapat').onclick = A.panelKapat; addEventListener('keydown', (k) => k.key === 'Escape' && A.panelKapat()); $('#panel').style.zIndex = 9;
  A.bildir('Bu cihazda 3D görünüm açılamadı. Projeler liste hâlinde burada.', 5000);
}

async function basla() {
  await Promise.all([document.fonts.load('800 40px Overpass', 'Aİşğ'), document.fonts.load('500 40px Overpass', 'Aİşğ')]).catch(() => {});
  const tuv = $('#sahne'), ciz = new T.WebGLRenderer({ canvas: tuv, antialias: true, powerPreference: 'high-performance' });
  await new Promise((r) => setTimeout(r, 30));
  const [{ dunyaKur, AKIMLAR }, { yukseklik, paftaCiz }, F, { karakterYap }, { aracYap }, { gorevYap }] = await Promise.all([import('./dunya.js'), import('./arazi.js'), import('./fizik.js'), import('./karakter.js'), import('./arac.js'), import('./gorev.js')]);

  let oran = Math.min(devicePixelRatio || 1, MOBIL ? 1.5 : 1.75);
  ciz.setPixelRatio(oran); ciz.shadowMap.enabled = true; ciz.shadowMap.type = T.PCFShadowMap; ciz.toneMapping = T.NeutralToneMapping; ciz.toneMappingExposure = 1.02;
  const sahne = new T.Scene(), kam = new T.PerspectiveCamera(52, 1, 0.1, 1400);
  const dunya = dunyaKur(sahne, { ses: cal, bildir: A.bildir }), { duraklar } = dunya, kar = karakterYap(), arac = aracYap(sahne, A.bildir); sahne.add(kar.kok);
  const pafta = paftaCiz(900);

  // ------------------------------------------------------------ durum
  const tus = new Set(), kolG = { x: 0, y: 0 };
  const p = new T.Vector3(0, 33, 48), hv = new T.Vector3(); p.hiz = 0;
  const o = { vy: 0, yerde: false, suzul: true, aci: Math.PI, donus: 0, coyote: 0 };
  const K = { yaw: 0, egim: 0.4, uzak: 8.5, hy: 0, he: 0.2, hu: 7.5, poz: new T.Vector3(0, 40, 60), hedef: new T.Vector3(0, 33, 48), elle: 0, kayma: 0, kaymaY: 0 };
  let ucus = null, gece = 0, geceH = 0, sunum = null, oynadi = false, yakin = null, surus = false, inecek = false, frenD = false, surduMu = false, fov0 = 52;

  const gorev = gorevYap({ sahne, dunya, kar, p, o, K, tus, kolG, bildir: A.bildir, istem: A.istem, odakla(yaw, egim, uzak) { K.hy = yaw; K.he = egim; K.hu = uzak; K.elle = 2; K.gec = 1; } });
  const boyut = () => { ciz.setSize(innerWidth, innerHeight, false); kam.aspect = innerWidth / innerHeight; kam.fov = fov0 = kam.aspect < 0.8 ? 66 : 52; kam.updateProjectionMatrix(); }; boyut(); addEventListener('resize', boyut);

  // ------------------------------------------------------------ girişler
  const HAR = { KeyW: 1, KeyA: 1, KeyS: 1, KeyD: 1, ArrowUp: 1, ArrowDown: 1, ArrowLeft: 1, ArrowRight: 1 };
  const zipla = () => {
    if (ucus || sunum || gorev.ucuyor || A.panelAcik() || A.menuAcik()) return; basladi();
    if (o.coyote > 0) { o.vy = 9.6; o.yerde = false; o.coyote = 0; cal('zipla'); } else if (!o.yerde) { o.suzul = !o.suzul; if (o.suzul) o.vy = Math.max(o.vy, -1); cal('kanat'); }
  };
  const basladi = () => { if (oynadi) return; oynadi = true; setTimeout(() => $('#tuslar').classList.add('gitti'), 6000); };
  addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return; const metin = /^(BUTTON|A|IFRAME)$/.test(document.activeElement?.tagName);
    if (e.code === 'Escape') { if (A.menuAcik()) A.menuKapat(); else if (A.panelAcik()) kapat(); else if (sunum) sunumBitir(); else if (gorev.ucuyor) gorev.iptal(); return; }
    if (A.menuAcik()) { if (e.code === 'KeyM') A.menuKapat(); return; }
    if (sunum && !sunum.bitis) {
      if (['ArrowRight', 'PageDown'].includes(e.code) || (e.code === 'Space' && !metin)) { e.preventDefault(); if (!e.repeat) sunumAdim(sunum.i + 1); } else if (['ArrowLeft', 'PageUp'].includes(e.code)) { e.preventDefault(); if (!e.repeat) sunumAdim(sunum.i - 1); } else if (HAR[e.code] || e.code === 'KeyP') sunumBitir();
      return;
    }
    if (A.panelAcik()) { if (e.code === 'KeyE') kapat(); return; }
    if (gorev.ucuyor) {
      if (HAR[e.code] || ['KeyQ', 'KeyE', 'Space'].includes(e.code)) { e.preventDefault(); tus.add(e.code); } if (e.code.startsWith('Shift')) tus.add('Shift'); if (e.repeat) return;
      if (e.code === 'KeyF' || (e.code === 'Enter' && !metin)) gorev.cek(); if (e.code === 'KeyM') menuAc(); if (e.code === 'KeyL') katman(); if (e.code === 'KeyN') geceGec(); if (e.code === 'KeyK') sesGec(); return;
    }
    if (HAR[e.code]) { tus.add(e.code); basladi(); e.preventDefault(); }
    if (e.code.startsWith('Shift')) tus.add('Shift');
    if (e.repeat) { if (e.code === 'Space') e.preventDefault(); return; }
    if (e.code === 'Space' && !(metin && e.target !== tuv)) { e.preventDefault(); if (surus) tus.add('Space'); else zipla(); }
    if (e.code === 'KeyR') aracCagir(); if (e.code === 'KeyH' && surus) cal('korna');
    if (e.code === 'KeyE' || (e.code === 'Enter' && !metin)) etkiles(); if (e.code === 'KeyM') menuAc(); if (e.code === 'KeyL') katman(); if (e.code === 'KeyN') geceGec(); if (e.code === 'KeyK') sesGec(); if (e.code === 'KeyP') sunumBasla();
  });
  addEventListener('keyup', (e) => { tus.delete(e.code); if (e.code.startsWith('Shift')) tus.delete('Shift'); }); addEventListener('blur', () => tus.clear());

  const par = new Map(); let kolId = null, kiskac = 0;
  tuv.addEventListener('pointerdown', (e) => {
    tuv.setPointerCapture(e.pointerId); tuv.focus({ preventScroll: true });
    if (e.pointerType === 'touch' && kolId === null && e.clientX < innerWidth * 0.45 && e.clientY > innerHeight * 0.45) { kolId = e.pointerId; kolG.bx = e.clientX; kolG.by = e.clientY; basladi(); return; }
    par.set(e.pointerId, { x: e.clientX, y: e.clientY }); tuv.classList.add('tutuyor');
  });
  tuv.addEventListener('pointermove', (e) => {
    if (e.pointerId === kolId) { const dx = e.clientX - kolG.bx, dy = e.clientY - kolG.by, d = Math.hypot(dx, dy), m = Math.min(1, d / 52); kolG.x = d ? (dx / d) * m : 0; kolG.y = d ? (dy / d) * m : 0; $('#kol i').style.transform = `translate(${kolG.x * 42}px,${kolG.y * 42}px)`; return; }
    const q = par.get(e.pointerId); if (!q) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; q.x = e.clientX; q.y = e.clientY;
    if (par.size === 2) { const [a, b] = [...par.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (kiskac) K.hu = T.MathUtils.clamp(K.hu * (kiskac / d), 3.5, 24); kiskac = d; return; }
    const s = e.pointerType === 'touch' ? 0.0062 : 0.0046; K.hy -= dx * s; K.he = T.MathUtils.clamp(K.he + dy * s, -0.22, 1.35); K.elle = 1.6;
  });
  const birak = (e) => { if (e.pointerId === kolId) { kolId = null; kolG.x = kolG.y = 0; $('#kol i').style.transform = ''; } par.delete(e.pointerId); kiskac = 0; if (!par.size) tuv.classList.remove('tutuyor'); };
  tuv.addEventListener('pointerup', birak); tuv.addEventListener('pointercancel', birak); tuv.addEventListener('contextmenu', (e) => e.preventDefault());
  tuv.addEventListener('wheel', (e) => { e.preventDefault(); K.hu = T.MathUtils.clamp(K.hu * (1 + Math.sign(e.deltaY) * 0.1), 3.5, 24); }, { passive: false });
  const zd = $('#zipla'); zd.addEventListener('pointerdown', (e) => { e.preventDefault(); if (surus || gorev.ucuyor) { frenD = surus; gorev.yuksel(gorev.ucuyor); zd.setPointerCapture(e.pointerId); } else zipla(); }); for (const n of ['pointerup', 'pointercancel']) zd.addEventListener(n, () => { frenD = false; gorev.yuksel(false); });

  // ------------------------------------------------------------ duraklar
  const isaretle = (d, sessiz) => { if (d.gezildi) return; d.gezildi = true; kayit.add(d.id); try { localStorage.setItem('gezilen', JSON.stringify([...kayit])); } catch {} const n = duraklar.filter((q) => q.gezildi).length; A.gezildi(d.id, n); if (!sessiz && n === duraklar.length) { cal('bitti'); A.bildir('Adanın tamamını gezdin. İletişim bilgilerim meydanda, yazıcının yanında.', 5200); } };
  function ac(d) { tus.clear(); A.istem(''); A.panelAc(d); cal('ac'); isaretle(d); }
  function kapat() { if (!A.panelAcik()) return; A.panelKapat(); cal('kapat'); }
  // ------------------------------------------------------------ pickup
  function bin() {
    surus = true; inecek = false; arac.bin(); arac.koltuk.add(kar.kok); kar.kok.position.set(0, 0, 0); kar.kok.rotation.set(0, 0, 0); o.vy = 0; o.suzul = false; hv.set(0, 0, 0); K.elle = 0; K.he = 0.3; cal('kapi'); document.body.classList.add('suruste'); $('#zipla').textContent = 'Fren'; $('#d-arac span').textContent = 'Yola koy'; $('#d-arac').title = 'Pickup’ı yola geri koy (R)';
    if (!surduMu) { surduMu = true; const c = $('#tuslar').classList; c.remove('gitti'); setTimeout(() => c.add('gitti'), 9000); }
  }
  function in_() {
    const y = arac.inisYeri(); arac.in(); surus = inecek = frenD = false; tus.delete('Space'); sahne.add(kar.kok); p.arac = false; if (y) p.set(y.x, y.y, y.z); else p.y = arac.s.y + 2.1; o.yerde = !!y; o.vy = 0; hv.set(0, 0, 0); p.hiz = 0; cal('kapi'); document.body.classList.remove('suruste'); $('#zipla').textContent = 'Zıpla'; $('#d-arac span').textContent = 'Pickup'; $('#d-arac').title = 'Pickup’ı yanına çağır (R)';
  }
  function aracCagir() {
    if (ucus || A.panelAcik() || sunum || gorev.ucuyor) return; if (surus) return arac.yolaKoy(); if (!o.yerde) return A.bildir('Pickup’ı çağırmak için önce yere in');
    if (arac.cagir(p, o.aci)) { cal('korna'); A.bildir('Pickup yanında'); } else A.bildir('Pickup buraya sığmıyor, biraz açık bir yere geç', 3000);
  }
  function etkiles() { if (ucus || sunum) return; if (gorev.ucuyor) return gorev.cek(); if (!yakin) return; if (yakin === gorev) return gorev.aktar(); if (surus) { if (Math.abs(arac.s.hiz) > 2.5) inecek = true; else in_(); return; } if (yakin === arac) return bin(); if (yakin === dunya.pascal) dunya.pascal.sev(); else ac(yakin); }
  function git(id, sonra) {
    const d = duraklar.find((q) => q.id === id); A.menuKapat(); if (A.panelAcik()) A.panelKapat(); if (surus) in_(); if (gorev.ucuyor) gorev.iptal(); sunumKes(); basladi();
    const bas = p.clone(), son = new T.Vector3(d.on.x, F.zemin(d.on.x, d.on.z, 99), d.on.z), L = bas.distanceTo(son), yon = Math.atan2(d.x - son.x, d.z - son.z);
    const y0 = K.hy, yh = yon + Math.PI; ucus = { bas, son, L, t: 0, sure: T.MathUtils.clamp(0.9 + L / 34, 1.3, 4.6), tepe: Math.max(5, L * 0.17), yon, y0, dy: Math.atan2(Math.sin(yh - y0), Math.cos(yh - y0)), e0: K.he, sonra }; if (L > 8) cal('kanat'); o.vy = 0; hv.set(0, 0, 0);
  }

  // ------------------------------------------------------------ sunum
  // Kamera karakterden havalanır, SUNUM adımlarını anlatır, karaktere geri iner. Bu sırada karakter bekler.
  const GEC = 2.4, sn = $('#sunum'), cubuklar = SUNUM.map(() => { const i = document.createElement('i'); sn.querySelector('.adimlar').append(i); return i; });
  const sunumGecis = (ek) => { sunum = { ...sunum, ...ek, t: 0, poz: K.poz.clone(), hedef: K.hedef.clone() }; };
  function sunumBasla() {
    if (sunum) return sunumBitir(); if (gorev.ucuyor) return A.bildir('Önce uçuşu bitir ya da çarpıyla görevden çık'); if (A.menuAcik()) A.menuKapat(); if (A.panelAcik()) kapat(); tus.clear(); basladi(); document.body.classList.add('sunumda'); sn.hidden = false; cal('kanat'); sunumAdim(0);
  }
  function sunumAdim(i) {
    if (i >= SUNUM.length) return sunumBitir(); i = Math.max(0, i); sunumGecis({ i, bitis: false }); const a = SUNUM[i]; sn.style.setProperty('--renk', TURLER[a.renk].renk); sn.querySelector('b').textContent = a.baslik; sn.querySelector('p').textContent = a.metin; $('#s-geri').disabled = i === 0; dunya.vurgu = a.tur;
  }
  function sunumBitir() { if (!sunum || sunum.bitis) return; sunumGecis({ bitis: true }); dunya.vurgu = null; sn.hidden = true; document.body.classList.remove('sunumda'); tuv.focus({ preventScroll: true }); }
  function sunumKes() { if (!sunum) return; sunumBitir(); sunum = null; } // beklemeden kapat (durağa uçulurken)

  // ------------------------------------------------------------ görünüm düğmeleri
  const KAT = ['Arazi', 'Yükselti', 'Eğim'];
  function katman() { const m = (ortak.uMod.value + 1) % 3; ortak.uEskiMod.value = ortak.uMod.value; ortak.uMod.value = m; ortak.uDalga.value.set(p.x, p.z, 0); $('#d-katman span').textContent = KAT[m]; $('#d-katman').classList.toggle('acik', m > 0); cal('katman'); A.bildir(['Doğal arazi', 'Yükselti: her renk 3 metre, her çizgi 1 metre', 'Eğim: yeşil düz, kırmızı dik'][m], 3200); }
  function geceGec() { geceH = geceH ? 0 : 1; document.body.classList.toggle('gece', !!geceH); $('#d-gece').setAttribute('aria-pressed', !!geceH); }
  function sesGec() { $('#d-ses').setAttribute('aria-pressed', sesAcKapa()); }
  const menuAc = () => { tus.clear(); motorSes(false, 0, 0); A.menuAc(p, o.aci, pafta.S); };
  const bagla = (s, f) => { $(s).onclick = () => { f(); if (!A.menuAcik() && !A.panelAcik()) tuv.focus({ preventScroll: true }); }; };
  bagla('#d-harita', menuAc); bagla('#minik', menuAc); bagla('#m-kapat', A.menuKapat); bagla('#p-kapat', kapat); bagla('#d-sunum', sunumBasla); bagla('#d-katman', katman); bagla('#d-gece', geceGec); bagla('#d-ses', sesGec); bagla('#d-arac', aracCagir); bagla('#istem', etkiles); bagla('#s-ileri', () => sunum && sunumAdim(sunum.i + 1)); bagla('#s-geri', () => sunum && sunumAdim(sunum.i - 1)); bagla('#s-bitir', sunumBitir); bagla('#g-iptal', gorev.iptal); document.addEventListener('gorev', () => { kapat(); gorev.basla(); tuv.focus({ preventScroll: true }); });
  const menuPafta = document.createElement('canvas'); menuPafta.width = menuPafta.height = 900; menuPafta.getContext('2d').drawImage(pafta, 0, 0); menuPafta.S = pafta.S; A.menuKur(menuPafta, (id) => git(id));
  $('#sayac').textContent = `0/${duraklar.length}`; duraklar.forEach((d) => kayit.has(d.id) && isaretle(d, true));

  // ------------------------------------------------------------ oyuncu
  const aciFark = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
  function surucu(t, dt) {
    const kilit = A.panelAcik() || A.menuAcik() || !!sunum, v = (a, b) => (tus.has(a) || tus.has(b) ? 1 : 0); let gaz = 0, yon = 0;
    if (surus && !kilit) { gaz = T.MathUtils.clamp(v('KeyW', 'ArrowUp') - v('KeyS', 'ArrowDown') - kolG.y * 1.25, -1, 1); yon = T.MathUtils.clamp(v('KeyD', 'ArrowRight') - v('KeyA', 'ArrowLeft') + kolG.x, -1, 1); }
    if (inecek && gaz > 0.1) inecek = false;
    arac.guncelle(t, dt, { gaz, yon, fren: tus.has('Space') || frenD || inecek || !!sunum }); motorSes(surus, Math.abs(arac.s.hiz), Math.abs(gaz)); p.park = surus ? null : arac.s; if (!surus) return;
    const s = arac.s; p.set(s.x, s.y, s.z); p.hiz = Math.hypot(s.vx, s.vz); p.arac = true; o.aci = s.aci; o.yerde = true; o.suzul = false; o.donus = 0; if (inecek && Math.abs(s.hiz) < 1.5 && s.yerde) return in_();
    if (K.elle <= 0 && p.hiz > 1) { K.hy += aciFark(s.aci + Math.PI, K.hy) * (1 - Math.exp(-3.2 * dt)); K.he = sonum(K.he, 0.27, 1.5, dt); }
  }
  function oyuncu(dt) {
    if (sunum || gorev.ucuyor) { p.hiz = 0; hv.set(0, 0, 0); return; } if (surus) return;
    if (ucus) {
      const u = ucus; u.t += dt / u.sure; const t = Math.min(1, u.t), e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2, ex = p.x, ez = p.z; p.lerpVectors(u.bas, u.son, e); p.y += Math.sin(e * Math.PI) * u.tepe; const yer = F.zemin(p.x, p.z, 99); if (t < 1 && p.y < yer + 0.1) p.y = yer + 0.1;
      const gid = Math.atan2(p.x - ex, p.z - ez), hd = t > 0.86 || u.L < 1 ? u.yon : gid, f = aciFark(hd, o.aci); o.aci += f * Math.min(1, dt * 7); o.donus = f; o.suzul = t < 0.94 && u.L > 6; o.yerde = !o.suzul; p.hiz = t < 1 ? Math.min(16, u.L / u.sure) : 0;
      const s = T.MathUtils.smoothstep(t, 0, 1); K.hy = K.yaw = u.y0 + u.dy * s; K.he = kar01(u.e0, 0.24, s); if (t >= 1) { ucus = null; o.yerde = true; o.suzul = false; o.vy = 0; p.hiz = 0; u.sonra?.(); } return;
    }
    const kilit = A.panelAcik() || A.menuAcik(); let ix = 0, iz = 0;
    if (!kilit) { ix = (tus.has('KeyD') || tus.has('ArrowRight') ? 1 : 0) - (tus.has('KeyA') || tus.has('ArrowLeft') ? 1 : 0) + kolG.x; iz = (tus.has('KeyS') || tus.has('ArrowDown') ? 1 : 0) - (tus.has('KeyW') || tus.has('ArrowUp') ? 1 : 0) + kolG.y; }
    const m = Math.min(1, Math.hypot(ix, iz)), kos = tus.has('Shift') || (m > 0.97 && kolId !== null); let vx = 0, vz = 0;
    const su = yukseklik(p.x, p.z) < -0.75 && p.y < 0;
    if (m > 0.08) { const a = Math.atan2(ix, iz) + K.yaw, hiz = (o.suzul ? 14 : kos ? 11.5 : 7) * m * (su ? 0.55 : 1), f = aciFark(a, o.aci); o.donus = sonum(o.donus, f * (o.suzul ? 1.6 : 1), 8, dt); o.aci += f * Math.min(1, dt * (o.suzul ? 3 : 12)); const b = o.suzul ? o.aci : a; vx = Math.sin(b) * hiz; vz = Math.cos(b) * hiz; if (K.elle <= 0) K.hy += aciFark(o.aci + Math.PI, K.hy) * Math.min(1, dt * (o.suzul ? 0.9 : 0.75)) * Math.abs(Math.cos((a - K.yaw) / 2 + Math.PI / 2)); }
    else { o.donus = sonum(o.donus, 0, 5, dt); if (o.suzul) { vx = Math.sin(o.aci) * 3; vz = Math.cos(o.aci) * 3; } }
    const ak = AKIMLAR.find((a) => Math.hypot(a.x - p.x, a.z - p.z) < a.r && p.y < a.y + 34);
    if (ak && o.suzul && m <= 0.08) { vx = (ak.x - p.x) * 1.4; vz = (ak.z - p.z) * 1.4; } // girdi yoksa akımın ortasında tut
    const iv = o.yerde ? 14 : o.suzul ? 2.6 : 5; hv.x = sonum(hv.x, vx, iv, dt); hv.z = sonum(hv.z, vz, iv, dt); p.x += hv.x * dt; p.z += hv.z * dt; F.carpis(p, 0.34);
    const d0 = Math.hypot(p.x, p.z); if (d0 > 172) { p.x *= 172 / d0; p.z *= 172 / d0; } p.hiz = Math.hypot(hv.x, hv.z);
    // hava akımı
    if (ak && !kilit) { if (!o.suzul && (p.y > ak.y + 0.35 || !o.yerde)) { o.suzul = true; cal('kanat'); } if (!o.yerde) o.vy = sonum(o.vy, 11, 3.2, dt); else if (m > 0.1) { o.vy = 6; o.yerde = false; o.coyote = 0; } }
    else if (o.suzul) o.vy = sonum(o.vy, -2.7, 3, dt); else o.vy -= 25 * dt;
    p.y += o.vy * dt; const y = Math.max(-1.15, F.zemin(p.x, p.z, p.y + (o.vy > 0 ? -0.5 : 0)));
    if (p.y <= y + 0.001 && o.vy <= 0) { p.y = o.yerde ? Math.max(y, sonum(p.y, y, 24, dt)) : y; o.yerde = true; o.suzul = false; o.vy = 0; } else if (o.yerde && o.vy <= 0 && p.y - y < 0.5) { p.y = sonum(p.y, y, 24, dt); o.vy = 0; } else { o.yerde = false; }
    o.coyote = o.yerde ? 0.12 : o.coyote - dt;
  }

  // ------------------------------------------------------------ kamera
  const vh = new T.Vector3(), vp = new T.Vector3();
  const normalYer = () => { const c = Math.cos(K.egim); vh.set(p.x, p.y + 1.45, p.z); vp.set(p.x + Math.sin(K.yaw) * c * K.uzak, p.y + 1.45 + Math.sin(K.egim) * K.uzak, p.z + Math.cos(K.yaw) * c * K.uzak); vp.lerpVectors(vh, vp, F.kameraOrani(vh.x, vh.y, vh.z, vp.x, vp.y, vp.z)); vp.y = Math.max(vp.y, yukseklik(vp.x, vp.z) + 0.5, 0.5); };
  const odak = () => (sunum ? K.hedef : gorev.ucuyor ? gorev.s.konum : gorev.gosteri || p);
  let acilim = 0; // sunumda sis uzaklaşır, gölge alanı genişler
  function sunumKamera(dt) {
    const s = sunum; s.t += dt; const e = T.MathUtils.smootherstep(s.t, 0, GEC); // uçuş isteyerek başlatıldığı için hareketi azalt ayarında da kalır, yalnız yavaş dönüş kapanır
    if (s.bitis) normalYer(); else {
      const a = SUNUM[s.i], uz = T.MathUtils.clamp(1.6 / kam.aspect, 1, 1.9), d = AZ ? 0 : (s.t - a.sure / 2) * 0.026, c = Math.cos(d), q = Math.sin(d), [x, h, z] = a.yer; // yavaşça döner
      vh.set(...a.bak); vp.set(a.bak[0] + (x * c + z * q) * uz, a.bak[1] + h * uz, a.bak[2] + (z * c - x * q) * uz); cubuklar.forEach((b, i) => b.style.setProperty('--dolu', i < s.i ? 1 : i > s.i ? 0 : Math.min(1, s.t / a.sure)));
    }
    K.poz.lerpVectors(s.poz, vp, e); K.hedef.lerpVectors(s.hedef, vh, e); kam.position.copy(K.poz); kam.lookAt(K.hedef); if (kam.view?.enabled) kam.clearViewOffset(); if (Math.abs(kam.fov - fov0) > 0.03) { kam.fov = sonum(kam.fov, fov0, 3, dt); kam.updateProjectionMatrix(); }
    if (s.bitis) { if (e >= 1) sunum = null; } else if (s.t >= SUNUM[s.i].sure) sunumAdim(s.i + 1);
  }
  function kamera(t, dt) {
    const ah = sunum && !sunum.bitis ? 1 : 0; if (Math.abs(acilim - ah) > 0.001) { acilim = sonum(acilim, ah, 2.2, dt); dunya.uzakGorus(acilim); } if (sunum) return sunumKamera(dt);
    K.elle -= dt; const d = A.panelAcik(), gercek = d && duraklar.find((q) => q.id === d.id), dar = innerWidth <= 820;
    K.yaw += aciFark(K.hy, K.yaw) * (1 - Math.exp(-11 * dt)); K.egim = sonum(K.egim, K.he, 11, dt); K.uzak = sonum(K.uzak, K.hu + (o.suzul ? 3.5 : surus ? 1.6 + (AZ ? 0 : p.hiz * 0.09) : 0), 4, dt); let hiz = 13;
    if (gercek) { const a = gercek.aci + (gercek.kamYon || 0) + (AZ ? 0.3 : Math.sin(t * 0.16) * 0.35 + 0.15), R = Math.max(gercek.r * 1.5, gercek.yuk * 1.25) + (dar ? 9 : 7); vh.set(gercek.x, gercek.taban + gercek.yuk * 0.45, gercek.z); vp.set(gercek.x + Math.sin(a) * R, gercek.taban + gercek.yuk * 0.62 + 2.4, gercek.z + Math.cos(a) * R); hiz = 2.6; }
    else { const c = Math.cos(K.egim), q = odak(), y = gorev.ucuyor ? 0.5 : 1.45; vh.set(q.x, q.y + y, q.z); vp.set(q.x + Math.sin(K.yaw) * c * K.uzak, q.y + y + Math.sin(K.egim) * K.uzak, q.z + Math.cos(K.yaw) * c * K.uzak); if (!ucus) vp.lerpVectors(vh, vp, F.kameraOrani(vh.x, vh.y, vh.z, vp.x, vp.y, vp.z)); if (K.gec > 0) { K.gec -= dt; hiz = 4 + (1 - Math.max(0, K.gec)) * 9; } }
    if (gercek) K.gec = 1; vp.y = Math.max(vp.y, yukseklik(vp.x, vp.z) + 0.5, 0.5); const k = 1 - Math.exp(-hiz * dt); K.poz.lerp(vp, k); K.hedef.lerp(vh, gercek ? k : 1 - Math.exp(-(K.gec > 0 ? hiz : 20) * dt)); kam.position.copy(K.poz); kam.lookAt(K.hedef);
    const pw = gercek && !dar ? $('#panel').offsetWidth + 30 : 0, ph = gercek && dar ? innerHeight * 0.62 : 0; K.kayma = sonum(K.kayma, pw / 2, 4, dt); K.kaymaY = sonum(K.kaymaY, ph / 2, 4, dt);
    const fv = fov0 + (surus && !AZ ? Math.min(7, p.hiz * 0.3) : 0); if (Math.abs(fv - kam.fov) > 0.03) { kam.fov = sonum(kam.fov, fv, 3, dt); kam.updateProjectionMatrix(); }
    if (K.kayma > 0.5 || K.kaymaY > 0.5) kam.setViewOffset(innerWidth, innerHeight, K.kayma, K.kaymaY, innerWidth, innerHeight); else if (kam.view?.enabled) kam.clearViewOffset();
  }

  function yakinBul() {
    yakin = null; if (gorev.ucuyor) return; if (gorev.gosteri || ucus || !o.yerde || A.panelAcik() || sunum) return A.istem(''); let en = 1;
    if (surus) { yakin = arac; return A.istem(Math.abs(arac.s.hiz) < 4 && !inecek ? 'Araçtan in' : '', '#1f62b0'); }
    if (Math.hypot(arac.s.x - p.x, arac.s.z - p.z) < 3.4 && Math.abs(arac.s.y - p.y) < 2.4) { yakin = arac; return A.istem('Pickup’a bin', '#1f62b0'); }
    const ps = Math.hypot(dunya.pascal.konum.x - p.x, dunya.pascal.konum.z - p.z); for (const d of duraklar) { const u = Math.hypot(d.x - p.x, d.z - p.z) / (d.r + 3), q = d.olcek && u < 1 ? u * 0.4 : u; /* küçük duraklar yanlarındaki büyüğün önüne geçer */ if (q < en) { en = q; yakin = d; } }
    if (gorev.s.asama === 'lab' && yakin?.id === 'lab') { yakin = gorev; return A.istem('Fotoğrafları bilgisayara at', '#b36b00'); }
    if (ps < 2.2 && Math.hypot(p.x - (yakin?.on?.x ?? 1e4), p.z - (yakin?.on?.z ?? 1e4)) > 3.5) { yakin = dunya.pascal; return A.istem('Pascal’ı sev', TURLER.sanat.renk); } A.istem(yakin ? yakin.ad : '', yakin ? TURLER[yakin.tur].renk : '');
  }

  // ------------------------------------------------------------ döngü
  let son = performance.now(), t = 0, kare = 0, top = 0, say = 0;
  function adim(dt) {
    t += dt; gece = sonum(gece, geceH, 1.8, dt); const w = ortak.uDalga.value; if (w.z < 400) w.z += dt * (30 + w.z * 1.1);
    surucu(t, dt); oyuncu(dt); if (!surus) { kar.kok.position.copy(p); kar.kok.rotation.y = o.aci; } kar.guncelle(t, dt, { hiz: surus ? 0 : p.hiz, yerde: o.yerde, suzul: o.suzul, donus: o.donus }); gorev.guncelle(t, dt, A.panelAcik() || A.menuAcik() || !!sunum); kamera(t, dt); p.golge = sunum || gorev.ucuyor ? odak() : null; dunya.guncelle(t, dt, p, gece, kam); sesGuncelle(dt, surus ? 0 : p.hiz, o.yerde); yakinBul();
  }
  function dongu(z) {
    const ham = (z - son) / 1000; son = z; if (kayip) return; if (!A.menuAcik()) { adim(Math.min(0.05, Math.max(0.0001, ham))); ciz.render(sahne, kam); if (kare++ % 3 === 0) { A.cetvel(odak().x, odak().z); if (!MOBIL) A.minik(pafta, gorev.ucuyor ? gorev.s.konum : p, gorev.ucuyor ? K.yaw + Math.PI : o.aci, duraklar, surus ? null : arac.s, gorev.noktalar); } }
    // cihaz zorlanırsa çözünürlüğü kademeli düşür
    if (ham < 0.2) { top += ham; if (++say === 90) { const f = top / say; if (f > 1 / 42 && oran > 0.8) { oran = Math.max(0.8, oran * 0.85); ciz.setPixelRatio(oran); boyut(); } top = say = 0; } }
    requestAnimationFrame(dongu);
  }
  // Ekran kartı sıfırlanırsa dokular silinir: konumu saklayıp sahneyi yeniden kur (dakikada en fazla bir kez)
  let kayip = false;
  tuv.addEventListener('webglcontextlost', (e) => {
    e.preventDefault(); kayip = true; const once = +(sessionStorage.getItem('sifirlama') || 0);
    if (Date.now() - once < 60000) return yedek(new Error('WebGL bağlamı tekrar tekrar kayboluyor'));
    sessionStorage.setItem('sifirlama', Date.now()); sessionStorage.setItem('konum', JSON.stringify([p.x, p.y, p.z, o.aci, o.suzul, geceH])); document.body.classList.add('yukleniyor'); setTimeout(() => location.reload(), 400);
  });
  const eski = sessionStorage.getItem('konum'); sessionStorage.removeItem('konum');
  const ilk = location.hash.slice(1); if (duraklar.some((d) => d.id === ilk)) { const d = duraklar.find((q) => q.id === ilk); p.set(d.on.x, F.zemin(d.on.x, d.on.z, 99), d.on.z); o.yerde = true; o.suzul = false; o.aci = Math.atan2(d.x - p.x, d.z - p.z); K.hy = K.yaw = o.aci + Math.PI; K.poz.set(d.on.x * 1.2, p.y + 12, d.on.z * 1.2); ac(d); }
  else if (eski) { const [x, y, z, a, s, g] = JSON.parse(eski); p.set(x, y, z); o.aci = a; o.suzul = s; K.hy = K.yaw = a + Math.PI; K.poz.set(x, y + 4, z); K.hedef.copy(p); if (g) geceGec(); }
  adim(0.016); ciz.compile(sahne, kam); ciz.render(sahne, kam); document.body.classList.remove('yukleniyor'); tuv.focus({ preventScroll: true });
  window.ada = { p, o, K, git, ac: (id) => ac(duraklar.find((d) => d.id === id)), kapat, geceGec, katman, ciz, adim, duraklar, sunumBasla, arac, bin, in: in_, aracCagir, gorev }; // konsoldan kurcalamak isteyenlere
  son = performance.now(); requestAnimationFrame(dongu);
}
basla().catch(yedek);
