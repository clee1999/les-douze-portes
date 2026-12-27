// La Grande Tablée : textes des onze autres régions et du banquet. Même forme que la Savoie (voir tablee.js).
export const TEXTES = {
paris: { id: 'paris', name: 'Paris', place: 'Une rue de Paris, au petit matin', date: 'La ville du croissant', year: 2026, porte: 1,
  np: [
    { n: 'Marcel', r: 'livreur de farine', hi: "Bonjour {p} ! Tu te lèves tôt, comme les boulangers. Tu cherches quelque chose pour la grande table ?", q: [
      ["D'où vient ta farine ?", "Du blé ! Au moulin, on écrase les grains jusqu'à obtenir une poudre très fine. Souffle dessus et tu auras le nez tout blanc, comme moi."],
      ["À quelle heure commence la journée ici ?", "Souvent vers trois ou quatre heures du matin. Quand la ville se réveille, le pain et les croissants sont déjà chauds."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Prends ce sac de farine de blé. Sans elle, pas de pâte, et sans pâte, pas de croissant !", 'la farine'] },
    { n: 'Odette', r: 'crémière', hi: "Entre deux clients, j'ai toujours une minute pour toi, {p}. Goûte cette odeur de crème fraîche !", q: [
      ["Comment fait-on du beurre ?", "On bat la crème du lait, longtemps. À force, de petits grains jaunes se rassemblent : c'est le beurre. Tu peux essayer en secouant de la crème dans un bocal bien fermé."],
      ["Pourquoi certains croissants sont-ils droits ?", "Souvent, le croissant droit est fait au beurre et le croissant courbé avec une autre matière grasse. Mais c'est une habitude, pas une loi. Demande toujours au boulanger !"]],
      don: ["As-tu un ingrédient pour le banquet ?", "Mon meilleur beurre ! C'est lui qui rend le croissant doré et fondant.", 'le beurre'] },
    { n: 'Salomé', r: 'boulangère', hi: "Bienvenue au fournil, {p} ! Regarde ce géant : nous avons mis toute la nuit à le plier.", q: [
      ["Comment fais-tu des croissants si feuilletés ?", "J'enferme une plaque de beurre dans la pâte. Je plie, j'étale, et je recommence. Avec trois tours, on obtient jusqu'à 27 couches ! Au four, elles gonflent et se séparent."],
      ["À quoi sert la levure ?", "Elle est vivante ! Ce sont des champignons minuscules. Ils mangent le sucre de la farine et font des bulles de gaz : voilà pourquoi la pâte gonfle."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Voici de la levure de boulanger. Garde-la au frais : elle travaille dès qu'il fait chaud.", 'la levure'] }],
  quiz: { i: 2, attente: "Trouve aussi {manque}, puis reviens me voir : j'aurai une question pour toi !",
    q: "Tu as tout ! Dernière épreuve. On raconte que l'ancêtre du croissant ne vient pas de Paris, mais d'Autriche. Vrai ou légende ?", vrai: true,
    bien: "Bravo, c'est vrai !", presque: "Surprise, c'est vrai !",
    expl: "Son ancêtre s'appelle le kipferl, un petit pain autrichien en forme de lune. Vers 1838, l'Autrichien August Zang ouvre une boulangerie à Paris et tout le monde l'imite. Plus tard, des boulangers français ont inventé la pâte feuilletée du croissant d'aujourd'hui." },
  recette: { nom: 'Les petits croissants express', pour: 'Pour 8 petits croissants, environ 40 minutes', ing: ['1 pâte feuilletée ronde pur beurre', '1 œuf', '1 cuillère à soupe de lait', '8 carrés de chocolat (si tu veux)'],
    pas: ["Sortez la pâte du réfrigérateur et déroulez-la. Coupez-la en 8 triangles, comme une pizza.", "Posez un carré de chocolat au bord le plus large, si vous en voulez.", "Roulez chaque triangle en partant du bord large vers la pointe. Courbez-le en forme de lune.", "Mélangez l'œuf et le lait. Étalez ce mélange sur les croissants avec un pinceau.", "Enfournez 15 à 20 minutes à 200 °C, jusqu'à ce qu'ils soient bien dorés. Laissez tiédir."],
    toi: "Ta mission : rouler les croissants et les peindre à l'œuf.", note: "À préparer avec un adulte : il s'occupe du couteau et du four. Cette recette contient du blé, de l'œuf et du lait. C'est une version rapide : les vrais croissants demandent des heures de repos !" },
  mo: [
    { n: 'Le croissant géant', d: 'Le petit déjeuner de Paris', t: "Croustillant dehors, moelleux dedans. Les rayures que tu vois sur son dos sont les tours de la pâte, enroulée sur elle-même.", a: "On mange des croissants dans le monde entier. En France, beaucoup les gardent pour le dimanche ou les jours de fête." },
    { n: 'La boulangerie', d: 'Un magasin à chaque coin de rue', t: "Derrière la vitrine se cache le fournil, la pièce du four. On y prépare le pain, les croissants et les pains au chocolat.", a: "Depuis 2022, la baguette de pain française est inscrite au patrimoine de l'Unesco. On protège ainsi un savoir-faire, pas seulement des monuments." },
    { n: 'La fontaine Wallace', d: "De l'eau pour tout le monde", t: "En 1872, un riche Anglais, Richard Wallace, offre ces fontaines à la ville. Il veut que chacun puisse boire de l'eau propre, gratuitement.", a: "Il en reste plus de cent à Paris et l'on peut toujours y remplir sa gourde. Les quatre statues qui portent le toit ont un nom : la Bonté, la Simplicité, la Sobriété et la Charité." }],
  tr: ["La Normandie est à environ 160 kilomètres, vers l'ouest.", "Les immeubles laissent la place aux pommiers et aux vaches.", "Prochain plat : il est rond, il est blanc, et il sent fort !"] },

normandie: { id: 'normandie', name: 'La Normandie', place: 'Une ferme du bocage, un matin de printemps', date: 'Le pays du camembert', year: 2026, porte: 2,
  np: [
    { n: 'Gustave', r: 'éleveur de vaches', hi: "Salut {p} ! Ne t'inquiète pas, mes vaches sont curieuses mais très gentilles. Celle-ci s'appelle Pâquerette.", q: [
      ["Pourquoi tes vaches ont-elles des lunettes ?", "Ce ne sont que des taches brunes autour des yeux ! C'est la marque de la race normande. Leur lait est riche, parfait pour le fromage."],
      ["Que mangent-elles ?", "De l'herbe, encore de l'herbe ! Il pleut souvent en Normandie, alors les prés restent bien verts."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Un bidon de lait cru, tiré ce matin. Il faut un peu plus de deux litres pour faire un seul camembert !", 'le lait cru'] },
    { n: 'Nino', r: 'fabricant de boîtes', hi: "Attention à la sciure, {p} ! Ici, je fabrique de petites maisons rondes pour les fromages.", q: [
      ["Avec quel bois fais-tu tes boîtes ?", "Avec du peuplier. C'est un bois léger, qui se coupe en feuilles très fines. On les plie en rond, puis on les agrafe."],
      ["Pourquoi mettre un fromage en boîte ?", "Avant, on posait les camemberts sur de la paille : ils s'écrasaient en route. Vers 1890, la boîte en bois a tout changé. Le fromage a pu voyager très loin."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Une boîte toute neuve ! Elle se mange avec les yeux seulement.", 'la boîte en bois'] },
    { n: 'Berthe', r: 'fromagère', hi: "Bonjour {p} ! Ne pince pas le nez, voyons. Un camembert qui sent, c'est un camembert qui vit !", q: [
      ["Comment fais-tu ton camembert ?", "Je fais cailler le lait. Ensuite, je remplis chaque moule à la louche, en cinq fois, tout doucement. Puis je sale, et j'attends."],
      ["Pourquoi est-il blanc et tout doux ?", "C'est une moisissure, mais une gentille ! Elle forme cette croûte veloutée et rend le cœur crémeux."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Un flacon de présure. Quelques gouttes suffisent pour transformer le lait liquide en lait caillé.", 'la présure'] }],
  quiz: { i: 2, attente: "Trouve aussi {manque}, puis reviens me voir : j'aurai une question pour toi !",
    q: "Tu as tout ! Dernière épreuve. On raconte qu'une fermière, Marie Harel, a inventé le camembert à elle seule en 1791. Vrai ou légende ?", vrai: false,
    bien: "Bien vu, c'est une légende !", presque: "On le lit partout, mais c'est une légende !",
    expl: "On parlait déjà des fromages de Camembert en 1708, bien avant elle. Marie Harel a existé et en fabriquait. Mais une recette comme celle-là naît rarement d'une seule personne : des générations l'ont améliorée." },
  recette: { nom: 'Le camembert rôti', pour: 'Pour 4 personnes, environ 25 minutes', ing: ['1 camembert dans sa boîte en bois agrafée', '1 cuillère à café de miel', '1 petite branche de thym', 'Du pain à griller', '1 pomme'],
    pas: ["Sortez le camembert de la boîte et enlevez le papier. Remettez le fromage dans le fond de la boîte.", "Posez la boîte sur une plaque, sur du papier cuisson. Avec la pointe d'un couteau, dessinez des croix sur la croûte.", "Versez le miel et émiettez le thym dessus.", "Enfournez 15 minutes à 180 °C. Restez à côté pour surveiller.", "Coupez la pomme et le pain en bâtonnets, puis trempez-les dans le fromage coulant."],
    toi: "Ta mission : verser le miel, émietter le thym et préparer les bâtonnets avec un adulte.", note: "À préparer avec un adulte : il s'occupe du couteau et du four. Attention, le fromage est brûlant ! Ce plat contient du lait et du blé. S'il est au lait cru, les tout-petits et les femmes enceintes doivent l'éviter. Pas de boîte agrafée ? Utilisez un petit plat." },
  mo: [
    { n: 'Le camembert géant', d: 'Le fromage au cœur coulant', t: "Il est posé dans sa boîte ronde, sur un lit de paille, comme autrefois. Une part est coupée : vois-tu le cœur qui coule ?", a: "Pendant la Première Guerre mondiale, on en envoyait aux soldats. Rentrés chez eux, ils l'ont fait connaître partout en France." },
    { n: 'La chaumière', d: 'Une maison au toit de paille', t: "Son toit est en chaume, c'est-à-dire en paille ou en roseaux. Les murs sont en bois et en terre. Les poutres dessinent des rayures : ce sont les colombages.", a: "Tu vois les fleurs, tout en haut ? Ce sont des iris. Leurs racines retiennent la terre et protègent le sommet du toit. Une décoration très utile !" },
    { n: 'Le Mont-Saint-Michel', d: 'Une abbaye entourée par la mer', t: "Là-bas, sur son rocher, se dresse le Mont-Saint-Michel. Aux grandes marées, la mer l'entoure et il redevient une île.", a: "L'abbaye a plus de mille ans. Des moines y vivent toujours, et des millions de personnes viennent la voir chaque année." }],
  tr: ["La Bretagne est à environ 270 kilomètres, encore plus à l'ouest.", "Sens-tu l'air salé ? La mer n'est plus très loin.", "Prochain plat : on le plie en carré, avec un œuf au milieu."] },

bretagne: { id: 'bretagne', name: 'La Bretagne', place: 'Un village de la côte de granit rose', date: 'Le pays de la galette', year: 2026, porte: 3,
  np: [
    { n: 'Yann', r: 'cultivateur de blé noir', hi: "Demat, {p} ! Ça veut dire « bonjour » en breton. Tiens bien ta capuche, il y a du vent aujourd'hui.", q: [
      ["À quoi ressemble un champ de blé noir ?", "À un tapis de petites fleurs blanches ! Les abeilles l'adorent. Le grain est tout noir, avec trois angles, comme une mini-pyramide."],
      ["Pourquoi en cultive-t-on ici ?", "Le blé noir, qu'on appelle aussi sarrasin, pousse vite et se contente d'une terre pauvre. Pendant des siècles, il a nourri les familles bretonnes."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Un sac de farine de blé noir. Elle est grise, avec des petits points : c'est normal !", 'la farine de blé noir'] },
    { n: 'Soizic', r: 'fermière', hi: "Doucement, {p}, tu vas faire peur à mes poules ! Voilà, elles t'aiment déjà… Regarde, elles te suivent.", q: [
      ["Combien d'œufs pond une poule ?", "Presque un par jour, aux beaux jours. En hiver, les jours sont courts, alors elle se repose."],
      ["Comment savoir si un œuf est frais ?", "Pose-le dans un verre d'eau. S'il coule au fond, il est frais. S'il flotte, il est trop vieux !"]],
      don: ["As-tu un ingrédient pour le banquet ?", "Un panier d'œufs du matin. Un pour chaque galette, bien au milieu.", 'les œufs'] },
    { n: 'Maëlle', r: 'crêpière', hi: "Installe-toi, {p}, la plaque est chaude ! Celle-ci est un peu grande pour ton assiette, non ?", q: [
      ["Comment étales-tu la pâte ?", "Avec un petit râteau en bois, le rozell. Je tourne le poignet et la pâte fait un rond parfait. Enfin… après des années d'entraînement !"],
      ["Pourquoi le beurre est-il salé ?", "Autrefois, presque partout en France, on payait un impôt sur le sel : la gabelle. La Bretagne ne la payait pas. Le sel y était bon marché, et l'habitude est restée !"]],
      don: ["As-tu un ingrédient pour le banquet ?", "Du beurre salé, évidemment. On l'étale sur la galette brûlante, et il chante !", 'le beurre salé'] }],
  quiz: { i: 2, attente: "Trouve aussi {manque}, puis reviens me voir : j'aurai une question pour toi !",
    q: "Tu as tout ! Dernière épreuve. On raconte que le blé noir est une sorte de blé, mais plus foncé. Vrai ou légende ?", vrai: false,
    bien: "Bien vu, c'est faux !", presque: "Son nom est un vrai piège, mais c'est faux !",
    expl: "Le blé noir n'est pas du blé, ni même une céréale ! C'est une plante à fleurs venue d'Asie, cousine de la rhubarbe et de l'oseille. Ses graines font une bonne farine, alors on l'a appelée « blé »." },
  recette: { nom: 'La galette complète', pour: 'Pour 4 galettes, environ 30 minutes et 1 heure de repos', ing: ['200 g de farine de sarrasin (blé noir)', "Environ 45 cl d'eau", '1 pincée de sel', '4 œufs', '4 tranches de jambon (ou des champignons)', '100 g de fromage râpé', 'Un peu de beurre salé'],
    pas: ["Mélangez la farine et le sel. Versez l'eau petit à petit en remuant, pour éviter les grumeaux. Laissez reposer 1 heure au frais.", "Faites chauffer une grande poêle avec un peu de beurre. Versez une louche de pâte et étalez-la en tournant la poêle.", "Quand le dessous est doré, retournez la galette.", "Posez le jambon et le fromage, puis cassez un œuf au milieu.", "Quand le blanc est cuit, repliez les quatre bords pour faire un carré."],
    toi: "Ta mission : mélanger la pâte, casser les œufs et parsemer le fromage.", note: "À préparer avec un adulte : il s'occupe de la poêle. Ce plat contient du sarrasin, de l'œuf et du lait. La farine de sarrasin peut contenir des traces de blé : vérifiez le paquet en cas d'allergie." },
  mo: [
    { n: 'La galette géante', d: 'Le carré doré de Bretagne', t: "Elle cuit sur une grande plaque ronde, la bilig. La pâte de blé noir est fine et croustillante, repliée autour d'un œuf, de jambon et de fromage.", a: "En Haute-Bretagne, on dit « galette » pour le blé noir, salé, et « crêpe » pour le blé, sucrée. Ailleurs en Bretagne, on dit « crêpe » pour les deux. Le débat dure toujours !" },
    { n: "Le phare de Ploumanac'h", d: 'Une lumière pour les bateaux', t: "Il est construit avec le granit rose de la côte et mesure environ 15 mètres. La nuit, sa lumière guide les bateaux vers le port.", a: "Le premier phare a été détruit pendant la Seconde Guerre mondiale, en 1944. On l'a reconstruit juste après, avec les mêmes pierres roses que les rochers." },
    { n: 'Les menhirs', d: 'Des pierres debout', t: "« Menhir » vient du breton : « men », la pierre, et « hir », longue. Des humains les ont dressées il y a environ 6 000 ans, avant les pyramides d'Égypte !", a: "À Carnac, il y en a près de 3 000, bien alignés. Personne ne sait vraiment pourquoi. Et toi, quelle est ton idée ?" }],
  tr: ["La Sologne est à environ 430 kilomètres, vers l'est.", "Adieu la mer, bonjour la forêt et les étangs.", "Prochain plat : une tarte qui a la tête en bas !"] },

sologne: { id: 'sologne', name: 'La Sologne', place: "Un village au bord d'un étang, en automne", date: 'Le pays de la tarte Tatin', year: 2026, porte: 4,
  np: [
    { n: 'Léonie', r: 'cueilleuse de pommes', hi: "Bonjour {p} ! Tu tombes bien, mes pommiers sont si chargés que les branches touchent le sol.", q: [
      ["Quelles pommes choisir pour une tarte ?", "Des pommes qui restent fermes en cuisant, comme la reinette. Les autres se transforment en compote !"],
      ["Comment garder des pommes tout l'hiver ?", "Dans un endroit frais et sombre, sans qu'elles se touchent. Si l'une s'abîme, elle abîme ses voisines."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Un panier de reinettes. Croque-en une, je ne dirai rien !", 'les pommes'] },
    { n: 'Basile', r: 'épicier', hi: "Bienvenue, {p} ! J'ai de tout dans ma boutique, même des histoires. Que cherches-tu ?", q: [
      ["Comment le sucre devient-il du caramel ?", "Il suffit de le chauffer. Il fond, il blondit, puis il brunit et sent très bon. Mais attention : il est bien plus chaud que l'eau bouillante, alors on n'y touche jamais !"],
      ["Que trouve-t-on dans la forêt ?", "Des cerfs, des sangliers et des champignons. En automne, tends l'oreille le soir : les cerfs poussent un grand cri, le brame."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Un pot de sucre. Avec du beurre et du feu, il deviendra du caramel.", 'le sucre'] },
    { n: 'Colette', r: "cuisinière de l'hôtel", hi: "Ah, {p}, essuie tes pieds et entre dans l'histoire ! Ici, on sert la tarte à l'envers depuis plus d'un siècle.", q: [
      ["Comment prépares-tu cette tarte ?", "Je fais cuire les pommes dans le beurre et le sucre. Je pose la pâte par-dessus, comme une couverture. Après le four, hop, je retourne tout !"],
      ["Qui étaient les sœurs Tatin ?", "Stéphanie et Caroline. Elles tenaient cet hôtel, en face de la gare. Stéphanie cuisinait, Caroline accueillait les voyageurs."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Une belle boule de pâte. Étale-la finement : elle doit tenir les pommes sans être trop épaisse.", 'la pâte'] }],
  quiz: { i: 2, attente: "Trouve aussi {manque}, puis reviens me voir : j'aurai une question pour toi !",
    q: "Tu as tout ! Dernière épreuve. On raconte que cette tarte est née d'une étourderie : une des sœurs aurait oublié la pâte et l'aurait posée sur les pommes. Vrai ou légende ?", vrai: false,
    bien: "Bien vu, c'est une légende !", presque: "L'histoire est si jolie qu'on aimerait y croire, mais c'est une légende !",
    expl: "Des tartes renversées existaient déjà en Sologne avant elles. Les sœurs Tatin ont surtout rendu la leur célèbre, sans jamais lui donner leur nom. L'histoire de l'étourderie est venue plus tard." },
  recette: { nom: 'La tarte Tatin', pour: 'Pour 6 personnes, environ 1 heure', ing: ['6 pommes qui tiennent à la cuisson (reinette, golden…)', '1 pâte brisée ou feuilletée', '100 g de sucre', '60 g de beurre', 'De la crème fraîche pour servir'],
    pas: ["Épluchez les pommes et coupez-les en quatre. Enlevez le cœur.", "Un adulte fait fondre le sucre et le beurre dans un moule qui va sur le feu et au four. Il arrête quand le caramel est blond.", "Hors du feu, l'adulte range les pommes bien serrées dans le caramel, puis les fait cuire 15 minutes à feu doux.", "Posez la pâte sur les pommes et rentrez les bords avec une cuillère. Piquez-la avec une fourchette.", "Enfournez 30 minutes à 190 °C. Attendez 10 minutes, puis l'adulte retourne la tarte sur un plat."],
    toi: "Ta mission : éplucher les pommes avec un économe, piquer la pâte et servir la crème.", note: "À préparer avec un adulte : lui seul s'occupe du caramel, qui brûle très fort, du four et du retournement. Ce plat contient du blé et du lait." },
  mo: [
    { n: 'La tarte Tatin géante', d: 'Une tarte tête en bas', t: "Les pommes cuisent sous la pâte, dans le caramel. Au dernier moment, on retourne tout : les pommes se retrouvent dessus, dorées et brillantes.", a: "On la mange tiède, souvent avec de la crème. Certains la préparent aussi avec des poires, des tomates ou des oignons." },
    { n: "L'hôtel des sœurs Tatin", d: 'À Lamotte-Beuvron', t: "Le vrai hôtel existe toujours, en face de la gare. À la fin du XIXe siècle, les voyageurs et les chasseurs s'y arrêtaient pour déjeuner.", a: "Le train a rendu la tarte célèbre : les gens venus de Paris la goûtaient, puis en parlaient chez eux." },
    { n: "L'étang", d: 'Un paysage fait par les humains', t: "Il y a environ 3 000 étangs en Sologne. Beaucoup ont été creusés par des humains, dès le Moyen Âge, pour élever des poissons.", a: "Aujourd'hui, ils accueillent des hérons, des canards et des libellules. Reste immobile une minute : que vois-tu bouger ?" }],
  tr: ["L'Alsace est à environ 430 kilomètres, vers l'est, tout près de l'Allemagne.", "Les maisons vont se couvrir de couleurs et de fleurs.", "Prochain plat : il cuit en quelques minutes, au ras des flammes."] },

alsace: { id: 'alsace', name: "L'Alsace", place: 'Un village fleuri, près de Strasbourg', date: 'Le pays de la tarte flambée', year: 2026, porte: 5,
  np: [
    { n: 'Mathis', r: 'éleveur laitier', hi: "Salü, {p} ! C'est « salut » en alsacien. Tu as vu la cigogne, là-haut ? Elle nous surveille.", q: [
      ["Parle-t-on une autre langue ici ?", "Oui, l'alsacien ! Il ressemble à l'allemand. Entre 1871 et 1945, l'Alsace a changé de pays quatre fois. On garde un peu de chaque histoire."],
      ["Qu'étale-t-on sur la tarte flambée ?", "De la crème épaisse, souvent mélangée à du fromage blanc. Une couche toute fine, jusqu'au bord."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Un pot de crème bien épaisse. Ma cuillère tient debout dedans !", 'la crème'] },
    { n: 'Elsa', r: 'maraîchère', hi: "Bonjour {p} ! Si tu pleures, ce n'est pas de tristesse : j'ai coupé des oignons toute la matinée.", q: [
      ["Pourquoi les oignons font-ils pleurer ?", "Quand on le coupe, l'oignon lâche un gaz qui pique les yeux. Tes larmes servent à le chasser. Mon astuce : mettre l'oignon au frais avant de le couper."],
      ["Quelles sont ces fleurs aux fenêtres ?", "Des géraniums ! Chaque printemps, les villages rivalisent pour avoir les plus beaux balcons."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Une corbeille d'oignons. Coupe-les en lamelles fines, presque transparentes.", 'les oignons'] },
    { n: 'Odile', r: 'fermière et boulangère', hi: "Approche, {p}, mais pas trop près : le four est brûlant ! Tu arrives pile à l'heure de la première tarte.", q: [
      ["Comment dit-on « tarte flambée » en alsacien ?", "« Flammekueche » ! On entend le mot « flamme ». La pâte est très fine, comme du papier, et elle cuit au ras du feu."],
      ["Comment la mange-t-on ?", "Avec les doigts ! On coupe un morceau, on le roule et on partage. Dès qu'une tarte est finie, la suivante arrive."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Des lardons fumés. Tu peux les remplacer par des champignons, c'est délicieux aussi.", 'les lardons'] }],
  quiz: { i: 2, attente: "Trouve aussi {manque}, puis reviens me voir : j'aurai une question pour toi !",
    q: "Tu as tout ! Dernière épreuve. On raconte que la tarte flambée servait de thermomètre : elle permettait de savoir si le four à pain était à la bonne chaleur. Vrai ou légende ?", vrai: true,
    bien: "Bravo, c'est vrai !", presque: "Étonnant, mais c'est vrai !",
    expl: "Les fermiers cuisaient leur pain une seule fois par semaine ou presque. Avant, ils glissaient un peu de pâte plate dans le four. Si elle brûlait, le four était trop chaud ! On a ajouté de la crème, des oignons, des lardons, et c'est devenu un repas de fête." },
  recette: { nom: 'La tarte flambée', pour: 'Pour 4 personnes, environ 35 minutes', ing: ['250 g de farine', "12 cl d'eau", "3 cuillères à soupe d'huile", '1 pincée de sel', '15 cl de crème épaisse', '100 g de fromage blanc', '2 oignons', '150 g de lardons (ou des champignons)'],
    pas: ["Mélangez la farine, le sel, l'huile et l'eau. Pétrissez 5 minutes, jusqu'à avoir une boule lisse.", "Étalez la pâte le plus finement possible, sur du papier cuisson.", "Mélangez la crème et le fromage blanc, puis étalez-les jusqu'au bord.", "Coupez les oignons en fines lamelles. Répartissez-les avec les lardons.", "Enfournez 10 à 12 minutes dans un four très chaud, à 250 °C. Les bords doivent être bien dorés."],
    toi: "Ta mission : pétrir, étaler la pâte et la garnir.", note: "À préparer avec un adulte : il s'occupe des oignons à couper et du four, très chaud. Ce plat contient du blé et du lait." },
  mo: [
    { n: 'La tarte flambée géante', d: 'Fine, croustillante, à partager', t: "Une pâte très fine, de la crème, des oignons, des lardons, et c'est tout ! Le bord noirci par les flammes, c'est la preuve qu'elle est bien cuite.", a: "Longtemps, on ne la mangeait que dans les fermes. Les restaurants l'ont adoptée surtout à partir des années 1960." },
    { n: 'Le four à pain', d: 'Le cœur de la ferme', t: "On y brûlait du bois pendant des heures. Puis on poussait les braises sur le côté et on glissait la tarte avec une longue pelle.", a: "Un four comme celui-ci garde la chaleur toute une journée. Après le pain, on y cuisait encore des gâteaux et des fruits." },
    { n: 'Le nid de cigognes', d: "L'oiseau porte-bonheur", t: "Un nid peut peser plusieurs centaines de kilos ! Les cigognes le réparent chaque année. Pour se parler, elles claquent du bec.", a: "En 1974, il ne restait que neuf couples en Alsace. On les a protégées, et aujourd'hui on en compte plus de mille." }],
  tr: ["La Bourgogne est à environ 270 kilomètres, vers le sud-ouest.", "Regarde bien les toits : ils vont se couvrir de dessins.", "Prochain plat : il avance tout seul… très, très lentement."] },

bourgogne: { id: 'bourgogne', name: 'La Bourgogne', place: 'Un village au milieu des vignes', date: "Le pays de l'escargot", year: 2026, porte: 6,
  np: [
    { n: 'Augustin', r: "éleveur d'escargots", hi: "Chut, {p}… mes animaux font la course. Rassure-toi, tu as le temps de voir l'arrivée !", q: [
      ["A-t-on le droit de ramasser des escargots ?", "Pas toujours ! Du 1er avril au 30 juin, le ramassage de l'escargot de Bourgogne est interdit : il se reproduit. Et si sa coquille mesure moins de 3 centimètres, on le laisse grandir."],
      ["Que mangent-ils ?", "Des feuilles, des herbes et même un peu de craie. Elle les aide à fabriquer leur coquille."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Voici des escargots de mon élevage. Eh oui, en France, on en mange ! Beaucoup de visiteurs font la même tête que toi.", 'les escargots'] },
    { n: 'Rosalie', r: 'jardinière', hi: "Bonjour {p} ! Marche entre les rangs, s'il te plaît. Tu sens cette odeur verte ? C'est mon persil.", q: [
      ["Pourquoi mets-tu de l'ail partout ?", "Parce qu'il donne du goût à tout ! Une seule gousse suffit. Écrase-la, et son parfum réveille tout le plat."],
      ["Comment fais-tu pousser du persil ?", "Dans un pot, avec de l'eau et un peu de soleil. Mais il faut de la patience : il met souvent trois semaines à sortir de terre."]],
      don: ["As-tu un ingrédient pour le banquet ?", "De l'ail et un gros bouquet de persil. C'est ce duo qui donne la couleur verte.", "l'ail et le persil"] },
    { n: 'Marguerite', r: 'aubergiste', hi: "Bienvenue à l'auberge, {p} ! Prends la petite fourchette, et un morceau de pain. Surtout le pain !", q: [
      ["Quel goût ont les escargots ?", "Surtout le goût du beurre, de l'ail et du persil ! L'escargot lui-même est tendre, un peu comme un champignon."],
      ["En mange-t-on depuis longtemps ?", "Très longtemps ! On a retrouvé des coquilles sur des sites de la Préhistoire, et les Romains en élevaient déjà."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Une motte de beurre. Mélange-la avec l'ail et le persil, et tu auras le fameux beurre d'escargot.", 'le beurre'] }],
  quiz: { i: 2, attente: "Trouve aussi {manque}, puis reviens me voir : j'aurai une question pour toi !",
    q: "Tu as tout ! Dernière épreuve. On raconte que les escargots de Bourgogne qu'on mange viennent tous de Bourgogne. Vrai ou légende ?", vrai: false,
    bien: "Bien vu, c'est une légende !", presque: "Ça paraît logique, et pourtant c'est une légende !",
    expl: "« Escargot de Bourgogne » est le nom d'une espèce, pas d'un lieu. Presque tous viennent d'Europe de l'Est. En France, cette espèce est devenue plus rare, alors on la protège. La recette, elle, est bien d'ici !" },
  recette: { nom: 'Les champignons façon escargots', pour: 'Pour 4 personnes, environ 30 minutes', ing: ['16 champignons de Paris (ou des escargots en boîte)', '100 g de beurre mou', '2 gousses d\'ail', '1 gros bouquet de persil', '1 pincée de sel', 'Du pain pour saucer'],
    pas: ["Lavez les champignons et enlevez les pieds.", "Hachez l'ail et le persil très fin.", "Écrasez le beurre avec l'ail, le persil et le sel, jusqu'à obtenir une pâte verte.", "Remplissez chaque chapeau de champignon avec une petite boule de ce beurre. Avec des escargots en boîte, cachez-en un dessous.", "Enfournez environ 15 minutes à 190 °C. Servez avec beaucoup de pain."],
    toi: "Ta mission : écraser le beurre vert et remplir les champignons.", note: "À préparer avec un adulte : il s'occupe du couteau et du four. Ne ramassez pas d'escargots pour les manger : achetez-les déjà préparés. Ce plat contient du lait, et le pain contient du blé." },
  mo: [
    { n: "Le plat d'escargots géant", d: 'Au beurre, à l\'ail et au persil', t: "Chaque coquille est remplie de beurre vert. Le plat a des creux pour qu'elles ne roulent pas. On attrape l'escargot avec une petite fourchette à deux dents.", a: "Aujourd'hui, on le mange surtout pendant les fêtes de fin d'année. Certains en raffolent, d'autres n'osent pas. Et toi ?" },
    { n: "L'hôtel-Dieu de Beaune", d: 'Un hôpital aux toits de couleur', t: "Ce n'était pas un palais, mais un hôpital pour les pauvres ! Nicolas Rolin et sa femme, Guigone de Salins, l'ont fondé en 1443.", a: "Ses tuiles sont recouvertes d'un vernis brillant, cuit au four. Des malades y ont été soignés pendant plus de cinq cents ans. Aujourd'hui, c'est un musée." },
    { n: "L'escargot en personne", d: 'Le champion de la lenteur', t: "Il avance sur un seul pied, d'environ un millimètre par seconde. Ses yeux sont tout au bout de ses grandes antennes.", a: "Sa langue porte des milliers de dents minuscules ! En hiver, il ferme sa coquille avec un petit bouchon et il dort jusqu'au printemps." }],
  tr: ["La Savoie est à environ 170 kilomètres, vers le sud-est.", "Prévois un pull : là-haut, il neige !", "Prochain plat : du fromage fondu qui coule partout."] },

nice: { id: 'nice', name: 'Nice', place: 'Le marché, face à la mer, en été', date: 'La ville de la ratatouille', year: 2026, porte: 8,
  np: [
    { n: 'Toinette', r: 'marchande de légumes', hi: "Goûte-moi cette tomate, {p} ! Gorgée de soleil. Alors, qu'est-ce que je te mets ?", q: [
      ["La tomate est-elle un fruit ou un légume ?", "Les deux ! Pour le botaniste, c'est un fruit, car elle contient des graines. Pour le cuisinier, c'est un légume, car on la mange salée."],
      ["Comment choisir une bonne tomate ?", "Avec le nez ! Elle doit sentir bon et être un peu souple. Et ne la range pas au frigo : elle perd son goût."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Mes tomates les plus mûres. Elles vont fondre et faire la sauce.", 'les tomates'] },
    { n: 'Gianni', r: 'jardinier', hi: "Bonjour {p} ! Mets-toi à l'ombre de l'olivier. Il fait chaud, mais mes légumes adorent ça.", q: [
      ["Quels légumes poussent ici ?", "Des courgettes, des aubergines, des poivrons… Il leur faut de la lumière et beaucoup de chaleur. À Nice, ils sont servis !"],
      ["Mange-t-on les fleurs de courgette ?", "Mais oui ! On les trempe dans une pâte et on les fait frire. À Nice, on appelle ça des beignets."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Des aubergines, des courgettes et des poivrons. Tu vas remplir la marmite de couleurs !", 'les légumes du jardin'] },
    { n: 'Lucie', r: 'cuisinière', hi: "Ah, {p} ! Tu arrives au bon moment : ça mijote depuis ce matin. Ferme les yeux et respire.", q: [
      ["Quel est ton secret ?", "Je fais dorer chaque légume séparément. C'est plus long, mais chacun garde son goût. Ensuite, ils se retrouvent dans la marmite et cuisent tout doucement."],
      ["D'où vient le mot « ratatouille » ?", "Sans doute de « touiller », qui veut dire remuer. Au début, ce n'était pas un compliment : le mot désignait un ragoût peu appétissant. Il a bien changé !"]],
      don: ["As-tu un ingrédient pour le banquet ?", "Une bouteille d'huile d'olive. Certains oliviers de la région ont plusieurs centaines d'années.", "l'huile d'olive"] }],
  quiz: { i: 2, attente: "Trouve aussi {manque}, puis reviens me voir : j'aurai une question pour toi !",
    q: "Tu as tout ! Dernière épreuve. On raconte qu'au Moyen Âge, personne à Nice n'aurait pu cuisiner cette ratatouille. Vrai ou légende ?", vrai: true,
    bien: "Bravo, c'est vrai !", presque: "Et pourtant, c'est vrai !",
    expl: "Il manquait presque tout ! Les tomates, les poivrons et les courgettes viennent d'Amérique. Ils sont arrivés en Europe après 1492. L'aubergine, elle, vient d'Asie. Ce plat si niçois est donc un petit tour du monde." },
  recette: { nom: 'La ratatouille', pour: 'Pour 6 personnes, environ 1 h 15', ing: ['4 tomates', '2 courgettes', '1 aubergine', '2 poivrons', '2 oignons', '2 gousses d\'ail', "4 cuillères à soupe d'huile d'olive", 'Du thym, du laurier, du basilic', 'Du sel et du poivre'],
    pas: ["Lavez les légumes et coupez-les en morceaux de la même taille.", "Faites dorer les oignons et les poivrons dans l'huile d'olive. Mettez-les de côté.", "Faites dorer l'aubergine, puis les courgettes, de la même façon.", "Remettez tout dans la marmite avec les tomates, l'ail, le thym et le laurier. Salez et poivrez.", "Couvrez et laissez mijoter 40 minutes à feu doux. Ajoutez le basilic à la fin."],
    toi: "Ta mission : laver les légumes, choisir les herbes et déchirer le basilic.", note: "À préparer avec un adulte : il s'occupe du couteau et de la marmite. Meilleure encore le lendemain ! Ce plat ne contient pas de viande." },
  mo: [
    { n: 'La ratatouille géante', d: "Tout l'été dans une marmite", t: "Rouge, vert, violet, jaune : chaque légume a sa couleur. On les coupe en morceaux et on les laisse mijoter dans l'huile d'olive.", a: "On la mange chaude avec du riz, ou froide en pique-nique. Et oui, c'est elle qui a donné son nom au film avec le petit rat cuisinier !" },
    { n: 'Le marché du cours Saleya', d: 'Des fleurs et des légumes', t: "Sous les toiles rayées, on vend des fleurs, des fruits et des olives. Derrière, les façades sont orange, jaunes et rouges, comme en Italie.", a: "Ce n'est pas un hasard : Nice n'est devenue française qu'en 1860. Avant, elle dépendait d'un royaume dont faisait partie une région d'Italie, le Piémont." },
    { n: 'La promenade des Anglais', d: 'Face à la mer Méditerranée', t: "Il y a deux cents ans, de riches Anglais passaient l'hiver à Nice pour sa douceur. Ils ont payé les travaux de ce chemin, d'où son nom.", a: "Les chaises bleues sont le symbole de la promenade. La plage n'a pas de sable, mais des galets bien ronds. Tu les entends rouler ?" }],
  tr: ["Marseille est à environ 160 kilomètres, en suivant la côte vers l'ouest.", "La mer reste à côté de nous tout le long du chemin.", "Prochain plat : une soupe avec les yeux grands ouverts !"] },

marseille: { id: 'marseille', name: 'Marseille', place: 'Le Vieux-Port, en fin de journée', date: 'La ville de la bouillabaisse', year: 2026, porte: 9,
  np: [
    { n: 'Titin', r: 'pêcheur', hi: "Oh, {p} ! Attrape cette corde, tu veux bien ? Voilà. Merci, collègue, tu as le pied marin.", q: [
      ["Quel est ce poisson plein de piquants ?", "La rascasse ! Elle n'est pas belle, mais dans la soupe, c'est la reine. Ne la touche pas : ses épines piquent très fort."],
      ["Quand pars-tu en mer ?", "Avant le lever du soleil. Je rentre le matin et je vends mon poisson ici, directement sur le quai."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Des poissons de roche, pêchés cette nuit. Il en faut de plusieurs sortes, c'est tout le secret.", 'les poissons de roche'] },
    { n: 'Samira', r: "marchande d'épices", hi: "Viens sentir, {p} ! Ici, le monde entier tient dans de petits pots.", q: [
      ["Qu'est-ce que le safran ?", "Le cœur d'une fleur violette, un crocus. On ne garde que trois petits fils rouges par fleur. Il en faut environ 150 pour un seul gramme !"],
      ["Pourquoi trouve-t-on tant d'épices à Marseille ?", "Parce que c'est un grand port. Depuis très longtemps, des bateaux y arrivent de toute la Méditerranée, avec des épices, des tissus et des histoires."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Une pincée de safran. C'est peu, mais elle suffit pour colorer toute la marmite en or.", 'le safran'] },
    { n: 'Fanny', r: 'restauratrice', hi: "Attention devant, c'est chaud ! Bonjour, {p}. Ma marmite est un peu grande, je sais.", q: [
      ["Comment la mange-t-on ?", "En deux fois ! D'abord le bouillon, avec du pain grillé frotté à l'ail et une sauce orange, la rouille. Ensuite, les poissons."],
      ["Est-ce un plat de fête ?", "Aujourd'hui, oui. Au début, c'était le repas des pêcheurs. Ils mettaient dans la marmite les poissons abîmés ou trop pleins d'arêtes, que personne n'achetait."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Du fenouil. Son parfum rappelle l'anis et il va très bien avec le poisson.", 'le fenouil'] }],
  quiz: { i: 2, attente: "Trouve aussi {manque}, puis reviens me voir : j'aurai une question pour toi !",
    q: "Tu as tout ! Dernière épreuve. On raconte que le mot « bouillabaisse » contient sa recette : quand ça bout, on baisse le feu. Vrai ou légende ?", vrai: true,
    bien: "Bravo, c'est vrai !", presque: "Eh si, c'est vrai !",
    expl: "En provençal, « bolhabaissa » réunit « bouillir » et « baisser ». C'est l'explication la plus courante. On fait bouillir fort, puis on baisse le feu, pour ne pas casser les poissons. Un nom facile à retenir en cuisine !" },
  recette: { nom: 'La petite soupe de poisson dorée', pour: 'Pour 4 personnes, environ 45 minutes', ing: ['600 g de filets de poisson blanc, sans arêtes', '4 pommes de terre', '1 fenouil', '1 oignon et 2 gousses d\'ail', '1 petite boîte de tomates', '1 dose de safran', "2 cuillères à soupe d'huile d'olive", 'Du pain grillé'],
    pas: ["Coupez l'oignon, le fenouil et les pommes de terre en petits morceaux.", "Faites dorer l'oignon et le fenouil dans l'huile. Ajoutez l'ail et les tomates.", "Ajoutez les pommes de terre, le safran et un litre d'eau. Salez. Dès que ça bout, baissez le feu !", "Après 20 minutes, ajoutez le poisson en gros morceaux. Laissez cuire 8 minutes, sans remuer.", "Servez avec du pain grillé frotté à l'ail."],
    toi: "Ta mission : verser le safran, frotter le pain à l'ail et crier « on baisse ! ».", note: "À préparer avec un adulte : il s'occupe du couteau, de l'eau bouillante et des arêtes à vérifier. Ce plat contient du poisson, et le pain contient du blé. C'est une version simple de la vraie bouillabaisse." },
  mo: [
    { n: 'La bouillabaisse géante', d: 'La soupe des pêcheurs', t: "Rascasse, grondin, congre… Dans cette marmite, il y a plusieurs poissons, des moules, des pommes de terre et du safran. C'est lui qui donne cette couleur.", a: "En 1980, des restaurateurs marseillais ont signé une charte. Elle dit ce que doit contenir une vraie bouillabaisse. On ne plaisante pas avec ça !" },
    { n: 'Notre-Dame de la Garde', d: 'La « Bonne Mère »', t: "Du haut de sa colline, elle veille sur les marins. La statue dorée qui brille au sommet mesure 11 mètres, comme un immeuble de trois étages.", a: "Les Marseillais l'appellent « la Bonne Mère ». On la voit de presque toute la ville : pratique pour ne jamais se perdre !" },
    { n: 'Le Vieux-Port', d: 'Le berceau de Marseille', t: "Il y a environ 2 600 ans, des marins grecs ont accosté ici et fondé une ville : Massalia. Marseille est l'une des plus vieilles villes de France.", a: "Ces barques de pêche colorées s'appellent des pointus. Regarde leurs deux bouts, et tu comprendras pourquoi !" }],
  tr: ["Castelnaudary est à environ 280 kilomètres, vers l'ouest, entre Toulouse et Carcassonne.", "On quitte la mer, mais pas l'eau : un canal nous attend.", "Prochain plat : il mijote pendant des heures et des heures."] },

castelnaudary: { id: 'castelnaudary', name: 'Castelnaudary', place: 'Au bord du canal du Midi', date: 'La ville du cassoulet', year: 2026, porte: 10,
  np: [
    { n: 'Bastien', r: 'cultivateur de haricots', hi: "Adieu, {p} ! Ne pars pas, hein : dans le Sud-Ouest, « adieu » veut aussi dire « bonjour ».", q: [
      ["Pourquoi faut-il tremper les haricots ?", "Ils sont tout secs et durs comme des cailloux. Une nuit dans l'eau, et ils gonflent. Ils cuisent mieux et ils sont plus faciles à digérer."],
      ["Est-ce vrai qu'ils font… du bruit ?", "Prout ! Oui, c'est vrai. Ils contiennent des sucres que ton ventre digère mal. Tes bactéries s'en régalent et fabriquent du gaz."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Des haricots lingots, blancs et allongés. Leur peau est si fine qu'ils fondent dans la bouche.", 'les haricots blancs'] },
    { n: 'Jeannette', r: 'éleveuse de canards', hi: "Bonjour {p} ! Si tu entends « coin coin », c'est normal. Ici, il y a plus de canards que d'habitants !", q: [
      ["Qu'est-ce que le confit ?", "De la viande cuite tout doucement dans sa graisse. Avant les réfrigérateurs, c'était un bon moyen de la garder plusieurs mois."],
      ["Y a-t-il un seul vrai cassoulet ?", "Oh là là ! Castelnaudary, Carcassonne et Toulouse se disputent depuis toujours. Chacune a sa recette. Ne dis à personne que j'aime les trois."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Un pot de confit de canard. Fais-le dorer avant de le poser sur les haricots.", 'le confit de canard'] },
    { n: 'Raymond', r: 'cuisinier', hi: "Té, voilà {p} ! Assieds-toi. Mon cassoulet cuit depuis ce matin, on n'est plus à cinq minutes.", q: [
      ["D'où vient le mot « cassoulet » ?", "De la cassole, le plat en terre cuite où il mijote ! Les potiers d'Issel, un village voisin, en fabriquent depuis des siècles."],
      ["Quel est ton secret ?", "La patience ! Au four, une croûte se forme sur le dessus. Je l'enfonce avec une cuillère, et une autre se forme. Certains disent qu'il faut recommencer sept fois !"]],
      don: ["As-tu un ingrédient pour le banquet ?", "De belles saucisses de Toulouse. Oui, de Toulouse… chut !", 'les saucisses'] }],
  quiz: { i: 2, attente: "Trouve aussi {manque}, puis reviens me voir : j'aurai une question pour toi !",
    q: "Tu as tout ! Dernière épreuve. On raconte que ce cassoulet aux haricots blancs a été inventé ici pendant la guerre de Cent Ans, au XIVe siècle, pour nourrir les soldats. Vrai ou légende ?", vrai: false,
    bien: "Bien vu, c'est une légende !", presque: "Tout le monde la raconte ici, mais c'est une légende !",
    expl: "Impossible : ces haricots blancs viennent d'Amérique ! Ils ne sont arrivés en Europe qu'après 1492. Avant, on mijotait des ragoûts avec des fèves. Le cassoulet d'aujourd'hui est donc plus jeune que sa légende." },
  recette: { nom: 'Le cassoulet facile', pour: 'Pour 6 personnes, environ 1 h 30', ing: ['1 grande boîte de haricots blancs (800 g)', '4 saucisses de Toulouse', '2 cuisses de confit de canard', '1 oignon et 2 gousses d\'ail', '2 cuillères à soupe de concentré de tomate', 'De la chapelure'],
    pas: ["Faites dorer les saucisses et le confit à la poêle. Gardez un peu de gras.", "Dans ce gras, faites revenir l'oignon et l'ail coupés fin.", "Rincez les haricots. Mélangez-les avec l'oignon, l'ail, le concentré de tomate et un verre d'eau.", "Dans un plat à four, mettez une couche de haricots, les viandes, puis le reste des haricots. Couvrez de chapelure.", "Enfournez 1 heure à 160 °C. Quand une croûte se forme, enfoncez-la avec une cuillère, puis laissez dorer encore."],
    toi: "Ta mission : rincer les haricots, monter les couches et surveiller la croûte.", note: "À préparer avec un adulte : il s'occupe de la poêle, du couteau et du four. La chapelure contient du blé, et certaines saucisses contiennent d'autres allergènes : lisez l'étiquette." },
  mo: [
    { n: 'Le cassoulet géant', d: 'Un plat qui prend son temps', t: "Des haricots, du confit de canard, des saucisses, et des heures de cuisson. Son plat en terre, plus large en haut, s'appelle la cassole.", a: "Chaque été, Castelnaudary lui consacre une grande fête, avec musique et défilé. Le plat, lui, se mange plutôt en hiver !" },
    { n: 'Le canal du Midi', d: 'Un chemin creusé dans la terre', t: "Au XVIIe siècle, Pierre-Paul Riquet rêve de relier Toulouse à la mer Méditerranée. Des milliers d'ouvriers et d'ouvrières creusent pendant quatorze ans, de 1667 à 1681.", a: "Il mesure environ 240 kilomètres. Autrefois, des chevaux tiraient les bateaux depuis la rive. Les arbres plantés au bord leur faisaient de l'ombre." },
    { n: 'Le moulin', d: 'Le vent au travail', t: "Le vent pousse les ailes, les ailes font tourner une lourde pierre, et la pierre écrase le grain. Voilà comment on faisait la farine.", a: "Ici souffle un vent puissant, le cers. Aujourd'hui, il fait surtout tourner de grandes éoliennes : c'est la même idée, pour fabriquer de l'électricité." }],
  tr: ["Bayonne est à environ 280 kilomètres, vers l'ouest, près de l'océan Atlantique et de l'Espagne.", "Les volets vont devenir rouges et verts.", "Prochain plat : il a longtemps été une boisson."] },

bayonne: { id: 'bayonne', name: 'Bayonne', place: 'Les quais de la Nive, au Pays basque', date: 'La ville du chocolat', year: 2026, porte: 11,
  np: [
    { n: 'Esteban', r: 'marchand de cacao', hi: "Kaixo, {p} ! C'est « salut » en basque. Prends une fève et croque… Ah, la grimace ! Eh oui, c'est amer.", q: [
      ["D'où viennent ces fèves ?", "Du cacaoyer, un arbre des pays chauds, né en Amérique. Son gros fruit s'appelle la cabosse. À l'intérieur, les graines dorment dans une pulpe blanche et sucrée."],
      ["Comment devient-elle du chocolat ?", "On la laisse fermenter, on la sèche, on la grille, on l'épluche et on la broie. Beaucoup de travail pour un petit carré !"]],
      don: ["As-tu un ingrédient pour le banquet ?", "Un sac de fèves de cacao. Il y en a de quoi remplir la plus grande tasse du monde.", 'les fèves de cacao'] },
    { n: 'Maite', r: 'épicière', hi: "Bonjour {p} ! Tu entends ce drôle de mot sur l'enseigne ? C'est du basque, une langue unique au monde.", q: [
      ["Pourquoi le basque est-il unique ?", "On ne lui connaît aucune langue cousine ! Le français, l'espagnol ou l'italien viennent du latin. Le basque, lui, était là avant."],
      ["Mettait-on toujours du sucre dans le chocolat ?", "Non ! En Amérique, on le buvait amer, parfois avec du piment. Les Européens ont ajouté du sucre pour l'adoucir."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Du sucre, bien sûr. Mets-en juste assez pour garder le goût du cacao.", 'le sucre'] },
    { n: 'Rachel', r: 'chocolatière', hi: "Entre vite, {p}, ça sent bon jusqu'au pont ! Je fais mousser le chocolat, comme autrefois.", q: [
      ["Qui a apporté le chocolat à Bayonne ?", "Des artisans juifs, chassés d'Espagne et du Portugal à cause de leur religion. Au XVIIe siècle, ils se sont installés dans le quartier Saint-Esprit, avec leur savoir-faire."],
      ["Ont-ils été bien accueillis ?", "Pas vraiment. Longtemps, ils n'ont eu le droit ni d'habiter ni de vendre à l'intérieur des murs de la ville. Aujourd'hui, Bayonne raconte leur histoire et leur dit merci."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Des bâtons de cannelle. Un seul suffit pour parfumer toute la tasse.", 'la cannelle'] }],
  quiz: { i: 2, attente: "Trouve aussi {manque}, puis reviens me voir : j'aurai une question pour toi !",
    q: "Tu as tout ! Dernière épreuve. On raconte que, pendant des siècles, on n'a pas croqué le chocolat : on le buvait. Vrai ou légende ?", vrai: true,
    bien: "Bravo, c'est vrai !", presque: "Et pourtant, c'est vrai !",
    expl: "Les Mayas et les Aztèques le buvaient déjà, avec beaucoup de mousse. En Europe aussi, le chocolat est longtemps resté une boisson. Les tablettes à croquer ne sont apparues qu'au XIXe siècle." },
  recette: { nom: 'Le chocolat mousseux', pour: 'Pour 4 tasses, environ 15 minutes', ing: ['1/2 litre de lait (ou une boisson végétale)', '100 g de chocolat noir', '1 cuillère à soupe de sucre', '1 bâton de cannelle'],
    pas: ["Cassez le chocolat en petits morceaux.", "Faites chauffer doucement le lait avec la cannelle, sans le faire bouillir.", "Enlevez la cannelle. Hors du feu, ajoutez le chocolat et le sucre. Remuez jusqu'à ce que tout soit fondu.", "Fouettez très fort pour faire mousser, puis versez dans les tasses."],
    toi: "Ta mission : casser le chocolat et fouetter pour faire la plus belle mousse.", note: "À préparer avec un adulte : il s'occupe de la casserole et du lait chaud. Laissez tiédir avant de boire. Cette recette contient du lait. Le chocolat peut contenir du soja ou des fruits à coque : lisez l'étiquette." },
  mo: [
    { n: 'La tasse géante', d: 'Un nuage de mousse', t: "À Bayonne, on sert le chocolat dans une tasse, avec beaucoup de mousse. On la fabrique en faisant tourner un petit bâton de bois, le moussoir.", a: "La ville compte toujours de nombreux chocolatiers. Au printemps, ils font goûter leurs chocolats dans la rue. Quel métier !" },
    { n: 'La pierre à cacao', d: "L'outil des premiers chocolatiers", t: "On posait les fèves grillées sur cette pierre un peu creuse, chauffée par-dessous. On les écrasait avec un rouleau, à genoux, pendant des heures.", a: "Cet outil vient d'Amérique, où il servait aussi à écraser le maïs. Aujourd'hui, des machines font ce travail, mais l'idée n'a pas changé." },
    { n: 'La Nive et ses maisons', d: 'Deux cours d\'eau dans une ville', t: "Les maisons des quais se serrent, hautes et étroites. Leurs poutres et leurs volets sont peints en rouge, en vert ou en bleu.", a: "La rivière s'appelle la Nive. Un peu plus loin, en pleine ville, elle rejoint un fleuve, l'Adour, qui coule vers l'océan. Les bateaux arrivaient ainsi jusqu'ici." }],
  tr: ["La Guadeloupe est à environ 6 500 kilomètres, de l'autre côté de l'océan Atlantique !", "C'est une île des Antilles, et c'est aussi la France. Quand il est midi à Bayonne, là-bas, le jour se lève à peine.", "Prochain plat : il a la couleur du soleil et le parfum d'un long voyage."] },

guadeloupe: { id: 'guadeloupe', name: 'La Guadeloupe', place: 'Une plage des Antilles, le matin', date: 'Le pays du colombo', year: 2026, porte: 12,
  np: [
    { n: 'Rosette', r: "marchande d'épices", hi: "Bonjou, {p} ! C'est « bonjour » en créole. Approche ton nez, mais ne souffle pas sur mes épices !", q: [
      ["Qu'y a-t-il dans la poudre à colombo ?", "Du curcuma, de la coriandre, du cumin, de la moutarde… Chaque famille a son mélange. C'est le curcuma qui rend tout jaune, même les doigts !"],
      ["Qu'est-ce que le créole ?", "La langue née ici, dans les îles. Elle mélange des mots français avec des tournures d'Afrique et d'ailleurs. On la parle à la maison, on la chante, on l'écrit aussi."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Un petit sac de poudre à colombo. Sens-moi ça : c'est tout un voyage.", 'la poudre à colombo'] },
    { n: 'Jocelyn', r: 'éleveur de poules', hi: "Salut {p} ! Tu cours après les poules, ou ce sont elles qui courent après toi ?", q: [
      ["Que manges-tu avec le colombo ?", "Du riz blanc, bien sûr ! Il boit la sauce. Et des morceaux de giraumon ou de christophine, un légume vert pâle et croquant."],
      ["Quels sont ces tambours ?", "Des ka ! On les joue avec les mains, en chantant et en dansant. Cette musique, le gwoka, a été inventée par des personnes réduites en esclavage. Elle est restée un chant de liberté."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Un beau poulet fermier. On peut aussi faire le colombo avec du poisson, ou seulement des légumes.", 'le poulet'] },
    { n: 'Indira', r: 'cuisinière', hi: "Bienvenue chez moi, {p} ! Ma famille prépare ce plat depuis plus de cent cinquante ans.", q: [
      ["Qui a apporté le colombo ici ?", "Des travailleurs venus d'Inde, dès 1854. L'esclavage venait d'être aboli, et les propriétaires cherchaient des bras pour les champs de canne à sucre. Leur vie était très dure. Ils ont gardé leurs épices, et leur cuisine."],
      ["Comment le prépares-tu ?", "Je laisse le poulet dormir dans les épices et le citron vert. Puis je le fais dorer, j'ajoute les légumes et de l'eau, et ça mijote."]],
      don: ["As-tu un ingrédient pour le banquet ?", "Un morceau de giraumon. C'est notre citrouille des Antilles : douce, orange et fondante.", 'le giraumon'] }],
  quiz: { i: 2, attente: "Trouve aussi {manque}, puis reviens me voir : j'aurai une question pour toi !",
    q: "Tu as tout ! Dernière épreuve, la toute dernière. On raconte que le colombo doit son nom à Christophe Colomb. Vrai ou légende ?", vrai: false,
    bien: "Bien vu, c'est une légende !", presque: "Les deux mots se ressemblent, mais c'est une légende !",
    expl: "Christophe Colomb est bien passé par la Guadeloupe, en 1493. Mais le nom du plat viendrait plutôt de « kulambu », qui veut dire « sauce » en tamoul, une langue du sud de l'Inde. Une bonne sauce, et beaucoup de voyageurs !" },
  recette: { nom: 'Le colombo de poulet', pour: 'Pour 4 personnes, environ 1 heure', ing: ['4 cuisses de poulet', '2 cuillères à soupe de poudre à colombo', '1 oignon et 2 gousses d\'ail', '1 citron vert', '300 g de giraumon ou de potiron', '2 pommes de terre', "1 cuillère à soupe d'huile", 'Du riz'],
    pas: ["Mettez le poulet dans un saladier avec la moitié du colombo et le jus du citron. Laissez reposer 20 minutes au frais.", "Faites dorer le poulet dans l'huile. Ajoutez l'oignon et l'ail coupés.", "Coupez le giraumon et les pommes de terre en cubes. Ajoutez-les avec le reste du colombo.", "Versez de l'eau presque jusqu'en haut du poulet. Couvrez et laissez mijoter 40 minutes à feu doux.", "Vérifiez que le poulet est bien cuit, puis servez avec du riz."],
    toi: "Ta mission : presser le citron vert et mélanger les épices.", note: "À préparer avec un adulte : il s'occupe du couteau et de la cocotte. Lavez-vous les mains après avoir touché le poulet cru. La poudre à colombo contient souvent de la moutarde : lisez l'étiquette en cas d'allergie." },
  mo: [
    { n: 'Le colombo géant', d: "Un plat venu de l'Inde", t: "Du poulet, des légumes, du riz blanc et une sauce jaune qui sent le soleil. Il est servi sur des feuilles de bananier.", a: "On le prépare pour les fêtes de famille, en Guadeloupe comme en Martinique. Les goûts d'Inde, d'Afrique, d'Amérique et d'Europe se retrouvent dans la même assiette." },
    { n: 'La Soufrière', d: 'Un volcan bien vivant', t: "Le sommet, là-bas, est un volcan. Avec ses 1 467 mètres, c'est la plus haute montagne des Petites Antilles. Vois-tu la vapeur qui s'échappe ?", a: "En 1976, il s'est réveillé, et des dizaines de milliers d'habitants ont dû partir pendant des mois. Aujourd'hui, des scientifiques l'écoutent jour et nuit." },
    { n: 'La case créole', d: "Une maison qui laisse passer l'air", t: "Elle est petite, en bois et pleine de couleurs. Ses volets laissent passer le vent, et la galerie, devant, donne de l'ombre.", a: "Certaines cases étaient posées sur de grosses pierres. Pour déménager, on emportait la maison entière sur une charrette !" }],
  tr: ["Tu as traversé douze régions. Il ne reste qu'une porte…", "De l'autre côté, on allume les lampions.", "Tes amis t'attendent autour de la grande table !"] },

banquet: { id: 'banquet', name: 'Le grand banquet', place: 'Autour de la grande table', date: 'Ce soir', year: 2026, banquet: true,
  np: [
    ['paris', 'Salomé', 'boulangère, de Paris', "{p} ! Te voilà ! J'ai fait les croissants deux fois plus gros, au cas où.", ["Quel plat veux-tu goûter ?", "La bouillabaisse ! Je n'ai jamais vu une soupe qui me regarde comme ça."]],
    ['normandie', 'Berthe', 'fromagère, de Normandie', "Assieds-toi près de moi, {p}. Le camembert est à point. Personne d'autre ne veut de cette place, je me demande pourquoi…", ["Quel plat veux-tu goûter ?", "La tartiflette ! Entre fromages, on se comprend."]],
    ['bretagne', 'Maëlle', 'crêpière, de Bretagne', "Demat, {p} ! J'ai apporté ma plaque. S'il reste de la place dans ton ventre, je peux en refaire douze.", ["Quel plat veux-tu goûter ?", "Le colombo. Tu imagines, dans une galette de blé noir ?"]],
    ['sologne', 'Colette', 'cuisinière, de Sologne', "La tarte est arrivée à l'endroit… enfin, à l'envers. Enfin, comme il faut ! Bonsoir, {p}.", ["Quel plat veux-tu goûter ?", "La ratatouille. Et ce soir, promis, je ne retourne rien."]],
    ['alsace', 'Odile', 'boulangère, d\'Alsace', "Bonsoir {p} ! Prends un morceau avec les doigts, c'est la règle. Et une cigogne nous a suivis, je crois.", ["Quel plat veux-tu goûter ?", "La galette de Maëlle ! Nos deux plats sont tout plats, il faut bien comparer."]],
    ['bourgogne', 'Marguerite', 'aubergiste, de Bourgogne', "Ah, {p} ! Les escargots sont partis ce matin, et ils sont arrivés juste à temps.", ["Quel plat veux-tu goûter ?", "Le croissant. Je le tremperais bien dans mon beurre à l'ail… Ne le dis pas à Salomé."]],
    ['savoie', 'Jeanne', 'restauratrice, de Savoie', "Contente de te revoir, {p} ! Il fait meilleur ici que dans la neige. Attention, le fromage est encore brûlant.", ["Quel plat veux-tu goûter ?", "Le chocolat de Bayonne, après une journée de ski. Il n'y a pas de ski ici ? Tant pis, je le bois quand même."]],
    ['nice', 'Lucie', 'cuisinière, de Nice', "{p}, mon petit rayon de soleil ! La ratatouille est encore meilleure que ce matin.", ["Quel plat veux-tu goûter ?", "Le cassoulet. Il paraît qu'il mijote encore plus longtemps que ma ratatouille !"]],
    ['marseille', 'Fanny', 'restauratrice, de Marseille', "Oh, {p} ! Tu te rappelles ? Quand ça bout…", ["On baisse !", "Voilà ! Ta place est dans ma cuisine. Je te garde un tablier."]],
    ['castelnaudary', 'Raymond', 'cuisinier, de Castelnaudary', "Té, {p} ! Le cassoulet a voyagé sur mes genoux, tout doucement. J'ai enfoncé la croûte sept fois.", ["Quel plat veux-tu goûter ?", "La tarte flambée. Elle cuit en quelques minutes ? Mais que font-ils du reste de la journée ?"]],
    ['bayonne', 'Rachel', 'chocolatière, de Bayonne', "Bonsoir {p}. Le chocolat est pour la fin du repas. Bon, d'accord : une petite tasse maintenant.", ["Quel plat veux-tu goûter ?", "La tarte Tatin, avec un filet de chocolat chaud. Colette n'a pas dit oui, mais elle n'a pas dit non."]],
    ['guadeloupe', 'Indira', 'cuisinière, de Guadeloupe', "{p}, tu as traversé un océan pour nous ! C'est moi qui viens de plus loin, alors je me sers en premier.", ["Quel plat veux-tu goûter ?", "Les escargots. J'ai un peu peur… mais ma grand-mère disait qu'il faut goûter avant de dire non."]]
  ].map(([de, n, r, hi, q]) => ({ de, n, r, hi, q: [q] })),
  // Quand le plat d'une région manque encore
  vide: "Bonsoir {p} ! Mon assiette est encore vide… Reviens me voir dans ma région, et rapporte notre plat. On t'attend pour commencer !",
  mo: [
    { n: 'La grande table', d: 'Un repas à partager', t: "Douze places, douze régions, douze histoires. Chaque plat rapporté apparaît sur la nappe, devant la personne qui te l'a confié.", a: "En 2010, l'Unesco a inscrit le « repas gastronomique des Français » à son patrimoine. Pas un plat précis : le plaisir de se réunir autour d'une table." },
    { n: 'La cloche du banquet', d: 'Ding, ding, ding !', t: "On la fait sonner quand tout le monde est là et que la table est pleine.", a: "Et chez toi, qui appelle à table ? Avec une cloche, une chanson, ou un grand « À TABLE ! » ?" }],
  tr: [] }
};

export const MOTS_TEXTES = { 'fournil': "la pièce où le boulanger prépare et cuit le pain", 'feuilletés': "faits de couches très fines, comme les pages d'un livre", 'levure': "un ingrédient vivant qui fait gonfler la pâte", 'patrimoine': "ce qu'on veut garder et transmettre à ceux qui viendront après nous", 'cailler': "devenir épais, comme un flan", 'présure': "un liquide qui fait épaissir le lait pour en faire du fromage", 'moisissure': "un champignon minuscule qui pousse sur les aliments", 'peuplier': "un grand arbre fin qui pousse près de l'eau", 'chaume': "de la paille ou des roseaux posés sur un toit", 'colombages': "les poutres de bois visibles sur les murs d'une maison", 'abbaye': "la maison où vivent et prient des moines ou des religieuses", 'marées|marée': "la mer qui monte et descend chaque jour", 'granit': "une roche très dure", 'gabelle': "un impôt sur le sel, qui a disparu après la Révolution", 'impôt': "l'argent que les habitants versent pour les dépenses du pays", 'céréale': "une plante dont on mange les grains, comme le blé, le riz ou le maïs", 'reinette|reinettes': "une pomme parfumée, à la peau parfois un peu rugueuse", 'brame': "le cri du cerf en automne", 'maraîchère': "une personne qui cultive des légumes pour les vendre", 'braises': "les morceaux de bois rouges et brûlants qui restent après les flammes", 'gousse': "un petit morceau de la tête d'ail", 'espèce': "un groupe d'animaux ou de plantes qui se ressemblent et peuvent avoir des petits ensemble", 'vernis': "une couche brillante qui protège", 'mijote|mijoter|mijotait': "cuire longtemps, à feu doux", 'botaniste': "une personne qui étudie les plantes", 'galets': "des cailloux polis par la mer", 'ragoût': "un plat de viande ou de légumes cuit longtemps dans une sauce", 'rascasse': "un poisson rouge de Méditerranée, couvert d'épines", 'charte': "un texte qui fixe des règles, signé par tout un groupe", 'confit': "cuit et conservé dans la graisse", 'cassole': "un plat creux en terre cuite, étroit en bas et large en haut", 'bactéries': "des êtres vivants minuscules ; beaucoup vivent dans ton ventre et t'aident à digérer", 'éoliennes': "de grandes hélices qui fabriquent de l'électricité avec le vent", 'cabosse': "le gros fruit du cacaoyer", 'fève': "la graine du cacaoyer, qui sert à faire le chocolat", 'fermenter': "changer de goût grâce à des êtres vivants minuscules, pendant plusieurs jours", 'giraumon': "une citrouille des Antilles", 'christophine': "un légume vert pâle en forme de poire", 'aboli': "supprimé par la loi", 'esclavage': "le fait de priver des personnes de liberté et de les forcer à travailler, comme si elles étaient des objets", 'galerie': "une terrasse couverte, le long de la maison" };
