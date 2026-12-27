// L'étagère en bois : une maquette de laine par monde, sous cloche de verre.
import { T, clock } from './kit.js';
const verre = () => new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { k: { value: 0 } }, vertexShader: 'varying vec3 n,v,p; void main(){ vec4 q=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); v=normalize(-q.xyz); p=position; gl_Position=projectionMatrix*q; }', fragmentShader: 'varying vec3 n,v,p; uniform float k; void main(){ float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.6); float a=atan(p.x,p.z); float r=smoothstep(.1,0.,abs(a+.62))*smoothstep(.5,1.,p.y)*smoothstep(2.7,1.9,p.y)*.34+smoothstep(.035,0.,abs(a+.42))*smoothstep(.6,1.,p.y)*smoothstep(2.4,1.8,p.y)*.22; vec3 c=mix(vec3(.72,.86,1.),vec3(1.,.95,.84),smoothstep(0.,3.,p.y)); gl_FragColor=vec4(c*1.25,clamp(f*.62+r+.035+k*.08,0.,.85)); }' });
const PROFIL = [[1.24, .3], [1.24, 1.7], [1.2, 2.05], [1.06, 2.42], [.82, 2.7], [.5, 2.88], [.2, 2.95], [.001, 2.96]];

export function monterEtagere(w, mondes, plats) {
  const G = w.group, boules = [], add = (n, x, y, z, s = 1, ry = 0, dans = G) => { if (!w.pk?.[n]) return null; const m = new T.Mesh(w.pk[n], w.lainage); m.position.set(x, y, z); m.rotation.y = ry; Array.isArray(s) ? m.scale.set(...s) : m.scale.setScalar(s); m.castShadow = n !== 'mur' && n !== 'guirlande'; m.receiveShadow = true; dans.add(m); return m; };
  add('mur', 0, 0, -2.5); const P = [add('planche', 0, 0, 0), add('planche', 0, 0, 0)], deco = [add('pelote', 0, 0, 0), add('guirlande', 0, 0, -1.9)];
  mondes.forEach((m, i) => {
    const g = new T.Group(); G.add(g); add('pied', 0, 0, 0, 1, 0, g); const b = { m, i, g, y: 0, tourne: null, v: null };
    if (m.voile) add(m.voile, 0, .3, 0, .94, 0, g);
    else { const t = b.tourne = new T.Group(); g.add(t); add(m.maquette, 0, 0, 0, 1, 0, t); if (m.plats) { add('bougies', 0, 1.05, 0, 1, 0, t); plats.forEach((p, j) => { const n = plats.length, c = n > 8 ? (j < 8 ? 8 : n - 8) : n, R = n === 1 ? 0 : j < 8 ? .66 : .27, a = (j % 8) / c * 6.283 + (j < 8 ? 0 : .4); add('plat_' + p.id, Math.sin(a) * R, 1.05, Math.cos(a) * R, n === 1 ? 1 : .42, a, t); }); } const v = b.v = new T.Mesh(new T.LatheGeometry(PROFIL.map(q => new T.Vector2(...q)), 40), verre()); v.renderOrder = 8; g.add(v); add('bouton', 0, 2.95, 0, 1, 0, g); }
    boules.push(b); w.lamps.push([0, 1.2, 1.6, .5]);
  });
  const E = { boules, haut: false, choix: -1, larg: 1,
    placer(W, H) {
      const v = E.haut = W < H; boules.forEach((b, i) => { b.g.position.set(v ? (i % 2 ? 1.62 : -1.62) : -4.86 + i * 3.24, v ? (i < 2 ? 2.35 : -2.6) : 0, 0); }); P.forEach((p, i) => { if (!p) return; p.visible = v || !i; p.position.set(0, v ? (i ? -2.6 : 2.35) : 0, 0); p.scale.set(v ? .56 : 1.02, 1, 1); });
      if (deco[0]) { deco[0].position.set(v ? 0 : 6.1, v ? -2.6 : 0, v ? 1.05 : .75); deco[0].scale.setScalar(v ? .42 : .62); } if (deco[1]) { deco[1].position.set(0, v ? 6.5 : 4.15, -1.9); deco[1].scale.setScalar(v ? .5 : 1); }
    },
    camera(cam, vP, vT, W, H) {
      const t = Math.tan(cam.fov * Math.PI / 360), a = W / H, b = boules[E.choix];
      if (b) { const p = b.g.position; if (E.haut) { const d = 5.4 / t; vP.set(p.x * .9, p.y + d * .24, d); vT.set(p.x, p.y - .9, 0); } else { const d = 2.9 / t, s = t * d * a * .42; vP.set(p.x + s, p.y + 1.15 + d * .17, d); vT.set(p.x + s, p.y + 1.15, 0); } }
      else if (E.haut) { const d = Math.max(3.5 / (t * a), 6.9 / t); vP.set(0, 1.1 + d * .07, d); vT.set(0, .75, 0); } else { const d = Math.max(6.9 / (t * a), 3.2 / t); vP.set(0, 1.1 + d * .13, d); vT.set(0, 1.12, 0); }
    },
    trouver(cam, x, y) { const r = new T.Raycaster(); r.setFromCamera(new T.Vector2(x, y), cam); let k = -1, d = 1e9; boules.forEach((b, i) => { const s = new T.Sphere(b.g.position.clone().setY(b.g.position.y + 1.4), 1.5), p = r.ray.intersectSphere(s, new T.Vector3()); if (p) { const q = p.distanceTo(cam.position); if (q < d) { d = q; k = i; } } }); return k; },
    vivre(calme) { const t = clock.value; for (const b of boules) { if (b.tourne) b.tourne.rotation.y = calme ? -.25 : Math.sin(t * .35 + b.i) * .55 - .1; const on = E.choix === b.i; if (b.v) b.v.material.uniforms.k.value = on ? 1 : 0; } } };
  return E;
}
