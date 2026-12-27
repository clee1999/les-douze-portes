// Boîte à outils de construction : chaque pièce est fusionnée par matériau
// pour garder très peu d'appels de dessin, même sur téléphone.
import * as THREE from 'three';

export const T = THREE;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function noise(x, z) {
  const h = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  const i = Math.floor(x), j = Math.floor(z), f = x - i, g = z - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
  return lerp(lerp(h(i, j), h(i + 1, j), u), lerp(h(i, j + 1), h(i + 1, j + 1), u), v);
}
export function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
export function texOf(c, repeat) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }

// Style de l'époque en cours : en laine, chaque pièce reçoit aussi le sens et la taille de sa maille.
export const LAYER = { jersey: 0, crochet: 1, cordes: 2, bouclette: 3, feutre: 4, lueur: 5, bille: 6, eau: 7 };
export const STYLE = { wool: false, mat: null };
const TILE = [.9, .8, .42, 1.1, .8, 1, 1, .9], BUCKET = { art: 'feutre', wall: 'jersey', brique: 'jersey', beton: 'jersey', dbl: 'jersey', cloth: 'jersey', leaf: 'bouclette', plain: 'crochet', or: 'crochet', glow: 'lueur' };
const FLAT = new Set(['BoxGeometry', 'ExtrudeGeometry', 'BufferGeometry', 'ShapeGeometry']);
function yarnUV(geo, B, k0, lay, tile) {
  const n = geo.attributes.position.count, uv = geo.attributes.uv, p = B.p, q = i => (k0 + i) * 3, out = new Array(n * 2);
  if (!uv || FLAT.has(geo.type)) { for (let i = 0; i < n; i++) { const a = q(i), nx = Math.abs(B.n[a]), ny = Math.abs(B.n[a + 1]), nz = Math.abs(B.n[a + 2]), X = p[a], Y = p[a + 1], Z = p[a + 2]; if (ny > nx && ny > nz) { out[i * 2] = X / tile; out[i * 2 + 1] = Z / tile; } else { out[i * 2] = (nx > nz ? Z : X) / tile; out[i * 2 + 1] = Y / tile; } } B.u.push(...out); return; }
  const V = new Float32Array(n), dist = (a, b) => Math.hypot(p[a] - p[b], p[a + 1] - p[b + 1], p[a + 2] - p[b + 2]); let lv = 0; for (let i = 0; i < n; i++) V[i] = uv.getY(i);
  if (geo.parameters?.points || geo.type === 'CapsuleGeometry') { const m = geo.parameters.points?.length || (geo.parameters.capSegments * 2 + 2), h = Math.floor(n / m), L = [0]; if (h * m === n) { const c = Math.floor(h / 3) * m; for (let j = 1; j < m; j++) L[j] = L[j - 1] + dist(q(c + j), q(c + j - 1)); lv = L[m - 1]; for (let i = 0; i < n; i++) V[i] = L[i % m] / (lv || 1); } }
  const I = geo.index, lu = []; let sv = 0, cv = 0; const nt = (I ? I.count : n) / 3, st = Math.max(1, Math.floor(nt / 90));
  for (let t = 0; t < nt; t += st) { const [a, b, c] = I ? [I.getX(t * 3), I.getX(t * 3 + 1), I.getX(t * 3 + 2)] : [t * 3, t * 3 + 1, t * 3 + 2], u1 = uv.getX(b) - uv.getX(a), v1 = V[b] - V[a], u2 = uv.getX(c) - uv.getX(a), v2 = V[c] - V[a], D = u1 * v2 - u2 * v1; if (Math.abs(D) < 1e-9) continue; let x = 0, y = 0; for (let k = 0; k < 3; k++) { const e = p[q(b) + k] - p[q(a) + k], f = p[q(c) + k] - p[q(a) + k]; x += ((e * v2 - f * v1) / D) ** 2; y += ((f * u1 - e * u2) / D) ** 2; } lu.push(Math.sqrt(x)); sv += Math.sqrt(y); cv++; }
  lu.sort((a, b) => a - b); const U = lu[Math.floor(lu.length * .9)] || tile, W = lv || sv / (cv || 1);
  if (lay === 2) { const ring = geo.type === 'TorusGeometry', girth = ring ? W : U, len = ring ? U : W, k = Math.max(1, Math.round(girth / (tile / 4))) / 4, r = len / (girth / k); for (let i = 0; i < n; i++) { const a = uv.getX(i), b = V[i]; out[i * 2] = (ring ? b : a) * k; out[i * 2 + 1] = (ring ? a : b) * r; } }
  else { const k = Math.max(1, Math.round(U / tile)), r = W / (U / k); for (let i = 0; i < n; i++) { out[i * 2] = uv.getX(i) * k; out[i * 2 + 1] = V[i] * r; } }
  B.u.push(...out);
}

const geos = new Map();
const cached = (key, make) => { if (!geos.has(key)) geos.set(key, make()); return geos.get(key); };
const unitBox = () => cached('b', () => new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0));
// Boîte aux arêtes adoucies : mêmes 24 sommets qu'un cube, faces rentrées et arêtes ponctuées par l'éclairage.
const softIndex = (() => { const id = (ax, sx, sy, sz) => ax * 8 + (sx > 0 ? 1 : 0) + (sy > 0 ? 2 : 0) + (sz > 0 ? 4 : 0), I = [], S = [-1, 1]; const V = (ax, s) => { const v = s.slice(); return id(ax, ...v); };
  const tri = (a, b, c, n) => { const P = i => { const ax = i >> 3, q = [(i & 1) ? 1 : -1, (i & 2) ? 1 : -1, (i & 4) ? 1 : -1]; return q.map((v, k) => v * (k === ax ? 1 : .8)); }, [A, B, C] = [P(a), P(b), P(c)], u = B.map((v, k) => v - A[k]), w = C.map((v, k) => v - A[k]), x = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; x[0] * n[0] + x[1] * n[1] + x[2] * n[2] > 0 ? I.push(a, b, c) : I.push(a, c, b); };
  for (let ax = 0; ax < 3; ax++) { const b = (ax + 1) % 3, c = (ax + 2) % 3; for (const s of S) { const q = (x, y) => { const v = []; v[ax] = s; v[b] = x; v[c] = y; return V(ax, v); }, n = [0, 0, 0]; n[ax] = s; tri(q(-1, -1), q(1, -1), q(1, 1), n); tri(q(-1, -1), q(1, 1), q(-1, 1), n); } for (const s of S) for (const t of S) { const q = (face, u) => { const v = []; v[ax] = u; v[b] = s; v[c] = t; return V(face, v); }, n = [0, 0, 0]; n[b] = s; n[c] = t; tri(q(b, -1), q(b, 1), q(c, 1), n); tri(q(b, -1), q(c, 1), q(c, -1), n); } }
  for (const x of S) for (const y of S) for (const z of S) tri(V(0, [x, y, z]), V(1, [x, y, z]), V(2, [x, y, z]), [x, y, z]); return I; })();
function softBox(w, h, d, e) {
  const p = new Float32Array(72), n = new Float32Array(72), H = [w / 2, h / 2, d / 2];
  for (let i = 0; i < 24; i++) { const ax = i >> 3; for (let k = 0; k < 3; k++) { const s = (i >> k) & 1 ? 1 : -1; p[i * 3 + k] = s * (H[k] - (k === ax ? 0 : e)) + (k === 1 ? H[1] : 0); n[i * 3 + k] = k === ax ? s : 0; } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(n, 3)); g.setIndex(softIndex); return g;
}
// Boule modelée, lisse : feuillages, buissons et rochers.
const lump = (v, n, amt) => cached(`l${v}|${n}|${amt}`, () => { const g = new THREE.SphereGeometry(1, n, Math.max(4, Math.round(n * .66))), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const X = a.getX(i), Y = a.getY(i), Z = a.getZ(i), f = 1 - amt / 2 + amt * noise(X * 1.7 + v * 9 + 40, Z * 1.7 + Y * 1.4 + 40); a.setXYZ(i, X * f, Y * f, Z * f); } g.computeVertexNormals(); const N = g.attributes.normal, c = n + 1; for (let i = 0; i < N.count; i += c) { const j = i + n, x = N.getX(i) + N.getX(j), y = N.getY(i) + N.getY(j), z = N.getZ(i) + N.getZ(j), L = Math.hypot(x, y, z) || 1; N.setXYZ(i, x / L, y / L, z / L); N.setXYZ(j, x / L, y / L, z / L); } return g; });
const _m = new THREE.Matrix4(), _l = new THREE.Matrix4(), _n = new THREE.Matrix3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _v = new THREE.Vector3(), _c = new THREE.Color();

export class Kit {
  constructor(seed = 1) { this.buckets = {}; this.stack = [new THREE.Matrix4()]; this.r = rng(seed); this.jitter = .05; this.bucket = 'art'; }
  get top() { return this.stack[this.stack.length - 1]; }
  at(x, y, z, ry, fn, s = 1) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(s, s, s));
    this.stack.push(m.premultiply(this.top)); fn(); this.stack.pop(); return this;
  }
  put(geo, col, x = 0, y = 0, z = 0, o = {}) {
    const name = o.b || this.bucket;
    const B = this.buckets[name] || (this.buckets[name] = { p: [], n: [], c: [], i: [], u: [], m: [], k: 0 });
    const s = o.s ?? 1; Array.isArray(s) ? _s.set(s[0], s[1], s[2]) : _s.set(s, s, s);
    _l.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ')), _s);
    _m.multiplyMatrices(this.top, _l); _n.getNormalMatrix(_m);
    const P = geo.attributes.position, N = geo.attributes.normal, j = 1 + (this.r() - .5) * 2 * (o.j ?? this.jitter);
    if (!geo.boundingBox) geo.computeBoundingBox();
    const y0 = geo.boundingBox.min.y, dy = geo.boundingBox.max.y - y0 || 1, ao = o.ao ?? .16;
    _c.set(col); const wl = STYLE.wool, k0 = B.k, lay = LAYER[o.y || this.yarn || BUCKET[name] || (name.startsWith('gate') ? 'feutre' : 'crochet')];
    for (let i = 0; i < P.count; i++) {
      _v.fromBufferAttribute(P, i); const sh = 1 - ao * (1 - (_v.y - y0) / dy), f = wl ? j : j * sh; if (wl) B.m.push(lay, sh);
      _v.applyMatrix4(_m); B.p.push(_v.x, _v.y, _v.z);
      _v.fromBufferAttribute(N, i).applyMatrix3(_n).normalize(); B.n.push(_v.x, _v.y, _v.z);
      B.c.push(_c.r * f, _c.g * f, _c.b * f);
    }
    if (geo.index) for (let i = 0; i < geo.index.count; i++) B.i.push(B.k + geo.index.getX(i));
    else for (let i = 0; i < P.count; i++) B.i.push(B.k + i);
    if (wl) yarnUV(geo, B, k0, lay, (this.tile || TILE)[lay]);
    B.k += P.count; return this;
  }
  // Brin de laine suivant une suite de points.
  fil(pts, r, col, o = {}) {
    const P = pts.map(p => p.isVector3 ? p : new THREE.Vector3(...p)), C = o.raw ? P : new THREE.CatmullRomCurve3(P).getPoints(o.seg || Math.max(5, P.length * 2)), n = o.n || 6, m = C.length, p = [], uv = [], ix = [], nn = []; let N = null, L = 0; const LS = [0];
    for (let i = 1; i < m; i++) LS[i] = L += C[i].distanceTo(C[i - 1]);
    for (let i = 0; i < m; i++) { const t = C[Math.min(m - 1, i + 1)].clone().sub(C[Math.max(0, i - 1)]).normalize(); if (!N) N = new THREE.Vector3(Math.abs(t.x) < .8 ? 1 : 0, 0, Math.abs(t.x) < .8 ? 0 : 1); N.addScaledVector(t, -N.dot(t)).normalize(); const B = t.clone().cross(N), u = i / (m - 1), R = r * (Array.isArray(o.taper) ? lerp(o.taper[0], o.taper[1], Math.min(1, u * 2)) : 1) * (o.tip && u > o.tip ? Math.max(.18, 1 - ((u - o.tip) / (1 - o.tip)) ** 1.6 * .82) : i === m - 1 && !o.open ? .35 : 1); for (let j = 0; j <= n; j++) { const a = j / n * 6.2832, c = Math.cos(a), s = Math.sin(a), x = N.x * c + B.x * s, y = N.y * c + B.y * s, z = N.z * c + B.z * s; p.push(C[i].x + x * R, C[i].y + y * R, C[i].z + z * R); nn.push(x, y, z); uv.push(j / n, LS[i] / (L || 1)); if (i && j) { const q = i * (n + 1) + j; ix.push(q, q - n - 2, q - 1, q, q - n - 1, q - n - 2); } } }
    const g = new THREE.BufferGeometry(); g.type = 'Fil'; g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); return this.put(g, col, 0, 0, 0, { y: 'cordes', ao: o.ao ?? .05, ...o, s: 1 });
  }
  // Toutes ces formes sont posées sur leur base (y = bas de la pièce).
  box(w, h, d, col, x, y, z, o = {}) { const m = Math.min(w, h, d); if (m >= .2 && !this.fine) return this.put(softBox(w, h, d, Math.min(.13, m * .2)), col, x, y, z, { ...o, s: 1 }); return this.put(unitBox(), col, x, y, z, { ...o, s: [w, h, d] }); }
  cyl(rt, rb, h, col, x, y, z, o = {}) { const n = o.n || 12; return this.put(cached(`c${(rt / (rb || 1)).toFixed(3)}|${rb ? 1 : 0}|${n}|${o.open ? 1 : 0}`, () => new THREE.CylinderGeometry(rb ? rt / rb : 1, rb ? 1 : 0, 1, n, 1, !!o.open).translate(0, .5, 0)), col, x, y, z, { ...o, s: [rb || rt, h, rb || rt] }); }
  cone(r, h, col, x, y, z, o = {}) { return this.cyl(0, r, h, col, x, y, z, o); }
  sph(r, col, x, y, z, o = {}) { const n = o.n || (this.fine === 2 ? (r > .1 ? 12 : r > .045 ? 8 : 6) : this.fine ? (r > .1 ? 16 : r > .045 ? 11 : 7) : 12), s = o.s || [1, 1, 1], t = o.t ?? 1; return this.put(cached(`s${n}|${t}`, () => new THREE.SphereGeometry(1, n, Math.max(4, Math.round(n * .7 * (t < 1 ? t + .2 : 1))), 0, Math.PI * 2, 0, Math.PI * t)), col, x, y, z, { ...o, s: [r * s[0], r * s[1], r * s[2]] }); }
  cap(r, l, col, x, y, z, o = {}) { return this.put(cached(`k${(l / r).toFixed(2)}|${this.fine === 2}`, () => new THREE.CapsuleGeometry(1, l / r, this.fine === 2 ? 3 : 4, this.fine === 2 ? 8 : 10)), col, x, y, z, { ...o, s: r }); }
  rock(r, col, x, y, z, o = {}) {
    const g = lump(Math.floor(this.r() * 6), o.n || (o.d === 0 || r < .4 ? 8 : r > 3 ? 16 : 11), .34);
    return this.put(g, col, x, y, z, { ry: this.r() * 6, ...o, s: (o.s || [1, 1, 1]).map(k => k * r) });
  }
  // Touffe de feuillage : claire au sommet, plus sombre dessous.
  puff(r, col, x, y, z, o = {}) { return this.put(lump(Math.floor(this.r() * 6), o.n || (r < .3 ? 8 : 12), .2), col, x, y, z, { b: 'leaf', ao: .36, j: .07, ry: this.r() * 6, ...o, s: (o.s || [1, .9, 1]).map(k => k * r) }); }
  tor(R, r, col, x, y, z, o = {}) { const a = o.arc ?? Math.PI * 2, n = o.n || 20; return this.put(cached(`t${(r / R).toFixed(3)}|${a.toFixed(2)}|${n}`, () => new THREE.TorusGeometry(1, r / R, 6, n, a)), col, x, y, z, { ...o, s: R }); }
  lathe(pts, col, x, y, z, o = {}) { return this.put(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), o.n || 16, o.from || 0, o.len ?? Math.PI * 2), col, x, y, z, o); }
  // Toit à deux pentes, faîtage le long de z.
  roof(w, h, d, col, x, y, z, o = {}) {
    return this.put(cached('roof', () => { const s = new THREE.Shape([new THREE.Vector2(-.5, 0), new THREE.Vector2(.5, 0), new THREE.Vector2(0, 1)]); return new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -.5); }), col, x, y, z, { ...o, s: [w, h, d] });
  }
  pyr(w, h, d, col, x, y, z, o = {}) { return this.put(cached('pyr', () => { const g = new THREE.ConeGeometry(Math.SQRT1_2, 1, 4, 1).rotateY(Math.PI / 4).translate(0, .5, 0); const f = g.toNonIndexed(); f.computeVertexNormals(); return f; }), col, x, y, z, { ...o, s: [w, h, d] }); }
  // Mur percé d'arcades. holes : [centre, largeur, hauteur, base, pointu]
  arches(w, h, d, holes, col, x, y, z, o = {}) {
    const s = new THREE.Shape(); s.moveTo(-w / 2, 0);
    const paths = [];
    for (const [cx, hw, hh, by = 0, gothic] of [...holes].sort((a, b) => a[0] - b[0])) {
      const L = cx - hw / 2, R = cx + hw / 2, rad = hw / 2, sp = by + hh - (gothic ? hw * .85 : rad);
      const trace = p => { if (gothic) { p.lineTo(L, sp); p.quadraticCurveTo(L + hw * .06, sp + hw * .55, cx, by + hh); p.quadraticCurveTo(R - hw * .06, sp + hw * .55, R, sp); } else { p.lineTo(L, sp); p.absarc(cx, sp, rad, Math.PI, 0, true); } };
      if (by <= 0) { s.lineTo(L, 0); trace(s); s.lineTo(R, 0); }
      else { const q = new THREE.Path(); q.moveTo(L, by); trace(q); q.lineTo(R, by); q.lineTo(L, by); paths.push(q); }
    }
    s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.lineTo(-w / 2, 0); s.holes = paths;
    const key = 'a' + [w, h, d, holes.join(';')].join('|');
    return this.put(cached(key, () => new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 8 }).translate(0, 0, -d / 2)), col, x, y, z, o);
  }
  // Poutre entre deux points.
  beam(a, b, r, col, o = {}) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), D = B.clone().sub(A), L = D.length();
    const g = o.round ? new THREE.CylinderGeometry(o.r2 ?? r, r, L, o.n || 6) : new THREE.BoxGeometry(r * 2, L, r * 2);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize())); const c = A.add(B).multiplyScalar(.5);
    return this.put(g, col, c.x, c.y, c.z, o);
  }
  geometry(name) {
    const B = this.buckets[name]; if (!B) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(B.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(B.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(B.c, 3)); if (B.m.length) { g.setAttribute('aUv', new THREE.Float32BufferAttribute(B.u, 2)); g.setAttribute('aMat', new THREE.Float32BufferAttribute(B.m, 2)); } g.setIndex(B.i); return g;
  }
}

/* ---------- Matériaux ---------- */
const ramp = (() => { const d = new Uint8Array([138, 150, 200, 236, 250, 255]); const t = new THREE.DataTexture(d, 6, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; })();
export const clock = { value: 0 };
export function toon(opt = {}) { return new THREE.MeshToonMaterial({ gradientMap: ramp, ...opt }); }
export const skinMat = toon({ vertexColors: true });

export function artMat(tex, scale, { wind = 0, map = null, side = THREE.FrontSide, vertex = true, soft = .42 } = {}) {
  const m = toon({ vertexColors: vertex, side, map });
  m.onBeforeCompile = sh => {
    sh.uniforms.uArt = { value: tex }; sh.uniforms.uT = clock;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN; uniform float uT;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${wind ? `{ vec4 q=vec4(transformed,1.);
        #ifdef USE_INSTANCING
        q=instanceMatrix*q;
        #endif
        float k=${wind.toFixed(3)}*clamp(transformed.y*.22,0.,1.2); transformed.x+=sin(uT*1.7+q.x*.5+q.z*.4)*k; transformed.z+=cos(uT*1.3+q.z*.6)*k*.6; }` : ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        { vec4 w=vec4(transformed,1.); vec3 nn=normal;
        #ifdef USE_INSTANCING
        w=instanceMatrix*w; nn=mat3(instanceMatrix)*nn;
        #endif
        vWP=(modelMatrix*w).xyz; vWN=normalize(mat3(modelMatrix)*nn); }`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; varying vec3 vWN; uniform sampler2D uArt;')
      .replace('#include <color_fragment>', `#include <color_fragment>
        { vec3 w=pow(abs(vWN),vec3(5.)); w/=(w.x+w.y+w.z); vec3 p=vWP*${scale.toFixed(3)};
          vec3 a=texture2D(uArt,p.zy).rgb*w.x+texture2D(uArt,p.xz).rgb*w.y+texture2D(uArt,p.xy).rgb*w.z;
          diffuseColor.rgb*=mix(vec3(.9),a,${soft.toFixed(2)})*1.16; }`);
  };
  m.customProgramCacheKey = () => `art${scale}|${wind}|${!!map}|${vertex}|${soft}`;
  return m;
}

/* ---------- Textures inspirées de l'art de chaque époque ---------- */
function grain(g, w, h, amt, r) { const d = g.getImageData(0, 0, w, h); for (let i = 0; i < d.data.length; i += 4) { const k = (r() - .5) * amt; d.data[i] += k; d.data[i + 1] += k; d.data[i + 2] += k; } g.putImageData(d, 0, 0); }
const wrapDraw = (w, h, x, y, rad, fn) => { for (const dx of [0, -w, w]) for (const dy of [0, -h, h]) if (x + dx > -rad && x + dx < w + rad && y + dy > -rad && y + dy < h + rad) fn(x + dx, y + dy); };
export const artTextures = {
  roche(g, w, h, r) { g.fillStyle = '#e9e4da'; g.fillRect(0, 0, w, h); for (let i = 0; i < 240; i++) { const x = r() * w, y = r() * h, R = 8 + r() * 44, a = .03 + r() * .06; g.fillStyle = r() < .5 ? `rgba(120,70,40,${a})` : `rgba(255,250,235,${a * 1.6})`; const e = .4 + r() * .6, q = r() * 3; wrapDraw(w, h, x, y, R, (X, Y) => { g.beginPath(); g.ellipse(X, Y, R, R * e, q, 0, 7); g.fill(); }); } grain(g, w, h, 34, r); },
  mosaique(g, w, h, r) { g.fillStyle = '#a89c8c'; g.fillRect(0, 0, w, h); const n = 22, s = w / n; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const v = 215 + r() * 40; g.fillStyle = `rgb(${v},${v - 4 - r() * 8},${v - 10 - r() * 14})`; g.save(); g.translate((i + .5) * s, (j + .5) * s); g.rotate((r() - .5) * .16); g.fillRect(-s * .43, -s * .43, s * .86, s * .86); g.restore(); } },
  cloison(g, w, h, r) { g.fillStyle = '#ece4d6'; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const y = r() * h, x = r() * w, L = 40 + r() * 160; g.strokeStyle = r() < .6 ? `rgba(90,56,30,${.05 + r() * .1})` : `rgba(255,248,230,${.2 * r()})`; g.lineWidth = 1 + r() * 2; wrapDraw(w, h, x, y, L, (X, Y) => { g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + L / 2, Y + 6, X + L, Y); g.stroke(); }); } grain(g, w, h, 16, r); },
  parchemin(g, w, h, r) { g.fillStyle = '#f1e8d6'; g.fillRect(0, 0, w, h); for (let i = 0; i < 110; i++) { const x = r() * w, y = r() * h, R = 14 + r() * 50; g.fillStyle = `rgba(150,110,60,${.02 + r() * .035})`; wrapDraw(w, h, x, y, R, (X, Y) => { g.beginPath(); g.arc(X, Y, R, 0, 7); g.fill(); }); } for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(120,80,40,${r() * .16})`; g.fillRect(r() * w, r() * h, 1 + r() * 7, 1); } grain(g, w, h, 12, r); },
  fresque(g, w, h, r) { g.fillStyle = '#f0e8dc'; g.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { const x = r() * w, y = r() * h, R = 20 + r() * 60; g.fillStyle = `rgba(${r() < .5 ? '190,150,110' : '255,252,244'},.06)`; wrapDraw(w, h, x, y, R, (X, Y) => { g.beginPath(); g.arc(X, Y, R, 0, 7); g.fill(); }); } g.strokeStyle = 'rgba(100,70,50,.2)'; for (let i = 0; i < 46; i++) { let x = r() * w, y = r() * h, a = r() * 7; g.lineWidth = .6 + r(); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 9; k++) { a += (r() - .5) * 1.5; x += Math.cos(a) * 14; y += Math.sin(a) * 14; g.lineTo(x, y); } g.stroke(); } grain(g, w, h, 9, r); },
  huile(g, w, h, r) { g.fillStyle = '#ebe4d8'; g.fillRect(0, 0, w, h); g.lineCap = 'round'; for (let i = 0; i < 1100; i++) { const x = r() * w, y = r() * h, a = -.6 + (r() - .5) * .9, L = 12 + r() * 30, v = r() < .5; g.strokeStyle = v ? `rgba(255,250,236,${.1 + r() * .16})` : `rgba(96,66,40,${.03 + r() * .06})`; g.lineWidth = 2 + r() * 5; wrapDraw(w, h, x, y, L, (X, Y) => { g.beginPath(); g.moveTo(X, Y); g.lineTo(X + Math.cos(a) * L, Y + Math.sin(a) * L); g.stroke(); }); } },
  gravure(g, w, h, r) { g.fillStyle = '#f3ecdd'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(40,34,44,.2)'; const n = 40; for (let i = 0; i < n; i++) { g.lineWidth = .8 + r() * 1.1; g.beginPath(); for (let x = 0; x <= w; x += 16) { const y = (i + .5) * h / n + Math.sin(x / w * Math.PI * 4 + i) * 1.6; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } grain(g, w, h, 14, r); },
  toile(g, w, h, r) { g.fillStyle = '#ede5d6'; g.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 4) { g.fillStyle = `rgba(80,60,40,${.05 + r() * .07})`; g.fillRect(i, 0, 1.5, h); g.fillRect(0, i, w, 1.5); } for (let i = 0; i < 420; i++) { const x = r() * w, y = r() * h, L = 20 + r() * 40; g.strokeStyle = `rgba(255,248,230,${.08 + r() * .1})`; g.lineWidth = 4 + r() * 6; wrapDraw(w, h, x, y, L, (X, Y) => { g.beginPath(); g.moveTo(X, Y); g.lineTo(X + L, Y + L * .3); g.stroke(); }); } },
  affiche(g, w, h, r) { g.fillStyle = '#f6eedd'; g.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { g.fillStyle = r() < .55 ? `rgba(90,60,60,${.08 + r() * .12})` : 'rgba(255,255,246,.4)'; g.beginPath(); g.arc(r() * w, r() * h, .6 + r() * 1.3, 0, 7); g.fill(); } },
  autochrome(g, w, h, r) { g.fillStyle = '#e6e0d6'; g.fillRect(0, 0, w, h); const c = ['190,110,80', '110,140,90', '100,100,150']; for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${c[i % 3]},${.1 + r() * .14})`; g.beginPath(); g.arc(r() * w, r() * h, 1 + r() * 1.6, 0, 7); g.fill(); } grain(g, w, h, 18, r); },
  journal(g, w, h, r) { g.fillStyle = '#ece6da'; g.fillRect(0, 0, w, h); for (let j = 0; j < h; j += 8) for (let i = 0; i < w; i += 8) { g.fillStyle = 'rgba(50,46,44,.13)'; g.beginPath(); g.arc(i + (j / 8 % 2) * 4, j, .8 + r() * 1.1, 0, 7); g.fill(); } grain(g, w, h, 22, r); },
  pop(g, w, h) { g.fillStyle = '#fbf6ea'; g.fillRect(0, 0, w, h); for (let j = 0; j < h; j += 16) for (let i = 0; i < w; i += 16) { g.fillStyle = 'rgba(70,60,120,.12)'; g.beginPath(); g.arc(i + (j / 16 % 2) * 8 + 4, j + 4, 3.1, 0, 7); g.fill(); } },
};
export function blockTexture(style, base, r) {
  // Appareil de pierres, briques ou panneaux, dessiné par-dessus la matière d'époque.
  return canvas(512, 512, (g, w, h) => {
    g.drawImage(base, 0, 0); const rows = style === 'brique' ? 16 : style === 'beton' ? 4 : 8, rh = h / rows, bw = style === 'brique' ? w / 8 : style === 'beton' ? w / 2 : w / 4;
    for (let j = 0; j < rows; j++) for (let i = -1; i < w / bw; i++) { const x = i * bw + (j % 2) * bw / 2; g.fillStyle = r() < .5 ? `rgba(60,40,30,${r() * .13})` : `rgba(255,250,240,${r() * .2})`; g.fillRect(x, j * rh, bw, rh); }
    g.strokeStyle = 'rgba(80,56,48,.4)'; g.lineWidth = style === 'brique' ? 3 : 2.4;
    for (let j = 0; j < rows; j++) { g.beginPath(); g.moveTo(0, j * rh); g.lineTo(w, j * rh); g.stroke(); for (let i = 0; i <= w / bw; i++) { const x = i * bw + (j % 2) * bw / 2; g.beginPath(); g.moveTo(x, j * rh); g.lineTo(x, (j + 1) * rh); g.stroke(); } }
  });
}
