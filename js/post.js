// Rendu final : image nette et lumineuse, liseré fin teinté par la couleur qu'il borde,
// et une touche graphique propre à l'époque, réservée aux lointains et aux ombres.
import { T } from './kit.js';
export const MODES = { prehistoire: 1, gaule: 2, francs: 3, moyenage: 4, renaissance: 5, versailles: 6, revolution: 7, empire: 8, belleepoque: 9, verdun: 10, liberation: 11, trente: 12, present: 0 };
export class Post {
  constructor(renderer, samples) {
    this.r = renderer; this.samples = samples;
    this.rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples }); this.rt.depthTexture = new T.DepthTexture(4, 4, T.UnsignedIntType);
    this.mat = new T.ShaderMaterial({
      depthTest: false, depthWrite: false,
      uniforms: { tC: { value: this.rt.texture }, tD: { value: this.rt.depthTexture }, px: { value: new T.Vector2() }, res: { value: new T.Vector2() }, nf: { value: new T.Vector2(.1, 700) }, ink: { value: new T.Color('#2a1a14') }, tint: { value: new T.Color('#fff') }, sat: { value: 1 }, mode: { value: 0 }, dpr: { value: 1 }, t: { value: 0 }, flash: { value: 0 }, amt: { value: 1 } },
      vertexShader: 'varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `precision highp float; varying vec2 u; uniform sampler2D tC,tD; uniform vec2 px,res,nf; uniform vec3 ink,tint; uniform float sat,dpr,t,flash,amt; uniform int mode;
      float L(vec2 p){ float z=texture2D(tD,p).x*2.-1.; return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x)); }
      float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float lum(vec3 c){ return dot(c,vec3(.3,.59,.11)); }
      void main(){
        vec2 p=u, s=u*res/dpr; float d=L(p), far=smoothstep(18.,85.,d); float sky=step(600.,d);
        if(mode==6||mode==8){ vec2 q=s/11.; float a=n(q*.35)*6.283; p+=vec2(cos(a),sin(a))*px*dpr*1.5*far*(n(q*2.3)-.3); }
        vec3 c=texture2D(tC,p).rgb;
        vec2 e=px*dpr*(.62+.2*float(mode==9||mode==12||mode==4)); float d0=L(p);
        float a1=L(p+vec2(e.x,0.)),a2=L(p-vec2(e.x,0.)),a3=L(p+vec2(0.,e.y)),a4=L(p-vec2(0.,e.y));
        float lap=(a1+a2+a3+a4-4.*d0); float ed=smoothstep(.05,.16,lap/(d0*.55+1.4))*(1.-smoothstep(22.,80.,d0));
        c*=1.1; c=c/(1.+max(vec3(0.),c-.6)*.5); c=pow(clamp(c,0.,1.),vec3(1./2.2)); float l=lum(c);
        float k=far*amt;
        if(mode==1){ c*=1.+(n(s*.12)*.6+n(s*.4)*.4-.5)*.1*k*(1.-sky); }
        else if(mode==2){ vec2 g=abs(fract(s/7.)-.5); c*=1.-.1*smoothstep(.38,.5,max(g.x,g.y))*sky; }
        else if(mode==3){ c=mix(c,floor(c*10.+.5)/10.,.35*k); }
        else if(mode==4){ c=mix(c,floor(c*8.+.5)/8.,.4*k); }
        else if(mode==6||mode==8){ float b=n(vec2(s.x*.22+s.y*.12,s.y*.8-s.x*.3)); c*=1.+(b-.5)*.1*k; }
        else if(mode==7){ float w=(1.-smoothstep(.05,.5,l)); float g=abs(fract((s.x*.6+s.y)/5.)-.5)*2.; float m=smoothstep(1.-w*.8,1.-w*.8+.3,g); c=mix(c,c*c*1.1,m*w*mix(.22,.5,far)); }
        else if(mode==9){ c=mix(c,floor(c*9.+.5)/9.,.4*k); }
        else if(mode==11||mode==12){ vec2 g=fract(vec2(s.x+s.y,s.x-s.y)/8.)-.5; float m=smoothstep(.08,-.05,length(g)-.46*(1.-l)); c=mix(c,c*c*1.05,m*.3*k*(1.-sky)); }
        float g0=lum(c), mx=max(c.r,max(c.g,c.b)), mn=min(c.r,min(c.g,c.b)); c=mix(vec3(g0),c,sat*(1.+.26*(1.-(mx-mn))))*tint; c=clamp(c,0.,1.); c=mix(c,c*c*(3.-2.*c),.22);
        c=mix(c,mix(ink,c*c*.62,.62),ed*.72);
        vec2 v=u-.5; c*=1.-dot(v,v)*.12; c=mix(c,vec3(1.),flash);
        gl_FragColor=vec4(c,1.); }`,
    });
    this.scene = new T.Scene(); this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); g.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
    this.quad = new T.Mesh(g, this.mat); this.quad.frustumCulled = false; this.scene.add(this.quad); this.focus = 6; this.wool = false;
    // Rendu « maquette » : mise au point sur le personnage, lointains flous, halo doux des lanternes.
    const R = () => new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, depthBuffer: false }); this.h1 = R(); this.h2 = R(); this.q1 = R(); this.q2 = R();
    const VS = 'varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', mk = (uniforms, fragmentShader) => new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: VS, fragmentShader: 'precision highp float; varying vec2 u;' + fragmentShader });
    const D = { tC: { value: this.rt.texture }, tD: { value: this.rt.depthTexture }, px: this.mat.uniforms.px, nf: this.mat.uniforms.nf, fo: { value: 6 } };
    const COC = `uniform sampler2D tD; uniform vec2 nf; uniform float fo; float L(vec2 p){ float z=texture2D(tD,p).x*2.-1.; return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x)); } float coc(float d){ return max(.62*smoothstep(fo*1.5+11.,fo*1.8+78.,d), .9*smoothstep(fo*.5,fo*.12,d)); }`;
    this.down = mk(D, COC + `uniform sampler2D tC; uniform vec2 px; void main(){ vec4 s=vec4(0.); float m=0.; for(int i=0;i<4;i++){ vec2 p=u+px*(vec2(i&1,i>>1)*2.-1.); float k=coc(L(p)); vec3 c=min(texture2D(tC,p).rgb,vec3(4.)); s+=vec4(c,1.)*(k+.02); m+=k*.25; } gl_FragColor=vec4(s.rgb/s.a,m); }`);
    this.blur = mk({ tA: { value: this.h1.texture }, px: { value: new T.Vector2() }, rad: { value: 5 } }, `uniform sampler2D tA; uniform vec2 px; uniform float rad; void main(){ vec4 c=texture2D(tA,u); vec3 s=c.rgb*(c.a+.05); float w=c.a+.05,m=c.a; for(int i=1;i<20;i++){ float f=float(i),r=sqrt(f/20.),a=f*2.39996; vec4 q=texture2D(tA,u+vec2(cos(a),sin(a))*r*rad*px*(.25+.75*c.a)); float k=(q.a+.03)*(1.+min(2.,dot(q.rgb,vec3(.33)))*.6); s+=q.rgb*k; w+=k; m+=q.a; } gl_FragColor=vec4(s/w,m/20.); }`);
    this.bright = mk({ tA: { value: this.h1.texture }, px: { value: new T.Vector2() }, halo: { value: new T.Color(1, .86, .66) } }, `uniform sampler2D tA; uniform vec2 px; uniform vec3 halo; void main(){ vec3 s=vec3(0.); for(int i=0;i<4;i++){ vec3 c=texture2D(tA,u+px*(vec2(i&1,i>>1)*2.-1.)).rgb; s+=max(c-.82,0.)*halo; } gl_FragColor=vec4(min(s*.25,vec3(1.6)),1.); }`);
    this.gauss = mk({ tA: { value: null }, d: { value: new T.Vector2() } }, `uniform sampler2D tA; uniform vec2 d; void main(){ vec3 s=texture2D(tA,u).rgb*.16; float w=.16; for(int i=1;i<9;i++){ float f=float(i),k=.16*exp(-f*f*.045); s+=(texture2D(tA,u+d*f).rgb+texture2D(tA,u-d*f).rgb)*k; w+=2.*k; } gl_FragColor=vec4(s/w,1.); }`);
    this.fin = mk({ tC: D.tC, tD: D.tD, nf: D.nf, fo: D.fo, tB: { value: this.h2.texture }, tG: { value: this.q2.texture }, tint: this.mat.uniforms.tint, sat: this.mat.uniforms.sat, res: this.mat.uniforms.res, dpr: this.mat.uniforms.dpr }, COC + `uniform sampler2D tC,tB,tG; uniform vec3 tint; uniform float sat,dpr; uniform vec2 res; float lu(vec3 c){ return dot(c/(1.+c),vec3(.3,.59,.11)); }
      // Arêtes lissées après coup (FXAA) : bien moins coûteux que le suréchantillonnage
      vec3 aa(vec2 p){ vec2 e=1./res; vec3 m=texture2D(tC,p).rgb; float a=lu(texture2D(tC,p+vec2(-.5,-.5)*e).rgb),b=lu(texture2D(tC,p+vec2(.5,-.5)*e).rgb),c=lu(texture2D(tC,p+vec2(-.5,.5)*e).rgb),d=lu(texture2D(tC,p+vec2(.5,.5)*e).rgb),l=lu(m); float lo=min(l,min(min(a,b),min(c,d))),hi=max(l,max(max(a,b),max(c,d))); if(hi-lo<max(.02,hi*.09)) return m; vec2 g=vec2((c+d)-(a+b),(a+c)-(b+d)); float r=max((a+b+c+d)*.03,.004),q=1./(min(abs(g.x),abs(g.y))+r); g=clamp(g*q,-7.,7.)*e; vec3 A=.5*(texture2D(tC,p+g*(1./3.-.5)).rgb+texture2D(tC,p+g*(2./3.-.5)).rgb),B=A*.5+.25*(texture2D(tC,p-g*.5).rgb+texture2D(tC,p+g*.5).rgb); float z=lu(B); return z<lo||z>hi?A:B; }
      void main(){
      float k=coc(L(u)); vec3 a=aa(u); vec4 b=texture2D(tB,u); vec3 c=mix(a,b.rgb,smoothstep(.04,.42,k)); c+=texture2D(tG,u).rgb*.62;
      c*=1.08; c=c/(1.+max(vec3(0.),c-.55)*.52); c=pow(clamp(c,0.,1.),vec3(1./2.2)); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,sat*1.12); c=mix(c,c*c*(3.-2.*c),.32); c*=mix(vec3(.97,.98,1.06),vec3(1.05,1.,.94),smoothstep(.1,.85,l))*tint; vec2 v=u-.5; c*=1.-dot(v,v)*.42; gl_FragColor=vec4(c,1.); }`);
  }
  pass(m, to) { this.quad.material = m; this.r.setRenderTarget(to); this.r.render(this.scene, this.cam); }
  renderWool() {
    const f = this.down.uniforms.fo; f.value += (Math.min(60, this.focus) - f.value) * .12; this.pass(this.down, this.h1); this.pass(this.blur, this.h2); this.pass(this.bright, this.q1); const G = this.gauss.uniforms, w = this.q1.width, h = this.q1.height;
    G.tA.value = this.q1.texture; G.d.value.set(1.6 / w, 0); this.pass(this.gauss, this.q2); G.tA.value = this.q2.texture; G.d.value.set(0, 1.6 / h); this.pass(this.gauss, this.q1); this.fin.uniforms.tG.value = this.q1.texture; this.pass(this.fin, null); this.quad.material = this.mat;
  }
  size(w, h, dpr) { const W = Math.floor(w * dpr), H = Math.floor(h * dpr); this.rt.setSize(W, H); const U = this.mat.uniforms; U.px.value.set(1 / W, 1 / H); U.res.value.set(W, H); U.dpr.value = dpr; const a = W >> 1, b = H >> 1; this.h1.setSize(a, b); this.h2.setSize(a, b); this.q1.setSize(a >> 1, b >> 1); this.q2.setSize(a >> 1, b >> 1); this.blur.uniforms.px.value.set(1 / a, 1 / b); this.blur.uniforms.rad.value = Math.max(3, h * dpr / 150); this.bright.uniforms.px.value.set(1 / a, 1 / b); }
  era(id, look = {}) { this.wool = !!look.wool; const n = this.wool ? 0 : this.samples; if (this.rt.samples !== n) { this.rt.samples = n; this.rt.dispose(); } const U = this.mat.uniforms; U.mode.value = MODES[id] ?? 0; U.ink.value.set(look.ink || '#2a1a14').convertLinearToSRGB(); U.tint.value.set(look.tint || '#ffffff').convertLinearToSRGB(); U.sat.value = look.sat ?? 1; look.halo ? this.bright.uniforms.halo.value.set(look.halo) : this.bright.uniforms.halo.value.setRGB(1, .86, .66); }
  render(scene, cam, t) { const U = this.mat.uniforms; U.nf.value.set(cam.near, cam.far); U.t.value = t; this.r.setRenderTarget(this.rt); this.r.clear(); this.r.render(scene, cam); if (this.wool) return this.renderWool(); this.r.setRenderTarget(null); this.r.render(this.scene, this.cam); }
}
