/* The film: 380 painted frames of one journey, scrubbed by the scroll. Each frame carries a small map of what is near, what is water
   and what is flame, so the picture keeps moving in depth, the water ripples and the lamps flicker even when nobody scrolls. On top of that, live on the guest's phone:
   instanced 3D petals with physically based light, and a colour grade for every time of day. One frame at a time, always at the screen's own sharpness. */
{
const $ = i => document.getElementById(i), road = $('road'), cv = $('film'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const N = 380, P = 8, CUT = [66, 150, 262, 320], seq = (n, f) => Array.from({length: n}, (_, i) => f(i)); /* CUT: last frame before each doorway */
/* the frames that exist (the page fills the ones between from depth), and which file holds which: a spread of frames first, then the rest in order */
const all = seq(N, i => i), KEEP = {p: V.keep?.p || all, l: V.keep?.l || all}, sets = k => V.keep?.[k] ? hd(k) : old(), hd = k => { const a = KEEP[k], c = a.filter((x, i) => i % 7 === 3), r = a.filter(x => !c.includes(x)), g = (l, n) => seq(Math.ceil(l.length / n), j => l.slice(j * n, j * n + n)); return [r.slice(0, 3), ...g(c, 6), ...g(r.slice(3), 6)]; }, old = () => { const c = seq(48, i => i * 8 + 3).filter(i => i < N), r = seq(N, i => i).filter(i => !c.includes(i)); return [[0, 1, 2, 4], ...seq(6, j => c.slice(j * 8, j * 8 + 8)), ...seq(Math.ceil(r.length / P), j => r.slice(j * P, j * P + P))]; }, PACKS = {p: sets('p'), l: sets('l')};
let W = 0, H = 0, dpr = 1, set = '', cur = 0, to = 0, vel = 0;
const S = {p: {b: [], d: [], m: new Map()}, l: {b: [], d: [], m: new Map()}}, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }, shot = f => CUT.filter(c => f > c + .5).length;

/* ---------- loading: a few files first so something always shows, then whatever is nearest to the guest */
function load(k) {
  const s = S[k], PACK = PACKS[k], few = V.keep?.[k] ? 1 + Math.ceil(KEEP[k].length / 42) : 7; if (s.q) return; s.q = PACK.map((x, i) => i);
  const next = () => { if (s.q[0] < 1) return s.q.shift(); let bi = 0, bd = 1e9; s.q.forEach((n, i) => { const c = Math.min(...PACK[n].map(x => x >= to - 3 ? x - to : 70 + to - x)) + (n < few ? -45 : 0); if (c < bd) { bd = c; bi = i; } }); return s.q.splice(bi, 1)[0]; };
  const work = async () => { while (s.q.length) { if (k !== set) { await new Promise(r => setTimeout(r, 300)); continue; } const n = next();
    for (let t = 0; t < 4; t++) try { const r = await fetch(`pack/${k}${n}.webp`); if (!r.ok) throw 0; const b = await r.blob(), v = new DataView(await b.arrayBuffer()); let p = 0; const cut = () => { const z = 8 + v.getUint32(p + 4, true), c = b.slice(p, p + z, 'image/webp'); p += z; return c; }; for (const i of PACK[n]) { s.b[i] = cut(); s.d[i] = cut(); } break; } catch { await new Promise(r => setTimeout(r, 600)); } } };
  for (let i = 0; i < 4; i++) work();
}
function want(i) {
  const s = S[set]; if (i < 0 || i >= N || s.m.has(i) || !s.b[i]) return; s.m.set(i, null);
  Promise.all([createImageBitmap(s.b[i]), createImageBitmap(s.d[i])]).then(x => s.m.set(i, x), () => s.m.delete(i));
  if (s.m.size > 20) for (const [j, x] of s.m) if (x && Math.abs(j - cur) > 13) { x.forEach(q => q.close()); s.m.delete(j); }
}
const got = i => S[set].m.get(i);
function nearest(i) { const s = S[set]; if (got(i)) return i; let b = -1; const c = shot(i); for (const [j, x] of s.m) if (x && (b < 0 || Math.abs(j - i) + (shot(j) !== c) * 99 < Math.abs(b - i) + (shot(b) !== c) * 99)) b = j; return b; }

/* ---------- the picture */
const gl = cv.getContext('webgl2', {alpha: false, antialias: true, powerPreference: 'high-performance'}), flat = gl ? null : cv.getContext('2d'); let tex = new Map(), fall = 0;
let prog;
const HEAD = '#version 300 es\nprecision highp float;\n', QUAD = HEAD + 'layout(location=0) in vec2 p; out vec2 v; void main(){ v = p*.5+.5; gl_Position = vec4(p,0.,1.); }';
const build = (vs, fs, names) => { const mk = (t, c) => { const s = gl.createShader(t); gl.shaderSource(s, c); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); return s; }, p = gl.createProgram(); gl.attachShader(p, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p); return {p, u: Object.fromEntries(names.split(' ').map(n => [n, gl.getUniformLocation(p, n)]))}; };
if (gl) {
  prog = {
    /* 1. the painted frame: moved in depth, rippled where there is water (the traced reflections move with it), flickering where there is flame */
    film: build(QUAD, HEAD + `in vec2 v; out vec4 o; uniform sampler2D A,DA; uniform vec2 fit,sway,lens,px; uniform float k,t,live,full,flash,con,sat,vig; uniform mat3 M; uniform vec3 Tr,lo,hi;
  float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
  float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
  /* where a point of this frame would be seen from the camera's place right now, worked out from its depth */
  vec2 flow(vec2 q, float n){ vec3 d=vec3((q.x-.5)*2.*lens.x,(.5-q.y)*2.*lens.y,1.), p=M*d+Tr*(n*n/1.4); return vec2(p.x/p.z/(2.*lens.x)+.5, .5-p.y/p.z/(2.*lens.y))-q; }
  #define OFF(s) (u - flow(u,s) + sway*((s)-.25))
  void main(){ vec2 u=(vec2(v.x,1.-v.y)-.5)*fit*ZOOM+.5, q;
    if(full>.5){ float s=.96, ds=.08, hit=0.; for(int i=0;i<12;i++){ q=OFF(s); if(textureLod(DA,q,0.).r >= s){ hit=1.; break; } s-=ds; }
      if(hit>.5){ float a=s, b=s+ds; for(int i=0;i<4;i++){ float m=(a+b)*.5; if(textureLod(DA,OFF(m),0.).r >= m) a=m; else b=m; } s=a; } else s=0.; q=OFF(s); }
    else q=OFF(textureLod(DA,u,0.).r);
    vec3 d=textureLod(DA,q,0.).rgb; float w=smoothstep(.55,.98,min(textureLod(DA,q,1.6).g,d.g))*live; q += w*vec2(sin(q.y*310.+t*2.6+sin(q.x*24.+t))*.0016, sin(q.x*70.+q.y*160.-t*1.9)*.0011);
    vec3 c=texture(A,q).rgb, bl=(texture(A,q+vec2(px.x,0)).rgb+texture(A,q-vec2(px.x,0)).rgb+texture(A,q+vec2(0,px.y)).rgb+texture(A,q-vec2(0,px.y)).rgb)*.25; c += clamp((c-bl)*.55,-.10,.10);
    float fl=.5+.8*n2(q*vec2(8.,12.)+vec2(t*3.1,-t*4.3)), halo=textureLod(DA,q,2.6).b*.7+textureLod(DA,q,3.6).b*.5; c *= 1.+d.b*(fl-.9)*.35*live; c += vec3(1.,.5,.16)*halo*(fl*live+1.-live)*.16*(1.-c);
    c += w*vec3(1.,.86,.62)*pow(max(0.,sin(q.x*190.+sin(q.y*90.+t*1.3)*3.)*sin(q.y*420.-t*2.4)),16.)*.14;
    float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,sat); c=(c-.46)*con+.46; c+=lo*(1.-smoothstep(0.,.55,l))+hi*smoothstep(.45,1.,l);
    float r=length((v-.5)*vec2(1.,1.08)); c*=1.-vig*smoothstep(.40,.90,r); c=mix(c,vec3(1.,.84,.58),clamp(flash*(1.35-r*.55),0.,1.)); o=vec4(clamp(c,0.,1.),1.); }`.replace('ZOOM', '.965'), 'A DA fit sway lens px k t live full flash con sat vig M Tr lo hi'),
    /* 2. petals and leaves: one curved mesh, placed many times by the vertex shader, lit like real material and hidden behind near pillars */
    petal: build(HEAD + `layout(location=1) in vec2 g; out vec3 N,P; out vec3 C; out float F,K; out vec2 S; uniform float t,fall,wind,amt,leaf,asp; uniform vec3 col[5]; uniform vec4 box; uniform float boxo; uniform vec2 res;
  float r(float a,float b){ return fract(sin(a*127.1+b*311.7)*43758.5453); }
  mat3 rx(float a){ float c=cos(a),s=sin(a); return mat3(1,0,0,0,c,-s,0,s,c); } mat3 ry(float a){ float c=cos(a),s=sin(a); return mat3(c,0,s,0,1,0,-s,0,c); } mat3 rz(float a){ float c=cos(a),s=sin(a); return mat3(c,-s,0,s,c,0,0,0,1); }
  vec3 shape(vec2 g){ float u=g.y, w = leaf>.5 ? .30*sin(3.1416*pow(u,.8)) : .46*sin(3.1416*pow(u,1.35)*.86+.12)*step(.0,u); float x=g.x*w; return vec3(x,(u-.5)*1.05,(leaf>.5?.9:1.5)*x*x+.34*(u-.5)*(u-.5)-.05); }
  void main(){ float i=float(gl_InstanceID), z=pow(r(i,1.),1.8), sp=.6+r(i,2.);
    vec2 c = vec2(r(i,3.)+.05*sin(t*.7*sp+i)+wind*(.3+z), fract(r(i,4.)+(t*.075+fall*(.35+1.5*z))*sp*(.7+z))*1.3-.15); c.x = fract(c.x)*1.16-.08;
    mat3 m = rz(i*2.4+t*.5*sp)*rx(i*1.7+t*1.7*sp)*ry(i+t*1.1*sp); float s = (.028+.075*z*z+.02*r(i,5.));
    vec3 a=shape(g), b=shape(g+vec2(.02,0.)), d=shape(g+vec2(0.,.02)); N = m*normalize(cross(b-a,d-a)); vec3 q = m*a*s; P=q; F=g.y; K=z; C = col[gl_InstanceID%5]*(.86+.28*r(i,6.));
    float mn = min(1.,asp), per = 1./(1.-q.z*2.2); vec2 e = c + vec2(q.x/max(asp,.0001), q.y)*per*(asp<1.?asp*1.5:1.15); S = vec2(c.x,c.y);
    vec2 px = c*res, dd = max(max(box.xy-px,px-box.zw),0.); float cl = 1.-boxo*.9*clamp(1.-length(dd)/46.,0.,1.); s = step(r(i,7.),amt)*cl; F = s<.5 && cl<.5 ? -1. : g.y; C.r = C.r; K = z + 10.*floor(cl*9.);
    gl_Position = step(r(i,7.),amt)>.5 ? vec4(e.x*2.-1., 1.-e.y*2., 0., 1.) : vec4(2.,2.,2.,1.); }`,
      HEAD + `in vec3 N,P,C; in float F,K; in vec2 S; out vec4 o; uniform sampler2D DA; uniform vec2 fit,res,L; uniform vec3 lc,amb; uniform float rough;
  void main(){ float cl=floor(K/10.)/9., z=K-10.*floor(K/10.); vec2 v=gl_FragCoord.xy/res, u=(vec2(v.x,1.-v.y)-.5)*fit*.965+.5; if(textureLod(DA,u,0.).r > .52+.6*z) discard;
    vec3 n=normalize(N), V=vec3(0,0,1), l=normalize(vec3((L.x-v.x)*1.4,(v.y-(1.-L.y))*-1.4,.55)); if(n.z<0.) n=-n; vec3 h=normalize(l+V); float nl=max(dot(n,l),0.), nh=max(dot(n,h),0.), a=rough*rough, d=nh*nh*(a*a-1.)+1., D=a*a/(3.1416*d*d), Fr=.04+.96*pow(1.-max(dot(h,V),0.),5.), back=pow(max(dot(-n,l)*.5+.5,0.),2.);
    vec3 base = C*mix(.55,1.15,smoothstep(0.,.9,abs(F))); base *= .97+.03*cos(F*5.); vec3 c = base*(amb+lc*nl*.95+lc*back*.45)+lc*min(D*Fr,2.)*nl*.8; o = vec4(c, cl*(z>.86?.88:1.)); }`, 't fall wind amt leaf asp col box boxo res DA fit L lc amb rough')
  };
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const m = []; for (let y = 0; y < 14; y++) for (let x = 0; x < 8; x++) { const q = (a, b) => m.push((x + a) / 4 - 1, (y + b) / 14); q(0, 0); q(1, 0); q(0, 1); q(1, 0); q(1, 1); q(0, 1); } prog.n = m.length / 2;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m), gl.STATIC_DRAW); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0);
  cv.addEventListener('webglcontextlost', () => location.reload());
}
/* the step from one frame's camera to another's */
const axes = c => { const y = c[5] * Math.PI / 180, p = c[6] * Math.PI / 180, r = [Math.cos(y), -Math.sin(y), 0], f = [Math.sin(y) * Math.cos(p), Math.cos(y) * Math.cos(p), Math.sin(p)]; return [r, [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]], f]; }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const rel = (a, b) => { const A = axes(a), B = axes(b), d = [a[2] - b[2], a[3] - b[3], a[4] - b[4]], m = []; for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) m.push(dot(B[r], A[c])); return {m, t: B.map(q => dot(q, d))}; };
const pass = (p, to, ...tx) => { gl.useProgram(p.p); gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.f : null); gl.viewport(0, 0, to ? to.w : cv.width, to ? to.h : cv.height); tx.forEach(([n, t], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(p.u[n], i); }); return p.u; }, tri = () => gl.drawArrays(gl.TRIANGLES, 0, 3);
/* the grade: frame, contrast, colour, shadow tint, highlight tint, dark corners, bloom, bloom starts at, rays */
const G = [[0, 1.05, 1.06, [.015, -.01, .03], [.02, .005, -.02], .26, .26, .80, .14], [12, 1.05, 1.06, [.015, -.01, .03], [.02, .005, -.02], .30, .55, .66, .0], [22, 1.06, 1.05, [.0, -.005, .035], [.02, .0, .0], .36, .95, .55, 0], [30, 1.03, 1.08, [.02, 0, .02], [.02, .003, -.01], .18, .18, .90, .12], [38, 1.05, 1.10, [0, .0, .025], [.01, .005, -.005], .14, .12, .93, .10], [60, 1.05, 1.08, [.01, 0, .02], [.01, .005, -.01], .18, .25, .88, .22],
  [67, 1.08, 1.02, [.012, .0, .03], [.03, .01, -.03], .34, .42, .80, .62], [148, 1.08, 1.02, [.012, 0, .03], [.03, .01, -.03], .3, .36, .84, .50], [152, 1.04, 1.12, [0, .0, .02], [.01, .005, -.005], .14, .12, .93, .14], [175, 1.05, 1.10, [.02, 0, .01], [.02, .005, -.02], .2, .16, .92, .10], [188, 1.04, 1.12, [-.01, .01, .015], [.01, .015, -.01], .12, .2, .92, .04], [200, 1.06, 1.08, [.005, -.005, .035], [.02, 0, .01], .34, .95, .55, 0], [213, 1.04, 1.10, [.02, -.005, .03], [.02, .003, -.01], .18, .16, .91, .10], [228, 1.05, 1.12, [0, 0, .025], [.01, .005, -.005], .14, .12, .94, .10], [260, 1.05, 1.08, [.01, 0, .02], [.01, .005, -.01], .18, .25, .88, .22],
  [263, 1.09, 1.04, [.015, 0, .035], [.03, .01, -.03], .38, .62, .70, .42], [320, 1.09, 1.04, [.015, 0, .035], [.03, .01, -.03], .34, .62, .70, .42], [322, 1.05, 1.08, [0, -.005, .035], [.02, 0, .01], .34, .95, .55, 0], [380, 1.06, 1.08, [.005, -.005, .035], [.02, 0, .0], .36, 1.0, .55, 0]];
const lerp = (a, b, t) => Array.isArray(a) ? a.map((q, i) => q + (b[i] - q) * t) : a + (b - a) * t, look = f => { let i = 0; while (i < G.length - 2 && f > G[i + 1][0]) i++; const t = cl((f - G[i][0]) / (G[i + 1][0] - G[i][0])); return G[i].slice(1).map((q, k) => lerp(q, G[i + 1][k + 1], t)); };
/* petals: when they fall, how many, their colours, leaf shaped or not, light and air colour */
const hex = s => s.match(/\w\w/g).map(q => Math.pow(parseInt(q, 16) / 255, 1.25)), PET = [[27, 34, 48, 58, 26, 'ff8fbc ffd9e6 f0447f ffb0d0 fff0f0', 0, 'fff2d8', '9fb4d8'], [66, 70, 144, 149, 40, 'ff8fbc e8306f ffd257 fff3e6 ff9a2a', 0, 'ffcf94', '8a5a52'], [153, 158, 164, 169, 110, 'ffc21f ff9a2a ffe07a ffb300 ff7f1f', 0, 'fff2d0', 'a8b4c4'], [168, 172, 177, 181, 80, '4fae5b 8ccf4e 2f8a4a c2d64a 6bbf59', 1, 'ffdf9a', 'b08a5a'], [183, 186, 191, 195, 90, 'ff5c9f ffe07a ffffff b596ec 35c6c0', 0, 'fff8e4', 'a4c4bc'], [195, 199, 205, 208, 30, 'ff9ad0 e9c4ff ffd27a ff6fae ffffff', 0, 'ffb070', '4a3a80'], [206, 211, 217, 224, 115, 'e8306f ffd257 fff3e6 ff9cc4 ff9a2a', 0, 'ffe0b0', 'b88a9a'], [224, 229, 254, 261, 34, 'ffb0d0 fff0f0 ffd9e6 ff8fbc ffffff', 0, 'fff2d8', 'a8b8d0'], [263, 266, 314, 319, 30, 'fff3e6 ffd257 ffe9c8 ff9a2a fff3e6', 0, 'ffb868', '5a3440'], [358, 367, 382, 392, 60, 'ff8fbc e8306f ffd257 fff3e6 ff9cc4', 0, 'ffb27a', '4a3a78']].map(q => ({w: q.slice(0, 4), n: q[4], c: new Float32Array(q[5].split(' ').flatMap(hex)), leaf: q[6], lc: hex(q[7]), am: hex(q[8])}));
function texture(i) {
  const k = set + i, had = tex.get(k); if (had) { had.n = performance.now(); return had; }
  let e; if (tex.size >= 8) { let ok; for (const [q, x] of tex) if (!ok || x.n < tex.get(ok).n) ok = q; e = tex.get(ok); tex.delete(ok); } else e = {t: gl.createTexture(), d: gl.createTexture()};
  e.w = got(i)[0].width; e.h = got(i)[0].height; got(i).forEach((im, j) => { gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, j ? e.d : e.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, j ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); if (j) gl.generateMipmap(gl.TEXTURE_2D); });
  e.n = performance.now(); tex.set(k, e); return e;
}
let px = 0, py = 0, sx = 0, sw = 0; addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; } }, {passive: true});
function draw(t, dt) {
  const base = Math.floor(cur), K = KEEP[set]; let at = 0; K.forEach((x, q) => { if (Math.abs(x - cur) + (shot(x) !== shot(cur)) * 99 < Math.abs(K[at] - cur) + (shot(K[at]) !== shot(cur)) * 99) at = q; }); for (const j of vel < 0 ? [0, -1, 1, -2, -3, 2, -4, -5, -6] : [0, 1, -1, 2, 3, -2, 4, 5, 6]) if (K[at + j] !== undefined) want(K[at + j]);
  const s = S[set]; if (!s.b[K[at]]) { let o = -1; s.b.forEach((x, q) => { if (x && (o < 0 || Math.abs(q - cur) + (shot(q) !== shot(cur)) * 99 < Math.abs(o - cur) + (shot(o) !== shot(cur)) * 99)) o = q; }); if (o >= 0) want(o); }
  let i = nearest(K[at]); if (i < 0) return; $('poster').hidden = true; const fr = cur - base;
  const iw = set === 'p' ? 792 : 1280, ih = set === 'p' ? 1408 : 720, z = Math.max(W / iw, H / ih); let fl = 0; for (const c of CUT) fl = Math.max(fl, 1 - Math.abs(cur - c - .5) / 5.5); fl = Math.pow(cl(fl), 1.5) * 1.05;
  if (!gl) { const im = got(i)[0], w = iw * z * dpr, h = ih * z * dpr; flat.drawImage(im, (W * dpr - w) / 2, (H * dpr - h) / 2, w, h); return; }
  sx += (px - sx) * Math.min(1, dt * 4); sw += (py - sw) * Math.min(1, dt * 4); const k = calm ? 0 : 1;
  const A = texture(i), [con, sat, lo, hi, vig] = look(cur), fx = W / (iw * z), fy = H / (ih * z), T = V.light[set], l0 = T[base], l1 = T[Math.min(N - 1, base + 1)], L = shot(base) === shot(base + 1) ? lerp(l0, l1, fr) : l0, Ls = [(L[0] - .5) / (fx * .965) + .5, (L[1] - .5) / (fy * .965) + .5], a = 18 / 31, X = shot(i) === shot(cur) ? rel(T[i], L) : rel(T[i], T[i]);
  let u = pass(prog.film, null, ['A', A.t], ['DA', A.d]); gl.uniform2f(u.fit, fx, fy); gl.uniform2f(u.px, 1 / A.w, 1 / A.h); gl.uniform2f(u.sway, k * (Math.sin(t * .75) * .034 + sx * .06), k * (Math.sin(t * .53 + 1) * .012 + sw * .03)); gl.uniform2f(u.lens, set === 'p' ? a * 9 / 16 : a, set === 'p' ? a : a * 9 / 16); gl.uniformMatrix3fv(u.M, false, X.m); gl.uniform3fv(u.Tr, X.t);
  gl.uniform1f(u.t, t % 1000); gl.uniform1f(u.live, k); gl.uniform1f(u.full, light ? 0 : 1); gl.uniform1f(u.flash, fl); gl.uniform1f(u.con, con); gl.uniform1f(u.sat, sat); gl.uniform1f(u.vig, vig * .7); gl.uniform3fv(u.lo, lo); gl.uniform3fv(u.hi, hi); tri();
  fall = (fall - vel / H * dt * .16) % 1000; if (k) for (const e of PET) { const a = cl((cur - e.w[0]) / (e.w[1] - e.w[0])) * (1 - cl((cur - e.w[2]) / (e.w[3] - e.w[2]))); if (a < .02) continue; u = pass(prog.petal, null, ['DA', A.d]); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); const b = V.box;
    gl.uniform1f(u.t, t % 5000); gl.uniform1f(u.fall, fall); gl.uniform1f(u.wind, Math.sin(t * .3) * .03 + sx * .05); gl.uniform1f(u.amt, a); gl.uniform1f(u.leaf, e.leaf); gl.uniform1f(u.asp, W / H); gl.uniform3fv(u.col, e.c); gl.uniform4f(u.box, b ? b.l : 0, b ? b.t : 0, b ? b.r : 0, b ? b.b : 0); gl.uniform1f(u.boxo, b ? b.o : 0); gl.uniform2f(u.res, W, H); gl.uniform2f(u.fit, fx, fy); gl.uniform2f(u.L, Ls[0], Ls[1]); gl.uniform3fv(u.lc, e.lc.map(q => q * 1.25)); gl.uniform3fv(u.amb, e.am.map(q => q * 1.15 + .12)); gl.uniform1f(u.rough, .42); gl.drawArraysInstanced(gl.TRIANGLES, 0, prog.n, Math.round(e.n * (W > H ? 1.3 : 1) * (light ? .5 : 1))); gl.disable(gl.BLEND); }
  /* hand the next frames to the graphics chip before they are needed, one at a time */
  const way = vel < 0 ? -1 : 1; for (const j of [way, -way, 2 * way]) { const f = K[at + j]; if (f !== undefined && got(f) && !tex.has(set + f)) { texture(f); break; } }
}
/* slower phones get simpler depth and fewer petals. The picture itself is never made softer */
let light = false, n60 = 0, sum = 0; const pace = d => { if (d > .4 || document.hidden || light) return; sum += d; if (++n60 < 90) return; if (sum / n60 > .034) light = true; n60 = sum = 0; };
const fit = () => { dpr = Math.min(devicePixelRatio || 1, set === 'l' ? 2 : 3, (set === 'l' ? 1920 : 1170) / W * 1.001 < 1 ? 1 : (set === 'l' ? 1920 : 1170) / W); if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); V.sizeAir && V.sizeAir(W, H, Math.min(dpr, 2)); } };

/* the road: every beat gets a stretch where it rests, and a stretch of film before the next one */
let M = [];
V.layout = () => {
  const st = $('stage'); W = st.clientWidth; H = st.clientHeight; const w2 = W > H; if (w2 !== V.wide) return V.render();
  set = w2 ? 'l' : 'p'; document.body.classList.toggle('wide', w2); 
  fit(); const frac = road.dataset.h ? scrollY / +road.dataset.h : 0; let y = 0; M = [];
  V.beats.forEach((b, i) => { const pr = V.beats[i - 1]; if (pr) { const same = pr.id === b.id, df = Math.abs(b.at[0] - pr.at[1]); b.go = H * cl(.28 + df * .052, .5, 2.4); } else b.go = 0; b.ya = y; y += b.go; b.y0 = y; M.push([y, b.at[0]]); y += b.hold * H; b.y1 = y; M.push([y, b.at[1]]); });
  road.style.height = y + H + 'px'; road.dataset.h = y; if (frac && Math.abs(scrollY / y - frac) > .001) scrollTo(0, frac * y);
  for (const b of V.beats) { const e = b.el; e.style.fontSize = ''; e.classList.remove('long'); const heads = [...e.querySelectorAll('h1,h2')]; for (const q of heads) q.style.fontSize = ''; for (const x of e.children) x.style.transform = ''; b.kids = [...e.children].filter(x => !x.classList.contains('strip')); let k = 1, n = 0; e.style.setProperty('--k', 1); const over = () => [...e.children].some(q => q.offsetTop < -2 || q.offsetTop + q.offsetHeight > e.clientHeight + 2); while (over() && n++ < 24) e.style.setProperty('--k', (k *= .97).toFixed(3)); b.sp = e.querySelector('.strip');
    for (const q of heads) for (let g = 0; g < 2 && q.scrollWidth > q.clientWidth + 1; g++) { if (!g && b.k === 'names' && q.clientWidth / q.scrollWidth < .75) e.classList.add('long'); if (q.scrollWidth > q.clientWidth + 1) q.style.fontSize = parseFloat(getComputedStyle(q).fontSize) * q.clientWidth / q.scrollWidth * .98 + 'px'; } }
  for (const b of V.beats) { const e = b.el, k = b.kids, l = e.offsetLeft, tp = e.offsetTop, w = k.length ? Math.min(e.offsetWidth, Math.max(...k.map(q => q.offsetWidth))) : 0; b.area = k.length ? {l: l + (e.offsetWidth - w) / 2, r: l + (e.offsetWidth + w) / 2, t: tp + k[0].offsetTop, b: tp + k[k.length - 1].offsetTop + k[k.length - 1].offsetHeight} : null; b.sw = b.sp ? b.sp.scrollWidth : 0; }
  pacing(); load(set); paint(true);
};
/* scroll to film frame: one smooth curve through all the stops, so the camera never stops dead or jumps to a new speed */
let T1 = [];
function pacing() {
  const n = M.length, d = []; for (let i = 0; i < n - 1; i++) d.push((M[i + 1][1] - M[i][1]) / (M[i + 1][0] - M[i][0] || 1)); T1 = M.map((_, i) => !i ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]));
}
const frameAt = y => { if (!M.length || y <= M[0][0]) return M.length ? M[0][1] : 0; for (let i = 1; i < M.length; i++) if (y <= M[i][0]) { const [y0, f0] = M[i - 1], [y1, f1] = M[i], h = y1 - y0 || 1, t = (y - y0) / h, a = t * t, b = a * t; return (2 * b - 3 * a + 1) * f0 + (b - 2 * a + t) * h * T1[i - 1] + (3 * a - 2 * b) * f1 + (b - a) * h * T1[i]; } return M[M.length - 1][1]; };
/* how the lines of a beat arrive and leave: u runs 0 to 1 on the way in, v on the way out */
const FX = {
  rise: (u, v, i) => `translate3d(0,${(1 - u) * (46 + i * 22) - v * (50 + i * 8)}px,0)`,
  side: (u, v, i) => `translate3d(${(1 - u) * (90 + i * 46) - v * (120 + i * 30)}px,0,0)`,
  near: (u, v, i) => `scale(${.72 + .28 * u + v * .34}) translate3d(0,${(1 - u) * (20 + i * 12)}px,0)`,
  pop: (u, v, i) => `translate3d(0,${(1 - u) * 60 - v * 60}px,0) scale(${.8 + .2 * u})`,
  swing: (u, v, i) => `translate3d(0,${(u - 1) * (120 - i * 40) - v * 130}px,0) rotate(${(1 - u) * (i % 2 ? -5 : 5)}deg)`,
  fan: (u, v, i) => `translate3d(${(1 - u) * (i % 2 ? 70 : -70)}px,${-v * 60}px,0)`,
  strip: (u, v, i) => `translate3d(0,${(1 - u) * 40 - v * 40}px,0)`
};
let sy = 0;
function paint(force) {
  let nowId = ''; V.box = null;
  V.beats.forEach((b, i) => {
    const nx = V.beats[i + 1], gi = b.go || 1, u0 = i ? cl((sy - (b.y0 - Math.min(gi * .5, H * .42))) / Math.min(gi * .5, H * .42)) : 1, go = nx ? Math.min(nx.go * .45, H * .4) : 1, v0 = nx ? cl((sy - b.y1) / go) : 0, on = u0 > .001 && v0 < .999, e = b.el;
    if (on !== b.on || force) { b.on = on; e.style.visibility = on ? 'visible' : 'hidden'; } if (!on) return; if (u0 > .5 && v0 < .5) nowId = b.id;
    const n = b.kids.length; e.style.setProperty('--o', (u0 * (1 - v0)).toFixed(3));
    b.kids.forEach((c, j) => { const u = ss(j / (n + 2), (j + 3) / (n + 2), u0), v = ss((n - 1 - j) / (n + 3) * .6, 1, v0); c.style.opacity = (u * (1 - v)).toFixed(3); c.style.transform = calm ? 'none' : FX[b.fx](u, v, j); });
    if (b.kids.length) { const o = u0 * (1 - v0); if (b.area && (!V.box || o > V.box.o)) V.box = {...b.area, o}; }
    if (b.sp) { const t = cl((sy - (b.y0 - gi * .3)) / (b.y1 - b.y0 + gi * .3 + go * .4)), a = W * (V.wide ? .42 : .62), z = b.sw - W * .36; b.sp.style.transform = `translate3d(${a - t * z}px,0,0)`; b.sp.style.opacity = (u0 * (1 - v0)).toFixed(3); [...b.sp.children].forEach((c, j) => { c.style.rotate = calm ? '0deg' : Math.sin(sy / H * 2.2 + j * 1.7) * 1.8 + 'deg'; }); }
  });
}
V.frameAt = frameAt;
let last = 0, py0 = 0;
/* when the scroll rests, the camera glides onto the nearest rendered frame, so what people stop to look at is never a bent picture */
let rest = 0, idle = 0, was = -1;
function settle(dt) {
  idle = Math.abs(to - was) < .002 ? idle + dt : 0; was = to; let o = rest; if (!idle) o = 0; else if (idle > .3) { o = 0; let b = 1e9; for (const x of KEEP[set]) if (shot(x) === shot(to) && Math.abs(x - to) < Math.abs(b - to)) b = x; if (Math.abs(b - to) < 3) o = b - to; }
  rest += (o - rest) * (1 - Math.exp(-dt * (idle ? 3 : 1.6))); if (Math.abs(o - rest) < .004) rest = o;
}
function tick(ms) {
  pace((ms - last) / 1000); const dt = Math.min(.05, (ms - last) / 1000) || .016; last = ms; const y = cl(-road.getBoundingClientRect().top, 0, 1e7); sy = calm || Math.abs(y - sy) > H * 4 ? y : sy + (y - sy) * (1 - Math.exp(-dt * 9.5)); if (Math.abs(y - sy) < .3) sy = y;
  vel += ((sy - py0) / dt - vel) * Math.min(1, dt * 9); py0 = sy; to = frameAt(sy); settle(dt); cur = calm ? Math.round(to) : cl(to + rest, 0, N - 1); V.cur = cur; draw(ms / 1000, dt); paint(); if (!calm) V.air(cur, ms / 1000, dt, vel); requestAnimationFrame(tick);
}
V.render(); new ResizeObserver(() => { const s = $('stage'); if (s.clientWidth !== W || s.clientHeight !== H) V.layout(); }).observe($('stage'));
document.fonts && document.fonts.ready.then(() => V.layout()); requestAnimationFrame(tick);
/* links inside a resting beat can be reached with the Tab key too */
$('beats').addEventListener('focusin', e => { const t = e.target.closest('.t'), b = t && V.beats[+t.dataset.i]; if (b && (sy < b.y0 - 2 || sy > b.y1 + 2)) scrollTo(0, b.y0 + (b.y1 - b.y0) * .3); });
}
