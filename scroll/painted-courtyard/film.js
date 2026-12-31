/* The two scroll films, rendered in Blender. Every frame carries a small map of how near each thing is, so the page can place the camera
   anywhere between two frames: the picture glides with the scroll and keeps breathing when nobody scrolls. The camera maths matches Blender, so the names stay on the floor. */
{
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, $ = i => document.getElementById(i);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * x * (x * (x * 6 - 15) + 10); };
const run = (a, b) => Array.from({length: b - a + 1}, (_, i) => a + i), LENS = Math.tan(20.5 * Math.PI / 180);
let W = 0, H = 0, dpr = 1, set = '', mid = false, swayX = 0, mx = 0, slow = false;

function cam(f) {
  const P = set === 'p';
  if (f > 164.5) { const o = cam(120), q = ss(165, 200, f), y = o.y - 1.8 * q, z = o.z + .15 * q; return {y, z, p: Math.atan2(9 - y, z - (P ? 7.35 : 6.2)), sx: o.sx, r: 0}; }
  if (f > 120) { const o = cam(120), q = ss(120, 164, f), y = mix(o.y, 5.3, q), z = mix(o.z, 2.9, q); return {y, z, p: Math.atan2(mix(9, 11.4, q) - y, z - (P ? mix(7.35, 2.95, q) : mix(6.2, 2.75, q))), sx: mix(o.sx, 0, q), r: 0}; }
  const a = ss(1, 44, f), b = ss(40, 86, f), c = ss(80, 121, f);
  const y = P ? mix(mix(0, -14.5, b), -10.2, c) : mix(mix(0, -12.5, b), -8.6, c), z = P ? mix(mix(mix(7.4, 15.2, a), 4.6, b), 3.9, c) : mix(mix(mix(7, 15, a), 4.4, b), 3.7, c);
  return {y, z, p: Math.atan2(mix(0, 9, b) - y, z - (P ? mix(mix(0, 7.6, b), 7.35, c) : mix(mix(0, 6.4, b), 6.2, c))), sx: P ? 0 : mix(0, -.17, ss(52, 92, f)), r: 18 * Math.PI / 180 * (1 - ss(1, 60, f))};
}
function crop(f) {
  const iw = set === 'p' ? 9 : 16, ih = set === 'p' ? 16 : 9, k = Math.max(W / iw, H / ih) * 1.03, w = iw * k, h = ih * k, vy = H / h, vx = W / w, inside = f > 120 && f < 164.5 ? ss(120, 164, f) : 0, b = ss(40, 92, f) * (1 - inside);
  const oy = set === 'p' ? mix((1 - vy) / 2, Math.min(.13, 1 - vy), b) : (1 - vy) / 2, ox = set === 'l' && mid ? mix((1 - vx) / 2, clamp(.596 - vx / 2, 0, 1 - vx), b) : (1 - vx) / 2;
  return {x: -ox * w, y: -oy * h, w, h};
}
function floor(el, f) {
  const q = cam(f), c = crop(f), F = (set === 'p' ? c.w : c.h) * .5 / LENS, cp = Math.cos(q.p), sp = Math.sin(q.p), D = .003;
  const near = (-1.5 - q.y) * sp + q.z * cp; el.style.visibility = near > .6 ? 'visible' : 'hidden'; if (near <= .6) return;
  const cx = c.x + c.w / 2 - q.sx * c.h, cy = c.y + c.h / 2, row = (A, B, C) => [A * D, -B * D, C - 1.5 * A + 1.5 * B];
  const r = row(1, 0, -swayX), u = row(0, cp, -q.y * cp - q.z * sp), d = row(0, sp, -q.y * sp + q.z * cp), h0 = r.map((v, i) => F * v + cx * d[i]), h1 = u.map((v, i) => -F * v + cy * d[i]), m = v => (v / d[2]).toFixed(9);
  el.style.transform = `matrix3d(${m(h0[0])},${m(h1[0])},0,${m(d[0])},${m(h0[1])},${m(h1[1])},0,${m(d[1])},0,0,1,0,${m(h0[2])},${m(h1[2])},0,1)`;
}
/* the step from one frame's camera to where the camera is now */
const axes = q => { const c = Math.cos(q.p), s = Math.sin(q.p), a = Math.cos(q.r), b = Math.sin(q.r), t = (x, y) => [x, y * c, y * s]; return [t(a, b), t(-b, a), [0, s, -c]]; }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const step = (a, b, x) => { const A = axes(a), B = axes(b), d = [-x, a.y - b.y, a.z - b.z], m = []; for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) m.push(dot(B[r], A[c])); return {m, t: B.map(q => dot(q, d))}; };

const VS = '#version 300 es\nlayout(location=0) in vec2 p; out vec2 v; void main(){ v=p*.5+.5; gl_Position=vec4(p,0.,1.); }', FS = `#version 300 es
precision highp float; in vec2 v; out vec4 o; uniform sampler2D A,DA,B,DB; uniform vec4 box; uniform vec2 lens,px; uniform mat3 MA,MB; uniform vec3 TA,TB,sh; uniform float two,t,live,warp;
float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
vec2 off(vec2 q,float n,mat3 M,vec3 T,float s){ vec3 d=vec3((q.x-.5)*2.*lens.x+s*2.*lens.y,(.5-q.y)*2.*lens.y,1.), p=M*d+T*(n*n/1.4); return vec2((p.x/p.z-sh.z*2.*lens.y)/(2.*lens.x)+.5,.5-p.y/p.z/(2.*lens.y))-q; }
vec3 look(sampler2D C,sampler2D D,vec2 u,mat3 M,vec3 T,float s,out float fl){ vec2 q=u; if(warp>.5) for(int i=0;i<4;i++) q=u-off(q,textureLod(D,clamp(q,0.,1.),0.).r,M,T,s);
  vec3 c=texture(C,q).rgb, b=(texture(C,q+vec2(px.x,0)).rgb+texture(C,q-vec2(px.x,0)).rgb+texture(C,q+vec2(0,px.y)).rgb+texture(C,q-vec2(0,px.y)).rgb)*.25; fl=textureLod(D,q,0.).b; return c+clamp((c-b)*.5,-.1,.1); }
void main(){ vec2 s=vec2(v.x,1.-v.y), u=(s-box.xy)/box.zw; float f,g; vec3 c=look(A,DA,u,MA,TA,sh.x,f); if(two>.001){ c=mix(c,look(B,DB,u,MB,TB,sh.y,g),two); f=mix(f,g,two); }
  c*=1.+f*(n2(u*vec2(26.,40.)+vec2(t*2.3,-t*3.1))-.45)*.28*live; o=vec4(clamp(c,0.,1.),1.); }`;

class Film {
  constructor(o) { Object.assign(this, o); this.road = $(o.road); this.stage = this.road.querySelector('.stage'); this.cv = this.stage.querySelector('.film'); this.names = this.stage.querySelector('.names'); this.cur = this.a; this.store = {p: this.blank(), l: this.blank()}; this.tex = new Map(); this.poster = this.stage.querySelector('.poster'); this.cv.style.visibility = 'hidden';
    const g = this.gl = this.cv.getContext('webgl2', {alpha: false, antialias: false, powerPreference: 'high-performance'}); if (!g) this.cx = this.cv.getContext('2d'); else this.build();
    /* the frames that exist: every one while flowers bloom, every second one where only the camera moves (the page fills the gaps from depth) */
    const F = this.F = run(this.a, this.b).filter(i => i <= 88 || (i < 165 ? i % 2 === 0 : i % 2 === 1 || i === 200)), at = i => F.indexOf(i), l0 = at(this.first); this.order = [...new Set([0, l0, ...[16, 8, 4, 2, 1].flatMap(s => run(0, l0).filter(i => !(i % s))), ...[8, 4, 2, 1].flatMap(s => run(l0, F.length - 1).filter(i => !((i - l0) % s))), F.length - 1])].map(i => F[i]);
    const p = this.path, d = []; for (let i = 0; i < p.length - 1; i++) d.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0])); this.sl = p.map((_, i) => !i ? d[0] : i === p.length - 1 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]));
    this.road.style.height = `calc(${p[p.length - 1][0]}vh + ${this.extra || 100}vh)`; this.near = false; new IntersectionObserver(e => { this.near = e[e.length - 1].isIntersecting; if (this.near && set) this.load(set); }, {rootMargin: '220% 0px'}).observe(this.road); }
  build() { const g = this.gl, p = g.createProgram(), add = (t, s) => { const q = g.createShader(t); g.shaderSource(q, s); g.compileShader(q); if (!g.getShaderParameter(q, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(q)); g.attachShader(p, q); }; add(g.VERTEX_SHADER, VS); add(g.FRAGMENT_SHADER, FS); g.linkProgram(p); g.useProgram(p);
    this.u = Object.fromEntries('A DA B DB box lens px MA MB TA TB sh two t live warp'.split(' ').map(n => [n, g.getUniformLocation(p, n)])); ['A', 'DA', 'B', 'DB'].forEach((n, i) => g.uniform1i(this.u[n], i)); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); this.cv.addEventListener('webglcontextlost', () => location.reload()); }
  blank() { return {b: [], d: [], m: new Map(), q: null}; }
  /* a spread of frames first, then the gaps. Six frames travel in one file, each as a picture and its map */
  load(k) { const S = this.store[k]; if (S.q) return; S.q = []; for (let i = 0; i < this.order.length; i += 6) S.q.push(this.order.slice(i, i + 6)); let n = 0;
    const work = async () => { while (S.q.length) {
      const far = S.q[0][0] > this.first && this.cur < mix(this.a, this.first, .5); if (k !== set || !this.near || far) { await new Promise(r => setTimeout(r, 250)); continue; }
      let j = 0, best = 1e9; if (n > 17) S.q.forEach((g, i) => { const c = Math.min(...g.map(x => Math.abs(x - this.cur))) + i * .02; if (c < best) { best = c; j = i; } }); const g = S.q.splice(j, 1)[0], u = `pack/${k}${this.road.id.slice(-1)}${this.order.indexOf(g[0]) / 6}.webp`;
      for (let t = 0; t < 4; t++) try { const r = await fetch(u); if (!r.ok) throw 0; const b = await r.blob(), v = new DataView(await b.arrayBuffer()); let p = 0; const cut = () => { const z = 8 + v.getUint32(p + 4, true), c = b.slice(p, p + z, 'image/webp'); p += z; return c; }; for (const i of g) { S.b[i] = cut(); S.d[i] = cut(); } n += g.length; break; } catch { await new Promise(r => setTimeout(r, 600)); }
    } }; for (let i = 0; i < 4; i++) work(); }
  want(i) { const S = this.store[set]; if (!i || S.m.has(i) || !S.b[i]) return; S.m.set(i, null); Promise.all([createImageBitmap(S.b[i]), createImageBitmap(S.d[i])]).then(x => S.m.set(i, x), () => S.m.delete(i)); if (S.m.size > 18) this.trim(S, 10); }
  trim(S, keep) { for (const [j, x] of S.m) if (x && Math.abs(j - this.cur) > keep) { x.forEach(b => b.close()); S.m.delete(j); } }
  got(i) { return this.store[set].m.get(i); }
  texture(i) { const g = this.gl, k = set + i, had = this.tex.get(k); if (had) { had.n = performance.now(); return had; } let e; if (this.tex.size >= 6) { let old; for (const [q, x] of this.tex) if (!old || x.n < this.tex.get(old).n) old = q; e = this.tex.get(old); this.tex.delete(old); } else e = {t: g.createTexture(), d: g.createTexture()};
    const [im, dm] = this.got(i); e.w = im.width; e.h = im.height; [[e.t, im], [e.d, dm]].forEach(([t, m]) => { g.activeTexture(g.TEXTURE4); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, m); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.MIRRORED_REPEAT); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.MIRRORED_REPEAT); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); });
    e.n = performance.now(); this.tex.set(k, e); return e; }
  draw(time) {
    const S = this.store[set], c0 = this.cur, F = this.F, w = this.way || 1; let k = F.length - 1; while (k && F[k] > c0 + 1e-4) k--; const i = F[k], i2 = F[k + 1] || 0; for (const j of [0, 1, w, 2 * w, -w, 3 * w, 4 * w, 5 * w, -2 * w]) this.want(F[k + j]);
    if (!S.b[i]) { let o = 0; for (const j of Object.keys(S.b)) if (!o || Math.abs(j - c0) < Math.abs(o - c0)) o = +j; if (o) this.want(o); }
    let a = this.got(i) ? i : 0, b = i2 && this.got(i2) ? i2 : 0, f = c0, t = i2 ? (c0 - i) / (i2 - i) : 0; if (t < .002) b = 0; if (!a && b) { a = b; b = 0; t = 0; } if (!a) { for (const [j, x] of S.m) if (x && (!a || Math.abs(j - c0) < Math.abs(a - c0))) a = j; if (!a) return this.shown || this.a; if (Math.abs(a - c0) > 2.5) f = a; b = 0; } if (!b) t = 0;
    if (this.cv.style.visibility) { this.cv.style.visibility = ''; if (this.poster) this.poster.hidden = true; } this.shown = f; const c = crop(f);
    if (!this.gl) { this.cx.drawImage(this.got(a)[0], c.x * dpr, c.y * dpr, c.w * dpr, c.h * dpr); return f; }
    const g = this.gl, u = this.u, A = this.texture(a), B = b ? this.texture(b) : A, q = cam(f), qa = cam(a), qb = cam(b || a), X = step(qa, q, swayX), Y = step(qb, q, swayX), P = set === 'p';
    [A.t, A.d, B.t, B.d].forEach((x, n) => { g.activeTexture(g.TEXTURE0 + n); g.bindTexture(g.TEXTURE_2D, x); }); g.viewport(0, 0, this.cv.width, this.cv.height); g.uniform4f(u.box, c.x / W, c.y / H, c.w / W, c.h / H); g.uniform2f(u.lens, P ? LENS : LENS * 16 / 9, P ? LENS * 16 / 9 : LENS); g.uniform2f(u.px, 1 / A.w, 1 / A.h);
    g.uniformMatrix3fv(u.MA, false, X.m); g.uniform3fv(u.TA, X.t); g.uniformMatrix3fv(u.MB, false, Y.m); g.uniform3fv(u.TB, Y.t); g.uniform3f(u.sh, qa.sx, qb.sx, q.sx); g.uniform1f(u.two, slow ? Math.round(t) : t); g.uniform1f(u.t, time % 1000); g.uniform1f(u.live, calm ? 0 : 1); g.uniform1f(u.warp, calm ? 0 : 1); g.drawArrays(g.TRIANGLES, 0, 3);
    for (const j of [F[k + w], F[k + 2 * w]]) if (j && this.got(j) && !this.tex.has(set + j)) { this.texture(j); break; }
    return f; }
  target() { const v = -this.road.getBoundingClientRect().top / H * 100, p = this.path; if (v <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (v <= p[i][0]) { const [x0, f0] = p[i - 1], [x1, f1] = p[i], h = x1 - x0, t = (v - x0) / h, a = t * t, b = a * t; return (2 * b - 3 * a + 1) * f0 + (b - 2 * a + t) * h * this.sl[i - 1] + (3 * a - 2 * b) * f1 + (b - a) * h * this.sl[i]; } return this.b; }
  seen() { const r = this.road.getBoundingClientRect(); return r.bottom > 0 && r.top < H; }
  size() { this.cv.width = Math.round(W * dpr); this.cv.height = Math.round(H * dpr); this.stage.classList.remove('wide', 'mid', 'tall'); this.stage.classList.add(W / H >= 1.45 ? 'wide' : mid ? 'mid' : 'tall'); if (this.near) this.load(set); }
  step(dt, time) { if (!this.seen()) { if (this.store[set].m.size) this.trim(this.store[set], -1); return 0; } const at = this.target(), was = this.cur; this.idle = Math.abs(at - (this.at ?? at)) > .002 ? 0 : (this.idle || 0) + dt; this.at = at; let to = at; if (this.idle > .3 && !calm) { const n = this.F.reduce((p, x) => Math.abs(x - at) < Math.abs(p - at) ? x : p); if (Math.abs(n - at) < 1.1) to = n; } this.cur = calm ? Math.round(to) : was + (to - was) * (1 - Math.exp(-dt * (to === at ? 9 : 3))); if (Math.abs(to - this.cur) > 60) this.cur = to; if (Math.abs(to - this.cur) < .003) this.cur = to; if (Math.abs(this.cur - was) > .01) this.way = this.cur > was ? 1 : -1; this.cur = clamp(this.cur, this.a, this.b);
    const z = cam(this.cur), far = this.cur < 60 ? z.z : 14 - 11.5 * (this.cur > 120 && this.cur < 164.5 ? ss(120, 164, this.cur) : 0); swayX = calm ? 0 : (Math.sin(time * .55) * .010 + mx * .030) * far; const f = this.draw(time); floor(this.names, f); return f; }
}
const A = new Film({road: 'roadA', a: 1, first: 120, b: 164, path: [[0, 1], [170, 38], [560, 86], [700, 119], [780, 123], [990, 163], [1015, 164]], extra: 195});
const B = new Film({road: 'roadB', a: 165, first: 200, b: 200, path: [[0, 165], [170, 196], [235, 200]]});
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') V.mx = e.clientX / innerWidth - .5; }, {passive: true}); V.mx = 0;

/* a few petals drifting around the words, never over them */
const pc = A.stage.querySelector('.petals'), px = pc.getContext('2d'), tint = [['#ffc2d3', '#f0528f'], ['#ffe07a', '#ffa01f'], ['#ffd9e4', '#e8447f'], ['#d9c6ff', '#9a75ea']];
const petals = run(0, 17).map(i => ({x: Math.random(), y: Math.random(), s: 7 + Math.random() * 11, v: .018 + Math.random() * .03, w: Math.random() * 6, r: Math.random() * 6, c: tint[i % 4]}));
let keepOut = [], beat = 0, wasY = 0, blow = 0;
function drift(t, dt) {
  const y0 = scrollY, d = (y0 - wasY) / H; wasY = y0; blow += (clamp(d / Math.max(dt, .008), -4, 4) - blow) * Math.min(1, dt * 6);
  if (!(beat++ % 5)) { const o = A.stage.getBoundingClientRect().top; keepOut = [...$('names').children, ...(+$('date').style.opacity > .02 ? $('date').children : [])].map(e => e.getBoundingClientRect()).filter(r => r.width > 20).map(r => [r.left, r.top - o, r.right, r.bottom - o]); }
  const k = Math.min(dpr, 2); px.setTransform(k, 0, 0, k, 0, 0); px.clearRect(0, 0, W, H);
  for (const q of petals) {
    q.y += (q.v - blow * .012 * q.s) * dt; if (q.y > 1.06) { q.y = -.06; q.x = Math.random(); } if (q.y < -.08) { q.y = 1.05; q.x = Math.random(); } const x = (q.x + .035 * Math.sin(t * .6 + q.w)) * W, y = q.y * H, s = q.s * (H > 900 ? 1.2 : 1);
    let far = 1; for (const r of keepOut) far = Math.min(far, (Math.hypot(Math.max(r[0] - x, 0, x - r[2]), Math.max(r[1] - y, 0, y - r[3])) - s) / 26); if (far <= 0) continue;
    px.save(); px.globalAlpha = Math.min(1, far); px.translate(x, y); px.rotate(q.r + t * .5 * (q.w > 3 ? 1 : -1)); px.scale(1, .45 + .5 * Math.abs(Math.sin(t * .8 + q.w))); const g = px.createLinearGradient(0, -s, 0, s); g.addColorStop(0, q.c[0]); g.addColorStop(1, q.c[1]); px.fillStyle = g;
    px.beginPath(); px.moveTo(0, s); px.bezierCurveTo(-s * 1.05, s * .1, -s * .7, -s, 0, -s * .78); px.bezierCurveTo(s * .7, -s, s * 1.05, s * .1, 0, s); px.fill(); px.restore();
  }
}
V.films = [A, B];
V.refit = () => { for (const f of [A, B]) { const h = f.names.querySelector('h1,.h1'), s = f.stage.querySelector('.sky'), t = s.querySelector('h2'); if (h) { h.style.fontSize = ''; const w = Math.max(...[...h.querySelectorAll('span')].map(x => x.offsetWidth)); if (w > 700) h.style.fontSize = 206 * 700 / w + 'px'; } if (t) V.fit(t, s.clientWidth - (mid ? 52 : 0)); } };
function size() { const w = A.stage.clientWidth, h = A.stage.clientHeight; if (w === W && h === H) return; W = w; H = h; set = W / H > 1 ? 'l' : 'p'; mid = W / H > 1 && W / H < 1.45; const full = set === 'l' ? 1920 : 1170; dpr = Math.min(devicePixelRatio || 1, 3, Math.max(1, full / W)); const k = Math.min(dpr, 2); pc.width = W * k; pc.height = H * k; A.size(); B.size(); V.refit(); }
const show = (el, o) => { el.style.opacity = o; el.style.visibility = o > .01 ? 'visible' : 'hidden'; el.style.transform = `translateY(${(1 - o) * 34}px) scale(${.94 + .06 * o})`; };
let last = 0, n = 0, sum = 0;
function tick(ms) {
  const raw = (ms - last) / 1000, dt = Math.min(.05, raw); last = ms; mx += (V.mx - mx) * Math.min(1, dt * 3);
  const a = A.step(dt, ms / 1000), b = B.step(dt, ms / 1000); if ((a || b) && raw < .4 && !slow) { sum += raw; if (++n > 90) { if (sum / n > .034) slow = true; n = sum = 0; } }
  if (a) { show($('date'), ss(96, 113, a) * (1 - ss(126, 134, a))); if (!calm) drift(ms / 1000, dt); } if (b) show($('bye'), ss(180, 193, b));
  requestAnimationFrame(tick);
}
new ResizeObserver(size).observe(A.stage); size(); A.cur = A.target(); document.fonts && document.fonts.ready.then(() => { V.refit(); V.fitAll(); }); { let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; V.fitAll(); } }); } requestAnimationFrame(tick);
}
