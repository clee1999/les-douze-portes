// Les mondes posés sur l'étagère. Chaque monde a ses portes, ses couleurs et sa propre progression.
import { ERAS } from './content.js';
import { TABLEE } from './tablee.js';
import { BLEU } from './bleu.js';
const s = n => n > 1 ? 's' : '';

export const MONDES = [
  { id: 'france', nom: "L'histoire de France", court: 'Douze époques', portes: ERAS, maquette: 'mFrance',
    texte: "Douze portes et vingt mille ans d'histoire. Promène-toi dans chaque époque, parle aux habitants et observe les monuments.",
    portail: ['#d98a3c', '#c8503c', '#a83040', '#2f5fc4', '#d9a24a', '#e2b13d', '#c8302c', '#3f7a56', '#2f8a88', '#7a7f8e', '#3a63a8', '#e8488b', '#b48cff'],
    depart: 'Le XXIe siècle', arrivee: 'Le XXIe siècle', vers: 'Vers le XXIe siècle', entrer: 'Entrer dans cette époque', rentrer: 'Rentrer chez toi', toutfini: 'Tu as tout découvert ici. Le dernier portail te ramène chez toi.',
    debut: ['Tu quittes ton époque. Tes vêtements et ton prénom voyagent avec toi.', 'Promène-toi, parle aux habitants, observe les lieux.', "Un portail mène toujours à l'époque suivante, un autre à la précédente."],
    note: 'Les personnages célèbres ont existé ; leurs répliques sont imaginées à partir de faits historiques. Les autres habitants sont inventés. Les lieux sont réduits et rapprochés pour la promenade.' },
  { id: 'tablee', nom: 'La Grande Tablée', court: 'Les plats des régions', portes: TABLEE, maquette: 'mTable', plats: true,
    gain: { cherche: 'Ingrédients', gagne: 'Plat gagné', trois: 'Tu as les trois ingrédients !', bravo: 'Plat gagné !', voir: 'Voir la recette', un: 'Ta recette', des: 'Tes recettes', etat: n => n ? `${n} plat${s(n)} sur 12` : 'La table est vide', fin: 'Le banquet est fini', deja: 'Le plat de cette région est déjà sur la grande table.', pasencore: "Le plat de cette région n'est pas encore sur la grande table.",
      recit: n => n > 11 ? 'La table est pleine : douze plats, douze régions ! Tu peux revenir quand tu veux.' : `Le banquet se prépare : ${n > 1 ? n + ' plats sont déjà' : 'un plat est déjà'} sur la grande table. Il en manque encore ${12 - n}.` },
    texte: "Ce soir, un immense banquet est prévu, mais la table est vide ! Derrière chaque porte, il y a une région et son plat. À toi de rapporter les douze plats.",
    portail: ['#e0a24a', '#7fae4e', '#4a86b8', '#c8702c', '#c8403a', '#8a4a6a', '#6f9fd8', '#f0b23c', '#2f8fc4', '#c8884a', '#7a4a34', '#2fb4a4', '#e8688a', '#ffc860'],
    depart: "L'étagère des mondes", arrivee: "L'étagère des mondes", vers: "Vers l'étagère des mondes", entrer: 'Entrer dans cette région', rentrer: "Revenir devant l'étagère", toutfini: "Tout le monde t'a dit bonsoir. Le portail te ramène devant l'étagère des mondes.",
    debut: ['Trois habitants ont chacun un ingrédient à te donner.', 'Réunis les trois ingrédients, puis réponds à « vrai ou légende ? ».', 'Tu gagneras le plat pour la grande table, et sa recette pour la cuisiner chez toi.'],
    gagne: ['Douze plats, douze régions : la table est pleine, grâce à toi !', 'Toutes les recettes restent dans ton carnet.', 'Et maintenant, laquelle vas-tu cuisiner chez toi ?'], perdu: ['La grande table garde les plats que tu as déjà rapportés.', 'Il en manque encore : les portes restent ouvertes, reviens quand tu veux.', 'Tes recettes sont rangées dans ton carnet.'],
    note: "Les habitants et le village sont imaginés. Les plats, les lieux célèbres et leurs histoires sont vrais." },
  { id: 'bleu', nom: 'Le Grand Bleu', court: 'Les profondeurs de la mer', portes: BLEU, maquette: 'mBleu', debuter: 'Descendre sur la plage',
    gain: { cherche: 'Fils de lumière', gagne: 'Lueur gagnée', trois: 'Tu as les trois fils de lumière !', bravo: 'La lueur a rejoint ta lanterne !', voir: "Voir l'expérience", un: 'Ton expérience', des: 'Tes expériences', etat: n => n ? `${n} lueur${s(n)} sur 12` : 'Le phare est éteint', fin: 'Tu remontes à la surface', deja: 'La lueur de cette profondeur brille déjà dans ta lanterne.', pasencore: "La lueur de cette profondeur n'est pas encore dans ta lanterne.",
      recit: n => n > 11 ? 'Tes douze lueurs sont réunies : le grand phare peut briller de toutes ses forces ! Tu peux replonger quand tu veux.' : `${n > 1 ? n + ' lueurs brillent' : 'Une lueur brille'} déjà dans ta lanterne. Il en manque encore ${12 - n} pour que le grand phare brille de toutes ses forces.` },
    texte: "Ce soir, le grand phare s'est éteint ! La tempête a emporté ses douze lueurs au fond de la mer. Maé, qui garde le phare, te confie une lanterne. À toi de descendre les chercher.",
    portail: ['#7fe0d8', '#4fc8a8', '#ff9a8a', '#9ab84a', '#4a9ab8', '#a8e4ff', '#3f8ae8', '#3a5cf0', '#b84a6a', '#ff8a3c', '#8a6ae0', '#5a5ae8', '#ffd45e', '#ffc860'], depart: "L'étagère des mondes", arrivee: "L'étagère des mondes", vers: "Vers l'étagère des mondes", entrer: "Plonger", rentrer: "Revenir devant l'étagère", toutfini: "Tout le monde t'a dit bonsoir. Le portail te ramène devant l'étagère des mondes.",
    debut: ['Maé te confie une lanterne vide, et une bulle pour respirer sous la mer.', 'À chaque profondeur, trois habitants ont un fil de lumière à te donner.', 'Réunis les trois fils, puis réponds à « vrai ou légende ? ». Ils deviendront une lueur pour le grand phare.'],
    gagne: ['Douze lueurs, douze profondeurs : le grand phare brille, grâce à toi !', 'Tous les bateaux sont rentrés au port.', 'Tes expériences restent dans ton carnet. Laquelle vas-tu essayer chez toi ?'], perdu: ['Le phare garde les lueurs que tu as déjà rapportées.', 'Il en manque encore : les portes restent ouvertes, redescends quand tu veux.', 'Tes expériences sont rangées dans ton carnet.'],
    note: "Les habitants qui parlent sont imaginés, et la laine grossit les plus petits. Les animaux, leurs lumières et les profondeurs sont vrais." },
  { id: 'voile2', nom: 'Bientôt', voile: 'voileB' }];
