// Küçük ses motoru: rüzgâr, adım ve olay sesleri. Dosya yok, hepsi WebAudio. Varsayılan kapalı.
let c, ana, ruzgar, suz, acik = false, adim = 0;
export function sesAcKapa() {
  if (!c) {
    c = new (window.AudioContext || window.webkitAudioContext)(); ana = c.createGain(); ana.gain.value = 0; ana.connect(c.destination);
    const n = c.createBuffer(1, c.sampleRate * 3, c.sampleRate), d = n.getChannelData(0); let s = 0; for (let i = 0; i < d.length; i++) { s = 0.97 * s + 0.03 * (Math.random() * 2 - 1); d[i] = s * 6; }
    const k = c.createBufferSource(); k.buffer = n; k.loop = true; suz = c.createBiquadFilter(); suz.type = 'bandpass'; suz.frequency.value = 300; ruzgar = c.createGain(); ruzgar.gain.value = 0.02; k.connect(suz).connect(ruzgar).connect(ana); k.start();
  }
  acik = !acik; c.resume(); ana.gain.setTargetAtTime(acik ? 0.7 : 0, c.currentTime, 0.1); return acik;
}
function nota(f, t = 0, sure = 0.3, g = 0.12, tip = 'sine', f2 = f) { const o = c.createOscillator(), k = c.createGain(), z = c.currentTime + t; o.type = tip; o.frequency.setValueAtTime(f, z); o.frequency.exponentialRampToValueAtTime(f2, z + sure); k.gain.setValueAtTime(0, z); k.gain.linearRampToValueAtTime(g, z + 0.012); k.gain.exponentialRampToValueAtTime(0.0001, z + sure); o.connect(k).connect(ana); o.start(z); o.stop(z + sure + 0.02); }
const S = {
  ac: () => [523, 659, 784].forEach((f, i) => nota(f, i * 0.07, 0.5, 0.09)), kapat: () => nota(520, 0, 0.18, 0.07, 'sine', 330), zipla: () => nota(240, 0, 0.16, 0.09, 'triangle', 420), kanat: () => nota(160, 0, 0.3, 0.14, 'triangle', 90), vur: () => nota(170, 0, 0.12, 0.25, 'sine', 70),
  deklansor: () => { nota(1900, 0, 0.04, 0.12, 'square', 900); nota(1300, 0.07, 0.05, 0.1, 'square', 600); },
  korna: () => { nota(392, 0, 0.34, 0.1, 'square'); nota(494, 0, 0.34, 0.08, 'square'); }, kapi: () => { nota(120, 0, 0.1, 0.25, 'triangle', 60); nota(900, 0.02, 0.04, 0.04, 'square', 500); },
  gol: () => [523, 659, 784, 1047].forEach((f, i) => nota(f, i * 0.09, 0.4, 0.12, 'triangle')), hav: () => [0, 0.17].forEach((t) => nota(420, t, 0.1, 0.13, 'sawtooth', 190)), katman: () => nota(300, 0, 0.9, 0.08, 'sine', 900), bitti: () => [523, 659, 784, 1047, 1319].forEach((f, i) => nota(f, i * 0.12, 0.8, 0.1)), adim: () => nota(105 + Math.random() * 30, 0, 0.06, 0.1, 'sine', 60),
};
export const cal = (a) => { if (acik) S[a]?.(); };
let motor, motorK, motorF;
export function motorSes(calisiyor, hiz, gaz) {
  if (!acik || (!motor && !calisiyor)) return;
  if (!motor) { motor = c.createOscillator(); motor.type = 'sawtooth'; motorF = c.createBiquadFilter(); motorF.type = 'lowpass'; motorK = c.createGain(); motorK.gain.value = 0; motor.connect(motorF).connect(motorK).connect(ana); motor.start(); }
  const v = hiz / 8, vites = Math.min(3, Math.floor(v)), devir = v - vites * 0.72; motor.frequency.setTargetAtTime(42 + devir * 48 + gaz * 8, c.currentTime, 0.08); motorF.frequency.setTargetAtTime(220 + hiz * 22 + gaz * 260, c.currentTime, 0.1); motorK.gain.setTargetAtTime(calisiyor ? 0.05 + gaz * 0.04 : 0, c.currentTime, 0.12);
}
export function sesGuncelle(dt, hiz, yerde) {
  if (!acik) return; ruzgar.gain.setTargetAtTime(yerde ? 0.06 : 0.16 + hiz * 0.02, c.currentTime, 0.25); suz.frequency.setTargetAtTime(yerde ? 260 : 380 + hiz * 35, c.currentTime, 0.25);
  if (yerde && hiz > 1) { adim += dt * hiz; if (adim > 2.3) { adim = 0; S.adim(); } }
}
