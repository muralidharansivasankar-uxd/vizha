/* The walk, rendered in Blender as one camera move. Every picture carries a small map: how near each thing is, where water is, where fire is.
   The page moves the camera between pictures from that map, keeps it breathing, and lets flames, water and mist go on living when nobody scrolls. */
{
const $ = i => document.getElementById(i), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const S = {cou: 1, hall: 36, fam: 60, c0: 108, c1: 164, date: 208, ven: 262, end: 324}; /* the frames where the walk rests */
const road = $('road'), stage = $('stage'), cv = $('film'), poster = $('poster'), shade = $('shade'), veil = $('veil'), leaves = [$('leafA'), $('leafB')], cloth = $('s-venue');
let W = 0, H = 0, dpr = 1, set = '', D = null, cur = 1, at = 1, way = 1, idle = 0, slow = false, mx = 0, my = 0, tx = 0, ty = 0, path = [], fns = [], shown = 0;

/* ---------- the camera, the same curve Blender used ---------- */
function curve(T, f) {
  if (f <= T[0][0]) return T[0].slice(1); const n = T.length;
  for (let i = 1; i < n; i++) if (f <= T[i][0]) { const a = T[i - 1], b = T[i], h = b[0] - a[0], t = (f - a[0]) / h, t2 = t * t, t3 = t2 * t, o = [];
    for (let j = 1; j < a.length; j++) { const sl = k => { if (k <= 0 || k >= n - 1) return 0; const l = (T[k][j] - T[k - 1][j]) / (T[k][0] - T[k - 1][0]), r = (T[k + 1][j] - T[k][j]) / (T[k + 1][0] - T[k][0]); return l * r <= 0 ? 0 : 2 * l * r / (l + r); }; o.push((2 * t3 - 3 * t2 + 1) * a[j] + (t3 - 2 * t2 + t) * h * sl(i - 1) + (3 * t2 - 2 * t3) * b[j] + (t3 - t2) * h * sl(i)); }
    return o; }
  return T[n - 1].slice(1);
}
const unit = v => { const l = Math.hypot(...v); return v.map(x => x / l); }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function cam(f) { const [x, y, z, a, b, c, ln] = curve(D.cam, f), w = unit([a - x, b - y, c - z]), r = unit([w[1], -w[0], 0]), u = [r[1] * w[2], -r[0] * w[2], r[0] * w[1] - r[1] * w[0]], k = 18 / ln, P = set === 'p'; return {p: [x, y, z], r, u, w, lx: P ? k / 2 : k, ly: P ? k : k * 9 / 16}; }
const SWAY = [[1, .010], [30, .035], [60, .022], [84, .045], [164, .05], [208, .22], [240, .14], [262, .040], [290, .05], [324, .50]];
function live(f, t) { const c = cam(f); if (calm) return c; const k = curve(SWAY, f)[0], a = (Math.sin(t * .47) * .55 + Math.sin(t * .23 + 1) * .45) * k * .55 + tx * k * 1.5, b = Math.sin(t * .39 + 2) * k * .30 + ty * k * .8; c.p = c.p.map((v, i) => v + c.r[i] * a + c.u[i] * b); return c; }
const step = (A, B) => { const d = A.p.map((v, i) => v - B.p[i]), R = [B.r, B.u, B.w], C = [A.r, A.u, A.w], m = []; for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) m.push(dot(R[r], C[c])); return {m, t: R.map(q => dot(q, d))}; };
const CUT = [[1, .5], [186, .5], [208, .28], [238, .5], [290, .5], [324, .14]]; /* on short screens: how much of the spare height is cut from the top. Less where words sit in the sky */
function crop(f = cur) { const ar = set === 'p' ? .5 : 16 / 9, z = 1.035, w = Math.max(W, H * ar) * z, h = w / ar; return {x: (W - w) / 2, y: (H - h) * curve(CUT, f)[0], w, h}; }
/* pins a block of words to a flat place in the scene. o: its top left corner, ex and ey: one css pixel to the right and down, in metres */
function pin(el, C, o, ex, ey) {
  const c = crop(), Fx = c.w / 2 / C.lx, Fy = c.h / 2 / C.ly, cx = c.x + c.w / 2, cy = c.y + c.h / 2, q = o.map((v, i) => v - C.p[i]), R = v => dot(v, C.r), U = v => dot(v, C.u), F = v => dot(v, C.w), z = F(q); if (z < .25) return false;
  const col = v => [Fx * R(v) + cx * F(v), -Fy * U(v) + cy * F(v), F(v)], a = col(ex), b = col(ey), d = col(q), n = d[2], e = v => (v / n).toFixed(10); el.style.transform = `matrix3d(${e(a[0])},${e(a[1])},0,${e(a[2])},${e(b[0])},${e(b[1])},0,${e(b[2])},0,0,1,0,${e(d[0])},${e(d[1])},0,1)`; return true;
}

/* ---------- drawing ---------- */
const VS = '#version 300 es\nlayout(location=0) in vec2 p; out vec2 v; void main(){ v=p*.5+.5; gl_Position=vec4(p,0.,1.); }', FS = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D A,DA,B,DB; uniform vec4 box; uniform vec2 la,lb,lo,px,res; uniform mat3 MA,MB; uniform vec3 TA,TB,mist; uniform float two,t,live,warp,fog,warm,kn;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return n2(p)*.6+n2(p*2.1+7.)*.28+n2(p*4.3+3.)*.12; }
vec2 off(vec2 q,float n,mat3 M,vec3 T,vec2 l){ vec3 d=vec3((q.x-.5)*2.*l.x,(.5-q.y)*2.*l.y,1.), p=M*d+T*(n*n/kn); p.z=max(p.z,.05); return vec2(p.x/p.z/(2.*lo.x)+.5,.5-p.y/p.z/(2.*lo.y))-q; }
vec3 look(sampler2D C,sampler2D D,vec2 u,mat3 M,vec3 T,vec2 l,out vec3 m){ vec2 q=u; if(warp>.5){ float wl=max(0.,log2(float(textureSize(D,0).x)/80.)); for(int i=0;i<6;i++) q=mix(q,u-off(q,textureLod(D,clamp(q,0.,1.),wl).r,M,T,l),i<1?1.:.7); }
  vec2 e=vec2(0.); if(live>.5){ float fl=textureLod(D,q,1.6).b; vec2 s=q*vec2(res.x/res.y,1.);
    if(fl>.02){ float a=n2(vec2(s.x*26.+t*.9,s.y*30.+t*7.5))-.5, b=n2(vec2(s.x*60.-t*1.7,s.y*64.+t*12.))-.5; e+=smoothstep(.02,.5,fl)*vec2(a*.0062+b*.0024,b*.0030+a*.002)/vec2(res.x/res.y,1.); }
    float ws=smoothstep(.55,.96,textureLod(D,q,1.6).g); if(ws>.01){ float r=textureLod(D,q,1.).r, k=clamp(kn/max(r*r,.0005)/8.,.6,3.4), am=ws*(1.-smoothstep(1.5,3.3,k))/k; float a=n2(vec2(s.x*11.*k+t*.32,s.y*44.*k-t*.8))-.5, b=n2(vec2(s.x*23.*k-t*.45,s.y*90.*k+t*1.2))-.5; vec2 w=am*vec2(a*.0074+b*.0028,(a+b)*.0046)/vec2(res.x/res.y,1.); if(textureLod(D,q+w,0.).g>.5) e+=w; } }
  q+=e; vec3 c=texture(C,q).rgb, b=(texture(C,q+vec2(px.x,0)).rgb+texture(C,q-vec2(px.x,0)).rgb+texture(C,q+vec2(0,px.y)).rgb+texture(C,q-vec2(0,px.y)).rgb)*.25; m=vec3(textureLod(D,q,0.).rg,textureLod(D,q,4.6).b); return c+clamp((c-b)*.45,-.09,.09); }
void main(){ vec2 s=vec2(v.x,1.-v.y), u=(s-box.xy)/box.zw; vec3 f,g; vec3 c=look(A,DA,u,MA,TA,la,f); if(two>.001){ vec3 k=look(B,DB,u,MB,TB,lb,g); c=mix(c,k,two); f=mix(f,g,two); }
  float z=kn/max(f.r*f.r,.0009);
  if(live>.5){ float w=.5+.5*sin(t*9.1+sin(t*3.7)*2.)*.6+(n2(vec2(t*6.,3.))-.5)*.9; c*=1.+clamp(f.b*3.,0.,1.)*(w-.5)*.10+warm*(w-.5)*.022; }
  if(fog>.002){ float y=(u.y-.50)*3.; float q=fb(vec2(u.x*3.2+t*.018,u.y*9.-t*.010))*1.15+fb(vec2(u.x*7.-t*.030,u.y*20.))*.35; float a=fog*smoothstep(26.,120.,z)*smoothstep(-.42,.10,y)*(1.-smoothstep(.10,.75,y)*.6)*smoothstep(.35,1.05,q); c=mix(c,mist,clamp(a,0.,.75)); }
  vec2 w2=s-.5; c*=1.-dot(w2,w2)*.16; float gr=h(s*res+fract(t*.5)*71.)-.5; c+=gr*(live>.5?.030:.012)*(1.-.55*max(c.r,max(c.g,c.b))); o=vec4(clamp(c,0.,1.),1.); }`;
let gl = null, U = null, cx = null; const tex = new Map();
function build() {
  gl = cv.getContext('webgl2', {alpha: false, antialias: false, powerPreference: 'high-performance'}); if (!gl) { cx = cv.getContext('2d'); return; }
  const g = gl, p = g.createProgram(); for (const [t, s] of [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]]) { const q = g.createShader(t); g.shaderSource(q, s); g.compileShader(q); if (!g.getShaderParameter(q, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(q)); g.attachShader(p, q); } g.linkProgram(p); g.useProgram(p);
  U = Object.fromEntries('A DA B DB box la lb lo px res MA MB TA TB mist two t live warp fog warm kn'.split(' ').map(n => [n, g.getUniformLocation(p, n)])); ['A', 'DA', 'B', 'DB'].forEach((n, i) => g.uniform1i(U[n], i)); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); g.uniform1f(U.kn, WALK.kn); cv.addEventListener('webglcontextlost', () => location.reload());
}
function texture(i) { const g = gl, k = set + i, had = tex.get(k); if (had) { had.n = performance.now(); return had; } let e; if (tex.size >= 6) { let old; for (const [q, x] of tex) if (!old || x.n < tex.get(old).n) old = q; e = tex.get(old); tex.delete(old); } else e = {t: g.createTexture(), d: g.createTexture()};
  const [im, dm] = got(i); e.w = im.width; e.h = im.height; [[e.t, im, 0], [e.d, dm, 1]].forEach(([t, m, mip]) => { g.activeTexture(g.TEXTURE4); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, m); for (const w of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, w, g.MIRRORED_REPEAT); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, mip ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR); if (mip) g.generateMipmap(g.TEXTURE_2D); });
  e.n = performance.now(); tex.set(k, e); return e; }

/* ---------- pictures: a rough pass over the whole walk first, then the gaps nearest to the reader ---------- */
const store = {p: {b: [], d: [], m: new Map(), q: null, n: 0}, l: {b: [], d: [], m: new Map(), q: null, n: 0}};
function load(k) { const s = store[k], O = WALK[k].order; if (s.q) return; s.q = []; for (let i = 0; i < O.length; i += WALK.per) s.q.push([i / WALK.per, O.slice(i, i + WALK.per)]);
  const work = async () => { while (s.q.length) { if (k !== set) { await new Promise(r => setTimeout(r, 300)); continue; }
    let j = 0, best = 1e9; if (s.n > 40) s.q.forEach(([, g], i) => { const c = Math.min(...g.map(x => Math.abs(x - cur) * (x < cur ? 1.5 : 1))) + i * .03; if (c < best) { best = c; j = i; } }); const [id, g] = s.q.splice(j, 1)[0];
    for (let t = 0; t < 5; t++) try { const r = await fetch(`pack/${k}${id}.webp`); if (!r.ok) throw 0; const b = await r.blob(), v = new DataView(await b.arrayBuffer()); let p = 0; const cut = () => { const z = 8 + v.getUint32(p + 4, true), c = b.slice(p, p + z, 'image/webp'); p += z; return c; }; for (const i of g) { s.b[i] = cut(); s.d[i] = cut(); } s.n += g.length; break; } catch { await new Promise(r => setTimeout(r, 700 * (t + 1))); } } };
  for (let i = 0; i < 4; i++) work(); }
function want(i) { const s = store[set]; if (!i || s.m.has(i) || !s.b[i]) return; s.m.set(i, null); Promise.all([createImageBitmap(s.b[i]), createImageBitmap(s.d[i])]).then(x => s.m.set(i, x), () => s.m.delete(i)); if (s.m.size > 16) trim(s, 12); }
function trim(s, keep) { for (const [j, x] of s.m) if (x && Math.abs(j - cur) > keep) { x.forEach(b => b.close()); s.m.delete(j); } }
const got = i => store[set].m.get(i);

const LOOK = [[1, 0, .35], [60, 0, 0], [240, 0, 0], [262, 0, .2], [285, 0, 0], [324, 0, 0]], MIST = [[1, .78, .84, .92], [324, .78, .84, .92]]; /* frame, mist, lamp flicker: a clear morning needs none of the first and little of the second */
function draw(time) {
  const s = store[set], F = D.frames, w = way; let k = F.length - 1; while (k && F[k] > cur + 1e-4) k--; for (const j of [0, 1, w, 2 * w, 3 * w, -w, 4 * w, 5 * w]) want(F[k + j]);
  let i = k; while (i >= 0 && !s.b[F[i]]) i--; let j = k + 1; while (j < F.length && !s.b[F[j]]) j++; const lo = i >= 0 ? F[i] : 0, hi = j < F.length ? F[j] : 0; want(lo); want(hi);
  let a = lo && got(lo) ? lo : 0, b = hi && got(hi) ? hi : 0, t = 0; if (!a && b) { a = b; b = 0; } if (!a) { for (const [q, x] of s.m) if (x && (!a || Math.abs(q - cur) < Math.abs(a - cur))) a = q; if (!a) return 0; b = 0; }
  if (b) t = (cur - a) / (b - a); if (t < .002) b = 0; /* far from any loaded picture the view waits rather than stretching one */
  const near = cur > 80 && cur < 176, reach = near ? 2 : 9, f = !b && Math.abs(a - cur) > reach ? a + Math.sign(cur - a) * reach : cur; if (b && b - a > (near ? 9.5 : 14)) { if (t < .5) b = 0, t = 0; else { a = b; b = 0; t = 0; } }
  if (!shown) { shown = 1; cv.style.visibility = 'visible'; poster.hidden = true; document.body.classList.add('ready'); } const c = crop(), O = live(f, time);
  if (!gl) { cx.drawImage(got(a)[0], c.x * dpr, c.y * dpr, c.w * dpr, c.h * dpr); return O; }
  const g = gl, A = texture(a), B = b ? texture(b) : A, ca = cam(a), cb = cam(b || a), X = step(ca, O), Y = step(cb, O), [fog, warm] = curve(LOOK, f), m = curve(MIST, f);
  [A.t, A.d, B.t, B.d].forEach((x, n) => { g.activeTexture(g.TEXTURE0 + n); g.bindTexture(g.TEXTURE_2D, x); }); g.viewport(0, 0, cv.width, cv.height); g.uniform4f(U.box, c.x / W, c.y / H, c.w / W, c.h / H); g.uniform2f(U.la, ca.lx, ca.ly); g.uniform2f(U.lb, cb.lx, cb.ly); g.uniform2f(U.lo, O.lx, O.ly); g.uniform2f(U.px, 1 / A.w, 1 / A.h); g.uniform2f(U.res, cv.width, cv.height);
  g.uniformMatrix3fv(U.MA, false, X.m); g.uniform3fv(U.TA, X.t); g.uniformMatrix3fv(U.MB, false, Y.m); g.uniform3fv(U.TB, Y.t); g.uniform1f(U.two, b ? (slow ? Math.round(t) : ss(.12, .88, t)) : 0); g.uniform1f(U.t, calm ? 0 : time % 600); g.uniform1f(U.live, calm ? 0 : 1); g.uniform1f(U.warp, calm ? 0 : 1); g.uniform1f(U.fog, calm ? 0 : fog); g.uniform1f(U.warm, warm); g.uniform3fv(U.mist, m); g.drawArrays(g.TRIANGLES, 0, 3);
  for (const q of [F[k + w], F[k + 2 * w]]) if (q && got(q) && !tex.has(set + q)) { texture(q); break; } return O;
}

/* ---------- where the scroll takes the walk. Hidden scenes lose their stop, not their view ---------- */
let stops = [];
V.plan = () => {
  const n = V.on('events') ? V.items(V.data.events).length : 0, fam = $('leafA').innerHTML || $('leafB').innerHTML, dt = $('s-countdown').innerHTML, vn = cloth.innerHTML; let y = 0; const P = [[0, 1]], to = (d, f) => P.push([y += d, f]); stops = [{id: 'couple', v: 0}]; fns = [];
  to(12, 1.4); to(100, S.hall); to(62, S.fam); if (fam) { stops.push({id: 'families', v: y + 26}); to(62, S.fam + .8); } to(120, S.c0);
  if (n) { const each = 74, f = i => mix(S.c0 + 3, S.c1 - 4, n > 1 ? i / (n - 1) : .5); for (let i = 0; i < n; i++) { to(each * .5, f(i)); fns.push(y + each * .18); stops.push({id: 'events', n: i, v: y + each * .18}); to(each * .36, f(i) + .8); } } else to(40, S.c1 - 6);
  to(150, S.date); if (dt) { stops.push({id: 'countdown', v: y + 24}); to(64, S.date + .8); } to(190, S.ven); if (vn) { stops.push({id: 'venue', v: y + 28}); to(74, S.ven + .6); } to(210, S.end); stops.push({id: 'bye', v: y + 30}); to(36, S.end);
  path = P; road.style.height = `calc(${y}vh + 100vh)`; const d = []; for (let i = 0; i < P.length - 1; i++) d.push((P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0])); path.sl = P.map((_, i) => !i ? 0 : i === P.length - 1 ? 0 : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]));
};
V.stops = () => stops.map(s => ({id: s.id, n: s.n, y: s.v / 100 * H}));
V.go = id => { const s = V.stops().find(x => x.id === (id === 'contact' ? 'bye' : id)); if (s) scrollTo({top: s.y, behavior: calm ? 'auto' : 'smooth'}); };
const vh = () => -road.getBoundingClientRect().top / H * 100;
function frame(v) { const p = path; if (v <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (v <= p[i][0]) { const [x0, f0] = p[i - 1], [x1, f1] = p[i], h = x1 - x0, t = (v - x0) / h, a = t * t, b = a * t; return (2 * b - 3 * a + 1) * f0 + (b - 2 * a + t) * h * path.sl[i - 1] + (3 * a - 2 * b) * f1 + (b - a) * h * path.sl[i]; } return p[p.length - 1][1]; }

/* ---------- words ---------- */
const show = (el, o, y = 0, k = 1) => { const on = o > .012; if (el.dataset.o !== (on ? o.toFixed(2) : '0')) { el.dataset.o = on ? o.toFixed(2) : '0'; el.style.opacity = on ? o : 0; el.style.visibility = on ? 'visible' : 'hidden'; el.style.pointerEvents = o > .6 ? 'auto' : 'none'; } if (on && !el.classList.contains('pin')) el.style.transform = `translate3d(0,${y.toFixed(1)}px,0) scale(${k.toFixed(4)})`; };
leaves.forEach(l => l.classList.add('pin')); cloth.classList.add('pin');
const LW = 300, CW = 600; /* css width of a door leaf's words and of the cloth's words */
function words(f, C, v) {
  show($('s-couple'), 1 - ss(3.5, 15, f), -26 * ss(3.5, 15, f), 1);
  const o = curve(D.door, f)[0], a = ss(S.hall + 9, S.fam - 5, f) * (1 - ss(66, 76, f)), m = 1.507 / LW; leaves.forEach(l => show(l, a));
  if (a > .012) { const c = Math.cos(o), s = Math.sin(o); [[-1.7 + .092 * c, 6.2 + .092 * s, 4.31, c, s], [1.7 - 1.599 * c, 6.2 + 1.599 * s, 4.31, c, -s]].forEach(([x, y, z, ex, ey], i) => { leaves[i].style.visibility = pin(leaves[i], C, [x, y, z], [ex * m, ey * m, 0], [0, 0, -m]) ? 'visible' : 'hidden'; }); }
  const E = $('s-events').children; for (let i = 0; i < E.length; i++) { const d = (v - fns[i]) / 37; show(E[i], Math.abs(d) < 1 ? 1 - ss(.42, .92, Math.abs(d)) : 0, d < 0 ? -d * -34 : -d * 30, 1 + d * .11); }
  const q = ss(S.date - 13, S.date - 3, f) * (1 - ss(S.date + 7, S.date + 17, f)); show($('s-countdown'), q, (1 - ss(S.date - 13, S.date - 3, f)) * 26 - ss(S.date + 7, S.date + 17, f) * 30);
  const b = ss(S.ven - 15, S.ven - 4, f) * (1 - ss(S.ven + 1.6, S.ven + 6, f)), k = 3. / CW; if (b > .01) pin(cloth, C, [-1.5, 80.98, 4.0], [k, 0, 0], [0, 0, -k]); show(cloth, b);
  show($('s-bye'), ss(S.end - 14, S.end - 3, f), (1 - ss(S.end - 14, S.end - 3, f)) * 28);
  shade.style.opacity = Math.max(0, ...fns.map(x => 1 - ss(20, 34, Math.abs(v - x))), 0).toFixed(3); veil.classList.toggle('sky', f > 120); veil.style.opacity = Math.max(.60 * (1 - ss(3.5, 15, f)), (set === 'l' ? .72 : .58) * q, .56 * ss(S.end - 14, S.end - 3, f)).toFixed(3);
}
const roof = f => { const c = cam(f), q = [0 - c.p[0], 190 - c.p[1], 54.5 - c.p[2]], r = crop(f); return r.y + r.h * (.5 - dot(q, c.u) / dot(q, c.w) / 2 / c.ly); }; /* where the tower's gold tips are on this screen */
V.refit = () => { if (!W) return; const n = $('s-couple').querySelector('h1'); if (n) { n.style.fontSize = ''; const w = Math.max(...[...n.children].map(x => x.scrollWidth), n.scrollWidth), r = $('s-couple').clientWidth; if (w > r) n.style.fontSize = parseFloat(getComputedStyle(n).fontSize) * r / w * .98 + 'px'; }
  for (const l of leaves) { l.style.alignContent = l.style.paddingTop = ''; const m = LW * 2.75 / 1.507 - 36; for (let k = 1; k > .62; k -= .045) { l.style.setProperty('--k', k.toFixed(3)); V.fit(l.querySelector('h2'), LW - 20); if ([...l.children].reduce((q, e) => Math.max(q, e.offsetTop + e.offsetHeight), 0) - (l.firstElementChild ? l.firstElementChild.offsetTop : 0) <= m) break; } }
  const tops = leaves.filter(l => l.firstElementChild).map(l => l.firstElementChild.offsetTop), top = Math.max(0, Math.min(...tops)); if (tops.length === 2) for (const l of leaves) { l.style.alignContent = 'start'; l.style.paddingTop = top + 'px'; } /* both families start on the same line */
  V.fit(cloth.querySelector('h2'), CW - (set === 'p' ? 110 : 90), true); document.querySelectorAll('.fn h2,#s-bye h2').forEach(e => V.fit(e, e.closest('.t').clientWidth, true)); document.querySelectorAll('#s-bye .tag').forEach(e => V.fit(e, e.closest('.t').clientWidth)); const h2 = $('s-countdown').querySelector('h2'); if (h2) { h2.style.fontSize = ''; if (document.body.classList.contains('wide')) V.fit(h2, h2.closest('.t').clientWidth); else h2.querySelectorAll('span').forEach(e => V.fit(e, h2.closest('.t').clientWidth)); }
  for (const [id, f] of [['s-countdown', S.date], ['s-bye', S.end]]) { const e = $(id); e.style.zoom = ''; const room = roof(f) - e.offsetTop - 10, h = e.offsetHeight; if (h > room && h) e.style.zoom = Math.max(.74, room / h).toFixed(3); } };

/* ---------- air: dust and petals, then birds round the tower ---------- */
const air = $('air'), ax = air.getContext('2d'), rnd = (a, b) => a + Math.random() * (b - a);
const P = Array.from({length: 26}, (_, i) => ({x: rnd(0, 1), y: rnd(0, 1), z: rnd(.35, 1), s: rnd(0, 6.3), r: rnd(0, 6.3), v: rnd(.018, .045), c: i % 3})), M_ = Array.from({length: 46}, () => ({x: rnd(0, 1), y: rnd(0, 1), z: rnd(.2, 1), s: rnd(0, 6.3)})), BR = Array.from({length: 13}, (_, i) => ({a: rnd(0, 6.3), r: rnd(.10, .30), h: rnd(-.10, .09), v: rnd(.16, .26), p: rnd(0, 6), k: rnd(.7, 1.15)}));
const TINT = [['#f7a035', '#c4560a'], ['#c81f34', '#6d0716'], ['#f3ead2', '#b9a987']]; let wasV = 0, blow = 0, keep = [], beat = 0;
function drift(t, dt, f, C, v) {
  const k = Math.min(dpr, 1.5); if (air.width !== Math.round(W * k)) { air.width = Math.round(W * k); air.height = Math.round(H * k); } ax.setTransform(k, 0, 0, k, 0, 0); ax.clearRect(0, 0, W, H); blow += (clamp((v - wasV) / Math.max(dt, .008) / 100, -4, 4) - blow) * Math.min(1, dt * 5); wasV = v;
  if (!(beat++ % 6)) keep = [...document.querySelectorAll('.t>*,#leafA>*,#leafB>*,#s-venue>*')].filter(e => { const p = e.closest('[data-o]'); return p && +p.dataset.o > .05; }).map(e => e.getBoundingClientRect()).filter(r => r.width > 8).map(r => [r.left, r.top, r.right, r.bottom]);
  const clear = (x, y, s) => { let q = 1; for (const r of keep) q = Math.min(q, (Math.hypot(Math.max(r[0] - x, 0, x - r[2]), Math.max(r[1] - y, 0, y - r[3])) - s) / 30); return clamp(q); };
  const du = ss(74, 92, f) * (1 - ss(176, 192, f)) * .5 + ss(246, 258, f) * (1 - ss(272, 292, f)) * .5; if (du > .02) { ax.globalCompositeOperation = 'lighter'; for (const q of M_) { q.x += Math.sin(t * .2 + q.s) * .0004; q.y -= (.004 + .010 * q.z) * dt + blow * .010 * q.z * dt * 6; if (q.y < -.02) q.y = 1.02; if (q.y > 1.02) q.y = -.02; const x = q.x * W, y = q.y * H, a = du * (.10 + .22 * q.z) * (.6 + .4 * Math.sin(t * 1.3 + q.s)) * clear(x, y, 2); if (a < .01) continue; const s = .8 + q.z * 1.9; ax.fillStyle = `rgba(255,${f > 240 ? 226 : 186},${f > 240 ? 170 : 110},${a.toFixed(3)})`; ax.beginPath(); ax.arc(x, y, s, 0, 7); ax.fill(); } ax.globalCompositeOperation = 'source-over'; }
  const pe = ss(98, 112, f) * (1 - ss(300, 322, f)); if (pe > .02) for (const q of P) { q.y += (q.v * (.5 + q.z) - blow * .05 * q.z) * dt; if (q.y > 1.06) { q.y = -.05; q.x = Math.random(); } if (q.y < -.08) { q.y = 1.05; q.x = Math.random(); } const x = (q.x + .03 * Math.sin(t * .6 + q.s)) * W, y = q.y * H, s = (3.5 + 6.5 * q.z) * (H > 820 ? 1.15 : 1), a = clear(x, y, s) * pe; if (a < .02) continue;
    ax.save(); ax.globalAlpha = a * (.55 + .4 * q.z) * (f < 170 ? .7 : 1); if (q.z > .86) ax.filter = 'blur(1.4px)'; ax.translate(x, y); ax.rotate(q.r + t * .55 * (q.s > 3 ? 1 : -1)); ax.scale(1, .35 + .6 * Math.abs(Math.sin(t * .9 + q.s))); const g = ax.createLinearGradient(-s, -s, s, s); g.addColorStop(0, TINT[q.c][0]); g.addColorStop(1, TINT[q.c][1]); ax.fillStyle = g; ax.beginPath(); ax.moveTo(0, s); ax.bezierCurveTo(-s * 1.05, s * .2, -s * .75, -s * .95, 0, -s * .8); ax.bezierCurveTo(s * .75, -s * .95, s * 1.05, s * .2, 0, s); ax.fill(); ax.restore(); }
  const bi = Math.max(ss(286, 306, f), ss(184, 200, f) * (1 - ss(232, 246, f)) * .85); if (bi > .02 && C) { const c = crop(), q = [0 - C.p[0], 190 - C.p[1], 34 - C.p[2]], z = dot(q, C.w), X = c.x + c.w * (.5 + dot(q, C.r) / z / 2 / C.lx), Y = c.y + c.h * (.5 - dot(q, C.u) / z / 2 / C.ly), R = c.h * Math.min(1, 105 / z); ax.strokeStyle = '#2b2420'; ax.lineCap = 'round'; ax.lineJoin = 'round';
    for (const b of BR) { b.a += b.v * dt; const x = X + Math.cos(b.a) * b.r * R * (set === 'p' ? .75 : 1.35), y = Y + (b.h + Math.sin(b.a) * .045) * R, d = .62 + .38 * Math.sin(b.a), s = 5.6 * b.k * d * (R / 900), fl = Math.sin(t * (7.5 + b.p * .4) + b.p) * (Math.sin(t * .35 + b.p) > -.35 ? 1 : .12), a = bi * clear(x, y, s) * .85; if (a < .03) continue; const dir = -Math.sin(b.a) > 0 ? 1 : -1; ax.globalAlpha = a; ax.lineWidth = Math.max(.9, s * .23); ax.beginPath(); ax.moveTo(x - s * 1.7, y - fl * s * .95 + s * .12); ax.quadraticCurveTo(x - s * .75, y - fl * s * .42 - s * .30, x, y); ax.quadraticCurveTo(x + s * .75, y - fl * s * .42 - s * .30, x + s * 1.7, y - fl * s * .95 + s * .12); ax.stroke(); ax.lineWidth *= 1.25; ax.beginPath(); ax.moveTo(x - dir * s * .35, y + s * .05); ax.lineTo(x + dir * s * .55, y - s * .02); ax.stroke(); } ax.globalAlpha = 1; }
}

/* ---------- running ---------- */
function size() { const w = stage.clientWidth, h = stage.clientHeight; if (w === W && h === H) return; const old = W; W = w; H = h; const s = W / H > 1 ? 'l' : 'p'; if (s !== set) { set = s; D = WALK[s]; load(s); } document.body.classList.toggle('wide', set === 'l'); const full = set === 'l' ? 2560 : 1280 * W / crop().w; dpr = Math.min(devicePixelRatio || 1, 3, Math.max(1, full / W)); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); if (W !== old) V.refit(); }
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth - .5; my = .5 - e.clientY / innerHeight; } }, {passive: true});
let last = 0, cnt = 0, sum = 0;
function tick(ms) {
  const raw = (ms - last) / 1000, dt = Math.min(.05, raw); last = ms; const time = ms / 1000; tx += (mx - tx) * Math.min(1, dt * 2.6); ty += (my - ty) * Math.min(1, dt * 2.6);
  const v = vh(), to = frame(v); at = to; const was = cur; cur = calm ? to : was + (to - was) * (1 - Math.exp(-dt * 8)); if (Math.abs(to - cur) > 70) cur = to; if (Math.abs(to - cur) < .003) cur = to; if (Math.abs(cur - was) > .01) way = cur > was ? 1 : -1;
  const C = draw(time) || null, O = C || cam(cur); words(cur, O, v); if (!calm) drift(time, dt, cur, O, v);
  if (raw < .4 && !slow && shown) { sum += raw; if (++cnt > 90) { if (sum / cnt > .030) { if (dpr > 1.2) { dpr = Math.max(1, dpr * .75); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); } else slow = true; } cnt = sum = 0; } }
  requestAnimationFrame(tick);
}
build(); V.plan(); new ResizeObserver(size).observe(stage); size(); cur = frame(vh()); if (document.fonts) document.fonts.ready.then(V.refit); requestAnimationFrame(tick);
V.debug = () => ({cur, set, loaded: store[set].n, stops, W, H, dpr, slow});
}
