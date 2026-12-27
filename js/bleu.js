// Le Grand Bleu : une porte par profondeur, une lueur à rapporter au phare. Textes et vocabulaire.
// Même forme que la Grande Tablée : np[].don = fil de lumière confié ; quiz = « vrai ou légende ? » ; recette = expérience à faire à la maison.
import { crepuscule } from './bleu-lieux.js';
import { LIEUX_BLEU2 } from './bleu-lieux2.js';
import { X, TR8, MOTS_TEXTES } from './bleu-textes.js';

const CREPUSCULE = {
  id: 'crepuscule', name: 'La zone crépusculaire', place: "Au sommet d'une montagne sous-marine", date: '600 mètres sous la surface', year: 2026, porte: 8, prof: 600, fils: ['#58ccff', '#ff6478', '#ffc850'],
  np: [
    { n: 'Pépite', r: 'poisson-lanterne', hi: "Oh, une lumière ! J'ai cru voir un autre poisson, {p}. Avance sans peur : ici, le noir est très calme.", q: [
      ["Pourquoi ton ventre brille-t-il ?", "Pour me cacher ! Vu d'en dessous, je ferais une ombre sur la faible lueur bleue qui descend du ciel. Alors j'allume mon ventre, juste assez, et mon ombre disparaît."],
      ["Restes-tu toujours ici ?", "Non ! Chaque nuit, je monte vers la surface pour manger du plancton. Au matin, je redescends me cacher. Nous sommes des milliards à faire ce voyage : c'est la plus grande migration du monde."]],
      don: ["As-tu un peu de lumière pour ma lanterne ?", "Prends ce fil bleu ! Tu me trouves très grande ? En vrai, je tiens dans ta main. C'est la laine qui me fait gonfler ! Maintenant, continue tout droit et garde les yeux bien ouverts…", 'le fil bleu'] },
    { n: 'Barnabé', r: 'calmar-fraise', hi: "Pardon, {p}, je te regarde de travers. C'est normal : mes deux yeux ne sont pas pareils !", q: [
      ["Pourquoi as-tu un grand œil et un petit ?", "Le grand regarde en haut. Il cherche des ombres sur le peu de lumière qui vient du ciel. Le petit regarde en bas : il guette les éclairs des animaux lumineux."],
      ["Pourquoi es-tu tout rouge ?", "Pour qu'on ne me voie pas ! La lumière rouge du soleil s'arrête près de la surface. Sans lampe, ici, le rouge paraît noir. Beaucoup d'animaux des profondeurs ont eu la même idée que moi."]],
      don: ["As-tu un peu de lumière pour ma lanterne ?", "Voilà un fil rouge, comme moi. Tu vois tous mes petits points brillants ? On dirait les graines d'une fraise. C'est pour ça qu'on m'appelle le calmar-fraise !", 'le fil rouge'] },
    { n: 'Inaya', r: 'pilote de sous-marin', sexe: 'f', hi: "Bienvenue à six cents mètres, {p} ! Je te parle par la radio : pas question d'ouvrir ma bulle ici.", q: [
      ["Pourquoi restes-tu dans ta bulle ?", "À cause de la pression ! Ici, l'eau appuie soixante fois plus fort que l'air chez toi. Ma bulle est en plastique transparent, très épais. Et elle est ronde : une boule résiste mieux qu'une boîte."],
      ["Qui est descendu ici en premier ?", "En 1934, William Beebe et Otis Barton ont atteint 923 mètres, près des Bermudes. Ils étaient serrés dans une boule d'acier, pendue à un câble ! Par le hublot, ils ont observé les animaux des profondeurs chez eux."]],
      don: ["As-tu un peu de lumière pour ma lanterne ?", "Un fil doré, comme mes phares ! Mais je les éteins souvent. C'est dans le noir qu'on voit le mieux les animaux lumineux.", 'le fil doré'] }],
  quiz: { i: 2, attente: "Trouve aussi {manque}, puis reviens me voir : j'aurai une question pour toi !",
    q: "Tes trois fils sont réunis ! Avant de les tresser, une question. On raconte qu'en pleine eau, la plupart des animaux fabriquent leur propre lumière. Vrai ou légende ?", vrai: true,
    bien: "Bravo, c'est vrai !", presque: "C'est difficile à croire, et pourtant c'est vrai !",
    expl: "Des scientifiques ont filmé plus de 350 000 animaux au large de la Californie. Environ trois sur quatre savent briller ! Regarde : tes fils se tressent tout seuls. Voici ta lueur, et une expérience à faire chez toi." },
  recette: { nom: 'Le calmar invisible', pour: 'Environ 20 minutes, dans une pièce bien noire', ing: ['Une lampe de poche', 'Une pochette en plastique bleu transparent', 'Une feuille noire', 'Du papier rouge et du papier blanc', 'Des ciseaux et de la colle', 'Un élastique'],
    pas: ["Découpez un calmar dans le papier rouge, et une étoile dans le papier blanc. Collez-les côte à côte sur la feuille noire.", "Fermez les volets et éteignez tout. Éclairez la feuille avec la lampe : on voit très bien le calmar et l'étoile.", "Pliez la pochette bleue en quatre. Fixez-la devant la lampe avec l'élastique.", "Éclairez encore. L'étoile devient bleue, et le calmar disparaît presque dans le noir !", "L'explication : le papier rouge ne renvoie que la lumière rouge. Dans une lumière bleue, il ne renvoie presque rien et paraît noir. C'est le secret de Barnabé."],
    toi: "Ta mission : dessiner le calmar, et trouver le moment où il disparaît.", note: "À faire avec un adulte, pour les ciseaux et l'élastique. N'éclaire jamais les yeux de quelqu'un. Si le calmar se voit encore, ajoute une épaisseur de plastique bleu." },
  mo: [
    { n: 'La grande méduse', d: 'La géante lumineuse', t: "Des éclairs bleus tournent au bord de son ombrelle. Cette géante est imaginaire. Mais elle ressemble à une vraie méduse rouge, l'atolla. Les plus grandes sont à peine plus larges qu'une main.", a: "Quand on l'attaque, l'atolla clignote comme une alarme. Les scientifiques pensent qu'elle appelle ainsi un chasseur plus gros, qui fera fuir son ennemi." },
    { n: 'Le siphonophore', d: 'La guirlande vivante', t: "On dirait un seul animal, très long. En fait, ils sont des centaines, attachés les uns aux autres ! Certains nagent, d'autres pêchent, d'autres digèrent pour tout le monde.", a: "Les plus longs siphonophores dépassent 40 mètres : plus qu'une baleine bleue ! Pourtant, ils sont à peine plus épais qu'un manche à balai." },
    { n: 'La forêt de coraux', d: 'Des coraux sans soleil', t: "Ces coraux n'ont pas besoin de soleil : ils attrapent la nourriture qui passe dans le courant. Approche-toi des coraux bambous, à rayures. Ils s'allument quand on les frôle !", a: "Certains coraux des profondeurs vivent plusieurs centaines d'années. Un filet qui racle le fond peut les casser en un instant. Dans l'Atlantique, l'Europe interdit ces filets au-delà de 800 mètres." }],
  tr: TR8
};
export const BLEU = [X.plage, X.posidonie, X.recif, X.algues, X.epave, X.banquise, X.large, CREPUSCULE, X.calmargeant, X.sources, X.abysses, X.fosse, X.phare];
// Une phrase d'arrivée pour les profondeurs où il faut lever la tête… ou tendre l'oreille
Object.assign(X.large, { mot: 'Lève la tête. Quelqu\'un d\'immense va passer…' }); Object.assign(X.fosse, { mot: 'Chut… Écoute. Ici, il n\'y a presque aucun bruit.' }); Object.assign(X.phare, { mot: 'Maé t\'attend sur la galerie, près de la lampe.' });
export const LIEUX_BLEU = { ...LIEUX_BLEU2, crepuscule };
export const MOTS_BLEU = { ...MOTS_TEXTES, 'plancton': "des animaux et des plantes minuscules, portés par le courant", 'migration': "un grand voyage que des animaux font ensemble", 'ombrelle': "le corps de la méduse, en forme de parapluie", 'pression': "la force de l'eau qui appuie de tous les côtés", 'hublot': "la petite fenêtre ronde d'un bateau ou d'un sous-marin", 'acier': "un métal très solide, fait avec du fer", 'guette': "il surveille en silence", 'Bermudes': "des îles de l'océan Atlantique", 'pleine eau': "loin du fond et loin du bord", 'au large': "en mer, loin de la côte", 'digèrent': "ils transforment la nourriture en énergie", 'lueur': "une petite lumière douce", 'tresser': "croiser des fils pour n'en faire qu'un", 'frôle': "on touche à peine" };
