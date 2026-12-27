// Coiffures en laine. Tout part d'une vraie ligne d'implantation (front, tempes, tour d'oreille, nuque) :
// un fond de laine épouse exactement le crâne jusqu'à cette ligne, puis les brins sont posés dessus, de la racine à la pointe.
import { T, lerp } from './kit.js';
const RD = Math.PI / 180, V3 = (x, y, z) => new T.Vector3(x, y, z), OY = .155;
const dir = (a, th) => V3(Math.sin(a * RD) * Math.sin(th * RD), Math.cos(th * RD), Math.cos(a * RD) * Math.sin(th * RD));
// Ligne d'implantation : [azimut depuis le visage, angle depuis le sommet]
const LIGNE = [[0, 56], [28, 58], [48, 64], [62, 76], [69, 90], [78, 94], [84, 88], [91, 84], [99, 88], [106, 101], [114, 114], [135, 122], [180, 126]];
// Cheveux tirés ou longs : pas de pattes devant l'oreille
const SANS = [[0, 56], [28, 58], [48, 64], [62, 73], [74, 80], [86, 84], [94, 87], [102, 96], [114, 114], [135, 122], [180, 126]];
const ligne = L => a => { a = Math.abs(a); for (let i = 1; i < L.length; i++) if (a <= L[i][0]) { const [a0, t0] = L[i - 1], [a1, t1] = L[i]; return lerp(t0, t1, (a - a0) / (a1 - a0)); } return 126; };
const hasard = i => { const q = Math.sin(i * 91.7 + 3) * 4375.5; return q - Math.floor(q); };
const slerp = (A, B, t) => { const w = Math.acos(Math.max(-1, Math.min(1, A.dot(B)))); if (w < 1e-4) return A.clone(); const s = Math.sin(w); return A.clone().multiplyScalar(Math.sin((1 - t) * w) / s).addScaledVector(B, Math.sin(t * w) / s); };

// Point à la surface de la tête (crâne + joues) dans une direction, décollé de h
const crane = (o, f) => {
  const ell = (d, cy, cz, r) => { const u = d.x / r[0], v = d.y / r[1], w = d.z / r[2], y0 = -cy / r[1], z0 = -cz / r[2], A = u * u + v * v + w * w, B = v * y0 + w * z0, C = y0 * y0 + z0 * z0 - 1, D = B * B - A * C; return D < 0 ? 0 : (-B + Math.sqrt(D)) / A; };
  const rA = f.map(v => v * .17), rB = o.face === 'carre' ? [.148, .094, .13] : [.147 * f[0], .1014, .13], cB = o.face === 'carre' ? -.065 : -.055;
  return (d, h = 0) => d.clone().multiplyScalar(Math.max(ell(d, 0, 0, rA), ell(d, cB, .017, rB)) + h).add(V3(0, OY, 0));
};
// Barbe : part des pattes, longe la mâchoire et laisse la bouche libre
const BARBE = [[0, 129], [9, 127], [16, 119], [24, 112], [42, 108], [58, 100], [70, 90], [82, 84], [92, 100], [104, 118]];
export function barbe(k, o, f) {
  const P = crane(o, f), haut = ligne(BARBE), longue = o.beard === 'longue', nA = o.pnj ? 30 : 46, nT = 9, p = [], n = [], uv = [], ix = [];
  for (let j = 0; j <= nT; j++) for (let i = 0; i <= nA; i++) {
    const a = lerp(-104, 104, i / nA), A = Math.abs(a), t = j / nT, th = lerp(haut(a), 158, t), e = Math.sin(Math.min(1, t * 1.25 + .05) * 3.1416 * .62), cote = Math.min(1, (104 - A) / 42), d = dir(a, th), v = P(d, -.004 + .030 * e * cote);
    if (longue) { const w = Math.max(0, Math.cos(Math.min(90, A * 1.35) * RD)) * Math.sin(Math.min(1, t * 1.05) * 3.1416 * .8); v.y -= .085 * w; v.z += .018 * w; }
    p.push(v.x, v.y, v.z); n.push(d.x, d.y, d.z); uv.push(i / nA, t); if (i && j) { const q = j * (nA + 1) + i; ix.push(q - nA - 2, q - 1, q, q - nA - 2, q, q - nA - 1); }
  }
  const g = new T.BufferGeometry(); g.type = 'Fond'; g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); k.put(g, o.hairC, 0, 0, 0, { y: 'bouclette', ao: .12, s: 1 });
}

export function coiffure(k, o, f) {
  const s = o.hair, c = o.hairC; if (s === 'chauve') return; const bord = ligne(['queue', 'chignon', 'tresses', 'carre', 'long', 'perruque'].includes(s) ? SANS : LIGNE);
  const pnj = !!o.pnj, couvert = !!(o.hat || o.cap), fem = o.sexe === 'f', q = pnj ? .72 : 1, br = .0128 / Math.sqrt(q) * (couvert ? .8 : 1);
  const sombre = new T.Color(c).getHSL({}).l < .04, clair = sombre ? .5 : .08, teinte = i => '#' + new T.Color(c).lerp(new T.Color(i % 2 ? (sombre ? '#7d5a44' : '#fff2e0') : '#000000'), hasard(i) * (i % 2 ? clair : .16)).getHexString(), fond = '#' + new T.Color(c).multiplyScalar(.92).getHexString();
  const P = crane(o, f);
  const S = (a, th, h) => P(dir(a, th), h);

  // Fond : une calotte aux couleurs des cheveux, bord rentré contre la peau
  const calotte = (matiere = 'cordes', h = .006, col = fond) => {
    const nA = pnj ? 36 : 56, nT = 9, p = [], n = [], uv = [], ix = [];
    for (let j = 0; j <= nT + 1; j++) for (let i = 0; i <= nA; i++) { const a = -180 + i / nA * 360, t = Math.min(1, j / nT), d = dir(a, bord(a) * t), v = P(d, j > nT ? -.012 : h * (t > .9 ? .75 : 1)); p.push(v.x, v.y, v.z); n.push(d.x, d.y, d.z); uv.push(i / nA, t); if (i && j) { const e = j * (nA + 1) + i; ix.push(e - nA - 2, e - 1, e, e - nA - 2, e, e - nA - 1); } }
    surface(p, n, uv, ix, col, matiere);
  };
  const surface = (p, n, uv, ix, col, matiere) => { const g = new T.BufferGeometry(); g.type = 'Fond'; g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); k.put(g, col, 0, 0, 0, { y: matiere, ao: .05, s: 1 }); };
  // Racines régulièrement espacées le long de l'implantation
  const racines = (n, a0 = -180, a1 = 180) => { const L = [], m = 240; let acc = 0, av = null; for (let i = 0; i <= m; i++) { const a = lerp(a0, a1, i / m), v = S(a, bord(a), 0); if (av) acc += v.distanceTo(av); av = v; L.push([acc, a]); } const out = []; for (let i = 0, j = 0; i < n; i++) { const x = (i + .5) / n * acc; while (L[j][0] < x) j++; out.push(L[j][1]); } return out; };
  // Une mèche posée sur le crâne, de A à B. h = épaisseur (début, milieu, fin) ; vague = courbure latérale
  const pose = (A, B, m, h, vague = 0) => { const cr = A.clone().cross(B).normalize(), out = []; for (let i = 0; i <= m; i++) { const t = i / m, d = slerp(A, B, t).addScaledVector(cr, vague * Math.sin(t * 3.1416)).normalize(); out.push(P(d, t < .5 ? lerp(h[0], h[1], t * 2) : lerp(h[1], h[2], t * 2 - 1))); } return out; };
  const brin = (pts, i, r = br, e = {}) => k.fil(pts, r, e.col || teinte(i), { n: 5, seg: pnj ? pts.length + 1 : pts.length * 2, ao: .1, ...e });
  const N = n => Math.round(n * q * (couvert ? 1.2 : 1)), plis = couvert ? .3 : 1, H = couvert ? [.004, .005, .003] : [.006, .009, .004];

  const calme = () => calotte();
  // Raie au milieu : point de la raie, de l'avant (55°) vers l'arrière (négatif)
  const raie = phi => dir(phi >= 0 ? 0 : 180, Math.abs(phi));
  // Attache : tous les brins filent vers un même point K
  const tire = (K, n, e = {}) => racines(N(n)).forEach((a, i) => brin(pose(dir(a, bord(a) + 1), K, 5, couvert ? [.003, .005, .005] : [.003, .010, .010]), i, br, { taper: [1, .62], ...e }));
  // Mèches qui descendent librement sous la tête
  const tombe = (L, { a0 = 66, front = 48, arriere = -52, rentre = .9, n = 17, ondule = 0, pointe = 0 } = {}) => {
    const bas = OY - L, tour = (a, h) => S(a, 88, h), suite = (a, h, y) => { const v = tour(a, h), out = []; for (const t of [.3, .65, 1]) { const w = 1.02 - (1.02 - rentre) * Math.pow(t, 1.5); out.push(V3(v.x * w + Math.sin(t * 6 + a) * ondule, lerp(v.y, y, t), v.z * w - (1 - w) * .02)); } return out; };
    // voile intérieur, pour qu'on ne voie jamais au travers
    const nA = pnj ? 22 : 34, p = [], nn = [], uv = [], ix = []; for (let j = 0; j < 5; j++) for (let i = 0; i <= nA; i++) { const a = lerp(a0 + 3, 360 - a0 - 3, i / nA), v = [S(a, 70, .003), tour(a, .003), ...suite(a, .003, bas + .018)][j]; p.push(v.x, v.y, v.z); const d = dir(a, 90); nn.push(d.x, 0, d.z); uv.push(i / nA, j / 4); if (i && j) { const e = j * (nA + 1) + i; ix.push(e - nA - 2, e - 1, e, e - nA - 2, e, e - nA - 1); } } surface(p, nn, uv, ix, fond, 'cordes');
    const m = N(n); for (const x of [-1, 1]) for (let i = 0; i <= m; i++) { const t = i / m, a = x * lerp(a0, 180, t); if (x < 0 && i === m) continue; const h = .008 + hasard(i + 5) * .004 * plis; brin([...pose(raie(lerp(front, arriere, Math.pow(t, .92))), dir(a, 88), 4, couvert ? [.004, .006, h] : [.007, .012, h]), ...suite(a, h, bas - pointe * Math.pow(t, 2) + (hasard(i * 3 + x) - .5) * .024)], i * 2 + (x > 0 ? 1 : 0), br * 1.06, { taper: [.7, 1], tip: .84 }); }
  };
  const frange = (n, large, th, e = {}) => { if (o.hat && o.hat !== 'couronne' && o.hat !== 'bandeau') return; for (let i = 0; i < n; i++) { const a = lerp(-large, large, i / (n - 1)); brin(pose(dir(a * .5, 12), dir(a, th + hasard(i + 2) * 3 - Math.abs(a) * .02), 4, couvert ? [.007, .009, .008] : [.012, .024, .012]), i + 50, br * 1.12, { taper: [.7, 1.08], tip: .8, ...e }); } };
  const elastique = (d, R, r, h, col) => { const v = P(d, h), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V3(0, 0, 1), d)); k.tor(R, r, col, v.x, v.y, v.z, { rx: e.x, ry: e.y, rz: e.z, y: 'cordes', n: 14 }); };

  if (s === 'rase') return calotte('bouclette', .005, c);
  if (s === 'court') {
    calme(); const C = dir(168, 24);
    racines(N(46)).forEach((a, i) => { if (Math.abs(a) < 40 && !couvert) return; brin(pose(C, dir(a, bord(a) + 3 + hasard(i) * 3), 5, H, .1 * plis), i, br, { taper: [.6, 1], tip: .82 }); });
    if (couvert) return;
    // deuxième épaisseur, plus courte, qui donne le volume du dessus
    const m = N(24); for (let i = 0; i < m; i++) { const a = -180 + (i + .5) / m * 360; brin(pose(C, dir(a, bord(a) * (.62 + hasard(i + 8) * .12)), 4, [.012, .026, .012], .14), i + 20, br * 1.05, { taper: [.6, 1.1], tip: .72 }); }
    // frange balayée sur le côté depuis une raie
    const g = fem ? 11 : 9; for (let i = 0; i < g; i++) { const t = i / (g - 1); brin(pose(dir(lerp(-58, -20, t), lerp(46, 18, t)), dir(lerp(-44, 56, t), (fem ? 69 : 65) + Math.sin(t * 3.1) * 3), 5, [.012, .032, .012], -.12), i + 70, br * 1.15, { taper: [.7, 1.1], tip: .76 }); }
    if (!fem) for (let i = 0; i < 3; i++) { const d = dir(150 + i * 28, 22); brin([P(d, .008), P(dir(140 + i * 34, 17), .034), P(dir(120 + i * 44, 24), .046)], i, br, { tip: .4 }); }
  }
  if (s === 'boucle') {
    calotte('bouclette', .008); const m = pnj ? 58 : 96, R = pnj ? .037 : .031; for (let i = 0; i < m; i++) { const th = Math.acos(1 - (i + .5) / m * 1.62) / RD, a = ((i * 137.508) % 360) - 180; if (th > bord(a) + (Math.abs(a) < 50 ? 6 : Math.abs(a) > 116 ? 3 : 0) || (couvert && th < 72)) continue;
      // chaque boucle est un petit escargot de laine couché sur le crâne
      const d = dir(a, th), u = V3(0, 1, 0).cross(d).normalize(), w = d.clone().cross(u), C = P(d, .008), pts = [], z = pnj ? 9 : 14, sens = i % 2 ? 1 : -1, r1 = R * (.86 + hasard(i) * .3); for (let j = 0; j <= z; j++) { const t = j / z, an = sens * (t * 10.4 + i), ra = r1 * (1 - t * .84); pts.push(C.clone().addScaledVector(u, Math.cos(an) * ra).addScaledVector(w, Math.sin(an) * ra).addScaledVector(d, t * .02 * plis)); } k.fil(pts, R * .36, teinte(i), { raw: 1, n: pnj ? 4 : 5, ao: .12 }); }
  }
  if (s === 'afro') {
    calotte('bouclette', .02, fond); const m = pnj ? 60 : 92, h = couvert ? .018 : .05; for (let i = 0; i < m; i++) { const th = Math.acos(1 - (i + .5) / m * 1.6) / RD, a = ((i * 137.508) % 360) - 180, A = Math.abs(a), lim = bord(a) - (A < 60 ? 5 : A < 110 ? 2 : 1); if (th > lim || (couvert && th < 80)) continue; const e = h * Math.min(1, .3 + (lim - th) / 26), v = S(a, th, e); k.sph(.047 + hasard(i) * .008, teinte(i * 2), v.x, v.y, v.z, { y: 'bouclette', n: pnj ? 6 : 8, ao: .1 }); if (h > .03 && !pnj) { const w = S(a, th, e * .35); k.sph(.045, fond, w.x, w.y, w.z, { y: 'bouclette', n: 6 }); } }
  }
  if (s === 'carre') { calme(); tombe(.155, { a0: 66, front: 40, rentre: .9, n: 17 }); frange(11, 54, 69); }
  if (s === 'long') { calme(); tombe(.285, { a0: 62, front: 55, rentre: .7, n: 20, ondule: .006, pointe: .035 }); }
  if (s === 'queue') {
    calme(); const K = dir(180, couvert ? 98 : 56); tire(K, 48); elastique(K, .034, .015, .02, o.accC || '#e4572e');
    const v = P(K, .014), L = [[0, 0, 0, .014], [0, K.y * .05, -.055, .026], [0, -.03, -.09, .038], [0, -.12, -.098, .042], [0, -.21, -.078, .034], [0, -.28, -.05, .012]]; const m = N(17); for (let i = 0; i < m; i++) { const a = i * 2.4, r = Math.sqrt((i + .3) / m), cut = 1 - hasard(i + 4) * .1; brin(L.map(([x, y, z, w]) => V3(v.x + Math.sin(a) * r * w, v.y + y * cut, v.z + z + Math.cos(a) * r * w * .8)), i, br * 1.15, { taper: [.8, 1.1], tip: .8 }); }
    if (fem) for (const x of [-1, 1]) for (let i = 0; i < 2; i++) { const b = S(x * (64 + i * 5), 96, .01); brin([...pose(dir(x * (30 + i * 12), bord(30) - 4), dir(x * (64 + i * 5), 88), 3, [.01, .016, .01]), V3(b.x, b.y - .035, b.z), V3(b.x * .97, b.y - .075 + i * .02, b.z + .008)], i + 9, br, { tip: .7 }); }
  }
  if (s === 'chignon' && o.hat !== 'coiffe') {   // sous une coiffe, le chignon est rangé
    calme(); const K = dir(180, couvert ? 92 : fem ? 30 : 38); tire(K, 48); const R = pnj ? .05 : .054, C = P(K, .036), u = V3(1, 0, 0), w = K.clone().cross(u); elastique(K, .038, .013, .012, o.accC || '#e4572e'); k.sph(R * .94, fond, C.x, C.y, C.z, { y: 'cordes', n: 10 });
    const z = pnj ? 38 : 60, pts = []; for (let j = 0; j <= z; j++) { const t = j / z, th = lerp(2.5, .1, t), an = t * 31; pts.push(C.clone().addScaledVector(K, Math.cos(th) * R).addScaledVector(u, Math.sin(th) * Math.cos(an) * R).addScaledVector(w, Math.sin(th) * Math.sin(an) * R)); } k.fil(pts, .0125, teinte(3), { raw: 1, n: 5, ao: .14 });
  }
  if (s === 'tresses') {
    calme(); for (const x of [-1, 1]) {
      const K = dir(x * 112, 110), m = N(27); for (let i = 0; i <= m; i++) brin(pose(raie(lerp(55, -124, i / m)), K, 5, couvert ? [.004, .006, .006] : [.006, .011, .010]), i * 2 + (x > 0 ? 1 : 0), br, { taper: [1, .62] });
      const v = P(K, .012), R = .019, z = pnj ? 13 : 20, centre = t => V3(v.x * (1 + .1 * Math.sin(t * 2.6)), v.y - t * .3, v.z + .1 * Math.sin(t * 1.5)); elastique(K, .024, .011, .012, o.hatC2 || o.accC || '#e24f5f');
      for (let b = 0; b < 3; b++) { const pts = []; for (let j = 0; j <= z; j++) { const t = j / z, an = t * 12.5 + b * 2.094, C = centre(t); pts.push(V3(C.x + Math.sin(an) * R * .55, C.y, C.z + Math.sin(an) * R * .8 + Math.cos(an * 2) * .002).add(V3(x * Math.sin(an * 2) * R * .5, 0, 0))); } k.fil(pts, .0165, teinte(b + 5), { raw: 1, n: pnj ? 5 : 6, ao: .1 }); }
      const B = centre(1); k.tor(.018, .010, o.hatC2 || o.accC || '#e24f5f', B.x, B.y, B.z, { rx: 1.57, y: 'cordes', n: 10 }); for (let i = 0; i < 6; i++) brin([B, V3(B.x + Math.sin(i * 1.05) * .018, B.y - .03, B.z + Math.cos(i * 1.05) * .018), V3(B.x + Math.sin(i * 1.05) * .012, B.y - .062, B.z + Math.cos(i * 1.05) * .012)], i, .010, { tip: .5 });
    }
  }
  if (s === 'perruque') {
    calme(); const K = dir(180, 104); tire(K, 46); elastique(K, .03, .013, .014, '#2a2430'); for (const x of [-1, 1]) for (let i = 0; i < 3; i++) { const pts = []; for (let j = 0; j <= 26; j++) { const t = j / 26, C = S(x * lerp(72, 112, t), 72 + i * 15, .022); pts.push(V3(C.x + x * Math.cos(t * 22) * .006, C.y + Math.sin(t * 22) * .021, C.z + Math.cos(t * 22) * .021)); } k.fil(pts, .012, teinte(i), { raw: 1, n: 5 }); }
    const v = P(K, .012); for (let i = 0; i < 8; i++) { const a = i * .785; brin([v, V3(Math.sin(a) * .03, v.y - .07, v.z - .02 + Math.cos(a) * .018), V3(Math.sin(a) * .022, v.y - .17, v.z + Math.cos(a) * .014)], i, br, { tip: .75 }); }
  }
}
