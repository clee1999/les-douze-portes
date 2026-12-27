// La plongée : bulle autour de la tête, lanterne à la main, fils de lumière, et le moment où tout s'allume.
import { T, clamp, lerp, smooth } from './kit.js';
import { wool, LANT, LANTC, ONDE, ECLAT, LAMPC } from './laine.js';
import { bulle } from './bleu-lieux.js';
const S = Math.sin, C = Math.cos, vA = new T.Vector3(), vB = new T.Vector3();
const FEU = new T.Color('#ffa24a');

// Remet la lumière ordinaire, pour les mondes sur la terre ferme
export function surTerre() { LANT.value.set(0, 0, 0, 0); ONDE.value.set(0, 0, 0, 0); ECLAT.value.set(1, 1, 0); LAMPC.value.copy(FEU); }

export class Plongee {
  constructor(w, me, o) {
    const N = w.look.nage, R = !!N.reveil; Object.assign(this, { w, me, o, sec: !!N.sec, surprise: R, t: 0, phase: R ? 'calme' : 'eveil', p: 0, feu: N.feu ?? 1, veille: R ? .2 : 1, bras: 0 }); w.calme = o.calme; w.eclat = R ? .35 : 1;
    this.bulle = bulle(.6); this.bulle.position.y = .32; this.bulle.visible = !this.sec; me.J.head.add(this.bulle);
    const pk = w.pk; this.lant = new T.Mesh(pk.lanterneB, wool()); this.lant.scale.setScalar(1.05); w.group.add(this.lant);
    this.fils = o.fils.map((c, i) => { const m = new T.InstancedMesh(pk.filL, wool(), 1); m.setMatrixAt(0, new T.Matrix4()); m.setColorAt(0, new T.Color(c)); m.frustumCulled = false; m.visible = o.dons.includes(i) && !o.gagne; w.group.add(m); return { m, vol: 1, de: new T.Vector3() }; });
    this.tresse = new T.Mesh(pk.tresse, wool()); this.tresse.visible = false; w.group.add(this.tresse); this.tr = -1; this.force = o.gagne ? 1.35 : 1;
    this.bulles = new T.InstancedMesh(new T.SphereGeometry(1, 10, 8), bulle(1).material, 14); this.bulles.frustumCulled = false; this.bulles.renderOrder = 7; w.group.add(this.bulles); this.bq = Array.from({ length: 14 }, () => ({ v: 9, x: 0, y: 0, z: 0, s: 0 })); this.bn = 0; this.bt = 1; this.obj = new T.Object3D();
    LANTC.value.set('#ffd7a0'); LAMPC.value.copy(FEU); this.pose(0, o.P);
  }
  souffle(P, n = 1) { for (let i = 0; i < n; i++) { const b = this.bq[this.bn++ % 14]; Object.assign(b, { v: 0, x: P.x + (Math.random() - .5) * .5, y: P.y + 1.5 + Math.random() * .3, z: P.z + (Math.random() - .5) * .5, s: .025 + Math.random() * .05 }); } }
  // Un fil quitte l'animal et rejoint la lanterne
  don(i, q) { const f = this.fils[i]; f.de.set(q.x, q.top - .5, q.z); f.vol = 0; f.m.visible = true; }
  gagner() { this.tr = 0; }
  // Pendant la surprise, aucun bouton ne s'affiche
  get noir() { return this.phase === 'noir' || this.phase === 'onde' && this.p < 4; }
  get occupe() { return this.phase === 'noir' || this.phase === 'onde'; }
  // Déclenche une seule fois, à l'entrée de la clairière de la grande méduse
  reveil() { if (this.phase !== 'calme') return; this.phase = 'noir'; this.p = 0; this.o.son.eteint(); this.o.dire('Ta lanterne s\'éteint…', 3.4); }
  pose(dt, P) {
    const A = this.me.J.arms[1], g = this.me.group; g.updateWorldMatrix(true, true); vA.set(.0, -.16, .03); A[1].localToWorld(vA); this.lant.position.lerp(vA, dt ? Math.min(1, dt * 22) : 1); if (this.lant.position.distanceTo(vA) > .35) this.lant.position.copy(vA);
    this.lant.rotation.set(S(this.t * 1.7) * .1 + clamp((vA.z - (this.az ?? vA.z)) * -4, -.4, .4), P.a, S(this.t * 1.3) * .08); this.az = vA.z;
  }
  // Appelé après l'animation du personnage : le bras tient la lanterne levée
  update(dt, t, P, mode, talk) {
    this.t = t; const { w, me } = this, H = mode === 'talk' || mode === 'play'; if (H) { const [A, F] = me.J.arms[1]; A.rotation.x = -.62 + S(t * 1.5) * .03; A.rotation.z = .3; F.rotation.x = -.8; }
    this.pose(dt, P);
    if (mode === 'play' && this.phase === 'calme' && Math.hypot(P.x, P.z + 6) < 11.2) this.reveil();
    if (this.phase === 'noir') { this.p += dt; const p = this.p, calme = this.o.calme; this.feu = p < .9 && !calme ? clamp(1 - p / .9) * (.55 + .45 * Math.sign(S(p * 31))) : clamp(1 - p / .9); this.veille = .2 * clamp(1 - p / 1.1); w.eclat = .35 * clamp(1 - p / 1.1); w.amb = lerp(1, .16, clamp(p / 1.2)); if (p > 2.7) { this.phase = 'onde'; this.p = 0; ONDE.value.set(P.x, P.y + 1, P.z, .01); this.o.son.eveil(); this.o.dire('…et tout s\'allume autour de toi !', 6.5); } }
    else if (this.phase === 'onde') { this.p += dt; const p = this.p; ONDE.value.w = .01 + p * (7 + p * 2.2); w.eclat = clamp(p / 2) * 1.25; w.amb = lerp(.16, .6, smooth(0, 5, p)); this.feu = smooth(6, 8.5, p); if (p > 6) w.amb = lerp(.6, 1, smooth(6, 9, p)); if (p > 9) { this.phase = 'eveil'; this.veille = 1; w.amb = 1; w.eclat = 1.1; ONDE.value.w = 0; } }
    // Fils et tresse
    const L = this.lant.position; let k = 0; this.fils.forEach((f, i) => { if (!f.m.visible) return; if (f.vol < 1) { f.vol = Math.min(1, f.vol + dt / 1.7); if (f.vol === 1) { this.o.son.found(); this.eclair = 1; } } const u = f.vol * f.vol * (3 - 2 * f.vol), a = t * 1.5 + i * 2.094, serre = this.tr >= 0 ? clamp(1 - this.tr / 1.2) : 1; vB.set(L.x + S(a) * .34 * serre, L.y - .2 + S(t * 2 + i) * .07 + (this.tr >= 0 ? smooth(0, 1.2, this.tr) * 1.1 : 0), L.z + C(a) * .34 * serre); f.m.position.copy(f.de).lerp(vB, u); if (f.vol < 1) f.m.position.y += S(u * Math.PI) * 1.1; f.m.rotation.set(t * 1.2 + i, t * .9, 0); f.m.scale.setScalar(lerp(1.5, .62, u)); });
    if (this.tr >= 0) { this.tr += dt; const q = this.tr; if (q > 1.2) { this.fils.forEach(f => f.m.visible = false); this.tresse.visible = q < 5.4; const v = smooth(4, 5.4, q); this.tresse.position.set(L.x, L.y + lerp(.9, -.2, v), L.z); this.tresse.rotation.y = t * 2.4; this.tresse.scale.setScalar(smooth(1.2, 1.9, q) * lerp(1, .05, v)); if (q >= 5.4) { this.tr = -1; this.eclair = 1.6; this.force = 1.35; this.o.son.eveil(); } } }
    // Lumière portée : placée un peu au-dessus de la main, pour éclairer aussi le personnage
    this.eclair = Math.max(0, (this.eclair || 0) - dt * .8); const F = this.feu * (this.force + this.eclair * .7) * (.96 + .04 * S(t * 7.3) * S(t * 3.1)); LANT.value.set(L.x, L.y + .25, L.z, F); ECLAT.value.set(this.phase === 'eveil' ? 1 : this.veille, Math.max(this.surprise ? 0 : .85, Math.min(1.25, this.phase === 'noir' || this.phase === 'onde' ? this.feu : F)), 1); LAMPC.value.copy(FEU).multiplyScalar(this.phase === 'noir' || this.phase === 'onde' ? this.feu : 1);
    // Bulles d'air
    if (this.sec) return; if ((this.bt -= dt) < 0) { this.bt = 2.2 + Math.random() * 3.5; this.souffle(P, 3); this.o.son.bulle(); } this.bq.forEach((b, i) => { b.v += dt; const o = this.obj; o.position.set(b.x + S(b.v * 5 + i) * .08, b.y + b.v * (1.1 + b.s * 6), b.z + C(b.v * 4 + i) * .08); o.scale.setScalar(b.v < 4 ? b.s * (1 + b.v * .15) : 1e-5); o.updateMatrix(); this.bulles.setMatrixAt(i, o.matrix); }); this.bulles.instanceMatrix.needsUpdate = true;
  }
}
