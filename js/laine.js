// La matière laine : cinq mailles modélisées et rendues dans Blender (jersey, crochet, cordelette, bouclette, feutre),
// un seul matériau pour tout le décor et les personnages, et une carte de lumière pour les lanternes.
import { T, clock, STYLE, LAYER } from './kit.js';

export const SPANL = 140, YARN = { value: null }, LAMP = { value: null }, LAMPC = { value: new T.Color('#ffa24a') }, RIM = { value: new T.Color('#ffe2cc') }, GLOW = { value: 1.5 };
// Sous la mer : la lanterne portée (position, force), l'onde qui réveille les lumières (centre, rayon) et l'éclat des lumières froides, chaudes, frôlées
export const LANT = { value: new T.Vector4() }, LANTC = { value: new T.Color('#ffd7a0') }, ONDE = { value: new T.Vector4() }, ECLAT = { value: new T.Vector3(1, 1, 0) };
const NAMES = ['jersey', 'crochet', 'cordes', 'bouclette', 'feutre'], N = 512;
const img = src => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ko(new Error(src)); i.src = src; });
export const url = f => new URL('../laine/' + f, import.meta.url).href;

/* ---------- Chargement ---------- */
export const yarnReady = (async () => {
  const d = new Uint8Array(N * N * 4 * NAMES.length), c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d', { willReadFrequently: true });
  const I = await Promise.all(NAMES.map(n => img(url(n + '.webp'))));
  I.forEach((im, k) => { g.setTransform(1, 0, 0, -1, 0, N); g.drawImage(im, 0, 0, N, N); d.set(g.getImageData(0, 0, N, N).data, k * N * N * 4); });
  const t = new T.DataArrayTexture(d, N, N, NAMES.length); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = 2; t.needsUpdate = true; YARN.value = t; return true;
})().catch(e => { console.warn('Laine indisponible', e); return false; });

const lin = new Float32Array(256).map((_, i) => { const c = i / 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; });
const buf = s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < u.length; i++) u[i] = b.charCodeAt(i); return u.buffer; };
function geometry(p) {
  const g = new T.BufferGeometry(), n = p.n, q = new Uint16Array(buf(p.p)), P = new Float32Array(n * 3), c8 = new Uint8Array(buf(p.c)), C = new Uint16Array(n * 3), M = new Float32Array(n * 2), u = new Uint16Array(buf(p.u)), U = new Float32Array(n * 2), I = p.big ? new Uint32Array(buf(p.i)) : new Uint16Array(buf(p.i));
  for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { P[i * 3 + k] = p.lo[k] + q[i * 3 + k] / 65535 * p.sp[k]; C[i * 3 + k] = lin[c8[i * 4 + k]] * 65535; } M[i * 2 + 1] = c8[i * 4 + 3] / 255; U[i * 2] = u[i * 2] / 65535 * p.usp; U[i * 2 + 1] = u[i * 2 + 1] / 65535 * p.usp; }
  for (const [m, a, l] of p.g) for (let i = a; i < a + l; i++) M[I[i] * 2] = LAYER[m];
  g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(new Int8Array(buf(p.nn)), 3, true)); g.setAttribute('color', new T.BufferAttribute(C, 3, true)); g.setAttribute('aUv', new T.BufferAttribute(U, 2)); g.setAttribute('aMat', new T.BufferAttribute(M, 2)); g.setIndex(new T.BufferAttribute(I, 1)); g.userData.lamps = p.lamps; return g;
}
const packs = {};
// Modèles d'une époque : { nom: BufferGeometry }
export function loadPack(name) { return packs[name] ||= fetch(url(name + '.json')).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(j => { const o = {}; for (const k in j.protos) o[k] = geometry(j.protos[k]); return packs[name].data = o; }).catch(e => { console.warn('Modèles indisponibles', name, e); delete packs[name]; return null; }); }
export const pack = name => packs[name]?.data || null;

/* ---------- Matériau ---------- */
// Ombres : cinq prélèvements tournés au hasard au lieu de dix-sept, le grain se confond avec la laine.
const SHADOW = T.ShaderChunk.shadowmap_pars_fragment.replace('defined( SHADOWMAP_TYPE_PCF )', 'defined( YARN_NEVER )').replace(/shadow = texture2DCompare\( shadowMap, shadowCoord\.xy, shadowCoord\.z \);/, `{ float an=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.2832; vec2 tx=shadowRadius*1.7/shadowMapSize; shadow=0.; for(int i=0;i<5;i++){ float a=an+float(i)*2.39996; shadow+=texture2DCompare(shadowMap,shadowCoord.xy+vec2(cos(a),sin(a))*sqrt((float(i)+.5)/5.)*tx,shadowCoord.z); } shadow*=.2; }`);
const VS_HEAD = `#include <common>
varying vec2 yUv; varying vec2 yMat; varying vec3 vWP; varying vec3 vWN; uniform float uT;
#ifndef YARN_GROUND
attribute vec2 aUv; attribute vec2 aMat;
#endif`;
const FS_HEAD = `#include <common>
precision highp sampler2DArray; varying vec2 yUv; varying vec2 yMat; varying vec3 vWP; varying vec3 vWN; uniform float uT, uGlow; uniform sampler2DArray uYarn; uniform sampler2D uLamp; uniform vec3 uLampC, uRim, uLantC, uEclat; uniform vec4 uLant, uOnde; vec3 yTex; float yLay; vec2 yP;`;
export function woolMat({ map = null, wind = 0, haut = 1.2, side = T.FrontSide, ground = false, houle = null } = {}) {
  const m = new T.MeshLambertMaterial({ vertexColors: !ground, map, side });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, { uYarn: YARN, uLamp: LAMP, uLampC: LAMPC, uRim: RIM, uGlow: GLOW, uT: clock, uLant: LANT, uLantC: LANTC, uOnde: ONDE, uEclat: ECLAT });
    sh.vertexShader = (ground ? '#define YARN_GROUND\n' : '') + sh.vertexShader.replace('#include <common>', VS_HEAD).replace('#include <begin_vertex>', `#include <begin_vertex>
      ${wind ? `{ vec4 q=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      q=instanceMatrix*q;
      #endif
      float k=${wind.toFixed(3)}*clamp(transformed.y,0.,${haut.toFixed(2)}); ${haut > 2 ? 'transformed.x+=sin(uT*.62+q.x*.35+q.z*.3-transformed.y*.26)*k; transformed.z+=cos(uT*.47+q.z*.4-transformed.y*.22)*k*.7;' : 'transformed.x+=sin(uT*1.6+q.x*.5+q.z*.4)*k; transformed.z+=cos(uT*1.2+q.z*.6)*k*.6;'} }` : ''}${houle ? `{ vec4 q=vec4(0.,0.,0.,1.);
      #ifdef USE_INSTANCING
      q=instanceMatrix*q;
      #endif
      float y=min(transformed.y,0.), k=${houle[0].toFixed(3)}*-y, f=q.x*.6+q.z*.5; transformed.x+=sin(uT*1.1+y*${houle[1].toFixed(2)}+f)*k; transformed.z+=cos(uT*.8+y*${(houle[1] * .8).toFixed(2)}+f)*k*.8; }` : ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 w=vec4(transformed,1.); vec3 nn=objectNormal;
      #ifdef USE_INSTANCING
      w=instanceMatrix*w; nn=mat3(instanceMatrix)*nn;
      #endif
      vWP=(modelMatrix*w).xyz; vWN=normalize(mat3(modelMatrix)*nn);
      #ifdef YARN_GROUND
      yUv=vWP.xz; yMat=vec2(3.,1.);
      #else
      yUv=aUv; yMat=aMat;
      #endif
      }`);
    let fs = sh.fragmentShader.replace('#include <common>', FS_HEAD);
    fs = fs.replace('#include <shadowmap_pars_fragment>', SHADOW).replace('#include <color_fragment>', `#include <color_fragment>
      yLay=floor(yMat.x+.5); yP=yUv; float ao=yMat.y;
      ${ground ? `vec3 y0=texture(uYarn,vec3(yP*.62,3.)).rgb, y1=texture(uYarn,vec3(yP*.9,4.)).rgb; float gz=smoothstep(.0,.05,diffuseColor.g-diffuseColor.r); yTex=mix(y1,y0,gz);`
        : `if(yLay>6.5){ yP=vec2(yUv.x+sin(yUv.y*1.3+uT*.5)*.12, yUv.y-uT*.16); yTex=texture(uYarn,vec3(yP,2.)).rgb; float id=floor(yP.x*4.); float h=fract(sin(id*12.99)*43758.5); vec3 wc=mix(vec3(.045,.17,.34),vec3(.12,.36,.56),h); wc=mix(wc,vec3(.62,.8,.88),step(.84,fract(h*7.3))); diffuseColor.rgb=wc; }
      else if(yLay>5.5) yTex=vec3(.5,.5,1.); else yTex=texture(uYarn,vec3(yP,yLay>4.5?0.:yLay)).rgb;`}
      { float a=yTex.b; vec3 c=diffuseColor.rgb; c=mix(c*c*.75+c*.12,c*1.1,smoothstep(.12,.92,a)); diffuseColor.rgb=c*mix(vec3(.42,.36,.42),vec3(1.),ao); }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      vec3 yN=normal; { vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(yP),s1=dFdy(yP); vec3 q1p=cross(q1,normal),q0p=cross(normal,q0),tt=q1p*s0.x+q0p*s1.x,bb=q1p*s0.y+q0p*s1.y; float dt=max(dot(tt,tt),dot(bb,bb)),sc=dt==0.?0.:inversesqrt(dt); vec2 n2=(yTex.rg*2.-1.)*${ground ? '.75' : '1.05'}; normal=normalize(tt*sc*n2.x+bb*sc*n2.y+normal*sqrt(max(.06,1.-dot(n2,n2)))); }`)
      .replace('#include <lights_lambert_pars_fragment>', T.ShaderChunk.lights_lambert_pars_fragment.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );', 'float dotNL = saturate( ( dot( geometryNormal, directLight.direction ) + .3 ) / 1.3 );'))
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      vec3 yV=normalize(vViewPosition); vec4 la=texture2D(uLamp,vWP.xz/${SPANL.toFixed(1)}+.5);
      if(la.r>.003){ float hy=la.g-vWP.y; vec3 ld=(viewMatrix*vec4(normalize(vec3(la.b,hy,la.a)+vec3(.001)),0.)).xyz; float f=la.r*exp(-hy*hy*.09); reflectedLight.directDiffuse+=diffuseColor.rgb*uLampC*f*(.3+.85*saturate(dot(normal,ld))); }
      if(uLant.w>.001){ vec3 lv=uLant.xyz-vWP; float r2=dot(lv,lv), f=uLant.w*1.75/(1.+r2*.075)*smoothstep(20.,6.,sqrt(r2)); reflectedLight.directDiffuse+=diffuseColor.rgb*uLantC*f*(.22+.95*saturate((dot(normal,(viewMatrix*vec4(normalize(lv),0.)).xyz)+.15)/1.15)); }
      { float fr=pow(1.-saturate(dot(yN,yV)),2.6); reflectedLight.indirectDiffuse+=(diffuseColor.rgb*.75+.035)*fr*uRim*(.55+.45*yTex.b)*${ground ? '.12' : '.8'}; }`)
      .replace('#include <opaque_fragment>', `if(yLay>4.5&&yLay<5.5){ vec3 yc=vColorY; float e=uEclat.y; if(yc.b>=min(yc.r,yc.g)*.999){ float d=distance(vWP,uOnde.xyz), on=uOnde.w>0.?smoothstep(uOnde.w,uOnde.w-6.,d):0.; e=mix(uEclat.x,1.,on)+(uOnde.w>0.?1.3*exp(-pow((d-uOnde.w+3.)/2.6,2.)):0.)+uEclat.z*.9*exp(-.2*dot(uLant.xyz-vWP,uLant.xyz-vWP)); } outgoingLight=yc*uGlow*(.62+.5*yTex.b)*e; }
      if(yLay>5.5&&yLay<6.5){ vec3 r=reflect(-yV,yN); outgoingLight+=vec3(1.,.97,.92)*(smoothstep(.93,.965,dot(r,normalize(vec3(-.35,.75,.62))))*.95+smoothstep(.975,.99,dot(r,normalize(vec3(.45,-.2,.87))))*.35); }
      #include <opaque_fragment>`);
    fs = fs.replace('vColorY', ground ? 'vec3(1.)' : 'vColor'); sh.fragmentShader = fs;
  };
  m.customProgramCacheKey = () => `laine|${!!map}|${wind}|${haut}|${ground}|${houle}`; m.userData.keep = !map; return m;
}
const shared = {}; export const wool = (k = 'std') => shared[k] ||= k === 'dbl' ? woolMat({ side: T.DoubleSide }) : k === 'vent' ? woolMat({ wind: .16 }) : k === 'haute' ? woolMat({ wind: .075, haut: 16, side: T.DoubleSide }) : k === 'houle' ? woolMat({ houle: [.06, .55] }) : k === 'houleD' ? woolMat({ houle: [.05, .6], side: T.DoubleSide }) : k === 'houleP' ? woolMat({ houle: [.12, 3.2], side: T.DoubleSide }) : woolMat();
export const shadowOnly = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); shadowOnly.userData.keep = true;
STYLE.mat = wool;

/* ---------- Lumière des lanternes : calculée une fois, gratuite ensuite ---------- */
export function lampMap(L) {
  const S = 256, d = new Uint16Array(S * S * 4), a = new Float32Array(S * S * 5), H = T.DataUtils.toHalfFloat;
  for (const [x, y, z, p] of L) { const R = 5.5 + p * 3, i0 = Math.floor(((x - R) / SPANL + .5) * S), i1 = Math.ceil(((x + R) / SPANL + .5) * S), j0 = Math.floor(((z - R) / SPANL + .5) * S), j1 = Math.ceil(((z + R) / SPANL + .5) * S);
    for (let j = Math.max(0, j0); j <= Math.min(S - 1, j1); j++) for (let i = Math.max(0, i0); i <= Math.min(S - 1, i1); i++) { const dx = x - ((i + .5) / S - .5) * SPANL, dz = z - ((j + .5) / S - .5) * SPANL, r2 = dx * dx + dz * dz, e = Math.max(0, 1 - r2 / (R * R)), w = p * e * e / (1 + r2 * .16), k = (j * S + i) * 5; a[k] += w; a[k + 1] += w * y; a[k + 2] += w * dx; a[k + 3] += w * dz; } }
  for (let k = 0; k < S * S; k++) { const w = a[k * 5] || 1e-6; d[k * 4] = H(Math.min(2.2, a[k * 5] * 1.5)); d[k * 4 + 1] = H(a[k * 5 + 1] / w); d[k * 4 + 2] = H(a[k * 5 + 2] / w); d[k * 4 + 3] = H(a[k * 5 + 3] / w); }
  LAMP.value?.dispose(); const t = new T.DataTexture(d, S, S, T.RGBAFormat, T.HalfFloatType); t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; LAMP.value = t;
}
lampMap([]);
