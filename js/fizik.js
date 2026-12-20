// Küçük çarpışma sistemi: daireler ve döndürülmüş kutular. Üstlerine çıkılabilir.
import { yukseklik } from './arazi.js';

export const engeller = [];
export const devrilen = []; // { mesh, engel }: araç çarpınca devrilen küçük nesneler
export const daire = (x, z, r, ust, alt = -99) => { const e = { x, z, r, R: r, ust, alt }; engeller.push(e); return e; };
export const kutuEngel = (x, z, w, d, aci, ust, alt = -99) => {
  const e = { x, z, hw: w / 2, hd: d / 2, c: Math.cos(aci), s: Math.sin(aci), R: Math.hypot(w, d) / 2, ust, alt, kutu: true };
  engeller.push(e); return e;
};
const BASAMAK = 0.55;

function icinde(e, x, z, pay) {
  const dx = x - e.x, dz = z - e.z;
  if (Math.abs(dx) > e.R + pay || Math.abs(dz) > e.R + pay) return false;
  if (!e.kutu) return dx * dx + dz * dz < (e.r + pay) ** 2;
  return Math.abs(dx * e.c - dz * e.s) < e.hw + pay && Math.abs(dx * e.s + dz * e.c) < e.hd + pay;
}

// Ayağın altındaki en yüksek zemin
export function zemin(x, z, y) {
  let h = yukseklik(x, z);
  for (const e of engeller) if (e.ust > h && e.ust <= y + BASAMAK && icinde(e, x, z, 0.12)) h = e.ust;
  return h;
}

// Gövdeyi engellerin dışına iter
export function carpis(p, r, boy = 1.6) {
  for (const e of engeller) {
    if (p.y >= e.ust - BASAMAK || p.y + boy <= e.alt || !icinde(e, p.x, p.z, r)) continue;
    const dx = p.x - e.x, dz = p.z - e.z;
    if (!e.kutu) {
      const d = Math.hypot(dx, dz) || 0.001, k = (e.r + r) / d; p.x = e.x + dx * k; p.z = e.z + dz * k;
    } else {
      let a = dx * e.c - dz * e.s, b = dx * e.s + dz * e.c;
      const ax = e.hw + r - Math.abs(a), bz = e.hd + r - Math.abs(b);
      if (ax < bz) a += Math.sign(a || 1) * ax; else b += Math.sign(b || 1) * bz;
      p.x = e.x + a * e.c + b * e.s; p.z = e.z - a * e.s + b * e.c;
    }
  }
}

// Kamera ışını bir engele girerse oranı kısalt
export function kameraOrani(ax, ay, az, bx, by, bz) {
  for (let i = 3; i <= 14; i++) {
    const t = i / 14, x = ax + (bx - ax) * t, y = ay + (by - ay) * t, z = az + (bz - az) * t;
    for (const e of engeller) if (e.R > 0.9 && y < e.ust + 0.1 && y > e.alt && icinde(e, x, z, 0.15)) return Math.max(0.2, (i - 1) / 14);
  }
  return 1;
}
