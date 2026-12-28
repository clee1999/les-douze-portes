// Le Grand Bleu : décor des onze autres profondeurs et de la nuit du phare. Les modèles viennent de blender/grandbleu2.py.
import { T, clamp, lerp, clock, noise, smooth, rng } from './kit.js';
import { wool } from './laine.js';
import { bulle, animal, mesh, troupe, neige, plancton, cabine, INAYA } from './bleu-lieux.js';
const PI = Math.PI, S = Math.sin, C = Math.cos;

/* ---------- Lumières de chaque profondeur ---------- */
const eau = (ciel, sun, sky, gnd, fog, near, far, base, o = {}, nage = {}) => {
  const { si = 1.4, hi = 1.4, dir = [.2, .95, .25], ...l } = o;
  return { laine: { auto: 1, ciel, sun, si, sky, gnd, hi, fog, near, far, brins: 0, nf: 0, monts: 0, nuages: 0, bord: 0, etoiles: 0, montagnes: [ciel[3], ciel[3]], sat: 1.06, ...l }, sun, si, dir, sky, gnd, hi, fog, near, far, ink: '#0a1a30', art: 'affiche', base, tufts: 0, nage: { haut: 9, ...nage } };
};
export const LOOKS2 = {
  plage: eau(['#2f86cc', '#5fb0e2', '#a4d8ea', '#dcedec', '#f8f0dc'], '#ffe6bc', '#c0d8f4', '#c0a480', '#d8e8ec', 70, 300, '#ecd2a0', { si: 2.35, hi: 1.85, dir: [.5, .8, .45], nuages: 1 }, { sec: 1, feu: .1 }),
  posidonie: eau(['#b8f4ec', '#6ed8dc', '#3cb4cc', '#2a98bc', '#2a8cb0'], '#fff4d0', '#b4ecf4', '#8ab09a', '#2f9ec0', 12, 78, '#e8dcb0', { si: 2.1, hi: 1.7 }, { haut: 8, feu: .28 }),
  recif: eau(['#8ae8f4', '#46c0e4', '#2a94d0', '#1f7cc0', '#1c6cb0'], '#fff2d8', '#a8e0fa', '#a89cb4', '#2484c4', 13, 84, '#f2e2c4', { si: 2.05, hi: 1.65 }, { haut: 9, feu: .34 }),
  algues: eau(['#c8e88a', '#7cc49a', '#3f947e', '#256c68', '#1c565a'], '#ffeeb0', '#a8dcb4', '#6a7a4c', '#26706c', 9, 62, '#a89a78', { si: 1.75, hi: 1.4 }, { haut: 7.4, feu: .6 }),
  epave: eau(['#5aa8c0', '#34809c', '#1f5c7c', '#17486a', '#123c5c'], '#b8e0f0', '#7ab8d0', '#4c5a68', '#184c6c', 9, 64, '#a8a088', { si: 1.35, hi: 1.2 }, { haut: 10, feu: .85 }),
  banquise: eau(['#a8dcf8', '#5a9cd0', '#2f6ca8', '#1f5088', '#173c6c'], '#d4f0ff', '#a0ccf0', '#4c5c84', '#1f548c', 10, 72, '#9898b8', { si: 1.35, hi: 1.25 }, { haut: 8.4, feu: .8 }),
  large: eau(['#5ab4f0', '#2a80d8', '#1558b0', '#0e4490', '#0a3474'], '#a8d8ff', '#6aa8f0', '#2c4478', '#10489a', 16, 120, '#6c6c9a', { si: 1.75, hi: 1.45 }, { haut: 8.5, feu: .8 }),
  calmargeant: eau(['#0c1c44', '#081430', '#060e24', '#050a1a', '#040814'], '#5a7ac8', '#34508c', '#1c1c38', '#060d22', 7, 52, '#50506c', { si: .42, hi: .56, halo: '#8ab4ff' }, { haut: 11, feu: 1.12 }),
  sources: eau(['#1c1024', '#180c1c', '#140a18', '#100812', '#0c060e'], '#ff9a5a', '#5c4468', '#5a2c1c', '#150a18', 7, 50, '#5c4a50', { si: .5, hi: .62, halo: '#ffb07a' }, { haut: 11, feu: 1.1 }),
  abysses: eau(['#0a0c22', '#080a1c', '#060816', '#050612', '#04050e'], '#7a7ac8', '#3c3c70', '#2c2638', '#070818', 6, 46, '#8a7c80', { si: .4, hi: .56, halo: '#b0b4ff' }, { haut: 8, feu: 1.18 }),
  fosse: eau(['#04040c', '#04040c', '#030309', '#030308', '#020206'], '#8a90d8', '#34345c', '#242030', '#04040c', 7, 48, '#7c6c68', { si: .4, hi: .54, halo: '#c8d0ff' }, { haut: 16.4, feu: 1.25 }),
  phare: eau(['#060a26', '#0e1446', '#222866', '#54427e', '#ac6c8c'], '#a8b8ff', '#7a86dc', '#4c3e68', '#1c205a', 70, 330, '#141f48', { si: .85, hi: 1.12, dir: [-.4, .8, .5], etoiles: 1, sat: 1.05 }, { sec: 1, feu: .7 })
};
export const GENS = {
  soizic: { sexe: 'f', skin: '#eec1a0', hair: 'queue', hairC: '#a8642c', top: 'veste', topC: '#ffcf30', bottom: 'jean', bottomC: '#34507c', shoeC: '#2f7d9c', hat: 'bonnet', hatC: '#d9402e', eyes: '#3f78a8' },
  naomi: { sexe: 'f', skin: '#c08457', hair: 'chignon', hairC: '#17120f', top: 'sweat', topC: '#23304a', bottom: 'jogging', bottomC: '#1b2438', shoeC: '#ffd23f', eyes: '#4a2e1c', accC: '#ff6a5a' },
  karim: { sexe: 'm', skin: '#b87a50', hair: 'court', hairC: '#17120f', beard: 'barbe', top: 'sweat', topC: '#c8502c', bottom: 'jogging', bottomC: '#242c3c', shoeC: '#2f7d9c', eyes: '#3a2418', glasses: true },
  inaya: INAYA,
  anouk: { sexe: 'f', skin: '#f2cdb0', hair: 'carre', hairC: '#c8c0b8', top: 'chemise', topC: '#d8583c', bottom: 'jean', bottomC: '#4a4a58', shoeC: '#5a4030', glasses: true, eyes: '#4a7a4a' },
  mae: { sexe: 'f', skin: '#74452b', hair: 'boucle', hairC: '#17120f', top: 'veste', topC: '#34507c', bottom: 'jean', bottomC: '#e8dcc4', shoeC: '#8a5a3c', hat: 'casquette', hatC: '#f4efe4', eyes: '#3a2418', accC: '#ffc860' }
};

/* ---------- Eau et lumière ---------- */
const CAU = 'float cau(vec2 u,float t){ vec2 p=mod(u*6.28318,6.28318)-250., i=p; float c=1.; for(int n=0;n<3;n++){ float k=t*(1.-3.5/float(n+1)); i=p+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x)); c+=1./length(vec2(p.x/(sin(i.x+k)/.005),p.y/(cos(i.y+k)/.005))); } c=1.17-pow(c/3.,1.4); return clamp(pow(abs(c),8.),0.,1.); }';
const VS = 'varying vec3 w; void main(){ vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; gl_Position=projectionMatrix*viewMatrix*q; }';
const lueurMat = (frag, u, side = T.FrontSide) => new T.ShaderMaterial({ transparent: true, depthWrite: false, side, blending: T.AdditiveBlending, uniforms: { t: clock, ...u }, vertexShader: VS, fragmentShader: CAU + frag });
// Le soleil dessine des vagues de lumière sur le fond
function reflets(w, k = .5, col = '#fff2c8') {
  const n = w.q === 'lo' ? 44 : 70, g = new T.PlaneGeometry(96, 96, n, n).rotateX(-PI / 2), P = g.attributes.position; for (let i = 0; i < P.count; i++) P.setY(i, w.height(P.getX(i), P.getZ(i)) + .07);
  const m = new T.Mesh(g, lueurMat('varying vec3 w; uniform float t,k; uniform vec3 c; void main(){ float d=distance(w,cameraPosition); gl_FragColor=vec4(c*cau(w.xz*.115,t*.42)*k*smoothstep(48.,8.,d),1.); }', { k: { value: k }, c: { value: new T.Color(col) } })); m.renderOrder = 6; w.group.add(m);
}
// La surface, vue d'en dessous
function surface(w, y, col, k = .8, R = 120) {
  const m = new T.Mesh(new T.CircleGeometry(R, 40).rotateX(PI / 2), new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { t: clock, k: { value: k }, c: { value: new T.Color(col) } }, vertexShader: VS, fragmentShader: CAU + 'varying vec3 w; uniform float t,k; uniform vec3 c; void main(){ float d=distance(w.xz,cameraPosition.xz), e=cau(w.xz*.05,t*.34)+.6*cau(w.zx*.021+.3,t*.22); gl_FragColor=vec4(c*.62+vec3(1.,1.,.92)*e*.7,k*(.34+.5*clamp(e,0.,1.))*smoothstep(74.,14.,d)); }' })); m.position.y = y; m.renderOrder = 6; w.group.add(m);
}
// Rayons qui descendent de la surface
function rayons(w, L, col, k = .16, H = 14) {
  const mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { t: clock, k: { value: k }, c: { value: new T.Color(col) } }, vertexShader: 'varying vec2 u; varying float s,d; void main(){ u=uv; vec4 q=modelMatrix*vec4(position,1.); s=modelMatrix[3].x+modelMatrix[3].z; d=distance(q.xyz,cameraPosition); gl_Position=projectionMatrix*viewMatrix*q; }', fragmentShader: 'varying vec2 u; varying float s,d; uniform float t,k; uniform vec3 c; void main(){ float x=abs(u.x-.5)*2.; gl_FragColor=vec4(c*k*pow(1.-x,1.6)*u.y*(1.15-u.y*.4)*(.6+.4*sin(t*.5+s*2.))*smoothstep(1.5,7.,d),1.); }' });
  for (const [x, z, l] of L) for (const a of [0, PI / 2]) { const m = new T.Mesh(new T.PlaneGeometry(l, H), mat); m.position.set(x, H / 2 - .4, z); m.rotation.set(0, a + x, .16); m.renderOrder = 6; w.group.add(m); }
}
const teinteUne = (w, n, mat, col) => { const m = new T.InstancedMesh(w.pk[n], wool(mat), 1); m.setMatrixAt(0, new T.Matrix4()); m.setColorAt(0, new T.Color(col)); m.frustumCulled = false; return m; };
// Banc de poissons qui tourne autour d'un point
function banc(w, nb, cx, cy, cz, R, v, cols, o = {}) {
  const { n = 'poissonV', e = 1.6, h = 1.4, s = 1, seed = 11, ox = 1 } = o, d = Math.sign(v);
  return troupe(w, n, w.q === 'lo' ? Math.ceil(nb * .55) : nb, 'std', (q, r, t, i) => { const a = t * v + i / nb * (o.arc || 6.283) + r[0] * .35, k = R + (r[1] - .5) * e * 2; q.position.set(cx + S(a) * k * ox, cy + (r[2] - .5) * h * 2 + S(a * 2 + t * .3) * .5, cz + C(a) * k); q.rotation.set(0, a + d * PI / 2 + S(t * 7 + i) * .12, 0); q.scale.setScalar(s * (.75 + r[3] * .5)); }, cols, seed);
}

/* ---------- Terrain commun ---------- */
// voie(z) : ligne du chemin ; garde : endroits à laisser libres [x, z, rayon]
function fond(w, o) {
  const r = rng(o.seed), voie = o.voie || (() => 0); w.bound = o.bound || 35; w.spawn = { x: voie(29), z: 29, yaw: PI }; w.prev = { x: voie(38), z: 38, ry: PI }; w.next = { x: voie(-32), z: -32, ry: 0 };
  w.bumps = o.bumps || ((x, z) => { const d = Math.hypot(x, z), c = Math.min(1, Math.abs(x - voie(z)) / 8); return (noise(x * .11 + o.seed, z * .11 + 8) - .5) * (o.relief ?? 1.1) * c * smooth(60, 30, d) - (o.plat ? smooth(60, 100, d) * 13 : Math.max(0, d - 40) ** 1.35 * .5); });
  const pose = (n, x, z, ry, s, p) => w.pose(n, x, z, ry, s, { cast: 1, ...p }), garde = [...(o.garde || []), [w.next.x, w.next.z, 3.4], [w.prev.x, w.prev.z, 3.4]];
  const libre = (x, z, e) => Math.hypot(x, z) < w.bound + 3 && Math.abs(x - voie(z)) > (o.large || 1.9) && !w.dedans(x, z, e) && w.plat(x, z) && !garde.some(q => Math.hypot(x - q[0], z - q[1]) < q[2]);
  return {
    r, pose, libre,
    // [modèle, x, z, taille, rayon de collision, hauteur, teinte]
    decor(L, p) { for (const [n, x, z, s, R, h = 2, tint] of L) { pose(n, x, z, x * 2 + z, s, { y: -.1, tint, ...p }); if (R) w.round(x, z, R, h); } },
    rocs(L, T) { L.forEach(([k, x, z, s], i) => { const n = 'roche' + k, R = { A: 1.75, B: 1.35, C: .55 }[k] * s, h = { A: 2.6, B: 1.0, C: .7 }[k] * s; pose(n, x, z, x * 2 + z, s, { y: -.12, tint: T[i % T.length] }); w.round(x, z, R, h); }); },
    seme(n, nb, s0, s1, e, tint, groupe = 5, p, zone) { if (w.q === 'lo') nb = Math.ceil(nb * .55); let k = 0, cx = 0, cz = 0; for (let g = 0; g < nb * 12 && k < nb; g++) { if (g % groupe === 0) { const a = r() * 6.283, d = 3 + Math.sqrt(r()) * w.bound; cx = S(a) * d; cz = C(a) * d; } const x = cx + (r() - .5) * groupe * .7, z = cz + (r() - .5) * groupe * .7; if (!libre(x, z, e) || zone && !zone(x, z)) continue; w.pose(n, x, z, r() * 6.3, s0 + r() * (s1 - s0), { y: -.03, tint: tint && tint[Math.floor(r() * tint.length)], ...p }); k++; } },
    sol(cols, chemin, bord, plus) { w.ground(G => { G.blob(240, cols, .4, 1, 6, 66); const g = G.g, c = new T.Color(chemin), rgb = [c.r, c.g, c.b].map(v => Math.round(255 * (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055))).join(); for (let z = 41; z >= -37; z -= 1.1) { const x = voie(z) + (r() - .5) * 1.5, R = 1.5 + r() * 1.1, d = g.createRadialGradient(x, z, 0, x, z, R); d.addColorStop(0, `rgba(${rgb},.42)`); d.addColorStop(1, `rgba(${rgb},0)`); g.fillStyle = d; g.beginPath(); g.arc(x, z, R, 0, 7); g.fill(); } G.blob(260, [chemin, bord], .3, .08, .32, 40); plus && plus(G); }); }
  };
}
// Habitant humain des profondeurs : bulle autour de la tête
function plongeur(w, i, x, z, ry, opt, mode) { const h = w.npc(i, x, z, ry, opt, mode), b = bulle(.6); b.position.y = .32; h.J.head.add(b); return h; }
// Poisson qui parle : corps, queue et nageoires qui battent
function poissonNpc(w, i, x, y, z, ry, sexe, voix, top, k, corps, queue, zq, nag, pn) {
  const g = new T.Group(), c = mesh(w, corps), q = queue && mesh(w, queue, 'dbl'), N = nag ? [1, -1].map(s => { const m = mesh(w, nag, 'dbl'); m.position.set(s * pn[0], pn[1], pn[2]); m.scale.x = s; return m; }) : []; if (q) { q.position.z = zq; c.add(q); } c.add(...N); c.scale.setScalar(k); g.add(c);
  return animal(w, i, x, y, z, ry, sexe, voix, top, g, (dt, t, m) => { const v = m === 'talk' ? 8 : 4.6; if (q) q.rotation.y = S(t * v) * .5; c.rotation.y = S(t * v - 1) * .06; N.forEach((n, j) => { n.rotation.y = (j ? -1 : 1) * (.25 + S(t * v * 1.3) * .4); }); g.position.y = y + S(t * 1.3) * .08; });
}
const SAB = ['#e8dcb0', '#f2e8c4', '#dccc9c', '#efe0b4'];

/* ---------- 1. La plage à marée basse ---------- */
const FL = [[-9.6, 6.4, 3.5], [8.6, -12.4, 3.1], [-7.6, -9.6, 2.5], [12.6, 14.4, 2.3], [4.6, 19.6, 1.3]];
function plage(w) {
  const F = fond(w, { seed: 101, bound: 33, garde: [[-4.6, 17, 2.6], [-9.6, 6.4, 4], [7.4, 8.6, 2.6], [10, -1.5, 6.6], [8.6, -12.4, 3.8], [-7.6, -9.6, 3], [12.6, 14.4, 2.8], [4.6, 19.6, 1.8], [-8.6, -17.5, 2.6], [0, -17, 3.8]], bumps: (x, z) => { const d = Math.hypot(x, z); let h = (noise(x * .1 + 5, z * .1 + 2) - .5) * .7 * Math.min(1, Math.abs(x) / 8) - smooth(-13, -34, z) * 2.3 * smooth(3.4, 7, Math.hypot(x, z + 17)) - smooth(60, 100, d) * (z < 20 ? 14 : 4); for (const [a, b, R] of FL) h -= smooth(R * 1.15, R * .35, Math.hypot(x - a, z - b)) * .5; return h; } });
  w.spawn.z = 27; w.prev.z = 36; w.next = { x: 0, z: -17, ry: 0 }; w.ups.push((dt, u, P) => { if (P && P.z < -22.6) P.z = -22.6; });
  const Q = ['#9a8a94', '#b0a0a4', '#84747e'], lo = w.q === 'lo';
  F.rocs([['A', -16, 9.5, 1.1], ['B', -13.4, 11.4, 1], ['C', -6.6, 9.6, 1.1], ['A', 15, -13.5, 1], ['B', 12.6, -15.6, .9], ['C', 5.2, -14.6, 1.1], ['B', -11, -11.4, .8], ['C', -5, -12, .9], ['A', 18, 7, 1.2], ['B', 15.4, 17, .8], ['A', -20, -6, 1.3], ['A', 22, -4, 1.2], ['B', -14.6, 22, 1.1], ['A', -24, 17, 1.3], ['A', 23, 20, 1.2], ['C', 10.4, 12.2, .9], ['C', -10.8, 2.4, 1.2], ['B', -18, -15, 1.1], ['A', 20, -20, 1.2]], Q);
  for (const [i, [x, z, R]] of FL.entries()) { w.water(new T.CircleGeometry(R * .98, 26), x, w.height(x, z) + .36, z); for (let k = 0; k < 9; k++) { const a = k * .7 + i, d = R * (1 + .1 * (k % 2)); if (Math.abs(x + S(a) * d) < 1.7) continue; F.pose('rocheC', x + S(a) * d, z + C(a) * d, k, .32 + .16 * (k % 3), { tint: Q[k % 3], y: -.06 }); } for (let k = 0; k < 5; k++) { const a = k * 1.4 + i, d = R * (.35 + .1 * k); F.pose(['anemone', 'etoileP', 'oursinP', 'moules', 'algueT'][k], x + S(a) * d, z + C(a) * d, k, k === 4 ? .7 : .75, { tint: ['#fff', '#ff9a6a', '#fff', '#fff', '#8ab04c'][k] }); } }
  // La mer, partie loin
  w.water(new T.PlaneGeometry(320, 150, 40, 20), 0, -.95, -18 - 75);
  const ecume = [0, 1].map(i => { const m = new T.Mesh(new T.PlaneGeometry(120, 1.1, 60, 1).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .5, depthWrite: false })); m.renderOrder = 6; w.group.add(m); return m; }), P0 = ecume[0].geometry.attributes.position.array.slice();
  w.ups.push((dt, t) => ecume.forEach((m, i) => { const u = (t * .09 + i * .5) % 1, z = -21.4 + 2.6 * S(u * PI) * (1 - u * .3), P = m.geometry.attributes.position; for (let j = 0; j < P.count; j++) { const x = P0[j * 3]; P.array[j * 3 + 2] = z + P0[j * 3 + 2] * (.3 + .5 * u) + S(x * .35 + t * .4 + i) * .5; P.array[j * 3 + 1] = Math.max(-.93, w.height(x, P.array[j * 3 + 2]) + .05); } P.needsUpdate = true; m.material.opacity = .55 * S(u * PI); }));
  // L'étoile géante
  { const X = 10, Z = -1.5; F.pose('etoileG', X, Z, .3, 1, { y: .02 }); w.round(X, Z, 1.9, 1.5); for (let k = 0; k < 5; k++) { const a = .3 + k * PI * .4; for (const d of [2.3, 3.4]) w.round(X + S(a) * d, Z + C(a) * d, d < 3 ? .85 : .6, .9); } }
  { const g = new T.Group(), c = mesh(w, 'bernard', 'std', { cast: 1 }); c.scale.setScalar(.95); g.add(c); const y = w.height(-4.6, 17); animal(w, 0, -4.6, y, 17, .9, 'm', 1.45, 1.5, g, (dt, t, m) => { c.position.y = Math.max(0, S(t * (m === 'talk' ? 7 : 1.6))) * .05; c.rotation.z = S(t * 1.2) * .03; }); w.talk.at(-1).y = y; }
  { const g = new T.Group(), c = mesh(w, 'crevette', 'std', { cast: 1 }); g.add(c); const y = w.height(-9, 6.2) + 1.02; animal(w, 1, -9, y, 6.2, 1.3, 'f', 1.85, .6, g, (dt, t, m) => { g.position.y = y + S(t * 2.1) * .05; c.rotation.x = S(t * (m === 'talk' ? 6 : 2.4)) * .05; }); }
  w.npc(2, 7.4, 8.6, -1.2, GENS.soizic, null); F.pose('epuisette', 8.5, 8.1, .4, 1, { rz: -.16 }); F.pose('seau', 6.6, 9.7, .4, 1.1);
  // Le grand phare, sur ses rochers
  F.pose('phareL', -27, -27, .7, 1.25, { y: -.3 }); w.round(-27, -27, 7, 20); [[-22, -34, 1.6], [-34, -22, 1.9], [-20, -26, 1.1]].forEach(([x, z, s], i) => F.pose('rocheA', x, z, i, s, { tint: Q[i], y: -.3 }));
  const B = [[14, -48, .5], [30, -62, 1.4], [-4, -70, -.4], [46, -50, .9], [-48, -64, -1]].map(([x, z, a]) => { const m = mesh(w, 'barqueE'); m.position.set(x, -1, z); m.rotation.y = a; m.scale.setScalar(1.35); w.group.add(m); return m; }); w.ups.push((dt, t) => B.forEach((m, i) => { m.position.y = -1.15 + S(t * .9 + i) * .13; m.rotation.z = S(t * .8 + i * 2) * .06; m.rotation.x = C(t * .7 + i) * .04; }));
  F.seme('fucus', 60, .8, 1.5, .1, null, 5); F.seme('moules', 22, .8, 1.3, .1, null, 4); F.seme('patelles', 18, .8, 1.3, .1, null, 3); F.seme('coquille', 70, .8, 1.5, .05, ['#ffffff', '#ffd8c4', '#f4c8d4', '#ffe8b8'], 6); F.seme('etoileP', 16, .8, 1.3, .2, ['#ff8a4a', '#e85a4a', '#ffb45a'], 3); F.seme('rocheC', 34, .25, .7, .2, Q, 4);
  w.birds(lo ? 5 : 9, 13, '#f8f8f8', 26);
  w.sight(0, 4, 3, [3.6, 4.2, 6.4], [9.6, .7, -1.5], 5.5); w.sight(1, 4.2, -8.6, [4.3, 2.5, -8.6], [9, -.2, -12.8], 4.5); w.sight(2, -8.6, -17.5, [-4, 2.6, -13], [-24, 9.5, -27], 5);
  F.sol(['#e8cc98', '#f0dab0', '#dcbe88', '#e4c898'], '#f4e2bc', '#dcc090', G => { for (const [x, z, R] of FL) G.disc(x, z, R * 1.2, '#b8a07c'); G.rect(0, -52, 140, 64, '#a8956c'); });
}

/* ---------- 2. La prairie de posidonies ---------- */
function posidonie(w) {
  const F = fond(w, { seed: 102, garde: [[-6.8, 16.6, 2.8], [7, 8.6, 2.8], [-8, -4.4, 2.8], [9.4, -11, 5], [3.8, -6, 2.6], [-3.4, 3, 2.4], [-13, -16, 4.2], [-8.4, -14, 2.6]] }), V = ['#7ab84a', '#94c85a', '#5fa044', '#a8d068', '#6fae54'];
  const pre = (x, z) => noise(x * .09 + 4, z * .09 + 1) > .36 && Math.hypot(x, z) < 39;
  F.rocs([['A', -17, 22, 1], ['B', 14, 20, 1], ['A', 22, 4, 1.3], ['A', -22, -2, 1.2], ['B', -17.5, -19, 1.1], ['A', 19, -22, 1.2], ['B', 4.8, 16.4, .7], ['C', -4.6, 8, .9], ['C', 5.6, -17, 1], ['A', -26, 14, 1.4], ['A', 28, -10, 1.4], ['B', -10.4, -6.2, 1.1], ['C', -5.2, -22, 1]], ['#d8c8a8', '#c0b49c', '#b8b0a4']);
  F.seme('posidonie', 1250, .85, 1.4, .25, V, 14, { wind: 1 }, pre); F.seme('posidonieB', 1000, .8, 1.4, .2, V, 14, { wind: 1 }, pre);
  // L'hippocampe géant, accroché à une feuille
  { const X = 9.4, Z = -11, g = new T.Group(), c = mesh(w, 'hippoG', 'std', { cast: 1 }), d = mesh(w, 'hippoDos', 'dbl'); d.scale.setScalar(2.55); d.position.set(0, 5.0, -.75); g.add(c, d); w.group.add(g); w.round(X, Z, 1.3, 7.4); const y = w.height(X, Z) + .2; w.ups.push((dt, t) => { g.position.set(X, y + S(t * .6) * .16, Z); g.rotation.set(S(t * .5) * .035, -.75 + S(t * .23) * .12, S(t * .43) * .04); d.rotation.y = S(t * 22) * .16; }); for (let k = 0; k < 7; k++) { const a = k * .9; w.pose('posidonie', X + S(a) * .9, Z + C(a) * .9, k, [2.6, 2.5, 2.6], { tint: V[k % 5], wind: 1 }); } }
  // Hippolyte et ses petits
  { const g = new T.Group(), c = mesh(w, 'hippoP', 'std', { cast: 1 }), d = mesh(w, 'hippoDos', 'dbl'), y = w.height(-6.8, 16.6); d.scale.setScalar(.62); d.position.set(0, 1.21, -.19); g.add(c, d); animal(w, 0, -6.8, y + .1, 16.6, 1.15, 'm', 1.1, 1.95, g, (dt, t, m) => { g.position.y = y + .1 + S(t * 1.1) * .05; c.rotation.z = d.rotation.z = S(t * .9) * .05; d.rotation.y = S(t * 26) * .2; }); w.talk.at(-1).y = y; for (const [a, b] of [[-.3, -.2], [.25, -.35], [-.15, .3]]) w.pose('posidonie', -6.8 + a, 16.6 + b, a * 9, .95, { tint: V[1], wind: 1 }); troupe(w, 'hippoB', 16, 'std', (o, q, t, i) => { const a = t * .22 * (i % 2 ? 1 : -1) + i, R = 1.2 + q[0] * 1.3; o.position.set(-7.4 + S(a) * R, y + .5 + q[1] * 1.7 + S(t * 1.4 + i) * .1, 15.9 + C(a) * R); o.rotation.set(0, a + PI / 2, 0); o.scale.setScalar(1 + q[2] * .6); }, ['#ffffff', '#ffe0a0', '#ffc8b0'], 7); }
  // Séraphine change de couleur sans arrêt
  { const g = new T.Group(), c = teinteUne(w, 'seiche', 'std', '#5ac8e8'), n = teinteUne(w, 'seicheNag', 'dbl', '#ffffff'), n2 = teinteUne(w, 'seicheNag', 'dbl', '#ffffff'); n.position.set(.24, -.02, 0); n2.position.set(-.24, -.02, 0); n2.scale.x = -1; g.add(c, n, n2); const K = ['#5ac8e8', '#ff9a4a', '#6ac86a', '#e87ac8', '#ffd85a', '#b08aff'].map(q => new T.Color(q)), a = new T.Color(), Y = 1.5; animal(w, 1, 7, Y, 8.6, -1.3, 'f', 1.5, .7, g, (dt, t, m) => { const u = t * (m === 'talk' ? .8 : .35), i = Math.floor(u), f = smooth(.55, .95, u - i); a.copy(K[i % 6]).lerp(K[(i + 1) % 6], f); for (const q of [c, n, n2]) { q.setColorAt(0, a); q.instanceColor.needsUpdate = true; } g.position.y = Y + S(t * 1.2) * .1; n.rotation.z = S(t * 5) * .3; n2.rotation.z = -S(t * 5) * .3; }); }
  { const g = new T.Group(), c = mesh(w, 'oursinV', 'std', { cast: 1 }), k = mesh(w, 'coquille'); k.position.set(.05, .78, .05); k.scale.setScalar(1.7); g.add(c, k); const y = w.height(-8, -4.4); animal(w, 2, -8, y, -4.4, 1.1, 'm', .95, 1.25, g, (dt, t, m) => { g.rotation.z = S(t * (m === 'talk' ? 5 : 1)) * .03; }); w.talk.at(-1).y = y; }
  for (const [x, z, s, a] of [[-13, -16, 1.35, .5], [-14.6, -14.2, 1, 1.4], [-11.6, -17.6, .85, -.3], [-15.4, -17, .8, .9]]) { F.pose('nacre', x, z, a, s, { y: -.42 * s }); w.round(x, z, .5 * s, 2); }
  F.seme('eponges', 14, .5, .9, .3, ['#ffb04a', '#e87a5a', '#c88ae0'], 3); F.seme('etoileP', 20, .8, 1.2, .2, ['#ff6a4a', '#e8483c', '#ffa04a'], 3); F.seme('oursinP', 26, .9, 1.4, .2, null, 4); F.seme('coquille', 60, .8, 1.5, .1, ['#fff', '#ffd8c4', '#ffe8b8'], 6); F.seme('algueT', 50, .7, 1.2, .2, ['#b8903c', '#c86a5a', '#8ab04c'], 5, { wind: 1 }); F.seme('rocheC', 30, .3, .7, .2, ['#d8c8a8', '#c0b49c'], 4);
  banc(w, 46, 3, 4.6, 2, 13, .16, ['#e8f0f4', '#cfe0ea', '#fff0b8'], { s: .85, arc: 2.4 }); banc(w, 30, -13, 3, 6, 5, -.24, ['#ffd23f', '#f4e07a'], { s: .7, seed: 12 }); banc(w, 26, 13, 5.6, -14, 7, .2, ['#4a9ad8', '#7ac0f0'], { s: .8, seed: 13 });
  surface(w, 10.4, '#8aeaf0', .9); reflets(w, .55); rayons(w, [[-9, 6, 3], [8, -4, 3.6], [-14, -14, 3], [14, 12, 3.4], [-2, -20, 3]], '#e8fff0', .15); plancton(w, 50, '#ffffff', .5);
  w.sight(0, 3.8, -6, [.6, 3.4, -.4], [9.4, 3.9, -11], 5); w.sight(1, -3.4, 3, [-1.4, 2.1, 7.2], [-12, .9, -3.6], 4.6); w.sight(2, -8.4, -14, [-8.6, 1.8, -12.2], [-13.4, .8, -16.2], 4.6);
  F.sol(SAB, '#f4ecc8', '#dccf9c');
}

/* ---------- 3. Le récif de corail ---------- */
function recif(w) {
  const F = fond(w, { seed: 103, garde: [[-7, 16.6, 3], [7.2, 11, 2.9], [-8, -3.6, 2.9], [10.4, -8.6, 6.4], [3.6, -4.4, 2.6], [-11.6, -15.4, 3.2], [-7.4, -13.4, 2.4], [18.6, 6, 4.4], [13.4, 5.4, 2.6]] }), V = ['#ff7a5a', '#ffb43c', '#ff6aa8', '#b87aff', '#5ad0c0', '#ffd84a', '#7ad86a', '#ff9a8a'], v = i => V[(i * 5) % 8];
  F.rocs([['A', -16.6, 20.6, 1.2], ['A', 16, 21, 1.1], ['B', -11.2, 19, 1], ['A', -21, 6, 1.4], ['B', -12.4, -1.2, 1.1], ['A', 24, -4, 1.3], ['A', -20, -12, 1.2], ['B', 17.6, -18, 1.3], ['A', 9, -23, 1.1], ['A', -8, -25, 1.2], ['B', 21, 14, 1.2], ['A', -28, -4, 1.5], ['A', 29, 8, 1.5], ['C', 4.4, 17.6, 1], ['C', -4.4, 7.4, 1.1]], ['#d8a8a4', '#c89cb4', '#e0bca0']);
  F.pose('cerveau', 10.4, -8.6, .6, 1, { y: -.3 }); w.round(10.4, -8.6, 4.9, 3.4); w.round(10.4, -8.6, 3.2, 4.4);
  [['table', -13.6, 14, 1.3, .5], ['table', 19.6, -11, 1.5, .5], ['table', -16.4, -6.6, 1.2, .5], ['table', 12, 18.6, 1.1, .5], ['table', -14.4, -21.6, 1.3, .5], ['cornes', -11, 21.4, 1.4, .5], ['cornes', 11.6, 15.4, 1.3, .5], ['cornes', 5.4, -14.8, 1.2, .5], ['cornes', 16.6, -5, 1.5, .5], ['cornes', -18, 11, 1.6, .5], ['cornes', -5.2, -20, 1.2, .5], ['cornes', 13.6, -20.6, 1.6, .5], ['cornes', -10.6, 2.6, 1.2, .5], ['lobes', -13.4, 8.4, 1.8, .9], ['lobes', 6, 21.6, 1.4, .7], ['lobes', 21.6, -14.6, 2.2, 1], ['lobes', -17, -17.4, 1.9, .9], ['lobes', 6.2, -19.4, 1.5, .8], ['eventail', -6.2, 22.6, .9, .3], ['eventail', 14.6, 9.6, 1, .3], ['eventail', -14.6, 3.6, 1.1, .3], ['eventail', 4.6, -11.6, .8, .3], ['eventail', -6, -8, .85, .3], ['eventail', -4.8, -28, 1, .3], ['eventail', 23, 1, 1.2, .3], ['eponges', 8, 24.6, 1.3, .4], ['eponges', -9.8, -20.8, 1.4, .4], ['eponges', 17.4, -23.6, 1.6, .4], ['eponges', -21, 16.6, 1.6, .4]].forEach(([n, x, z, s, R], i) => { F.pose(n, x, z, x + z, s, { y: -.08, tint: v(i) }); w.round(x, z, R * s, 1.4); });
  F.seme('cornes', 26, .5, 1.1, .5, V, 3); F.seme('lobes', 26, .5, 1.1, .5, V, 3); F.seme('eponges', 14, .5, 1, .4, V, 3); F.seme('eventail', 14, .5, .9, .4, ['#ff6aa8', '#ffb43c', '#b87aff'], 2); F.seme('anemone', 20, .8, 1.3, .3, null, 3); F.seme('etoileP', 18, .9, 1.4, .2, ['#4a7aff', '#ff6a4a', '#ffd23f'], 3); F.seme('algueT', 40, .5, .9, .2, ['#8ad05a', '#ff8a7a', '#c88aff'], 5, { wind: 1 }); F.seme('coquille', 50, .9, 1.5, .1, ['#fff', '#ffd8e4', '#ffe8b8'], 5);
  // Le corail blanchi
  [['cornes', 18.6, 6, 1.5], ['cornes', 16.6, 7.6, 1.1], ['table', 20.8, 7.6, 1.2], ['lobes', 19.6, 3.4, 1.3], ['cornes', 21.6, 4.8, 1.3], ['lobes', 16.8, 3.8, .9], ['eventail', 18, 9.2, .9]].forEach(([n, x, z, s]) => { F.pose(n, x, z, x, s, { y: -.08, tint: '#fbf8f2' }); w.round(x, z, .5 * s, 1.4); });
  { const X = -7, Z = 16.6, y = w.height(X, Z); F.pose('anemoneG', X, Z, 0, 1.15, { y: -.05 }); w.round(X, Z, .8, 1); const Y = y + 1.85; poissonNpc(w, 0, X + .25, Y, Z - .1, 1.1, 'f', 1.75, .75, 1, 'clown', 'clownN', -.36, 'clownP', [.13, -.03, .08]); w.talk.at(-1).h.opt.sexe = 'm'; troupe(w, 'clown', 2, 'std', (o, q, t, i) => { const a = t * .7 + i * 3; o.position.set(X + S(a) * .8, Y - .2 + S(t * 1.7 + i) * .15, Z - .5 + C(a) * .6); o.rotation.set(0, a + PI / 2, 0); o.scale.setScalar(.36); }); }
  // Tamara
  { const g = new T.Group(), c = mesh(w, 'tortue', 'std', { cast: 1 }), N = [1, -1].map(s => { const m = mesh(w, 'tortueP'); m.position.set(s * .46, -.02, .5); m.scale.x = s; m.material = wool('dbl'); c.add(m); return m; }); g.add(c); const Y = 1.45; animal(w, 1, 7.2, Y, 11, -1.35, 'f', .95, .75, g, (dt, t, m) => { const f = S(t * (m === 'talk' ? 2.4 : 1.4)); N.forEach((n, i) => { n.rotation.z = (i ? -1 : 1) * (f * .45 + .05); n.rotation.y = (i ? -1 : 1) * C(t * 1.4) * .15; }); g.position.y = Y - f * .08; c.rotation.x = -.06 + f * .03; }); w.talk.at(-1).recul = .5; }
  poissonNpc(w, 2, -8, 1.5, -3.6, 1.2, 'm', .9, .8, 1, 'perroquet', null, 0, 'perroquetP', [.15, -.06, .12]);
  F.pose('benitier', -11.6, -15.4, .7, 1.5, { y: -.15 }); w.round(-11.6, -15.4, 1.3, 1.2);
  banc(w, 44, 9, 5.6, -8, 8.5, .22, ['#ffd23f', '#ffe880'], { s: .8 }); banc(w, 40, -12, 3.6, 8, 6, -.26, ['#4a8aff', '#7ac0ff', '#ffd23f'], { s: .75, seed: 12 }); banc(w, 36, -8, 4.2, -16, 7, .2, ['#b07aff', '#ff8ad0'], { s: .7, seed: 13 }); banc(w, 30, 0, 6.6, 4, 17, -.12, ['#ff8a5a', '#ffb43c'], { s: 1, seed: 14, arc: 2 });
  surface(w, 14, '#6ad0f4', .8); reflets(w, .5); rayons(w, [[-8, 8, 3], [6, -14, 3.6], [-15, -8, 3], [15, 8, 3.4], [2, 22, 3]], '#e0fbff', .13); plancton(w, 50, '#ffffff', .5);
  w.sight(0, 3.6, -4.4, [2.2, 3.7, .4], [10, 2.4, -8.8], 5); w.sight(1, -7.4, -13.4, [-7.6, 2.5, -12.2], [-11.8, .8, -15.6], 4.4); w.sight(2, 13.4, 5.4, [12.6, 2.2, 6.6], [19, .8, 5.6], 4.6);
  F.sol(['#f2e2c4', '#fbeed4', '#e8d4b4', '#f4d8c8'], '#fff4dc', '#ecd8b4');
}

/* ---------- 4. La forêt d'algues géantes ---------- */
function algues(w) {
  const F = fond(w, { seed: 104, garde: [[-7, 15.6, 2.9], [7.4, 7.6, 2.8], [-8.4, -5, 2.9], [0, -8, 3], [15, -13, 5.4], [10.4, -10.8, 2.8], [-9.6, -17, 2.6]] }), Q = ['#8a8478', '#746e68', '#9c9484'];
  F.rocs([['A', -16, 23, 1.1], ['A', 17, 19, 1.2], ['B', 9.4, 5.8, .9], ['A', 24, 2, 1.3], ['A', -22, 4, 1.3], ['B', -11.4, -7, 1.1], ['A', 18, -10, 1.1], ['B', 13, -17, 1.2], ['A', 20, -17, 1.2], ['A', -20, -18, 1.3], ['B', 5.6, 21.6, 1], ['A', -7, -27, 1.1], ['C', 4.6, 12.6, 1.1], ['C', -4.8, 7, 1.2], ['A', 30, -8, 1.5], ['A', -30, 14, 1.5]], Q);
  const K = [[-11, 21, 1], [12, 23, .95], [-15, 14, 1.02], [15.6, 12.6, 1], [-12, 6.4, .98], [12.6, .6, 1], [-17, -2, 1.02], [-13.6, -13.4, 1], [-16, -20.6, 1], [-11.6, -21.4, .95], [5.4, 26, .9], [-6, 26.4, .95], [20, 7.6, 1.02], [-23, 18, 1], [22, 25, 1], [-24.6, -9, 1.02], [-6.4, -21, .98], [7.4, -23.6, .96], [4.8, -29, .9], [-9, -32, 1], [28, 13, 1], [-29, 3, 1], [-28, -18, 1], [25, -26, 1], [14, -28, 1], [34, 3, 1], [-18, 31, 1], [15, 33, 1]];
  K.forEach(([x, z, s], i) => { for (let k = 0; k < 3; k++) { const a = i * 1.7 + k * 2.1, d = k ? .95 : 0; w.pose(k === 2 ? 'kelpB' : 'kelpA', x + S(a) * d, z + C(a) * d, i + k, k === 2 ? 1 : s, { wind: 2, tint: ['#fff4d8', '#f0ffd0', '#ffe8b8'][(i + k) % 3] }); } w.round(x, z, .7, 12); });
  F.seme('kelpB', 26, .45, 1, .6, ['#fff4d8', '#e0f0b0'], 3, { wind: 2 }, (x, z) => Math.hypot(x - 15, z + 13) > 8); F.seme('algueT', 170, .8, 1.7, .2, ['#b8743c', '#8a9a3c', '#c85a4a', '#a8883c'], 7, { wind: 1 }, (x, z) => Math.hypot(x - 15, z + 13) > 7);
  // La loutre géante fait la sieste à la surface
  { const g = new T.Group(), c = mesh(w, 'loutreG'), k = mesh(w, 'ruband', 'dbl'); g.add(c, k); g.position.set(-1, 9.7, -11); w.group.add(g); w.ups.push((dt, t) => { g.position.y = 9.6 + S(t * .5) * .22; g.rotation.set(S(t * .37) * .03, .9 + S(t * .11) * .08, S(t * .43) * .06); const s = 1 + S(t * .8) * .012; c.scale.set(s, s, 1); }); }
  { const g = new T.Group(), c = mesh(w, 'loutre', 'std', { cast: 1 }), Y = 1.75; c.rotation.set(-PI / 2, 0, 0); const b = new T.Group(); b.add(c); b.rotation.y = PI; g.add(b); animal(w, 0, -7, Y, 15.6, 1.2, 'f', 1.35, 1.45, g, (dt, t, m) => { g.position.y = Y + S(t * 1.3) * .11; c.rotation.x = -PI / 2 + S(t * .9) * .07; c.rotation.y = S(t * (m === 'talk' ? 2.4 : 1.1)) * .08; }); w.talk.at(-1).recul = 1.1; w.talk.at(-1).y += .35; }
  { const g = new T.Group(), c = mesh(w, 'crabe', 'std', { cast: 1 }); c.scale.setScalar(1.25); g.add(c); const y = w.height(7.4, 7.6); animal(w, 1, 7.4, y, 7.6, -1.2, 'm', .8, 1.15, g, (dt, t, m) => { c.position.x = S(t * .8) * .16; c.position.y = Math.abs(S(t * (m === 'talk' ? 6 : 3.2))) * .04; c.rotation.z = S(t * 3.2) * .025; }); w.talk.at(-1).y = y; }
  plongeur(w, 2, -8.4, -5, 1.2, GENS.naomi, 'talk');
  // Le désert d'oursins
  { const r = rng(9); for (let i = 0; i < (w.q === 'lo' ? 44 : 80); i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 6.4, x = 15 + S(a) * d, z = -13 + C(a) * d; if (Math.hypot(x - 10.4, z + 10.8) < 1.6) continue; w.pose('oursinP', x, z, r() * 6, 1 + r() * .9, { y: w.floor(x, z, 9) - w.height(x, z), cast: 1 }); } [[13.6, -10.6, 1], [16.4, -14.8, 1.1]].forEach(([x, z, s]) => F.pose('kelpB', x, z, x, [s * .5, .09, s * .5], { tint: '#8a7a5a' })); }
  F.seme('ormeau', 26, .9, 1.5, .2, null, 3); F.seme('etoileP', 30, 1, 1.7, .2, ['#ff7a3c', '#c84a8a', '#ffb03c'], 3); F.seme('anemone', 18, .7, 1.2, .3, null, 3); F.seme('eponges', 12, .5, 1, .3, ['#ffa03c', '#e8d05a'], 3); F.seme('rocheC', 40, .3, .8, .2, Q, 4); F.seme('coquille', 40, .8, 1.4, .1, null, 5);
  banc(w, 50, -4, 4.4, -2, 11, .17, ['#ff9a4a', '#ffb45a'], { s: .9, arc: 2.6 }); banc(w, 34, 14, 5.4, 6, 6, -.2, ['#c8d8dc', '#e4eef0'], { s: .75, seed: 12 }); banc(w, 28, -16, 6, -12, 6, .2, ['#6a8ac8', '#a8c0e8'], { s: .8, seed: 13 });
  surface(w, 10.5, '#c8f0b0', .85); reflets(w, .42, '#f4ffc0'); rayons(w, [[-5, 11, 2.6], [5, 2, 3], [-12, -9, 2.6], [9, -16, 3.2], [2, -22, 2.6], [17, 16, 3], [-4, 22, 2.4]], '#f0ffc0', .19, 12); plancton(w, 60, '#f4ffd8', .6);
  w.sight(0, 0, -8, [-7.4, 5.6, 2.2], [-1, 8.7, -11], 5.2); w.sights.at(-1).loin = 12; w.sight(1, -9.6, -17, [-6.4, 1.3, -14], [-13.4, 6.6, -19.6], 4.6); w.sight(2, 10.4, -10.8, [8.8, 2.5, -8.6], [15.4, .4, -13.6], 4.6);
  F.sol(['#a89a78', '#948868', '#b8a888', '#8a8464'], '#c4b48c', '#a4946c', G => { G.disc(15, -13, 7, '#b0a898'); });
}

/* ---------- 5. L'épave ---------- */
function epave(w) {
  const voie = z => -5.6 * smooth(4, -10, z) * smooth(-34, -24, z), F = fond(w, { seed: 105, voie, plat: 0, garde: [[-7, 17, 2.8], [6.6, 12, 3], [5.4, 4.4, 4], [-11.8, 3.4, 3.4], [-8.4, 5.4, 2.4], [-3, -4.6, 2.4], [.6, -5.2, 2.2]] }), Q = ['#8c8478', '#786f6a', '#a0968a'];
  const X = 7, Z = -13, A = -PI / 2 - .3;
  { const g = new T.Group(), n = mesh(w, 'navire', 'dbl', { cast: 1 }), p = mesh(w, 'pieuvreG'); g.position.set(X, w.height(X, Z) - .55, Z); g.rotation.set(0, A, -.15, 'YXZ'); p.position.set(.5, 3.35, 1.1); p.rotation.y = PI / 2 + .35; g.add(n, p); w.group.add(g); w.solid(X, Z, 5.4, 16.6, A, 3.2); w.deck(X, Z, 4.6, 15.6, 3.2, A); w.round(X + S(A) * 1.1, Z + C(A) * 1.1, 1.7, 7); w.ups.push((dt, t) => { const s = 1 + S(t * .9) * .018; p.scale.set(s, 1 + S(t * .9 + 1) * .022, s); p.rotation.z = S(t * .4) * .03; }); w.lamps.push([X - .5, 1.6, Z + 2.2, .9]); }
  F.rocs([['A', -17, 21, 1.1], ['A', 17, 22, 1.2], ['B', -13, 13, 1], ['A', 22, 6, 1.4], ['A', -21, -3, 1.3], ['B', -16.4, -12, 1.2], ['A', 21, -19, 1.2], ['A', -15, -25, 1.2], ['B', 9.6, 20.6, .9], ['C', -5, 9.6, 1.1], ['C', 4.6, 23, 1], ['A', 30, -8, 1.5], ['A', -30, 10, 1.5], ['B', -9.6, 19.6, .9]], Q);
  // Octavie, près de sa cruche
  { const g = new T.Group(), c = mesh(w, 'pieuvreP', 'std', { cast: 1 }), y = w.height(-7, 17); g.add(c); c.scale.setScalar(1.15); animal(w, 0, -7, y, 17, 1.1, 'f', 1.3, 1.45, g, (dt, t, m) => { const s = 1.15 * (1 + S(t * (m === 'talk' ? 4 : 1.6)) * .025); c.scale.set(s, 1.15 * (1 + S(t * 1.6 + 1.5) * .035), s); c.rotation.z = S(t * .9) * .04; }); w.talk.at(-1).y = y; F.pose('amphore', -8.5, 18.2, 1, 1.25, { rz: 1.2, y: .3 }); }
  // Gontran sort la tête de son tas d'amphores
  { const g = new T.Group(), c = mesh(w, 'congre', 'std', { cast: 1 }), y = w.height(6.6, 12); c.scale.setScalar(1.25); g.add(c); animal(w, 1, 6.6, y, 12, -1.25, 'm', .7, 1.55, g, (dt, t, m) => { c.rotation.y = S(t * .7) * .1; c.rotation.x = S(t * (m === 'talk' ? 3 : 1.1)) * .025; }); w.talk.at(-1).y = y; F.pose('rocheB', 9.2, 11.4, 1, 1, { tint: Q[0], y: -.1 }); F.pose('rocheA', 9.6, 13.6, 2, .8, { tint: Q[1], y: -.2 }); w.round(9.4, 12.4, 1.7, 1.6); }
  // Karim et sa fouille
  { F.pose('carroyage', 5.6, 4, .12, 1.15); plongeur(w, 2, 2.4, 5.4, -.9, GENS.karim, 'talk'); F.pose('torche', 8.6, 6.4, -2.4, 1.2); F.pose('torche', 3.4, 1.2, .8, 1.2); F.pose('coffre', 1.9, 7.4, 2.2, .8); w.round(1.9, 7.4, .6, .8); }
  for (const [x, z, a, s] of [[-11.8, 3.4, .4, 1.35], [-13.6, 1.4, 1.7, 1.15], [-10.6, .8, 2.9, 1], [-14, 5.2, 4, 1.1]]) { F.pose('amphores', x, z, a, s); w.round(x, z, .95 * s, .8); }
  F.pose('ancre', -4.2, -20.6, .8, 1.15); w.round(-4.2, -20.6, .7, 3); F.pose('canon', -1.4, -7.6, .9, .95, { tint: '#8aa89c', y: -.25 }); w.round(-1.4, -7.6, 1, 1.1); F.pose('canon', 14.8, -5.6, 2.2, .95, { tint: '#8aa89c', y: -.35, rz: .25 }); w.round(14.8, -5.6, 1, 1.1); F.pose('coffre', 1.4, -8.8, -.4, 1); w.round(1.4, -8.8, .7, 1);
  for (const [n, x, z, s] of [['caisse', 13.6, -3.2, .8], ['tonneau', 11.6, -3.6, .9], ['tonneau', 4, -4.8, .85]]) { F.pose(n, x, z, x, s, { rz: .3, y: -.15, tint: '#b0a89c' }); w.round(x, z, .5, .8); }
  F.seme('eventail', 22, .5, 1.1, .3, ['#e8604a', '#ffb04a', '#c86ae0', '#f4e0a0'], 3); F.seme('eponges', 20, .5, 1, .3, ['#ffa03c', '#e8705a', '#d8c84a'], 3); F.seme('algueT', 70, .6, 1.1, .2, ['#8a9a5a', '#a86a5a'], 6, { wind: 1 }); F.seme('anemone', 18, .7, 1.2, .3, null, 3); F.seme('etoileP', 16, .9, 1.3, .2, ['#ff6a4a', '#ffa04a'], 3); F.seme('oursinP', 20, .9, 1.4, .2, null, 4); F.seme('rocheC', 36, .3, .8, .2, Q, 4); F.seme('amphore', 9, .6, .9, .4, null, 1, { rz: 1.35, y: .12 });
  banc(w, 60, 7, 6.2, -13, 8.5, .17, ['#e8f0f4', '#c0d8e8'], { s: .85, h: 1.8 }); banc(w, 34, 13, 2.6, -8, 4.2, -.2, ['#ff8a5a', '#ffb07a'], { s: .55, seed: 12, arc: 3 }); banc(w, 26, -13, 4, -4, 6, .2, ['#ffd86a', '#e8c04a'], { s: .8, seed: 13 });
  reflets(w, .16, '#c8f0ff'); rayons(w, [[-8, 10, 3.4], [2, -4, 4], [14, -16, 4], [-14, -8, 3.4]], '#a8dcf4', .13, 18); neige(w, w.q === 'lo' ? 50 : 100, .8); plancton(w, 50, '#dff4ff', .6);
  w.sight(0, -3, -4.6, [-1.2, 5.2, -1.4], [7, 4.3, -12.6], 5); w.sight(1, -8.4, 5.4, [-7.4, 2.1, 6.6], [-12.4, .4, 2.6], 4.4); w.sight(2, .6, -5.2, [.4, 2.2, -5], [6.4, 1.6, -12.2], 3.6);
  F.sol(['#a8a088', '#948c78', '#b8b098', '#8c8878'], '#c4bca0', '#a49c84', G => G.disc(5.6, 4, 3.4, '#ccc4a8'));
}

/* ---------- 6. Sous la banquise ---------- */
function banquise(w) {
  const F = fond(w, { seed: 106, garde: [[-7.2, 16.4, 3.2], [7, 8, 2.8], [-7.6, -4.6, 2.8], [5.2, -10.6, 3], [-8.6, -15.6, 2.8], [0, 2, 3]] }), Q = ['#8894b4', '#747ea0', '#9ca8c4'], r = F.r, TR = [9, -16], Y = 12.6;
  F.rocs([['A', -16, 22, 1.2], ['A', 16.6, 20, 1.2], ['B', 11, 5, 1], ['A', 23, 0, 1.4], ['A', -22, 3, 1.3], ['B', -11.8, -7.4, 1], ['A', 19, -13, 1.2], ['A', -18, -20, 1.3], ['C', 4.8, 19.4, 1.1], ['C', -5, 9, 1], ['A', -30, -12, 1.5], ['A', 30, -14, 1.5], ['B', 4.8, -21, 1]], Q);
  // Plafond de glace, avec le trou de Wanda
  for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) { const x = i * 12.2, z = j * 12.2 - 4; if (Math.hypot(x, z) > 62 || Math.hypot(x - TR[0], z - TR[1]) < 6.6) continue; w.pose((i + j) & 1 ? 'glaceA' : 'glaceB', x, z, ((i * 3 + j * 7) & 3) * PI / 2, 1.0, { gy: Y + (r() - .5) * .3, tint: ['#ffffff', '#e4f4ff', '#d0e8fa'][(i * i + j) % 3] || '#fff' }); }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = 7.6 + i * 3.05, z = -20.8 + j * 3.05; if (Math.hypot(x - TR[0], z - TR[1]) > 5) w.pose((i + j) & 1 ? 'glaceA' : 'glaceB', x, z, (i + j) * PI / 2, .27, { gy: Y, tint: '#e4f4ff' }); }
  for (let k = 0; k < 9; k++) { const a = k / 9 * 2 * PI; w.pose('glacon', TR[0] + S(a) * 5.6, TR[1] + C(a) * 5.6, k, [2.6, 1.4, 2.6], { gy: Y - .7 }); } { const b = mesh(w, 'bassine'); b.scale.setScalar(2.1); b.position.set(TR[0], Y - .2, TR[1]); w.group.add(b); w.lamps.push([TR[0], 3, TR[1], 1.4]); }
  for (let k = 0; k < 26; k++) { const a = k * 2.4, d = 7 + k * 1.1, x = S(a) * d, z = C(a) * d - 3; if (Math.hypot(x - TR[0], z - TR[1]) < 7) continue; w.pose('stalac', x, z, k, .8 + r() * .9, { gy: Y - .5 }); }
  rayons(w, [[TR[0], TR[1], 8], [TR[0] + 1.6, TR[1] + 1, 5], [TR[0] - 1.4, TR[1] - 1, 5]], '#dff6ff', .3, 13.4); rayons(w, [[-12, 6, 2.6], [10, 14, 2.4], [-4, -20, 2.4]], '#a8dcff', .1, 13);
  // L'empereur géant vole sous la glace
  { const g = new T.Group(), b = new T.Group(), c = mesh(w, 'manchotG', 'std', { cast: 1 }), N = [1, -1].map(s => { const m = mesh(w, 'manchotA'); m.position.set(s * 1.12, 4.5, 0); m.scale.set(s * 4.4, 4.4, 4.4); m.material = wool('dbl'); return m; }); b.add(c, ...N); b.rotation.x = PI / 2 - .06; b.position.z = -2.6; g.add(b); w.group.add(g); w.empereur = g; let a = 2.2; w.ups.push((dt, t) => { a -= dt * .2; const f = S(t * 1.7), R = 12.5; g.position.set(S(a) * R, 7.7 + S(t * .4) * .7, -5 + C(a) * R * .85); g.rotation.set(-C(t * .4) * .08, a - PI / 2, .3, 'YXZ'); N.forEach((n, i) => n.rotation.set(0, (i ? -1 : 1) * f * .5, (i ? -1 : 1) * 1.2)); }); }
  { const g = new T.Group(), c = mesh(w, 'phoque', 'std', { cast: 1 }); g.add(c); const Y0 = 1.45; animal(w, 0, -7.2, Y0, 16.4, 1.15, 'f', 1.25, .85, g, (dt, t, m) => { g.position.y = Y0 + S(t * 1.1) * .1; c.rotation.x = -.1 + S(t * (m === 'talk' ? 3 : 1.1)) * .05; c.rotation.z = S(t * .8) * .06; }); w.talk.at(-1).recul = .7; c.position.z = -.5; }
  { const g = new T.Group(), c = mesh(w, 'manchotP', 'std', { cast: 1 }), N = [1, -1].map(s => { const m = mesh(w, 'manchotA'); m.position.set(s * .255, .97, 0); m.scale.set(s * .95, .95, .95); m.material = wool('dbl'); return m; }); g.add(c, ...N); const y = w.height(7, 8); animal(w, 1, 7, y, 8, -1.2, 'm', .75, 1.6, g, (dt, t, m) => { const k = m === 'talk' ? .35 + S(t * 5) * .25 : .12 + S(t * 1.2) * .06; N.forEach((n, i) => { n.rotation.z = (i ? -1 : 1) * k; }); c.rotation.z = S(t * 1.1) * .025; }); w.talk.at(-1).y = y; }
  { const g = new T.Group(), c = mesh(w, 'krill'); c.scale.setScalar(.85); g.add(c); const Y1 = 1.4; animal(w, 2, -7.6, Y1, -4.6, 1.2, 'm', 2.05, .55, g, (dt, t, m) => { g.position.y = Y1 + S(t * 2.6) * .08; c.rotation.x = S(t * (m === 'talk' ? 8 : 4)) * .06; }); }
  // Le nuage de krill
  const nuee = (nb, cx, cy, cz, R, seed) => troupe(w, 'krillP', w.q === 'lo' ? Math.ceil(nb * .5) : nb, 'std', (o, q, t, i) => { const a = t * .22 + q[0] * 6.283, b = Math.acos(2 * q[1] - 1), d = R * (.35 + .65 * Math.cbrt(q[2])) * (1 + .12 * S(t * .7 + q[0] * 9)); o.position.set(cx + S(b) * S(a) * d * 1.25, cy + C(b) * d * .62 + S(t * 2 + i) * .05, cz + S(b) * C(a) * d); o.rotation.set(S(t * 5 + i) * .2, a + PI / 2, 0); o.scale.setScalar(.9 + q[3] * .7); }, ['#ff9a8a', '#ffb4a0', '#ff8474', '#ffc8b4'], seed);
  nuee(420, -13.4, 4, -18.6, 5, 41); nuee(120, -9.4, 2.3, -6, 2.2, 42);
  F.seme('etoileP', 40, .9, 1.7, .2, ['#ff7a6a', '#ffb46a', '#e85a8a'], 4); F.seme('eponges', 24, .6, 1.3, .3, ['#ffe08a', '#ffb0a0', '#e8f0ff'], 3); F.seme('anemone', 24, .8, 1.4, .3, null, 3); F.seme('oursinP', 26, .8, 1.3, .2, null, 4); F.seme('rocheC', 44, .3, .8, .2, Q, 4); F.seme('crinoide', 12, .7, 1.1, .3, null, 2); F.seme('algueT', 30, .5, .9, .2, ['#c87a8a', '#a8586a'], 4, { wind: 1 }); for (const [x, z, s] of [[13, 13, 1], [-14, 13, 1.2], [15, -5, .9], [-17, -9, 1]]) { F.pose('glacon', x, z, x, s, { y: -.1 }); w.round(x, z, 1.1 * s, 1.1); }
  banc(w, 40, 3, 5, 2, 14, .14, ['#d8ecfa', '#b0d0ee'], { s: .75, arc: 2.2 }); banc(w, 24, 14, 3.4, -8, 5, -.2, ['#a8c8f0', '#e8f4ff'], { s: .7, seed: 12 });
  neige(w, w.q === 'lo' ? 50 : 110, .8); plancton(w, 60, '#e8faff', .7);
  w.sight(0, 0, 2, [4.4, 3.1, 8.4], [-1, 7.6, -7], 5); w.sights.at(-1).suivre = v => v.t.lerp(w.empereur.position, .06); w.sight(1, 5.2, -10.6, [3.4, 1.4, -5.4], [9, 9.6, -16], 5); w.sight(2, -8.6, -15.6, [-5.4, 2.4, -11.6], [-13, 3.6, -18.6], 5);
  F.sol(['#9898b8', '#8484a6', '#a8a8c8', '#78789a'], '#bcbcd8', '#8c8cae');
}

/* ---------- 7. Le grand large ---------- */
function large(w) {
  const F = fond(w, { seed: 107, garde: [[-7.6, 15.4, 3.6], [7.2, 9, 2.9], [-7.4, -4, 2.8], [0, 3.6, 3], [9.6, -9.6, 3], [-3.6, -21, 3]], bumps: (x, z) => { const d = Math.hypot(x, z); return (noise(x * .1 + 7, z * .1 + 3) - .5) * 1.3 * Math.min(1, Math.abs(x) / 8) * smooth(60, 30, d) - Math.max(0, d - 35) ** 1.5 * .9 * smooth(3.6, 9, Math.hypot(x, z - 38)); } }), Q = ['#6c7cac', '#5a6a9c', '#7c8cb8'];
  F.rocs([['A', -16, 21, 1.1], ['A', 17, 19, 1.2], ['A', 21, -3, 1.3], ['A', -21, 2, 1.3], ['B', -12, -7, 1.1], ['A', 17, -20, 1.2], ['A', -16, -20, 1.2], ['B', 11.4, 7, 1], ['C', 4.6, 17, 1], ['C', -4.6, 8.4, 1.1], ['B', 6, -22, 1], ['A', 28, 13, 1.4], ['A', -29, -8, 1.4]], Q);
  // La baleine bleue : trente mètres, un long tour au-dessus de la montagne
  { const g = new T.Group(), c = mesh(w, 'baleineG', 'std', { cast: 0 }), q = mesh(w, 'baleineGQ', 'dbl'); q.position.set(0, 0, -9); c.add(q); g.add(c); w.group.add(g); let a = -1.45; const R = 40, V = 3.1 / R, B = w.baleine = { g, s: 0 };
    w.ups.push((dt, t) => { a += dt * V; if (a > PI) a -= 2 * PI; const f = t * .62, y = 13.2 + S(a * 2) * 1.6; g.position.set(R - 1.5 - C(a) * R, y, -3 + S(a) * R); g.rotation.set(S(f) * .035, a, .12 + S(f * .5) * .03, 'YXZ'); c.position.y = S(f) * .35; q.rotation.x = S(f - 1.1) * .26; });
    B.voir = () => { if (a < -1.1 || a > .62) a = -.98; }; B.vue = v => { const p = g.position, D = innerWidth < innerHeight ? 48 : 21; v.p.set(p.x - C(a) * D + S(a) * 5, 7.6, p.z + S(a) * D + C(a) * 5); v.t.set(p.x + S(a) * 1.5, p.y - 1.2, p.z + C(a) * 1.5); }; }
  { const g = new T.Group(), c = mesh(w, 'baleineau'), q = mesh(w, 'baleineauQ', 'dbl'); q.position.set(0, 0, -1.38); c.add(q); c.position.z = -1.7; g.add(c); const Y = 1.75; animal(w, 0, -7.6, Y, 15.4, 1.2, 'm', 1.05, .95, g, (dt, t, m) => { const f = t * 1.5; g.position.y = Y + S(f * .7) * .12; c.rotation.x = S(f) * .035; q.rotation.x = S(f - 1) * .3; }); w.round(-9.6, 14.6, .8, 2.4, .6); w.talk.at(-1).recul = 1.9; }
  { const g = new T.Group(), c = mesh(w, 'dauphin'); c.position.z = -.5; g.add(c); const Y = 1.6; animal(w, 1, 7.2, Y, 9, -1.2, 'f', 1.7, .75, g, (dt, t, m) => { const f = t * (m === 'talk' ? 3.4 : 2); g.position.y = Y + S(f * .6) * .14; c.rotation.x = -.04 + S(f) * .06; c.rotation.z = S(t * .8) * .08; }); w.talk.at(-1).recul = .8; }
  { const g = new T.Group(), c = mesh(w, 'meduseR', 'dbl'), b = mesh(w, 'meduseRB', 'houleP'); g.add(c, b); const Y = 2.05; animal(w, 2, -7.4, Y, -4, 1.15, 'f', 1.6, .8, g, (dt, t) => { const p = S(t * 1.5), s = 1 + .07 * p; c.scale.set(s, 1 - .06 * p, s); g.position.y = Y + p * .07 + S(t * .4) * .1; g.rotation.z = S(t * .5) * .08; }); w.talk.at(-1).y = 1.0; }
  // La boule de sardines
  troupe(w, 'sardine', w.q === 'lo' ? 260 : 620, 'std', (o, q, t, i) => { const h = 2 * q[1] - 1, a = t * (.55 + .25 * (1 - Math.abs(h))) + q[0] * 6.283, R = 3.7 * (1 + .16 * S(t * .8 + h * 3) + .1 * S(a * 2 + t)) * (.72 + .28 * q[2]), e = Math.sqrt(1 - h * h); o.position.set(12.6 + S(a) * R * e, 5 + h * R * .92, -14.6 + C(a) * R * e); o.rotation.set(S(t + i) * .12, a + PI / 2, 0); o.scale.setScalar(.95 + q[3] * .4); }, null, 61);
  troupe(w, 'medusette', w.q === 'lo' ? 8 : 16, 'houleP', (o, q, t, i) => { const a = i * 2.4 + q[0], R = 9 + 20 * q[1], p = S(t * 1.4 + i); o.position.set(S(a) * R + S(t * .1 + i), 3.4 + q[2] * 6 + p * .08, C(a) * R); o.rotation.set(S(t * .3 + i) * .2, i, 0); const s = .6 + q[3] * .7; o.scale.set(s * (1 + .1 * p), s * (1 - .1 * p), s * (1 + .1 * p)); }, ['#ffd0ec', '#d8e4ff', '#ffb8dc'], 23);
  // Deux dauphins jouent au loin
  { const D = [0, 1].map(i => { const m = mesh(w, 'dauphin'); w.group.add(m); return m; }); w.ups.push((dt, t) => D.forEach((m, i) => { const a = -t * .24 + i * .35, R = 21 + i * 2; m.position.set(S(a) * R, 7.4 + S(a * 3 + i) * 1.8, C(a) * R); m.rotation.set(-C(a * 3 + i) * .24, a - PI / 2, .2, 'YXZ'); m.scale.setScalar(1.2); })); }
  F.seme('eventail', 24, .6, 1.2, .3, ['#ff9ab8', '#ffd08a', '#c0a8ff'], 3); F.seme('eponges', 24, .5, 1.1, .3, ['#ffe08a', '#9ad8e8', '#ff9a8a'], 3); F.seme('crinoide', 14, .8, 1.2, .3, null, 3); F.seme('anemone', 18, .7, 1.2, .3, null, 3); F.seme('ophiure', 16, .8, 1.2, .2, null, 3); F.seme('rocheC', 40, .3, .8, .2, Q, 4); F.seme('corailE', 10, .8, 1.2, .3, null, 2);
  rayons(w, [[-9, 4, 5], [6, -8, 6], [15, 12, 5], [-16, -14, 5], [0, 20, 5]], '#8accff', .1, 26); neige(w, w.q === 'lo' ? 50 : 110, .8); plancton(w, 70, '#d0ecff', .7);
  w.sight(0, 0, 3.6, [-15, 3.2, 8], [0, 12, -20], 5.5); w.sights.at(-1).ouvre = () => w.baleine.voir(); w.sights.at(-1).suivre = v => w.baleine.vue(v); w.sight(1, 9.6, -9.6, [5.2, 3, -5.6], [12.6, 4.8, -14.6], 5); w.sight(2, -3.6, -21, [-.6, 1.6, -15.6], [-8, 15, -34], 5);
  F.sol(['#6a6a98', '#585886', '#7a7aa8', '#60608c'], '#8e8eb8', '#686892');
}

/* ---------- 9. Le royaume du calmar géant ---------- */
function calmargeant(w) {
  const lo = w.q === 'lo', F = fond(w, { seed: 109, relief: 1.6, garde: [[-7.4, 15.6, 3.8], [7.4, 8, 3], [-7.6, -4.4, 2.8], [0, -4.6, 3], [-4.2, 8.6, 2.6], [10.4, -10.4, 3], [14.6, -13.4, 3]] }), Q = ['#6a6a8c', '#58587a', '#7a7a9c'];
  F.rocs([['A', -17, 22, 1.2], ['A', 16, 21, 1.2], ['A', 9.6, 7.6, .85], ['A', 22, 2, 1.4], ['A', -21, 1, 1.4], ['B', -11.4, -6.4, 1.1], ['A', 19.6, -18, 1.3], ['A', -16, -19, 1.3], ['C', 4.6, 18.6, 1.1], ['C', -4.8, 2, 1.1], ['B', 5.4, -22, 1.1]], Q); for (const [x, z, s] of [[-27, 12, 1], [28, 14, 1.1], [30, -10, 1.2], [-29, -12, 1.2], [-12, 34, .9], [16, 33, 1], [-14, -33, 1], [18, -31, 1.1]]) { F.pose('falaise', x, z, x, s, { tint: Q[Math.abs(x) % 3], y: -.4 }); w.round(x, z, 3 * s, 30); }
  // Mamie : douze mètres avec ses tentacules
  { const g = new T.Group(), p = new T.Group(), c = mesh(w, 'calmarG'), b = mesh(w, 'calmarGB', 'dbl'); b.position.z = 4.55; p.add(c, b); p.scale.setScalar(.82); g.add(p); w.group.add(g); w.lamps.push([1.5, 4, -9.6, 1.1], [-4, 6, -10, .8]); w.ups.push((dt, t) => { const s = 1 + S(t * .9) * .02; g.position.set(1.2 + S(t * .13) * 1.2, 6.6 + S(t * .35) * .5, -14.5 + S(t * .17) * .7); g.rotation.set(.42 + S(t * .3) * .05, .62 + S(t * .11) * .16, S(t * .21) * .06, 'YXZ'); c.scale.set(s, s, 1); b.rotation.z = S(t * .4) * .1; b.rotation.x = S(t * .5) * .05; b.scale.set(1 + S(t * .9) * .05, 1 + S(t * .9) * .05, 1); }); }
  // Léontine : on parle à sa tête, son corps se perd dans le noir
  { const g = new T.Group(), c = mesh(w, 'cachalot'); c.scale.setScalar(.72); c.position.set(0, .3, -3.9); g.add(c); const Y = 2.1; animal(w, 0, -6.6, Y, 15, 1.35, 'f', .55, 1.75, g, (dt, t, m) => { g.position.y = Y + S(t * .6) * .12; c.rotation.x = S(t * .6 - 1) * .02; }); w.solid(-11, 14, 7.6, 1.7, .22, 2.6, .7); w.talk.at(-1).recul = 2.1; w.talk.at(-1).fixe = 1; w.talk.at(-1).y = 1.1; }
  // Timothée, à moitié caché
  { const g = new T.Group(), p = new T.Group(), c = mesh(w, 'calmarG'), b = mesh(w, 'calmarGB', 'dbl'); b.position.z = 4.55; p.add(c, b); p.scale.setScalar(.17); p.rotation.x = .55; g.add(p); const Y = 1.85; animal(w, 1, 7.4, Y, 8, -1.2, 'm', 1.6, .75, g, (dt, t, m) => { g.position.y = Y + S(t * 1.2) * .1; p.rotation.z = S(t * .9) * .07; b.rotation.z = S(t * 1.7) * .16; const s = 1 + S(t * 2.2) * .03; c.scale.set(s, s, 1); p.position.x = m === 'talk' ? 0 : S(t * .5) * .16; }); }
  { const g = new T.Group(), c = mesh(w, 'ogre'); g.add(c); const Y = 1.45; animal(w, 2, -7.6, Y, -4.4, 1.15, 'm', .7, .7, g, (dt, t, m) => { const v = m === 'talk' ? 8 : 4; c.rotation.y = S(t * v) * .07; g.position.y = Y + S(t * 1.3) * .08; g.rotation.x = S(t * .8) * .05; }); }
  { const g = new T.Group(), c = mesh(w, 'baudroie'); c.scale.setScalar(1.25); g.add(c); g.position.set(14.6, 1.9, -13.4); g.rotation.y = -.95; w.group.add(g); w.round(14.6, -13.4, .9, 3); w.lamps.push([13.2, 2.6, -12.4, 1.2]); w.ups.push((dt, t) => { g.position.y = 1.9 + S(t * .8) * .12; c.rotation.y = S(t * 2) * .05; }); }
  troupe(w, 'medusette', lo ? 12 : 24, 'houleP', (o, q, t, i) => { const a = i * 2.4 + q[0], R = 7 + 22 * Math.sqrt(q[1]), p = S(t * 1.5 + i); o.position.set(S(a) * R + S(t * .1 + i), 3.2 + q[2] * 6 + p * .08, C(a) * R - 2); o.rotation.set(S(t * .3 + i) * .2, i, 0); const s = .6 + q[3] * .9; o.scale.set(s * (1 + .1 * p), s * (1 - .1 * p), s * (1 + .1 * p)); }, ['#5ad8ff', '#ff7a9a', '#a58cff', '#ffb46a'], 21);
  banc(w, 34, -4, 5.4, 0, 14, .12, null, { n: 'poissonS', s: .9, arc: 2 }); F.seme('anemone', 20, .7, 1.2, .3, null, 3); F.seme('eponges', 22, .5, 1.1, .3, ['#c8c0e0', '#e8a0a0', '#a0c8e0'], 3); F.seme('crinoide', 18, .7, 1.2, .3, null, 3); F.seme('ophiure', 20, .8, 1.3, .2, null, 3); F.seme('corailB', 14, .8, 1.3, .3, null, 2); F.seme('corailE', 12, .8, 1.3, .3, null, 2); F.seme('rocheC', 46, .3, .9, .2, Q, 4);
  neige(w, lo ? 120 : 240); plancton(w, lo ? 80 : 170, '#8ad0ff');
  w.sight(0, 0, -4.6, [-4.8, 4.6, -3.2], [2.8, 6.2, -12.4], 5.4); w.sight(1, -4.2, 8.6, [-1.6, 2.7, 10.2], [-7.6, 2.3, 15], 4.6); w.sight(2, 10.4, -10.4, [10.6, 2.5, -10.2], [14.4, 2.1, -13.3], 4.6);
  F.sol(['#50506c', '#44445e', '#5e5e7c', '#4a4a68'], '#6c6c88', '#525270');
}

/* ---------- 10. Les sources chaudes ---------- */
function fumee(w, x, y, z, s, h, nb, cols) { troupe(w, 'flocon', w.q === 'lo' ? Math.ceil(nb * .6) : nb, 'std', (o, q, t) => { const a = (t * .085 * (1 + q[0] * .35) + q[1]) % 1; o.position.set(x + S(q[2] * 9 + a * 5) * a * s * .9 + a * a * 1.4 * s, y + a * h, z + C(q[3] * 9 + a * 4) * a * s * .9); o.rotation.y = q[2] * 6 + a * 2; o.scale.setScalar(s * (.2 + a * .95) * (a > .75 ? (1 - a) * 4 : 1) + .001); }, cols, Math.round(x * 7 + z)); }
function sources(w) {
  const lo = w.q === 'lo', F = fond(w, { seed: 110, relief: 1.8, garde: [[-7, 16, 3], [6.8, 9.6, 2.8], [13, -2, 4.6], [9.2, .6, 2.6], [-11.5, -11.5, 5.4], [-4.6, -7, 3], [-13.4, 5, 4.6], [-9, 3.6, 2.6], [8, -15, 3.4], [4.4, -12.4, 2.6]] }), Q = ['#6c5458', '#584448', '#7c6460', '#4c3c44'], NOIR = ['#2c262e', '#3a323a', '#4a4048', '#241e26'];
  F.rocs([['A', -17, 22, 1.2], ['A', 17, 20, 1.2], ['B', -10, 18.6, 1], ['A', 23, 5, 1.4], ['A', -22, -2, 1.4], ['A', 20, -16, 1.3], ['B', -17, -18, 1.2], ['A', -8, -26, 1.2], ['C', 4.4, 18, 1.1], ['C', -4.8, 10.6, 1], ['B', 10.6, 11.4, .9], ['B', 13, -20, 1.1]], Q); for (const [x, z, s] of [[-28, 10, 1.1], [29, -4, 1.2], [-27, -16, 1.1], [27, 18, 1], [12, -33, 1], [-15, 34, 1]]) { F.pose('falaise', x, z, x, s, { tint: Q[Math.abs(x) % 4], y: -.4 }); w.round(x, z, 3 * s, 30); }
  F.pose('chemineeG', -11.5, -11.5, .5, 1, { y: -.3 }); w.round(-11.5, -11.5, 3.1, 12); fumee(w, -11.5, w.height(-11.5, -11.5) + 9.4, -11.5, 2.1, 13, 46, NOIR);
  for (const [n, x, z, s, fum] of [['chemineeP', -16.6, -7.4, 1, 1], ['chemineeP', -15.6, -16.4, 1.2, 1], ['chemineeB', 8, -15, 1.2, 2], ['chemineeB', 9.8, -16.6, .85, 2], ['chemineeP', 19, -9, 1.1, 1], ['chemineeP', 14, 16.6, .9, 1], ['chemineeB', -17.6, 13, 1, 2]]) { F.pose(n, x, z, x, s, { y: -.15 }); w.round(x, z, 1.05 * s, 4); const H = (n === 'chemineeP' ? 3.6 : 2.6) * s; fumee(w, x, w.height(x, z) + H - .1, z, .75 * s, 7, 18, fum === 1 ? NOIR : ['#d8d0cc', '#f0e8e0', '#c0b8b8']); }
  // Rubis
  { const g = new T.Group(), c = mesh(w, 'verTube', 'std', { cast: 1 }), h = mesh(w, 'verTete'), y = w.height(-7, 16); h.position.y = 1.16; g.add(c, h); animal(w, 0, -7, y, 16, 1.1, 'f', 1.25, 2.0, g, (dt, t, m) => { h.position.y = 1.16 + S(t * (m === 'talk' ? 3 : 1.3)) * .05; h.rotation.z = S(t * .9) * .07; h.scale.x = h.scale.z = 1 + S(t * 1.3) * .03; }); w.talk.at(-1).y = y; F.pose('vers', -8.5, 17.4, 1, .85); w.round(-8.5, 17.4, .7, 1.4); F.pose('versP', -7.9, 14.4, 2, .8); }
  { const g = new T.Group(), c = mesh(w, 'crabeB', 'std', { cast: 1 }), y = w.height(6.8, 9.6); c.scale.setScalar(1.25); g.add(c); animal(w, 1, 6.8, y, 9.6, -1.2, 'm', 1.0, 1.1, g, (dt, t, m) => { const v = m === 'talk' ? 3.4 : 1.8; c.position.x = S(t * v) * .12; c.rotation.z = S(t * v) * .06; c.position.y = Math.abs(S(t * v)) * .05; }); w.talk.at(-1).y = y; }
  cabine(w, 2, 13, -2, -PI / 2 + .3, 'sousmarinG', 'Le Tisonnier', '#a83c1c', GENS.anouk, 1.2);
  // Le jardin des vers
  for (const [x, z, s] of [[-13.4, 5, 1.15], [-14.8, 3.4, 1], [-12.2, 6.8, .95], [-15.4, 6, 1.1], [-13, 2, .8], [-9.4, -15.6, 1], [-8, -10, .9], [-14.4, -8.4, .9], [10.6, -13.2, .9], [-19, -11, 1.1], [21, -11, 1], [16, 14.6, .8]]) { F.pose('vers', x, z, x * z, s); w.round(x, z, .75 * s, 1.4); }
  F.seme('versP', 30, .6, 1.1, .3, null, 3); F.seme('moulesG', 46, .7, 1.2, .2, null, 5); F.seme('anemone', 16, .7, 1.1, .3, null, 3); F.seme('ophiure', 18, .7, 1.2, .2, null, 3); F.seme('rocheC', 60, .3, .9, .2, Q, 5); F.seme('perle', lo ? 50 : 110, .5, 1.2, .15, ['#ffb45a', '#ff8a4a', '#ffe08a'], 6);
  { const m = troupe(w, 'crabeB', 7, 'std', (o, q, t, i) => { const [a, b] = [[-13.6, 9], [-10.6, 6.2], [-7, -12], [11.4, -11.6], [-16.6, -4], [6, 14.4], [10, 5.4]][i], u = S(t * .4 + i * 2); o.position.set(a + u * .5, w.height(a, b), b); o.rotation.set(0, i, S(t * 5) * .02); o.scale.setScalar(.35 + q[0] * .2); }); m.castShadow = false; }
  neige(w, lo ? 90 : 180); plancton(w, lo ? 70 : 140, '#ffb478');
  w.sight(0, -4.6, -7, [-2.6, 3.2, -2.4], [-11.4, 5.4, -11.4], 5.2); w.sight(1, -9, 3.6, [-8.2, 2.2, 3], [-13.8, 1.1, 5], 4.6); w.sight(2, 4.4, -12.4, [3.6, 2.4, -10.8], [8.4, 1.9, -15.2], 4.6);
  F.sol(['#5c4a50', '#4c3c44', '#6c565a', '#54424a'], '#786468', '#5c4a50', G => { for (const [x, z, R] of [[-11.5, -11.5, 5], [-13.4, 5, 3.4], [8, -15, 2.6]]) { G.g.globalAlpha = .6; G.disc(x, z, R, '#a8683c'); G.disc(x, z, R * .7, '#c88448'); G.g.globalAlpha = 1; } });
}

/* ---------- 11. La plaine des abysses ---------- */
function abysses(w) {
  const lo = w.q === 'lo', F = fond(w, { seed: 111, relief: .6, garde: [[-6.8, 15.6, 2.8], [6.8, 8.4, 2.8], [-7.4, -4.6, 2.9], [0, -8, 3], [11.5, -9.5, 7], [6.4, -4.6, 2.8], [-11.6, -15.4, 4], [-7.6, -13.4, 2.6]] }), Q = ['#7c7078', '#685e68', '#8c8088'];
  F.rocs([['A', -18, 21, 1], ['A', 18, 18, 1.1], ['B', -19, 3, 1.2], ['A', 25, 6, 1.2], ['A', -24, -12, 1.3], ['B', 17, -24, 1.2], ['C', 4.6, 19, .9], ['C', -5.2, 6, .9]], Q);
  // La grande Dumbo
  const oreilles = (g, k, y, R) => [1, -1].map(s => { const m = mesh(w, k, 'dbl'); m.position.set(s * R * .8, y, -R * .12); m.scale.x = s; g.add(m); return m; });
  { const g = new T.Group(), c = mesh(w, 'dumboG'), N = oreilles(g, 'dumboGO', 2.1, 2.3); g.add(c); w.group.add(g); w.lamps.push([0, 4.4, -9, 1]); w.ups.push((dt, t) => { const f = S(t * .95); g.position.set(S(t * .12) * 2.2, 6.4 - f * .3 + S(t * .23) * .5, -15.5 + S(t * .17) * 1.2); g.rotation.set(.16 + S(t * .3) * .05, S(t * .13) * .3, S(t * .21) * .07); N.forEach((n, i) => { n.rotation.z = (i ? -1 : 1) * (f * .5 + .15); n.rotation.y = (i ? 1 : -1) * C(t * .95) * .25; }); const s = 1 + C(t * .95) * .025; c.scale.set(s, 1 / s, s); }); }
  { const g = new T.Group(), c = mesh(w, 'dumboP'), N = oreilles(g, 'dumboPO', .42, .46), Y = 1.45; g.add(c); g.scale.setScalar(1.3); animal(w, 0, -6.8, Y, 15.6, 1.15, 'm', 1.7, 1.1, g, (dt, t, m) => { const f = S(t * (m === 'talk' ? 4.4 : 2.6)); g.position.y = Y - f * .08; N.forEach((n, i) => { n.rotation.z = (i ? -1 : 1) * (f * .5 + .15); }); const s = 1 - f * .03; c.scale.set(s, 1 / s, s); }); }
  { const g = new T.Group(), c = mesh(w, 'concombre', 'std', { cast: 1 }), y = w.height(6.8, 8.4); c.scale.setScalar(1.5); g.add(c); animal(w, 1, 6.8, y, 8.4, -1.2, 'f', 1.15, 1.15, g, (dt, t, m) => { const s = S(t * (m === 'talk' ? 4 : 1.5)); c.scale.set(1.5 * (1 - s * .02), 1.5 * (1 + s * .025), 1.5 * (1 + s * .03)); }); w.talk.at(-1).y = y; }
  { const g = new T.Group(), c = mesh(w, 'robot', 'std', { cast: 1 }), y = w.height(-7.4, -4.6); g.add(c); animal(w, 2, -7.4, y, -4.6, 1.15, 'm', 1.9, 1.95, g, (dt, t, m) => { c.position.y = m === 'talk' ? Math.abs(S(t * 7)) * .03 : 0; c.rotation.y = Math.round(S(t * .5) * 2) * .06; }); w.talk.at(-1).y = y; }
  // Bip a laissé des traces de chenilles ; un câble monte vers le bateau
  { const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[-7.4, 1.0, -5.1], [-8.6, 2.4, -7], [-10, 7, -8.4], [-9.4, 16, -10], [-10, 30, -11]].map(p => new T.Vector3(...p))), 40, .025, 5), new T.MeshLambertMaterial({ color: '#ffc83c' })); w.group.add(m); }
  F.pose('squelette', 11.5, -9.5, -.9, 1.05); w.solid(11.5, -9.5, 2.6, 12, -.9, 1.2);
  { const r = rng(5); for (let k = 0; k < (lo ? 40 : 90); k++) { const a = r() * 6.283, d = Math.sqrt(r()) * 6, x = -11.6 + S(a) * d, z = -15.4 + C(a) * d; if (Math.abs(x) < 1.9) continue; w.pose('nodules', x, z, r() * 6, .7 + r() * .7, { y: -.03, cast: 1 }); } }
  F.seme('nodules', 60, .5, 1.1, .2, null, 5); F.seme('eponge', 16, .7, 1.3, .4, null, 3); F.seme('plume', 34, .8, 1.3, .3, null, 5); F.seme('ophiure', 34, .8, 1.4, .2, null, 4); F.seme('crinoide', 14, .8, 1.2, .3, null, 2); F.seme('anemone', 14, .7, 1.1, .3, null, 3); F.seme('etoileP', 12, .8, 1.2, .2, ['#e8a0b8', '#c8b0e8'], 2);
  troupe(w, 'concombre', lo ? 6 : 12, 'std', (o, q, t, i) => { const a = i * 2.4 + q[0], R = 8 + 20 * q[1], x = S(a) * R + S(t * .05 + i) * 1.2, z = C(a) * R - 2; o.position.set(x, w.height(x, z), z); o.rotation.set(0, a + S(t * .1 + i), 0); o.scale.setScalar(.4 + q[2] * .35); }, ['#ffffff', '#ffe0c0', '#d0c8ff'], 8);
  troupe(w, 'medusette', lo ? 6 : 12, 'houleP', (o, q, t, i) => { const a = i * 2.4 + q[0], R = 8 + 20 * q[1], p = S(t * 1.2 + i); o.position.set(S(a) * R, 3 + q[2] * 5 + p * .1, C(a) * R); o.rotation.set(0, i, S(t * .3 + i) * .2); const s = .5 + q[3] * .6; o.scale.set(s * (1 + .1 * p), s * (1 - .1 * p), s * (1 + .1 * p)); }, ['#b0b8ff', '#ffc0d8'], 24);
  neige(w, lo ? 330 : 720, 1.45); plancton(w, lo ? 40 : 80, '#c8d0ff', .7);
  w.sight(0, 0, -8, [2.4, 2.8, -4.6], [0, 6.2, -15.5], 5.4); w.sight(1, 6.4, -4.6, [3.4, 3.6, -3.4], [11.4, .9, -9.6], 5); w.sight(2, -7.6, -13.4, [-6.2, 1.9, -11.2], [-11, .2, -15.6], 4.6);
  F.sol(['#8a7c80', '#7a6c72', '#9a8c8e', '#807278'], '#a89a9a', '#8a7c80', G => { for (const s of [-.5, .5]) G.path([[-7.4 + s, -4], [-9 + s, -9], [-15 + s, -9], [-24 + s, -2]], .3, '#6a5e64'); });
}

/* ---------- 12. La fosse des Mariannes ---------- */
function fosse(w) {
  const lo = w.q === 'lo', voie = z => 10.4 * smooth(6, -6, z) * smooth(-30, -20, z), F = fond(w, { seed: 112, voie, garde: [[-6.8, 17, 2.8], [6.8, 14, 2.8], [-4.4, 5.4, 2.6], [5.2, 4.6, 2.6], [-9.6, 9.6, 2.6]], bumps: (x, z) => (noise(x * .12 + 2, z * .12 + 9) - .5) * .9 * Math.min(1, Math.abs(x - voie(z)) / 7) + Math.max(0, Math.abs(x) - 15.5) ** 1.35 * 1.5 - smooth(60, 100, Math.hypot(x, z)) * 6 }), Q = ['#6c605e', '#5a5052', '#7c706a', '#4e464c'], r = F.r;
  for (const s of [-1, 1]) { for (let i = 0; i < 12; i++) { const z = 38 - i * 7, x = s * (20.6 + (i % 3) * 1.2); F.pose('falaise', x, z, i * 2 + s, [1.35, 2.3 + (i % 3) * .3, 1.35], { tint: Q[(i + (s > 0)) % 4], y: -2 }); } w.solid(s * 21, 0, 8, 90, 0, 60, -4); }
  F.rocs([['B', -13, 22, 1.1], ['B', 12.6, 23, 1], ['A', 14.6, 6, .9], ['A', -14.4, 13.6, .9], ['C', 4.4, 21, 1], ['C', -4.6, 12, .9], ['B', 15.4, -17, 1], ['B', -13, -26, 1.1]], Q);
  // L'Everest, à la même échelle que la fosse
  { const X = -3.4, Z = -12; F.pose('everest', X, Z, .4, 1.04, { y: -.5, solo: 1 }); for (const [R, h] of [[7.6, 2], [5.6, 4.2], [3.8, 6.6], [2.2, 9.4], [1, 13]]) w.round(X, Z, R, h); w.lamps.push([2, 3, -4, 1.1], [-3, 12, -8, 1.3]); }
  { const g = new T.Group(), c = mesh(w, 'amphipode'); g.add(c); const Y = 1.35; animal(w, 0, -6.8, Y, 17, 1.15, 'f', 1.8, .6, g, (dt, t, m) => { g.position.y = Y + S(t * 1.7) * .08; c.rotation.x = S(t * (m === 'talk' ? 6 : 2.6)) * .05; }); }
  { const g = new T.Group(), c = mesh(w, 'xeno', 'std', { cast: 1 }), y = w.height(6.8, 14); c.scale.setScalar(1.35); g.add(c); animal(w, 1, 6.8, y, 14, -1.15, 'm', .6, 1.35, g, (dt, t, m) => { const s = S(t * (m === 'talk' ? 2.4 : .6)); c.scale.set(1.35 * (1 + s * .012), 1.35 * (1 - s * .018), 1.35 * (1 + s * .012)); }); w.talk.at(-1).y = y; }
  // L'écho du Trieste
  { const X = -9.6, Z = 5, A = .95, m = mesh(w, 'trieste'), y = w.height(X, Z); m.position.set(X, y + .05, Z); m.rotation.y = A; w.group.add(m); w.solid(X, Z, 1.9, 2.2, A, 3, 0); w.solid(X, Z, 2.4, 10.6, A, 3.2, 2.1); w.lamps.push([X + S(A) * 3, 1.4, Z + C(A) * 3, 1.1]); const g = new T.Group(), o = [0, 1, 2].map(i => { const q = new T.Mesh(new T.TorusGeometry(1, .02, 5, 40), new T.MeshBasicMaterial({ color: '#9adcff', transparent: true, depthWrite: false })); g.add(q); return q; }); const x = X + S(A) * 2.5, z = Z + C(A) * 2.5, Y = y + 1.35; animal(w, 2, x, Y, z, A, 'm', .62, 1.0, g, (dt, t, mo) => o.forEach((q, i) => { const u = (t * (mo === 'talk' ? .7 : .28) + i / 3) % 1; q.scale.setScalar(.22 + u * .85); q.position.z = -1.0 + u * .5; q.material.opacity = (1 - u) * .75; })); w.talk.at(-1).fixe = 1; w.talk.at(-1).recul = 1.5; }
  { const m = mesh(w, 'sacP', 'dbl'); m.position.set(6.4, w.height(6.4, 2.4) + .35, 2.4); m.scale.setScalar(1.3); w.group.add(m); w.ups.push((dt, t) => { m.rotation.set(.5 + S(t * .5) * .1, t * .06, .9 + S(t * .37) * .12); m.position.y = w.height(6.4, 2.4) + .36 + S(t * .6) * .07; }); }
  troupe(w, 'amphipode', lo ? 8 : 16, 'std', (o, q, t, i) => { const a = i * 2.4 + q[0], R = 6 + 9 * q[1], u = t * (.2 + q[2] * .2) + i; o.position.set(clamp(S(a) * R + S(u) * 1.4, -14, 14), .7 + q[3] * 2.4 + S(t * 1.6 + i) * .1, 8 + C(a) * R * 1.4 + C(u) * 1.4); o.rotation.set(0, u + PI / 2, 0); o.scale.setScalar(.2 + q[0] * .16); });
  F.seme('xeno', 34, .25, .6, .3, null, 4); F.seme('rocheC', 60, .3, .9, .2, Q, 5); F.seme('ophiure', 8, .7, 1, .2, null, 2);
  neige(w, lo ? 80 : 160, .9); plancton(w, lo ? 24 : 50, '#c0d4ff', .55);
  w.sight(0, 5.2, 4.6, [8.4, 4.6, 7.4], [-2.4, 6.6, -10.4], 5); w.sight(1, -4.4, 5.4, [-1.4, 2.8, 12.6], [-9.2, 2.6, 5.4], 4.4); w.sight(2, 7.6, 3.4 - .2, [8.4, 1.7, 5], [6.3, .35, 2.2], 3.4);
  w.sights[2].x = 9.2; w.sights[2].z = -.4; w.sights[2].y = w.floor(9.2, -.4, 3);
  F.sol(['#7c6c68', '#6c5e5c', '#8c7c74', '#645654'], '#96867c', '#786a66');
}

/* ---------- La nuit du phare ---------- */
export const ORDRE_BLEU = ['plage', 'posidonie', 'recif', 'algues', 'epave', 'banquise', 'large', 'crepuscule', 'calmargeant', 'sources', 'abysses', 'fosse'];
export const LUEURS = ['#ffe07a', '#6af0c8', '#ff8ab0', '#b8f05a', '#5ac8e8', '#c8ecff', '#4a9aff', '#8a7cff', '#ff6a6a', '#ff9a3c', '#e08aff', '#ffffff'];
function phare(w) {
  const G = w.gagnes || new Set(), lo = w.q === 'lo', MER = -11.6, n = ORDRE_BLEU.filter(r => G.has(r)).length, K = 1.25;
  w.bound = 9.5; w.camR = 10; w.zones.push({ x0: -12, x1: 12, z0: -12, z1: 12, dist: 4 }); w.spawn = { x: 0, z: 6.4, yaw: PI }; w.prev = { x: 0, z: 9.7, ry: PI }; w.next = { x: 0, z: -9.7, ry: 0 };
  // Le sol du jeu est la galerie ; la mer est loin en dessous
  w.bumps = () => -34; w.ground(q => q.disc(0, 0, 60, '#1c2c5c')); w.bumps = (x, z) => Math.hypot(x, z) < 11 ? 0 : -30;
  const pose = (m, x, z, ry, s, o) => w.pose(m, x, z, ry, s, { gy: 0, cast: 1, ...o });
  pose('terrasse', 0, 0, 0, [K, 1.1, K], { solo: 1 }); pose('tour', 0, 0, .4, [K, 1.1, K], { solo: 1 }); pose('cage', 0, 0, 0, 1.1, { solo: 1 }); w.round(0, 0, 3.15, 9);
  w.water(new T.PlaneGeometry(560, 560, 60, 60), 0, 0, 0).position.y = MER; w.lamps.push([0, 3.4, 5, .8], [0, 3.4, -5, .8], [5, 3.4, 0, .8], [-5, 3.4, 0, .8]);
  // La lentille, éteinte puis allumée
  const L = mesh(w, 'lentille'); L.scale.setScalar(1.1); w.group.add(L); const sombre = new T.MeshLambertMaterial({ color: '#7c8ab0' }), clairM = L.material; L.material = sombre;
  const fm = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { k: { value: 0 }, L: { value: 60 } }, vertexShader: 'varying float d; varying vec3 n,v; void main(){ d=position.z; n=normalize(normalMatrix*normal); vec4 q=modelViewMatrix*vec4(position,1.); v=normalize(-q.xyz); gl_Position=projectionMatrix*q; }', fragmentShader: 'varying float d; varying vec3 n,v; uniform float k,L; void main(){ float f=pow(abs(dot(normalize(n),normalize(v))),1.5); gl_FragColor=vec4(vec3(1.,.88,.58)*k*f*smoothstep(L,L*.12,d)*(.35+.65*smoothstep(0.,5.,d)),1.); }' });
  const far = new T.Group(); for (const s of [0, PI]) { const g = new T.CylinderGeometry(9, .7, 110, 26, 1, true).rotateX(PI / 2).translate(0, 0, 55), m = new T.Mesh(g, fm); m.rotation.y = s; m.renderOrder = 8; m.frustumCulled = false; far.add(m); } far.position.y = 3.4; far.rotation.x = 0; w.group.add(far);
  // Les douze niches et leurs lueurs
  const NI = ORDRE_BLEU.map((_, i) => { const a = i / 12 * 2 * PI; return new T.Vector3(S(a) * 2.02, 1.5, C(a) * 2.02); }), IM = new T.InstancedMesh(w.pk.lueurB, wool(), 12), o = new T.Object3D(); LUEURS.forEach((c, i) => IM.setColorAt(i, new T.Color(c))); IM.frustumCulled = false; w.group.add(IM);
  // Les bateaux attendent au large, puis rentrent
  const B = Array.from({ length: 7 }, (_, i) => { const m = mesh(w, 'bateau'), a = -1.35 + i * .46, R = 62 + (i % 3) * 13; m.scale.setScalar(1.6); w.group.add(m); return { m, a, R, r: 24 + (i % 3) * 6.5, i }; });
  // Les amis des profondeurs sortent la tête de l'eau : [porte, modèle, angle, distance, taille, hauteur, inclinaison]
  const AM = [['plage', 'bernard', 1.35, 15.4, 2.6, .5, 0], ['posidonie', 'hippoP', 1.02, 19, 3.4, -2.6, 0], ['recif', 'tortue', 1.72, 20, 2.9, -.1, 0], ['algues', 'loutre', .72, 22, 3.1, -.1, 0], ['epave', 'pieuvreP', 2.08, 18.4, 3.4, -1.7, 0], ['banquise', 'manchotP', 2.42, 21, 3.4, -1.9, 0], ['large', 'baleineau', 1.4, 31, 2.7, -.6, -.35], ['crepuscule', 'poisson', .42, 19, 3, -.4, -.4], ['calmargeant', 'cachalot', 2.0, 38, 1.25, -.4, -.3], ['sources', 'crabeB', 1.62, 15.2, 2.3, .4, 0], ['abysses', 'dumboP', 2.74, 18.4, 3.4, -.9, 0], ['fosse', 'amphipode', 1.2, 24.6, 3.2, .3, -.3]].filter(q => G.has(q[0]) && w.pk[q[1]]).map(([id, k, a, R, s, y, rx], i) => { const g = new T.Group(), m = mesh(w, k); m.rotation.x = rx; m.scale.setScalar(s); g.add(m); if (k === 'dumboP') for (const e of [1, -1]) { const q = mesh(w, 'dumboPO', 'dbl'); q.position.set(e * .37, .42, -.05); q.scale.x = e; m.add(q); g.o = [...(g.o || []), q]; } if (k === 'tortue') for (const e of [1, -1]) { const q = mesh(w, 'tortueP', 'dbl'); q.position.set(e * .46, -.02, .5); q.scale.x = e; m.add(q); g.o = [...(g.o || []), q]; } if (k === 'manchotP') for (const e of [1, -1]) { const q = mesh(w, 'manchotA', 'dbl'); q.position.set(e * .255, .97, 0); q.scale.set(e * .95, .95, .95); m.add(q); g.o = [...(g.o || []), q]; } g.position.set(S(a) * R, MER - 9, C(a) * R); g.rotation.y = a + PI + (k === 'loutre' ? .9 : 0); w.group.add(g); return { g, y, i, k }; });
  /* La cérémonie : t avance quand Maé dit oui ; « de » est la lanterne du personnage */
  const F = w.fete = { n, t: -1, fini: false, dt: n > 6 ? .62 : .8, vue: { p: new T.Vector3(5.4, 3.5, 6.6), t: new T.Vector3(0, 2.1, 0) }, go(de, son) { F.t = 0; F.de = de.clone(); F.son = son; F.k = -1; F.pose = {}; F.allume = false; }, deja() { F.t = 999; F.allume = true; }, get duree() { return n * F.dt + 15.5; } };
  const ON = [...ORDRE_BLEU.keys()].filter(i => G.has(ORDRE_BLEU[i])), q = new T.Vector3();
  w.ups.push((dt, t) => {
    if (F.t >= 0) F.t += dt; const T1 = n * F.dt + 1.6, u = F.t < 0 ? 0 : smooth(T1, T1 + 2.4, F.t), P = .35 + .65 * n / 12;
    ON.forEach((i, j) => { const v = F.t < 0 ? 0 : clamp((F.t - .4 - j * F.dt) / 1.25), e = v * v * (3 - 2 * v), N = NI[i]; if (v > 0 && v < 1 && F.k < j) { F.k = j; } if (v >= 1 && !(F.pose ||= {})[j]) { F.pose[j] = 1; F.t < 900 && F.son?.found(); } q.copy(F.de || N).lerp(N, e); o.position.set(q.x, q.y + S(e * PI) * 1.6 + (v >= 1 ? S(t * 1.6 + i) * .04 : 0), q.z); o.rotation.set(0, t * 1.3 + i, 0); o.scale.setScalar(v > 0 ? .75 + .4 * e : 1e-5); o.updateMatrix(); IM.setMatrixAt(i, o.matrix); });
    for (let i = 0; i < 12; i++) if (!ON.includes(i)) { o.scale.setScalar(1e-5); o.updateMatrix(); IM.setMatrixAt(i, o.matrix); } IM.instanceMatrix.needsUpdate = true;
    if (u > 0 && !F.allume) { F.allume = true; F.son?.eveil(); } L.material = u > .15 ? clairM : sombre; fm.uniforms.k.value = u * P * .9 * (.94 + .06 * S(t * 3)); fm.uniforms.L.value = 22 + 90 * P; far.visible = u > .01; far.rotation.y = t * .42;
    const c = F.t > 900 ? 1 : F.t < 0 ? 0 : smooth(T1 + 1, T1 + 12, F.t); B.forEach(({ m, a, R, r, i }) => { const v = i < Math.round(7 * P) ? c : c * .25, d = lerp(R, r, v); m.position.set(S(a) * d, MER + .05 + S(t * .9 + i) * .22, C(a) * d); m.rotation.set(S(t * .8 + i) * .05, a + PI + (v > .98 ? .7 : 0) * smooth(.98, 1, v), S(t * .7 + i * 2) * .07); });
    AM.forEach(({ g, y, i, k }) => { const v = F.t > 900 ? 1 : F.t < 0 ? 0 : smooth(T1 + 3 + i * .35, T1 + 5.4 + i * .35, F.t); g.position.y = lerp(MER - 9, MER + y, v) + S(t * 1.1 + i) * .28; g.rotation.z = S(t * .9 + i * 2) * .07; g.visible = v > 0; g.o?.forEach((m, j) => { m.rotation.z = (j ? -1 : 1) * (.3 + S(t * (k === 'tortue' ? 2 : 4) + i) * .4); }); });
    // Caméra de la fête : d'abord les lueurs, puis toute la baie
    if (F.t >= 0 && F.t < 900) { const v = smooth(T1 + 1.2, T1 + 5, F.t), b = lerp(.66, 1.12, v) + Math.max(0, F.t - T1 - 3) * .03, R = lerp(8.4, innerWidth < innerHeight ? 56 : 41, v); F.vue.p.set(S(b) * R, lerp(3.6, 6.6, v), C(b) * R); F.vue.t.set(lerp(0, 5, v), lerp(2, -3.4, v), 0); }
  });
  // Maé et les amis humains, sur la galerie
  w.npc(0, -3.6, 4.6, 1.5, GENS.mae, 'talk', 0); [['soizic', 5.4, 5.2, -2.3], ['naomi', 7.9, 1, -1.6], ['karim', 6.6, -4.4, -.95], ['inaya', -6.8, -3.4, 1.1], ['anouk', -7.8, 1.4, 1.65]].forEach(([k, x, z, ry], i) => w.npc(i + 1, x, z, ry, GENS[k], null, 0));
  w.sight(0, 8.2, -1.8, [11.4, 1.7, -.5], [19, -11, .4], 3.4); w.sights.at(-1).loin = 0; w.sight(1, -4.4, -7.4, [-3.4, 2.1, -5.6], [-24, -1.5, -40], 3.6);
}

export const LIEUX_BLEU2 = { plage, posidonie, recif, algues, epave, banquise, large, calmargeant, sources, abysses, fosse, phare };
