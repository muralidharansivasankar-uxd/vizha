/* Turns the details into the words on each scene. Every value is escaped, blank details simply do not appear. */
const V = {};
{
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const $ = i => document.getElementById(i), copy = o => JSON.parse(JSON.stringify(o));
const has = s => String(s ?? '').trim() !== '';
const day = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; };
const say = (s, o = {weekday: 'long', day: 'numeric', month: 'long'}) => { const d = day(s); return d ? d.toLocaleDateString('en-IN', o) : ''; };
const web = s => /^https:\/\//i.test((s || '').trim()) ? s.trim() : '';
const maps = (link, place) => web(link) || (has(place) ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place.replace(/\n/g, ' ')) : '');
const pairName = d => [d.couple.one, d.couple.two].filter(has).join(' & ');
const cal = (title, date, details, place) => { const d = day(date); if (!d) return ''; const f = x => x.getFullYear() + String(x.getMonth() + 1).padStart(2, '0') + String(x.getDate()).padStart(2, '0'), e = new Date(d); e.setDate(e.getDate() + 1);
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) + `&dates=${f(d)}/${f(e)}&details=` + encodeURIComponent(details || '') + '&location=' + encodeURIComponent(place || ''); };
const items = o => ((o && o.items) || []).filter(x => has(x.name));
const on = id => V.data.show[id] !== false;
const btn = (href, t, alt) => href ? `<a class="b${alt ? ' alt' : ''}" target="_blank" rel="noopener" href="${esc(href)}">${t}</a>` : '';

/* a heading stays on one line while that keeps it readable. A long one takes two lines instead */
V.fit = (el, room, two) => { if (!el) return; const st = el.style; st.fontSize = st.whiteSpace = ''; const b = parseFloat(getComputedStyle(el).fontSize); st.whiteSpace = 'nowrap'; const k = room / Math.max(el.scrollWidth, 1); if (k >= 1) return; if (!two || k > .68 || !/\S\s+\S/.test(el.textContent)) { st.fontSize = b * k * .985 + 'px'; return; }
  st.whiteSpace = 'normal'; for (let z = Math.min(.82, k * 1.9), i = 0; i < 14; i++, z *= .94) { st.fontSize = b * z + 'px'; if (el.scrollWidth <= room + 1 && el.offsetHeight < parseFloat(getComputedStyle(el).lineHeight) * 2.4) break; } };
V.render = () => {
  const d = V.data, c = d.couple, fam = d.families, v = d.venue;
  $('s-couple').innerHTML = `<p>${esc(c.top)}</p><h1><span>${esc(c.one)}</span>${has(c.one) && has(c.two) ? '<i>&amp;</i>' : ''}<span>${esc(c.two)}</span></h1><p>${esc(c.bottom)}</p>${has(c.date) || has(c.place) ? `<p class="when">${[say(c.date, {day: 'numeric', month: 'long', year: 'numeric'}), c.place].filter(has).map(esc).join('<span class="sp">, </span><br>')}</p>` : ''}`;
  const tie = p => String(p ?? '').split('\n').map(l => { const w = l.trim().split(/\s+/), t = w.slice(1).join(' '); return w.length > 2 && /\.$/.test(w[0]) && t.length < 19 ? w[0] + ' ' + t.replace(/ /g, '\u00a0') : l; }).join('\n'); /* a name stays together when its line has to break */
  const side = (n, rel, p, m) => has(n) || has(p) ? `<h2>${esc(n)}</h2>${has(p) ? `<p class="rel">${rel}</p><p class="par">${esc(tie(p))}</p>` : ''}${has(m) ? `<p class="more">${esc(m)}</p>` : ''}` : '';
  $('leafA').innerHTML = on('families') ? side(fam.brideName, 'Daughter of', fam.brideParents, fam.brideMore) : ''; $('leafB').innerHTML = on('families') ? side(fam.groomName, 'Son of', fam.groomParents, fam.groomMore) : '';
  const ev = on('events') ? items(d.events) : [];
  $('s-events').innerHTML = ev.map(x => { const m = maps(x.map, x.place && [x.place, v.address].filter(has).join(', ')); return `<article class="t fn"><h2>${esc(x.name)}</h2><p class="d">${[say(x.date), x.time].filter(has).map(esc).join(', ')}</p><p>${[x.place, x.note].filter(has).map(esc).join('<br>')}</p>${web(x.map) ? `<div class="btns">${btn(m, 'Open map')}</div>` : ''}</article>`; }).join('');
  const t = day(c.date);
  $('s-countdown').innerHTML = on('countdown') && t ? `<p>${esc(d.countdown.heading)}</p><h2>${esc(say(c.date, {weekday: 'long'}))}, <span>${esc(say(c.date, {day: 'numeric', month: 'long', year: 'numeric'}))}</span></h2>${has(c.time) ? `<p>${esc(c.time)}</p>` : ''}<div class="row"><div class="count" id="count" role="timer">${['days', 'hours', 'minutes', 'seconds'].map(k => `<div><b data-k="${k}">0</b>${k}</div>`).join('')}</div><div class="btns">${btn(cal('Wedding of ' + pairName(d), c.date, c.time, c.place), 'Save the date')}</div></div>` : '';
  const ways = [['By train', v.train], ['By bus', v.bus], ['By air', v.air], ['Parking', v.parking], ['Staying over', v.stay]].filter(x => has(x[1])), m = maps(v.map, [v.name, v.address].filter(has).join(', '));
  $('s-venue').innerHTML = on('venue') && (has(v.name) || has(v.address)) ? `<p>${esc(v.heading)}</p><h2>${esc(v.name)}</h2><p class="ad">${esc(String(v.address ?? '').replace(/(\d{3}) (\d{3})(?!\d)/g, '$1\u00a0$2'))}</p><div class="btns">${btn(m, 'Open in Google Maps')}${ways.length ? '<button type="button" class="b alt" id="way-o">How to get there</button>' : ''}</div>` : '';
  $('way').innerHTML = `<h2 id="way-h">Getting to ${esc(v.name || 'the hall')}</h2><dl>${ways.map(x => `<div><dt>${x[0]}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl><div class="btns">${btn(m, 'Open in Google Maps')}<button type="button" class="b alt" id="way-c">Close</button></div>`;
  const who = on('contact') ? (d.contact.items || []).filter(x => has(x.phone)) : [], bye = on('bye');
  $('s-bye').innerHTML = bye || who.length ? `${bye ? `<h2>${esc(d.bye.heading)}</h2>${has(d.bye.text) ? `<p>${esc(d.bye.text)}</p>` : ''}` : ''}${who.length ? `<div class="btns">${who.map((x, i) => `<a class="b${i ? ' alt' : ''}" href="tel:${esc(x.phone.replace(/[^\d+]/g, ''))}" aria-label="Call ${esc(x.name)}, ${esc(x.role)}"><span>Call ${esc(x.name)}<small>${esc(x.role)}</small></span></a>`).join('')}</div>` : ''}${bye && has(d.bye.tag) ? `<p class="tag">${esc(d.bye.tag)}</p>` : ''}` : '';
  document.title = has(c.one) && V.guest ? pairName(d) : document.title;
  const snd = $('sound'), src = /^data:audio\//.test(c.music || '') || web(c.music) ? c.music : ''; snd.hidden = !src; if (V.tune && V.tune.dataset.s !== String(src.length)) { V.tune.pause(); V.tune = null; } snd.textContent = V.tune && !V.tune.paused ? 'Music off' : 'Music on';
  tickCount(); if (V.plan) { V.plan(); V.refit(); }
};
document.addEventListener('click', e => { if (e.target.closest('#way-o')) $('way').showModal(); if (e.target.closest('#way-c') || e.target === $('way')) $('way').close(); });
/* when the muhurtham begins: the first time in "9:00 to 10:30 am"; midnight when no time is given */
const starts = c => { const d = day(c.date); if (!d) return d; const r = [...(c.time || '').matchAll(/(\d{1,2})(?:[:.](\d\d))?\s*([ap])?\.?(?:m\b)?/gi)].filter(m => +m[1] <= 23), a = r[0], z = r.find(m => m[3]); if (!a || !(a[2] || a[3] || z)) return d;
  let h = +a[1], k = (z ? z[3] : '').toLowerCase(); if (k && h <= 12) { if (!a[3] && k === 'p' && h % 12 > +z[1] % 12) k = 'a'; h = h % 12 + (k === 'p' ? 12 : 0); } d.setHours(h, +(a[2] || 0)); return d; };
function tickCount() { const c = $('count'), t = starts(V.data.couple); if (!c || !t) return; const s = Math.max(0, Math.floor((t - Date.now()) / 1000)), v = {days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60}; c.querySelectorAll('b').forEach(b => { const x = String(v[b.dataset.k]); if (b.textContent !== x) b.textContent = x; }); }
setInterval(tickCount, 1000);
$('sound').onclick = () => { const src = V.data.couple.music; if (!V.tune) { V.tune = new Audio(src); V.tune.loop = true; V.tune.dataset.s = src.length; } if (V.tune.paused) V.tune.play().then(() => $('sound').textContent = 'Music off', () => {}); else { V.tune.pause(); $('sound').textContent = 'Music on'; } };

/* details: the sample, or invites/<name>.json when the link ends in ?i=<name> */
V.clean = d => { const o = copy(INVITE.sample); o.show = Object.assign({}, o.show, d.show || {}); for (const s of INVITE.schema) { const from = d[s.id] || {}; for (const f of s.fields) if (typeof from[f[0]] === 'string') o[s.id][f[0]] = from[f[0]]; if (s.list && Array.isArray(from.items)) o[s.id].items = from.items.slice(0, s.list.max).map(x => Object.fromEntries(s.list.fields.map(f => [f[0], typeof x[f[0]] === 'string' ? x[f[0]] : '']))); } return o; };
V.esc = esc; V.day = day; V.has = has; V.copy = copy; V.ART = {}; V.guess = () => ''; V.pairName = pairName; V.items = items; V.on = on;
V.guest = INVITE.published; V.data = copy(INVITE.sample); V.render();
const who = new URLSearchParams(location.search).get('i');
V.ready = !who || !/^[a-z0-9-]+$/i.test(who) ? Promise.resolve(false) : fetch(`invites/${who}.json`).then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => { V.guest = true; V.data = V.clean(d); V.render(); return true; }, () => false);
}
