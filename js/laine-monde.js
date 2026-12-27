// Les époques en laine : même tracé, mêmes habitants et mêmes collisions qu'avant, mais le décor vient de Blender.
import { T, rng, noise } from './kit.js';
import { World } from './world.js';
import { wool, pack } from './laine.js';
const PI = Math.PI, LAMPE = '#ffcf73';
const hash = (a, b, c = 0) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };

// Verts moins acides : la bouclette sature déjà les couleurs
const doux = c => { const q = new T.Color(c), h = {}; q.getHSL(h, T.SRGBColorSpace); if (h.h > .17 && h.h < .42 && h.s > .2) { q.setHSL(h.h * .8 + .262 * .2, h.s * .7, h.l * .82, T.SRGBColorSpace); return '#' + q.getHexString(); } return c; };

export class MondeLaine extends World {
  constructor(id, q, look) {
    super(id, q, { ...look, base: doux(look.base) }); this.pk = { ...pack('commun'), ...(look.nage ? pack('bleu') : null), ...pack(id) }; this.muet = 0; this.sol = []; this.chemins = []; this.alea = rng(id.length * 31 + 7);
    const put = this.k.put.bind(this.k); this.k.put = (...a) => this.muet ? this.k : put(...a);
  }
  a(n) { return !!this.pk[n]; }
  pose(n, ...a) { return this.muet || !this.pk[n] ? null : super.pose(n, ...a); }
  panel(...a) { if (!this.muet) return super.panel(...a); const m = new T.MeshBasicMaterial({ map: new T.Texture() }); return { material: m, geometry: a[9]?.geo }; }
  // Un monument : le modèle Blender se voit, l'ancien tracé ne sert plus qu'aux collisions, drapeaux, jets d'eau…
  hero(n, x, z, ry, fn, o = {}) {
    if (!this.a(n)) return this.k.at(x, 0, z, ry, fn, o.s || 1);
    this.k.at(x, 0, z, ry, () => { super.pose(n, 0, 0, 0, o.e || o.s || 1, { solo: !o.lot, cast: 1 }); if (o.plus) o.plus(); this.muet++; fn(); this.muet--; }, o.s || 1);
  }
  // Un accessoire sans collision propre
  sauf(n, x, z, ry, fn, s = 1, o = {}) { if (this.a(n)) this.pose(n, x, z, ry, s, { cast: 1, ...o }); else fn(); }
  // Modèle seul, pour ce qui bouge (camions, ailes du moulin, Concorde)
  mobile(n) { if (!this.a(n)) return null; const m = new T.Mesh(this.pk[n], wool()); m.castShadow = m.receiveShadow = true; return m; }
  vide(x, z, r) { (this.nus ||= []).push([x, z, r]); return this; }
  clair(fn) { const m = this.muet; this.muet = 0; fn(); this.muet = m; }
  // Drapeau tricoté : une bande de jersey par couleur, qui ondule
  flag(x, y, z, w, h, cols, ry = 0, vert) {
    if (this.muet) return null; const n = 6, N = cols.length, pos = [], uv = [], mat = [], col = [], ix = [], c = new T.Color();
    cols.forEach((q, b) => { c.set(q); if (c.r + c.g + c.b < .25) c.offsetHSL(0, 0, .04); for (let i = 0; i <= n; i++) for (let j = 0; j < 3; j++) { const u = vert ? (b + j / 2) / N : (b + i / n) / N, v = vert ? i / n : j / 2; pos.push(vert ? (u - .5) * w : u * w, vert ? -v * h : (.5 - v) * h, 0); uv.push(pos.at(-3) * .5, pos.at(-2) * .5); mat.push(0, 1); col.push(c.r, c.g, c.b); if (i < n && j < 2) { const a = b * (n + 1) * 3 + i * 3 + j; vert ? ix.push(a, a + 3, a + 1, a + 1, a + 3, a + 4) : ix.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); } } });
    const g = new T.BufferGeometry(); for (const [k, v, s] of [['position', pos, 3], ['normal', pos.map((_, i) => i % 3 === 2 ? 1 : 0), 3], ['color', col, 3], ['aUv', uv, 2], ['aMat', mat, 2]]) g.setAttribute(k, new T.Float32BufferAttribute(v, s)); g.setIndex(ix);
    const P = g.attributes.position, o = P.array.slice(), p = this._w(x, z), m = new T.Mesh(g, wool('dbl')); m.position.set(p.x, p.y + y, p.z); m.rotation.y = p.ry + ry; m.castShadow = h * w < 12; this.group.add(m);
    this.ups.push((dt, t) => { for (let i = 0; i < P.count; i++) { const u = vert ? -o[i * 3 + 1] / h : o[i * 3] / w; P.array[i * 3 + 2] = Math.sin(t * 3.4 - u * 5 + x) * .16 * u * (vert ? 1.4 : w * .7); } P.needsUpdate = true; }); return m;
  }
  light(x, y, z, col, i) { this.lamps.push([x, y, z, Math.min(2.2, i / 12)]); }
  fire(x, y, z, s = 1, lit) { super.fire(x, y, z, s, lit); if (!lit) { const p = this._w(x, z); this.lamps.push([p.x, p.y + y + .5, p.z, Math.min(1.2, .35 + s * .7)]); } }
  water(shape, x, y, z) {
    const g = shape.rotateX(-PI / 2), P = g.attributes.position, n = P.count, u = [], m = [], c = []; const p = this._w(x, z);
    for (let i = 0; i < n; i++) { u.push(P.getX(i) * .42, P.getZ(i) * .3); m.push(7, 1); c.push(1, 1, 1); }
    g.setAttribute('aUv', new T.Float32BufferAttribute(u, 2)); g.setAttribute('aMat', new T.Float32BufferAttribute(m, 2)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3));
    const q = new T.Mesh(g, wool('dbl')); q.position.set(p.x, p.y + y, p.z); q.rotation.y = p.ry; q.receiveShadow = true; this.group.add(q); return q;
  }
  smoke(x, y, z, s = 1, col = '#8f8a86', h = 9, n = 12) {
    if (!this.a('flocon')) return super.smoke(x, y, z, s, col, h, n); const p = this._w(x, z), c = new T.Color(col).lerp(new T.Color('#ffffff'), this.id === 'verdun' ? .12 : .42);
    const m = this.swarm(Math.ceil(n * .8), this.pk.flocon, wool(), (o, q, t) => { const a = (t * .075 * (1 + q[0] * .4) + q[1]) % 1; o.position.set(p.x + Math.sin(q[2] * 9 + a * 4) * a * s + a * a * 1.6 * s, p.y + y + a * h, p.z + Math.cos(q[3] * 9 + a * 3) * a * s); o.rotation.y = q[2] * 6; o.scale.setScalar(s * (.22 + a * .8) * (a > .72 ? (1 - a) * 3.57 : 1) + .001); });
    for (let i = 0; i < m.count; i++) m.setColorAt(i, new T.Color(c).multiplyScalar(.86 + (i % 4) * .07)); m.receiveShadow = false;
  }
  /* ---- Végétation et accessoires ---- */
  tree(kind, x, z, s = 1) {
    const sn = this.look.snow, M = { chene: ['arbreA', 1.18], tilleul: ['arbreB', 1.12], pin: [sn ? 'sapinN' : 'sapin', 1.08], cypres: ['cypres', 1], parasol: ['pinParasol', 1], bouleau: ['bouleau', 1], nu: ['arbreNu', 1], mort: ['arbreMort', 1], buis: ['buis', 1], boule: ['boule', 1], oranger: ['oranger', 1], buisson: [this.alea() < .5 ? 'buissonA' : 'buissonB', 1] }[kind];
    if (!M || !this.a(M[0])) return super.tree(kind, x, z, s); const loin = Math.hypot(x, z) > 58; this.pose(M[0], x, z, this.alea() * 6, s * M[1], { cast: !loin }); if (kind !== 'buisson') this.round(x, z, (kind === 'buis' || kind === 'oranger' ? .6 : .34) * s, 6 * s);
  }
  win(x, y, z, w, h, o = {}) {
    if (this.muet) return; const lit = o.lit ?? hash(x + this.k.top.elements[12], y, z + this.k.top.elements[14]) < (this.look.vitres ?? .6), n = lit ? 'fenL' : 'fenN'; if (!this.a(n)) return super.win(x, y, z, w, h, o);
    this.pose(n, x, z, o.ry || 0, [w, h / 2, 1], { y }); if (o.sh) for (const s of [-1, 1]) this.k.box(w * .46, h, .09, o.sh, x + s * (w * .5 + w * .27), y, z + .05, { ry: o.ry || 0, b: 'plain' });
  }
  column(x, z, r, h, col = '#efe6d0', cap, y = 0) { if (this.muet) return; if (!this.a('colonne')) return super.column(x, z, r, h, col, cap, y); this.pose('colonne', x, z, 0, [r, h / 10, r], { y, tint: col, cast: 1 }); }
  statue(x, y, z, s = 1, col = '#efe9da', ry = 0) { if (this.muet) return; if (!this.a('statue')) return super.statue(x, y, z, s, col, ry); this.pose('statue', x, z, ry, s, { y, tint: col, cast: 1 }); }
  barrel(x, z, s = 1) { if (!this.a('tonneau')) return super.barrel(x, z, s); this.pose('tonneau', x, z, x, s, { cast: 1 }); this.round(x, z, .4 * s, .85); }
  crate(x, z, s = .8, ry = .2, y = 0) { if (!this.a('caisse')) return super.crate(x, z, s, ry, y); this.pose('caisse', x, z, ry, s / .85, { y, cast: 1 }); this.solid(x, z, s, s, ry, s, y); this.deck(x, z, s, s, y + s * .84, ry); }
  stall(x, z, ry, c1, c2, goods) { const n = this.look.etals?.[this.ne = (this.ne ?? -1) + 1]; if (!n || !this.a(n)) return super.stall(x, z, ry, c1, c2, goods); this.pose(n, x, z, ry, 1, { cast: 1 }); this.solid(x, z, 3.1, 1.5, ry, 2.6); }
  cart(x, z, ry, load) { if (!this.a('chariot')) return super.cart(x, z, ry, load); this.k.at(x, 0, z, ry, () => { this.pose('chariot', 0, 0, 0, 1, { cast: 1 }); load && load(this.k); this.solid(0, 0, 1.9, 2.6, 0, 1.4); }); }
  lamp(x, z, col) { if (!this.a('reverbere')) return super.lamp(x, z, col); this.pose('reverbere', x, z, 0, 1, { cast: 1 }); this.round(x, z, .22, 4); }
  cannon(x, z, ry, col) { if (!this.a('canon')) return super.cannon(x, z, ry, col); this.pose('canon', x, z, ry, 1, { cast: 1 }); this.k.at(x, 0, z, ry, () => this.solid(0, -.2, 1.4, 2.8, 0, 1.2)); }
  fence(a, b, h = 1) { const k = this.k, L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 1.6)), P = i => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]; for (let i = 0; i <= n; i++) { const [x, z] = P(i); this.pose('poteau', x, z, i, [.8, h, .8], { cast: 1 }); } for (const y of [.42, .84]) for (let i = 0; i < n; i++) { const [x, z] = P(i), [X, Z] = P(i + 1); k.beam([x, h * y, z], [X, h * (y - .02), Z], .06, '#a97c50', { round: 1, n: 7, y: 'cordes' }); } this.solid((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, L, .25, -Math.atan2(b[1] - a[1], b[0] - a[0]), h); }
  house(x, z, ry, o = {}) { if (!this.a('fermette')) return super.house(x, z, ry, o); const { w = 6, d = 6, h = 5 } = o; this.pose('fermette', x, z, ry, [w / 8, h / 5.5, d / 7], { cast: 1 }); this.solid(x, z, w, d, ry); }
  paris(x, z, ry, o = {}) {
    const { w = 12, d = 9, n = 5, shop } = o, i = this.np = (this.np ?? -1) + 1, L = this.look.immeubles?.[n], name = L && L[i % L.length]; if (!name || !this.a(name)) return super.paris(x, z, ry, o);
    const k = this.k, f = d / 2; k.at(x, 0, z, ry, () => {
      this.pose(name, 0, 0, 0, [w / 12, 1, d / 9], { cast: 1 }); this.solid(0, 0, w, d);
      if (shop) { const W = w - .8; k.box(W, 2.75, .34, shop.c, 0, 0, f + .06); k.box(W + .3, .2, .6, '#f2e4c4', 0, 2.72, f + .18, { y: 'cordes' }); for (const [X, l] of [[-W * .3, W * .32], [W * .06, W * .28]]) { k.box(l, 1.55, .12, LAMPE, X, .82, f + .22, { b: 'glow' }); for (const q of [-.5, 0, .5]) k.beam([X + q * l, .78, f + .3], [X + q * l, 2.42, f + .3], .055, shop.c, { round: 1, y: 'cordes' }); for (const y of [.78, 2.42]) k.beam([X - l / 2, y, f + .3], [X + l / 2, y, f + .3], .065, shop.c, { round: 1, y: 'cordes' }); } k.box(1.1, 2.25, .2, '#5a3a2a', w / 2 - 1.3, 0, f + .2); k.box(.66, 1.1, .1, LAMPE, w / 2 - 1.3, .95, f + .3, { b: 'glow' }); k.sph(.06, '#f2c14a', w / 2 - 1.7, 1, f + .36);
        if (shop.awn) for (let i = 0; i < 10; i++) { const X = -w / 2 + .5 + (i + .5) * (w - 1) / 10, c = i % 2 ? shop.awn : '#fbf0dc'; k.box((w - 1) / 10 + .01, .08, 1.7, c, X, 2.6, f + .95, { rx: .32, b: 'plain' }); k.sph((w - 1) / 20, c, X, 2.34, f + 1.74, { s: [1, .55, .18], n: 9 }); }
        const p = this._w(0, f + 1.6); this.lamps.push([p.x, 1.7, p.z, .9]); this.panel(w - 1.4, .62, 512, 48, (g, W, H) => { g.fillStyle = shop.c; g.fillRect(0, 0, W, H); g.fillStyle = shop.t || '#ffe9b4'; g.font = `700 36px ${shop.f || 'Georgia'}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(shop.n, W / 2, H / 2 + 2); }, 0, shop.awn ? 3.24 : 3.24, f + .3); }
      else { k.box(1.7, 2.7, .26, '#f2e4c4', 0, 0, f + .04); k.box(1.3, 2.4, .34, o.door || '#3e5a4c', 0, 0, f + .05); k.sph(.06, '#f2c14a', .42, 1.1, f + .26); for (const s of [-1, 1]) if (w > 7) this.win(s * w * .3, .9, f + .05, 1.1, 1.6, { lit: 1 }); }
    });
  }
  /* ---- Sol ---- */
  ground(paint) {
    super.ground(G => {
      const self = this, H = Object.create(G), D = doux; H.path = (pts, w, col, edge) => { self.chemins.push({ pts, w, col, edge }); G.path(pts, w, D(col), edge && D(edge)); }; H.blob = (n, c, ...a) => G.blob(n, c.map(D), ...a); H.rect = (x, y, w, h, c) => G.rect(x, y, w, h, D(c)); H.disc = (x, y, R, c) => G.disc(x, y, R, D(c));
      H.pave = (x, y, w, h, s, cols, a) => { self.sol.push({ x, y, w, h, s, cols }); G.g.globalAlpha = .9; G.rect(x, y, w, h, '#' + new T.Color(cols[0]).multiplyScalar(.5).getHexString()); G.g.globalAlpha = 1; }; paint(H);
    });
    const c = document.createElement('canvas'); c.width = c.height = 560; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(this.gcanvas, 0, 0, 560, 560); this.px = g.getImageData(0, 0, 560, 560).data;
  }
  teinte(x, z) { const i = Math.round((x / 140 + .5) * 560), j = Math.round((z / 140 + .5) * 560); if (i < 0 || j < 0 || i > 559 || j > 559) return [0, 1, 0]; const k = (j * 560 + i) * 4; return [this.px[k], this.px[k + 1], this.px[k + 2]]; }
  herbe(x, z) { const [r, g, b] = this.teinte(x, z); return g - r > (this.look.seuil ?? 6) && g > b + 8; }
  dedans(x, z, e = 0) { return this.cols.some(c => !c.soft && (c.r ? Math.hypot(x - c.x, z - c.z) < c.r + e : Math.abs((x - c.x) * c.c - (z - c.z) * c.s) < c.hw + e && Math.abs((x - c.x) * c.s + (z - c.z) * c.c) < c.hd + e)); }
  tufts(avoid) { this.evite = avoid; }
  chemin(x, z) { let m = 99; for (const { pts, w } of this.chemins) for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); m = Math.min(m, Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t) - w / 2); } return m; }
  plat(x, z) { return this.floor(x, z, 30) - this.height(x, z) < .03 && !this.zones.some(q => x > q.x0 - .6 && x < q.x1 + .6 && z > q.z0 - .6 && z < q.z1 + .6); }
  // Pavés, galets, herbe, fleurs, accessoires, collines et nuages
  habiller() {
    const L = this.look, r = this.alea, lo = this.q === 'lo', P = (...a) => this.pose(...a), pick = a => a[Math.floor(r() * a.length)];
    for (const S of this.sol) { const dalle = L.sol === 'dalle' && this.a('dalle'), pas = Math.max(S.s, L.pas || .95) * (lo ? 1.3 : 1); for (let j = 0, z = S.y - S.h / 2 + pas / 2; z < S.y + S.h / 2; z += pas * (dalle ? 1 : .86), j++) for (let x = S.x - S.w / 2 + (j & 1 ? pas : pas / 2); x < S.x + S.w / 2; x += pas) { if (Math.hypot(x, z) > 60 || this.herbe(x, z) || this.dedans(x, z, -.4) || !this.plat(x, z)) continue; const e = dalle ? .05 : .15, s = pas * (dalle ? .96 : 1.02 + r() * .1); P(dalle ? 'dalle' : 'pave' + Math.floor(r() * 3), x + (r() - .5) * e, z + (r() - .5) * e, dalle ? (r() - .5) * .07 : r() * 6, [s, .7 + r() * .4, dalle ? s : s * (.8 + r() * .16)], { tint: pick(L.dalles || S.cols) }); } }
    if (L.bord) for (const { pts, w, edge } of this.chemins) { if (!edge && L.bord !== 2) continue; const C = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], 0, p[1])), false, 'centripetal'), l = C.getLength(), n = Math.floor(l / (lo ? 1.3 : .8)); for (let i = 0; i <= n; i++) { const p = C.getPointAt(i / n), d = C.getTangentAt(i / n); for (const e of [-1, 1]) { const x = p.x + d.z * e * w * .52 + (r() - .5) * .3, z = p.z - d.x * e * w * .52 + (r() - .5) * .3; if (Math.hypot(x, z) > 56 || this.chemin(x, z) < -.45 || this.dedans(x, z, .1) || !this.plat(x, z) || r() < .2) continue; const s = .32 + r() * .4; P('pave' + Math.floor(r() * 3), x, z, r() * 6, [s, s * 2, s * .85], { tint: pick(L.galets || ['#b9aea4', '#cfc3b3', '#9d939c']) }); } } }
    const loin = [this.prev, this.next, this.spawn], libre = (x, z, e) => !(this.nus || []).some(q => Math.hypot(x - q[0], z - q[1]) < q[2]) && !this.dedans(x, z, e) && this.plat(x, z) && !(this.evite && this.evite(x, z) && this.chemin(x, z) < .3);
    const V = L.grass || ['#7fb04e', '#96c25c', '#6a9c42', '#a9cb6a'], N = Math.round((lo ? 1000 : 2500) * (L.brins ?? 1)); let n = 0; for (let g = 0, cx = 0, cz = 0; g < N * 9 && n < N; g++) { if (g % 9 === 0) { const a = r() * 6.283, d = Math.sqrt(r()) * 57; cx = Math.sin(a) * d; cz = Math.cos(a) * d; } const x = cx + (r() - .5) * 3.4, z = cz + (r() - .5) * 3.4; if (!(L.partout || this.herbe(x, z)) || !libre(x, z, .12) || this.chemin(x, z) < .15) continue; P('touffe', x, z, r() * 6, (.8 + r() * .75) * (L.brin || 1), { tint: pick(V), wind: 1 }); n++; }
    const F = L.fleurs || ['fleursA', 'fleursB', 'fleursC']; for (let g = 0, q = 0; g < 1600 && q < (lo ? 50 : 100) * (L.nf ?? 1); g++) { const a = r() * 6.283, d = 5 + Math.sqrt(r()) * 46, x = Math.sin(a) * d, z = Math.cos(a) * d; if (!(L.partout || this.herbe(x, z)) || !libre(x, z, .4) || this.chemin(x, z) < .5 || this.talk.some(p => Math.hypot(x - p.x, z - p.z) < 1.4)) continue; P(F[q % F.length], x, z, r() * 6, .9 + r() * .5); q++; }
    this.garnir();
    if (L.monts !== 0) for (let i = 0; i < 17; i++) { const a = i / 17 * 2 * PI + .2, R = 100 + (i % 3) * 13; super.pose('colline', Math.sin(a) * R, Math.cos(a) * R, i, [2.3 + (i % 3) * .5, (2.4 + (i % 4) * .7) * (L.monts || 1), 2.1], { tint: (L.collines || ['#6f9a56', '#5f8a58', '#86a860'])[i % 3], gy: 2 }); }
    const N2 = []; if (L.nuages !== 0 && this.a('nuage')) for (let i = 0; i < 13; i++) { const a = i / 13 * 2 * PI + .1, R = 92 + (i % 3) * 22, s = 4.4 + (i % 4) * 1.5, me = super.pose('nuage', Math.sin(a) * R, Math.cos(a) * R, a + PI, s, { solo: 1, gy: 40 + (i % 4) * 9 }); if (L.nuage) { me.geometry = this.nuageT ||= teinter(me.geometry, L.nuage); } me.receiveShadow = false; N2.push([me, me.position.y, i]); } this.ups.push((dt, t) => { for (const [me, y, i] of N2) me.position.y = y + Math.sin(t * .22 + i) * 1.1; });
  }
  // Petits décors de l'époque dans les espaces libres
  garnir() {
    const D = this.look.dress; if (!D) return; const [n, ...K] = D, r = this.alea; const J = {
      fleurs: [0, 0, [['fleursA', 0, 0, 1.3], ['fleursB', .6, .2, 1.2], ['fleursC', -.3, .6, 1.2]]], coquelicots: [0, 0, [['coquelicots', 0, 0, 1.2], ['coquelicots', .7, .3, 1]]], lavande: [.5, .6, [['lavande', 0, 0, 1.1], ['lavande', .85, .1, .9]]], buisson: [.8, .9, [['buissonB', 0, 0, 1.1], ['buissonA', .8, .3, .7]]], neige: [.8, .9, [['buissonN', 0, 0, 1.1], ['buissonN', .8, .3, .7]]], galets: [.8, .7, [['rocher', 0, 0, .7], ['rocher', .8, .3, .42], ['rocher', .3, .7, .3]]], champi: [0, 0, [['champi', 0, 0, 1.1]]], souche: [.55, .6, [['souche', 0, 0, 1]]], bois: [.85, 1, [['bois', 0, 0, 1]]], amphores: [.75, 1, [['amphore', 0, 0, 1], ['amphore', .55, .15, .8], ['amphore', .15, .6, .62]]], panier: [.75, .5, [['panierP', 0, 0, 1.1], ['panierL', .75, .2, 1], ['panierP', .2, .72, .9]]], foin: [.85, 1.2, [['foin', 0, 0, 1]]], tonneau: [.9, 1, [['tonneau', 0, 0, 1], ['tonneau', .8, .15, .9], ['caisse', .4, .85, .55]]], caisse: [.9, 1.1, [['caisse', 0, 0, 1], ['caisse', .9, .25, .7]]], sacs: [.9, .8, [['sacs', 0, 0, 1]]], pot: [.75, 1, [['pot', 0, 0, 1.15], ['pot', .78, .25, .85]]], vase: [.6, 1.6, [['vase', 0, 0, 1]]], massif: [1.2, .6, [['massif', 0, 0, 1]]], banc: [1, .9, [['banc', 0, 0, 1.05]]], parasol: [1.3, 1, [['parasol', 0, 0, 1]]] };
    this.places(n).forEach(([x, z], i) => { const j = J[K[i % K.length]]; if (!j) return; const ry = r() * 6.283; this.k.at(x, 0, z, ry, () => { for (const [m, a, b, s] of j[2]) this.pose(m, a, b, r() * 6 * (m !== 'banc'), s, { cast: 1 }); if (j[0]) this.round(0, 0, j[0], j[1]); }); });
  }
  finish() { this.habiller(); return super.finish(); }
}
// Copie teintée d'un modèle blanc
function teinter(g, col) { const h = g.clone(), c = new T.Color(col), a = g.attributes.color, A = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) { A[i * 3] = a.getX(i) * c.r; A[i * 3 + 1] = a.getY(i) * c.g; A[i * 3 + 2] = a.getZ(i) * c.b; } h.setAttribute('color', new T.BufferAttribute(A, 3)); return h; }
