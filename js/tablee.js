// La Grande Tablée : une porte par région, un plat à rapporter. Textes et décor.
// np[].don = ingrédient confié ; quiz = « vrai ou légende ? » ; recette = récompense à cuisiner pour de vrai.
import { T } from './kit.js';
import { TEXTES, MOTS_TEXTES } from './tablee-textes.js';
import { LIEUX2, LOOKS } from './tablee-lieux.js';
const PI = Math.PI;

const SAVOIE = {
  id: 'savoie', name: 'La Savoie', place: 'Un village des Aravis, en hiver', date: 'Le pays de la tartiflette', year: 2026, porte: 7,
  np: [
    { n: 'Lison', r: 'bergère et fromagère', hi: "Salut {p} ! Viens près de l'étable, il y fait moins froid. Tu cherches de quoi remplir la grande table ?", q: [
      ["Que font tes vaches en hiver ?", "Elles restent au chaud dans l'étable et mangent le foin coupé en été. Aux beaux jours, elles remonteront dans les alpages, tout là-haut."],
      ["D'où vient le nom du reblochon ?", "De « reblocher » : traire une deuxième fois. Autrefois, le propriétaire se faisait payer selon le lait du jour. Devant lui, les fermiers ne trayaient pas tout. Dès qu'il partait, ils recommençaient !"]],
      don: ["As-tu un ingrédient pour le banquet ?", "Bien sûr : un reblochon entier ! Il est fait avec du lait cru de vache. Sous sa croûte orangée, il est tout moelleux.", 'le reblochon'] },
    { n: 'Firmin', r: 'paysan', hi: "Oh, de la visite ! Attention où tu marches, {p}, la neige cache mes outils. Que puis-je faire pour toi ?", q: [
      ["Qu'est-ce qui pousse ici en hiver ?", "Dehors, rien : la terre dort sous la neige. J'ai récolté mes pommes de terre avant le froid. Je les garde à la cave, dans le noir, sinon elles germent."],
      ["Comment dit-on « pomme de terre » en savoyard ?", "On dit « tartifle » ! Tu entends d'où vient le mot tartiflette ? Pourtant, la pomme de terre est née très loin d'ici, en Amérique du Sud."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Un plein panier de pommes de terre ! Celles-ci ont la chair ferme : elles restent entières en cuisant. Les autres finiraient en purée.", 'les pommes de terre'] },
    { n: 'Jeanne', r: 'restauratrice', hi: "Bienvenue, {p} ! Tu as vu la taille de ce plat ? Il a fallu une échelle pour poser le reblochon.", q: [
      ["Comment prépares-tu la tartiflette ?", "Je fais dorer des oignons et des lardons. J'ajoute les pommes de terre, puis le reblochon coupé en deux, croûte vers le haut. Au four, il fond et coule partout !"],
      ["Que mangeait-on ici autrefois ?", "La péla ! Des pommes de terre, des oignons et du reblochon, dans une poêle à très long manche. D'ailleurs, « péla » veut dire « poêle » en savoyard."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Voici mes plus beaux oignons. Fais-les cuire tout doucement : ils deviennent presque sucrés.", 'les oignons'] }],
  quiz: { i: 2, attente: "Trouve aussi {manque}, puis reviens me voir : j'aurai une question pour toi !",
    q: "Tu as tout ! Alors, dernière épreuve. On raconte que la tartiflette est un plat vieux de plusieurs siècles. Vrai ou légende ?", vrai: false,
    bien: "Bien vu, c'est une légende !", presque: "Presque tout le monde le croit, mais c'est une légende !",
    expl: "La tartiflette n'a qu'une quarantaine d'années : elle date des années 1980. C'est la péla, son ancêtre, qui est ancienne. Ton plat rejoint la grande table, et voici sa recette !" },
  recette: { nom: 'La tartiflette', pour: 'Pour 4 personnes, environ 1 heure', ing: ['1 kg de pommes de terre à chair ferme', '1 reblochon', '2 oignons', '200 g de lardons (ou sans, c\'est bon aussi)', '1 cuillère à soupe d\'huile', 'Un peu de poivre'],
    pas: ["Lavez les pommes de terre et faites-les cuire 20 minutes dans l'eau bouillante. Laissez-les tiédir, épluchez-les et coupez-les en rondelles.", "Épluchez les oignons et coupez-les fin. Faites-les dorer doucement à la poêle, avec l'huile et les lardons.", "Mélangez les pommes de terre, les oignons et les lardons dans un plat à four. Poivrez. Pas besoin de sel !", "Coupez le reblochon en deux dans l'épaisseur, comme un sandwich. Posez les deux moitiés sur le dessus, croûte vers le haut.", "Enfournez environ 20 minutes à 200 °C, jusqu'à ce que le fromage fonde et dore."],
    toi: "Ta mission : mélanger, poivrer et poser le fromage.", note: "À préparer avec un adulte : il s'occupe du couteau, de l'eau bouillante, de la poêle et du four. Ce plat contient du lait." },
  mo: [
    { n: 'La tartiflette géante', d: 'Le plat de la Savoie', t: "Pommes de terre, oignons, lardons et reblochon : tout cuit ensemble au four. Le fromage fond, puis il dore. Celle-ci pourrait nourrir tout le village !", a: "Les stations de ski ont rendu ce plat célèbre. On le mange après une journée dans la neige, mais aussi à la maison ou à la cantine." },
    { n: 'La cave à reblochons', d: "L'affinage", t: "Un fromage tout frais n'est pas prêt. Il mûrit au moins deux semaines en cave, sur du bois d'épicéa. On le retourne et on lave sa croûte.", a: "Depuis 1958, le nom « reblochon » est protégé : ce fromage ne peut venir que de cette région. Une pastille verte veut dire qu'il est fait à la ferme, une rouge à la laiterie." },
    { n: 'Le mont Blanc', d: 'Le plus haut sommet des Alpes', t: "Là-bas, derrière le village, c'est le mont Blanc. Deux habitants de Chamonix, Jacques Balmat et Michel Paccard, l'ont gravi les premiers, en 1786.", a: "En 2026, il mesurait environ 4 807 mètres. Ce chiffre change à chaque mesure : son sommet est couvert d'une épaisse couche de neige et de glace." }],
  tr: ["Nice est à environ 260 kilomètres, tout au sud.", "Range ton bonnet : ici, il va faire chaud !", "Prochain plat : tout l'été dans une seule marmite."]
};
const X = TEXTES;
export const TABLEE = [X.paris, X.normandie, X.bretagne, X.sologne, X.alsace, X.bourgogne, SAVOIE, X.nice, X.marseille, X.castelnaudary, X.bayonne, X.guadeloupe, X.banquet];

export const MOTS_TABLEE = { ...MOTS_TEXTES, 'alpages|alpage': "les prés de haute montagne où les vaches passent l'été", 'étable': "le bâtiment où vivent les vaches", 'traire': "tirer le lait de la vache", 'lait cru': "du lait qui n'a pas été chauffé", 'germent': "elles font de petites pousses et deviennent mauvaises à manger", 'chair ferme': "l'intérieur de la pomme de terre reste solide", 'épicéa': "un grand arbre de montagne, cousin du sapin", 'laiterie': "l'endroit où l'on rassemble le lait de plusieurs fermes", 'gravi': "monté jusqu'au sommet" };

/* ---------- La Savoie ---------- */
function savoie(w) {
  const k = w.k; w.bound = 45; w.spawn = { x: 0, z: 31, yaw: PI }; w.prev = { x: 0, z: 40, ry: PI }; w.next = { x: 24, z: -20, ry: -.95 };
  const chalet = (n, x, z, ry, W, D) => w.hero(n, x, z, ry, () => { k.box(W, 5.6, D, '#b3764a', 0, 0, 0); k.roof?.(W + 2, 2.6, D + 2.6, '#ffffff', 0, 5.6, 0); w.solid(0, .75, W + .4, D + 1.7); w.solid(W / 2 + .8, -D / 2 + 1.8, 1.2, 2.8, 0, 1.6); });
  // Le plat géant
  w.hero('tartiflette', 0, -20, 0, () => { k.cyl(8, 6.6, 2.8, '#c9623c', 0, 1.6, 0, { n: 30 }); k.cyl(7.6, 7.6, .4, '#f6cf72', 0, 4.4, 0, { n: 30 }); w.solid(0, 0, 14.6, 11); w.solid(-8.6, 3, 3.4, 2.6, 0, 2); w.solid(5.3, 6.2, 1.1, 2.4, 0, 4); w.round(-7, 0, 3.2, 8); w.round(7, 0, 3.2, 8); });
  w.smoke(-3, 5.6, -20.5, 1.5, '#ffffff', 8, 11); w.smoke(3, 5.7, -19.5, 1.5, '#ffffff', 8, 11);
  // Le village
  chalet('chaletA', 19, 1, -PI / 2 + .1, 10, 7.5); chalet('chaletB', -22.5, -11, PI / 2 - .35, 8.4, 6.6); chalet('chaletC', 18, 18, -PI / 2 - .3, 7.6, 6.2); for (const [n, x, z, a, W, D] of [['chaletC', -17, -31, .5, 7.6, 6.2], ['chaletB', 13, -35, -.25, 8.4, 6.6]]) { w.pose(n, x, z, a, 1, { solo: 1 }); w.solid(x, z, W + 1, D + 2, a); }
  w.clair(() => w.panel(4.9, .86, 640, 112, (g, W, H) => { g.fillStyle = '#7a4a30'; g.fillRect(0, 0, W, H); g.fillStyle = '#ffe9b4'; g.font = '800 84px Alegreya,Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Chez Jeanne', W / 2, H / 2 + 6); }, 19 + Math.sin(-PI / 2 + .1) * 5.52, 3.3, 1 + Math.cos(-PI / 2 + .1) * 5.52, -PI / 2 + .1));
  for (const [x, y, z] of [[17.4, 10, -1.2], [-21.8, 9.4, -9], [16.8, 9, 16.4]]) w.smoke(x, y, z, .7, '#cfd4de', 7, 8);
  w.hero('etable', -20, 7, PI / 2, () => { k.box(9.6, 3.3, .3, '#9a623c', 0, 0, -3); w.solid(0, -.2, 9.8, 6.4); }); for (const [z, a] of [[4.6, .1], [7.1, -.08], [9.8, .05]]) w.pose('vache', -19, z, PI / 2 + a, 1.12, { cast: 1 });
  w.hero('cave', -14.5, 21.5, 2, () => { k.box(5.6, 3.5, .8, '#c6bcb0', 0, 0, .2); w.solid(0, -2.6, 8.4, 6); for (const s of [-1, 1]) w.solid(s * 3.55, 1.3, 2.4, 1.1, 0, 2.3); });
  // Objets
  const o = (n, x, z, ry, r, h = 1, s = 1) => { w.pose(n, x, z, ry, s, { cast: 1 }); r && w.round(x, z, r * s, h); };
  o('reblochon', -13.6, 3.4, 0, .6); o('reblochon', -13.9, 11.2, 1, .6); o('patates', -14.6, -8.2, .9, .9); o('patates', -16.2, -5.6, 1.3, .9); o('oignons', 10.6, -3.1, 0, .6); o('table', 11.6, 3.2, 1.45, 1.1, .9); o('table', 11.3, 7, 1.7, 1.1, .9);
  o('bonhommeN', 6.6, 24.5, -.7, .75, 2.4); o('luge', 8.6, 23.4, .6, .6, .5); o('skis', 13.4, -4.6, -1.2, .9, 2); o('skis', 13.2, 12.4, -1.5, .9, 2); o('pancarte', -8, 27, .5, .2, 2.5); o('luge', -11.6, -12.6, 2.2, .6, .5); w.barrel(12.9, 9.6); w.crate(-15.6, 13, .8);
  for (const [x, z] of [[-4.4, 13], [5, 13], [-5.2, 1], [6.4, -4.6], [-9.6, -8]]) w.lamp(x, z);
  // Le mont Blanc et les cabines
  w.pose('montblanc', -8, -138, 0, [1.25, 1.5, 1], { solo: 1, gy: -4 });
  const A = [37, 21, 26], B = [32, 11.9, -34], Z = [18, 22, -100], P = u => { const a = u < .42 ? A : B, b = u < .42 ? B : Z, t = u < .42 ? u / .42 : (u - .42) / .58, s = Math.sin(t * PI) * -.9; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + s, a[2] + (b[2] - a[2]) * t]; }; A[1] = 11.9;
  w.pose('pylone', 37, 26, .08, 1, { cast: 1 }); w.pose('pylone', 32, -34, .16, 1, { cast: 1 }); w.round(37, 26, 2, 12); w.round(32, -34, 2, 12);
  for (const s of [-2, 2]) { for (let i = 0; i < 16; i++) { const a = P(i / 16), b = P((i + 1) / 16); k.beam([a[0] + s, a[1] + .35, a[2]], [b[0] + s, b[1] + .35, b[2]], .035, '#5a5a64', { round: 1, n: 4 }); } for (let i = 0; i < 4; i++) { const g = w.mobile('cabine'); if (!g) break; w.group.add(g); w.ups.push((dt, t) => { const u = ((s > 0 ? t * .011 : -t * .011) + i / 4 + 9) % 1, p = P(u); g.position.set(p[0] + s, p[1] - 2.95, p[2]); g.rotation.z = Math.sin(t * 1.3 + i) * .03; }); } }
  // Forêt
  for (const [x, z, s] of [[-30, 20, 1.2], [-34, 12, 1], [-31, -1, 1.1], [-36, -8, 1.3], [-32, -22, 1.2], [-27, -34, 1], [-7, -38, 1.1], [3, -40, 1.3], [24, -36, 1], [-24, 30, 1.2], [-14, 36, 1], [-11, 33, .8], [12, 33, 1], [21, 30, 1.2], [29, 14, 1], [33, 6, 1.2], [31, -6, 1.1], [36, -14, 1.3], [-28, 16, .8], [-9, -31, .9], [28, 24, 1], [9, 38, 1.1], [30, -26, 1.1]]) w.tree('pin', x, z, s);
  w.walker([[4, 27, 2], [3, 16, 3], [-6, 18, 2], [-3, 28, 1]], 'chien', 1.6);
  // Habitants
  w.npc(0, -12, 6.2, 1.2, { sexe: 'f', skin: '#f0c6a2', hair: 'tresses', hairC: '#a8642c', top: 'sweat', topC: '#3f7a56', bottom: 'long', bottomC: '#5a4a3c', collar: '#fff2da', shoe: 'botte', shoeC: '#6b4a34', hat: 'bonnet', hatC: '#e8a93a' });
  w.npc(1, -13, -6.6, .9, { sexe: 'm', skin: '#e6b48e', hair: 'court', hairC: '#b9b4ac', beard: 'barbe', top: 'veste', topC: '#7a4a30', bottom: 'long', bottomC: '#4a5568', collar: '#d9b98a', hat: 'beret', hatC: '#2f3448', shoe: 'botte', shoeC: '#3a2a20', build: 1.14, prop: 'panier' }, 'hold');
  w.npc(2, 10.6, -1, -1.15, { sexe: 'f', skin: '#8a5a3a', hair: 'chignon', hairC: '#1d1310', top: 'robe', topC: '#c8403a', long: .74, apron: '#fff6e4', collar: '#fff2da', shoe: 'botte', shoeC: '#3a2418', hat: 'coiffe', hatC: '#fff2da', height: 1.02 });
  const g = (c, b, o = {}) => ({ skin: '#eec1a0', hair: 'court', hairC: '#6b4024', top: 'sweat', topC: c, collar: '#fff2da', bottom: 'long', bottomC: b, shoe: 'botte', shoeC: '#3a3448', ...o });
  w.extra(5.1, 23.6, .9, g('#3f8fc4', '#34507c', { sexe: 'm', height: .74 }), 'wave'); w.extra(7.6, 25.9, -2.6, g('#d9688a', '#5a4a8e', { sexe: 'f', height: .7, hair: 'queue', hairC: '#d9a94e' }), 'talk'); w.walker([[1, 8, 3], [8, 11, 4], [3, -8, 3], [-6, -4, 4]], g('#e8a93a', '#3a4458', { sexe: 'f', skin: '#c08457', hair: 'long', hairC: '#2a1a14' }), 1.2); w.walker([[12.8, -8, 5], [4, -9.5, 4], [9, 5, 4]], g('#7a4a8e', '#2f3448', { sexe: 'm', beard: 'moustache' }), 1.1);
  w.fall('neige', 260); w.birds(6, 24, '#3a3448');
  // À observer
  w.sight(0, 0, -10.4, [6, 8.6, -4.5], [-.3, 3.4, -20], 6); w.sight(1, -9.6, 19.2, [-5.6, 3.4, 16.6], [-14, 1.3, 21], 4.6); w.sight(2, -5.6, 24.4, [-5.4, 3.4, 27.5], [-7, 27, -138], 4.4);
  w.ground(G => { G.blob(220, ['#ffffff', '#e2eaf5', '#d6e0ef', '#f6f9fd'], .5, 1, 6, 68); const c = '#cfc8c8', e = '#e2e0e4'; G.path([[0, 48], [0, 30], [1, 16], [0, 2], [0, -11]], 4.6, c, e); G.path([[0, 9], [-6, 7], [-13, 6]], 3.2, c, e); G.path([[0, -2], [-7, -5], [-13, -7]], 3, c, e); G.path([[1, 3], [6, 1], [11, 0]], 3.6, c, e); G.path([[0, 27], [-3, 25], [-6, 24.4]], 2.4, c, e); G.path([[0, 18], [-5, 19], [-10, 19]], 2.8, c, e); G.path([[2, -7], [11, -12], [18, -16], [25, -21]], 3.4, c, e); G.disc(0, -9, 6, c); });
  w.tufts((x, z) => Math.abs(x) < 11 && z < -11 && z > -29);
}
export const LIEUX = { savoie, ...LIEUX2 };
export { LOOKS };
