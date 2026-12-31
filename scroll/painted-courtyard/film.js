/* The two scroll films. Frames were rendered in Blender; the camera maths below matches it, so the names stay on the floor. */
{
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, $ = i => document.getElementById(i);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * x * (x * (x * 6 - 15) + 10); };
const run = (a, b) => Array.from({length: b - a + 1}, (_, i) => a + i), name = f => String(Math.floor(f)).padStart(3, '0') + (f % 1 ? 'h' : '');
let W = 0, H = 0, dpr = 1, set = '', mid = false;

function cam(f) {
  const P = set === 'p';
  if (f > 164.5) { const o = cam(120), q = ss(165, 200, f), y = o.y - 1.8 * q, z = o.z + .15 * q; return {y, z, p: Math.atan2(9 - y, z - (P ? 7.35 : 6.2)), sx: o.sx}; }
  if (f > 120) { const o = cam(120), q = ss(120, 164, f), y = mix(o.y, 5.3, q), z = mix(o.z, 2.9, q); return {y, z, p: Math.atan2(mix(9, 11.4, q) - y, z - (P ? mix(7.35, 2.95, q) : mix(6.2, 2.75, q))), sx: mix(o.sx, 0, q)}; }
  const a = ss(1, 44, f), b = ss(40, 86, f), c = ss(80, 121, f);
  const y = P ? mix(mix(0, -14.5, b), -10.2, c) : mix(mix(0, -12.5, b), -8.6, c), z = P ? mix(mix(mix(7.4, 15.2, a), 4.6, b), 3.9, c) : mix(mix(mix(7, 15, a), 4.4, b), 3.7, c);
  return {y, z, p: Math.atan2(mix(0, 9, b) - y, z - (P ? mix(mix(0, 7.6, b), 7.35, c) : mix(mix(0, 6.4, b), 6.2, c))), sx: P ? 0 : mix(0, -.17, ss(52, 92, f))};
}
function crop(f) {
  const iw = set === 'p' ? 900 : 1600, ih = set === 'p' ? 1600 : 900, k = Math.max(W / iw, H / ih), w = iw * k, h = ih * k, vy = H / h, vx = W / w, inside = f > 120 && f < 164.5 ? ss(120, 164, f) : 0, b = ss(40, 92, f) * (1 - inside);
  const oy = set === 'p' ? mix((1 - vy) / 2, Math.min(.13, 1 - vy), b) : (1 - vy) / 2, ox = set === 'l' && mid ? mix((1 - vx) / 2, clamp(.596 - vx / 2, 0, 1 - vx), b) : (1 - vx) / 2;
  return {x: -ox * w, y: -oy * h, w, h};
}
function floor(el, f) {
  const q = cam(f), c = crop(f), F = (set === 'p' ? c.w : c.h) * .5 / Math.tan(20.5 * Math.PI / 180), cp = Math.cos(q.p), sp = Math.sin(q.p), D = .003;
  const near = (-1.5 - q.y) * sp + q.z * cp; el.style.visibility = near > .6 ? 'visible' : 'hidden'; if (near <= .6) return;
  const cx = c.x + c.w / 2 - q.sx * c.h, cy = c.y + c.h / 2, row = (A, B, C) => [A * D, -B * D, C - 1.5 * A + 1.5 * B];
  const r = row(1, 0, 0), u = row(0, cp, -q.y * cp - q.z * sp), d = row(0, sp, -q.y * sp + q.z * cp), h0 = r.map((v, i) => F * v + cx * d[i]), h1 = u.map((v, i) => -F * v + cy * d[i]), m = v => (v / d[2]).toFixed(9);
  el.style.transform = `matrix3d(${m(h0[0])},${m(h1[0])},0,${m(d[0])},${m(h0[1])},${m(h1[1])},0,${m(d[1])},0,0,1,0,${m(h0[2])},${m(h1[2])},0,1)`;
}

class Film {
  constructor(o) { Object.assign(this, o); this.N = this.FR.length; this.road = $(o.road); this.stage = this.road.querySelector('.stage'); this.cv = this.stage.querySelector('.film'); this.cx = this.cv.getContext('2d'); this.names = this.stage.querySelector('.names'); this.at = 1; this.cur = 1; this.key = ''; this.store = {p: this.blank(), l: this.blank()}; this.st = {};
    const first = this.part || this.N; this.order = [...new Set([1, first, ...[16, 8, 4, 2, 1].flatMap(s => run(0, Math.ceil(first / s) - 1).map(i => i * s + 1)), ...[8, 4, 2, 1].flatMap(s => run(0, Math.ceil((this.N - first) / s)).map(i => first + i * s)), this.N])].filter(i => i <= this.N);
    this.road.style.height = `calc(${this.path[this.path.length - 1][0]}vh + ${this.extra || 100}vh)`; this.near = false; new IntersectionObserver(e => { this.near = e[e.length - 1].isIntersecting; if (this.near && set) this.load(set); }, {rootMargin: '220% 0px'}).observe(this.road); }
  blank() { return {b: [], m: new Map(), q: null}; }
  /* frames load coarse first, then the gaps. With data-pack on <html>, several frames travel in one file (see pack.py). */
  load(k) { const S = this.store[k]; if (S.q) return; const size = +document.documentElement.dataset.pack || 1; S.q = []; for (let i = 0; i < this.N; i += size) S.q.push(this.order.slice(i, i + size)); let n = 0;
    const work = async () => { while (S.q.length) {
      const far = this.part && S.q[0][0] > this.part && this.cur < this.part * .55; if (k !== set || !this.near || far) { await new Promise(r => setTimeout(r, 300)); continue; }
      const j = S.q.findIndex(g => n > 26 && g.some(i => Math.abs(i - this.cur) < 7)), g = S.q.splice(Math.max(0, j), 1)[0], u = size > 1 ? `pack/${k}${this.road.id.slice(-1)}${this.order.indexOf(g[0]) / size}.webp` : `frames/${k}${name(this.FR[g[0] - 1])}.webp`;
      for (let t = 0; t < 3; t++) try { if (location.protocol === 'file:') { const im = new Image(); im.src = u; await im.decode(); S.b[g[0]] = im; } else { const r = await fetch(u); if (!r.ok) throw 0; const b = await r.blob(); if (size === 1) S.b[g[0]] = b; else { const v = new DataView(await b.arrayBuffer()); let p = 0; for (const i of g) { const z = 8 + v.getUint32(p + 4, true); S.b[i] = b.slice(p, p + z, 'image/webp'); p += z; } } } n += g.length; this.key = ''; break; } catch { await new Promise(r => setTimeout(r, 500)); }
    } }; for (let i = 0; i < (size > 1 ? 4 : 6); i++) work(); }
  want(i) { const S = this.store[set]; if (i < 1 || i > this.N || S.m.has(i) || !S.b[i]) return; S.m.set(i, null); createImageBitmap(S.b[i]).then(b => { S.m.set(i, b); this.key = ''; }, () => S.m.delete(i)); if (S.m.size > 32) this.trim(S, 13); }
  trim(S, keep) { for (const [j, b] of S.m) if (b && Math.abs(j - this.cur) > keep) { b.close(); S.m.delete(j); } }
  still(i) { const f = this.stills[i]; if (!f) return null; const n = set + f; if (!this.st[n]) { this.st[n] = {}; const im = new Image(); im.src = `still/${n}.webp`; im.decode().then(() => { this.st[n].im = im; this.key = ''; }, () => {}); } return this.st[n].im; }
  draw() { const S = this.store[set]; let i = Math.round(this.cur); for (let j = -3; j <= 7; j++) this.want(i + j);
    if (!S.b[i]) for (let g = 1; g < 20; g++) { const j = S.b[i - g] ? i - g : S.b[i + g] ? i + g : 0; if (j) { this.want(j); break; } }
    const sharp = this.still(i); if (!sharp && !S.m.get(i)) { let best = 0; for (const [j, b] of S.m) if (b && (!best || Math.abs(j - i) < Math.abs(best - i))) best = j; i = best || i; }
    const im = sharp || S.m.get(i), key = [set, i, W, H, !!sharp].join(); if (im && key !== this.key) { this.key = key; this.at = i; const c = crop(this.FR[i - 1]); this.cx.drawImage(im, c.x * dpr, c.y * dpr, c.w * dpr, c.h * dpr); } return this.FR[this.at - 1]; }
  target() { const v = -this.road.getBoundingClientRect().top / H * 100, p = this.path; for (let i = 1; i < p.length; i++) if (v <= p[i][0]) return mix(p[i - 1][1], p[i][1], clamp((v - p[i - 1][0]) / (p[i][0] - p[i - 1][0]))); return this.N; }
  seen() { const r = this.road.getBoundingClientRect(); return r.bottom > 0 && r.top < H; }
  size() { this.cv.width = W * dpr; this.cv.height = H * dpr; this.key = ''; this.stage.classList.remove('wide', 'mid', 'tall'); this.stage.classList.add(W / H >= 1.45 ? 'wide' : mid ? 'mid' : 'tall'); if (this.near) this.load(set); Object.keys(this.stills).forEach(i => this.near && this.still(+i)); }
  step(dt) { if (!this.seen()) { if (this.store[set].m.size) this.trim(this.store[set], -1); return 0; } const to = this.target(); this.cur = calm ? Math.round(to) : this.cur + (to - this.cur) * (1 - Math.exp(-dt * 7)); if (Math.abs(to - this.cur) > 60) this.cur = to; this.cur = clamp(this.cur, 1, this.N); const f = this.draw(); floor(this.names, f); const i = Math.floor(this.cur); return mix(this.FR[i - 1], this.FR[Math.min(i, this.N - 1)], this.cur - i); }
}
const half = run(1, 120).flatMap(f => f >= 40 && f < 88 ? [f, f + .5] : [f]);
const A = new Film({road: 'roadA', FR: [...half, ...run(121, 164)], part: 168, path: [[0, 1], [28, 1], [700, 168], [775, 168], [990, 212], [1010, 212]], extra: 200, stills: {1: '001', 168: '120', 212: '164'}});
const B = new Film({road: 'roadB', FR: run(165, 200), path: [[0, 1], [170, 36], [235, 36]], stills: {36: '200'}});

/* a few petals drifting around the words, never over them */
const pc = A.stage.querySelector('.petals'), px = pc.getContext('2d'), tint = [['#ffc2d3', '#f0528f'], ['#ffe07a', '#ffa01f'], ['#ffd9e4', '#e8447f'], ['#d9c6ff', '#9a75ea']];
const petals = run(0, 12).map(i => ({x: Math.random(), y: Math.random(), s: 7 + Math.random() * 10, v: .018 + Math.random() * .03, w: Math.random() * 6, r: Math.random() * 6, c: tint[i % 4]}));
let keepOut = [], beat = 0;
function drift(t, dt) {
  if (!(beat++ % 5)) { const o = A.stage.getBoundingClientRect().top; keepOut = [...$('names').children, ...(+$('date').style.opacity > .02 ? $('date').children : [])].map(e => e.getBoundingClientRect()).filter(r => r.width > 20).map(r => [r.left, r.top - o, r.right, r.bottom - o]); }
  px.setTransform(dpr, 0, 0, dpr, 0, 0); px.clearRect(0, 0, W, H);
  for (const q of petals) {
    q.y += q.v * dt; if (q.y > 1.06) { q.y = -.06; q.x = Math.random(); } const x = (q.x + .035 * Math.sin(t * .6 + q.w)) * W, y = q.y * H, s = q.s * (H > 900 ? 1.2 : 1);
    let far = 1; for (const r of keepOut) far = Math.min(far, (Math.hypot(Math.max(r[0] - x, 0, x - r[2]), Math.max(r[1] - y, 0, y - r[3])) - s) / 26); if (far <= 0) continue;
    px.save(); px.globalAlpha = Math.min(1, far); px.translate(x, y); px.rotate(q.r + t * .5 * (q.w > 3 ? 1 : -1)); px.scale(1, .45 + .5 * Math.abs(Math.sin(t * .8 + q.w))); const g = px.createLinearGradient(0, -s, 0, s); g.addColorStop(0, q.c[0]); g.addColorStop(1, q.c[1]); px.fillStyle = g;
    px.beginPath(); px.moveTo(0, s); px.bezierCurveTo(-s * 1.05, s * .1, -s * .7, -s, 0, -s * .78); px.bezierCurveTo(s * .7, -s, s * 1.05, s * .1, 0, s); px.fill(); px.restore();
  }
}
V.films = [A, B];
V.refit = () => { for (const f of [A, B]) { const h = f.names.querySelector('h1,.h1'), s = f.stage.querySelector('.sky'), t = s.querySelector('h2'); if (h) { h.style.fontSize = ''; const w = Math.max(...[...h.querySelectorAll('span')].map(x => x.offsetWidth)); if (w > 700) h.style.fontSize = 206 * 700 / w + 'px'; } if (t) V.fit(t, s.clientWidth - (mid ? 52 : 0)); } };
function size() { const w = A.stage.clientWidth, h = A.stage.clientHeight; if (w === W && h === H) return; W = w; H = h; dpr = Math.min(devicePixelRatio || 1, 2); set = W / H > 1 ? 'l' : 'p'; mid = W / H > 1 && W / H < 1.45; pc.width = W * dpr; pc.height = H * dpr; A.size(); B.size(); V.refit(); }
const show = (el, o) => { el.style.opacity = o; el.style.visibility = o > .01 ? 'visible' : 'hidden'; el.style.transform = `translateY(${(1 - o) * 22}px)`; };
let last = 0;
function tick(ms) {
  const dt = Math.min(.05, (ms - last) / 1000); last = ms;
  const a = A.step(dt), b = B.step(dt); if (a) { show($('date'), ss(96, 113, a) * (1 - ss(121, 127, a))); if (!calm) drift(ms / 1000, dt); } if (b) show($('bye'), ss(181, 193, b));
  requestAnimationFrame(tick);
}
new ResizeObserver(size).observe(A.stage); size(); A.cur = A.target(); document.fonts && document.fonts.ready.then(() => { V.refit(); V.fitAll(); }); { let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; V.fitAll(); } }); } requestAnimationFrame(tick);
}
