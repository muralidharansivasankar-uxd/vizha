/* The Customise panel. Customers and Vizha both use it: type, hide sections, add photos, load a filled form, save a details file. */
{
const $ = i => document.getElementById(i), {esc, has, copy, day} = V, box = $('edit'), openB = $('open');
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');

/* draft kept on this device */
const db = new Promise(r => { try { const q = indexedDB.open('vizha-invite-tank', 1); q.onupgradeneeded = () => q.result.createObjectStore('d'); q.onsuccess = () => r(q.result); q.onerror = () => r(null); } catch { r(null); } });
const keep = async v => { const d = await db; if (d) try { d.transaction('d', 'readwrite').objectStore('d').put(v, 'templetank'); } catch {} };
const kept = async () => { const d = await db; return d && new Promise(r => { try { const q = d.transaction('d').objectStore('d').get('templetank'); q.onsuccess = () => r(q.result); q.onerror = () => r(null); } catch { r(null); } }); };
let wait = 0; const changed = (now) => { clearTimeout(wait); wait = setTimeout(() => { V.render(); keep(copy(V.data)); }, now ? 0 : 220); };

/* ---------- fields ---------- */
const field = (path, f, v) => { const id = 'f-' + path.replace(/\./g, '-'), a = `id="${id}" data-p="${path}"`;
  if (f[2] === 'long') return `<label for="${id}">${cap(f[1])}<textarea class="in1" ${a} rows="3">${esc(v)}</textarea></label>`;
  if (f[2] === 'art') return `<label for="${id}">Picture<select class="in1" ${a}>${Object.entries(V.ART).map(x => `<option value="${x[0]}"${x[0] === v ? ' selected' : ''}>${x[1]}</option>`).join('')}</select></label>`;
  if (f[2] === 'photo' || f[2] === 'audio') { const au = f[2] === 'audio'; return `<div class="fl2"><label for="${id}">${cap(f[1])}</label><div class="file">${v && !au ? `<img src="${esc(v)}" alt="">` : ''}<span class="pick">${v ? 'Change' : au ? 'Choose a song' : 'Choose a photo'}<input type="file" ${a} data-file="${f[2]}" accept="${au ? 'audio/mpeg,audio/mp4,audio/wav' : 'image/*'}"></span>${v ? `<button type="button" class="mini" data-clear="${path}">Remove</button>` : ''}</div></div>`; }
  return `<label for="${id}">${cap(f[1])}<input class="in1" type="${f[2] === 'date' || f[2] === 'color' ? f[2] : 'text'}" ${a} value="${esc(v || (f[2] === 'color' ? '#ffffff' : ''))}"></label>`; };
const cap = s => s[0].toUpperCase() + s.slice(1);
const group = s => { const o = V.data[s.id]; let h = s.fields.map(f => field(`${s.id}.${f[0]}`, f, o[f[0]])).join('');
  if (s.list) { h += (o.items || []).map((x, i) => `<div class="it"><div class="top"><b>${esc(s.list.name)} ${i + 1}</b>${i ? `<button type="button" class="mini" data-up="${s.id}.${i}" aria-label="Move ${esc(s.list.name)} ${i + 1} up">Up</button>` : ''}<button type="button" class="mini" data-del="${s.id}.${i}">Delete</button></div>${cols(s, x, i)}</div>`).join('');
    if ((o.items || []).length < s.list.max) h += `<button type="button" class="b alt" data-add="${s.id}">Add ${s.list.name.toLowerCase()}</button>`; }
  return h; };
const cols = (s, x, i) => { const F = s.list.fields, c = F.filter(f => f[2] === 'color'); return F.filter(f => f[2] !== 'color').map(f => field(`${s.id}.items.${i}.${f[0]}`, f, x[f[0]])).join('') + (c.length ? `<div class="cs">${c.map(f => field(`${s.id}.items.${i}.${f[0]}`, f, x[f[0]])).join('')}</div>` : ''); };
const put = (path, v) => { const k = path.split('.'), last = k.pop(); k.reduce((o, x) => o[x], V.data)[last] = v; };

function build(openId) {
  const was = box.querySelector('.body'), y = was ? was.scrollTop : 0;
  box.innerHTML = `<header><h2>Customise</h2><button type="button" class="mini" id="e-close">Close</button></header><div class="body">
  <div class="tools"><button type="button" class="b" id="e-form">Load the client’s filled form</button><div class="row"><button type="button" class="b alt" id="e-save">Save details file</button><span class="b alt pick" style="background:none;position:relative">Open details file<input type="file" id="e-open" accept=".json,application/json"></span></div><p class="say" id="e-say" role="status">Changes are kept on this device as you type.</p></div>
  <div class="load" id="e-load" hidden><label for="e-doc">Choose the filled Word form</label><span class="pick" style="background:#fff">Choose file<input type="file" id="e-doc" accept=".docx,.txt"></span><label for="e-text">Or paste the filled details here</label><textarea class="in1" id="e-text" rows="5" placeholder="First name on the invite: Nila"></textarea><button type="button" class="b" id="e-fill">Fill the invitation</button></div>
  ${INVITE.schema.map(s => `<details data-s="${s.id}"${s.id === openId ? ' open' : ''}><summary><b>${esc(s.title)}</b>${s.always ? '' : `<span class="tg"><input type="checkbox" id="t-${s.id}" data-show="${s.id}" aria-label="Show ${esc(s.title)}"${V.data.show[s.id] !== false ? ' checked' : ''}><i></i></span>`}</summary><div class="fs"></div></details>`).join('')}
  <button type="button" class="b alt" id="e-reset" style="margin-top:20px;width:100%">Start again from the sample</button></div><footer><button type="button" class="b" id="e-view">See the invitation</button></footer>`;
  if (openId) fillGroup(openId); box.querySelector('.body').scrollTop = y;
}
const fillGroup = id => { const d = box.querySelector(`details[data-s="${id}"] .fs`); if (d) d.innerHTML = group(INVITE.schema.find(s => s.id === id)); };
let at = '';
box.addEventListener('toggle', e => { const d = e.target; if (d.tagName !== 'DETAILS' || !d.open) return; const id = d.dataset.s; if (at !== id || !d.querySelector('.fs').innerHTML) fillGroup(id); at = id; box.querySelectorAll('details[open]').forEach(x => { if (x !== d) x.open = false; }); if (innerWidth >= 960 && document.body.classList.contains('editing')) V.go(id); }, true);
const say = t => { const s = $('e-say'); if (s) s.textContent = t; };
const show = on => { box.hidden = !on; document.body.classList.toggle('editing', on); if (on) { build(at); $('e-close').focus({preventScroll: true}); } else openB.focus({preventScroll: true}); };

/* ---------- photos are made small before they are stored ---------- */
const shrink = file => new Promise((ok, no) => { const im = new Image(), u = URL.createObjectURL(file); im.onload = () => { const k = Math.min(1, 1200 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', .84)); }; im.onerror = no; im.src = u; });
const raw = file => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(file); });

/* ---------- the client's form: Word table rows or "Label: value" lines ---------- */
const LAB = new Map(); for (const s of INVITE.schema) { if (!s.always) LAB.set(norm(`Show ${s.title}?`), {s, show: 1}); for (const f of s.fields) LAB.set(norm(f[1]), {s, f}); if (s.list) for (let i = 1; i <= s.list.max; i++) for (const f of s.list.fields) LAB.set(norm(`${s.list.name} ${i} ${f[1]}`), {s, f, i: i - 1}); }
const MON = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ');
const toDate = t => { t = t.trim().toLowerCase(); let m, y, mo, dd; if (m = /(\d{4})-(\d{1,2})-(\d{1,2})/.exec(t)) [, y, mo, dd] = m; else if (m = /(\d{1,2})\s*[\/.\-]\s*(\d{1,2})\s*[\/.\-]\s*(\d{4})/.exec(t)) [, dd, mo, y] = m; else if (m = /(\d{1,2})(?:st|nd|rd|th)?\s+([a-z]{3})[a-z]*,?\s+(\d{4})/.exec(t)) { dd = m[1]; mo = MON.indexOf(m[2]) + 1; y = m[3]; } else if (m = /([a-z]{3})[a-z]*\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})/.exec(t)) { mo = MON.indexOf(m[1]) + 1; dd = m[2]; y = m[3]; } else return ''; const d = new Date(+y, mo - 1, +dd); return +mo && d.getMonth() === mo - 1 && d.getDate() === +dd ? `${y}-${String(mo).padStart(2, '0')}-${String(dd).padStart(2, '0')}` : ''; };
const HUE = {maroon: '#8C1538', magenta: '#D81B78', rose: '#D6336C', pink: '#FF8FB3', red: '#D92B2B', orange: '#FF8A1F', coral: '#FF7D6E', peach: '#FFB48A', yellow: '#FFC21F', turmeric: '#FFB800', mustard: '#D99A1C', gold: '#E9A83A', green: '#3F9B52', olive: '#7C8B3A', mint: '#9EE3C8', teal: '#1FA79F', turquoise: '#35C6C0', blue: '#3F7FE0', navy: '#1F2F6B', sky: '#8CC8F0', lilac: '#B596EC', lavender: '#C4B2F2', violet: '#7A58C8', purple: '#7B3FA8', wine: '#6E1637', cream: '#FFF0D6', beige: '#E8D5B5', ivory: '#FFF9EA', white: '#FFFFFF', silver: '#D3D7E2', grey: '#9AA0AD', brown: '#8A5530', black: '#26222B'};
const hues = t => (t.toLowerCase().match(/[a-z]+/g) || []).map(w => HUE[w] || HUE[w.replace(/s$/, '')]).filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).slice(0, 3);

async function docx(file) {
  const b = new Uint8Array(await file.arrayBuffer()), v = new DataView(b.buffer); let e = b.length - 22; while (e > 0 && v.getUint32(e, true) !== 0x06054b50) e--; let p = v.getUint32(e + 16, true);
  for (let n = v.getUint16(e + 10, true); n--;) { const nl = v.getUint16(p + 28, true), nm = new TextDecoder().decode(b.subarray(p + 46, p + 46 + nl));
    if (nm === 'word/document.xml') { const m = v.getUint16(p + 10, true), sz = v.getUint32(p + 20, true), o = v.getUint32(p + 42, true), s = o + 30 + v.getUint16(o + 26, true) + v.getUint16(o + 28, true), d = b.slice(s, s + sz);
      const xml = m ? await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text() : new TextDecoder().decode(d); return rows(new DOMParser().parseFromString(xml, 'application/xml')); }
    p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true); }
  throw new Error('no document');
}
function rows(x) {
  const all = (n, t) => [...n.getElementsByTagName(t)], text = c => all(c, 'w:p').map(p => { let s = ''; const w = n => { for (const k of n.childNodes) { if (k.nodeName === 'w:t') s += k.textContent; else if (k.nodeName === 'w:br' || k.nodeName === 'w:cr') s += '\n'; else if (k.nodeName === 'w:tab') s += ' '; else if (k.nodeName !== 'w:del') w(k); } }; w(p); return s; }).join('\n').trim();
  const out = []; for (const r of all(x, 'w:tr')) { const c = all(r, 'w:tc').map(text); if (c.length > 1) out.push([c[0], c[1]]); }
  return out.length ? out : lines(all(x, 'w:p').map(p => all(p, 'w:t').map(t => t.textContent).join('')).join('\n'));
}
function lines(t) { const out = []; for (const l of t.replace(/\r/g, '').split('\n')) { let hit = null; const tab = l.split('\t'); if (tab.length > 1 && LAB.has(norm(tab[0]))) hit = [tab[0], tab[1]]; else { const i = l.search(/[:?]/); if (i > 0 && LAB.has(norm(l.slice(0, i)))) hit = [l.slice(0, i), l.slice(i + 1).replace(/^\s*:/, '')]; } if (hit) out.push(hit.map(s => s.trim())); else if (out.length && l.trim()) out[out.length - 1][1] += (out[out.length - 1][1] ? '\n' : '') + l.trim(); } return out; }
function apply(list) {
  const d = copy(V.data), L = {}, bad = []; let n = 0;
  for (const [k, v0] of list) { const h = LAB.get(norm(k)); if (!h) continue; let v = (v0 || '').trim(); const {s, f, i} = h;
    if (h.show) { if (/^(n|no|hide)\b/i.test(v)) d.show[s.id] = false, n++; else if (/^(y|yes|show)\b/i.test(v)) d.show[s.id] = true, n++; continue; }
    if (f[2] === 'photo' || f[2] === 'audio') continue;
    if (f[2] === 'date' && v) { const t = toDate(v); if (!t) bad.push(`${k}: ${v}`); v = t; }
    if (i === undefined) { if (v) d[s.id][f[0]] = v, n++; else if (!f[3]) d[s.id][f[0]] = ''; }
    else { const a = L[s.id] = L[s.id] || []; a[i] = a[i] || {}; if (v) a[i][f[0]] = v, n++; } }
  for (const id in L) { const s = INVITE.schema.find(x => x.id === id), old = V.data[id].items || []; d[id].items = L[id].map((x, i) => Object.keys(x).length ? Object.assign(Object.fromEntries(s.list.fields.map(f => [f[0], f[2] === 'photo' ? (old[i] || {}).photo || '' : ''])), x) : null).filter(Boolean);
    if (id === 'events') d[id].items.forEach(x => x.art = V.guess(x.name || '')); if (id === 'wear') d[id].items.forEach(x => { const c = hues(x.text || ''); [x.c1, x.c2, x.c3] = [c[0] || '', c[1] || '', c[2] || '']; }); }
  if (!n) return say('Nothing was filled. Please check that this is the Vizha details form.');
  V.data = d; changed(1); at = ''; build(); say(`${n} details filled in.` + (bad.length ? `\nPlease check these dates:\n${bad.join('\n')}` : ' Please read through the invitation once.'));
}

/* ---------- save ---------- */
let dl = null; if (window.claude?.use) window.claude.use('downloads').then(x => dl = x, () => {});
async function save() {
  const nm = ([V.data.couple.one, V.data.couple.two].filter(has).join('-').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'invite') + '.json', data = JSON.stringify(V.data, null, 1);
  try { if (dl) await dl.save({filename: nm, data}); else { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], {type: 'application/json'})); a.download = nm; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); } say(`Saved as ${nm}.`); } catch { say('The file was not saved. Please try again.'); }
}

/* ---------- events ---------- */
openB.onclick = () => show(true);
box.addEventListener('input', async e => { const t = e.target; if (t.dataset.show) { V.data.show[t.dataset.show] = t.checked; changed(1); if (t.checked && innerWidth >= 960) setTimeout(() => V.go(t.dataset.show), 60); return; } if (t.dataset.p && !t.dataset.file) { put(t.dataset.p, t.value); changed(); } });
box.addEventListener('change', async e => { const t = e.target, f = t.files && t.files[0]; if (!f) return;
  if (t.dataset.file) { try { if (t.dataset.file === 'audio' && f.size > 6e6) return say('That song is over 6 MB. Please choose a smaller MP3.'); say('Adding…'); put(t.dataset.p, t.dataset.file === 'audio' ? await raw(f) : await shrink(f)); changed(1); fillGroup(t.dataset.p.split('.')[0]); say('Added.'); } catch { say('That file could not be opened. Please try a JPG or PNG.'); } return; }
  if (t.id === 'e-open') { try { V.data = V.clean(JSON.parse(await f.text())); changed(1); at = ''; build(); say('Details file opened.'); } catch { say('That is not a Vizha details file.'); } }
  if (t.id === 'e-doc') { try { apply(/\.docx$/i.test(f.name) ? await docx(f) : lines(await f.text())); } catch { say('That file could not be read. Please save it as a Word .docx file, or paste the text.'); } } });
box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const D = b.dataset;
  if (b.id === 'e-close') show(false); if (b.id === 'e-view') { const id = at; show(false); if (id) V.go(id); } if (b.id === 'e-form') { $('e-load').hidden = !$('e-load').hidden; } if (b.id === 'e-fill') apply(lines($('e-text').value)); if (b.id === 'e-save') save();
  if (b.id === 'e-reset') { if (b.dataset.sure) { V.data = copy(INVITE.sample); changed(1); at = ''; build(); say('Back to the sample.'); } else { b.dataset.sure = 1; b.textContent = 'Tap again to clear all your changes'; } }
  if (D.clear) { put(D.clear, ''); changed(1); fillGroup(D.clear.split('.')[0]); }
  if (D.add) { const s = INVITE.schema.find(x => x.id === D.add), o = V.data[s.id]; (o.items = o.items || []).push(Object.fromEntries(s.list.fields.map(f => [f[0], f[2] === 'art' ? 'wedding' : f[2] === 'color' ? '#FFC21F' : '']))); changed(1); fillGroup(s.id); const l = box.querySelectorAll(`details[data-s="${s.id}"] .it`); l[l.length - 1].querySelector('input,textarea').focus(); }
  if (D.del) { const [id, i] = D.del.split('.'); V.data[id].items.splice(+i, 1); changed(1); fillGroup(id); }
  if (D.up) { const [id, i] = D.up.split('.'), a = V.data[id].items; a.splice(i - 1, 0, a.splice(i, 1)[0]); changed(1); fillGroup(id); } });
addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) show(false); });
V.ready.then(async loaded => { if (loaded || V.guest) return; openB.hidden = false; const d = await kept(); if (d) { V.data = V.clean(d); V.render(); } });
V.lines = lines; V.apply = apply;
}
