/* Temple tank at dusk. Turns the details into "beats": short pieces of the invitation, each tied to a moment in the film.
   A beat is {id, at: [film frame when it settles, frame when it leaves], hold: scroll length in screens, h: html}. */
const V = {};
{
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const $ = i => document.getElementById(i), copy = o => JSON.parse(JSON.stringify(o));
const has = s => String(s ?? '').trim() !== '';
const day = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; };
const say = (s, o = {weekday: 'long', day: 'numeric', month: 'long'}) => { const d = day(s); return d ? d.toLocaleDateString('en-IN', o) : ''; };
const pic = s => /^data:image\/(jpeg|png|webp);/.test(s || '') ? s : '';
const web = s => /^https:\/\//i.test((s || '').trim()) ? s.trim() : '';
const maps = (link, place) => web(link) || (has(place) ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place.replace(/\n/g, ' ')) : '');
const guess = n => /halad|haldi|nalang|turmeric|manjal/i.test(n) ? 'haldi' : /mehe?nd|henna|marudha/i.test(n) ? 'mehendi' : /sangeet|music|dance|cocktail|dj/i.test(n) ? 'music' : /recep|engage|nichay|betroth|party/i.test(n) ? 'reception' : 'wedding';
/* the object standing on the ledge for each kind of function, and the film frame that looks at it */
const ART = {haldi: 'Turmeric bowl', mehendi: 'Henna plate', music: 'Thavil drum', reception: 'Flower pot', wedding: 'Kalasam'}, SPOT = {haldi: 160, mehendi: 173, music: 186, reception: 199, wedding: 212};
const cal = (title, date, details, place) => { const d = day(date); if (!d) return ''; const f = x => x.getFullYear() + String(x.getMonth() + 1).padStart(2, '0') + String(x.getDate()).padStart(2, '0'), e = new Date(d); e.setDate(e.getDate() + 1);
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) + `&dates=${f(d)}/${f(e)}&details=` + encodeURIComponent(details || '') + '&location=' + encodeURIComponent(place || ''); };
const items = (o, ...k) => (o.items || []).filter(x => k.some(q => has(x[q])));
const pairName = d => [d.couple.one, d.couple.two].filter(has).join(' & ');
const p = (t, c = '') => has(t) ? `<p${c && ` class="${c}"`}>${esc(t)}</p>` : '', h2 = (t, c = '') => has(t) ? `<h2${c && ` class="${c}"`}>${esc(t)}</h2>` : '';
const a = (href, t, alt) => href ? `<a class="b${alt ? ' alt' : ''}" target="_blank" rel="noopener" href="${esc(href)}">${t}</a>` : '';
const btns = (...l) => l.some(Boolean) ? `<div class="btns">${l.join('')}</div>` : '';
const frame = (src, alt) => `<div class="ph"><div class="in">${pic(src) ? `<img src="${pic(src)}" alt="${esc(alt || 'Photo of the couple')}">` : '<span>Photo<br>to be added</span>'}</div><img class="fr" src="art/frame.webp" alt=""></div>`;
/* the stretches of film where n beats settle: the prepared resting places when the number matches, otherwise shared out evenly */
const rest = (n, l) => { if (n === l.length) return l; const a0 = l[0][0], b0 = l[l.length - 1][1], w = (b0 - a0) / n; return Array.from({length: n}, (_, i) => [a0 + w * (i + .12), a0 + w * (i + .82)]); };

const make = {
  couple(o, d, wide) {
    const t = day(o.date), date = t ? `<span>${esc(t.toLocaleDateString('en-IN', {weekday: 'long'}))},</span><span>${esc(say(o.date, {day: 'numeric', month: 'long', year: 'numeric'}))}</span>` : '<span>Date to be</span><span>announced</span>', two = has(o.one) && has(o.two);
    return [{k: 'names', at: [0, 6], hold: .4, h: `${p(o.top)}<h1><span>${esc(o.one)}${two ? ' <i>&amp;</i>' : ''}</span>${has(o.two) ? `<span>${esc(o.two)}</span>` : ''}</h1>${p(o.bottom, 'dk')}`},
      {k: 'date', at: [34, 44], hold: .7, day: 1, h: `${p(o.intro)}<h2>${date}</h2>${p([o.time, o.place].filter(has).join('\n'), 'dk')}`}];
  },
  families(o) {
    const side = (n, rel, q, m) => has(n) || has(q) ? {h: `${p(rel === 'Son of' ? 'The groom' : 'The bride')}${h2(n)}${has(q) ? `<p class="big"><small>${rel}</small>${esc(q)}</p>` : ''}${p(m)}`} : 0;
    const l = [has(o.bless) || has(o.message) ? {h: p(o.bless) + p(o.message, 'msg')} : 0, side(o.brideName, 'Daughter of', o.brideParents, o.brideMore), side(o.groomName, 'Son of', o.groomParents, o.groomMore)].filter(Boolean), s = rest(l.length, [[77, 83], [90, 96], [103, 109]]);
    return l.map((x, i) => ({...x, at: s[i], fx: i ? 'side' : 'near'}));
  },
  story(o) { const l = items(o, 'title', 'text', 'photo'), s = rest(l.length, [[116, 121], [127, 132], [138, 142]]); return l.map((x, i) => ({at: s[i], fx: 'swing', h: `${p(o.heading, 'top')}${frame(x.photo, x.title)}<div class="cap">${h2(x.title, 'sm')}${p(x.text)}</div>`})); },
  events(o, d) { return items(o, 'name').map((x, i) => { const f = SPOT[ART[x.art] ? x.art : guess(x.name)]; return {at: [f, f + 4], fx: 'side', day: f !== 199, h: `${i ? '' : p(o.heading, 'top')}${h2(x.name)}${p([say(x.date), x.time].filter(has).join('\n'), 'big')}${p(x.place)}${p(x.note)}${btns(a(maps(x.map, x.place && [x.place, d.venue.address].filter(has).join(', ')), 'Open map'), a(cal(`${x.name}: ${pairName(d)}`, x.date, [x.time, x.note].filter(has).join('. '), x.place), 'Save date', 1))}`}; }); },
  countdown(o, d) {
    const t = day(d.couple.date); if (!t) return []; const y = t.getFullYear(), m = t.getMonth(), f = new Date(y, m, 1).getDay(), n = new Date(y, m + 1, 0).getDate(), c = [...Array(f).fill(0), ...Array.from({length: n}, (_, i) => i + 1)]; while (c.length % 7) c.push(0);
    const r = []; for (let i = 0; i < c.length; i += 7) r.push(c.slice(i, i + 7));
    return [{at: [226, 231], fx: 'pop', hold: .9, day: 1, h: `<div class="cd">${h2(o.heading)}<div class="count" id="count" role="timer">${['days', 'hours', 'minutes', 'seconds'].map(k => `<div><b data-k="${k}">0</b>${k}</div>`).join('')}</div></div><div class="cal"><p class="big">${esc(t.toLocaleDateString('en-IN', {month: 'long', year: 'numeric'}))}</p><table><thead><tr>${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${r.map(q => `<tr>${q.map(x => x === t.getDate() ? `<td class="on"><span>${x}</span></td>` : `<td>${x || ''}</td>`).join('')}</tr>`).join('')}</tbody></table>${btns(a(cal('Wedding of ' + pairName(d), d.couple.date, d.couple.time, d.couple.place), 'Add to Google Calendar'))}</div>`}];
  },
  venue(o) {
    if (!has(o.name) && !has(o.address)) return []; const dl = (...l) => { l = l.filter(x => has(x[1])); return l.length ? `<dl>${l.map(x => `<div><dt>${x[0]}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl>` : ''; };
    const l = [`${p(o.heading, 'top')}${pic(o.photo) ? frame(o.photo, 'The wedding hall') : ''}${h2(o.name)}${p(o.address, 'big')}${btns(a(maps(o.map, [o.name, o.address].filter(has).join(', ')), 'Open in Google Maps'))}`, dl(['By train', o.train], ['By bus', o.bus], ['By air', o.air]), dl(['Parking', o.parking], ['Staying over', o.stay])].filter(Boolean), s = rest(l.length, [[238, 241], [243, 246], [248, 250.5]]);
    return l.map((h, i) => ({h, at: s[i], fx: 'near', day: 1}));
  },
  feast(o) { const l = [has(o.heading) || has(o.text) ? h2(o.heading) + p(o.text) : 0, ...items(o, 'title', 'text').map(x => h2(x.title, 'sm') + p(x.text, 'big'))].filter(Boolean), s = rest(l.length, [[269, 273], [275, 278], [282, 286], [288, 291]]); return l.map((h, i) => ({h, at: s[i], fx: 'rise'})); },
  wear(o) { const l = items(o, 'name', 'text'); return l.length ? [{at: [305, 309], fx: 'fan', hold: .8, h: `${h2(o.heading)}${p(o.text)}<ul class="sw">${l.map(x => `<li><span>${['c1', 'c2', 'c3'].map(k => x[k]).filter(c => /^#[0-9a-f]{6}$/i.test(c || '')).map(c => `<i style="--k2:${c}"></i>`).join('')}</span><div><b>${esc(x.name)}</b>${esc(x.text)}</div></li>`).join('')}</ul>`}] : []; },
  gallery(o) { const l = items(o, 'photo', 'text'); return l.length ? [{at: [328, 340], fx: 'strip', hold: .5 + l.length * .42, h: `${h2(o.heading)}<div class="strip">${l.map(x => `<figure>${frame(x.photo, x.text)}${has(x.text) ? `<figcaption>${esc(x.text)}</figcaption>` : ''}</figure>`).join('')}</div>`}] : []; },
  live(o) { return [{at: [341, 342], fx: 'rise', h: h2(o.heading) + p(o.text, 'big') + btns(a(web(o.link), 'Watch the live video'))}]; },
  info(o) { const l = items(o, 'title', 'text'), s = rest(l.length, [[343, 344.5], [346, 347.5], [349, 350.5]]); return l.map((x, i) => ({at: s[i], fx: 'rise', h: `${p(o.heading, 'top')}${h2(x.title, 'sm')}${p(x.text, 'big')}`})); },
  gifts(o) { return has(o.text) ? [{at: [351, 352], fx: 'rise', h: h2(o.heading) + p(o.text, 'big')}] : []; },
  contact(o) { const l = items(o, 'name', 'phone'); return l.length ? [{at: [353, 355.5], fx: 'rise', hold: .7, h: `${h2(o.heading)}<div class="ppl">${l.map(x => `<div><b>${esc(x.name)}</b>${has(x.role) ? `<span>${esc(x.role)}</span>` : ''}${has(x.phone) ? `<a class="b" href="tel:${esc(x.phone.replace(/[^\d+]/g, ''))}">${esc(x.phone)}</a>` : ''}</div>`).join('')}</div>`}] : []; },
  bye(o, d) { return [{at: [372, 379], fx: 'rise', hold: .9, h: `${p(o.heading, 'big')}<h2><span>${esc(d.couple.one)}${has(d.couple.one) && has(d.couple.two) ? ' &amp;' : ''}</span><span>${esc(d.couple.two)}</span></h2>${p(o.text, 'big')}${p(o.tag)}`}]; }
};

V.beats = [];
V.render = () => {
  const d = V.data, wide = $('stage').clientWidth > $('stage').clientHeight; V.wide = wide;
  V.beats = INVITE.schema.filter(s => d.show[s.id] !== false).flatMap(s => make[s.id](d[s.id], d, wide).map((b, i) => ({hold: .5, fx: 'rise', ...b, id: s.id, i})));
  $('beats').innerHTML = V.beats.map((b, i) => `<section class="t ${b.id} ${b.k || ''}${b.day ? ' day' : ''}" data-i="${i}"${b.i ? '' : ` id="s-${b.id}"`}>${b.h}</section>`).join('');
  V.beats.forEach((b, i) => { b.el = $('beats').children[i]; });
  const ids = new Set(V.beats.map(b => b.id));
  if (V.guest && has(d.couple.one)) document.title = pairName(d);
  const c = d.couple, snd = $('sound'), src = /^data:audio\//.test(c.music || '') || web(c.music) ? c.music : ''; snd.hidden = !src; if (V.tune && V.tune.dataset.s !== String(src.length)) { V.tune.pause(); V.tune = null; } snd.textContent = V.tune && !V.tune.paused ? 'Music off' : 'Music on';
  tickCount(); V.layout && V.layout();
};
function tickCount() { const c = $('count'), t = day(V.data.couple.date); if (!c || !t) return; const s = Math.max(0, Math.floor((t - Date.now()) / 1000)), v = {days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60}; c.querySelectorAll('b').forEach(b => { const x = String(v[b.dataset.k]); if (b.textContent !== x) b.textContent = x; }); }
setInterval(tickCount, 1000);
/* where each stop rests, for step.js. In the photo strip every photo gets a stop, with the photo in the middle */
V.stops = () => V.beats.flatMap((b, i) => {
  if (b.y0 === undefined) return []; if (!i) return [{id: b.id, y: 0}]; if (b.id !== 'gallery') return [{id: b.id, y: b.y0 + (b.y1 - b.y0) * .3}];
  const W = $('stage').clientWidth, H = $('stage').clientHeight, s = b.el.querySelector('.strip'), nx = V.beats[i + 1], from = b.y0 - b.go * .3, len = b.y1 - b.y0 + b.go * .3 + (nx ? Math.min(nx.go * .45, H * .4) : 1) * .4, z = s.scrollWidth - W * .36, l = [];
  for (const f of s.children) { const y = Math.max(b.y0, Math.min(b.y1, from + len * (W * .62 + f.offsetLeft + f.offsetWidth / 2 - W / 2) / z)); if (!l.length || y - l[l.length - 1].y > H * .08) l.push({id: b.id, y}); } return l; });
V.go = id => { const b = V.beats.find(b => b.id === id); if (b && b.y0 !== undefined) scrollTo({top: b.i || b.id !== 'couple' ? (b.y0 + (b.y1 - b.y0) * .3) : 0, behavior: 'auto'}); };
$('sound').onclick = () => { const src = V.data.couple.music; if (!V.tune) { V.tune = new Audio(src); V.tune.loop = true; V.tune.dataset.s = src.length; } if (V.tune.paused) V.tune.play().then(() => $('sound').textContent = 'Music off', () => {}); else { V.tune.pause(); $('sound').textContent = 'Music on'; } };

/* details: the sample, or invites/<name>.json when the link ends in ?i=<name> */
V.clean = d => { const o = copy(INVITE.sample); o.show = Object.assign({}, o.show, d.show || {}); for (const s of INVITE.schema) { const from = d[s.id] || {}; for (const f of s.fields) if (typeof from[f[0]] === 'string') o[s.id][f[0]] = from[f[0]]; if (s.list && Array.isArray(from.items)) o[s.id].items = from.items.slice(0, s.list.max).map(x => Object.fromEntries(s.list.fields.map(f => [f[0], typeof x[f[0]] === 'string' ? x[f[0]] : '']))); } return o; };
Object.assign(V, {esc, day, has, copy, ART, guess, pairName, guest: INVITE.published, data: copy(INVITE.sample)});
const who = new URLSearchParams(location.search).get('i');
V.ready = !who || !/^[a-z0-9-]+$/i.test(who) ? Promise.resolve(false) : fetch(`invites/${who}.json`).then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => { V.guest = true; V.data = V.clean(d); V.render(); return true; }, () => false);
}
