// Tous les textes du jeu. {p} = prénom, {h} = haut porté, {x} = détail moderne remarqué.
// np = habitants, mo = lieux à observer, tr = « entre-temps » avant l'époque suivante.
export const ERAS = [
{
  id: 'prehistoire', name: 'La Préhistoire', place: 'Vallée de la Vézère, Lascaux', date: 'Il y a environ 20 000 ans', year: -18000,
  font: "'Finger Paint'", art: 'Peinture rupestre',
  np: [
    { n: 'Ona', r: 'peintre de la grotte', hi: "Approche, {p}, mais doucement : la flamme tremble. {x}… Est-ce une peau d'animal que je ne connais pas ?", q: [
      ["Comment fabriques-tu tes couleurs ?", "J'écrase des pierres : l'ocre donne le rouge et le jaune, le manganèse donne le noir. Je pose la couleur au doigt, au tampon, ou je la souffle sur la roche."],
      ["Comment vois-tu dans le noir ?", "Je brûle de la graisse dans une pierre creuse, avec une mèche de genévrier. Elle éclaire sans trop fumer. Quand la flamme bouge, les animaux ont l'air de courir."],
      ["Pourquoi peins-tu ces animaux ?", "Tu veux tout savoir, toi ! Je garde ce secret. Même dans très longtemps, les tiens chercheront encore la réponse."]] },
    { n: 'Arek', r: 'tailleur de silex', hi: "Oh ! Qui va là ? {h}, c'est ton ouvrage, {p} ? Assieds-toi près du feu, le vent est glacé.", q: [
      ["Que fais-tu avec cette pierre ?", "Je frappe le silex pour détacher de longues lames. Avec elles, on coupe la viande, on gratte les peaux et on taille le bois de renne."],
      ["Que chassez-vous ?", "Surtout le renne. Il nous donne tout : la viande, la peau, les tendons pour coudre, les bois pour nos sagaies. Pourtant, regarde bien la grotte : on ne l'y peint presque jamais !"],
      ["Vivez-vous dans la grotte ?", "Dans le noir et l'humidité ? Non ! On s'installe à l'entrée des abris ou sous des tentes, et on suit les troupeaux au fil des saisons."]] },
    { n: 'Mina', r: 'couturière et cueilleuse', hi: "Bonjour {p}. Tes coutures sont si petites… Montre-moi ! {x}, à quoi cela sert-il ?", q: [
      ["Avec quoi couds-tu ?", "Avec une aiguille en os percée d'un trou. C'est une invention précieuse : des habits bien cousus, et l'on survit à l'hiver."],
      ["Fait-il toujours aussi froid ?", "Oui. Il y a peu d'arbres et beaucoup d'herbe. Les anciens racontent que, très loin au nord, la glace recouvre tout."],
      ["Avez-vous des bijoux ?", "Bien sûr. Des coquillages venus de la mer, des dents de renard percées. On les échange avec d'autres groupes, parfois très lointains."]] }],
  mo: [
    { n: 'La grotte ornée', d: 'Vers 20 000 ans avant nous', t: "Près de 2 000 figures couvrent les parois de Lascaux, dont environ 600 animaux peints : chevaux, aurochs, cerfs, bisons. Le plus grand taureau dépasse 5 mètres de long.", a: "Découverte en 1940 par quatre adolescents, la grotte est fermée au public depuis 1963 pour la protéger. On visite aujourd'hui une copie, Lascaux IV, à Montignac." },
    { n: 'Le campement', d: 'Paléolithique supérieur', t: "Les humains sont alors nomades. Ils vivent en petits groupes, sous des tentes en peau. Autour du feu, on cuisine, on se chauffe et on taille les outils.", a: "À Pincevent, en Seine-et-Marne, des archéologues ont retrouvé des campements de chasseurs de rennes. Ils sont si bien conservés qu'on devine la place de chacun autour du feu." },
    { n: 'La steppe glaciaire', d: 'Dernière glaciation', t: "La France ressemble à une grande plaine froide. Rennes, chevaux et bisons y circulent en troupeaux ; le mammouth laineux y vit encore, protégé par sa toison épaisse.", a: "Le climat s'est réchauffé il y a environ 11 700 ans. La forêt a gagné du terrain et les mammouths ont disparu du continent." }],
  tr: ["Vers 6000 avant notre ère, on commence à cultiver la terre et à élever des animaux.", "Vers 4500 avant notre ère, des menhirs se dressent à Carnac.", "En 52 avant notre ère, Vercingétorix est vaincu par Jules César à Alésia."],
},
{
  id: 'gaule', name: 'La Gaule romaine', place: 'Nemausus, future Nîmes', date: 'Vers 100 après J.-C.', year: 100,
  font: "'Cinzel'", art: 'Mosaïque',
  np: [
    { n: 'Julia', r: 'marchande de vin et d\'huile', hi: "Salve, {p} ! {h}, voilà une tunique bien étrange. Tu viens de plus loin que Rome, non ?", q: [
      ["Que vends-tu dans ces amphores ?", "Du vin de la région, de l'huile d'Hispanie et du garum, une sauce de poisson fermenté. Cela sent fort, mais les Romains en mettent partout !"],
      ["Es-tu gauloise ou romaine ?", "Les deux ! Mes grands-parents parlaient gaulois. Moi, je parle latin au marché, je vais aux thermes, et je prie encore la déesse de la source."],
      ["Comment paie-t-on ici ?", "Avec des sesterces et des as. Notre ville a même frappé une monnaie célèbre : on y voit un crocodile enchaîné à un palmier. C'est resté l'emblème de Nîmes."]] },
    { n: 'Callidromus', r: 'gladiateur', hi: "Ave, {p}. {x} ? Cela ne te protégerait pas d'un coup de glaive, crois-moi.", q: [
      ["Combattez-vous jusqu'à la mort ?", "Pas toujours. Former un gladiateur coûte cher. Un arbitre surveille le combat, et le vaincu peut être épargné si la foule et l'organisateur le veulent."],
      ["As-tu choisi ce métier ?", "Beaucoup d'entre nous sont esclaves ou prisonniers. D'autres s'engagent pour l'argent et la gloire. Sous les acclamations, on n'oublie pas qu'on n'est pas libre."],
      ["Qui vient au spectacle ?", "Toute la ville. Les notables sont en bas, près du sable, et les plus pauvres tout en haut. Même assis, chacun reste à son rang."]] },
    { n: 'Lucius', r: 'ingénieur de l\'aqueduc', hi: "Tu tombes bien, {p} ! Cesse de regarder tes {s} et lève les yeux : voici un ouvrage fait pour durer.", q: [
      ["À quoi sert cet aqueduc ?", "Il apporte l'eau d'une source près d'Uzès jusqu'à la ville, sur 50 kilomètres. Sans lui, plus de fontaines, de thermes ni de jardins."],
      ["Comment l'eau avance-t-elle ?", "Par la seule pente ! Elle ne descend que d'une douzaine de mètres sur tout le trajet. Une erreur de calcul, et l'eau s'arrête."],
      ["Comment tiennent ces pierres ?", "Les grands blocs des arches du bas sont posés sans mortier. Certains pèsent plusieurs tonnes. C'est leur propre poids qui les serre."]] }],
  mo: [
    { n: 'Les arènes', d: 'Vers 100 après J.-C.', t: "Cet amphithéâtre de 133 mètres de long accueille environ 24 000 spectateurs. Ses galeries et ses escaliers permettent à la foule d'entrer et de sortir très vite.", a: "Les arènes de Nîmes sont parmi les mieux conservées du monde romain. On y donne toujours des spectacles et des concerts." },
    { n: 'La Maison carrée', d: 'Début du Ier siècle', t: "Ce temple rend hommage à Caius et Lucius César, deux petits-fils que l'empereur Auguste avait adoptés. Il se dresse sur le forum, la grande place de la ville.", a: "Elle est restée presque intacte parce qu'elle a toujours servi : église, écurie, archives, musée. Elle est inscrite au patrimoine mondial depuis 2023." },
    { n: 'Le pont du Gard', d: 'Vers 50 après J.-C.', t: "Avec ses trois étages d'arches et ses 49 mètres, c'est le plus haut pont-aqueduc romain connu. Le canal passe tout en haut. Il est ici rapproché de la ville pour ton voyage.", a: "Il se trouve à une vingtaine de kilomètres de Nîmes. On peut encore y lire des marques laissées par les tailleurs de pierre." }],
  tr: ["À partir du IIIe siècle, l'Empire romain s'affaiblit et des peuples venus de l'est s'installent en Gaule.", "En 451, l'armée d'Attila est repoussée en Champagne.", "En 476, le dernier empereur romain d'Occident est renversé."],
},
{
  id: 'francs', name: 'Le royaume des Francs', place: 'Reims', date: 'Vers l\'an 500', year: 500,
  font: "'Uncial Antiqua'", art: 'Orfèvrerie cloisonnée',
  np: [
    { n: 'Clovis', r: 'roi des Francs', hi: "Qui ose approcher sans épée ? {p}, dis-tu ? {h}… Mes orfèvres n'ont jamais rien vu de tel.", q: [
      ["Comment es-tu devenu si puissant ?", "J'ai hérité à quinze ans d'un petit royaume, autour de Tournai. Puis j'ai battu Syagrius, un chef romain, et d'autres peuples comme les Wisigoths. Aujourd'hui, presque toute la Gaule m'obéit."],
      ["Quelle est l'histoire du vase de Soissons ?", "Je voulais rendre un vase pris dans une église. Un guerrier l'a frappé de sa hache : chacun son butin ! Un an plus tard, je lui ai rendu son coup. C'est du moins ce que racontera l'évêque Grégoire de Tours."],
      ["Où est ta capitale ?", "À Paris. Je m'y suis installé vers 508, et c'est là que je veux être enterré."]] },
    { n: 'Clotilde', r: 'reine des Francs', hi: "Bienvenue, {p}. Tu dois avoir froid. {x}, est-ce un présent de ton pays ?", q: [
      ["Avez-vous convaincu Clovis de se faire baptiser ?", "Je lui en ai parlé longtemps. On raconte qu'il a prié mon Dieu au cœur d'une bataille qu'il croyait perdue, et qu'il l'a gagnée."],
      ["Pourquoi est-ce si important ?", "La plupart des habitants de la Gaule et leurs évêques sont catholiques. En partageant leur foi, le roi gagne leur soutien."],
      ["D'où venez-vous ?", "Du royaume des Burgondes, près du Rhône. Les mariages royaux servent aussi à se faire des alliés."]] },
    { n: 'Remi', r: 'évêque de Reims', hi: "La paix soit avec toi, {p}. Entre donc : l'eau du baptistère est froide, mais l'accueil est chaleureux.", q: [
      ["Que se passe-t-il ici ?", "Le jour de Noël, le roi reçoit le baptême. On dit que trois mille de ses guerriers l'ont suivi. Les savants de ton temps discutent encore de l'année exacte."],
      ["Que reste-t-il de Rome ?", "Beaucoup ! Le latin, les routes, les cités et les évêques. Les Francs gouvernent, mais ils s'appuient sur ce que Rome a laissé."],
      ["Pourquoi Reims deviendra-t-elle célèbre ?", "En souvenir de ce baptême, presque tous les rois de France viendront se faire sacrer dans notre cathédrale."]] }],
  mo: [
    { n: 'Le baptistère', d: 'Vers 496 à 508', t: "On y descend dans une cuve pour recevoir le baptême. Celui de Clovis rapproche le roi franc de l'Église et de la population gallo-romaine.", a: "Des vestiges du baptistère ont été retrouvés sous la cathédrale de Reims, où une dalle rappelle l'événement." },
    { n: 'La grande salle du roi', d: 'Époque mérovingienne', t: "Le roi réunit ses fidèles dans de vastes maisons de bois et de chaume. On y mange, on y partage le butin et on y rend la justice. Une loi écrite, la loi salique, fixe une amende pour chaque faute.", a: "Le bois a disparu, mais les tombes ont livré des bijoux d'or et de grenat. Ceux de Childéric, père de Clovis, ont été découverts à Tournai en 1653." },
    { n: 'La porte de Mars', d: 'IIIe siècle', t: "Cet arc romain est déjà vieux de trois siècles à l'époque de Clovis. Avec ses trois passages, il rappelle la grandeur de Durocortorum, le nom antique de Reims.", a: "Longue de 32 mètres, la porte de Mars est toujours debout, au nord du centre-ville." }],
  tr: ["En 732, Charles Martel arrête une armée arabo-berbère près de Poitiers.", "En 800, Charlemagne est couronné empereur à Rome.", "En 987, Hugues Capet devient roi : sa famille régnera pendant des siècles."],
},
{
  id: 'moyenage', name: 'Le Moyen Âge', place: 'Paris, au temps des cathédrales', date: 'Vers 1250', year: 1250,
  font: "'Grenze Gotisch'", art: 'Enluminure',
  np: [
    { n: 'Guillaume', r: 'tailleur de pierre', hi: "Holà, {p}, recule, une pierre va monter ! {h}, c'est ta tenue de compagnon ?", q: [
      ["Depuis quand construisez-vous Notre-Dame ?", "Depuis 1163. Mon grand-père y travaillait déjà. Il faudra encore presque un siècle pour tout terminer."],
      ["Comment tient-elle si haut ?", "Regarde ces grands arcs de pierre, dehors : les arcs-boutants. Ils soutiennent l'église de l'extérieur. Les murs portent moins de poids, alors on peut y ouvrir d'immenses vitraux."],
      ["Es-tu bien payé ?", "On me paie selon le travail fait. Je grave ma marque sur chaque bloc pour qu'on puisse compter. L'hiver, le chantier ralentit, car le gel abîme le mortier."]] },
    { n: 'Aélis', r: 'enlumineuse', hi: "Attention à mon or, {p}, un souffle et il s'envole ! {x}… Je le dessinerais bien dans une marge.", q: [
      ["Que peins-tu ?", "La première lettre d'un psautier. Je pose la feuille d'or, puis le bleu, tiré d'une pierre venue de très loin : le lapis-lazuli."],
      ["Qui achète tes livres ?", "Des nobles, des églises et des étudiants. L'université de Paris attire des jeunes de toute l'Europe, et ils parlent tous latin."],
      ["Combien de temps faut-il pour un livre ?", "Des mois, parfois des années. Il faut préparer la peau de mouton, copier chaque mot à la main, puis peindre. Un livre vaut une petite fortune."]] },
    { n: 'Louis IX', r: 'roi de France, futur Saint Louis', hi: "Approche sans crainte, {p}. Tes habits sont singuliers, mais je veux entendre chacun de mes sujets.", q: [
      ["Est-il vrai que vous rendez la justice sous un chêne ?", "À Vincennes, oui. Mon ami Joinville le racontera. J'aime que l'on puisse me parler directement."],
      ["Pourquoi avoir bâti la Sainte-Chapelle ?", "Pour abriter la couronne d'épines, que j'ai achetée à grand prix. Elle a coûté bien plus cher que la chapelle elle-même !"],
      ["Votre règne a-t-il des ombres ?", "Oui. J'ai mené des croisades qui ont fait beaucoup de morts. J'ai aussi fait brûler le Talmud, un livre sacré des Juifs, et je les ai forcés à porter un signe sur leurs vêtements. L'histoire ne doit pas l'oublier."]] }],
  mo: [
    { n: 'Notre-Dame de Paris', d: '1163 à 1345', t: "Vers 1250, les deux tours s'achèvent, à 69 mètres de haut. À l'époque, les statues de la façade sont peintes de couleurs vives : c'est un grand livre d'images pour les fidèles.", a: "Ravagée par un incendie le 15 avril 2019, la cathédrale a rouvert en décembre 2024 après cinq ans de travaux." },
    { n: 'La forteresse du Louvre', d: 'Vers 1190 à 1202', t: "Avant d'être un musée, le Louvre est un château fort. Philippe Auguste l'a fait construire pour défendre Paris. Au centre se dresse un donjon d'une trentaine de mètres.", a: "On peut marcher dans les anciens fossés du château, au sous-sol du musée du Louvre." },
    { n: 'Le marché', d: 'XIIIe siècle', t: "Drapiers, boulangers, forgerons : chaque métier a ses règles et souvent sa rue. Les maisons à pans de bois se serrent les unes contre les autres et Paris devient la plus grande ville d'Occident.", a: "Des noms de rues en gardent la trace : rue de la Ferronnerie, rue des Lombards, quai des Orfèvres." }],
  tr: ["En 1348, la peste noire arrive : elle tue au moins un tiers de la population.", "De 1337 à 1453, la guerre de Cent Ans oppose les rois de France et d'Angleterre. Jeanne d'Arc délivre Orléans en 1429.", "Vers 1450, Gutenberg met au point l'imprimerie en Europe."],
},
{
  id: 'renaissance', name: 'La Renaissance', place: 'Chambord, val de Loire', date: '1539', year: 1539,
  font: "'EB Garamond'", art: 'Fresque et perspective',
  np: [
    { n: 'François Ier', r: 'roi de France', hi: "Par ma foi, {p}, {h} ferait sensation à la cour ! Viens, admire mon Chambord.", q: [
      ["Habitez-vous ici ?", "Presque jamais ! Quelques semaines en tout, surtout pour chasser. Ce château est fait pour impressionner, même l'empereur Charles Quint."],
      ["Avez-vous connu Léonard de Vinci ?", "Je l'ai fait venir à Amboise en 1516. Il y est mort en 1519. Il a apporté avec lui un petit portrait souriant : La Joconde."],
      ["Quelle décision a marqué votre règne ?", "Cette année même, mon ordonnance de Villers-Cotterêts impose que la justice et l'administration écrivent en français, et non plus en latin."]] },
    { n: 'Marguerite', r: 'reine de Navarre et écrivaine', hi: "Quelle joie, {p}, un visage nouveau ! {x}… Voilà de quoi commencer un conte.", q: [
      ["Qu'écrivez-vous ?", "Des poèmes et des nouvelles. Mon recueil s'appellera L'Heptaméron. Des femmes et des hommes y débattent d'amour à égalité."],
      ["Qu'est-ce que l'humanisme ?", "L'idée que l'être humain peut grandir par le savoir. On relit les auteurs grecs et latins, on observe, on discute. Je protège plusieurs de ces penseurs, dont Rabelais."],
      ["Tout le monde pense-t-il librement ?", "Hélas non. Depuis 1534, on emprisonne et on brûle des protestants. J'aide ceux que je peux."]] },
    { n: 'Étienne', r: 'imprimeur', hi: "Entre, {p}, mais ne touche pas à l'encre avec {h} ! Je viens de tirer cent pages.", q: [
      ["Comment marche cette presse ?", "J'aligne les lettres de plomb, je les encre, je pose le papier et je tire la barre. En une journée, on imprime plus de mille feuilles."],
      ["Qu'est-ce que cela change ?", "Tout ! Un livre coûtait une fortune. À présent, les idées voyagent de ville en ville en quelques semaines."],
      ["Qui a dessiné ces lettres ?", "Claude Garamont, un graveur parisien. Ses caractères sont si clairs qu'on s'en servira sans doute longtemps. Tu les lis en ce moment, dans les titres de cette époque !"]] }],
  mo: [
    { n: 'Le château de Chambord', d: 'Chantier commencé en 1519', t: "Plus de 400 pièces et 282 cheminées : Chambord mêle les tours des châteaux français et les décors de la Renaissance italienne. Son toit ressemble à une petite ville.", a: "C'est le plus vaste château de la Loire. Son parc, clos par 32 kilomètres de mur, couvre la moitié de la surface de Paris." },
    { n: 'L\'escalier à double révolution', d: 'XVIe siècle', t: "Deux escaliers s'enroulent autour de la même colonne creuse. Deux personnes peuvent monter et descendre en s'apercevant, sans jamais se croiser. Le voici présenté en coupe, hors du château.", a: "L'idée vient peut-être de Léonard de Vinci, qui avait dessiné des escaliers de ce genre. Aucun document ne le prouve." },
    { n: 'L\'atelier d\'imprimerie', d: 'XVIe siècle', t: "Lyon et Paris comptent alors parmi les capitales européennes du livre. Les ouvriers y travaillent jusqu'à quatorze heures par jour.", a: "En 1539, les ouvriers imprimeurs de Lyon ont mené une des premières grandes grèves connues en France." }],
  tr: ["De 1562 à 1598, catholiques et protestants s'affrontent dans les guerres de Religion.", "En 1598, Henri IV signe l'édit de Nantes et ramène la paix.", "En 1643, Louis XIV devient roi. Il n'a pas encore cinq ans."],
},
{
  id: 'versailles', name: 'Le siècle de Louis XIV', place: 'Château de Versailles', date: '1685', year: 1685,
  font: "'IM Fell Double Pica'", art: 'Peinture baroque et dorures',
  np: [
    { n: 'Louis XIV', r: 'roi de France et de Navarre', hi: "On me dit que tu viens de l'avenir, {p}. {h} manque de rubans, mais je te pardonne.", q: [
      ["Pourquoi vivre à Versailles ?", "Enfant, j'ai vu Paris se soulever pendant la Fronde. Ici, depuis 1682, je garde la noblesse sous mes yeux. Pour obtenir une faveur, il faut se montrer."],
      ["Pourquoi vous appelle-t-on le Roi-Soleil ?", "J'ai choisi cet astre pour emblème : il éclaire et ordonne le monde. À quatorze ans, j'ai même dansé le rôle du Soleil dans un ballet."],
      ["Vos sujets sont-ils heureux ?", "Ma gloire coûte cher : les guerres et les impôts pèsent sur le peuple. Et cette année, j'annule l'édit de Nantes, qui protégeait les protestants. Près de 200 000 d'entre eux quitteront le royaume."]] },
    { n: 'André Le Nôtre', r: 'jardinier du roi', hi: "Marche dans les allées, {p}, pas sur les broderies de buis ! {x}, cela se cultive-t-il ?", q: [
      ["Comment dessinez-vous un jardin ?", "Je trompe l'œil ! Ce qui est loin paraît plus petit, alors j'agrandis les bassins et les allées du fond. Vu du château, tout semble parfaitement régulier."],
      ["Qui a creusé tout cela ?", "Des milliers d'ouvriers et de soldats. Il a fallu assécher des marais, déplacer des collines et apporter des arbres entiers. Certains hommes y ont laissé la vie."],
      ["Êtes-vous riche et célèbre ?", "Le roi a fait de moi un noble. Quand il m'a demandé quel blason je voulais, j'ai proposé trois escargots et un chou !"]] },
    { n: 'Claude', r: 'fontainier', hi: "Chut, {p} ! J'attends le signal. Si le roi arrive et que l'eau ne jaillit pas, je suis perdu.", q: [
      ["Quel signal attends-tu ?", "Un coup de sifflet ! Nous n'avons pas assez d'eau pour tout faire couler. On ouvre les fontaines devant le roi, et on les ferme dès qu'il est passé."],
      ["D'où vient l'eau ?", "Des étangs et de la Seine. La machine de Marly a quatorze roues géantes et plus de deux cents pompes. Elle fait un vacarme terrible."],
      ["Où dors-tu ?", "En ville, avec les autres. Versailles nourrit des milliers de gens : cuisiniers, porteurs, blanchisseuses. Les nobles eux-mêmes se battent pour une petite chambre sous les toits."]] }],
  mo: [
    { n: 'Le château de Versailles', d: 'Résidence royale dès 1682', t: "D'abord simple pavillon de chasse de Louis XIII, il devient le centre du pouvoir. Plusieurs milliers de personnes y vivent et y travaillent, du prince au garçon de cuisine.", a: "C'est l'un des monuments les plus visités de France, inscrit au patrimoine mondial depuis 1979." },
    { n: 'La galerie des Glaces', d: '1678 à 1684', t: "Longue de 73 mètres, elle compte 357 miroirs face aux jardins. À l'époque, un grand miroir est un luxe rare : c'est une démonstration du savoir-faire français. En voici une travée, en coupe.", a: "Le traité de Versailles, qui met fin à la guerre avec l'Allemagne, y a été signé le 28 juin 1919." },
    { n: 'Le bassin d\'Apollon', d: '1668 à 1671', t: "Le dieu du soleil sort de l'eau sur son char pour commencer sa course. Le message est clair : Apollon, c'est le roi. Le groupe en plomb doré est l'œuvre de Jean-Baptiste Tuby.", a: "Lors des Grandes Eaux, les fontaines jouent encore, avec en grande partie leurs tuyaux d'origine." }],
  tr: ["À partir de 1751, Diderot et d'Alembert publient l'Encyclopédie, qui rassemble les savoirs de leur temps.", "Au XVIIIe siècle, des ports français s'enrichissent grâce à l'esclavage : plus d'un million d'Africains sont emmenés de force vers les colonies.", "En 1788 et 1789, l'État est ruiné, les récoltes sont mauvaises et le pain devient hors de prix."],
},
{
  id: 'revolution', name: 'La Révolution', place: 'Paris, faubourg Saint-Antoine', date: 'Été 1789', year: 1789,
  font: "'Libre Caslon Display'", art: 'Gravure de presse',
  np: [
    { n: 'Camille Desmoulins', r: 'journaliste', hi: "Citoyens, écoutez ! Ah, {p}, tu arrives au bon moment. {h}, c'est la mode en Amérique ?", q: [
      ["Que s'est-il passé ici ?", "Le 12 juillet, je suis monté sur une table au Palais-Royal pour appeler le peuple aux armes. Deux jours plus tard, la Bastille tombait."],
      ["Pourquoi attaquer la Bastille ?", "Pour la poudre ! Nous avions des fusils, mais rien pour les charger. Et cette prison était le symbole du pouvoir sans limite du roi."],
      ["Qu'espères-tu ?", "La liberté de parler et d'écrire. Mais une révolution peut se retourner contre ceux qui l'ont commencée. Je serai exécuté en 1794, pendant la Terreur."]] },
    { n: 'Olympe de Gouges', r: 'autrice engagée', hi: "Enfin quelqu'un qui écoute ! Bonjour, {p}. {x}, je le mettrai dans ma prochaine pièce.", q: [
      ["Que défendez-vous ?", "J'ai écrit une pièce contre l'esclavage, et les colons veulent la faire interdire. Je colle aussi des affiches avec mes idées sur les murs de Paris."],
      ["Et les droits des femmes ?", "On proclame les droits de l'homme, mais où sont les femmes ? En 1791, j'écrirai une Déclaration des droits de la femme et de la citoyenne."],
      ["Est-ce dangereux d'écrire ?", "Oui. Je serai guillotinée en 1793 pour mes écrits politiques. Si l'on peut condamner une femme pour ses idées, alors on doit aussi lui laisser le droit de les défendre."]] },
    { n: 'Jeanne', r: 'marchande des Halles', hi: "Du poisson, {p} ? Non ? Avec {h}, tu dois avoir de quoi payer, pourtant !", q: [
      ["Pourquoi les gens sont-ils en colère ?", "Le pain ! En juillet, il a pris presque toute la paie d'un ouvrier. Et ce sont les pauvres qui paient le plus d'impôts."],
      ["Qu'est-ce que le tiers état ?", "Nous tous : paysans, artisans, avocats… presque toute la population. En face, le clergé et la noblesse gardent leurs privilèges."],
      ["Que vas-tu faire ?", "Si rien ne change, nous irons chercher le roi. En octobre, des milliers de femmes marcheront jusqu'à Versailles et le ramèneront à Paris."]] }],
  mo: [
    { n: 'La Bastille', d: 'Prise le 14 juillet 1789', t: "Cette forteresse du XIVe siècle, avec ses huit tours de 24 mètres, sert de prison. Le jour de l'assaut, elle n'enferme plus que sept prisonniers, mais sa chute résonne dans toute l'Europe.", a: "Démolie dès l'été 1789, elle a laissé son nom à une place. Le tracé de ses tours est marqué au sol. Le 14 juillet est la fête nationale depuis 1880." },
    { n: 'La Déclaration des droits de l\'homme', d: '26 août 1789', t: "L'Assemblée vote un texte de 17 articles. Le premier affirme que les hommes naissent et demeurent libres et égaux en droits. Avant, tout dépendait de la famille où l'on naissait.", a: "Elle fait toujours partie de la Constitution française et a inspiré la Déclaration universelle de 1948." },
    { n: 'La boulangerie', d: 'La crise du pain', t: "Un Parisien mange alors jusqu'à un kilo de pain par jour. Après la mauvaise récolte de 1788, les prix atteignent leur sommet autour du 14 juillet et les files s'allongent dès l'aube.", a: "La baguette, elle, n'apparaîtra qu'au début du XXe siècle. Son savoir-faire est inscrit au patrimoine de l'Unesco depuis 2022." }],
  tr: ["En 1792, la République est proclamée. Louis XVI est exécuté en janvier 1793.", "En 1794, l'esclavage est aboli. Bonaparte le rétablira en 1802.", "En 1799, le général Bonaparte prend le pouvoir. Il devient empereur en 1804."],
},
{
  id: 'empire', name: 'L\'Empire de Napoléon', place: 'Paris, barrière de l\'Étoile', date: '1810', year: 1810,
  font: "'Bodoni Moda'", art: 'Peinture néoclassique',
  np: [
    { n: 'Napoléon Ier', r: 'empereur des Français', hi: "Ton nom ? {p}. Ton régiment ? Aucun ? {h}… Mes tailleurs doivent voir cela.", q: [
      ["Que restera-t-il de votre règne ?", "Le Code civil de 1804, les lycées, les préfets, la Banque de France. Mes batailles passeront ; ces institutions resteront."],
      ["Pourquoi tant de guerres ?", "L'Europe des rois ne m'accepte pas, et je n'accepte pas de céder. Près d'un million de soldats français y laisseront la vie."],
      ["Étiez-vous vraiment petit ?", "Environ 1 mètre 69, dans la moyenne de mon temps ! Les caricaturistes anglais ont fait le reste."]] },
    { n: 'Baptiste', r: 'grognard de la Vieille Garde', hi: "Halte ! Ah, une tête de civil. {x}, {p}, ça ne tiendrait pas une nuit au bivouac.", q: [
      ["Pourquoi t'appelle-t-on grognard ?", "Parce qu'on grogne ! Contre la pluie, la soupe et les marches. Mais on avance toujours. L'Empereur nous pince l'oreille quand il est content."],
      ["Où t'es-tu battu ?", "À Austerlitz, le 2 décembre 1805. Le brouillard s'est levé, le soleil est apparu, et on a pris le plateau. Je pense aussi aux copains restés là-bas."],
      ["Comment devient-on soldat ?", "Par la conscription. On tire un numéro au sort : si tu es mal tombé, tu pars. Les riches, eux, peuvent payer un remplaçant."]] },
    { n: 'Catherine', r: 'cantinière', hi: "Tu as l'air d'avoir faim, {p}. Un bol de soupe ? Pose {x2} et viens te réchauffer.", q: [
      ["Que fais-tu dans l'armée ?", "Je suis le régiment avec ma charrette. Je vends l'eau-de-vie et le tabac, je lave le linge, je soigne les blessés."],
      ["Le Code civil est-il juste ?", "Tous les hommes sont égaux devant la loi, c'est vrai. Mais la femme mariée, elle, doit obéissance à son mari. Il faudra plus d'un siècle pour changer cela."],
      ["Pourquoi décore-t-on l'arc ?", "Pour le mariage de l'Empereur avec Marie-Louise d'Autriche, en avril. Il s'est séparé de Joséphine, qui ne lui donnait pas d'héritier."]] }],
  mo: [
    { n: 'L\'arc de triomphe', d: 'Commandé en 1806', t: "En 1810, le monument sort à peine de terre. Pour le mariage impérial, on dresse donc une fausse version grandeur nature, en charpente et toile peinte !", a: "Le véritable arc ne sera achevé qu'en 1836. Depuis 1920, il abrite la tombe du Soldat inconnu." },
    { n: 'La colonne Vendôme', d: 'Inaugurée en août 1810', t: "Haute de 44 mètres, elle imite la colonne Trajane de Rome. Une frise de bronze s'enroule autour d'elle et raconte la campagne de 1805, avec le métal des canons pris à l'ennemi.", a: "Renversée pendant la Commune de Paris en 1871, elle a été relevée quelques années plus tard." },
    { n: 'Le bivouac', d: 'La Grande Armée', t: "Les soldats marchent souvent 30 kilomètres par jour, avec plus de 20 kilos sur le dos. Le soir, ils dorment à la belle étoile ou sous des abris de fortune, autour des feux.", a: "En 1812, plus de 500 000 hommes de toute l'Europe entreront en Russie. Moins d'un sur cinq en reviendra." }],
  tr: ["En 1815, Napoléon est vaincu à Waterloo. Les rois reviennent, puis des révolutions éclatent en 1830 et en 1848.", "En 1848, l'esclavage est définitivement aboli dans les colonies françaises.", "En 1870, la République est de retour. Vers 1881, l'école devient gratuite, puis obligatoire."],
},
{
  id: 'belleepoque', name: 'La Belle Époque', place: 'Paris, l\'Exposition universelle', date: '1900', year: 1900,
  font: "'Elsie Swash Caps'", art: 'Affiche Art nouveau',
  np: [
    { n: 'Gustave Eiffel', r: 'ingénieur', hi: "Bonjour, {p} ! {x}, est-ce une invention de l'Exposition ? Je connais pourtant tous les pavillons.", q: [
      ["Comment a-t-on construit la tour ?", "En deux ans, deux mois et cinq jours. 18 038 pièces de fer et 2,5 millions de rivets. Chaque pièce était dessinée au dixième de millimètre."],
      ["Tout le monde l'aimait-il ?", "Oh non ! Des artistes ont protesté contre cette « odieuse colonne de tôle boulonnée ». Aujourd'hui, ils font la queue pour y monter."],
      ["Va-t-elle rester ?", "Elle devait être démontée au bout de vingt ans. Je la rends utile avec la météo et la télégraphie sans fil. Je crois bien que la radio la sauvera."]] },
    { n: 'Marie Curie', r: 'physicienne et chimiste', hi: "Bonjour, {p}. Excusez ma blouse, je sors du laboratoire. {h}, quelle étoffe curieuse !", q: [
      ["Sur quoi travaillez-vous ?", "Avec mon mari Pierre, j'ai découvert deux éléments en 1898 : le polonium et le radium. Je dois traiter des tonnes de minerai pour en obtenir une pincée."],
      ["Est-ce difficile d'être une femme savante ?", "En Pologne, l'université m'était fermée. À Paris, j'ai pu étudier. Je serai la première femme prix Nobel, en 1903, et la première à enseigner à la Sorbonne."],
      ["Le radium est-il dangereux ?", "Il brille si joliment la nuit… Nous ignorons encore qu'il nous rend malades. Mes carnets resteront radioactifs pendant des siècles."]] },
    { n: 'Louise', r: 'danseuse de cancan', hi: "Eh bien, {p}, on ne danse pas ? {h} et ces {s}, voilà qui ferait rire tout Montmartre !", q: [
      ["C'est quoi, le Moulin Rouge ?", "Le bal le plus gai de Paris, ouvert en 1889. Bourgeois, artistes et ouvriers s'y mélangent. Monsieur de Toulouse-Lautrec en dessine les affiches."],
      ["La vie est-elle belle pour tous ?", "Belle Époque, on l'appellera ainsi plus tard, après la guerre ! Ma sœur travaille onze heures par jour à l'usine, et des enfants aussi."],
      ["Qu'as-tu vu à l'Exposition ?", "Un trottoir roulant, un palais tout en ampoules électriques et des images qui bougent sur un écran géant. C'est le cinématographe des frères Lumière !"]] }],
  mo: [
    { n: 'La tour Eiffel', d: '1887 à 1889', t: "Construite pour l'Exposition universelle de 1889, elle mesure alors 312 mètres avec son drapeau. Elle reste le plus haut monument du monde jusqu'en 1930.", a: "Avec ses antennes, elle atteint maintenant 330 mètres. Environ six millions de personnes la visitent chaque année." },
    { n: 'La station de métro', d: '19 juillet 1900', t: "La première ligne relie la porte de Vincennes à la porte Maillot. Hector Guimard dessine des entrées en fonte aux formes de plantes : c'est l'Art nouveau.", a: "Plus de 80 entrées de Guimard existent encore à Paris. Elles sont protégées comme monuments historiques." },
    { n: 'Le Moulin Rouge', d: 'Ouvert en 1889', t: "Ce cabaret, au pied de Montmartre, est célèbre pour son cancan, ses ailes rouges et ses lumières électriques. Le quartier attire peintres et poètes, car les loyers y sont bas.", a: "Le Moulin Rouge donne encore deux spectacles chaque soir. Ses ailes, tombées en avril 2024, ont été remises en place deux mois plus tard." }],
  tr: ["En 1905, la loi sépare les Églises et l'État.", "Le 28 juin 1914, l'archiduc François-Ferdinand est assassiné à Sarajevo.", "En août 1914, la mobilisation générale est affichée dans toutes les communes de France."],
},
{
  id: 'verdun', name: 'La Grande Guerre', place: 'Verdun', date: 'Automne 1916', year: 1916,
  font: "'Special Elite'", art: 'Photographie autochrome',
  np: [
    { n: 'Émile', r: 'poilu, 24 ans', hi: "Baisse la tête, {p} ! {h} se voit de loin. Tiens, reste derrière les sacs de sable.", q: [
      ["À quoi ressemblent tes journées ?", "À de l'attente, surtout. La boue, les rats, les poux, le froid. On guette, on creuse, on écrit. Et puis les obus tombent, et on ne pense plus à rien."],
      ["À qui écris-tu ?", "À ma femme, Lucie. Elle fait tourner la ferme toute seule. Je ne lui dis pas tout. De toute façon, la censure lit les lettres."],
      ["Pourquoi vous appelle-t-on les poilus ?", "Parce qu'on n'a guère le temps de se raser ! Mais le mot est plus ancien : un poilu, c'est quelqu'un de courageux."]] },
    { n: 'Madeleine', r: 'infirmière', hi: "Vous n'avez rien, {p} ? Tant mieux. Posez {x2} et tenez-moi cette lampe, voulez-vous ?", q: [
      ["Quelle est cette voiture ?", "Une « petite Curie » : un appareil à rayons X sur roues. Marie Curie et sa fille Irène en ont équipé l'armée. On voit où sont les éclats d'obus avant d'opérer."],
      ["Que soignez-vous ?", "Des blessures d'obus, surtout, et le gaz. Il y a aussi des hommes sans aucune plaie, qui tremblent et ne parlent plus."],
      ["Que font les femmes à l'arrière ?", "Elles labourent, conduisent les tramways et fabriquent des obus. On les appelle les munitionnettes. Après cela, qui osera dire qu'elles ne peuvent pas voter ? Il faudra pourtant attendre 1944."]] },
    { n: 'Moussa', r: 'tirailleur sénégalais', hi: "Tu es bien loin de chez toi, {p}. Moi aussi. {x}, ça tient chaud, au moins ?", q: [
      ["D'où viens-tu ?", "D'un village près de Kayes, dans l'actuel Mali. On nous appelle tous Sénégalais, mais nous venons de toute l'Afrique de l'Ouest."],
      ["As-tu choisi de venir ?", "Certains sont volontaires. Beaucoup ont été recrutés de force, et des villages se sont révoltés. Environ 200 000 d'entre nous seront enrôlés."],
      ["Que s'est-il passé au fort ?", "Le 24 octobre, dans le brouillard, nous avons repris Douaumont avec le régiment colonial du Maroc. J'espère qu'on s'en souviendra."]] }],
  mo: [
    { n: 'La tranchée', d: 'Guerre de position', t: "De la mer du Nord à la Suisse, le front s'étire sur environ 700 kilomètres. Les soldats y vivent en première ligne plusieurs jours de suite, avant d'être relevés.", a: "Autour de Verdun, neuf villages détruits n'ont jamais été reconstruits. Ils sont « morts pour la France » et ont toujours un maire." },
    { n: 'Le fort de Douaumont', d: '21 février au 18 décembre 1916', t: "Les Allemands prennent ce fort en février, les Français le reprennent en octobre. En dix mois, la bataille de Verdun fait environ 300 000 morts et disparus dans les deux camps.", a: "À côté, l'ossuaire de Douaumont abrite les restes de 130 000 soldats inconnus, français et allemands. En 1984, François Mitterrand et Helmut Kohl s'y sont tenus par la main." },
    { n: 'La Voie sacrée', d: 'Route de Bar-le-Duc à Verdun', t: "Cette petite route ravitaille toute la bataille. Un camion y passe en moyenne toutes les quatorze secondes, jour et nuit. En panne ? On le pousse au fossé.", a: "Ses bornes sont encore coiffées d'un casque de poilu. Elle porte aujourd'hui un numéro symbolique : D1916." }],
  tr: ["Le 11 novembre 1918, l'armistice est signé. La guerre a tué environ 1,4 million de soldats français.", "En 1936, le Front populaire accorde deux semaines de congés payés.", "En juin 1940, la France est vaincue par l'Allemagne nazie. Le 18 juin, de Gaulle appelle à continuer le combat."],
},
{
  id: 'liberation', name: 'La Libération', place: 'Paris, place de l\'Hôtel-de-Ville', date: '25 août 1944', year: 1944,
  font: "'Stardos Stencil'", art: 'Affiche et presse clandestine',
  np: [
    { n: 'Suzanne', r: 'agente de liaison dans la Résistance', hi: "Tu m'as fait peur, {p} ! Avec {x2}, la patrouille t'aurait demandé tes papiers à chaque coin de rue.", q: [
      ["Que faisais-tu dans la Résistance ?", "Je portais des messages cachés dans le guidon de mon vélo. Un sourire à la patrouille, et je passais. J'avais dix-neuf ans et le cœur qui cognait."],
      ["Qu'est-ce qui était le plus dur ?", "Ne rien dire à personne, même à ma mère. Des amis ont été arrêtés, torturés, déportés. Certains ne sont pas revenus."],
      ["Qu'est-ce qui va changer ?", "Nous allons enfin voter ! L'ordonnance est signée depuis avril. Ma première élection sera en avril 1945."]] },
    { n: 'Manuel', r: 'soldat de la Nueve, 2e division blindée', hi: "¡Hola, {p}! {h}, c'est américain, ça aussi ? Comme mon half-track !", q: [
      ["Tu es espagnol ?", "Republicano ! J'ai combattu Franco, puis j'ai continué contre Hitler. Notre compagnie, la Nueve, compte beaucoup d'Espagnols."],
      ["Comment êtes-vous entrés dans Paris ?", "Le 24 août au soir, par la porte d'Italie. Un peu après 21 heures, nos premiers véhicules étaient devant l'Hôtel de Ville. Ils s'appellent Guadalajara, Teruel, Madrid…"],
      ["Que fais-tu maintenant ?", "On continue vers Strasbourg avec le général Leclerc. La guerre ne finira en Europe que le 8 mai 1945."]] },
    { n: 'Charles de Gaulle', r: 'chef du Gouvernement provisoire', hi: "Bonjour, {p}. Votre tenue est peu réglementaire, mais c'est un jour de fête.", q: [
      ["Que ressentez-vous aujourd'hui ?", "Une émotion immense. Je vais parler depuis l'Hôtel de Ville. Demain, je descendrai les Champs-Élysées à pied, au milieu de la foule."],
      ["Tous les Français ont-ils résisté ?", "Non. Le régime de Vichy a collaboré avec l'occupant et participé à la déportation des Juifs. L'État ne le reconnaîtra pleinement qu'en 1995."],
      ["Que faut-il reconstruire ?", "Tout : les ponts, les gares, la République. Bientôt viendront la Sécurité sociale et le droit de vote pour toutes."]] }],
  mo: [
    { n: 'L\'Hôtel de Ville', d: '19 au 25 août 1944', t: "Paris se soulève le 19 août. Les résistants tiennent l'Hôtel de Ville jusqu'à l'arrivée des blindés de Leclerc, puis des Américains. Le 25, le général allemand von Choltitz signe la reddition.", a: "Le parvis s'appelle désormais esplanade de la Libération. Des plaques, dans toute la ville, portent les noms de ceux qui sont tombés." },
    { n: 'La barricade', d: 'Août 1944', t: "Pavés, sacs de sable, meubles, arbres abattus : les Parisiens dressent près de 600 barricades en quelques jours pour bloquer les véhicules allemands.", a: "Le musée de la Libération de Paris, place Denfert-Rochereau, permet de descendre dans l'abri qui servait de poste de commandement à la Résistance." },
    { n: 'Une valise oubliée', d: '16 et 17 juillet 1942', t: "Ces jours-là, la police française arrête à Paris et en banlieue 13 152 Juifs, dont plus de 4 000 enfants. Beaucoup sont enfermés au Vélodrome d'Hiver, puis déportés à Auschwitz.", a: "Environ 75 000 Juifs ont été déportés de France. Leurs noms sont gravés au Mémorial de la Shoah, à Paris." }],
  tr: ["En 1945, la Sécurité sociale est créée et les femmes votent pour la première fois.", "De 1954 à 1962, la guerre d'Algérie mène à l'indépendance du pays, après celle de la plupart des colonies africaines.", "En mai 1968, étudiants et ouvriers se révoltent : c'est la plus grande grève de l'histoire de France."],
},
{
  id: 'trente', name: 'Les Trente Glorieuses', place: 'Banlieue parisienne', date: 'Été 1969', year: 1969,
  font: "'Shrikhand'", art: 'Pop art',
  np: [
    { n: 'Nicole', r: 'dactylo', hi: "Salut {p} ! {h}, c'est dans le vent ! Ça vient des Galeries Lafayette ?", q: [
      ["Tu te plais dans ce grand immeuble ?", "Et comment ! Chez mes parents, les toilettes étaient sur le palier. Ici, j'ai une salle de bains, le chauffage et le soleil. Les défauts, on les verra plus tard."],
      ["Qu'est-ce qui a changé pour les femmes ?", "Depuis 1965, je peux travailler et ouvrir un compte en banque sans l'accord de mon mari. Et une loi de 1967 nous aide à choisir si nous voulons un enfant, et quand."],
      ["Qu'as-tu acheté récemment ?", "Un réfrigérateur et une machine à laver, à crédit. Il y a vingt ans, presque personne n'en avait. Maintenant, on ne parle que de consommation !"]] },
    { n: 'Rachid', r: 'ouvrier à l\'usine Renault', hi: "Bonjour, {p}. {x} ? À l'usine, le contremaître te ferait enlever ça tout de suite.", q: [
      ["Que fais-tu à l'usine ?", "Je monte des portières à la chaîne, à Billancourt. Le même geste, des centaines de fois par jour. Le soir, mes mains continuent toutes seules."],
      ["Quand es-tu arrivé en France ?", "En 1963, d'Algérie. La France manque de bras : elle fait venir des Portugais, des Algériens, des Marocains, des Espagnols. Beaucoup vivent encore dans des bidonvilles, comme à Nanterre."],
      ["As-tu fait grève en mai 68 ?", "Bien sûr. L'usine a été occupée pendant plus d'un mois. On a obtenu une forte hausse des salaires."]] },
    { n: 'Sylvie', r: 'lycéenne', hi: "Oh là là, {p}, {h}, c'est tellement chouette ! Et {x}, ça passe de la musique ?", q: [
      ["Quelle musique écoutes-tu ?", "Françoise Hardy, Johnny, les Beatles ! J'ai un transistor à piles. J'écoute Salut les copains dans ma chambre, et mon père dit que c'est du bruit."],
      ["Quel est cet avion ?", "Le Concorde ! Il a volé pour la première fois le 2 mars, à Toulouse. On dit qu'il ira à New York en trois heures et demie."],
      ["À quoi ressemblera l'an 2000 ?", "On ira sur la Lune en vacances et les voitures voleront ! Attends… toi, tu le sais. Non, ne me dis rien !"]] }],
  mo: [
    { n: 'Le grand ensemble', d: 'Années 1950 à 1970', t: "Après la guerre, il manque des millions de logements. On construit vite, en béton et en série : plus de 300 000 logements par an vers 1965. Le confort moderne arrive dans les familles.", a: "Isolés et mal entretenus, beaucoup de ces quartiers se sont dégradés. Certaines tours sont démolies, d'autres rénovées et reconnues comme patrimoine." },
    { n: 'La télé du café', d: '21 juillet 1969', t: "Cette nuit-là, des millions de Français regardent Neil Armstrong marcher sur la Lune. La télévision n'a que deux chaînes, et la couleur n'existe que depuis 1967.", a: "En 1960, environ un foyer sur huit avait un téléviseur. En 1970, ils étaient sept sur dix." },
    { n: 'La Citroën DS', d: 'Présentée en 1955', t: "Avec ses airs de soucoupe volante, la DS étonne tout le monde au Salon de l'auto : 12 000 commandes le premier jour. La voiture devient le symbole de la liberté.", a: "Vers 1974, le pétrole devient très cher et l'économie ralentit. C'est la fin des Trente Glorieuses." }],
  tr: ["En 1981, la peine de mort est abolie.", "En 1989, le mur de Berlin tombe. En 2002, l'euro remplace le franc.", "Et puis un jour, une personne du XXIe siècle a franchi un portail. C'était toi."],
}];
// Mots difficiles : on touche le mot souligné pour lire son explication. Plusieurs formes séparées par |.
export const MOTS = {
  'ocre': "une terre colorée, rouge ou jaune", 'manganèse': "un minéral noir", 'silex': "une pierre très dure qui se casse en morceaux coupants", 'sagaies|sagaie': "des lances légères que l'on jette", 'aurochs': "de grands bœufs sauvages, aujourd'hui disparus", 'nomades': "ils se déplacent au lieu de vivre toujours au même endroit",
  'Hispanie': "le nom romain de l'Espagne et du Portugal", 'thermes': "des bains publics, chauds et froids", 'sesterces': "des pièces de monnaie romaines", 'glaive': "une épée courte", 'notables': "les personnes riches et importantes de la ville", 'mortier': "une pâte qui colle les pierres entre elles", 'aqueduc|pont-aqueduc': "un canal construit pour amener l'eau", 'forum': "la grande place d'une ville romaine", 'amphithéâtre': "un grand bâtiment rond ou ovale pour les spectacles", 'esclaves': "des personnes privées de liberté, qui appartiennent à quelqu'un",
  'butin': "ce que les guerriers prennent après une bataille", 'évêque|évêques': "un chef de l'Église dans une région", 'baptistère': "le bâtiment où l'on reçoit le baptême", 'baptême': "la cérémonie pour devenir chrétien", 'sacrer': "faire roi pendant une cérémonie religieuse", 'Burgondes': "un peuple installé près du Rhône, qui a donné son nom à la Bourgogne", 'gallo-romaine': "à la fois gauloise et romaine", 'grenat': "une pierre rouge foncé", 'chaume': "de la paille qui sert de toit",
  'vitraux': "des fenêtres faites de morceaux de verre coloré", 'psautier': "un livre de prières chantées", 'croisades': "des guerres menées au nom de la religion chrétienne", 'donjon': "la plus haute tour d'un château fort", 'Drapiers': "des marchands de tissu", "couronne d'épines": "la couronne que Jésus aurait portée, selon les chrétiens",
  'ordonnance': "une loi décidée par le chef du pays", 'protestants': "des chrétiens qui se sont séparés de l'Église catholique", 'archives': "le lieu où l'on garde les vieux papiers",
  'Fronde': "une révolte contre le pouvoir royal, de 1648 à 1653", 'édit de Nantes': "la loi de 1598 qui permettait aux protestants de pratiquer leur religion", 'blason': "le dessin qui représente une famille", 'noblesse': "les familles qui avaient des titres et des droits à part", 'Apollon': "le dieu grec et romain du soleil et des arts",
  'Terreur': "la période la plus violente de la Révolution, en 1793 et 1794", 'colons': "des Européens installés dans les colonies", 'guillotinée': "exécutée, la tête coupée par une machine", 'clergé': "les prêtres, les évêques et les moines", 'privilèges': "des avantages réservés à quelques-uns",
  'Code civil': "le grand livre des lois de la vie de tous les jours", 'préfets': "ils représentent l'État dans chaque région", 'bivouac': "un campement pour une nuit, sans vraie maison", 'conscription': "l'obligation de devenir soldat", 'héritier': "l'enfant qui prendra la suite",
  'rivets': "de gros clous de métal qui tiennent les pièces ensemble", 'télégraphie sans fil': "l'ancêtre de la radio", 'minerai': "une roche qui contient un métal", 'radioactifs': "ils envoient des rayons dangereux", 'Bourgeois': "les gens aisés de la ville", 'fonte': "un métal que l'on coule dans des moules",
  'obus': "de grosses bombes tirées par des canons", 'censure': "le contrôle qui interdit de dire certaines choses", 'ossuaire': "un bâtiment où l'on garde les os des morts", 'front': "la ligne où les armées se battent", 'relevés': "remplacés par d'autres soldats",
  'Résistance': "ceux qui luttaient en secret contre l'occupation allemande", 'déportés': "emmenés de force dans des camps, où la plupart sont morts", 'patrouille': "un petit groupe de soldats qui surveille", 'half-track': "un camion blindé, avec des roues devant et des chenilles derrière", 'Franco': "le dictateur de l'Espagne à partir de 1939", 'collaboré': "travaillé avec l'ennemi", 'reddition': "l'accord par lequel une armée se rend", 'Shoah': "le meurtre d'environ six millions de Juifs d'Europe par les nazis", 'Sécurité sociale': "l'aide de tous pour payer les soins et les retraites", 'Auschwitz': "un camp nazi où plus d'un million de personnes ont été tuées", 'blindés': "des véhicules protégés par du métal épais",
  'à crédit': "on emporte tout de suite et on paie petit à petit", 'contremaître': "le chef d'une équipe d'ouvriers", 'bidonvilles': "des quartiers de cabanes, sans eau ni électricité", 'transistor': "une petite radio que l'on emporte partout", 'à la chaîne': "chacun répète toujours le même geste sur l'objet qui avance", 'patrimoine': "ce que l'on garde et protège pour les générations suivantes",
};
export const HOME = { id: 'present', name: 'Le XXIe siècle', year: 2026 };
