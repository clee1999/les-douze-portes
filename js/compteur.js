// Compteur de visites anonyme (GoatCounter). Seule la porte ouverte est envoyée : jamais le prénom, le personnage ni la progression.
// CODE : le nom choisi sur goatcounter.com. Tant qu'il est vide, rien n'est envoyé.
const CODE = 'les-douze-portes';
// Le compteur ne marche qu'à l'adresse publique du jeu, pas pendant les essais.
const ADRESSE = 'clee1999.github.io', CLE = 'douze-portes-sans-compteur';

let refus = false; try { refus = localStorage.getItem(CLE) === '1'; } catch { }
export const compte = () => !refus;
export function compter(oui) { refus = !oui; try { oui ? localStorage.removeItem(CLE) : localStorage.setItem(CLE, '1'); } catch { } }

export function visite(chemin, titre) {
  if (!CODE || refus || location.hostname !== ADRESSE) return;
  const q = new URLSearchParams({ p: '/' + chemin, t: titre, rnd: Math.random().toString(36).slice(2, 7) }); if (navigator.webdriver) q.set('b', '153');
  // Un compteur en panne ou bloqué ne doit jamais gêner le jeu.
  try { fetch(`https://${CODE}.goatcounter.com/count?${q}`, { mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true }).catch(() => { }); } catch { }
}
