// Personnages articulés : le joueur et les habitants partagent le même modèle.
import { T, Kit, skinMat, lerp, STYLE } from './kit.js';
import { coiffure, barbe } from './coiffures.js';

export const PLAYER_DEFAULT = { name: '', height: 1, build: 1, skin: '#d9a074', face: 'ovale', eyes: '#5a3a22', sexe: null, hair: 'court', hairC: '#2b1d16', beard: 'aucune', top: 'sweat', topC: '#e4572e', bottom: 'jean', bottomC: '#34507c', shoeC: '#f4f1ea', accC: '#22577a', glasses: false, cap: false, bag: true, phones: false, earring: false, noeud: false };
// Féminin ou masculin : choisi pour le joueur, déduit du costume pour les habitants quand ce n'est pas précisé.
export const genre = o => o.sexe || (o.beard && o.beard !== 'aucune' ? 'm' : ['tresses', 'chignon'].includes(o.hair) ? 'f' : ['couronne', 'capuche', 'mitre'].includes(o.hat) ? 'm' : o.top === 'robe' || o.bottom === 'jupe' ? 'f' : 'm');
const shade = (c, f) => '#' + new T.Color(c).multiplyScalar(f).getHexString();
const FACE = { ovale: [1, 1, .98], rond: [1.09, .95, 1.03], carre: [1.05, .97, .98] };
const mixc = (a, b, t) => '#' + new T.Color(a).lerp(new T.Color(b), t).getHexString();
// Proportions « figurine » : tout est modelé à taille humaine puis tassé à la construction,
// ce qui garde les costumes ajustés sans déformer les articulations.
const SHADE = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); SHADE.userData.keep = true;
const MAILLE = [.36, .44, .3, .5, .4, 1, 1, 1]; // taille des mailles sur les personnages
const TS = [1.22, .68, 1.32], HS = 1.9, HP = .44;

function hair(k, o) {
  if (STYLE.wool) return coiffure(k, o, FACE[o.face] || FACE.ovale);
  const c = o.hairC, s = o.hair; if (s === 'chauve') return;
  const cap = (r, t, rx, z = 0) => k.sph(r, c, 0, .165, -.012 + z, { t, rx, n: 16, s: [1, 1.06, 1.03], ao: .1 });
  if (s === 'rase') { cap(.177, .46, -.42); return; }
  if (s === 'afro') { k.sph(.255, c, 0, .235, -.045, { n: 14, ao: .25 }); for (const x of [-1, 1]) k.sph(.13, c, x * .15, .19, -.05, { ao: .2 }); return; }
  cap(.192, .56, -.5); for (const x of [-1, 1]) k.sph(.05, c, x * .148, .19, .03, { s: [.6, 1.25, .9] });
  k.sph(.085, c, .07, .295, .1, { s: [1.35, .5, .8], rz: -.35 }); k.sph(.08, c, -.07, .3, .09, { s: [1.2, .5, .8], rz: .3 });
  if (s === 'court') { k.sph(.165, c, 0, .16, -.05, { s: [1.03, .9, .9] }); for (const [x, y, z, rx, rz, L] of [[.01, .355, -.07, -.7, -.35, .07], [-.035, .35, -.06, -.6, .5, .05], [.05, .345, -.05, -.4, -.8, .045]]) k.cap(.021, L, c, x, y, z, { rx, rz }); }
  if (s === 'boucle') for (let i = 0; i < 15; i++) { const a = i / 15 * 6.283, q = i % 2 ? .1 : .2; k.sph(.066, c, Math.sin(a) * .16, .2 + q * .5 + Math.max(0, -Math.cos(a)) * -.09, Math.cos(a) * .15 - .03); }
  if (s === 'carre' || s === 'long' || s === 'perruque') {
    const L = s === 'carre' ? .16 : s === 'long' ? .36 : .34;
    k.put(new T.CapsuleGeometry(.13, L, 4, 12), c, 0, .13 - L / 2, -.085, { s: [1.18, 1, .62] });
    for (const x of [-1, 1]) k.cap(.05, L * .75, c, x * .158, .14 - L * .38, -.005, { rz: x * .04 });
    if (s === 'perruque') for (const x of [-1, 1]) for (let i = 0; i < 6; i++) k.sph(.066, c, x * (.17 + (i % 2) * .012), .23 - i * .075, .025 - i * .003);
  }
  if (s === 'chignon') { k.sph(.16, c, 0, .16, -.05); k.sph(.09, c, 0, .35, -.07); }
  if (s === 'queue') { k.sph(.16, c, 0, .16, -.05); k.sph(.05, c, 0, .24, -.21); k.cap(.055, .22, c, 0, .09, -.25, { rx: .2 }); }
  if (s === 'tresses') { k.sph(.163, c, 0, .16, -.05); for (const x of [-1, 1]) for (let i = 0; i < 6; i++) k.sph(.046 - i * .003, c, x * .165, .1 - i * .065, .02 + i * .008); }
}

// Coiffes souples en laine : elles laissent voir le front et la naissance des cheveux.
function coiffeLaine(k, o) {
  const c = o.hatC || '#444', c2 = o.hatC2 || '#c9a227';
  // Calotte de rayon r basculée de b vers l'arrière, ouverte à l'angle t, avec un ourlet en grosse maille
  const serre = (r, y, z, t, b, col = shade(c, .9), e = .013) => { k.sph(r, c, 0, y, z, { t: t / Math.PI, rx: -b, n: o.pnj ? 18 : 22 }); const d = Math.cos(t) * r; k.tor(Math.sin(t) * r, e, col, 0, y + d * Math.cos(b), z - d * Math.sin(b), { rx: Math.atan2(-Math.cos(b), -Math.sin(b)), y: 'cordes', n: 22 }); };
  const cercle = (r, y, z, t, b, col, e) => { const d = Math.cos(t) * r; k.tor(Math.sin(t) * r, e, col, 0, y + d * Math.cos(b), z - d * Math.sin(b), { rx: Math.atan2(-Math.cos(b), -Math.sin(b)), y: 'cordes', n: 22 }); };
  const cocarde = (x, y, z, ry) => { k.at(x, y, z, ry, () => { k.tor(.042, .013, '#3a5fb0', 0, 0, 0, { n: 12, y: 'cordes' }); k.tor(.022, .013, '#fff6e4', 0, 0, .004, { n: 10, y: 'cordes' }); k.sph(.016, '#d9433c', 0, 0, .012, { n: 6, y: 'crochet' }); }); };
  switch (o.hat) {
    case 'coiffe': serre(.204, .166, -.022, 1.95, .92); return true;
    case 'infirmiere': serre(.204, .166, -.022, 1.9, .86); k.put(new T.CapsuleGeometry(.15, .2, 4, 12), c, 0, .0, -.1, { s: [1.15, 1, .5], y: 'jersey' }); k.box(.07, .022, .015, '#c8102e', 0, .325, .1, { rx: -.9 }); k.box(.022, .07, .015, '#c8102e', 0, .305, .118, { rx: -.9 }); return true;
    case 'voile': serre(.206, .168, -.022, 1.88, .82); k.put(new T.CapsuleGeometry(.165, .36, 4, o.pnj ? 14 : 18), c, 0, -.035, -.098, { s: [1.1, 1, .5], y: 'jersey' }); cercle(.213, .168, -.022, .96, .26, c2, .014); return true;
    case 'capuche': serre(.222, .152, -.034, 2.0, .98, shade(c, .86), .019); k.cone(.09, .17, c, 0, .2, -.215, { rx: -2.1, n: 12 }); k.put(new T.CylinderGeometry(.1, .2, .1, 16, 1, true), c, 0, -.035, -.01, { s: [1, 1, .85], y: 'crochet' }); return true;
    case 'casqueFranc': k.sph(.21, c, 0, .212, -.012, { t: .5, n: 18 }); k.cone(.1, .1, c, 0, .39, -.012); k.tor(.206, .02, c2, 0, .216, -.012, { rx: 1.57, y: 'cordes' }); k.box(.034, .1, .02, c2, 0, .125, .196); return true;
    case 'couronne': cercle(.236, .15, -.014, .9, .12, c2, .03); cercle(.243, .176, -.014, .92, .12, shade(c2, .8), .012); for (let i = 0; i < 9; i++) { const A = i / 9 * 6.283, X = Math.sin(A) * .19, Z = Math.cos(A) * .19 - .03; k.cone(.036, .11, c2, X, .315 - Z * .12, Z, { n: 6, y: 'crochet' }); k.sph(.02, c2, X, .43 - Z * .12, Z, { n: 7, y: 'crochet' }); k.sph(.018, i % 2 ? '#d9433c' : '#4f86d0', X * 1.1, .3 - Z * .12, Z * 1.1, { n: 6, y: 'bille' }); } return true;
    case 'galea': serre(.222, .172, -.016, 1.62, .2, shade(c, .8), .016); k.tor(.226, .018, c2, 0, .2, -.012, { rx: 1.5, y: 'cordes', n: 22 }); for (const x of [-1, 1]) k.sph(.07, c, x * .19, .06, .06, { s: [.34, 1.25, .8], n: 9, y: 'crochet' }); for (let i = 0; i < 11; i++) { const A = -1.15 + i * .24; k.sph(.05, i % 2 ? '#d9433c' : '#c4302e', 0, .176 + Math.cos(A) * .265, -.016 + Math.sin(-A) * .265, { s: [.6, 1.1, .8], rx: -A, n: 7, y: 'bouclette' }); } return true;
    case 'mitre': serre(.212, .168, -.018, 1.35, .22, c2, .02); for (const q of [-1, 1]) k.cone(.19, .34, c, 0, .27, -.018 + q * .04, { s: [1, 1, .52], n: 16, y: 'jersey' }); for (let i = 0; i < 6; i++) k.sph(.022, c2, 0, .31 + i * .048, .128 - i * .017, { n: 6, y: 'crochet' }); for (const x of [-1, 1]) k.sph(.022, c2, x * .07, .36, .092, { n: 6, y: 'crochet' }); k.sph(.03, c2, 0, .625, -.018, { n: 8, y: 'crochet' }); return true;
    case 'feutre': { k.lathe([[.18, 0], [.31, -.012], [.355, .012], [.34, .03], [.19, .03]], c, 0, .262, -.016, { n: 24, b: 'dbl', y: 'crochet' }); k.lathe([[.212, 0], [.2, .1], [.165, .168], [.08, .185], [.001, .17]], c, 0, .262, -.016, { n: 20, y: 'crochet' }); k.tor(.208, .021, c2, 0, .3, -.016, { rx: 1.57, y: 'cordes', n: 24 }); if (o.plume) for (let i = 0; i < 4; i++) k.sph(.055 - i * .004, o.plume, -.19 - i * .028, .34 + i * .012, .02 - i * .075, { s: [.7, .75, 1.1], n: 8, y: 'bouclette' }); return true; }
    case 'tricorne': k.sph(.216, c, 0, .2, -.014, { t: .48, n: 18, y: 'crochet' }); for (let i = 0; i < 3; i++) { const A = i * 2.094 + 1.047; k.sph(.235, c, Math.sin(A) * .16, .285, Math.cos(A) * .16 - .014, { s: [1.12, .36, .3], ry: A, rx: 0, n: 12, y: 'crochet' }); k.beam([Math.sin(A - .92) * .3, .345, Math.cos(A - .92) * .3 - .014], [Math.sin(A + .92) * .3, .345, Math.cos(A + .92) * .3 - .014], .013, '#e8c87a', { round: 1, y: 'cordes' }); } if (o.cocarde) cocarde(.2, .33, .15, .9); return true;
    case 'bicorne': k.sph(.216, c, 0, .2, -.014, { t: .48, n: 18, y: 'crochet' }); for (const q of [-1, 1]) { k.sph(.3, c, 0, .285, -.014 + q * .07, { s: [1.12, .62, .16], n: 18, y: 'crochet' }); const L = []; for (let i = 0; i <= 10; i++) { const A = Math.PI * i / 10; L.push([Math.cos(A) * .332, .285 + Math.sin(A) * .182, -.014 + q * .085]); } for (let i = 0; i < 10; i++) k.beam(L[i], L[i + 1], .013, '#4a4458', { round: 1, y: 'cordes' }); } cocarde(.13, .36, .125, .1); return true;
    case 'bonnet': serre(.214, .168, -.02, 1.55, .42, shade(c, .85), .024); k.sph(.13, c, .02, .37, .0, { s: [1, .85, 1.05], n: 12 }); k.sph(.085, c, .035, .425, .085, { n: 10 }); k.sph(.04, c, .04, .4, .17, { n: 8, y: 'bouclette' }); if (o.cocarde) cocarde(.185, .27, .11, 1); return true;
    case 'shako': k.lathe([[.206, 0], [.21, .12], [.232, .29], [.001, .3]], c, 0, .235, -.016, { n: 20, y: 'crochet' }); k.tor(.211, .017, c2, 0, .25, -.016, { rx: 1.57, y: 'cordes', n: 22 }); k.tor(.231, .015, c2, 0, .525, -.016, { rx: 1.57, y: 'cordes', n: 22 }); k.sph(.15, shade(c, .8), 0, .238, .165, { s: [1.05, .13, .72], rx: .22, n: 12, y: 'crochet' }); k.sph(.058, c2, 0, .37, .205, { s: [1, 1.15, .4], n: 9, y: 'crochet' }); for (let i = 0; i < 3; i++) k.sph(.045 - i * .006, '#d9433c', 0, .56 + i * .055, .16, { n: 8, y: 'bouclette' }); return true;
    case 'haut': k.lathe([[.18, 0], [.29, -.01], [.325, .018], [.31, .034], [.19, .03]], c, 0, .255, -.016, { n: 24, b: 'dbl', y: 'crochet' }); k.lathe([[.208, 0], [.2, .14], [.215, .3], [.2, .318], [.001, .32]], c, 0, .255, -.016, { n: 20, y: 'crochet' }); k.tor(.208, .024, c2, 0, .3, -.016, { rx: 1.57, y: 'cordes', n: 22 }); return true;
    case 'adrian': k.sph(.226, c, 0, .176, -.014, { t: .5, s: [1, .96, 1.05], n: 20, y: 'crochet' }); k.lathe([[.2, .02], [.275, -.014], [.28, .004], [.21, .03]], c, 0, .176, -.01, { n: 24, b: 'dbl', y: 'crochet' }); k.tor(.278, .011, shade(c, .8), 0, .17, -.01, { rx: 1.57, y: 'cordes', n: 24 }); for (let i = 0; i < 8; i++) { const A = -1.05 + i * .3; k.sph(.026, shade(c, 1.1), 0, .172 + Math.cos(A) * .226, -.014 - Math.sin(A) * .24, { s: [.7, .8, 1.3], rx: -A, n: 6, y: 'crochet' }); } k.sph(.036, c2, 0, .275, .19, { s: [1, 1.1, .45], n: 8, y: 'crochet' }); return true;
    case 'chechia': k.lathe([[.212, 0], [.2, .1], [.18, .205], [.16, .222], [.001, .226]], c, 0, .235, -.026, { n: 20, y: 'crochet' }); k.tor(.212, .016, shade(c, .8), 0, .243, -.026, { rx: 1.57, y: 'cordes', n: 22 }); k.sph(.022, '#3a5fb0', 0, .465, -.026, { n: 7, y: 'crochet' }); k.beam([0, .465, -.03], [.02, .455, -.2], .011, '#3a5fb0', { round: 1, y: 'cordes' }); k.cap(.024, .1, '#3a5fb0', .02, .33, -.225, { y: 'cordes' }); return true;
    case 'kepi': k.lathe([[.21, 0], [.204, .09], [.188, .165], [.001, .172]], c, 0, .235, -.016, { n: 20, y: 'crochet' }); k.tor(.211, .024, c2, 0, .258, -.016, { rx: 1.57, y: 'cordes', n: 22 }); k.sph(.15, shade(c2, .7), 0, .236, .168, { s: [1.05, .13, .76], rx: .25, n: 12, y: 'crochet' }); return true;
    case 'casque': serre(.234, .166, -.012, 1.62, .12, shade(c, .85), .015); for (let i = 0; i < 7; i++) { const A = i * 2.4, q = .3 + (i % 3) * .3; k.sph(.022, i % 2 ? shade(c, 1.15) : shade(c, .85), Math.sin(A) * Math.sin(q) * .235, .166 + Math.cos(q) * .235, -.012 + Math.cos(A) * Math.sin(q) * .235, { n: 6, y: 'bouclette' }); } return true;
    case 'bandeau': cercle(.217, .168, -.02, 1.02, .3, c, .026); k.sph(.045, c, .05, .4, .1, { s: [1.5, .8, .8], rz: .5, n: 8, y: 'crochet' }); k.sph(.045, c, -.05, .4, .1, { s: [1.5, .8, .8], rz: -.5, n: 8, y: 'crochet' }); k.sph(.028, shade(c, .85), 0, .388, .112, { n: 7, y: 'crochet' }); return true;
    case 'plumes': if (o.top !== 'robe') { k.sph(.215, c, 0, .235, -.02, { s: [1, 1.05, 1], t: .62, n: 18, y: 'bouclette' }); k.sph(.2, shade(c, 1.12), 0, .36, -.02, { s: [1, .85, 1], n: 16, y: 'bouclette' }); cercle(.224, .19, -.02, 1.12, .12, '#e2b13d', .015); k.sph(.05, '#e2b13d', 0, .33, .185, { s: [1, 1.1, .35], n: 9, y: 'crochet' }); for (let i = 0; i < 4; i++) k.sph(.045 - i * .004, '#d9433c', .185, .34 + i * .06, .02, { n: 8, y: 'bouclette' }); return true; }
      cercle(.216, .168, -.02, .95, .2, c2, .017); for (let i = 0; i < 6; i++) { const A = i / 5; k.sph(.07 - A * .022, i % 2 ? shade(c, 1.14) : c, .07 + Math.sin(A * 2.2) * .07, .375 + Math.sin(A * 2.6) * .15, .09 - A * .27, { s: [.62, .95, 1.1], rx: -A * 1.2, n: 9, y: 'bouclette' }); } k.sph(.034, c2, .075, .36, .125, { n: 8, y: 'bille' }); return true;
    case 'beret': k.sph(.21, c, .022, .3, -.018, { s: [1.08, .46, 1.04], rz: -.14, rx: -.1, n: 20 }); k.tor(.17, .02, shade(c, .88), 0, .262, -.014, { rx: 1.45, y: 'cordes' }); k.cap(.011, .03, c, .03, .4, -.02, { y: 'cordes' }); if (o.plume) k.sph(.06, o.plume, .2, .39, -.08, { s: [.6, 2.2, 1.1], rz: -.8, y: 'bouclette' }); return true;
  }
}
function hat(k, o) {
  if (STYLE.wool && coiffeLaine(k, o)) return;
  const c = o.hatC || '#444', c2 = o.hatC2 || '#c9a227', y = .24;
  switch (o.hat) {
    case 'couronne': k.cyl(.19, .18, .06, c2, 0, y, -.01, { n: 16, open: false }); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; k.cone(.035, .1, c2, Math.sin(a) * .165, y + .05, Math.cos(a) * .165 - .01, { n: 4 }); k.sph(.018, i % 2 ? '#a3122a' : '#1d4e9e', Math.sin(a) * .19, y + .03, Math.cos(a) * .19 - .01, { n: 6 }); } break;
    case 'galea': k.sph(.21, c, 0, .185, -.01, { t: .55 }); k.cyl(.22, .22, .025, c2, 0, .17, -.01, { n: 16 }); for (const x of [-1, 1]) k.box(.02, .15, .09, c, x * .195, .03, .03); for (let i = 0; i < 9; i++) { const a = -1.1 + i * .27; k.box(.035, .13, .07, '#b3261e', 0, .185 + Math.cos(a) * .19, Math.sin(a) * -.2, { rx: -a }); } break;
    case 'casqueFranc': k.sph(.205, c, 0, .18, -.01, { t: .5 }); k.cone(.1, .1, c, 0, .35, -.01); k.cyl(.212, .212, .035, c2, 0, .19, -.01, { n: 16 }); k.box(.035, .12, .02, c2, 0, .1, .2); break;
    case 'coiffe': k.sph(.2, c, 0, .17, -.025, { t: .62, rx: -.45 }); break;
    case 'voile': k.sph(.205, c, 0, .17, -.02, { t: .55, rx: -.4 }); k.put(new T.CapsuleGeometry(.17, .34, 4, 12), c, 0, -.02, -.09, { s: [1.1, 1, .55] }); k.tor(.185, .018, c2, 0, .235, -.01, { rx: 1.45 }); break;
    case 'mitre': k.pyr(.36, .36, .22, c, 0, y, 0); k.box(.05, .3, .235, c2, 0, y, 0, { s: 1 }); k.cyl(.195, .19, .06, c2, 0, y - .02, -.01, { n: 16 }); break;
    case 'capuche': k.sph(.225, c, 0, .15, -.035, { t: .66, rx: -.55 }); k.cone(.1, .2, c, 0, .2, -.2, { rx: -1.9 }); break;
    case 'beret': k.sph(.225, c, .03, .285, -.01, { s: [1.08, .32, 1.04], rz: -.16 }); if (o.plume) k.sph(.06, o.plume, .2, .37, -.08, { s: [.6, 2.2, 1.1], rz: -.8 }); break;
    case 'feutre': k.cyl(.3, .3, .02, c, 0, y + .01, 0, { n: 20 }); k.cyl(.15, .19, .15, c, 0, y + .02, 0, { n: 16 }); k.cyl(.192, .194, .035, c2, 0, y + .03, 0, { n: 16 }); if (o.plume) k.sph(.07, o.plume, -.2, .36, -.06, { s: [.8, .8, 2.3], rx: .5 }); break;
    case 'tricorne': for (let i = 0; i < 3; i++) { const a = i * 2.094 + 1.047; k.box(.42, .11, .03, c, Math.sin(a) * .15, y, Math.cos(a) * .15, { ry: a, rx: .35 }); } k.sph(.185, c, 0, .24, 0, { t: .5 }); if (o.cocarde) k.cyl(.045, .045, .02, '#f4f1ea', .19, .28, .11, { rx: 1.5, ry: 1.05 }); break;
    case 'bicorne': k.put(new T.CylinderGeometry(.3, .3, .1, 20, 1, false, -1.57, 3.14), c, 0, .235, 0, { rx: -1.57 }); k.sph(.18, c, 0, .22, -.01, { t: .5 }); k.cyl(.04, .04, .02, '#b3261e', .1, .36, .055, { rx: 1.57 }); k.cyl(.024, .024, .026, '#f4f1ea', .1, .36, .055, { rx: 1.57 }); break;
    case 'bonnet': k.sph(.2, c, 0, .185, -.02, { t: .55, rx: -.25 }); k.sph(.1, c, 0, .37, .05, { s: [1, .9, 1.2] }); if (o.cocarde) { k.cyl(.045, .045, .02, '#1d3f8c', .17, .24, .09, { rx: 1.57, ry: 1 }); k.cyl(.03, .03, .026, '#f4f1ea', .17, .24, .09, { rx: 1.57, ry: 1 }); k.cyl(.015, .015, .03, '#c8102e', .17, .24, .09, { rx: 1.57, ry: 1 }); } break;
    case 'shako': k.cyl(.21, .185, .27, c, 0, y, -.01, { n: 16 }); k.box(.26, .015, .12, '#15130f', 0, y, .19, { rx: .25 }); k.box(.12, .1, .02, c2, 0, y + .08, .2); k.cap(.035, .1, '#c8102e', 0, y + .36, .13); break;
    case 'haut': k.cyl(.27, .27, .02, c, 0, y, 0, { n: 20 }); k.cyl(.19, .18, .27, c, 0, y, 0, { n: 18 }); k.cyl(.184, .184, .04, c2, 0, y + .02, 0, { n: 18 }); break;
    case 'adrian': k.sph(.21, c, 0, .195, -.01, { t: .52, s: [1, .95, 1.06] }); k.cyl(.25, .25, .015, c, 0, .185, .005, { n: 18, s: 1 }); k.box(.03, .03, .32, c, 0, .385, -.01); k.sph(.03, c2, 0, .29, .2, { s: [1, 1, .5] }); break;
    case 'chechia': k.cyl(.17, .185, .17, c, 0, y - .01, -.02, { n: 16 }); k.cap(.014, .12, '#1d3f8c', 0, .35, -.17); break;
    case 'kepi': k.cyl(.17, .185, .15, c, 0, y, -.01, { n: 16 }); k.cyl(.188, .188, .04, c2, 0, y, -.01, { n: 16 }); k.box(.26, .015, .13, '#17130f', 0, y, .19, { rx: .3 }); break;
    case 'casque': k.sph(.225, c, 0, .185, -.005, { t: .54, s: [1, .98, 1.08] }); break;
    case 'infirmiere': k.sph(.205, c, 0, .175, -.02, { t: .55, rx: -.4 }); k.put(new T.CapsuleGeometry(.15, .2, 4, 12), c, 0, .02, -.1, { s: [1.15, 1, .5] }); k.box(.075, .025, .015, '#c8102e', 0, .28, .172, { rx: -.4 }); k.box(.025, .075, .015, '#c8102e', 0, .255, .177, { rx: -.4 }); break;
    case 'plumes': k.cyl(.19, .185, .05, c, 0, y, -.01, { n: 16 }); for (let i = -2; i <= 2; i++) k.sph(.07, i % 2 ? c2 : c, i * .07, .45 - Math.abs(i) * .04, -.03, { s: [.7, 2.2, .7], rz: -i * .3 }); break;
    case 'bandeau': k.cyl(.196, .19, .05, c, 0, .24, -.01, { n: 16, open: true }); break;
  }
}

export function makeHuman(opt) {
  const o = { ...PLAYER_DEFAULT, bag: false, ...opt }, b = lerp(.86, 1.28, (o.build - .7) / .6), fem = genre(o) === 'f', wide = Math.sqrt(b) * (fem ? .93 : 1.04); o.sexe = fem ? 'f' : 'm';
  const root = new T.Group(), hips = new T.Group(), torso = new T.Group(), head = new T.Group();
  const eyes = new T.Group(); hips.position.y = HP; root.add(hips); hips.add(torso); head.position.y = .395; torso.add(head); head.add(eyes); eyes.position.y = .135 * HS;
  const mk = (parent, S, fn, pre) => { const k = new Kit(3); k.jitter = 0; k.bucket = 'x'; k.fine = 1; if (STYLE.wool) { k.yarn = 'crochet'; k.tile = MAILLE; if (o.pnj) k.fine = 2; } k.stack = [new T.Matrix4().makeScale(...S)]; if (pre) k.stack[0].copy(pre); fn(k); const g = k.geometry('x'); if (!g) return; const m = new T.Mesh(g, STYLE.wool ? STYLE.mat('dbl') : skinMat); m.receiveShadow = !!STYLE.wool; /* identique partout : sinon three recalcule le programme du matériau à chaque personnage */ m.castShadow = parent !== eyes && !(STYLE.wool && (parent === head || parent === torso)); parent.add(m); };
  const c = o.topC, dk = shade(c, .74), sk = o.skin, short = o.top === 'tshirt' || o.sleeve === 'courte', bare = o.top === 'peau' || o.sleeve === 'nue';
  // Buste
  mk(torso, TS, k => {
    const knit = o.top === 'sweat' || o.top === 'peau' ? 'crochet' : 'jersey'; const p = [[.001, -.07], [.13 * b, -.06], [.16 * b, -.02], [.172 * b, .07], [.17 * b, .17], [.162 * wide, .29], [.146 * wide, .4], [.118 * wide, .49], [.08, .55], [.05, .6]];
    k.put(new T.LatheGeometry(p.map(q => new T.Vector2(q[0], q[1])), o.pnj ? 14 : 22), o.top === 'peau' ? sk : c, 0, 0, 0, { s: [1.12, 1, .78], ao: .22, y: knit });
    k.cyl(.052, .058, .1, sk, 0, .53, 0); for (const x of [-1, 1]) k.sph(.062 * wide, bare ? sk : c, x * .138 * wide, .425, 0, { s: [1, 1.25, .9] });
    const fz = .135 * wide;
    if (o.top === 'sweat') { k.tor(.095, .036, dk, 0, .525, -.035, { rx: 1.2 }); k.sph(.12, dk, 0, .46, -.13, { s: [1.05, 1, .55] }); k.sph(.1, dk, 0, .1, .098 * b, { s: [1.05, .8, .42] }); for (const x of [-1, 1]) k.cap(.009, .09, '#fffaf0', x * .035, .41, fz - .008, { rx: -.22, y: 'cordes' }); }
    if (o.top === 'veste') { k.sph(.1, '#fbf6ea', 0, .24, .066 * wide, { s: [.62, 2.3, .8] }); for (const x of [-1, 1]) { k.cap(.018, .2, dk, x * .064, .33, fz - .012, { rz: x * .2, rx: -.18 }); k.sph(.03, dk, x * .1 * b, .1, .108 * b, { s: [1.3, .45, .6] }); } k.tor(.08, .024, dk, 0, .545, -.01, { rx: 1.45 }); }
    if (o.top === 'chemise') { for (let i = 0; i < 4; i++) k.sph(.016, '#fffaf0', 0, .06 + i * .11, (.136 - Math.max(0, i - 1) * .009) * wide, { n: 8, s: [1, 1.5, .7] }); for (const x of [-1, 1]) k.box(.075, .035, .03, shade(c, 1.12), x * .045, .525, .068, { rz: x * -.45, rx: -.3 }); }
    if (o.top === 'tshirt') k.tor(.07, .012, dk, 0, .545, .005, { rx: 1.4 });
    if (o.top === 'robe') k.cyl(.147 * b, .15 * b, .04, dk, 0, .13, 0, { n: 16 });
    if (o.collar) { k.tor(.1, .035, o.collar, 0, .53, 0, { rx: 1.5 }); }
    if (o.jabot) k.sph(.06, '#f8f5ec', 0, .43, fz, { s: [1, 1.7, .6] });
    if (o.belt) k.cyl(.156 * b, .162 * b, .05, o.belt, 0, .01, 0, { n: 16 });
    if (o.sash) k.tor(.21 * wide, .024, o.sash, 0, .24, .005, { ry: 1.57, rx: 0, rz: 0, s: 1 });
    if (o.armor) { k.sph(.17, o.armor, 0, .3, .012, { s: [1.16 * wide, 1.35, .86 * wide] }); for (const x of [-1, 1]) for (let i = 0; i < 3; i++) k.sph(.1, o.armor, x * .195 * wide, .47 - i * .035, 0, { t: .5, rz: x * -.5 }); }
    if (o.buttons) for (let i = 0; i < 5; i++) for (const x of [-1, 1]) k.sph(.015, o.buttons, x * .055, .08 + i * .08, (.13 - i * .004) * wide, { n: 7, s: [1, 1.5, 1] });
    if (o.cloak) { k.put(new T.CylinderGeometry(.19, .36, 1.12, 16, 1, true, 1.7, 2.9), o.cloak, 0, -.04, -.02, { s: [1.05, 1, .8], y: 'jersey' }); k.put(new T.CylinderGeometry(.18, .35, 1.12, 16, 1, true, 1.7, 2.9).scale(-1, 1, 1), shade(o.cloak, .8), 0, -.04, -.02, { s: [1.05, 1, .8] }); k.tor(.13, .035, o.cloakTrim || shade(o.cloak, .8), 0, .5, -.01, { rx: 1.45 }); }
    if (o.medal) { k.box(.03, .05, .01, '#c8102e', .08, .33, .145 * wide); k.sph(.02, '#d9b13b', .08, .32, .148 * wide, { s: [1, 1, .4] }); }
    if (o.bag) { k.put(new T.CapsuleGeometry(.13, .18, 4, 12), o.accC, 0, .27, -.2, { s: [1.05, 1, .62], y: 'jersey' }); k.box(.17, .12, .05, shade(o.accC, .78), 0, .13, -.275); for (const x of [-1, 1]) k.tor(.15, .02, shade(o.accC, .78), x * .1 * wide, .33, 0, { ry: 1.57, s: 1, y: 'cordes' }); }
    if (o.quiver) k.cyl(.05, .04, .4, '#6b4427', .08, .12, -.17, { rz: .4 });
  });
  // Tête
  const HM = [HS, HS, HS], f = FACE[o.face] || FACE.ovale, lash = '#2a1c18';
  mk(head, HM, k => {
    k.sph(.17, sk, 0, .155, 0, { s: f, n: o.pnj ? 16 : 22, ao: .1 }); if (o.face === 'carre') k.sph(.13, sk, 0, .09, .015, { s: [1.14, .72, 1], n: o.pnj ? 14 : 20, ao: .1 }); else k.sph(.13, sk, 0, .1, .018, { s: [1.13 * f[0], .78, 1], n: 20, ao: .06 });
    for (const x of [-1, 1]) {
      k.sph(.036, sk, x * .166 * f[0], .135, -.008, { s: [.55, 1, .8] }); k.sph(.018, mixc(sk, '#d9583f', .3), x * .178 * f[0], .135, .002, { s: [.4, 1, .7], ao: 0 });
      k.sph(fem ? .028 : .023, mixc(sk, fem ? '#f2566a' : '#f0604d', fem ? .5 : .3), x * .106, .086, .118, { s: [1.05, .68, .35], ry: x * .75, ao: 0 });
      const bc = o.hair === 'chauve' ? '#4b382c' : shade(o.hairC, .85), zf = (X, Y) => .17 * f[2] * Math.sqrt(1 - (X / (.17 * f[0])) ** 2 - ((Y - .155) / .17) ** 2) + .002;
      // Sourcils : fins et arqués, ou épais et plus droits
      if (fem) k.fil([[.046, .2015], [.062, .2105], [.078, .2105], [.094, .201]].map(([X, Y]) => [x * X, Y, zf(X, Y)]), .0052, bc, { taper: [.8, 1], tip: .55, n: 5 }); else k.fil([[.042, .1975], [.062, .2035], [.082, .2035], [.099, .197]].map(([X, Y]) => [x * X, Y, zf(X, Y)]), .0098, bc, { tip: .7, n: 6 });
    }
    k.sph(.015, mixc(sk, '#e0705a', .22), 0, .108, .167, { s: [1.15, .85, .8] });
    if (STYLE.wool && (o.beard === 'barbe' || o.beard === 'longue')) barbe(k, o, f); else if (o.beard === 'barbe' || o.beard === 'longue') { k.sph(.152, o.hairC, 0, o.beard === 'longue' ? .05 : .078, .014, { s: [1.1, o.beard === 'longue' ? 1.05 : .82, 1.04], n: 20, ao: .2, y: 'bouclette' }); k.sph(.034, sk, 0, .074, .148, { s: [1.2, .55, .5] }); }
    k.tor(.022, fem ? .0066 : .0055, fem ? mixc(sk, '#b8283e', .8) : mixc(sk, '#5a1f1a', .72), 0, o.beard !== 'aucune' && !STYLE.wool ? .075 : .078, !STYLE.wool && (o.beard === 'barbe' || o.beard === 'longue') ? .166 : .157, { arc: Math.PI, rz: Math.PI, rx: .3, ao: 0, y: 'cordes' });
    if (o.beard !== 'aucune') for (const x of [-1, 1]) k.sph(.03, o.hairC, x * .027, .092, .16, { s: [1.3, .5, .6], rz: x * -.28, y: 'bouclette' });
    hair(k, o); hat(k, o);
    if (o.cap) { k.sph(.207, o.accC, 0, .2, -.014, { t: .5, rx: -.14 }); k.cyl(.13, .13, .016, shade(o.accC, .8), 0, .234, .185, { n: 16, rx: .1, s: 1 }); k.sph(.016, shade(o.accC, .8), 0, .407, -.035); }
    if (o.glasses) { for (const x of [-1, 1]) { k.tor(.047, .0065, '#1a1a1e', x * .07, .135, .17, { ry: x * .3 }); k.box(.008, .01, .15, '#1a1a1e', x * .155, .14, .07, { ry: x * -.25 }); } k.box(.034, .008, .008, '#1a1a1e', 0, .14, .183); }
    if (o.phones) { k.tor(.205, .016, '#24242a', 0, .16, -.01, { arc: Math.PI }); for (const x of [-1, 1]) { k.cyl(.058, .058, .045, '#24242a', x * .19 + (x < 0 ? -.02 : .0) + (x > 0 ? .02 : 0), .15, -.005, { rz: 1.57 }); k.cyl(.04, .04, .05, o.accC, x * .2 + (x > 0 ? .03 : -.02), .15, -.005, { rz: 1.57 }); } }
    if (o.earring) for (const x of [-1, 1]) k.sph(.016, '#ffcf4a', x * .178 * f[0], .092, .002, { y: 'bille' });
    if (o.noeud && !o.hat && !o.cap) { const h = { afro: .052, boucle: .024, rase: -.01, chauve: -.014 }[o.hair] || 0, r = .2 + h, n = [.41, .74, .53], c0 = n.map((v, i) => v * r + [0, .155, 0][i]); const ca = Math.cos(-.5), sa = Math.sin(-.5), W = (u, v, w) => [c0[0] + u * ca - v * sa, c0[1] + u * sa + v * ca, c0[2] + w];
      // Nœud en gros fil : deux boucles, deux pans et le lien du milieu
      for (const q of [-1, 1]) { k.sph(.03, shade(o.accC, .72), ...W(q * .043, .002, -.002), { s: [1.05, .72, .3], rz: -.5, y: 'crochet' }); k.fil([[.004, 0, .008], [.03, .028, .006], [.066, .036, 0], [.083, .012, -.004], [.078, -.018, -.004], [.05, -.024, 0], [.022, -.01, .006], [.004, 0, .008]].map(([u, v, w]) => W(q * u, v, w)), .0125, o.accC, { n: 6, seg: 18 }); k.fil([[0, 0, .006], [.018, -.03, .008], [.034, -.058, .006]].map(([u, v, w]) => W(q * u, v, w)), .0115, shade(o.accC, .9), { tip: .7 }); } k.sph(.019, shade(o.accC, .85), ...W(0, 0, .01), { s: [.85, 1.1, .8], rz: -.5, y: 'cordes' }); }
  });
  if (STYLE.wool) for (const [q, r2, y2, sy] of [[head, .34, .3, 1], [torso, .24, .15, 1.15]]) { const m = new T.Mesh(new T.SphereGeometry(r2, 10, 7).scale(1, sy, 1).translate(0, y2, 0), SHADE); m.castShadow = true; q.add(m); }
  // Grands yeux brillants, dans leur propre groupe pour pouvoir cligner
  mk(eyes, HM, k => {
    // Cils : un trait de laine sur la paupière et trois cils recourbés vers l'extérieur
    if (fem) for (const x of [-1, 1]) {
      const [A, B, z0] = STYLE.wool ? [.0305, .037, .152] : [.034, .044, .148], X = x * .07, cr = Math.cos(.4), sr = Math.sin(.4), E = (g, m, d) => { const u = Math.cos(g * Math.PI / 180) * A * m, v = Math.sin(g * Math.PI / 180) * B * m; return [X + x * (u * cr + d * sr), v, z0 - u * sr + d * cr]; }, L = (P, r, e) => k.fil(P, r, '#170c0a', { y: 'feutre', ao: 0, n: 5, ...e });
      L([4, 30, 60, 90, 120, 150].map(g => E(g, 1.03, .004)), .0052, { taper: [1, .9], tip: .5 });
      for (const [g, l] of [[8, .62], [34, .66], [60, .5]]) L([E(g, 1, .004), E(g + 1, 1 + l * .5, .010), E(g + 9, 1 + l, .016)], .0056, { tip: .3, seg: 7 });
    }
    const fonce = new T.Color(sk).getHSL({}).l < .15; if (STYLE.wool) { for (const x of [-1, 1]) { const X = x * .07, a = { ry: x * .4, ao: 0, n: 12, y: 'bille' }; if (fonce) k.sph(.0355, '#f1e4d2', X, -.0005, .1435, { ...a, s: [.97, 1.17, .55], y: 'feutre' }); k.sph(.031, '#1a0e0b', X, 0, .1465, { ...a, s: [.95, 1.16, .6] }); k.sph(.0235, mixc(o.eyes, '#1a0e0b', .15), X, -.0035, .1565, { ...a, s: [.92, 1.12, .42] }); k.sph(.016, '#0d0706', X, -.001, .1625, { ...a, s: [.95, 1.15, .36] }); k.sph(.0082, '#ffffff', X + .0085, .0135, .1665, { ...a, s: [1, 1.1, .5] }); k.sph(.0042, '#ffffff', X - .008, -.013, .166, { ...a, s: [1, 1, .5] }); } return; }
    for (const x of [-1, 1]) {
      const X = x * .068, a = { ry: x * .4, ao: 0, n: 12 };
      k.sph(.034, lash, X, .002, .1445, { ...a, s: [.98, 1.26, .42] }); k.sph(.031, '#ffffff', X, -.001, .1475, { ...a, s: [.96, 1.2, .42] });
      k.sph(.0265, o.eyes, X - x * .0015, 0, .152, { ...a, s: [.98, 1.22, .4] }); k.sph(.0165, '#140d0c', X - x * .001, 0, .1575, { ...a, s: [1, 1.25, .4] });
      k.sph(.0085, '#ffffff', X + .008, .013, .1615, { ...a, s: [1, 1.1, .5] }); k.sph(.0045, '#ffffff', X - .008, -.013, .1605, { ...a, s: [1, 1, .5] });
    }
  });
  // Bras
  const arms = [], legs = [];
  for (const x of [-1, 1]) {
    const A = new T.Group(), F = new T.Group(), ONE = [1, 1, 1]; A.position.set(x * .185 * wide, .285, 0); torso.add(A); F.position.y = -.125; A.add(F);
    const w = lerp(.94, 1.18, (b - .86) / .42), sl = bare ? sk : c;
    mk(A, ONE, k => { if (STYLE.wool && o.top !== 'sweat' && !bare) k.yarn = 'jersey'; k.cap(.06 * w, .07, sl, 0, -.055, 0, { ao: .06 }); k.sph(.057 * w, bare || short ? sk : c, 0, -.12, 0, { ao: 0 }); if (short) k.cyl(.062 * w, .07 * w, .035, dk, 0, -.115, 0, { n: 16 }); if (o.puff) k.sph(.095, c, 0, -.03, 0); });
    mk(F, ONE, k => { const s = bare || short; k.cap((s ? .05 : .055) * w, .055, s ? sk : c, 0, -.045, 0, { ao: .06, y: s || o.top === 'sweat' ? 'crochet' : 'jersey' }); if (!s) k.tor(.047 * w, .017, o.cuff || dk, 0, -.09, 0, { rx: 1.57 }); k.sph(.056, sk, 0, -.133, .004, { s: [.92, 1, .95], n: 16, ao: .05 }); k.sph(.023, sk, -x * .042, -.12, .028, { s: [.9, 1.25, .9] }); });
    if (x === (o.left ? -1 : 1) && o.prop) { const q = { lance: .82, crosse: .78, canne: .58, fusil: .78 }[o.prop] || .92, up = { lance: .24, crosse: .22 }[o.prop] || 0; mk(F, ONE, k => props(k, o), new T.Matrix4().makeTranslation(0, -.135 + up, 0).multiply(new T.Matrix4().makeScale(q, q, q)).multiply(new T.Matrix4().makeTranslation(0, .27, 0))); } arms.push([A, F]);
    const L = new T.Group(), S = new T.Group(); L.position.set(x * .092 * b, -.01, 0); hips.add(L); S.position.y = -.185; L.add(S);
    const bc = o.bottomC, bareLeg = ['jupe', 'short', 'pagne', 'robe', 'tunique'].includes(o.bottom), legC = o.legC || sk, lw = w * (bareLeg ? .84 : 1);
    mk(L, ONE, k => { const lc = bareLeg ? legC : bc; k.cap(.086 * lw, .08, lc, 0, -.075, 0, { ao: .05, y: bareLeg ? 'crochet' : 'jersey' }); if (o.bottom === 'short') k.cyl(.09 * w, .1 * w, .13, bc, 0, -.15, 0, { n: 18 }); });
    mk(S, ONE, k => { const bl = bareLeg ? legC : o.gaiter || (o.bottom === 'culotte' ? o.stockC || '#f1ede2' : bc); k.cap((o.bottom === 'jogging' ? .084 : .077) * lw, .06, bl, 0, -.055, 0, { ao: .05, y: bareLeg ? 'crochet' : 'jersey' }); if (o.bottom === 'jean') k.tor(.066 * w, .017, shade(bc, 1.35), 0, -.125, 0, { rx: 1.57 }); if (o.bottom === 'jogging') k.tor(.062 * w, .017, shade(bc, .7), 0, -.125, 0, { rx: 1.57 });
      const sc = o.shoeC; if (o.shoe === 'botte') k.cyl(.086 * w, .08, .14, sc, 0, -.19, 0, { n: 16 }); if (o.shoe === 'pieds') { k.sph(.068, sk, 0, -.19, .03, { s: [.95, .62, 1.45] }); } else { k.sph(.086, sc, 0, -.168, .032, { s: [.95, .74, 1.42], n: 18, ao: .1 }); k.sph(.09, o.shoe ? shade(sc, .5) : '#fffdf6', 0, -.206, .032, { s: [.96, .27, 1.44], n: 18, ao: 0 }); if (!o.shoe) { for (const q of [-1, 1]) k.sph(.024, o.accC, q * .073, -.168, .02, { s: [.45, .7, 1.7], ao: 0 }); for (let i = 0; i < 2; i++) k.cap(.007, .03, shade(sc, .68), 0, -.112 - i * .014, .058 + i * .03, { rz: 1.57, y: 'cordes' }); } } });
    legs.push([L, S]);
  }
  // Bas ample : jupe, robe, tunique
  mk(hips, [1.22, .5, 1.32], k => {
    k.sph(.152, o.bottom === 'peau' ? sk : (o.top === 'robe' ? c : o.bottomC), 0, .0, 0, { s: [1.05 * b, .95, .8 * b], n: 20 });
    const sk1 = (len, r, col) => k.put(new T.LatheGeometry([[.166 * b, .06], [.186 * b, -.06], [lerp(.19, r, .55) * b, -len * .5], [r * b, -len], [r * b - .02, -len]].reverse().map(q => new T.Vector2(...q)), o.pnj ? 18 : 26), col, 0, 0, 0, { s: [1.02, 1, .86], ao: .24, y: 'jersey' });
    if (o.top === 'robe') sk1(o.long || .46, o.flare || .27, c); else if (o.bottom === 'jupe') sk1(o.long || .4, o.flare || .26, o.bottomC); else if (o.bottom === 'tunique' || o.long) sk1(o.long || .34, o.flare || .23, o.skirtC || c); else if (o.bottom === 'pagne') sk1(.3, .2, o.bottomC);
    if (o.apron) k.put(new T.CylinderGeometry(.17, (o.flare || .27) + .02, (o.long || .5) - .06, 12, 1, true, -.6, 1.2), o.apron, 0, -(o.long || .5) / 2 + .02, .012, { s: [b, 1, .95 * b], y: 'jersey' });
    if (o.sword) k.beam([.2, .04, -.05], [.27, -.5, -.3], .014, '#8d8f96');
  });
  root.scale.set(o.height, o.height, o.height);
  const J = { hips, torso, head, arms, legs }; let ph = Math.random() * 6, blend = 0, nage = 0, blink = 1 + Math.random() * 3;
  return {
    group: root, J, opt: o,
    // speed en m/s ; mode : null | 'talk' | 'work' | 'wave' | 'air'
    update(dt, speed, t, mode, look = 0) {
      blend += ((speed > .15 ? Math.min(1, speed / 4.2) : 0) - blend) * Math.min(1, dt * 10); ph += dt * (speed > .1 ? 4.6 + speed * 1.75 : 0); blink -= dt; if (blink < -.13) blink = 1.6 + Math.random() * 3.4; eyes.scale.y = blink < 0 ? .12 : 1;
      const s = Math.sin(ph), k = blend, run = Math.max(0, (speed - 4.6) / 3);
      const loose = ['jupe'].includes(o.bottom) || o.long > .5 ? .62 : 1;
      legs.forEach(([L, S], i) => { const q = i ? s : -s, c2 = i ? Math.cos(ph) : -Math.cos(ph); L.rotation.x = -q * (.62 + run * .3) * k * loose; S.rotation.x = Math.max(0, -c2 * .5 + .35) * (1.25 + run * .6) * k * loose + .02; });
      arms.forEach(([A, F], i) => { const q = i ? -s : s; A.rotation.x = -q * (.55 + run * .4) * k + Math.sin(t * 1.6 + i) * .025; A.rotation.z = (i ? 1 : -1) * (.34 + .04 * Math.sin(t * 1.4) + k * .12); F.rotation.x = -(.18 + k * .45 + run * .8); });
      hips.position.y = HP + Math.abs(Math.cos(ph)) * .05 * k - .012 * k; hips.rotation.z = s * .055 * k; const br = Math.sin(t * 2.1) * .012 * (1 - k); torso.scale.set(1 - br * .5, 1 + br, 1 - br * .5); torso.rotation.set(.05 * k + run * .14, s * .12 * k, 0); head.rotation.z = -s * .05 * k + Math.sin(t * .7) * .018; head.rotation.y += (look - head.rotation.y) * Math.min(1, dt * 5); head.rotation.x = -.04 * k + Math.sin(t * .9) * .02;
      if (mode === 'talk') { const a = Math.sin(t * 3.2), c3 = Math.sin(t * 2.3 + 1); arms[1][0].rotation.x = -.45 - a * .2; arms[1][1].rotation.x = -1.1 - c3 * .3; if (!o.prop) { arms[0][0].rotation.x = -.3 + c3 * .16; arms[0][1].rotation.x = -.9 + a * .25; } head.rotation.x = Math.sin(t * 2.6) * .05; }
      if (mode === 'work') { const a = (Math.sin(t * 4.2) + 1) / 2; arms[1][0].rotation.x = -.6 - a * 1.2; arms[1][1].rotation.x = -.6 - a * .5; torso.rotation.x = .12 + (1 - a) * .1; }
      if (mode === 'wave') { arms[1][0].rotation.set(-.2, 0, 2.25); arms[1][1].rotation.set(0, 0, Math.sin(t * 8) * .4); }
      if (mode === 'hold') { arms[1][0].rotation.x = -.35; arms[1][1].rotation.x = -.95; }
      if (mode === 'air') { legs[0][0].rotation.x = -.7; legs[0][1].rotation.x = 1; legs[1][0].rotation.x = .25; legs[1][1].rotation.x = .5; arms[0][0].rotation.z = -1.35; arms[1][0].rotation.z = 1.35; }
      if (mode === 'nage' || nage > .01) { nage += ((mode === 'nage' ? 1 : 0) - nage) * Math.min(1, dt * 5); const n = nage, b = t * 3.4, av = Math.min(1, speed / 3), m = (v, w) => v + (w - v) * n; hips.rotation.x = n * (.22 + .72 * av); hips.position.y += n * .1 * av; head.rotation.x -= n * .55 * av; legs.forEach(([L, S], i) => { const q = Math.sin(b * 1.7 + i * Math.PI); L.rotation.x = m(L.rotation.x, .12 + q * .42); S.rotation.x = m(S.rotation.x, .3 + .3 * Math.sin(b * 1.7 + i * Math.PI - 1)); }); arms.forEach(([A, F], i) => { const q = .5 + .5 * Math.sin(b); A.rotation.x = m(A.rotation.x, -1.5 + q * 1.1); A.rotation.z = m(A.rotation.z, (i ? 1 : -1) * (.25 + q * 1.05)); F.rotation.x = m(F.rotation.x, -.25 - q * .5); }); } else if (nage) { nage = 0; hips.rotation.x = 0; }
    },
    dispose() { root.traverse(m => m.geometry && m.geometry.dispose()); },
  };
}

function props(k, o) {
  const y = -.27, w = '#7a5230', m = '#a9adb5';
  switch (o.prop) {
    case 'lance': k.cyl(.015, .015, 1.9, w, 0, -.95, .02, { n: 6, rx: 0 }); k.cone(.04, .18, m, 0, .95, .02, { n: 4 }); break;
    case 'marteau': k.cyl(.014, .014, .34, w, 0, y, -.02, { rx: 1.57, n: 6 }); k.box(.07, .07, .14, m, 0, y - .035, .3); break;
    case 'torche': k.cyl(.02, .015, .36, w, 0, y, 0, { rx: 1.2, n: 6 }); break;
    case 'livre': k.box(.17, .035, .22, '#7a2230', 0, y - .03, .1); k.box(.155, .03, .205, '#f3ead6', .005, y - .025, .105); break;
    case 'papier': k.box(.18, .006, .25, '#f5eeda', 0, y - .01, .11); break;
    case 'canne': k.cyl(.012, .012, .62, '#3a2415', 0, y - .6, .03, { n: 6 }); k.sph(.028, '#d9b13b', 0, y + .03, .03); break;
    case 'crosse': k.cyl(.016, .016, 1.75, '#c9a227', 0, -.86, .03, { n: 6 }); k.tor(.09, .016, '#c9a227', 0, .97, .1, { ry: 1.57, arc: 4.6, rz: 0 }); break;
    case 'glaive': k.beam([0, y, .02], [0, y + .06, .5], .022, '#c9ccd2'); k.box(.12, .02, .03, '#c9a227', 0, y, .06); break;
    case 'panier': k.cyl(.14, .1, .12, '#b3834a', 0, y - .22, .05, { n: 12 }); k.tor(.12, .01, '#8a6236', 0, y - .1, .05, { arc: Math.PI }); for (let i = 0; i < 5; i++) k.sph(.04, ['#b3261e', '#d98e2b', '#7a9a3a'][i % 3], Math.sin(i * 1.3) * .07, y - .1, .05 + Math.cos(i * 1.3) * .07); break;
    case 'fiole': k.sph(.05, '#b9f5d0', 0, y + .02, .06); k.cyl(.018, .018, .08, '#d9efe6', 0, y + .05, .06); break;
    case 'plan': k.cyl(.03, .03, .5, '#e9f0f5', 0, y, -.15, { rx: 1.57, n: 10 }); break;
    case 'fusil': k.beam([.02, -.5, .06], [.02, .55, .02], .02, w); k.beam([.02, .2, .035], [.02, .85, .0], .011, '#4b4e55'); break;
    case 'pinceau': k.cyl(.01, .012, .26, w, 0, y, 0, { rx: 1.3, n: 6 }); k.sph(.022, '#8c2f1b', 0, y + .07, .26); break;
    case 'silex': k.rock(.06, '#5b5a60', 0, y - .02, .04, { d: 0 }); break;
    case 'compas': for (const x of [-1, 1]) k.beam([0, y + .16, .06], [x * .08, y - .12, .06], .008, '#c9a227'); break;
  }
}

export function makeAnimal(kind) {
  const D = {
    renne: { c: '#8b6a4b', h: 1.05, l: 1.15, w: .3, leg: .55, neck: .5 }, mammouth: { c: '#6b442b', h: 2.9, l: 2.7, w: 1.05, leg: 1.1, neck: .1 }, cheval: { c: '#7a4a2a', h: 1.45, l: 1.45, w: .38, leg: .78, neck: .72 }, chien: { c: '#b38b5d', h: .5, l: .55, w: .14, leg: .28, neck: .16 }, cerf: { c: '#a0673a', h: 1.15, l: 1.2, w: .28, leg: .62, neck: .55 }, cochon: { c: '#e0a48f', h: .6, l: .8, w: .27, leg: .24, neck: .05 }, mouton: { c: '#eee5d2', h: .7, l: .75, w: .27, leg: .3, neck: .12 },
  }[kind]; if (kind !== 'mammouth') { D.leg *= .68; D.w *= 1.14; D.neck *= .8; D.l *= .88; } else { D.leg *= .8; D.l *= .92; } const root = new T.Group(), body = new T.Group(), head = new T.Group(); root.add(body);
  const mk = (p, fn) => { const k = new Kit(5); k.jitter = 0; k.bucket = 'x'; k.fine = 1; if (STYLE.wool) { k.yarn = kind === 'mouton' ? 'bouclette' : 'crochet'; k.tile = MAILLE; } fn(k); const m = new T.Mesh(k.geometry('x'), STYLE.wool ? STYLE.mat() : skinMat); m.receiveShadow = STYLE.wool; m.castShadow = true; p.add(m); };
  const dk = shade(D.c, .65), y = D.leg + D.w * .8;
  mk(body, k => {
    k.sph(D.w, D.c, 0, y, D.l * .28, { s: [1, 1.05, 1.15] }); k.sph(D.w * 1.02, D.c, 0, y, -D.l * .28, { s: [1, 1, 1.1] }); k.cap(D.w * .93, D.l * .5, D.c, 0, y, 0, { rx: 1.57 });
    if (kind === 'mammouth') { k.sph(1, D.c, 0, y + .55, .55, { s: [.8, .9, 1] }); for (let i = 0; i < 14; i++) k.cone(.24, 1, dk, (i % 2 ? .8 : -.8), y - .95, -1.3 + (i >> 1) * .43, { n: 5, rx: 3.14, s: 1 }); }
    if (kind === 'mouton') for (let i = 0; i < 12; i++) k.sph(.17, D.c, Math.sin(i * 2.1) * .2, y + .08 + Math.cos(i * 1.7) * .14, -.35 + i * .06);
    if (kind !== 'mammouth' && kind !== 'cochon') k.beam([0, y + D.w * .4, D.l * .42], [0, y + D.neck, D.l * .42 + D.neck * .62], D.w * .42, D.c, { round: 1, n: 8, r2: D.w * .3 });
    if (kind === 'cochon' && STYLE.wool) { const P = []; for (let i = 0; i < 16; i++) { const f = i / 15 * 9.5; P.push([Math.cos(f) * .04, y + .05 + Math.sin(f) * .04, -D.l * .5 - i * .009]); } k.fil(P, .017, dk, { raw: 1 }); } else k.beam([0, y + D.w * .3, -D.l * .55], [0, y - D.w * .9, -D.l * .72], D.w * .14, kind === 'cheval' ? '#2a1a12' : dk, { round: 1 }); if (kind === 'cheval') k.beam([0, y + .3, .5], [0, y + .78, .98], .07, '#2a1a12', { s: [.5, 1, 1] });
  });
  body.add(head); head.scale.setScalar(kind === 'mammouth' ? 1.14 : 1.42); head.position.set(0, y + D.neck + (kind === 'mammouth' ? .75 : 0), D.l * .42 + D.neck * .62 + (kind === 'mammouth' ? 1.05 : 0));
  mk(head, k => {
    if (kind === 'mammouth') { k.sph(.68, D.c, 0, 0, 0, { s: [.9, 1.15, .9] }); k.sph(.4, dk, 0, .72, -.1); let p = [0, -.2, .6]; for (let i = 0; i < 6; i++) { const q = [0, p[1] - .38, p[2] + .14 - i * .04]; k.beam(p, q, .2 - i * .022, D.c, { round: 1, n: 8 }); p = q; } for (const x of [-1, 1]) { let a = [x * .35, -.45, .5]; for (let i = 0; i < 6; i++) { const q = [a[0] + x * (.16 - i * .07), a[1] - .28 + i * .11, a[2] + .32]; k.beam(a, q, .1 - i * .013, '#f0e6cc', { round: 1, n: 8 }); a = q; } k.sph(.24, dk, x * .62, .1, -.05, { s: [.35, 1, .8] }); k.sph(.085, '#17110c', x * .45, .12, .46, { ao: 0 }); k.sph(.028, '#ffffff', x * .48, .16, .53, { ao: 0 }); } return; }
    const s = D.w; k.sph(s * .55, D.c, 0, 0, .02); if (kind === 'cochon') { k.sph(s * .3, mixc(D.c, '#ffffff', .12), 0, -s * .14, s * .52, { s: [1, .82, .8] }); for (const x of [-1, 1]) k.sph(s * .06, dk, x * s * .11, -s * .12, s * .74, { ao: 0 }); } else { k.beam([0, 0, 0], [0, -s * .55, s * 1.5], s * .4, D.c, { round: 1, n: 8, r2: s * .26 }); k.sph(s * .28, dk, 0, -s * .57, s * 1.52); }
    for (const x of [-1, 1]) { k.cone(s * .16, s * .55, D.c, x * s * .4, s * .3, -.02, { rz: -x * .4 }); k.sph(s * .15, '#17110c', x * s * .42, s * .1, s * .36, { ao: 0 }); k.sph(s * .05, '#ffffff', x * s * .5, s * .17, s * .47, { ao: 0 }); if (kind === 'renne' || kind === 'cerf') { const a = [x * .08, .12, -.02], b2 = [x * .26, .5, -.2], c2 = [x * .22, .85, .04]; k.beam(a, b2, .022, '#d8c39c', { round: 1 }); k.beam(b2, c2, .018, '#d8c39c', { round: 1 }); k.beam(b2, [x * .42, .72, -.24], .015, '#d8c39c', { round: 1 }); k.beam([x * .14, .26, -.08], [x * .13, .42, .2], .014, '#d8c39c', { round: 1 }); } }
    if (kind === 'chien') k.sph(.05, D.c, 0, .05, 0);
  });
  const legs = []; for (const [x, z] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const L = new T.Group(); L.position.set(x * D.w * .6, D.leg + D.w * .3, z * D.l * .36); body.add(L); mk(L, k => { const r = kind === 'mammouth' ? .33 : D.w * .24; k.cyl(r * 1.15, r * .8, D.leg + D.w * .3, D.c, 0, -(D.leg + D.w * .3), 0, { n: 8 }); k.cyl(r * .9, r, r * .7, dk, 0, -(D.leg + D.w * .3), 0, { n: 8 }); }); legs.push(L); }
  let ph = Math.random() * 6;
  return { group: root, update(dt, sp, t) { ph += dt * (sp * 2.6 / Math.max(.6, D.h)); const a = Math.min(1, sp) * .5; legs.forEach((L, i) => L.rotation.x = Math.sin(ph + (i === 0 || i === 3 ? 0 : Math.PI)) * a); head.rotation.x = sp > .1 ? Math.sin(ph) * .06 : Math.max(0, Math.sin(t * .35 + root.position.x)) * .7; } };
}
