/* Turns the details into the page. Every value is escaped, blank details simply do not appear. */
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
const h2 = (t, c = '') => has(t) ? `<h2${c && ` class="${c}"`}>${esc(t)}</h2>` : '';
const lead = t => has(t) ? `<p class="lead">${esc(t)}</p>` : '';
const guess = n => /halad|haldi|nalang|turmeric|manjal/i.test(n) ? 'haldi' : /mehe?nd|henna|marudha/i.test(n) ? 'mehendi' : /sangeet|music|dance|cocktail|dj/i.test(n) ? 'music' : /recep|engage|nichay|betroth|party/i.test(n) ? 'reception' : 'wedding';
const ART = {haldi: 'Turmeric bowl', mehendi: 'Henna plate', music: 'Thavil drum', reception: 'Flower pot', wedding: 'Kalasam', lamp: 'Brass lamp', gift: 'Gift box', umbrella: 'Temple umbrella'};
const frame = (src, alt, i, note) => `<div class="ph"><div class="in">${pic(src) ? `<img class="pic" src="${pic(src)}" alt="${esc(alt || 'Photo of the couple')}">` : `<img class="f" src="art/${['lotus', 'marigold', 'rose', 'mum'][i % 4]}.webp" alt=""><span>${note || 'Photo<br>to be added'}</span>`}</div><img class="fr" src="art/frame.webp" alt=""></div>`;
/* the five function objects and the hall are real 3D: live.js swaps the picture for the turning one */
const SPIN = {haldi: 40, mehendi: 40, music: 40, reception: 40, wedding: 40}, object = a => `<div class="ob"${SPIN[a] ? ` data-spin="${a}" data-n="${SPIN[a]}"` : ''}><img src="art/${a}.webp" alt=""></div>`;
const cal = (title, date, details, place) => { const d = day(date); if (!d) return ''; const f = x => x.getFullYear() + String(x.getMonth() + 1).padStart(2, '0') + String(x.getDate()).padStart(2, '0'), e = new Date(d); e.setDate(e.getDate() + 1);
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) + `&dates=${f(d)}/${f(e)}&details=` + encodeURIComponent(details || '') + '&location=' + encodeURIComponent(place || ''); };
const items = (o, ...k) => (o.items || []).filter(x => k.some(q => has(x[q])));
const pairName = d => [d.couple.one, d.couple.two].filter(has).join(' & ');

const make = {
  families(o) {
    const side = (n, rel, p, m) => has(n) || has(p) ? `<div class="side">${has(n) ? `<h3>${esc(n)}</h3>` : ''}${has(p) ? `<p class="rel">${rel}</p><p class="par">${esc(p)}</p>` : ''}${has(m) ? `<p class="more">${esc(m)}</p>` : ''}</div>` : '';
    const a = side(o.brideName, 'Daughter of', o.brideParents, o.brideMore), b = side(o.groomName, 'Son of', o.groomParents, o.groomMore);
    return `<img class="fl" src="art/lotus.webp" alt="">${has(o.bless) ? `<p class="bless">${esc(o.bless)}</p>` : ''}${has(o.message) ? `<p class="msg">${esc(o.message)}</p>` : ''}${a || b ? `<div class="pair">${a}${a && b ? '<span class="amp">&amp;</span>' : ''}${b}</div>` : ''}`;
  },
  story(o) { const l = items(o, 'title', 'text', 'photo'); return l.length ? h2(o.heading) + `<div class="moms">${l.map((x, i) => `<article>${frame(x.photo, x.title, i)}${has(x.title) ? `<h3>${esc(x.title)}</h3>` : ''}<p>${esc(x.text)}</p></article>`).join('')}</div>` : ''; },
  events(o, d) { const l = items(o, 'name'); return l.length ? `<div class="head">${h2(o.heading)}</div><div class="cards">${l.map(x => { const m = maps(x.map, x.place && [x.place, d.venue.address].filter(has).join(', ')), c = cal(`${x.name}: ${pairName(d)}`, x.date, [x.time, x.note].filter(has).join('. '), x.place);
    return `<article class="card">${object(ART[x.art] ? x.art : guess(x.name))}<h3>${esc(x.name)}</h3><p class="d">${[say(x.date), x.time, x.place].filter(has).map(esc).join('<br>')}</p>${has(x.note) ? `<p class="n">${esc(x.note)}</p>` : ''}${m || c ? `<div class="btns">${m ? `<a class="b" target="_blank" rel="noopener" href="${esc(m)}">Open map</a>` : ''}${c ? `<a class="b alt" target="_blank" rel="noopener" href="${esc(c)}">Save date</a>` : ''}</div>` : ''}</article>`; }).join('')}</div>` : ''; },
  countdown(o, d) {
    const t = day(d.couple.date); if (!t) return ''; const y = t.getFullYear(), m = t.getMonth(), f = new Date(y, m, 1).getDay(), n = new Date(y, m + 1, 0).getDate(), cells = [...Array(f).fill(0), ...Array.from({length: n}, (_, i) => i + 1)]; while (cells.length % 7) cells.push(0);
    const rows = []; for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
    const c = cal('Wedding of ' + pairName(d), d.couple.date, d.couple.time, d.couple.place);
    return `<div class="duo"><div>${h2(o.heading)}<div class="count" id="count" role="timer">${['days', 'hours', 'minutes', 'seconds'].map(k => `<div><b data-k="${k}">0</b>${k}</div>`).join('')}</div><p class="lead">${esc(say(d.couple.date, {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'}))}</p><div class="btns"><a class="b" target="_blank" rel="noopener" href="${esc(c)}">Add to Google Calendar</a></div></div>
    <div class="cal"><h3>${esc(t.toLocaleDateString('en-IN', {month: 'long', year: 'numeric'}))}</h3><table><thead><tr>${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => x === t.getDate() ? `<td class="on"><span>${x}</span></td>` : `<td>${x || ''}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
  },
  venue(o) {
    const m = maps(o.map, [o.name, o.address].filter(has).join(', ')), w = [['By train', o.train], ['By bus', o.bus], ['By air', o.air], ['Parking', o.parking], ['Staying over', o.stay]].filter(x => has(x[1]));
    if (!has(o.name) && !has(o.address)) return '';
    return h2(o.heading) + `<div class="vbox">${pic(o.photo) ? `<img class="vpic" src="${pic(o.photo)}" alt="The wedding hall">` : '<div class="mdl" data-spin="model" data-n="46"><img src="art/model.webp" alt="A painted mandapam on a round courtyard"></div>'}<div class="t"><h3>${esc(o.name)}</h3><p class="lead" style="margin-top:8px">${esc(o.address)}</p>${m ? `<div class="btns"><a class="b" target="_blank" rel="noopener" href="${esc(m)}">Open in Google Maps</a></div>` : ''}</div></div>${w.length ? `<dl class="ways">${w.map(x => `<div><dt>${x[0]}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl>` : ''}`;
  },
  feast(o) { const l = items(o, 'title', 'text'); return l.length || has(o.text) ? h2(o.heading) + lead(o.text) + `<div class="leaf" data-spin="serve" data-n="60"><img src="art/feast.webp" alt="A wedding meal on a banana leaf"></div>${l.length ? `<div class="menu">${l.map(x => `<div><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join('')}</div>` : ''}` : ''; },
  wear(o) { const l = items(o, 'name', 'text'); return l.length ? h2(o.heading) + lead(o.text) + `<div class="sw">${l.map(x => `<div style="display:block"><div>${['c1', 'c2', 'c3'].map(k => x[k]).filter(c => /^#[0-9a-f]{6}$/i.test(c || '')).map(c => `<i style="--k:${c}"></i>`).join('')}</div><h3>${esc(x.name)}</h3><p>${esc(x.text)}</p></div>`).join('')}</div>` : ''; },
  gallery(o) { const l = items(o, 'photo', 'text'); return l.length ? h2(o.heading) + `<div class="strip" tabindex="0" aria-label="Photos, swipe sideways">${l.map((x, i) => `<figure>${frame(x.photo, x.text, i + 1)}${has(x.text) ? `<figcaption>${esc(x.text)}</figcaption>` : ''}</figure>`).join('')}</div>` : ''; },
  live(o) { return h2(o.heading) + lead(o.text) + (web(o.link) ? `<div class="btns"><a class="b" target="_blank" rel="noopener" href="${esc(web(o.link))}">Watch the live video</a></div>` : ''); },
  info(o) { const l = items(o, 'title', 'text'); return l.length ? h2(o.heading) + `<div class="qa">${l.map(x => `<div><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join('')}</div>` : ''; },
  gifts(o) { return has(o.text) ? `<img src="art/gift.webp" alt="">` + h2(o.heading) + lead(o.text) : ''; },
  rsvp(o, d) { if (!has(o.phone)) return ''; const ev = items(d.events, 'name').map(x => x.name);
    return `<form id="rsvp" novalidate>${h2(o.heading)}${lead(o.text)}${day(o.by) ? `<p class="lead" style="margin-top:6px">Please reply before ${esc(say(o.by, {day: 'numeric', month: 'long'}))}.</p>` : ''}
    <label class="l" for="r-name">Your name</label><input class="in1" id="r-name" autocomplete="name">
    <fieldset><legend>Are you coming?</legend><div class="chips"><label><input type="radio" name="r-yes" id="r-y" value="yes" checked><span>Yes, happily</span></label><label><input type="radio" name="r-yes" id="r-n" value="no"><span>Sorry, I can’t</span></label></div></fieldset>
    <div id="r-more"><fieldset><legend>How many of you?</legend><div class="step"><button type="button" data-s="-1" aria-label="One less">−</button><output id="r-count">2</output><button type="button" data-s="1" aria-label="One more">+</button></div></fieldset>
    ${ev.length && V.data.show.events !== false ? `<fieldset><legend>Which functions?</legend><div class="chips">${ev.map((x, i) => `<label><input type="checkbox" id="r-e${i}" value="${esc(x)}" checked><span>${esc(x)}</span></label>`).join('')}</div></fieldset>` : ''}</div>
    <label class="l" for="r-note">A few words for the couple</label><textarea class="in1" id="r-note" rows="3"></textarea>
    <a class="b" id="r-send" target="_blank" rel="noopener" href="#">Send on WhatsApp</a><p class="er" id="r-err" role="alert"></p></form>`; },
  contact(o) { const l = items(o, 'name', 'phone'); return l.length ? h2(o.heading) + `<div class="ppl">${l.map(x => `<div><h3>${esc(x.name)}</h3><p>${esc(x.role)}</p>${has(x.phone) ? `<div class="btns"><a class="b" href="tel:${esc(x.phone.replace(/[^\d+]/g, ''))}">${esc(x.phone)}</a></div>` : ''}</div>`).join('')}</div>` : ''; }
};

/* one-line text shrinks until it fits its space */
V.fit = (el, room, max, unit = 'px') => { if (!el) return; el.style.fontSize = ''; const w = el.scrollWidth; if (w > room) el.style.fontSize = parseFloat(getComputedStyle(el).fontSize) * room / w * .985 + 'px'; };
V.fitAll = () => document.querySelectorAll('#content h2,#content h3').forEach(e => V.fit(e, e.clientWidth));
V.render = () => {
  const d = V.data, c = d.couple, nm = `<span>${esc(c.one)}</span>${has(c.one) && has(c.two) ? '<i>&amp;</i>' : ''}<span>${esc(c.two)}</span>`;
  $('names').innerHTML = `<p>${esc(c.top)}</p><h1>${nm}</h1><p>${esc(c.bottom)}</p>`;
  document.querySelector('#filmB .names').innerHTML = `<p>${esc(c.top)}</p><div class="h1">${nm}</div><p>${esc(c.bottom)}</p>`;
  const t = day(c.date), wd = t ? t.toLocaleDateString('en-IN', {weekday: 'long'}) + ',' : '', dm = say(c.date, {day: 'numeric', month: 'long', year: 'numeric'});
  $('date').innerHTML = `<p>${esc(c.intro)}</p><h2>${t ? `<span>${wd}</span><span>${dm}</span>` : '<span>Date to be</span><span>announced</span>'}</h2><p>${[c.time, c.place].filter(has).map(esc).join('\n')}</p>`;
  $('bye').innerHTML = d.show.bye === false ? '' : `<p>${esc(d.bye.heading)}</p><h2><span>${esc(c.one)} &amp;</span><span>${esc(c.two)}</span></h2><p>${[d.bye.text, d.bye.tag].filter(has).map(esc).join('\n')}</p>`;
  $('roadB').hidden = d.show.bye === false;
  const shown = [];
  $('content').innerHTML = INVITE.schema.filter(s => make[s.id] && d.show[s.id] !== false).map(s => { const h = make[s.id](d[s.id], d); if (!h) return ''; shown.push(s.id); return `<section class="s ${s.id}" id="s-${s.id}"><div class="${s.id === 'gallery' ? '' : 'w'}">${h}</div></section>`; }).join('') || '<section class="s"></section>';
  V.shown = shown;
  document.title = has(c.one) && V.guest ? pairName(d) : document.title;
  const snd = $('sound'), src = /^data:audio\//.test(c.music || '') || web(c.music) ? c.music : ''; snd.hidden = !src; if (V.tune && V.tune.dataset.s !== String(src.length)) { V.tune.pause(); V.tune = null; } snd.textContent = V.tune && !V.tune.paused ? 'Music off' : 'Music on';
  reply(); tickCount(); V.refit && V.refit(); V.fitAll();
};
/* where each stop rests, for step.js. A section taller than the screen says where it finishes, so next moves down through it first */
V.stops = () => { const H = $('filmA').clientHeight, top = $('content').offsetTop, l = [{id: 'couple', y: 0}, {id: 'couple', y: H * 7.35}]; for (const s of document.querySelectorAll('.s[id]')) { const y = top + s.offsetTop, end = y + s.offsetHeight - H; l.push({id: s.id.slice(2), y: end > y && end < y + H * .16 ? end : y, end}); } if (!$('roadB').hidden) l.push({id: 'bye', y: $('roadB').offsetTop + H * 2}); return l; };
V.go = id => { const e = $('s-' + id) || (id === 'couple' ? $('top') : id === 'bye' ? $('roadB') : null); if (e) e.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start'}); };

/* RSVP: builds the WhatsApp message as the guest fills the form */
const R = {name: '', yes: 'yes', n: 2, off: [], note: ''}; try { Object.assign(R, JSON.parse(sessionStorage.getItem('vizha-rsvp') || '{}')); } catch {}
function reply() {
  const f = $('rsvp'); if (!f) return; $('r-name').value = R.name; $('r-note').value = R.note; $(R.yes === 'yes' ? 'r-y' : 'r-n').checked = true; $('r-count').textContent = R.n;
  f.querySelectorAll('[type=checkbox]').forEach(x => x.checked = !R.off.includes(x.value)); link();
}
function link() {
  const d = V.data, going = R.yes === 'yes', ev = [...document.querySelectorAll('#rsvp [type=checkbox]')].filter(x => x.checked).map(x => x.value); $('r-more').hidden = !going;
  const msg = [`Hello! This is ${R.name.trim()}.`, going ? `We are coming to the wedding of ${pairName(d)}. Number of guests: ${R.n}.` : `Sorry, we can't come to the wedding of ${pairName(d)}.`, going && ev.length ? `Functions: ${ev.join(', ')}.` : '', R.note.trim()].filter(Boolean).join('\n');
  $('r-send').href = 'https://wa.me/' + d.rsvp.phone.replace(/\D/g, '') + '?text=' + encodeURIComponent(msg); try { sessionStorage.setItem('vizha-rsvp', JSON.stringify(R)); } catch {}
}
$('content').addEventListener('input', e => { if (!e.target.closest('#rsvp')) return; R.name = $('r-name').value; R.note = $('r-note').value; R.yes = $('r-y').checked ? 'yes' : 'no'; R.off = [...document.querySelectorAll('#rsvp [type=checkbox]')].filter(x => !x.checked).map(x => x.value); $('r-err').textContent = ''; link(); });
$('content').addEventListener('submit', e => e.preventDefault());
$('content').addEventListener('click', e => {
  const s = e.target.closest('[data-s]'); if (s) { R.n = Math.max(1, Math.min(20, R.n + +s.dataset.s)); $('r-count').textContent = R.n; link(); }
  if (e.target.closest('#r-send') && !R.name.trim()) { e.preventDefault(); $('r-err').textContent = 'Please type your name first.'; $('r-name').focus(); }
});
function tickCount() { const c = $('count'), t = day(V.data.couple.date); if (!c || !t) return; let s = Math.max(0, Math.floor((t - Date.now()) / 1000)); const v = {days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60}; c.querySelectorAll('b').forEach(b => { const x = String(v[b.dataset.k]); if (b.textContent !== x) b.textContent = x; }); }
setInterval(tickCount, 1000);
V.left = () => { const t = day(V.data.couple.date); if (!t) return null; const s = Math.max(0, Math.floor((t - Date.now()) / 1000)); return {days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60}; };
$('sound').onclick = () => { const src = V.data.couple.music; if (!V.tune) { V.tune = new Audio(src); V.tune.loop = true; V.tune.dataset.s = src.length; } if (V.tune.paused) V.tune.play().then(() => $('sound').textContent = 'Music off', () => {}); else { V.tune.pause(); $('sound').textContent = 'Music on'; } };

/* details: the sample, or invites/<name>.json when the link ends in ?i=<name> */
V.clean = d => { const o = copy(INVITE.sample); o.show = Object.assign({}, o.show, d.show || {}); for (const s of INVITE.schema) { const from = d[s.id] || {}; for (const f of s.fields) if (typeof from[f[0]] === 'string') o[s.id][f[0]] = from[f[0]]; if (s.list && Array.isArray(from.items)) o[s.id].items = from.items.slice(0, s.list.max).map(x => Object.fromEntries(s.list.fields.map(f => [f[0], typeof x[f[0]] === 'string' ? x[f[0]] : '']))); } return o; };
V.esc = esc; V.day = day; V.has = has; V.copy = copy; V.ART = ART; V.guess = guess; V.pairName = pairName;
V.guest = INVITE.published; V.data = copy(INVITE.sample); V.render();
const who = new URLSearchParams(location.search).get('i');
V.ready = !who || !/^[a-z0-9-]+$/i.test(who) ? Promise.resolve(false) : fetch(`invites/${who}.json`).then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => { V.guest = true; V.data = V.clean(d); V.render(); return true; }, () => false);
}
