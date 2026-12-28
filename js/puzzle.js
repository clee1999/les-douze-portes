// Le puzzle d'un monde : douze pièces à gagner, puis à poser soi-même sur le tableau.
const NS = 'http://www.w3.org/2000/svg', C = 4, L = 3, N = C * L, U = 100;
// Case de chaque porte : dans le désordre, pour que l'image reste une surprise
const CASE = [5, 0, 10, 3, 8, 6, 1, 11, 4, 9, 2, 7];
const S = (n, a = {}, dans) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); dans?.append(e); return e; };
// Sens des languettes entre deux cases voisines
const sens = (a, b) => (a * 7 + b * 13 + (a ^ b)) % 2 ? 1 : -1;
const LANG = [['L', .38, 0], ['C', .42, 0, .45, .03, .42, .08], ['C', .33, .25, .67, .25, .58, .08], ['C', .55, .03, .58, 0, .62, 0], ['L', 1, 0]];
function bord(ax, ay, bx, by, s) { if (!s) return `L${bx} ${by}`; const dx = bx - ax, dy = by - ay; return LANG.map(([c, ...p]) => { let o = c; for (let i = 0; i < p.length; i += 2) o += ` ${(ax + dx * p[i] + dy * p[i + 1] * s).toFixed(1)} ${(ay + dy * p[i] - dx * p[i + 1] * s).toFixed(1)}`; return o; }).join(''); }
function contour(k) {
  const x = k % C, y = k / C | 0, X = x * U, Y = y * U, v = (n, ok) => ok ? (k < n ? sens(k, n) : -sens(n, k)) : 0;
  return `M${X} ${Y}` + bord(X, Y, X + U, Y, v(k - C, y > 0)) + bord(X + U, Y, X + U, Y + U, v(k + 1, x < C - 1)) + bord(X + U, Y + U, X, Y + U, v(k + C, y < L - 1)) + bord(X, Y + U, X, Y, v(k - 1, x > 0)) + 'Z';
}

// o : { image, gagnees: [portes], posees: [portes], poser(porte, reste), rate() }
export function monterPuzzle(el, o) {
  const haut = innerWidth < innerHeight, svg = S('svg', { viewBox: haut ? '-12 -12 424 446' : '-12 -12 548 324', role: 'img', 'aria-label': `Puzzle : ${o.posees.length} pièces posées sur ${N}` }), defs = S('defs', {}, svg), id = 'pz' + Math.random().toString(36).slice(2, 7);
  S('rect', { x: -10, y: -10, width: 420, height: 320, rx: 16, class: 'fond' }, svg);
  const trous = [], dessous = S('g', {}, svg), dessus = S('g', {}, svg), sac = S('g', {}, svg);
  for (let k = 0; k < N; k++) { const d = contour(k); S('path', { d }, S('clipPath', { id: id + k }, defs)); const t = trous[k] = S('path', { d, class: 'trou' }, dessous); t.onclick = () => choisie && essayer(choisie, k); }
  const piece = (porte, dans) => { const k = CASE[porte], g = S('g', { class: 'piece' }, dans); S('image', { href: o.image, x: 0, y: 0, width: C * U, height: L * U, preserveAspectRatio: 'xMidYMid slice', 'clip-path': `url(#${id + k})` }, g); S('path', { d: contour(k), class: 'couture' }, g); return Object.assign(g, { porte, k, cx: (k % C + .5) * U, cy: ((k / C | 0) + .5) * U }); };
  o.posees.forEach(p => piece(p, dessus)); const fini = () => { svg.classList.add('fini'); svg.setAttribute('viewBox', '-12 -12 424 324'); }; if (o.posees.length === N) fini();
  let reste = o.gagnees.filter(p => !o.posees.includes(p)), main = [], choisie = null, faits = o.posees.length;
  const va = (g, x, y, s) => g.style.transform = `translate(${x}px,${y}px) scale(${s}) translate(${-g.cx}px,${-g.cy}px)`;
  const ranger = () => { while (main.length < 3 && reste.length) main.push(prendre(reste.shift())); main.forEach((g, i) => { const n = main.length, q = (i - (n - 1) / 2) * (n > 2 ? 118 : 130); haut ? va(g, 200 + q, 374, n > 1 ? .78 : .92) : va(g, 474, 150 + q * .84, n > 1 ? .72 : .86); }); };
  const viser = g => { choisie = g; main.forEach(q => q.classList.toggle('prise', q === g)); };
  function essayer(g, k) { if (g.k === k) return poser(g); g.rates = (g.rates || 0) + 1; trous[g.k].classList.add('brille'); ranger(); o.rate?.(); }
  function poser(g) { viser(null); main = main.filter(q => q !== g); g.classList.add('posee'); g.style.transform = 'none'; trous[g.k].classList.remove('brille'); dessus.append(g); g.onpointerdown = null; if (++faits === N) fini(); ranger(); o.poser(g.porte, main.length + reste.length, faits); }
  function prendre(porte) {
    const g = piece(porte, sac); let p = null; const pt = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    g.onpointerdown = e => { e.preventDefault(); const a = pt(e); p = { x: a.x, y: a.y, d: 0 }; sac.append(g); g.setPointerCapture(e.pointerId); g.classList.add('tire'); viser(g); };
    g.onpointermove = e => { if (!p) return; const a = pt(e); p.d = Math.max(p.d, Math.hypot(a.x - p.x, a.y - p.y)); if (p.d > 5) va(g, a.x, a.y - (e.pointerType === 'touch' ? 26 : 0), 1), p.ax = a.x, p.ay = a.y - (e.pointerType === 'touch' ? 26 : 0); };
    g.onpointerup = g.onpointercancel = e => { if (!p) return; const q = p; p = null; g.classList.remove('tire'); if (q.d <= 5 || e.type === 'pointercancel') { ranger(); return; } if (Math.hypot(q.ax - g.cx, q.ay - g.cy) < 46) poser(g); else if (q.ax > 0 && q.ax < C * U && q.ay > 0 && q.ay < L * U) essayer(g, -1); else ranger(); };
    return g;
  }
  ranger(); if (main.length) viser(main[0]); el.replaceChildren(svg);
  return { aider() { const g = choisie || main[0]; if (g) poser(g); }, get reste() { return main.length + reste.length; } };
}
