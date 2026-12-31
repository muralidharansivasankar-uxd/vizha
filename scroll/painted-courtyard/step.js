/* Previous, next, dots and the section list. The page's own script says where each stop is:
   V.stops() gives [{id, y, end}] in page order. y is where the screen rests, end is where a long stop finishes. */
{
const $ = i => document.getElementById(i), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const NAME = {couple: 'Welcome', families: 'Families', story: 'Our story', events: 'Functions', countdown: 'Countdown', venue: 'Venue', feast: 'Feast', wear: 'What to wear', gallery: 'Photos', live: 'Watch live', info: 'Good to know', gifts: 'Gifts', rsvp: 'RSVP', contact: 'Call us', bye: 'Closing'};
const arrow = d => `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`, UP = arrow('M4 12.500l6-6 6 6'), DOWN = arrow('M4 7.500l6 6 6-6');
const bar = $('step'), rail = $('rail');
bar.innerHTML = `<div id="st-l" hidden></div><button type="button" id="st-p" aria-label="Previous">${UP}</button><button type="button" id="st-m" aria-expanded="false" aria-controls="st-l"><b></b><span class="dots" aria-hidden="true"></span></button><button type="button" id="st-n" aria-label="Next">${DOWN}</button>`;
const list = $('st-l'), mid = $('st-m'), prev = $('st-p'), next = $('st-n');
let ids = [], at = -1, goal = null, run = 0;
const last = () => document.documentElement.scrollHeight - innerHeight;
const now = (s, y) => { let i = 0; s.forEach((x, n) => { if (x.y <= y) i = n; }); return i; };

function glide(y, far) {
  y = Math.max(0, Math.min(y, last())); const from = scrollY, d = y - from, H = innerHeight, id = ++run; goal = y;
  if (calm || far && Math.abs(d) > H * 5) { scrollTo(0, y); goal = null; return; }
  const ms = Math.min(4200, 620 + 430 * Math.abs(d) / H), t0 = performance.now();
  const go = t => { if (id !== run) return; const k = Math.min(1, Math.max(0, (t - t0) / ms)); scrollTo(0, from + d * (k < .5 ? 4 * k * k * k : 1 - Math.pow(2 - 2 * k, 3) / 2)); if (k < 1) requestAnimationFrame(go); else goal = null; };
  requestAnimationFrame(go);
}
const stop = () => { run++; goal = null; };
function move(dir) {
  const s = V.stops(), H = innerHeight, y = goal ?? scrollY, i = now(s, y + 6), c = s[i], end = Math.min(c.end || 0, last());
  if (dir > 0) { if (end > y + H * .12) return glide(Math.min(end, y + H * .82)); if (s[i + 1]) glide(s[i + 1].y); }
  else if (y > c.y + H * .12) glide(c.end ? Math.max(c.y, y - H * .82) : c.y); else if (s[i - 1]) glide(s[i - 1].y);
}
prev.onclick = () => move(-1); next.onclick = () => move(1);
const open = on => { list.hidden = !on; mid.setAttribute('aria-expanded', on); };
mid.onclick = () => { open(list.hidden); if (!list.hidden) (list.querySelector('.at') || list.firstChild).focus({preventScroll: true}); };
const jump = e => { const b = e.target.closest('[data-go]'); if (!b) return; const s = V.stops().find(x => x.id === b.dataset.go); if (e.currentTarget === list) { open(false); mid.focus({preventScroll: true}); } if (s) glide(s.y, 1); };
list.onclick = jump; rail.onclick = jump;
document.addEventListener('pointerdown', e => { if (!bar.contains(e.target)) open(false); });
for (const n of ['wheel', 'touchstart']) addEventListener(n, stop, {passive: true});
addEventListener('keydown', e => {
  if (e.key === 'Escape' && !list.hidden) { open(false); mid.focus({preventScroll: true}); }
  if (e.target.closest('input,textarea,select,#edit') || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); move(e.key === 'ArrowRight' ? 1 : -1); } else if (/^(Arrow(Up|Down)|Page|Home|End| $)/.test(e.key)) stop();
});

let kept = null, asked = 0; addEventListener('resize', () => { kept = null; }); /* measured twice a second, not on every frame */
function look() {
  const nowT = performance.now(); if (!kept || !kept.length || nowT - asked > 500) { kept = V.stops(); asked = nowT; }
  const s = kept; if (!s.length) return requestAnimationFrame(look);
  const u = [...new Set(s.map(x => x.id))]; if (u.join() !== ids.join()) { ids = u; at = -1; list.innerHTML = ids.map(i => `<button type="button" data-go="${i}">${NAME[i]}</button>`).join(''); rail.innerHTML = ids.map(i => `<button type="button" data-go="${i}" aria-label="${NAME[i]}"><span>${NAME[i]}</span></button>`).join(''); bar.querySelector('.dots').innerHTML = ids.map(() => '<i></i>').join(''); }
  const y = scrollY, k = now(s, y + innerHeight * .38), n = ids.indexOf(s[k].id), start = y < 40, sig = n * 2 + start;
  if (sig !== at) { at = sig; mid.firstChild.textContent = start ? 'Scroll, or tap next' : NAME[ids[n]]; mid.setAttribute('aria-label', `${NAME[ids[n]]}, ${n + 1} of ${ids.length}. All sections`);
    for (const q of [list, rail, bar.querySelector('.dots')]) [...q.children].forEach((b, j) => { b.classList.toggle('at', j === n); if (b.dataset.go) j === n ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); }); }
  prev.disabled = y < 6; next.disabled = y > last() - 6 || y > s[s.length - 1].y - 6; requestAnimationFrame(look);
}
requestAnimationFrame(look);
}
