/* What happens as each section lands. Cards, photos and words arrive one after the other, the objects are real 3D turned by the scroll,
   the meal is served on the leaf, and flowers roll along the sides. Everything can play again when the guest scrolls back. */
{
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, box = document.getElementById('content'), cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), eo = t => 1 - Math.pow(1 - cl(t), 3);
/* who moves, from where, and how long after the one before it: [what, start position, gap in ms, turning point] */
const COME = [
  ['.fl', 'translateY(-70px) rotate(-200deg) scale(.2)', 0], ['.bless,.msg,.lead,.head', 'translateY(38px)', 90],
  ['.side:first-child', 'perspective(900px) translateX(-90px) rotateY(38deg)', 0, '100% 50%'], ['.amp', 'scale(0) rotate(-120deg)', 0, '', 380], ['.side:last-child', 'perspective(900px) translateX(90px) rotateY(-38deg)', 0, '0 50%', 140],
  ['.moms .ph', 'translateY(-80px) rotate(-11deg)', 150, '50% -10%'], ['.moms h3,.moms p', 'translateY(30px)', 80, '', 220],
  ['.card', 'perspective(1100px) translateY(110px) rotateX(-34deg)', 130, '50% 100%'],
  ['.count>div', 'translateY(60px) scale(.6)', 110], ['.cal', 'perspective(1000px) translateY(-40px) rotateX(-62deg)', 0, '50% 0', 160],
  ['.vbox', 'translateY(90px) scale(.92)', 0], ['.ways>div', 'translateY(44px)', 90],
  ['.leaf', 'translateY(40px) scale(.9)', 0], ['.menu>div', 'perspective(800px) translateY(60px) rotateX(-40deg)', 130, '50% 0'],
  ['.sw i:nth-child(1)', 'translateX(79px) scale(.55)', 0], ['.sw i:nth-child(2)', 'scale(.55)', 0], ['.sw i:nth-child(3)', 'translateX(-79px) scale(.55)', 0], ['.sw h3,.sw p', 'translateY(30px)', 70, '', 260],
  ['.strip figcaption', 'translateY(24px)', 90, '', 260],
  ['.qa>div:nth-child(odd)', 'translateX(-80px)', 0], ['.qa>div:nth-child(even)', 'translateX(80px)', 0],
  ['.gifts img', 'translateY(-90px) rotate(-14deg)', 0], ['.ppl>div', 'perspective(800px) translateY(70px) rotateX(-46deg) scale(.9)', 140, '50% 100%'], ['.rsvp form', 'translateY(80px)', 0], ['.duo .btns,.live .btns', 'translateY(30px)', 0, '', 300]];
let L = [], spins = [], strips = [], flora = [], H = innerHeight, sy = scrollY, vy = 0, swing = 0, sv = 0, last = 0, at = 0, seen = new Set();
const top = e => { let y = 0; for (; e; e = e.offsetParent) y += e.offsetTop; return y; };

/* ---------- 3D objects: every turn is a row of frames from Blender in one file */
class Spin {
  constructor(el) { this.el = el; this.name = el.dataset.spin; this.n = +el.dataset.n; this.cv = document.createElement('canvas'); this.cv.setAttribute('aria-hidden', 'true'); this.b = []; this.m = new Map(); this.i = -1; this.t = 0; }
  async load() { if (this.on) return; this.on = 1; try { const r = await fetch(`spin/${this.name}.webp`); if (!r.ok) throw 0; const b = await r.blob(), v = new DataView(await b.arrayBuffer()); let p = 0; while (p < b.size - 12) { const z = 8 + v.getUint32(p + 4, true); this.b.push(b.slice(p, p + z, 'image/webp')); p += z; } this.n = this.b.length; } catch { this.on = 0; } }
  get(i) { if (this.m.has(i) || !this.b[i]) return; this.m.set(i, null); createImageBitmap(this.b[i]).then(x => this.m.set(i, x), () => this.m.delete(i)); if (this.m.size > 22) for (const [j, x] of this.m) { const d = Math.abs(j - i); if (x && Math.min(d, this.n - d) > 9) { x.close(); this.m.delete(j); } } }
  free() { for (const x of this.m.values()) x && x.close(); this.m.clear(); }
  draw(dt) {
    const near = this.y < sy + H * 2.2 && this.y + this.h > sy - H * 1.2; if (!near) { if (this.m.size) this.free(); return; } this.load(); if (!this.b.length) return;
    const vis = this.y < sy + H * .94 && this.y + this.h > sy, N = this.n, p = cl((sy + H - this.y) / (H + this.h)); if (this.y > sy + H * 1.15) this.t = 0; else if (vis) this.t += dt; let f;
    if (this.name === 'serve') f = Math.min(N - 1, cl((this.t - .25) / 3.6) * (N - 1)); else if (this.name === 'model') { const to = eo(p * 1.02) * (N - 1) * .5 + p * (N - 1) * .5; this.f = this.f === undefined ? to : this.f + (to - this.f) * Math.min(1, dt * 6); f = this.f; } else f = p * N * .9 - (1 - eo(this.t / 1.9)) * N * .9 + N * 4 + this.k * 7;
    const i = Math.round(f) % N; for (const j of [0, 1, 2, 3, 4, -1, 5, 6]) this.get((i + j + N) % N); const im = this.m.get(i); if (!im || i === this.i) return; this.i = i;
    if (!this.cx) { this.cv.width = im.width; this.cv.height = im.height; this.cx = this.cv.getContext('2d'); const old = this.el.querySelector('img'); this.el.append(this.cv); if (old) old.hidden = true; } this.cx.clearRect(0, 0, im.width, im.height); this.cx.drawImage(im, 0, 0);
  }
}

/* ---------- flowers rolling along the sides, strings of marigold on wide screens, petals falling behind the words */
const ART = ['marigold', 'rose', 'jasmine', 'mum', 'marigold2', 'lotus'], rnd = (a, b) => (n => n - Math.floor(n))(Math.sin(a * 91.7 + b * 47.3) * 43758.5);
function garden(s, n) {
  const g = document.createElement('div'); g.className = 'amb'; g.setAttribute('aria-hidden', 'true'); const wide = innerWidth >= 960, tall = s.offsetHeight / H, many = Math.round((wide ? 5 : 3) * Math.max(1, tall)); let h = '';
  for (let i = 0; i < many; i++) { const left = (i + n) % 2, size = (wide ? 74 : 46) + rnd(n, i) * (wide ? 92 : 34), out = wide ? -size * .3 + rnd(i, n) * innerWidth * .045 : -size * (.52 + rnd(i, n) * .16); h += `<img class="fw" src="art/${ART[(i * 2 + n) % 6]}.webp" alt="" style="width:${size | 0}px;${left ? 'left' : 'right'}:${out | 0}px;top:${((i + .25 + rnd(n, i + 9) * .5) / many * 100).toFixed(1)}%" data-v="${(.05 + rnd(i, n + 3) * .16).toFixed(3)}" data-r="${((left ? 1 : -1) * (.16 + rnd(i, n + 5) * .2)).toFixed(3)}">`; }
  for (let i = 0; i < (wide ? 12 : 7); i++) { const l = rnd(i, n + 20), x = i % 2 ? l * (wide ? 13 : 3) : (wide ? 87 : 95) + l * (wide ? 13 : 3); h += `<b class="pt c${i % 4}" style="left:${x.toFixed(1)}%;--d:${(-rnd(n, i + 30) * 14).toFixed(1)}s;--t:${(9 + rnd(i, n + 40) * 8).toFixed(1)}s;--s:${(11 + rnd(i, n + 50) * 9).toFixed(0)}px"></b>`; }
  if (wide && n % 3 === 1) for (const [side, x, k] of [['left', 5, .62], ['left', 8.6, .42], ['right', 5, .5], ['right', 8.6, .7]]) h += `<img class="mala" src="art/strand.webp" alt="" style="${side}:${x}%;height:${k * 380 | 0}px" data-k="${k}">`;
  g.innerHTML = h; s.prepend(g);
}

V.alive = () => {
  document.documentElement.classList.toggle('fx', !calm); if (calm) return; spins.forEach(s => s.free()); L = []; spins = []; strips = [];
  document.querySelectorAll('#content .s').forEach((s, n) => {
    const fresh = !seen.has(s.id); seen.add(s.id); garden(s, n);
    s.querySelectorAll('h2').forEach(h => { if (h.closest('form')) return; h.innerHTML = h.textContent.trim().split(/\s+/).map((w, i) => `<span class="wd"><span class="cm" style="--f:translateY(105%) rotate(7deg);--w:${i * 90}ms">${w.replace(/[&<>]/g, c => '&#' + c.charCodeAt(0) + ';')}</span></span>`).join(' '); h.querySelectorAll('.cm').forEach(e => L.push({e, a: h})); });
    for (const [q, from, gap, o, wait] of COME) { let i = 0, row = null; s.querySelectorAll(q).forEach(e => { if (e.classList.contains('cm')) return; e.classList.add('cm'); e.style.setProperty('--f', from); if (o) e.style.transformOrigin = o; const a = e.closest('article,.sw>div') || e, y = a.offsetTop; if (row !== null && Math.abs(y - row) > 40 && !gap) i = 0; const across = a.offsetLeft / innerWidth; e.style.setProperty('--w', Math.round((wait || 0) + (gap ? Math.min(3, across * 3.2) * gap : 0) + (row === y ? i * 0 : 0)) + 'ms'); row = y; i++; L.push({e, a: q === '.leaf' ? e : a}); }); }
    if (!fresh) s.querySelectorAll('.cm').forEach(e => { e.classList.add('in', 'now'); });
    s.querySelectorAll('[data-spin]').forEach((e, k) => { const x = new Spin(e); x.k = k; if (!fresh) x.t = 99; spins.push(x); }); s.querySelectorAll('.strip').forEach(e => strips.push({e, k: [...e.children]}));
  });
  flora = [...document.querySelectorAll('.fw,.mala')].map(e => ({e, v: +e.dataset.v || 0, r: +e.dataset.r || 0, k: +e.dataset.k || 0, s: e.closest('.s')})); measure(); go(0);
};
function measure() { H = innerHeight; for (const x of L) x.y = top(x.a); for (const x of [...spins, ...strips]) { const e = x.el || x.e; x.y = top(e); x.h = e.offsetHeight; } for (const f of flora) { f.sy = top(f.s); f.sh = f.s.offsetHeight; } }
let rolled = null;
function roll(t) { const c = document.getElementById('count'); if (!c) return; if (t !== undefined) { rolled = t; return; } if (rolled === null) return; rolled += 1 / 60; const k = eo(rolled / 1.5), d = V.left && V.left(); if (d) c.querySelectorAll('b').forEach(b => { b.textContent = Math.round(d[b.dataset.k] * k); }); if (rolled >= 1.5) rolled = null; }
function go(dt) {
  for (const x of L) { const on = x.y < sy + H * .93, off = x.y > sy + H * 1.12; if (on && !x.on) { x.on = 1; x.e.classList.add('in'); if (x.e.matches('.count>div:first-child')) roll(0); } else if (off && x.on) { x.on = 0; x.e.classList.remove('in', 'now'); } }
  for (const s of spins) s.draw(dt);
  for (const s of strips) if (s.y < sy + H * 1.2 && s.y + s.h > sy - 50) { const p = eo((sy + H - s.y) / (H * .8)); s.k.forEach((f, i) => { f.style.transform = `translateX(${(1 - p) * (90 + i * 90)}px) rotate(${swing * (i % 2 ? .7 : 1)}deg)`; }); }
  for (const f of flora) if (f.sy < sy + H + 200 && f.sy + f.sh > sy - 200) { const d = sy + H * .5 - f.sy - f.sh * .5; f.e.style.transform = f.k ? `rotate(${(swing * (1.6 - f.k)).toFixed(2)}deg)` : `translate3d(0,${(d * f.v).toFixed(1)}px,0) rotate(${(d * f.r).toFixed(1)}deg)`; }
}
function tick(ms) {
  const dt = Math.min(.05, (ms - last) / 1000) || .016; last = ms; const was = sy; sy += (scrollY - sy) * (1 - Math.exp(-dt * 14)); if (Math.abs(scrollY - sy) < .3 || Math.abs(scrollY - sy) > H * 2) sy = scrollY; vy = (sy - was) / dt / H;
  sv += (-swing * 34 - sv * 3.4 + cl(vy, -3, 3) * 26 + Math.sin(ms / 1400) * 5) * dt; swing = cl(swing + sv * dt * 3, -9, 9); if (ms - at > 700) { at = ms; measure(); } roll(); go(dt); requestAnimationFrame(tick);
}
const r = V.render; V.render = () => { r(); V.alive(); }; if (!calm) { addEventListener('resize', measure); requestAnimationFrame(tick); } V.alive();
}
