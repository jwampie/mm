// Ada: yükseklik modeli, yollar, arazi/deniz/gökyüzü shader'ları, bitki örtüsü
import { T, ortak, MOBIL, gurultu, yumusak, kar01, rastgele, Kil, kure, koni, sil, cubuk, kilMat } from './kil.js';
import { DURAKLAR, PATIKALAR, CEVRE_YOLU } from './veri.js';

export const BOY = 360;            // arazinin kenarı (m)
const N = 257;
const IZ = MOBIL ? 1024 : 2048;    // yol dokusu çözünürlüğü
export const MEYDAN = { x: 0, z: 6, r: 23 };

// ------------------------------------------------------------ peyzaj kimliği
// -1: kayalık alpin plato (Mühendislik, batı), 0: meydan ve geçiş, +1: Akdeniz kıyı çayırı (Tasarım, doğu).
// Kot, zemin, bitki, kaya ve mimari hep bu tek değerden türer. Aynı formül BIYOM_GLSL içinde de var.
export function biyom(x, z) {
  const q = x + 7 * Math.sin(z * 0.055);
  return Math.sign(q) * yumusak(14, 70, Math.abs(q)) * yumusak(21, 40, Math.hypot(x, z - 6));
}
const BIYOM_GLSL = 'float biyom(vec2 p){ float q=p.x+7.*sin(p.y*.055); return sign(q)*smoothstep(14.,70.,abs(q))*smoothstep(21.,40.,distance(p,vec2(0.,6.))); }';
const _a = new T.Color(), _b = new T.Color();
// [alpin, geçiş, Akdeniz] renklerini biyoma göre karıştırır
export const karisim = (b, [bati, orta, dogu]) => '#' + _a.set(orta).lerp(_b.set(b < 0 ? bati : dogu), Math.abs(b)).getHexString();

// ------------------------------------------------------------ yükseklik modeli
function hamYukseklik(x, z) {
  const b = biyom(x, z), A = Math.max(0, -b), D = Math.max(0, b);
  const aci = Math.atan2(z, x), d = Math.hypot(x, z);
  const kiyi = 138 + 9 * Math.sin(aci * 3 + 1.2) + 6 * Math.sin(aci * 5 + 0.4) + 10 * (gurultu(x / 26 + 9, z / 26 + 4) - 0.5);
  const ada = yumusak(kiyi + 12 - 5 * A, kiyi - 22 + 12 * A - 14 * D, d); // batıda falez, doğuda yayvan kumsal
  let h = -8 + ada * 10.6;
  h += ada * (gurultu(x / 34 + 3, z / 34 + 7) * 5.5 + gurultu(x / 13, z / 13) * 1.2 - 2.4) * (1 - 0.6 * D);
  // alpin plato: kaya basamakları. Akdeniz: uzun, alçak dalgalar
  const q = gurultu(x / 36 + 21, z / 36 + 5) * 3.4, kat = Math.floor(q) + yumusak(0.6, 0.88, q - Math.floor(q));
  h += A * ada * (4.2 + kat * 3.3 + gurultu(x / 6, z / 6) * 0.9) + D * ada * (gurultu(x / 42 + 3, z / 42) * 2 - 0.5);
  const m = Math.hypot(x * 0.92, z + 91), tepe = Math.exp(-((m / 27) ** 2));
  h += tepe * 36 + Math.exp(-((Math.hypot(x - 36, z + 88) / 20) ** 2)) * 10 + Math.exp(-((Math.hypot(x + 38, z + 86) / 16) ** 2)) * 17;
  h += tepe * (gurultu(x / 7, z / 7) - 0.5) * 6 * (1 + A * 1.5 - D * 0.7);
  // köprünün altındaki boğaz ve iki yakadaki burunlar
  h = kar01(h, Math.min(h, -6), 1 - yumusak(0.55, 1, Math.hypot((x + 119) / 21, (z - 4) / 34)));
  for (const [a, e] of [[-114, 52], [-113, -45]]) h = kar01(h, Math.max(h, 9), 1 - yumusak(6, 17, Math.hypot(x - a, z - e)));
  return h;
}
export const OTOPARK = { x: 14.5, z: -1.5, aci: 0.6 };
export const SIGINAK = { x: -85, z: 6, r: 4.5 }, DEGIRMEN = { x: 103, z: -3, r: 4.5 };
const ORTAK_KOT = { iha: 'ytu', dl: 'ytu' }; // YTÜ'nün yanındaki küçük duraklar onunla aynı düzlükte
const duzler = [{ x: MEYDAN.x, z: MEYDAN.z, r: MEYDAN.r }, { x: 0, z: -91, r: 4 }, SIGINAK, DEGIRMEN, ...DURAKLAR.map((d) => ({ x: d.konum[0], z: d.konum[1], r: d.r, meydan: d.meydan, kot: ORTAK_KOT[d.id], kutu: d.kutu && { en: d.kutu[0] / 2 + 1.2, boy: d.kutu[1] / 2 + 1.2, c: Math.cos(Math.atan2(-d.konum[0], 14 - d.konum[1])), s: Math.sin(Math.atan2(-d.konum[0], 14 - d.konum[1])) } }))];
// Düzlüğün kenarına uzaklık (içeride eksi); dikdörtgen binalarda kutuya göre
const kenara = (p, x, z) => {
  const dx = x - p.x, dz = z - p.z; if (!p.kutu) return Math.hypot(dx, dz) - p.r;
  const { en, boy, c, s } = p.kutu, a = Math.abs(dx * c - dz * s) - en, b = Math.abs(dx * s + dz * c) - boy; return a < 0 && b < 0 ? Math.max(a, b) : Math.hypot(Math.max(0, a), Math.max(0, b));
};
duzler.forEach((p) => { const k = p.kot ? DURAKLAR.find((d) => d.id === p.kot).konum : [p.x, p.z]; p.h = p.meydan ? duzler[0].h : Math.max(2.2, hamYukseklik(...k)); });
function duzle(h, x, z) {
  for (const p of duzler) {
    const d = kenara(p, x, z);
    if (d < 10) h = kar01(h, p.h, 1 - yumusak(0, 10, d));
  }
  return h;
}

// ------------------------------------------------------------ yollar ve patikalar
const nokta = (p) => (typeof p === 'string' ? DURAKLAR.find((d) => d.id === p).konum : p);
export const patikalar = PATIKALAR.map((p) => new T.CatmullRomCurve3(p.map(nokta).map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal'));
export const cevreYolu = new T.CatmullRomCurve3(CEVRE_YOLU.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal');
cevreYolu.arcLengthDivisions = 800;
const YOL_L = cevreYolu.getLength(), KOPRU_S = (() => {
  const n = 1600; let s0 = 0, s1 = 0;
  for (let i = 0; i < n; i++) { const p = cevreYolu.getPointAt(i / n); if (p.x > -100) continue; if (!s0 && p.z <= 47) s0 = (i / n) * YOL_L; if (!s1 && p.z <= -39) s1 = (i / n) * YOL_L; }
  return [s0, s1];
})();

const izgara = new Float32Array(N * N), yeri = (i) => (i / (N - 1) - 0.5) * BOY;
for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) izgara[j * N + i] = hamYukseklik(yeri(i), yeri(j));
// Bir hattın (yol, patika) çevresini yumuşatılmış boy kesitine oturtur: basamaklı arazide yol zıplamaz
function hatlaraOtur(hatlar, ic, dis) {
  const en = new Float32Array(N * N).fill(1e9), kot = new Float32Array(N * N), ix = (v) => Math.min(N - 1, Math.max(0, Math.round((v / BOY + 0.5) * (N - 1))));
  for (const nok of hatlar) for (const [x, z, h] of nok) for (let j = ix(z - dis); j <= ix(z + dis); j++) for (let i = ix(x - dis); i <= ix(x + dis); i++) {
    const d = Math.hypot(yeri(i) - x, yeri(j) - z), k = j * N + i; if (d < en[k]) { en[k] = d; kot[k] = h; }
  }
  for (let k = 0; k < izgara.length; k++) if (en[k] < dis) izgara[k] = kar01(izgara[k], kot[k], 1 - yumusak(ic, dis, en[k]));
}
const yumusat = (H, yari, kapali) => {
  const n = H.length;
  for (let t = 0; t < 3; t++) { const E = H.slice(); for (let i = 0; i < n; i++) { let a = 0; for (let j = -yari; j <= yari; j++) a += E[kapali ? (i + j + n) % n : Math.min(n - 1, Math.max(0, i + j))]; H[i] = a / (2 * yari + 1); } }
  return H;
};
hatlaraOtur(patikalar.map((e) => { const p = e.getSpacedPoints(Math.ceil(e.getLength() / 1.2)), H = yumusat(p.map((q) => duzle(hamYukseklik(q.x, q.z), q.x, q.z)), 8, false); return p.map((q, i) => [q.x, q.z, H[i]]); }), 2, 7.5);
{
  const n = 440, P = Array.from({ length: n }, (_, i) => cevreYolu.getPointAt(i / n)), [s0, s1] = KOPRU_S, ust = (i) => (i / n) * YOL_L > s0 + 2 && (i / n) * YOL_L < s1 - 2;
  const H = P.map((q) => Math.max(2.1, duzle(hamYukseklik(q.x, q.z), q.x, q.z))), i0 = P.findIndex((_, i) => ust(i)) - 1; let i1 = i0 + 1; while (ust(i1)) i1++;
  for (let i = i0 + 1; i < i1; i++) H[i] = kar01(H[i0], H[i1], (i - i0) / (i1 - i0));
  yumusat(H, 13, true); hatlaraOtur([P.map((q, i) => [q.x, q.z, H[i]]).filter((_, i) => !ust(i))], 5.5, 15);
}
for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) izgara[j * N + i] = duzle(izgara[j * N + i], yeri(i), yeri(j));
export function yukseklik(x, z) {
  const u = Math.min(N - 1.001, Math.max(0, (x / BOY + 0.5) * (N - 1))), v = Math.min(N - 1.001, Math.max(0, (z / BOY + 0.5) * (N - 1)));
  const i = u | 0, j = v | 0, f = u - i, g = v - j, k = j * N + i;
  return (izgara[k] * (1 - f) + izgara[k + 1] * f) * (1 - g) + (izgara[k + N] * (1 - f) + izgara[k + N + 1] * f) * g;
}
export const egim = (x, z) => Math.hypot(yukseklik(x + 1, z) - yukseklik(x - 1, z), yukseklik(x, z + 1) - yukseklik(x, z - 1)) / 2;

// Köprü: yol uzunluğu cinsinden başlangıç/bitiş ve tabliye kotu
export const KOPRU = (() => {
  const [s0, s1] = KOPRU_S, uc = (s) => { const p = cevreYolu.getPointAt(s / YOL_L); return yukseklik(p.x, p.z) + 0.08; }, a = uc(s0), b = uc(s1);
  return { s0, s1, kot: (s) => { const t = Math.min(1, Math.max(0, (s - s0) / (s1 - s0))); return kar01(a, b, t) + 5.4 * Math.sin(Math.PI * t); } };
})();
// Tabliyenin altında kalan araziyi aşağı al
{
  const alt = []; for (let s = KOPRU.s0 + 3; s < KOPRU.s1 - 3; s += 2) { const p = cevreYolu.getPointAt(s / YOL_L); alt.push([p.x, p.z, KOPRU.kot(s) - 1.1]); }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = yeri(i), z = yeri(j); if (x > -98 || z > 52 || z < -44) continue; let en = 1e9, h = 0, s = 0; alt.forEach((a, n) => { const d = Math.hypot(a[0] - x, a[1] - z); if (d < en) { en = d; h = a[2]; s = n; } });
    const k = j * N + i; if (en < 13 && s && s < alt.length - 1) izgara[k] = kar01(izgara[k], Math.min(izgara[k], h), 1 - yumusak(7, 13, en));
  }
}
const kopruNokta = Array.from({ length: 50 }, (_, i) => cevreYolu.getPointAt((KOPRU.s0 + ((KOPRU.s1 - KOPRU.s0) * i) / 49) / cevreYolu.getLength()));
const kopruAlti = (x, z) => x < -100 && kopruNokta.some((p) => Math.hypot(p.x - x, p.z - z) < 8);
export const yolKotu = (s, x, z) => (s > KOPRU.s0 && s < KOPRU.s1 ? Math.max(KOPRU.kot(s), yukseklik(x, z)) : yukseklik(x, z));

function izDokusu() {
  const c = document.createElement('canvas'); c.width = c.height = IZ; const x = c.getContext('2d'), k = IZ / BOY;
  // asfalt köprünün altına boyanmaz
  const yolCiz = () => { const L = cevreYolu.getLength(), bas = KOPRU.s1 - 1, boy = L - (KOPRU.s1 - KOPRU.s0) + 2; x.beginPath(); for (let i = 0; i <= 700; i++) { const p = cevreYolu.getPointAt(((bas + (boy * i) / 700) % L) / L); x[i ? 'lineTo' : 'moveTo']((p.x / BOY + 0.5) * IZ, (p.z / BOY + 0.5) * IZ); } x.stroke(); };
  const disk = (px, pz, r, renk) => { x.fillStyle = renk; x.beginPath(); x.arc((px / BOY + 0.5) * IZ, (pz / BOY + 0.5) * IZ, r * k, 0, 7); x.fill(); };
  x.lineCap = x.lineJoin = 'round';
  // patika malzemesi: batıda granit mıcır, ortada kum, doğuda terrakota
  const P = (v) => (v / BOY + 0.5) * IZ, KENAR = ['#84898a', '#d9c79a', '#c98f68'];
  for (const [renk, w] of [[KENAR, 3.1], [['#b3b6b3', '#efe3bf', '#ecc6a0'], 2.4]]) { x.lineWidth = w * k; patikalar.forEach((e) => { const p = e.getSpacedPoints(90); for (let i = 1; i < p.length; i++) { x.strokeStyle = karisim(biyom(p[i].x, p[i].z), renk); x.beginPath(); x.moveTo(P(p[i - 1].x), P(p[i - 1].z)); x.lineTo(P(p[i].x), P(p[i].z)); x.stroke(); } }); }
  for (const p of duzler) if (p.kutu) { x.save(); x.translate(P(p.x), P(p.z)); x.transform(p.kutu.c, -p.kutu.s, p.kutu.s, p.kutu.c, 0, 0); x.fillStyle = '#b4b5ad'; x.fillRect(-p.kutu.en * k, -p.kutu.boy * k, p.kutu.en * 2 * k, p.kutu.boy * 2 * k); x.restore(); }
  [...DURAKLAR.filter((d) => !d.kutu).map((d) => [...d.konum, d.r]), [SIGINAK.x, SIGINAK.z, 3.6], [DEGIRMEN.x, DEGIRMEN.z, 3.6]].forEach(([a, b, q]) => { const t = biyom(a, b); disk(a, b, q + 0.5, karisim(t, KENAR)); disk(a, b, q, karisim(t, ['#c3c6c3', '#f3ead0', '#f3dcbd'])); });
  // pickup'ın park yeri ve meydana bağlantısı
  x.lineWidth = 3 * k; x.strokeStyle = '#efe3bf'; x.beginPath(); x.moveTo(P(OTOPARK.x), P(OTOPARK.z)); x.lineTo(P(9), P(5)); x.stroke();
  x.save(); x.translate(P(OTOPARK.x), P(OTOPARK.z)); x.rotate(-OTOPARK.aci); x.fillStyle = '#4a5259'; x.fillRect(-2 * k, -3.2 * k, 4 * k, 6.4 * k); x.strokeStyle = '#fff'; x.lineWidth = 0.16 * k; x.beginPath(); x.moveTo(-1.6 * k, 2.8 * k); x.lineTo(-1.6 * k, -2.8 * k); x.lineTo(1.6 * k, -2.8 * k); x.lineTo(1.6 * k, 2.8 * k); x.stroke(); x.restore();
  disk(MEYDAN.x, 12, 13, '#d9c79a'); disk(MEYDAN.x, 12, 12.4, '#f3ead0');
  // asfalt
  x.lineCap = 'butt'; for (const [renk, w] of [['#cfd3cf', 8.2], ['#4a5259', 7.4]]) { x.strokeStyle = renk; x.lineWidth = w * k; yolCiz(); }
  x.strokeStyle = '#fff'; x.lineWidth = 0.22 * k; x.setLineDash([2.4 * k, 2.6 * k]); yolCiz(); x.setLineDash([]);
  return c;
}
const izTuvali = izDokusu();
const izVeri = izTuvali.getContext('2d').getImageData(0, 0, IZ, IZ).data;
// Sürüş için zemin türü
const YOL_NOKTA = Array.from({ length: 330 }, (_, i) => cevreYolu.getPointAt(i / 330));
export function yuzey(x, z) {
  if (YOL_NOKTA.some((p) => Math.abs(p.x - x) < 4 && Math.abs(p.z - z) < 4 && Math.hypot(p.x - x, p.z - z) < 4)) return 'asfalt';
  if (izVar(x, z)) return 'patika'; const h = yukseklik(x, z), b = biyom(x, z); return h < 1.1 + Math.max(0, b) * 0.8 && b > -0.5 ? 'kum' : 'cim';
}
export const izVar = (x, z) => kopruAlti(x, z) || izVeri[((((z / BOY + 0.5) * IZ) | 0) * IZ + (((x / BOY + 0.5) * IZ) | 0)) * 4 + 3] > 20;

// ------------------------------------------------------------ arazi
const KATMAN_GLSL = /* glsl */`
  uniform float uMod, uEskiMod, uZaman, uGece; uniform vec3 uDalga; uniform sampler2D uIz;
  varying vec3 vYer; varying vec3 vNor;
  float rnd(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float grl(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+vec2(1,1)),f.x),f.y); }
  ${BIYOM_GLSL}
  vec3 sr(vec3 c){ return pow(c, vec3(2.2)); }
  float cizgi(float h, float k){ float q=h/k, w=fwidth(q); return 1.-smoothstep(.6,1.6,abs(fract(q-.5)-.5)/max(w,1e-5)); }
  vec3 hipso(float h){
    float q=floor(h/3.)*3.;
    vec3 c=mix(sr(vec3(.44,.70,.50)),sr(vec3(.74,.84,.56)),smoothstep(0.,6.,q));
    c=mix(c,sr(vec3(.97,.89,.60)),smoothstep(4.,12.,q)); c=mix(c,sr(vec3(.90,.64,.36)),smoothstep(10.,22.,q));
    c=mix(c,sr(vec3(.65,.38,.25)),smoothstep(20.,31.,q)); return mix(c,vec3(.95),smoothstep(31.,38.,q));
  }
  vec3 egimR(float ny){ float d=degrees(acos(clamp(ny,0.,1.))); d=floor(d/4.)*4.;
    vec3 c=mix(sr(vec3(.20,.55,.48)),sr(vec3(.62,.80,.42)),smoothstep(0.,8.,d)); c=mix(c,sr(vec3(.99,.82,.30)),smoothstep(6.,18.,d));
    return mix(c,sr(vec3(.83,.22,.20)),smoothstep(16.,38.,d)); }
  vec3 arazi(float h, vec3 n){
    float b=biyom(vYer.xz), A=max(0.,-b), D=max(0.,b);
    float g=grl(vYer.xz*.07), k=grl(vYer.xz*.9), o=grl(vYer.xz*.16+7.);
    // çayır: geçişte taze yeşil, batıda serin dağ otu, doğuda altın sarısı
    vec3 c=mix(sr(vec3(.64,.83,.49)),sr(vec3(.49,.73,.42)),smoothstep(.25,.75,g));
    c=mix(c,mix(sr(vec3(.56,.67,.47)),sr(vec3(.43,.57,.42)),smoothstep(.3,.7,g)),A);
    c=mix(c,mix(sr(vec3(.85,.78,.54)),sr(vec3(.68,.73,.46)),smoothstep(.3,.7,g)),D);
    c=mix(c,sr(vec3(.73,.63,.80)),D*smoothstep(.66,.78,o)*.55); // lavanta lekeleri
    c*=.96+.08*k;
    c=mix(c,sr(vec3(.80,.80,.56)),smoothstep(11.,20.,h+k*3.)*.8*(1.-A*.8));
    // kaya: batıda tabakalı, çatlaklı granit; doğuda yumuşak, açık kireçtaşı
    float tab=sin(h*4.2+grl(vYer.xz*.25)*5.)*.5+.5, cat=1.-smoothstep(0.,.035,abs(grl(vYer.xz*.55+h*.35)-.5));
    vec3 granit=mix(sr(vec3(.47,.50,.54)),sr(vec3(.68,.70,.71)),tab*.7+k*.3)*(1.-cat*.35);
    vec3 kirec=mix(sr(vec3(.95,.90,.79)),sr(vec3(.87,.77,.62)),smoothstep(.35,.75,grl(vYer.xz*.35+h*.2)));
    vec3 kaya=mix(sr(vec3(.74,.66,.57))*(.9+.2*k),granit,A); kaya=mix(kaya,kirec,D);
    c=mix(c,kaya,1.-smoothstep(.66+A*.12,.80+A*.13,n.y));
    c=mix(c,granit,A*smoothstep(.60,.70,grl(vYer.xz*.11+31.)+k*.08)*.9); // platoda açığa çıkan kaya
    c=mix(c,sr(vec3(.95,.94,.90)),smoothstep(29.-A*4.,34.-A*4.,h+k*3.));
    float kum=1.+D*.9-A*.5; c=mix(mix(sr(vec3(.95,.88,.70)),granit*.8,A),c,smoothstep(.75*kum,1.5*kum,h+k*.5));
    return c*mix(1.,.5,smoothstep(0.,-5.,h));
  }
  vec3 katman(float m, float h, vec3 n){
    vec4 iz=texture2D(uIz, vYer.xz/${BOY}.+.5);
    vec3 c = m<.5 ? arazi(h,n) : (m<1.5 ? hipso(h) : egimR(n.y));
    c=mix(c, m<.5 ? iz.rgb : mix(c, vec3(1.), .55), iz.a*(m<.5?1.:.75));
    float duz=smoothstep(.00001,.00008,1.-n.y), ince=cizgi(h,1.)*duz, kalin=cizgi(h,5.)*duz;
    float g = m<.5 ? .10 : .42;
    c=mix(c, m<.5 ? sr(vec3(.36,.47,.28)) : sr(vec3(.30,.20,.13)), (ince*g + kalin*(m<.5?.16:.5))*(1.-iz.a*.9)*step(.3,h));
    return c;
  }`;

export function araziYap() {
  const n = MOBIL ? 180 : 256;
  const g = new T.PlaneGeometry(BOY, BOY, n, n).rotateX(-Math.PI / 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, yukseklik(p.getX(i), p.getZ(i)));
  g.computeVertexNormals();
  const iz = new T.CanvasTexture(izTuvali); iz.flipY = false; iz.colorSpace = T.SRGBColorSpace; iz.anisotropy = 8;
  const m = new T.MeshLambertMaterial();
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, ortak, { uIz: { value: iz } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vYer; varying vec3 vNor;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvYer=position; vNor=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + KATMAN_GLSL).replace('#include <color_fragment>', /* glsl */`
      { float uz=distance(vYer.xz,uDalga.xy); vec3 nn=normalize(vNor);
        float yeni=step(uz,uDalga.z); diffuseColor.rgb=katman(mix(uEskiMod,uMod,yeni),vYer.y,nn);
        float halka=smoothstep(5.,0.,abs(uz-uDalga.z))*step(uDalga.z,330.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),halka*.8); }`);
  };
  const mesh = new T.Mesh(g, m); mesh.receiveShadow = true; return mesh;
}

// ------------------------------------------------------------ deniz (derinlik eğrileri gerçek yükseklik modelinden)
export function denizYap(sis) {
  const half = new Uint16Array(N * N); for (let i = 0; i < half.length; i++) half[i] = T.DataUtils.toHalfFloat(izgara[i]);
  const dt = new T.DataTexture(half, N, N, T.RedFormat, T.HalfFloatType); dt.minFilter = dt.magFilter = T.LinearFilter; dt.needsUpdate = true;
  const m = new T.ShaderMaterial({
    uniforms: { ...ortak, uH: { value: dt }, uSis: sis }, transparent: true,
    vertexShader: 'varying vec3 vY; void main(){ vY=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vY,1.); }',
    fragmentShader: /* glsl */`
      uniform float uZaman,uGece; uniform sampler2D uH; uniform vec3 uSis; varying vec3 vY;
      float rnd(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float grl(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+vec2(1,1)),f.x),f.y); }
      void main(){
        vec2 u=vY.xz/${BOY}.+.5; float ic=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);
        float d=mix(8.,-texture2D(uH,u).r,ic); float g=grl(vY.xz*.12+uZaman*.12), g2=grl(vY.xz*.55-uZaman*.25);
        float q=d+(g-.5)*1.1;
        vec3 c=mix(vec3(.30,.72,.72),vec3(.09,.45,.62),smoothstep(0.,4.5,q)); c=mix(c,vec3(.035,.29,.50),smoothstep(4.,8.4,q));
        float band=abs(fract(q/1.9)-.5); c+=.07*smoothstep(.44,.5,band)*smoothstep(8.,3.,d);
        float kopuk=smoothstep(.42,.0,abs(d-.28-.22*sin(uZaman*.8+g*7.)))*step(.35,g2+.25); kopuk+=smoothstep(.16,0.,d)*.8;
        c=mix(c,vec3(.93,.98,.97),clamp(kopuk,0.,1.)*.85);
        float pr=smoothstep(.86,.93,grl(vY.xz*vec2(.35,1.1)+vec2(uZaman*.35,0.))); c+=pr*.10*(1.-uGece*.5);
        c*=mix(vec3(1.),vec3(.16,.24,.42),uGece);
        float uz=distance(vY,cameraPosition); c=mix(c,uSis,smoothstep(140.,520.,uz));
        gl_FragColor=vec4(c, mix(.80,1.,smoothstep(0.,2.5,d)));
        #include <colorspace_fragment>
      }` });
  const mesh = new T.Mesh(new T.PlaneGeometry(1800, 1800).rotateX(-Math.PI / 2), m); mesh.renderOrder = 1; return mesh;
}

// ------------------------------------------------------------ gökyüzü
export function gokYap(u) {
  const m = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: { ...ortak, ...u },
    vertexShader: 'varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: /* glsl */`
      uniform vec3 uUst,uSis,uGunes; uniform float uGece,uZaman; varying vec3 vD;
      float rnd(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7)))*43758.5453); }
      void main(){ vec3 d=normalize(vD); vec3 c=mix(uSis,uUst,pow(smoothstep(-.02,.62,d.y),.75));
        float s=dot(d,normalize(uGunes)); c+=mix(vec3(1.,.86,.60),vec3(.5,.6,.9),uGece)*(pow(max(s,0.),18.)*.22);
        c=mix(c,mix(vec3(1.,.97,.86),vec3(.92,.95,1.),uGece),smoothstep(.9982,.9988,s));
        vec3 q=d*130.; float y=step(.9965,rnd(floor(q)))*smoothstep(.42,.1,length(fract(q)-.5))*smoothstep(.02,.3,d.y); c+=y*uGece*(.6+.4*sin(uZaman*2.+rnd(floor(q)+1.)*40.));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }` });
  const mesh = new T.Mesh(new T.SphereGeometry(900, 32, 20), m); mesh.frustumCulled = false; mesh.renderOrder = -1; return mesh;
}

// ------------------------------------------------------------ bitki örtüsü
const duzdeMi = (x, z, pay) => duzler.some((p) => kenara(p, x, z) < pay);
// Durağın önündeki bakış koridoru: ağaçlar manzarayı kapatmasın
const onunde = (x, z) => DURAKLAR.some((d) => { const [a, b] = d.konum, L = Math.hypot(a, 14 - b) || 1, dx = x - a, dz = z - b, ile = (dx * -a + dz * (14 - b)) / L; return ile > 0 && ile < d.r + 20 && Math.hypot(dx, dz) ** 2 - ile * ile < (d.r * 0.75 + ile * 0.22) ** 2; });
export function cimYap() {
  const adet = MOBIL ? 6000 : 22000, r = rastgele(7), poz = [], nor = [];
  for (let i = 0; i < 4; i++) {
    const a = i * 1.7, c = Math.cos(a), s = Math.sin(a), e = 0.13 * (i % 2 ? 1 : -1), w = 0.035, h = 0.22 + (i % 3) * 0.07, ox = c * 0.1, oz = s * 0.1;
    poz.push(ox - c * w, 0, oz - s * w, ox + c * w, 0, oz + s * w, ox + e * s, h, oz - e * c); nor.push(0, 1, 0, 0, 1, 0, 0, 1, 0);
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(poz, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
  const m = new T.MeshLambertMaterial({ side: T.DoubleSide });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, ortak);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uZaman,uMod,uEskiMod; uniform vec3 uDalga;').replace('#include <begin_vertex>', /* glsl */`
      vec3 transformed=position; vec4 kok=instanceMatrix*vec4(0.,0.,0.,1.);
      float md=distance(kok.xz,uDalga.xy)<uDalga.z?uMod:uEskiMod; transformed*=step(md,.5);
      transformed.x+=sin(uZaman*1.8+kok.x*.35+kok.z*.22)*.16*position.y; transformed.z+=cos(uZaman*1.3+kok.z*.3)*.10*position.y;`)
      .replace('#include <defaultnormal_vertex>', 'vec3 transformedNormal=normalMatrix*vec3(0.,1.,0.);');
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;');
  };
  const im = new T.InstancedMesh(g, m, adet), o = new T.Object3D(), c = new T.Color(), cicek = { alpin: ['#ffffff', '#5b7fe0', '#e9e6f5'], gecis: ['#fff6d8', '#ffd24a', '#f28b82', '#9fc3ff'], akdeniz: ['#e5402f', '#e5402f', '#a583d6', '#ffd24a', '#ffffff'] };
  let k = 0;
  for (let d = 0; k < adet && d < adet * 12; d++) {
    const x = (r() - 0.5) * 290, z = (r() - 0.5) * 290, h = yukseklik(x, z);
    const b = biyom(x, z), A = Math.max(0, -b), D = Math.max(0, b);
    if (h < 1.5 + D * 0.9 || h > 19 || r() < A * 0.45 || izVar(x, z) || (gurultu(x / 9 + 40, z / 9) < 0.42 && r() < 0.85) || egim(x, z) > 0.6) continue;
    o.position.set(x, h - 0.03, z); o.rotation.y = r() * 6; o.scale.setScalar((0.8 + r() * 1.1) * (1 - A * 0.25 + D * 0.45)); o.updateMatrix(); im.setMatrixAt(k, o.matrix);
    const cc = A > r() ? cicek.alpin : D > r() ? cicek.akdeniz : cicek.gecis;
    if (r() < 0.05 + D * 0.13) c.set(cc[(r() * cc.length) | 0]); else c.setHSL(0.275 - A * 0.02 - D * 0.135 + r() * 0.03, 0.42 - A * 0.16 - D * 0.02 + r() * 0.08, 0.43 - A * 0.02 + D * 0.1 + r() * 0.09);
    im.setColorAt(k++, c);
  }
  im.count = k; im.receiveShadow = true; im.frustumCulled = false; return im;
}

// Türler: [biyom merkezi, yayılma, ağırlık, geometri, çarpışma yarıçapı, çarpışma boyu, en küçük ve en büyük ölçek]
function bitkiTurleri() {
  const K = () => new Kil(), ladin = K(), cam = K(), mugo = K(), melez = K(), top = K(), fistik = K(), selvi = K(), zeytin = K();
  ladin.ekle(sil(0.12, 0.2, 1.2, 7), '#6f5a4a', [0, 0.5, 0]); [[1.15, 1.7, 1.5, '#2f6657'], [0.98, 1.6, 2.45, '#377264'], [0.78, 1.5, 3.4, '#417f6e'], [0.55, 1.4, 4.3, '#4f8f7c'], [0.3, 1, 5.1, '#6aa391']].forEach(([a, h, y, c]) => ladin.ekle(koni(a, h, 8), c, [0, y, 0]));
  cam.ekle(sil(0.13, 0.2, 1.2, 8), '#8a6244', [0, 0.5, 0]); [[1.35, 1.9, 1.7, '#3f8a5f'], [1.08, 1.7, 2.7, '#489868'], [0.75, 1.5, 3.65, '#57a873']].forEach(([a, h, y, c]) => cam.ekle(koni(a, h, 12), c, [0, y, 0]));
  [[0, 0.35, 0, 0.75], [0.6, 0.28, 0.25, 0.52], [-0.55, 0.28, -0.2, 0.55], [0.1, 0.25, -0.6, 0.45]].forEach(([x, y, z, q], i) => mugo.ekle(new T.IcosahedronGeometry(q, 1), i % 2 ? '#4a7a5c' : '#3c6b52', [x, y, z], [0, i, 0], [1, 0.7, 1]));
  melez.ekle(sil(0.09, 0.16, 2.2, 7), '#7a6552', [0, 1, 0]); [[0.85, 1.3, 2, '#b99a3c'], [0.68, 1.3, 2.9, '#c7a945'], [0.45, 1.3, 3.8, '#d6ba58']].forEach(([a, h, y, c]) => melez.ekle(koni(a, h, 7), c, [0, y, 0]));
  top.ekle(sil(0.14, 0.22, 1.8, 8), '#8f6a4b', [0, 0.8, 0]).ekle(kure(1.15, 11), '#86bf5c', [0, 2.5, 0], [0, 0, 0], [1, 0.95, 1]).ekle(kure(0.75, 9), '#97cc69', [0.65, 2.95, 0.3]).ekle(kure(0.7, 9), '#78b253', [-0.7, 2.75, -0.2]);
  cubuk(fistik, [0, -0.1, 0], [0.18, 1.9, 0], 0.2, '#9a6a4c', 0.15); cubuk(fistik, [0.18, 1.9, 0], [0.05, 3.3, 0.1], 0.15, '#a87653', 0.1); cubuk(fistik, [0.16, 2.3, 0], [1, 3.4, 0.2], 0.08, '#a87653', 0.05); cubuk(fistik, [0.14, 2.4, 0], [-0.8, 3.4, -0.3], 0.08, '#a87653', 0.05);
  [[0.05, 3.75, 0, 1.5], [1.05, 3.65, 0.25, 0.95], [-0.95, 3.65, -0.3, 1], [0.1, 3.7, 1, 0.9], [0.2, 3.7, -1, 0.85]].forEach(([x, y, z, q], i) => fistik.ekle(kure(q, 9), ['#5f9447', '#6da352', '#568a42'][i % 3], [x, y, z], [0, 0, 0], [1, 0.42, 1]));
  selvi.ekle(sil(0.09, 0.12, 0.6, 7), '#7d5a42', [0, 0.2, 0]).ekle(kure(0.55, 10), '#3f6e45', [0, 2.5, 0], [0, 0, 0], [1, 4, 1]).ekle(kure(0.42, 8), '#4b7d4f', [0.14, 2, 0.12], [0, 0, 0], [1, 3.6, 1]);
  cubuk(zeytin, [0, -0.1, 0], [0.25, 0.8, 0.1], 0.24, '#8a7763', 0.17); cubuk(zeytin, [0.25, 0.8, 0.1], [-0.25, 1.6, 0], 0.15, '#8a7763', 0.09); cubuk(zeytin, [0.2, 0.8, 0.1], [0.8, 1.6, 0.2], 0.12, '#8a7763', 0.07);
  [[-0.4, 2, 0, 0.8], [0.75, 1.95, 0.25, 0.72], [0.1, 2.35, -0.35, 0.7], [0.2, 2, 0.65, 0.55]].forEach(([x, y, z, q], i) => zeytin.ekle(kure(q, 8), ['#9aae83', '#a9bb92', '#8b9f77'][i % 3], [x, y, z], [0, 0, 0], [1, 0.78, 1]));
  return [[-1, 0.75, 1, ladin, 0.35, 2.6, 0.75, 1.5], [-0.35, 0.45, 0.9, cam, 0.35, 2.2, 0.8, 1.4], [-1, 0.55, 0.55, mugo, 0.6, 0.6, 0.7, 1.3], [-0.85, 0.4, 0.35, melez, 0.3, 2.4, 0.8, 1.3], [0, 0.6, 1, top, 0.35, 2.2, 0.8, 1.4], [1, 0.65, 0.8, fistik, 0.35, 2.4, 0.85, 1.35], [0.9, 0.5, 0.6, selvi, 0.4, 3.5, 0.75, 1.25], [0.85, 0.6, 0.8, zeytin, 0.4, 1.8, 0.85, 1.3]];
}
export function agacYap(daire) {
  const r = rastgele(21), grup = new T.Group(), TUR = bitkiTurleri(), yerler = TUR.map(() => []), hep = [];
  const uygun = (x, z, pay) => [[0, 0], [pay, 0], [-pay, 0], [0, pay], [0, -pay]].every(([a, b]) => !izVar(x + a, z + b));
  const diz = (geo, liste, renk, golge = true) => {
    if (!liste.length) return; const im = new T.InstancedMesh(geo, kilMat, liste.length), o = new T.Object3D(), c = new T.Color();
    liste.forEach((y, j) => { o.position.set(y.x, y.h - 0.06, y.z); o.rotation.y = y.a; o.scale.setScalar(y.s); o.updateMatrix(); im.setMatrixAt(j, o.matrix); im.setColorAt(j, renk ? renk(y, c) : c.setScalar(0.88 + r() * 0.2)); });
    im.castShadow = golge; im.receiveShadow = true; im.frustumCulled = false; grup.add(im);
  };
  for (let d = 0; d < 7000 && hep.length < (MOBIL ? 230 : 390); d++) {
    const x = (r() - 0.5) * 270, z = (r() - 0.5) * 270, h = yukseklik(x, z), b = biyom(x, z), D = Math.max(0, b);
    if (h < 1.9 + D * 0.5 || h > 26 || gurultu(x / 24 + 70, z / 24 + 11) < 0.45 + D * 0.06 || duzdeMi(x, z, 3.5) || onunde(x, z) || egim(x, z) > 0.85 || !uygun(x, z, 2.2) || hep.some((a) => Math.hypot(a.x - x, a.z - z) < 3)) continue;
    const g = TUR.map(([m, y, w]) => w * Math.exp(-(((b - m) / y) ** 2) * 2.2)); if (h > 11) { g[4] = 0; g[0] += 0.5; } // yüksekte yalnız iğne yapraklı
    let q = r() * g.reduce((a, e) => a + e, 0), t = 0; while ((q -= g[t]) > 0 && t < g.length - 1) t++;
    const [cr, ch, s0, s1] = TUR[t].slice(4), s = s0 + r() * (s1 - s0), y = { x, z, h, s, a: r() * 6 }; yerler[t].push(y); hep.push(y); daire(x, z, cr * s, h + ch * s);
  }
  TUR.forEach((t, i) => diz(t[3].bitir().geometry, yerler[i]));

  // ---- kayalar: batıda köşeli granit blok, tabaka ve dikitler; doğuda yuvarlanmış kireçtaşı
  const blok = new Kil().ekle(new T.DodecahedronGeometry(0.75), '#ffffff', [0, 0.25, 0], [0.3, 0.4, 0], [1.3, 0.9, 1]).ekle(new T.DodecahedronGeometry(0.42), '#e6e6e6', [0.95, 0.1, 0.35], [1, 0, 0.4]);
  const tabaka = new Kil(); [[2, 0.4, 1.4, 0, 0.1], [1.7, 0.36, 1.25, 0.15, 0.44], [1.5, 0.4, 1, -0.05, 0.8], [0.95, 0.3, 0.8, 0.2, 1.12]].forEach(([w, h, d, x, y], i) => tabaka.ekle(new T.BoxGeometry(w, h, d), i % 2 ? '#e2e2e2' : '#ffffff', [x, y, 0], [0.05, i * 0.22, -0.07]));
  const dikit = new Kil(); [[0.6, 3, 0, 0], [0.42, 2, 0.6, 0.2], [0.36, 1.4, -0.5, 0.35], [0.3, 1, 0.1, -0.6]].forEach(([q, h, x, z], i) => dikit.ekle(sil(q * 0.22, q, h, 5), i % 2 ? '#dcdcdc' : '#ffffff', [x, h / 2 - 0.15, z], [0.06 * i, i, 0.08 * (i % 2 ? 1 : -1)]));
  const yuvar = new Kil().ekle(kure(0.75, 12), '#ffffff', [0, 0.16, 0], [0, 0, 0.1], [1.35, 0.66, 1]).ekle(kure(0.45, 10), '#f4eee4', [0.95, 0.08, 0.3], [0, 0, 0], [1.1, 0.7, 1]).ekle(kure(0.3, 8), '#efe6d8', [-0.7, 0.05, 0.6], [0, 0, 0], [1, 0.7, 1]);
  const kaya = [[], [], [], []], kayaSay = MOBIL ? 120 : 210; let n = 0;
  for (let d = 0; d < 6000 && n < kayaSay; d++) {
    const x = (r() - 0.5) * 288, z = (r() - 0.5) * 288, h = yukseklik(x, z), b = biyom(x, z), A = Math.max(0, -b);
    if (h < 0.1 || r() > 0.22 + A * 0.78 || duzdeMi(x, z, 2) || (onunde(x, z) && r() < 0.8) || !uygun(x, z, 1.8) || hep.some((a) => Math.hypot(a.x - x, a.z - z) < 1.6)) continue;
    const q = r(), t = b > 0.25 || r() > 0.5 + A * 0.5 ? 3 : q < 0.5 ? 0 : q < 0.82 ? 1 : 2, s = (0.5 + r() * 1.1) * (1 + A * 0.55); if (t === 2 && A < 0.5) continue;
    kaya[t].push({ x, z, h, s, a: r() * 6, b }); n++; daire(x, z, [0.85, 0.95, 0.6, 0.85][t] * s, h + [0.8, 1.2, 2.3, 0.55][t] * s);
  }
  const kayaRenk = (y, c) => c.set(karisim(y.b, ['#8f979d', '#b8ada0', '#f0e4cc'])).multiplyScalar(0.92 + r() * 0.16); [blok, tabaka, dikit, yuvar].forEach((k, i) => diz(k.bitir().geometry, kaya[i], kayaRenk));

  // ---- çalılar: batıda dağ gülü, doğuda lavanta kümeleri ve zakkum
  const lavanta = new Kil().ekle(kure(0.3, 8), '#8ea377', [0, 0.16, 0], [0, 0, 0], [1.1, 0.8, 1.1]); for (let i = 0; i < 9; i++) { const a = i * 2.4, q = 0.1 + i * 0.03; lavanta.ekle(koni(0.05, 0.5, 5), i % 2 ? '#8e6cc8' : '#a487d8', [Math.cos(a) * q, 0.55 + (i % 3) * 0.06, Math.sin(a) * q], [Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3]); }
  const cali = (yap, cic) => { const k = new Kil(); [[0, 0.35, 0, 0.5], [0.4, 0.28, 0.1, 0.38], [-0.35, 0.28, 0.15, 0.4]].forEach(([x, y, z, q]) => k.ekle(kure(q, 7), yap, [x, y, z])); for (let i = 0; i < 14; i++) { const a = i * 2.4, e = 0.25 + (i % 5) * 0.12, c = Math.sqrt(1 - (e - 0.2) ** 2); k.ekle(new T.OctahedronGeometry(0.085), cic[i % cic.length], [Math.cos(a) * 0.62 * c, e + 0.15, Math.sin(a) * 0.48 * c]); } return k; };
  const C = [[lavanta, []], [cali('#6f9a55', ['#f07fa8', '#ffffff', '#e85f8f']), []], [cali('#4c7056', ['#c94f86', '#d9689a']), []]], enCok = MOBIL ? 160 : 420; n = 0;
  for (let d = 0; d < 9000 && n < enCok; d++) {
    const x = (r() - 0.5) * 270, z = (r() - 0.5) * 270, h = yukseklik(x, z), b = biyom(x, z); if (Math.abs(b) < 0.15 || h < (b > 0 ? 2.1 : 1.6) || h > 22 || duzdeMi(x, z, 3.5) || !uygun(x, z, 0.8) || egim(x, z) > 0.8) continue;
    const t = b < 0 ? 2 : gurultu(x / 11 + 90, z / 11 + 4) > 0.52 ? 0 : 1; if (r() > [b, b * 0.12, -b * 0.35][t]) continue; C[t][1].push({ x, z, h, s: (t ? 0.7 : 0.85) + r() * 0.6, a: r() * 6 }); n++;
  }
  C.forEach(([k, l]) => diz(k.bitir().geometry, l, null, false));
  return grup;
}

// ------------------------------------------------------------ pafta: menü ve küçük harita için eşyükselti haritası
export function paftaCiz(b) {
  const c = document.createElement('canvas'); c.width = c.height = b; const x = c.getContext('2d'), im = x.createImageData(b, b), d = im.data;
  const H = new Float32Array((b + 1) * (b + 1)), S = 310; // gösterilen alan (m)
  for (let j = 0; j <= b; j++) for (let i = 0; i <= b; i++) H[j * (b + 1) + i] = yukseklik((i / b - 0.5) * S, (j / b - 0.5) * S);
  const renk = [[0, [197, 224, 170]], [4, [215, 230, 178]], [9, [240, 232, 188]], [16, [232, 205, 152]], [26, [209, 166, 120]], [36, [245, 240, 232]]];
  for (let j = 0; j < b; j++) for (let i = 0; i < b; i++) {
    const k = j * (b + 1) + i, h = H[k], sag = H[k + 1], alt = H[k + b + 1]; let t;
    if (h < 0.35) { const q = Math.min(1, -h / 8 + 0.05); t = [150 - 45 * q, 205 - 40 * q, 222 - 18 * q]; if (Math.floor(h / 2) !== Math.floor(sag / 2) || Math.floor(h / 2) !== Math.floor(alt / 2)) t = t.map((v) => v + 18); if ((sag >= 0.35) || (alt >= 0.35)) t = [58, 110, 140]; }
    else {
      let a = 0; while (a < renk.length - 2 && h > renk[a + 1][0]) a++;
      const f = Math.min(1, (h - renk[a][0]) / (renk[a + 1][0] - renk[a][0])), g = Math.max(-22, Math.min(22, (sag - h + alt - h) * 26)); t = renk[a][1].map((v, q) => v + (renk[a + 1][1][q] - v) * f + g);
      const kes = (e) => Math.floor(h / e) !== Math.floor(sag / e) || Math.floor(h / e) !== Math.floor(alt / e);
      const bi = biyom((i / b - 0.5) * S, (j / b - 0.5) * S), zem = bi < 0 ? [176, 186, 184] : [240, 214, 146], w = Math.abs(bi) * 0.5; t = t.map((v, q) => v * (1 - w) + (zem[q] + g) * w);
      if (kes(5)) t = t.map((v, q) => v * 0.5 + [135, 90, 55][q] * 0.5); else if (b > 400 && kes(1)) t = t.map((v, q) => v * 0.78 + [150, 105, 70][q] * 0.22);
    }
    const o = (j * b + i) * 4; d[o] = t[0]; d[o + 1] = t[1]; d[o + 2] = t[2]; d[o + 3] = 255;
  }
  x.putImageData(im, 0, 0);
  const P = (p) => [(p.x / S + 0.5) * b, (p.z / S + 0.5) * b], ciz = (e, n) => { x.beginPath(); e.getSpacedPoints(n).forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](...P(p))); x.stroke(); };
  x.lineJoin = x.lineCap = 'round'; x.strokeStyle = '#fffdf3'; x.lineWidth = b / 190; patikalar.forEach((e) => ciz(e, 40));
  x.strokeStyle = '#8c3b2e'; x.lineWidth = b / 85; ciz(cevreYolu, 260); x.strokeStyle = '#f2b04c'; x.lineWidth = b / 150; ciz(cevreYolu, 260);
  c.S = S; return c;
}

// Meydandaki taş döşeme ve pusula gülü (yakından bakıldığı için kendi dokusu var)
export function meydanYap() {
  const b = MOBIL ? 1024 : 2048, R = 12.4, c = document.createElement('canvas'); c.width = c.height = b; const x = c.getContext('2d'), k = b / 2 / R, r = rastgele(3); x.translate(b / 2, b / 2);
  x.fillStyle = '#cdb98a'; x.beginPath(); x.arc(0, 0, R * k, 0, 7); x.fill();
  const tas = ['#f5ecd4', '#f0e5c8', '#ebdfbe', '#f7f0dc'];
  for (let i = 0; i < 11; i++) { const r0 = 1.3 + i, n = Math.round((r0 + 0.5) * 5.2), kay = (i % 2) * 0.5; if (r0 + 1 > R) break; for (let j = 0; j < n; j++) { const a = ((j + kay) / n) * Math.PI * 2, e = (Math.PI * 2) / n, p = 0.035; x.fillStyle = i === 4 || i === 9 ? (j % 2 ? '#0d4f9e' : '#f7f0dc') : tas[(r() * 4) | 0]; x.beginPath(); x.arc(0, 0, (r0 + 1 - p) * k, a + p / r0, a + e - p / r0); x.arc(0, 0, (r0 + p) * k, a + e - p / r0, a + p / r0, true); x.fill(); } }
  x.fillStyle = '#f7f0dc'; x.beginPath(); x.arc(0, 0, 5.2 * k, 0, 7); x.fill(); x.strokeStyle = '#0d4f9e'; x.lineWidth = 0.09 * k; for (const q of [4.95, 4.2]) { x.beginPath(); x.arc(0, 0, q * k, 0, 7); x.stroke(); }
  for (let i = 0; i < 72; i++) { x.save(); x.rotate((i * Math.PI) / 36); x.fillStyle = '#0d4f9e'; x.fillRect(-0.025 * k, -4.95 * k, 0.05 * k, (i % 6 ? 0.25 : 0.5) * k); x.restore(); }
  for (const tek of [1, 0]) for (let i = tek; i < 8; i += 2) { x.save(); x.rotate((i * Math.PI) / 4); const L = (i % 2 ? 2.9 : 4.1) * k; for (const s of [1, -1]) { x.fillStyle = s > 0 ? (i ? '#0d4f9e' : '#d8443c') : i ? '#9fc0e4' : '#f3a49d'; x.beginPath(); x.moveTo(0, 0); x.lineTo(s * 0.62 * k, -0.95 * k); x.lineTo(0, -L); x.fill(); } x.restore(); }
  x.fillStyle = '#0d4f9e'; x.font = `800 ${0.62 * k}px Overpass, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; [['K', 0, -1], ['D', 1, 0], ['G', 0, 1], ['B', -1, 0]].forEach(([h, a, e]) => { x.fillStyle = '#f7f0dc'; x.beginPath(); x.arc(a * 4.57 * k, e * 4.57 * k, 0.48 * k, 0, 7); x.fill(); x.fillStyle = h === 'K' ? '#d8443c' : '#0d4f9e'; x.fillText(h, a * 4.57 * k, e * 4.57 * k + 0.06 * k); });
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 16; const m = new T.Mesh(new T.CircleGeometry(R, 72).rotateX(-Math.PI / 2), new T.MeshLambertMaterial({ map: t })); m.position.set(0, yukseklik(0, 12) + 0.035, 12); m.receiveShadow = true; return m;
}
