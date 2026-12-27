// Ciels peints : c'est là que l'art de chaque époque s'exprime le plus librement.
import { T, canvas, texOf, rng } from './kit.js';
import { wool, pack } from './laine.js';
const W = 2048, H = 768, HZ = 690; // HZ : ligne d'horizon
const grad = (g, stops) => { const q = g.createLinearGradient(0, 0, 0, HZ); stops.forEach(([a, c]) => q.addColorStop(a, c)); g.fillStyle = q; g.fillRect(0, 0, W, H); };
const wrap = (x, r, fn) => { for (const d of [0, -W, W]) if (x + d > -r && x + d < W + r) fn(x + d); };
// Nuage peint d'un bloc sur un calque puis posé en transparence : pas de disques superposés visibles.
function puff(g, r, x, y, s, light, dark, n = 16) {
  const split = c => { const m = c.match(/rgba\((\d+),(\d+),(\d+),([\d.]+)\)/); return m ? [`rgb(${m[1]},${m[2]},${m[3]})`, +m[4]] : [c, 1]; }, [L, al] = split(light), [D] = split(dark), w = Math.ceil(s * 5.4), h = Math.ceil(s * 3), o = document.createElement('canvas'); o.width = w; o.height = h; const c = o.getContext('2d'), q = rng(Math.round(x * 7 + y));
  for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) { const a = (q() - .5) * 2, R = s * (.35 + q() * .5) * (1 - Math.abs(a) * .55); c.fillStyle = k ? L : D; c.beginPath(); c.arc(w / 2 + a * s * 1.7, h * .62 - (k ? s * .16 : 0) - q() * s * .4 * (1 - Math.abs(a)), R, 0, 7); c.fill(); }
  g.save(); g.globalAlpha = Math.min(1, al * 1.25); wrap(x, w / 2, X => g.drawImage(o, X - w / 2, y - h * .62)); g.restore();
}
function hills(g, r, y, amp, col, f = 3) { g.fillStyle = col; g.beginPath(); g.moveTo(0, H); const p = r() * 6; for (let x = 0; x <= W; x += 16) { const u = x / W * Math.PI * 2; g.lineTo(x, y - amp * (.5 + .3 * Math.sin(u * f + p) + .2 * Math.sin(u * (f * 2 + 1) + p * 2))); } g.lineTo(W, H); g.fill(); }
const skyline = (g, r, y, col, lo, hi, w0 = 24, roof) => { g.fillStyle = col; let x = 0; while (x < W) { const w = w0 + r() * w0 * 1.4, h = lo + r() * (hi - lo); g.fillRect(x, y - h, w + 1, H); if (roof) { g.beginPath(); g.moveTo(x - 2, y - h); g.lineTo(x + w / 2, y - h - w * .5); g.lineTo(x + w + 2, y - h); g.fill(); } if (r() < .4) g.fillRect(x + w * .7, y - h - 14, 5, 14); x += w; } };

const SKY = {
  prehistoire(g, r) {
    grad(g, [[0, '#3f9fd0'], [.6, '#8fd0e0'], [.9, '#ffe2b0'], [1, '#ffbf85']]);
    for (let i = 0; i < 110; i++) { const x = r() * W, y = 60 + r() * 520, s = 60 + r() * 200; g.fillStyle = `rgba(${r() < .5 ? '176,92,48' : '255,240,205'},${.03 + r() * .05})`; wrap(x, s, X => { g.beginPath(); g.ellipse(X, y, s, s * (.1 + r() * .14), (r() - .5) * .25, 0, 7); g.fill(); }); }
    // Animaux soufflés au pigment
    const beast = (x, y, s, horn) => { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = 'rgba(96,46,28,.42)'; g.fillStyle = 'rgba(150,70,36,.2)'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(-90, 12); g.bezierCurveTo(-70, -34, -20, -26, 10, -34); g.bezierCurveTo(40, -46, 58, -42, 74, -30); g.lineTo(100, -8); g.lineTo(90, 6); g.lineTo(64, -2); g.bezierCurveTo(56, 26, 20, 38, -20, 34); g.bezierCurveTo(-50, 40, -74, 40, -90, 12); g.fill(); g.stroke(); g.beginPath(); for (const [a, b] of [[-74, -86], [-52, -40], [34, 26], [50, 66]]) { g.moveTo(a, 30); g.lineTo(b, 72); } if (horn) { g.moveTo(74, -30); g.bezierCurveTo(78, -64, 104, -58, 110, -78); g.moveTo(66, -36); g.bezierCurveTo(60, -66, 82, -70, 84, -92); } g.stroke(); g.restore(); };
    beast(420, 300, 1.5, 1); beast(760, 250, 1.1, 0); beast(1360, 290, 1.35, 1); beast(1760, 240, 1, 0); beast(1040, 200, .9, 0);
    hills(g, r, HZ - 16, 90, '#c7a98f', 3); hills(g, r, HZ + 6, 60, '#9fae6a', 5);
  },
  gaule(g, r) {
    // Ciel en tesselles
    const n = 13; const col = (x, y) => { const v = y / HZ, sx = (x - 1420) / 150, sy = (y - 210) / 150, d = Math.hypot(sx, sy); if (d < .55) return [250, 214, 120]; if (d < 1 && Math.round(Math.atan2(sy, sx) * 16 / Math.PI) % 2) return [240, 178, 92]; const w = Math.sin(x / W * Math.PI * 12) * 20; if (Math.abs(y - 420 - w) < 16) return [250, 246, 232]; if (Math.abs(y - 470 - w) < 9) return [226, 232, 224]; return [52 + v * 130, 142 + v * 82, 214 + v * 24]; };
    g.fillStyle = '#dfeaf0'; g.fillRect(0, 0, W, H); for (let y = 0; y < HZ + 20; y += n) for (let x = 0; x < W; x += n) { const c = col(x, y), k = (r() - .5) * 24; g.fillStyle = `rgb(${c[0] + k},${c[1] + k},${c[2] + k})`; g.fillRect(x + 1, y + 1, n - 2, n - 2); }
    hills(g, r, HZ - 6, 86, '#93bfae', 3); hills(g, r, HZ + 12, 60, '#84b266', 5);
  },
  francs(g, r) {
    grad(g, [[0, '#4c74b0'], [.5, '#94b8dc'], [1, '#f4e6e4']]);
    // Rayons cloisonnés d'or et de grenat autour d'un soleil d'hiver
    const cx = 1080, cy = 300; for (let k = 6; k > 0; k--) { const R = 44 + k * 34, m = 8 + k * 6; for (let i = 0; i < m; i++) { const a = i / m * 6.283, b = (i + 1) / m * 6.283; g.beginPath(); g.arc(cx, cy, R, a, b); g.arc(cx, cy, R - 34, b, a, true); g.closePath(); g.fillStyle = ['rgba(142,30,44,', 'rgba(170,52,52,', 'rgba(64,92,120,'][(i + k) % 3] + (.62 - k * .075) + ')'; g.fill(); g.strokeStyle = `rgba(226,184,86,${.95 - k * .1})`; g.lineWidth = 3; g.stroke(); } } g.fillStyle = '#f5e3b0'; g.beginPath(); g.arc(cx, cy, 44, 0, 7); g.fill();
    for (let i = 0; i < 13; i++) puff(g, r, r() * W, 400 + r() * 190, 50 + r() * 60, 'rgba(238,236,230,.36)', 'rgba(130,142,158,.24)', 10);
    hills(g, r, HZ - 8, 80, '#b9c9dc', 3); g.fillStyle = '#6f95a0'; for (let x = 0; x < W; x += 13) { const h = 34 + r() * 46; g.beginPath(); g.moveTo(x - 10, H); g.lineTo(x + 3, HZ - h); g.lineTo(x + 16, H); g.fill(); }
  },
  moyenage(g, r) {
    grad(g, [[0, '#17348c'], [.55, '#2f62b8'], [.86, '#8fb3da'], [1, '#f0e0b2']]);
    // Fond d'enluminure : losanges et étoiles d'or
    g.strokeStyle = 'rgba(236,200,104,.3)'; g.lineWidth = 2; const s = 64; for (let x = -H; x < W + H; x += s) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 560, 560); g.moveTo(x, 0); g.lineTo(x - 560, 560); g.stroke(); }
    for (let j = 0; j < 17; j++) for (let i = 0; i < W / s; i++) { const x = i * s + (j % 2) * s / 2 + s / 2, y = j * s / 2, a = Math.max(0, 1 - y / 560); if (a <= 0) continue; g.fillStyle = `rgba(247,212,112,${a})`; g.beginPath(); for (let k = 0; k < 10; k++) { const q = k / 10 * 6.283 - 1.57, R = k % 2 ? 4 : 10; g.lineTo(x + Math.cos(q) * R, y + Math.sin(q) * R); } g.fill(); }
    for (let i = 0; i < 9; i++) { const x = r() * W, y = 440 + r() * 130, w = 90 + r() * 90; wrap(x, 260, X => { g.strokeStyle = '#f4f0e4'; g.lineWidth = 11; g.lineCap = 'round'; for (let k = 0; k < 3; k++) { g.beginPath(); for (let u = -w; u <= w; u += 6) g.lineTo(X + u + k * 24, y + k * 14 + Math.sin(u * .08) * 7); g.stroke(); } }); }
    skyline(g, r, HZ + 6, '#8b84a4', 20, 54, 24, 1); skyline(g, r, HZ + 26, '#6c5f78', 16, 44, 30, 1);
  },
  renaissance(g, r) {
    grad(g, [[0, '#4a9fd4'], [.45, '#93cde4'], [.82, '#e4f0dc'], [1, '#ffe2b4']]);
    for (let i = 0; i < 15; i++) puff(g, r, r() * W, 170 + r() * 360, 40 + r() * 66, 'rgba(255,253,246,.8)', 'rgba(178,190,214,.36)', 14);
    hills(g, r, HZ - 46, 100, 'rgba(134,184,214,.85)', 4); hills(g, r, HZ - 18, 78, '#8cc4ae', 3); hills(g, r, HZ + 4, 60, '#84b866', 5);
    g.strokeStyle = 'rgba(110,78,56,.2)'; for (let i = 0; i < 120; i++) { let x = r() * W, y = r() * HZ, a = r() * 7; g.lineWidth = .8 + r(); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 10; k++) { a += (r() - .5) * 1.6; x += Math.cos(a) * 16; y += Math.sin(a) * 16; g.lineTo(x, y); } g.stroke(); }
  },
  versailles(g, r) {
    grad(g, [[0, '#2f7fc6'], [.6, '#7fbde4'], [.91, '#ffe6bd'], [1, '#ffc488']]);
    const cx = 1024, cy = 430; for (let i = 0; i < 36; i++) { const a = i / 36 * 6.283; g.fillStyle = `rgba(255,246,220,${i % 2 ? .08 : .16})`; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 900, cy + Math.sin(a) * 900); g.lineTo(cx + Math.cos(a + .1) * 900, cy + Math.sin(a + .1) * 900); g.fill(); }
    for (let i = 0; i < 24; i++) { const y = 120 + r() * 440; puff(g, r, r() * W, y, 60 + r() * 96, y > 330 ? 'rgba(255,238,220,.8)' : 'rgba(255,252,244,.8)', y > 330 ? 'rgba(236,164,150,.42)' : 'rgba(134,150,180,.42)', 18); }
    g.fillStyle = '#fff3cd'; g.beginPath(); g.arc(cx, cy, 58, 0, 7); g.fill();
    hills(g, r, HZ + 6, 40, '#8fbf74', 4); g.fillStyle = '#64a058'; for (let x = 0; x < W; x += 16) { g.beginPath(); g.arc(x, HZ + 18 - r() * 8, 20, 0, 7); g.fill(); }
  },
  revolution(g, r) {
    grad(g, [[0, '#7fb0dc'], [.6, '#cfe1ee'], [1, '#ffe9cc']]);
    // Nuages gravés au burin et fumée
    const line = (y, x0, x1, amp, f, w, a) => { g.strokeStyle = `rgba(38,40,58,${a})`; g.lineWidth = w; g.beginPath(); for (let x = x0; x <= x1; x += 8) g.lineTo(x, y + Math.sin(x * f + y) * amp); g.stroke(); };
    for (let y = 8; y < 520; y += 10) line(y, 0, W, 2, .02, 1.6, .34 * (1 - y / 560));
    for (let i = 0; i < 15; i++) { const x = r() * W, y = 150 + r() * 330, s = 60 + r() * 90; puff(g, r, x, y, s, '#f7f1e1', '#cfc9ba', 14); wrap(x, 300, X => { for (let k = 0; k < 11; k++) { g.strokeStyle = 'rgba(38,40,58,.42)'; g.lineWidth = 1.6; g.beginPath(); g.arc(X - s * 1.1 + k * s * .22, y + 6, s * .4, .5, 1.7); g.stroke(); } }); }
    for (let i = 0; i < 20; i++) puff(g, r, 1024 + (r() - .5) * 330, 560 - i * 21, 30 + i * 3.6, 'rgba(96,88,92,.42)', 'rgba(52,48,58,.36)', 9);
    skyline(g, r, HZ + 4, '#a9b0c6', 34, 82, 26, 1); skyline(g, r, HZ + 24, '#8488a4', 26, 62, 34, 1);
  },
  empire(g, r) {
    grad(g, [[0, '#3f74b4'], [.55, '#86b0dc'], [.85, '#ffdcc0'], [1, '#ffa878']]);
    for (let i = 0; i < 34; i++) { const y = 60 + r() * 500, hot = y > 340; puff(g, r, r() * W, y, 60 + r() * 100, hot ? 'rgba(255,226,200,.7)' : 'rgba(236,242,250,.6)', hot ? 'rgba(232,140,130,.4)' : 'rgba(96,124,176,.4)', 16); }
    g.lineCap = 'round'; for (let i = 0; i < 700; i++) { const x = r() * W, y = r() * HZ; g.strokeStyle = `rgba(${y > 380 ? '255,226,200' : '220,232,246'},${.05 + r() * .09})`; g.lineWidth = 4 + r() * 9; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40 + r() * 60, y - 16 + r() * 8); g.stroke(); }
    skyline(g, r, HZ + 8, '#a99ab4', 14, 40, 30, 1); hills(g, r, HZ + 20, 30, '#8ba05c', 5);
  },
  belleepoque(g, r) {
    grad(g, [[0, '#1f9fb0'], [.55, '#7fd6cf'], [.86, '#fdeec4'], [1, '#ffc4a4']]);
    // Volutes Art nouveau en aplats cernés
    const cx = 1024, cy = 330; [[230, '#ffc766'], [180, '#ffdb8a'], [130, '#fff0c0']].forEach(([R, c]) => { g.fillStyle = c; g.globalAlpha = .55; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.globalAlpha = 1; g.strokeStyle = '#8b4a3a'; g.lineWidth = 3; g.stroke(); });
    for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; g.fillStyle = i % 2 ? '#d9624a' : '#2f7d78'; g.beginPath(); g.arc(cx + Math.cos(a) * 206, cy + Math.sin(a) * 206, 8, 0, 7); g.fill(); g.stroke(); }
    for (let i = 0; i < 13; i++) { const x = r() * W, y = 130 + r() * 420, s = 44 + r() * 50, c = ['#fdf2d8', '#f7cfae', '#cfe5d3'][i % 3]; wrap(x, 340, X => { g.fillStyle = c; g.strokeStyle = '#4d3b3a'; g.lineWidth = 4; g.beginPath(); g.moveTo(X - s * 3, y + s * .6); g.bezierCurveTo(X - s * 2.6, y - s * .2, X - s * 1.6, y - s * .1, X - s * 1.4, y + s * .1); g.bezierCurveTo(X - s * 1.2, y - s, X + s * .3, y - s * 1.1, X + s * .5, y - s * .1); g.bezierCurveTo(X + s, y - s * .7, X + s * 2, y - s * .3, X + s * 1.8, y + s * .2); g.bezierCurveTo(X + s * 2.6, y, X + s * 3, y + s * .3, X + s * 3.2, y + s * .6); g.closePath(); g.fill(); g.stroke(); g.beginPath(); for (let a = 0; a < 11; a += .3) g.lineTo(X - s * .4 + Math.cos(a) * (s * .5 - a * s * .042), y - s * .2 + Math.sin(a) * (s * .5 - a * s * .042)); g.stroke(); }); }
    skyline(g, r, HZ + 4, '#c7a2b4', 30, 66, 34, 0); skyline(g, r, HZ + 24, '#a67c94', 22, 52, 40, 0);
  },
  verdun(g, r) {
    grad(g, [[0, '#5a6c8c'], [.5, '#98a2b6'], [.85, '#e2c0ac'], [1, '#e8a685']]);
    for (let i = 0; i < 40; i++) puff(g, r, r() * W, 40 + r() * 520, 80 + r() * 120, 'rgba(158,152,146,.3)', 'rgba(70,72,82,.3)', 12);
    for (let i = 0; i < 9; i++) { const x = r() * W; for (let k = 0; k < 9; k++) puff(g, r, x + k * 13, HZ - 30 - k * 24, 14 + k * 5, 'rgba(92,86,84,.34)', 'rgba(50,46,50,.3)', 7); }
    const c = ['196,104,74', '92,136,92', '88,92,150']; for (let i = 0; i < 26000; i++) { g.fillStyle = `rgba(${c[i % 3]},.1)`; g.fillRect(r() * W, r() * H, 2, 2); }
    hills(g, r, HZ + 2, 60, '#8d8490', 4); hills(g, r, HZ + 18, 44, '#74695f', 6);
  },
  liberation(g, r) {
    grad(g, [[0, '#4fa0d8'], [.6, '#bfe0ee'], [1, '#fff0d0']]);
    const cx = 1024, cy = HZ; for (let i = 0; i < 44; i++) { const a = -Math.PI * i / 44; g.fillStyle = ['rgba(46,84,132,.24)', 'rgba(250,246,232,.36)', 'rgba(190,58,48,.24)'][i % 3]; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 1500, cy + Math.sin(a) * 1500); g.lineTo(cx + Math.cos(a - .0714) * 1500, cy + Math.sin(a - .0714) * 1500); g.fill(); }
    for (let i = 0; i < 11; i++) puff(g, r, r() * W, 190 + r() * 300, 50 + r() * 60, 'rgba(250,246,234,.7)', 'rgba(150,150,146,.42)', 13);
    for (let y = 0; y < HZ; y += 9) for (let x = (y / 9 % 2) * 4.5; x < W; x += 9) { g.fillStyle = 'rgba(40,40,48,.09)'; g.beginPath(); g.arc(x, y, 1.5 + 1.4 * (1 - y / HZ), 0, 7); g.fill(); }
    skyline(g, r, HZ + 4, '#b4b2c0', 40, 74, 36, 0); skyline(g, r, HZ + 24, '#918ea2', 30, 58, 44, 0);
  },
  trente(g, r) {
    g.fillStyle = '#3fb6d9'; g.fillRect(0, 0, W, H);
    const cx = 1300, cy = 360;['#ffe27a', '#ffc247', '#ff9640', '#f5625d', '#e8488b'].reverse().forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(cx, cy, 280 - i * 46, 0, 7); g.fill(); });
    for (let y = 0; y < HZ; y += 15) for (let x = (y / 15 % 2) * 7.5; x < W; x += 15) { const d = 1 - y / HZ; if (Math.hypot(x - cx, y - cy) > 284) { g.fillStyle = '#2273b8'; g.beginPath(); g.arc(x, y, 5.6 * d, 0, 7); g.fill(); } }
    for (let i = 0; i < 10; i++) { const x = r() * W, y = 150 + r() * 380, s = 44 + r() * 46; wrap(x, 300, X => { const b = [[-1.5, 0, .6], [-.7, -.45, .75], [.2, -.6, .85], [1, -.2, .7], [1.7, .05, .5], [0, .1, .9]]; g.fillStyle = '#1d1b2e'; b.forEach(q => { g.beginPath(); g.arc(X + q[0] * s, y + q[1] * s, q[2] * s + 6, 0, 7); g.fill(); }); g.fillStyle = '#fffaf0'; b.forEach(q => { g.beginPath(); g.arc(X + q[0] * s, y + q[1] * s, q[2] * s, 0, 7); g.fill(); }); }); }
    skyline(g, r, HZ + 2, '#f2a65e', 50, 130, 46, 0); skyline(g, r, HZ + 20, '#d9657a', 30, 80, 60, 0);
  },
  present(g, r) {
    grad(g, [[0, '#20284e'], [.45, '#5a4f86'], [.78, '#e08a86'], [1, '#fbc48c']]);
    for (let i = 0; i < 130; i++) { g.fillStyle = `rgba(255,250,230,${r() * .8})`; g.fillRect(r() * W, r() * 280, 2.4, 2.4); }
    for (let i = 0; i < 9; i++) { const x = r() * W, y = 380 + r() * 180; g.fillStyle = 'rgba(255,206,176,.3)'; wrap(x, 400, X => { g.beginPath(); g.ellipse(X, y, 220 + r() * 160, 9 + r() * 14, 0, 0, 7); g.fill(); }); }
    skyline(g, r, HZ + 2, '#7d5a80', 40, 150, 46, 0); g.save(); skyline(g, r, HZ + 24, '#493d66', 30, 96, 52, 0); g.restore(); for (let i = 0; i < 520; i++) { g.fillStyle = 'rgba(255,220,150,.8)'; g.fillRect(r() * W, HZ - 60 + r() * 90, 4, 5); }
  },
};
export function makeSky(id) {
  const t = texOf(canvas(W, H, g => (SKY[id] || SKY.francs)(g, rng(id.length * 77 + 5)))); t.wrapS = T.RepeatWrapping;
  const m = new T.Mesh(new T.SphereGeometry(420, 48, 24, 0, Math.PI * 2, 0, Math.PI * .558), new T.MeshBasicMaterial({ map: t, side: T.BackSide, fog: false, depthWrite: false }));
  m.rotation.y = Math.PI / 2; m.renderOrder = -10; m.frustumCulled = false; return m;
}

// Ciel de maquette : toile de feutre au crépuscule, étoiles brodées et collines de laine.
export function woolSky(L) {
  const C = L.ciel, t = texOf(canvas(W, H, g => { const r = rng(12); grad(g, [[0, C[0]], [.38, C[1]], [.66, C[2]], [.86, C[3]], [1, C[4]]]); g.lineCap = 'round';
    for (let i = 0; i < 9000; i++) { const x = r() * W, y = r() * HZ, a = r() * 6.3, l = 5 + r() * 12; g.strokeStyle = r() < .5 ? 'rgba(255,255,255,.045)' : 'rgba(30,20,60,.04)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a + .8) * l * 1.6, y + Math.sin(a + .8) * l * 1.6); g.stroke(); }
    if (L.etoiles !== 0) for (let i = 0; i < 90; i++) { const x = r() * W, y = 20 + r() * 360, s = 2.5 + r() * 3.5, a = (1 - y / 400) * .85; g.strokeStyle = `rgba(255,240,205,${a})`; g.lineWidth = 1.8; for (let k = 0; k < 3; k++) { const q = k * 1.047 + x; g.beginPath(); g.moveTo(x - Math.cos(q) * s, y - Math.sin(q) * s); g.lineTo(x + Math.cos(q) * s, y + Math.sin(q) * s); g.stroke(); } }
    const M = L.montagnes || ['#a98fae', '#8c8a94']; hills(g, r, HZ + 4, 74, M[0], 3); hills(g, r, HZ + 16, 46, M[1], 5); }));
  t.wrapS = T.RepeatWrapping; const G = new T.Group(), m = new T.Mesh(new T.SphereGeometry(420, 48, 24, 0, Math.PI * 2, 0, Math.PI * .558), new T.MeshBasicMaterial({ map: t, side: T.BackSide, fog: false, depthWrite: false })); m.rotation.y = Math.PI / 2; m.renderOrder = 9; m.frustumCulled = false; G.add(m); return G;
}
