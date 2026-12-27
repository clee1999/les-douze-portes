// Le Grand Bleu : décor de la zone crépusculaire. Les modèles viennent de blender/grandbleu.py.
import { T, clamp, clock, noise, smooth, rng } from './kit.js';
import { makeHuman } from './human.js';
import { wool } from './laine.js';
const PI = Math.PI, S = Math.sin, C = Math.cos;

export const LOOKS_BLEU = {
  crepuscule: {
    laine: { auto: 1, ciel: ['#1c5a9c', '#123f80', '#0b2a60', '#071a44', '#050f2c'], sun: '#6fa8e8', si: .62, sky: '#4a7ad0', gnd: '#1c2350', hi: .62, fog: '#071a44', near: 9, far: 74, brins: 0, nf: 0, monts: 0, nuages: 0, bord: 0, etoiles: 0, montagnes: ['#081c48', '#061538'], sat: 1.08, halo: '#9ad4ff' },
    sun: '#6fa8e8', si: .6, dir: [.18, .95, .25], sky: '#4a7ad0', gnd: '#1c2350', hi: .6, fog: '#071a44', near: 9, far: 74, ink: '#0a1230', art: 'affiche', base: '#565a80', tufts: 0, nage: { haut: 9.5, reveil: 1 }
  }
};

// Bulle de verre : un liseré clair et deux reflets, presque rien au milieu
export const bulle = (r, force = 1) => { const m = new T.Mesh(new T.SphereGeometry(r, 32, 22), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { f: { value: force } }, vertexShader: 'varying vec3 n,v; void main(){ vec4 q=vec4(position,1.);\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;\n#endif\nq=modelViewMatrix*q; n=normalize(normalMatrix*normal); v=normalize(-q.xyz); gl_Position=projectionMatrix*q; }', fragmentShader: 'varying vec3 n,v; uniform float f; void main(){ vec3 N=normalize(n); float e=pow(1.-max(dot(N,normalize(v)),0.),2.8); vec3 r=reflect(-normalize(v),N); float s=smoothstep(.955,.985,dot(r,normalize(vec3(-.45,.72,.53))))*.8+smoothstep(.975,.992,dot(r,normalize(vec3(.5,-.42,.76))))*.35; gl_FragColor=vec4(mix(vec3(.45,.72,1.),vec3(.95,1.,1.),e*.5+s),clamp(e*.62+s+.02,0.,.9)*f); }' })); m.renderOrder = 7; return m; };

// Un animal qui parle : même contrat que les habitants (groupe, options, mise à jour)
export function animal(w, i, x, y, z, ry, sexe, voix, top, group, vivre) {
  group.position.set(x, y, z); group.rotation.y = ry; w.group.add(group); w.round(x, z, .75, 2.4, y - 1);
  const h = { group, opt: { sexe, voix }, update(dt, sp, t, mode) { vivre(dt, t, mode); } }; w.talk.push({ i, x, z, y: y - 1, ry, h, mode: null, top: y + top }); return h;
}
export const mesh = (w, n, mat = 'std', o = {}) => { const m = new T.Mesh(w.pk[n], wool(mat)); m.castShadow = !!o.cast; m.receiveShadow = false; return m; };
// Objets semblables qui vivent ensemble : fn(o, q, t, i) place chacun ; les couleurs varient de l'un à l'autre
export function troupe(w, n, nb, mat, fn, cols, seed = 5) {
  const r = rng(seed), m = new T.InstancedMesh(w.pk[n], wool(mat), nb), o = new T.Object3D(), q = Array.from({ length: nb }, () => [r(), r(), r(), r()]); m.frustumCulled = false; if (cols) q.forEach((_, i) => m.setColorAt(i, new T.Color(cols[i % cols.length])));
  w.group.add(m); w.ups.push((dt, t, pl) => { for (let i = 0; i < nb; i++) { o.rotation.set(0, 0, 0); o.scale.setScalar(1); fn(o, q[i], t, i, pl); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; }); return m;
}

// Neige marine : elle ne se voit que dans la lumière d'une lampe
const tourne = (v, c, R) => c - R / 2 + (((v - c + R / 2) % R) + R) % R;
export const neige = (w, nb, g = 1) => troupe(w, 'neigeM', nb, 'std', (o, q, t, i, pl) => { const R = 24; o.position.set(tourne(q[0] * R + S(t * .2 + i) * .5, pl?.x || 0, R), tourne(q[1] * 11 - t * (.12 + q[2] * .14), (pl?.y || 0) + 3.5, 11), tourne(q[3] * R + C(t * .17 + i) * .5, pl?.z || 0, R)); o.rotation.set(i, t * .3 + i, 0); o.scale.setScalar((.012 + q[2] * .02) * g); }, null, 51);
// Plancton : des étincelles qui s'allument et s'éteignent
export function plancton(w, nb, col = '#8ae4ff', g = 1) {
  const r = rng(77), m = new T.InstancedMesh(new T.SphereGeometry(1, 6, 5), new T.MeshBasicMaterial({ color: col }), nb), o = new T.Object3D(), Q = Array.from({ length: nb }, () => [r(), r(), r(), r()]); m.frustumCulled = false; w.group.add(m);
  w.ups.push((dt, t, pl) => { const R = 34, k = (w.eclat ?? 1) * g; Q.forEach((q, i) => { const e = Math.max(0, S(t * (.5 + q[2] * .9) + i * 7.3)) ** 3; o.position.set(tourne(q[0] * R + S(t * .13 + i) * .8, pl?.x || 0, R), tourne(q[1] * 13 + S(t * .11 + i) * .6, (pl?.y || 0) + 5, 13), tourne(q[3] * R + C(t * .12 + i) * .8, pl?.z || 0, R)); o.scale.setScalar((.012 + q[2] * .026) * e * k + 1e-5); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; });
}
// Une pilote assise dans la bulle de son sous-marin
export function cabine(w, i, X, Z, A, modele, nom, encre, opt, voix) {
  const cx = X + S(A) * .95, cz = Z + C(A) * .95, y0 = w.height(X, Z);
  w.pose(modele, X, Z, A, 1, { gy: y0 - .08, solo: 1, cast: 1 }); w.k.at(X, y0, Z, A, () => { w.solid(0, -.7, 3.9, 4.6, 0, 3.1); w.solid(-.85, 2.1, .5, 1.3, 0, .9); w.solid(.55, 1.75, 1, .6, 0, .7); });
  const b = bulle(1.36, .85); b.position.set(cx, y0 + 1.77, cz); w.group.add(b);
  const H = makeHuman({ ...opt, height: 1, pnj: 1 }), [G, D] = H.J.legs; H.group.position.set(cx - S(A) * .3, y0 + .84, cz - C(A) * .3); w.group.add(H.group);
  const h = { group: H.group, opt: { ...H.opt, voix }, update(...a) { H.update(...a); for (const [L, K] of [G, D]) { L.rotation.x = -1.42; K.rotation.x = 1.3; } } };
  w.round(cx, cz, 1.3, 3.1, y0); w.talk.push({ i, x: cx, z: cz, y: y0 + .55, ry: A, h, mode: null, top: y0 + 3.25 }); w.phare = [cx + S(A) * 3, 1.2, cz + C(A) * 3];
  w.clair(() => w.panel(1.7, .42, 512, 128, (g, W, Q) => { g.fillStyle = '#fbf0d8'; g.fillRect(0, 0, W, Q); g.fillStyle = encre; g.font = '800 96px Alegreya,Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(nom, W / 2, Q / 2 + 6); }, X + S(A - PI / 2) * 1.88 - S(A) * .5, y0 + .75, Z + C(A - PI / 2) * 1.88 - C(A) * .5, A - PI / 2));
}
export const INAYA = { sexe: 'f', skin: '#8a5636', hair: 'tresses', hairC: '#1c120e', top: 'veste', topC: '#f0a83a', bottom: 'jean', bottomC: '#34507c', shoeC: '#f4f1ea', eyes: '#3a2418', accC: '#46b0b4' };

export function crepuscule(w) {
  const lo = w.q === 'lo', r = rng(41); w.bound = 36; w.spawn = { x: 0, z: 30, yaw: PI }; w.prev = { x: 0, z: 39, ry: PI }; w.next = { x: 0, z: -33, ry: 0 };
  // Un sommet sous-marin : le sol ondule un peu, puis plonge dans le noir
  w.bumps = (x, z) => { const d = Math.hypot(x, z), c = Math.min(1, Math.abs(x) / 9); return (noise(x * .11 + 3, z * .11 + 8) - .5) * 1.1 * c * smooth(60, 30, d) - Math.max(0, d - 40) ** 1.35 * .55; };
  const cast = { cast: 1 }, pose = (n, x, z, ry, s, o) => w.pose(n, x, z, ry, s, { ...cast, ...o });
  /* ---- Roches ---- */
  for (const [n, x, z, s, R] of [['pitonA', -31, 21, 1, 2.6], ['pitonB', 30, 24, 1, 3.4], ['pitonB', -35, -13, 1.15, 3.8], ['pitonA', 36, 6, 1.2, 3], ['pitonA', 27, -31, 1.1, 2.8], ['pitonB', -22, -34, .95, 3.3], ['pitonA', -14, 41, 1.1, 2.8], ['pitonA', 16, 42, .9, 2.4], ['pitonB', 42, -20, 1.2, 4], ['pitonB', -44, 6, 1.3, 4.4]]) { pose(n, x, z, x + z, s, { y: -.4 }); w.round(x, z, R, 30); }
  // Le rocher de Barnabé : on peut y nager, ou lui parler d'en bas
  const plateau = (n, x, z, ry, sx, sy, sz, hw, hd) => { const o = { y: -.15 }; pose(n, x, z, ry, [sx, sy, sz], o); const g = w.pk[n]; g.computeBoundingBox(); const top = g.boundingBox.max.y * sy - .15, y = w.height(x, z) + top * .93; w.solid(x, z, hw * 2, hd * 2, ry, top * .93, w.height(x, z)); w.deck(x, z, hw * 2, hd * 2, y, ry); return y; };
  const yB = plateau('rocB', -15.5, -7, .4, 2.1, 1.75, 2, 2.5, 1.9); plateau('rocB', 9.5, 14.5, 1.2, 1.5, 1.05, 1.4, 1.75, 1.3); plateau('rocB', 8, -19, 2.4, 1.7, 1.3, 1.5, 2, 1.45);
  for (const [n, x, z, s, R] of [['rocA', -20, -1, 1.15, 2], ['rocA', -13, 23, .9, 1.55], ['rocA', 21, 12, 1.2, 2.1], ['rocA', 24, -9, 1.1, 1.9], ['rocA', -9, -25, 1, 1.7], ['rocC', -5.5, 25, 1.1, .7], ['rocC', 6, 24, .9, .6], ['rocC', -11.5, 12, 1, .65], ['rocC', 5.4, 5, .8, .5], ['rocC', -6.4, -14, 1.1, .7], ['rocC', 17.5, 4.5, 1, .65], ['rocC', 4.8, -28, 1, .65], ['rocC', -4.8, -30, 1.2, .8], ['rocC', -23, 9, 1.2, .8]]) { pose(n, x, z, x * 2 + z, s, { y: -.1 }); w.round(x, z, R, 2.2 * s); }
  /* ---- La forêt de coraux ---- */
  const plante = (n, x, z, s, R, h = 1.6, o) => { pose(n, x, z, r() * 6.3, s, { y: -.05, ...o }); if (R) w.round(x, z, R * s, h * s); };
  for (const [n, x, z, s] of [['corailB', 17, -16.5, 1.25], ['corailB', 21.5, -18, 1.5], ['corailR', 19.4, -21.6, 1.35], ['corailE', 14.6, -20.4, 1.35], ['corailB', 23.6, -13.4, 1.15], ['corailE', 25.6, -18.6, 1.5], ['corailR', 15.6, -25, 1.1], ['corailB', 20.8, -26, 1.35], ['corailE', 20.2, -12.2, 1.05], ['corailR', 26.8, -23.4, 1.2]]) plante(n, x, z, s, .28);
  for (const [n, x, z, s] of [['corailB', -10.6, 20.4, 1], ['corailE', -14.4, 18.4, 1.15], ['corailR', 13.2, 20.6, 1], ['corailB', 25.4, 2.4, 1.2], ['corailB', -20.6, 13.4, 1.25], ['corailR', -25.4, 2.6, 1.2], ['corailE', -21.8, -5.4, 1.2], ['corailB', -19.6, -11, 1.1], ['corailB', -10.4, -3.2, .95], ['corailE', -14.6, -18.6, 1.2], ['corailB', -8.4, -20.4, 1.1], ['corailB', 5.4, 18.4, .85], ['corailR', -4.4, 30.4, .75], ['corailB', 7.4, 30, .95], ['corailB', 5.8, -31, 1], ['corailB', -6.4, -33.4, 1.1]]) plante(n, x, z, s, .28);
  const libre = (x, z, e) => Math.hypot(x, z) < 38 && !w.dedans(x, z, e) && w.plat(x, z) && !(Math.abs(x) < 1.9 && z > -32) && ![[-7.2, 17], [-14.6, -6.2], [12.1, -.7], [0, -6], [-17.5, 8.5], [16.5, -12.4]].some(q => Math.hypot(x - q[0], z - q[1]) < 3.4) && !(z > -6 && z < 4.4 && x > 1 && x < 13) && Math.hypot(x - 13, z + 1) > 4.6 && Math.hypot(x, z + 33) > 3;
  const seme = (n, nb, s0, s1, e, tint, groupe = 5, o) => { let k = 0, cx = 0, cz = 0; for (let g = 0; g < nb * 12 && k < nb; g++) { if (g % groupe === 0) { const a = r() * 6.283, d = 4 + Math.sqrt(r()) * 33; cx = S(a) * d; cz = C(a) * d; } const x = cx + (r() - .5) * groupe * .7, z = cz + (r() - .5) * groupe * .7; if (!libre(x, z, e)) continue; w.pose(n, x, z, r() * 6.3, s0 + r() * (s1 - s0), { y: -.02, tint: tint && tint[Math.floor(r() * tint.length)], ...o }); k++; } };
  /* ---- Pépite et son banc ---- */
  { const g = new T.Group(), c = mesh(w, 'poisson'), q = mesh(w, 'poissonQ'); q.position.z = -.73; g.add(c, q); animal(w, 0, -7.2, 1.25, 17, 1.2, 'f', 1.9, .62, g, (dt, t, m) => { q.rotation.y = S(t * (m === 'talk' ? 9 : 5)) * .5; c.rotation.y = S(t * 5 - 1) * .05; g.position.y = 1.25 + S(t * 1.3) * .09; g.rotation.x = S(t * .8) * .05; }); }
  troupe(w, 'poissonS', lo ? 22 : 40, 'std', (o, q, t, i) => { const a = -t * .32 - i * .21 + q[0] * .5, R = 3.3 + q[1] * 1.7, s = .8 + q[2] * .5; o.position.set(-7.6 + S(a) * R * 1.25, 2.9 + q[3] * 1.5 + S(t * .9 + i) * .12, 17.4 + C(a) * R); o.rotation.set(0, a - PI / 2 + S(t * 7 + i) * .12, 0); o.scale.setScalar(s); }, null, 11);
  troupe(w, 'poissonS', lo ? 26 : 56, 'std', (o, q, t, i) => { const a = t * .11 + i * .026 + q[0] * .22, R = 19 + q[1] * 3; o.position.set(S(a) * R, 5.2 + q[2] * 1.8 + S(a * 3) * 1.4, -3 + C(a) * R); o.rotation.set(0, a + PI / 2 + S(t * 6 + i) * .12, 0); o.scale.setScalar(.7 + q[3] * .5); }, null, 12);
  /* ---- Barnabé ---- */
  { const g = new T.Group(), p = new T.Group(), c = mesh(w, 'calmar'), b = mesh(w, 'calmarBras', 'houleP'), N = [1, -1].map(s => { const n = mesh(w, 'calmarNag', 'dbl'); n.position.set(s * .2, 1.24, -.02); n.scale.x = s; return n; }); b.position.y = .27; p.add(c, b, ...N); g.add(p); const Y = yB + .98; animal(w, 1, -14.6, Y, -6.2, 1.1, 'm', 1.12, 1.5, g, (dt, t, m) => { p.rotation.x = -.26 + S(t * .7) * .05; p.rotation.z = S(t * .9) * .05; g.position.y = Y + S(t * 1.1) * .11; N.forEach((n, i) => n.rotation.y = (i ? -1 : 1) * S(t * (m === 'talk' ? 6 : 3.4)) * .45); }); }
  /* ---- Inaya et la Luciole ---- */
  cabine(w, 2, 13, -1, -PI / 2 + .35, 'sousmarin', 'La Luciole', '#b8541c', INAYA, 1.4);
  /* ---- La grande méduse ---- */
  const M = { x: 0, y: 10.5, z: -15 };
  { const g = new T.Group(), cl = mesh(w, 'meduse'), br = mesh(w, 'meduseBras', 'houleD'), nF = 22, nP = 36, F = new T.InstancedMesh(w.pk.meduseFil, wool('houle'), nF), Pn = new T.InstancedMesh(w.pk.perle, wool(), nP), o = new T.Object3D(), c = new T.Color(), bleu = new T.Color('#4ab4ff'), blanc = new T.Color('#e8fbff');
    for (let i = 0; i < nF; i++) { const a = i / nF * 2 * PI; o.position.set(S(a) * 5.9, 0, C(a) * 5.9); o.rotation.set(0, a, 0); o.scale.set(1, .55 + r() * .4, 1); o.updateMatrix(); F.setMatrixAt(i, o.matrix); } for (let i = 0; i < nP; i++) Pn.setColorAt(i, bleu);
    F.frustumCulled = Pn.frustumCulled = false; g.add(cl, br, F, Pn); br.position.y = 2.6; w.group.add(g); w.lamps.push([M.x, 7, M.z, 0]);
    w.ups.push((dt, t) => { const p = S(t * .9), s = 1 + .045 * p, tour = w.calme ? .7 : 2.1; g.position.set(M.x + S(t * .17) * .7, M.y + p * .35 + S(t * .23) * .3, M.z + C(t * .13) * .5); g.rotation.set(S(t * .21) * .05, t * .03, S(t * .27) * .05); cl.scale.set(s, 1 - .06 * p, s); F.scale.set(s, 1, s); br.rotation.y = -t * .05;
      for (let i = 0; i < nP; i++) { const a = i / nP * 2 * PI, e = Math.pow(.5 + .5 * S(a * 3 - t * tour), 7); o.position.set(S(a) * 6.3 * s, -.02, C(a) * 6.3 * s); o.rotation.set(0, 0, 0); o.scale.setScalar(.75 + e * .85); o.updateMatrix(); Pn.setMatrixAt(i, o.matrix); Pn.setColorAt(i, c.copy(bleu).lerp(blanc, e).multiplyScalar(.28 + e * 1.5)); } Pn.instanceMatrix.needsUpdate = Pn.instanceColor.needsUpdate = true; }); w.meduse = M; }
  /* ---- Petites méduses ---- */
  const lieu = (q, i) => { const a = i * 2.4 + q[0], R = 7 + 22 * Math.sqrt(q[1]); return [S(a) * R, C(a) * R - 2]; };
  troupe(w, 'medusette', lo ? 14 : 26, 'houleP', (o, q, t, i) => { const [x, z] = lieu(q, i), f = t * (1.5 + q[2]) + i, p = S(f), s = .7 + q[3] * 1.1; o.position.set(x + S(t * .1 + i) * 1.4, 3 + q[2] * 6 + S(t * .16 + i * 2) * 1.3 + p * .08, z + C(t * .09 + i) * 1.4); o.rotation.set(S(t * .3 + i) * .22, i + t * .1, C(t * .27 + i) * .22); o.scale.set(s * (1 + .1 * p), s * (1 - .09 * p), s * (1 + .1 * p)); }, ['#5ad8ff', '#a58cff', '#ff9ad8', '#6af0d0', '#7ab4ff'], 21);
  troupe(w, 'atolla', lo ? 4 : 7, 'houleP', (o, q, t, i) => { const [x, z] = lieu(q, i + 40), p = S(t * 1.3 + i * 2); o.position.set(x * .8 + S(t * .08 + i) * 1.2, 4.7 + q[2] * 2.4 + p * .07, z * .8 + C(t * .07 + i) * 1.2); o.rotation.set(S(t * .25 + i) * .25, i, C(t * .2 + i) * .2); o.scale.set(1.15 * (1 + .09 * p), 1.15 * (1 - .08 * p), 1.15 * (1 + .09 * p)); }, null, 22);
  /* ---- Le siphonophore, à l'ouest ---- */
  { const n = 30, L = 1.24, P = (s, t, v) => v.set(-23.5 + S(s * .19 + t * .16) * 2.6, 6.6 + S(s * .27 - t * .21) * 1.7 + s * .05, 17 - s * .93), a = new T.Vector3(), b = new T.Vector3(), tete = mesh(w, 'siphTete'); w.group.add(tete);
    troupe(w, 'siphSeg', n, 'houleP', (o, q, t, i) => { P(i * L - L / 2, t, a); P(i * L + L / 2, t, b); o.position.copy(a).add(b).multiplyScalar(.5); o.lookAt(a); }, null, 31); w.ups.push((dt, t) => { P(-.7, t, a); P(-2.4, t, b); tete.position.copy(a); tete.lookAt(b); tete.rotateX(0); }); }
  /* ---- Petites vies du fond ---- */
  seme('plume', lo ? 14 : 26, .7, 1.15, .3, null, 4); seme('eponge', lo ? 7 : 13, .6, 1.2, .5, null, 3); seme('anemone', lo ? 10 : 18, .6, 1.1, .4, null, 3); seme('crinoide', lo ? 6 : 12, .7, 1.1, .4, null, 3); seme('ophiure', lo ? 8 : 16, .7, 1.2, .3, null, 2); seme('rocC', lo ? 14 : 26, .25, .55, .3, null, 3); seme('semis', lo ? 130 : 300, .7, 1.6, .15, ['#5ac8ff', '#8a7cff', '#5af0d0', '#4a9cff'], 7);
  neige(w, lo ? 130 : 260); plancton(w, lo ? 90 : 190);
  /* ---- Lieux à observer ---- */
  w.sight(0, 0, -6, [-8.4, 3.4, 4.6], [.4, 8.2, -15], 5.5); w.sight(1, -17.5, 8.5, [-10.5, 2.2, 15.5], [-24, 6.4, 1], 5.5); w.sight(2, 16.5, -12.4, [11.4, 2.6, -9.4], [20.6, 1.1, -19.4], 5);
  w.ground(G => { G.blob(260, ['#4a4e74', '#62668c', '#565a80', '#6c6c8c'], .4, 1, 6, 66); for (const [p, q] of [[[[0, 38], [0, 26], [-1.6, 16], [1.6, 4], [0, -8], [0, -36]], 3.4], [[[-1, 17], [-4, 17.4], [-6, 17]], 2], [[[1, 3], [-6, -3], [-12, -4.6]], 2], [[[1.4, 4], [6, 1], [9, -.4]], 2.2], [[[0, -9], [9, -12], [17, -13]], 2]]) G.path(p, q, '#7c7a98', '#6a6a8c'); G.blob(180, ['#9a94ac', '#8a86a4'], .3, .08, .3, 40); });
}
