// "Kil" seti: basit şekilleri renklendirip tek parça geometriye birleştirir (az çizim çağrısı = akıcı sahne)
import * as T from '../vendor/three.min.js';

export const YAZI = '"Overpass", "Segoe UI", sans-serif';
export const MOBIL = matchMedia('(pointer: coarse)').matches || innerWidth < 760;

// Tüm sahnenin paylaştığı shader değişkenleri
export const ortak = {
  uZaman: { value: 0 },
  uGece: { value: 0 },
  uMod: { value: 0 },      // 0 arazi, 1 yükselti, 2 eğim
  uEskiMod: { value: 0 },
  uDalga: { value: new T.Vector3(0, 0, 999) }, // x, z, yarıçap
};

export const kilMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0 });
export const isikMat = new T.MeshBasicMaterial({ vertexColors: true });
export const camMat = new T.MeshStandardMaterial({ color: '#d8f1f2', roughness: 0.08, transparent: true, opacity: 0.28, depthWrite: false });

const _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _p = new T.Vector3(), _s = new T.Vector3(), _c = new T.Color(), _c2 = new T.Color();

export class Kil {
  constructor(mat = kilMat) { this.mat = mat; this.parca = []; }
  // geo: geometri, renk: css renk, p: konum, r: dönüş, s: ölçek (sayı ya da [x,y,z]), yan: yan yüz rengi (ekstrüzyon için)
  ekle(geo, renk, p = [0, 0, 0], r = [0, 0, 0], s = 1, yan = null) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    const n = g.attributes.position.count, nor = g.attributes.normal, col = new Float32Array(n * 3);
    _c.set(renk); if (yan) _c2.set(yan);
    for (let i = 0; i < n; i++) (yan && Math.abs(nor.getZ(i)) < 0.8 ? _c2 : _c).toArray(col, i * 3);
    g.setAttribute('color', new T.BufferAttribute(col, 3));
    _s.set(...(Array.isArray(s) ? s : [s, s, s]));
    _m.compose(_p.set(...p), _q.setFromEuler(_e.set(...r)), _s);
    g.applyMatrix4(_m); g.morphAttributes = {}; g.clearGroups();
    this.parca.push(g); return this;
  }
  bitir(golge = true) {
    const m = new T.Mesh(T.mergeGeometries(this.parca), this.mat);
    this.parca.forEach((g) => g.dispose()); this.parca = [];
    m.castShadow = golge; m.receiveShadow = golge; return m;
  }
}

// ---- kısa şekil adları
export const kutu = (w, h, d, r = 0.06) => { const k = Math.min(r, w / 2.01, h / 2.01, d / 2.01); return k < 0.012 ? new T.BoxGeometry(w, h, d) : new T.RoundedBoxGeometry(w, h, d, 2, k); };
export const sil = (ru, ra, h, n = 20) => new T.CylinderGeometry(ru, ra, h, n);
export const koni = (r, h, n = 16) => new T.ConeGeometry(r, h, n);
export const kure = (r, n = 20) => new T.SphereGeometry(r, n, Math.max(8, Math.round(n * 0.7)));
export const yarimKure = (r, a = Math.PI / 2, n = 20) => new T.SphereGeometry(r, n, 12, 0, Math.PI * 2, 0, a);
export const kapsul = (r, h, n = 12) => new T.CapsuleGeometry(r, h, 5, n);
export const simit = (R, r, n = 28, a = Math.PI * 2) => new T.TorusGeometry(R, r, 10, n, a);
export const boru = (noktalar, r, n = 32, kapali = false) => new T.TubeGeometry(new T.CatmullRomCurve3(noktalar.map((p) => new T.Vector3(...p)), kapali), n, r, 7, kapali);
export const torna = (pr, n = 28) => new T.LatheGeometry(pr.map((p) => new T.Vector2(...p)), n);
export const kalip = (sekil, d, pah = 0.04, n = 8) => new T.ExtrudeGeometry(sekil, { depth: d, bevelEnabled: pah > 0, bevelThickness: pah, bevelSize: pah, bevelSegments: 2, curveSegments: n });
export const cokgen = (pts) => new T.Shape(pts.map((p) => new T.Vector2(...p)));
// İki nokta arası çubuk
export function cubuk(kil, a, b, r, renk, r2 = r) {
  const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), L = d.length();
  const e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()));
  return kil.ekle(sil(r2, r, L, 10), renk, A.add(B).multiplyScalar(0.5).toArray(), [e.x, e.y, e.z]);
}

// ---- tuvalden doku
export function tuval(w, h, ciz) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); ciz(x, w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.tuval = c; t.x = x; return t;
}
export function pano(w, h, doku, isik = false) {
  const M = isik ? T.MeshBasicMaterial : T.MeshStandardMaterial;
  return new T.Mesh(new T.PlaneGeometry(w, h), new M({ map: doku, ...(isik ? {} : { roughness: 0.8 }) }));
}
export function sigdir(x, metin, maxW, boy, kalin = 700) {
  do { x.font = `${kalin} ${boy}px ${YAZI}`; boy -= 2; } while (x.measureText(metin).width > maxW && boy > 12);
  return boy + 2;
}
export function yuvarlak(x, a, b, w, h, r) { x.beginPath(); x.roundRect(a, b, w, h, r); }

// Trafik levhası dokusu: zemin rengi + beyaz iç çerçeve
export function levhaDoku(ust, alt, renk) {
  return tuval(1024, 300, (x, w, h) => {
    x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
    x.fillStyle = renk; yuvarlak(x, 12, 12, w - 24, h - 24, 34); x.fill();
    x.strokeStyle = '#fff'; x.lineWidth = 9; yuvarlak(x, 28, 28, w - 56, h - 56, 24); x.stroke();
    x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.textAlign = 'left';
    sigdir(x, ust, w - 130, 104, 800); x.fillText(ust, 66, alt ? h * 0.4 : h * 0.53);
    if (alt) { x.globalAlpha = 0.88; sigdir(x, alt, w - 130, 56, 500); x.fillText(alt, 68, h * 0.73); }
  });
}

// ---- rastgelelik ve gürültü (her açılışta aynı ada)
export function rastgele(t) { return () => { t |= 0; t = (t + 0x6d2b79f5) | 0; let r = Math.imul(t ^ (t >>> 15), 1 | t); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
const kar = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export function gurultu(x, y) {
  const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g);
  return (kar(i, j) * (1 - f) + kar(i + 1, j) * f) * (1 - g) + (kar(i, j + 1) * (1 - f) + kar(i + 1, j + 1) * f) * g;
}
export const yumusak = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const kar01 = (a, b, t) => a + (b - a) * t;
export const sonum = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export { T };
