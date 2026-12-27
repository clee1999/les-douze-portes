// Les mondes posés sur l'étagère. Chaque monde a ses portes, ses couleurs et sa propre progression.
import { ERAS } from './content.js';
import { TABLEE } from './tablee.js';

export const MONDES = [
  { id: 'france', nom: "L'histoire de France", court: 'Douze époques', portes: ERAS, maquette: 'mFrance',
    texte: "Douze portes et vingt mille ans d'histoire. Promène-toi dans chaque époque, parle aux habitants et observe les monuments.",
    portail: ['#d98a3c', '#c8503c', '#a83040', '#2f5fc4', '#d9a24a', '#e2b13d', '#c8302c', '#3f7a56', '#2f8a88', '#7a7f8e', '#3a63a8', '#e8488b', '#b48cff'],
    depart: 'Le XXIe siècle', arrivee: 'Le XXIe siècle', vers: 'Vers le XXIe siècle', entrer: 'Entrer dans cette époque', rentrer: 'Rentrer chez toi', toutfini: 'Tu as tout découvert ici. Le dernier portail te ramène chez toi.',
    debut: ['Tu quittes ton époque. Tes vêtements et ton prénom voyagent avec toi.', 'Promène-toi, parle aux habitants, observe les lieux.', "Un portail mène toujours à l'époque suivante, un autre à la précédente."],
    note: 'Les personnages célèbres ont existé ; leurs répliques sont imaginées à partir de faits historiques. Les autres habitants sont inventés. Les lieux sont réduits et rapprochés pour la promenade.' },
  { id: 'tablee', nom: 'La Grande Tablée', court: 'Les plats des régions', portes: TABLEE, maquette: 'mTable', plats: true,
    texte: "Ce soir, un immense banquet est prévu, mais la table est vide ! Derrière chaque porte, il y a une région et son plat. À toi de rapporter les douze plats.",
    portail: ['#e0a24a', '#7fae4e', '#4a86b8', '#c8702c', '#c8403a', '#8a4a6a', '#6f9fd8', '#f0b23c', '#2f8fc4', '#c8884a', '#7a4a34', '#2fb4a4', '#e8688a', '#ffc860'],
    depart: "L'étagère des mondes", arrivee: "L'étagère des mondes", vers: "Vers l'étagère des mondes", entrer: 'Entrer dans cette région', rentrer: "Revenir devant l'étagère", toutfini: "Tout le monde t'a dit bonsoir. Le portail te ramène devant l'étagère des mondes.",
    debut: ['Trois habitants ont chacun un ingrédient à te donner.', 'Réunis les trois ingrédients, puis réponds à « vrai ou légende ? ».', 'Tu gagneras le plat pour la grande table, et sa recette pour la cuisiner chez toi.'],
    gagne: ['Douze plats, douze régions : la table est pleine, grâce à toi !', 'Toutes les recettes restent dans ton carnet.', 'Et maintenant, laquelle vas-tu cuisiner chez toi ?'], perdu: ['La grande table garde les plats que tu as déjà rapportés.', 'Il en manque encore : les portes restent ouvertes, reviens quand tu veux.', 'Tes recettes sont rangées dans ton carnet.'],
    note: "Les habitants et le village sont imaginés. Les plats, les lieux célèbres et leurs histoires sont vrais." },
  { id: 'voile1', nom: 'Bientôt', voile: 'voileA' }, { id: 'voile2', nom: 'Bientôt', voile: 'voileB' }];
