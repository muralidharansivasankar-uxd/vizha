/* Image invitation editor: details, words, colours, artwork, photo */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var q = new URLSearchParams(location.search), D = VZD, slug = q.get('t'), item = VZ.find('digital', slug) || (slug ? null : VZ.items.filter(function (i) { return i.k === 'digital'; })[0]);
  if (!item) return location.replace('404.html');
  var WITH = VZ.withCard(q.get('with')); if (WITH && WITH.match !== item.s) WITH = null; if (WITH) VZ.store.set('with:' + item.s, WITH.s);
  function FREE() { return !WITH && VZ.isFree(item, doc.kind); }
  function PRICE() { return WITH ? 'free with your ' + WITH.t + ' cards' : FREE() ? 'free' : VZ.rs(VZ.price.digital); }
  slug = item.s;
  var OWNER = false; // becomes true only in the Vizha team's own browser (team.html)
  var doc, page = 0, sel = null, tab = 'details', artMode = 'swap', boxes = {}, undo = [], redo = [], scale = .3, dpr = Math.min(window.devicePixelRatio || 1, 2);
  var cv = $('#cv'), ctx = cv.getContext('2d'), pg = $('#pg'), view = $('#view'), selB = $('#sel'), pane = $('#pane');
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var copy = function (o) { if (Array.isArray(o)) return o.map(copy); if (o && typeof o === 'object') { var r = {}; for (var k in o) r[k] = copy(o[k]); return r; } return o; };
  function toast(t) { var e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('on'); }, 2600); }
  var ta = function () { return doc.lang === 'ta'; }, K = function () { return VZT.K(doc.t, doc.kind); }, L = function (p) { return p[ta() ? 1 : 0]; };
  var geo = function (e) { return D.geo(doc, page, e); }, own = function (e) { return D.own(doc, page, e); }, Z = function () { return D.dim(doc); };
  var els = function () { return doc.pages[page].els; }, cur = function () { return els().filter(function (e) { return e.id === sel; })[0]; };
  var nid = function () { return 'u' + Date.now().toString(36) + Math.floor(Math.random() * 36).toString(36); };

  /* ---------- start: shared link, saved draft, or a fresh template ---------- */
  function fresh(s, kind, lang) {
    var d = VZT.make(s, kind, lang), my = VZ.store.get('details'); d.smp = {}; Object.keys(d.f).forEach(function (k) { if (k !== 'map') d.smp[k] = 1; });
    if (my && my.kind === d.kind) { if (my.lang && !lang) { d = fresh2(d, my.lang); } Object.keys(my.f).forEach(function (k) { d.f[k] = my.f[k]; delete d.smp[k]; }); }
    return d;
  }
  function fresh2(d, lang) { d.lang = lang; var s = VZT.sample(d.kind, lang, d.t); Object.keys(d.smp).forEach(function (k) { d.f[k] = s[k]; }); return d; }
  function slim(d) { // only what differs from the template, so the link stays short
    var b = VZT.make(d.t, d.kind, d.lang), o = { v: 2, pi: page, t: d.t, kind: d.kind, lang: d.lang, f: d.f, smp: d.smp, pal: d.pal, size: d.size, alt: d.alt, p: [] };
    d.pages.forEach(function (P, i) { var m = {}; b.pages[i].els.forEach(function (e) { m[e.id] = JSON.stringify(e); });
      o.p.push({ bg: P.bg, e: P.els.filter(function (e) { return e.k !== 'photo'; }).map(function (e) { return m[e.id] === JSON.stringify(e) ? e.id : e; }) }); });
    return o;
  }
  function fat(o) {
    var b = VZT.make(o.t, o.kind, o.lang); b.f = o.f; b.pal = o.pal; b.smp = o.smp || {}; if (o.size) b.size = o.size; if (o.alt) b.alt = o.alt;
    page = o.pi === 1 ? 1 : 0; if (o.v !== 2) { delete b.alt; return b; } // links made before all details were on one page keep their words only
    b.pages = o.p.map(function (P, i) { var m = {}; b.pages[i].els.forEach(function (e) { m[e.id] = e; }); return { bg: P.bg, els: P.e.map(function (e) { return typeof e === 'string' ? m[e] : e; }).filter(Boolean) }; });
    return b;
  }
  async function boot() {
    var h = location.hash.slice(1);
    if (h.indexOf('d=') === 0) { try { doc = fat(await VZ.unpack(h.slice(2))); slug = doc.t; item = VZ.find('digital', slug); history.replaceState(null, '', location.pathname + '?t=' + slug); } catch (e) { toast('That link looks incomplete, so here is the original design'); } }
    if (!doc) { var dr = VZ.store.get('draft:' + slug), fn = q.get('fn');
      // opened for another function than the saved one: keep that version aside, and bring back this function's own version if there is one
      if (dr && fn && item.fn.indexOf(fn) >= 0 && dr.kind !== fn) { VZ.store.set('draft:' + slug + ':' + dr.kind, dr); dr = VZ.store.get('draft:' + slug + ':' + fn); }
      if (dr && dr.v === 2 && VZT.list[dr.t]) { doc = dr; page = dr.pi === 1 ? 1 : 0; } }
    OWNER = await VZ.isTeam();
    if (!doc) doc = fresh(slug, q.get('fn') && item.fn.indexOf(q.get('fn')) >= 0 ? q.get('fn') : null, q.get('lang'));
    if (D.sizes[q.get('size')]) doc.size = q.get('size');
    if (VZT.list[doc.t].card) delete doc.size;
    $('#nm').textContent = VZ.name(item, doc.kind); tabsUI(); barUI(); sizeUI(); layout(); paneUI(); draw(); VZ.guard(view);
    await D.loadFonts(); draw(); doc.pages.forEach(function (p) { D.need(p, doc).then(draw); });
  }
  /* ---------- history + saving ---------- */
  var before = null;
  function mark() { if (!before) before = copy(doc); }
  function done() { if (before) { undo.push(before); if (undo.length > 60) undo.shift(); redo = []; before = null; } save(); barUI(); }
  function act(fn) { mark(); fn(); done(); draw(); }
  function step(a, b) { if (!a.length) return; b.push(copy(doc)); doc = a.pop(); if (page >= doc.pages.length) page = 0; if (!cur()) sel = null; save(); barUI(); sizeUI(); layout(); paneUI(); draw(); }
  var st; function save() { clearTimeout(st); st = setTimeout(flush, 350); }
  function flush() {
    clearTimeout(st);
    if (doc) VZ.touch('digital', slug, doc.kind);
    if (!VZ.store.set('draft:' + slug, doc)) { var d = copy(doc); d.pages.forEach(function (p) { p.els = p.els.filter(function (e) { return e.k !== 'photo'; }); }); VZ.store.set('draft:' + slug, d); }
    var f = {}; Object.keys(doc.f).forEach(function (k) { if (!doc.smp[k] && doc.f[k]) f[k] = doc.f[k]; }); if (Object.keys(f).length) VZ.store.set('details', { kind: doc.kind, lang: doc.lang, f: f });
  }
  addEventListener('pagehide', function () { if (doc) { flush(); VZ.touch('digital', slug, doc.kind); } });
  addEventListener('pageshow', function () { if (doc) VZ.touch('digital', slug, doc.kind); });

  /* ---------- canvas ---------- */
  function layout() {
    var cs = getComputedStyle(view), w = view.clientWidth - parseFloat(cs.paddingLeft) * 2, h = view.clientHeight - parseFloat(cs.paddingTop) * 2;
    var z = Z(); scale = Math.max(.08, Math.min(w / z.W, h / z.H)); var W = Math.round(z.W * scale), H = Math.round(z.H * scale);
    pg.style.width = W + 'px'; pg.style.height = H + 'px'; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  }
  var raf; function draw() { cancelAnimationFrame(raf); raf = requestAnimationFrame(paint); }
  function paint() {
    ctx.setTransform(cv.width / Z().W, 0, 0, cv.width / Z().W, 0, 0); ctx.imageSmoothingQuality = 'high';
    boxes = D.paint(ctx, doc, page, { mark: !OWNER }); var e = cur(), b = e && boxes[e.id]; selB.hidden = !b;
    if (b) { var w = e.k === 'text' ? Math.max(b.tw + 40, 90) : b.w, h = e.k === 'text' ? Math.max(b.th + 20, 50) : b.h, x = tcx(e, b); selB.style.width = w * scale + 'px'; selB.style.height = h * scale + 'px'; selB.style.left = (x - w / 2) * scale + 'px'; selB.style.top = (b.y - h / 2) * scale + 'px'; selB.style.transform = b.r ? 'rotate(' + b.r + 'deg)' : ''; }
  }
  function tcx(e, b) { return e.k !== 'text' || b.al === 'center' ? b.x : b.al === 'left' ? b.x - b.w / 2 + b.tw / 2 : b.x + b.w / 2 - b.tw / 2; } // middle of the words themselves
  new ResizeObserver(function () { if (doc) { layout(); draw(); } }).observe(view);

  /* what is under the finger: transparent parts of artwork don't count */
  var alpha = {};
  function solid(e, lx, ly, b) {
    if (e.k === 'vec' && e.a === 'frame') return Math.abs(Math.abs(lx) - b.w / 2) < 60 || Math.abs(Math.abs(ly) - b.h / 2) < 60;
    if (e.k !== 'art') return true; var im = D.img(e.a); if (!im.ok) return true;
    var a = alpha[e.a]; if (!a) { var c = document.createElement('canvas'); c.width = 120; c.height = Math.round(120 * im.r); var x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im.im, 0, 0, c.width, c.height); try { a = alpha[e.a] = { w: c.width, h: c.height, d: x.getImageData(0, 0, c.width, c.height).data }; } catch (_) { return true; } }
    var px = Math.floor((lx / b.w + .5) * a.w), py = Math.floor((ly / b.h + .5) * a.h); if (e.fl) px = a.w - 1 - px;
    for (var j = -2; j <= 2; j++) for (var i = -2; i <= 2; i++) { var X = px + i, Y = py + j; if (X >= 0 && Y >= 0 && X < a.w && Y < a.h && a.d[(Y * a.w + X) * 4 + 3] > 60) return true; } return false;
  }
  function hit(x, y) {
    var A = els(), best = null;
    for (var pass = 0; pass < 2 && !best; pass++) for (var i = A.length - 1; i >= 0; i--) { // words first, then artwork
      var e = A[i], b = boxes[e.id]; if (!b || (pass === 0) !== (e.k === 'text')) continue;
      var r = -b.r * Math.PI / 180, dx = x - tcx(e, b), dy = y - b.y, lx = dx * Math.cos(r) - dy * Math.sin(r), ly = dx * Math.sin(r) + dy * Math.cos(r), w = e.k === 'text' ? b.tw + 50 : b.w, h = e.k === 'text' ? b.th + 24 : b.h;
      if (Math.abs(lx) < w / 2 && Math.abs(ly) < h / 2 && solid(e, lx, ly, b)) { best = e; break; }
    }
    return best;
  }
  function pt(ev) { var r = cv.getBoundingClientRect(); return [(ev.clientX - r.left) / scale, (ev.clientY - r.top) / scale]; }
  var drag = null, touchCanvas = false;
  document.addEventListener('pointerdown', function (ev) { touchCanvas = !!ev.target.closest('#view'); }, true);
  view.addEventListener('pointerdown', function (ev) {
    if (ev.button || ev.target.closest('.dl')) return; var p = pt(ev), rs = ev.target.closest('.rs'), e = rs ? cur() : hit(p[0], p[1]), was = sel;
    if (!rs) { sel = e ? e.id : null; if (sel !== was) { if (e) { tab = e.k === 'text' ? 'words' : e.k === 'photo' ? 'photo' : 'art'; artMode = 'swap'; } tabsUI(); paneUI(); draw(); } }
    if (!e) return; ev.preventDefault(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    var g = geo(e); drag = { id: e.id, m: rs ? 'size' : 'move', p: p, x: g.x, y: g.y, w: g.w, h: g.h, s: g.s, d: Math.hypot(p[0] - g.x, p[1] - g.y), need: rs ? 3 : was === sel ? 6 : 14, go: false }; view.setPointerCapture(ev.pointerId);
  });
  view.addEventListener('pointermove', function (ev) {
    if (drag && ev.pointerType === 'mouse' && !ev.buttons) return up(); // the button was let go somewhere else
    if (!drag) { view.style.cursor = ev.target.closest('.rs') ? '' : hit.apply(0, pt(ev)) ? 'move' : ''; return; }
    var p = pt(ev), e = cur(); if (!e || e.id !== drag.id) { drag = null; return; } var dx = p[0] - drag.p[0], dy = p[1] - drag.p[1];
    if (!drag.go) { if (Math.hypot(dx, dy) * scale < drag.need) return; drag.go = true; mark(); }
    var g = own(e), z = Z();
    if (drag.m === 'move') { var x = drag.x + dx, y = drag.y + dy, mid = Math.abs(x - z.W / 2) < 26, same = !mid && Math.abs(x - drag.x) < 14; keep(e, g, mid ? z.W / 2 : same ? drag.x : x, y); guide(mid); }
    else { var k = Math.max(.15, Math.min(6, Math.hypot(p[0] - drag.x, p[1] - drag.y) / Math.max(20, drag.d))); if (e.k === 'text') resizeText(e, g, drag, k); else { g.w = Math.round(Math.max(50, Math.min(z.W * 1.4, drag.w * k))); if (g.h) g.h = Math.round(drag.h * k); } }
    draw();
  });
  /* words always stay on the page; artwork may hang off the edge a little */
  function keep(e, g, x, y) { var z = Z(), b = boxes[e.id] || { tw: 0, th: 0, w: 0, h: 0 }, hw = e.k === 'text' ? Math.min(b.tw / 2 + 10, z.W / 2) : -60, hh = e.k === 'text' ? Math.min(b.th / 2 + 6, z.H / 2) : -60; g.x = Math.round(Math.max(hw, Math.min(z.W - hw, x))); g.y = Math.round(Math.max(hh, Math.min(z.H - hh, y))); }
  function resizeText(e, g, o, k) { var z = Z(); g.s = Math.round(Math.max(14, Math.min(420, o.s * k))); g.h = Math.min(z.H * .8, o.h * k); g.w = Math.min(z.W * .96, Math.max(o.w, o.w * k)); }
  function up() { if (!drag) return; guide(false); var g = drag.go; drag = null; if (g) { done(); if (tab === 'words' || tab === 'art') paneUI(true); } }
  view.addEventListener('pointerup', up); view.addEventListener('pointercancel', up); view.addEventListener('lostpointercapture', up);
  function guide(on) { var g = $('.gl', pg); if (on && !g) { g = document.createElement('div'); g.className = 'gl v'; pg.appendChild(g); } else if (!on && g) g.remove(); }
  $('.dl', selB).addEventListener('click', del);
  view.addEventListener('dblclick', function () { var t = $('#txt'); if (t) { t.focus(); t.select(); } });
  function del() { if (!cur()) return; act(function () { doc.pages[page].els = els().filter(function (e) { return e.id !== sel; }); }); sel = null; paneUI(); draw(); toast('Removed. Undo brings it back.'); }
  addEventListener('keydown', function (ev) {
    var typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName), z = (ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'z';
    if (z && !typing) { ev.preventDefault(); ev.shiftKey ? step(redo, undo) : step(undo, redo); return; }
    var e = cur(); if (!e || typing || !touchCanvas || $('#fin').open) return;
    if (ev.key === 'Delete' || ev.key === 'Backspace') { ev.preventDefault(); del(); }
    if (ev.key === 'Escape') { sel = null; paneUI(); draw(); }
    var m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key]; if (m) { ev.preventDefault(); var n = ev.shiftKey ? 20 : 4; act(function () { var g = own(e); keep(e, g, g.x + m[0] * n, g.y + m[1] * n); }); }
  });

  /* ---------- bars ---------- */
  var TABS = [['details', 'Details'], ['words', 'Words'], ['colours', 'Colours'], ['art', 'Artwork'], ['photo', 'Photo']];
  function tabsUI() { $('#tabs').innerHTML = TABS.map(function (t) { return '<button type="button" role="tab" data-t="' + t[0] + '" aria-selected="' + (t[0] === tab) + '">' + t[1] + '</button>'; }).join(''); var a = $('#tabs [aria-selected=true]'); a && a.scrollIntoView({ inline: 'nearest', block: 'nearest' }); }
  $('#tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; tab = b.dataset.t; if (tab === 'details' || tab === 'colours') sel = null; else { var c = cur(); if (c && (tab === 'words') !== (c.k === 'text')) sel = null; } tabsUI(); paneUI(); draw(); });
  var UN = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3L2.5 6.5 6 10M3 6.5h6.5a4 4 0 010 8H7"/></svg>';
  function barUI() {
    $('#bar').innerHTML = '<button class="ic" type="button" data-b="undo" aria-label="Undo"' + (undo.length ? '' : ' disabled') + '>' + UN + '</button><button class="ic" type="button" data-b="redo" aria-label="Redo"' + (redo.length ? '' : ' disabled') + ' style="transform:scaleX(-1)">' + UN + '</button><button class="rst" type="button" data-b="reset" aria-label="Reset the design" title="Back to the original design. Your details stay.">Reset</button><i></i>' +
      (doc.pages.length < 2 ? '' : doc.pages.map(function (p, i) { return '<button class="btn sm' + (i === page ? '' : ' two') + '" type="button" data-b="p' + i + '">' + ['Version 1', 'Version 2'][i] + '</button>'; }).join('')) + '<button class="ic big" type="button" data-b="big" aria-label="' + (document.body.classList.contains('bigv') ? 'Done, show the editing tools' : 'Enlarge the invitation') + '" title="' + (document.body.classList.contains('bigv') ? 'Done' : 'Enlarge') + '"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="' + (document.body.classList.contains('bigv') ? 'M3 8.5l3.5 3.5L13 4.5' : 'M10 2h4v4M6 14H2v-4M14 2L9.5 6.500M2 14l4.500-4.500') + '"/></svg></button>';
  }
  $('#bar').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var a = b.dataset.b; if (a === 'reset') { act(function () { switchTo(slug, doc.kind); }); sel = null; barUI(); sizeUI(); layout(); paneUI(true); draw(); toast('Back to the original design. Undo brings yours back.'); } else if (a === 'undo') step(undo, redo); else if (a === 'redo') step(redo, undo); else if (a === 'big') { document.body.classList.toggle('bigv'); barUI(); layout(); draw(); } else { page = doc.pi = +a.slice(1); save(); sel = null; barUI(); paneUI(); draw(); } });

  var ICON = { story: [9, 15], post: [11, 14], square: [13, 13], wide: [17, 10] };
  function sizeUI() { var only = VZT.list[doc.t].card; $('#sizes').hidden = !!only; if (only) return; $('#sizes').innerHTML = Object.keys(D.sizes).map(function (k) { var z = D.sizes[k], c = ICON[k], on = (doc.size || 'story') === k; return '<button type="button" data-z="' + k + '" aria-pressed="' + on + '" title="' + z.d + '"><svg width="20" height="18" viewBox="0 0 20 18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="' + (20 - c[0]) / 2 + '" y="' + (18 - c[1]) / 2 + '" width="' + c[0] + '" height="' + c[1] + '" rx="1.5"/></svg>' + z.n + '</button>'; }).join(''); }
  $('#sizes').addEventListener('click', function (ev) { var b = ev.target.closest('[data-z]'); if (!b || b.dataset.z === (doc.size || 'story')) return; act(function () { doc.size = b.dataset.z; }); sel = null; sizeUI(); layout(); paneUI(); draw(); });

  /* ---------- panels ---------- */
  function fld(k, label, type, extra) {
    var s = doc.smp[k], v = s ? '' : doc.f[k], ph = s ? doc.f[k] : (extra || '');
    if (type === 'area') return '<div class="f"><label class="fl" for="f-' + k + '">' + label + '</label><textarea id="f-' + k + '" data-f="' + k + '" rows="2" placeholder="' + esc(ph) + '">' + esc(v) + '</textarea></div>';
    return '<div class="f"><label class="fl" for="f-' + k + '">' + label + '</label><input id="f-' + k + '" data-f="' + k + '" type="' + (type || 'text') + '" value="' + esc(type === 'date' || type === 'time' ? doc.f[k] : v) + '" placeholder="' + esc(ph) + '" autocomplete="off"></div>';
  }
  var PANES = {
    details: function () {
      var k = K(), others = VZ.items.filter(function (i) { return i.k === 'digital' && i.s !== slug && i.fn.indexOf(doc.kind) >= 0; });
      return '<h2>Your details</h2><p class="hint">Type here and the invitation changes as you go. The grey words are samples.</p>' +
        '<div class="seg" role="group" aria-label="Language"><button type="button" data-lang="en" aria-pressed="' + !ta() + '">English</button><button type="button" data-lang="ta" aria-pressed="' + ta() + '">தமிழ்</button></div>' +
        (item.fn.length > 1 ? '<div class="f"><label class="fl" for="kind">Function</label><select id="kind">' + item.fn.map(function (f) { return '<option value="' + f + '"' + (f === doc.kind ? ' selected' : '') + '>' + VZ.fn[f].n + '</option>'; }).join('') + '</select></div>' : '') +
        fld('a', k.a[0]) + fld('ha', k.two ? k.a[0] + '’s family' : 'Hosts', 'area') + (k.two ? fld('b', k.b[0]) + fld('hb', k.b[0] + '’s family', 'area') : '') +
        '<div class="two">' + fld('date', 'Date', 'date') + fld('time', 'Time', 'time') + '</div>' + fld('venue', 'Venue') + fld('addr', 'Area and city') +
        fld('map', 'Google Maps link <small>adds a QR code</small>', 'url', 'Paste the link from Google Maps') + fld('msg', 'Invitation message', 'area') +
        (others.length ? '<h3>Same details, another design</h3><div class="others">' + others.map(function (i) { return '<a href="#" data-sw="' + i.s + '"><img src="' + thumb(i.s) + '" alt="" loading="lazy"><b>' + VZ.name(i, doc.kind) + '</b></a>'; }).join('') + '</div>' : '');
    },
    words: function () {
      var e = cur(); if (!e || e.k !== 'text') return '<h2>Words</h2><p class="hint">Tap any words on the invitation to change the text, letter style, size or colour. Drag to move them.</p>' +
        '<h3 style="margin-top:0">Add a line</h3><div class="lines">' + lines().map(function (t, i) { return '<button type="button" data-add="' + i + '">' + esc(t) + '</button>'; }).join('') + '</div>';
      var s = D.text(doc, e), isTa = D.isTa(s), fk = bound(e), F = D.fonts.filter(function (f) { return isTa ? f.ta : !f.ta; }), av = D.font(e.f).id;
      if (isTa && !D.font(e.f).ta) av = e.f === 'sans' ? 'catamaran' : 'arima';
      return '<h2>Change these words</h2><p class="hint">' + (fk ? 'This comes from your details, so it changes everywhere it appears.' : 'Only this line changes.') + '</p><div class="f"><label class="vh" for="txt">Words</label>' + (fk === 'date' || fk === 'time' ? '<input id="txt" type="' + fk + '" value="' + doc.f[fk] + '">' : '<textarea id="txt" rows="2">' + esc(fk ? doc.f[fk] : s) + '</textarea>') + '</div>' +
        '<h3>Letter style</h3><div class="fonts">' + F.map(function (f) { return '<button type="button" data-font="' + f.id + '" aria-pressed="' + (f.id === av) + '" style=\'font-family:' + f.css + '\'>' + (isTa ? f.n : (s.split(/\s/)[0] || f.n).slice(0, 10)) + '</button>'; }).join('') + '</div>' +
        '<h3><label for="size">Size</label></h3><input id="size" type="range" min="16" max="260" value="' + Math.round(geo(e).s) + '"><h3>Place</h3><div class="seg al" role="group" aria-label="Place on the page">' + [['left', 'Left', 'M2 3h12M2 7h7M2 11h10'], ['center', 'Centre', 'M2 3h12M4.500 7h7M3 11h10'], ['right', 'Right', 'M2 3h12M7 7h7M4 11h10']].map(function (a) { return '<button type="button" data-al="' + a[0] + '" aria-pressed="' + (where(e) === a[0]) + '"><svg width="16" height="14" viewBox="0 0 16 14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="' + a[2] + '"/></svg>' + a[1] + '</button>'; }).join('') + '</div>' + colourRow(e.c) +
        '<div class="acts4"><button class="btn two sm" type="button" data-a="back0">Put back</button><button class="btn sm' + (e.b ? '' : ' two') + '" type="button" data-a="bold">Bold</button><button class="btn two sm" type="button" data-a="dup">Copy line</button><button class="btn two sm" type="button" data-a="del">Delete</button></div>';
    },
    colours: function () {
      return '<h2>Colours</h2><p class="hint">One tap changes the whole invitation.</p><div class="pals">' + VZT.list[doc.t].pals.map(function (p, i) { return '<button class="pal" type="button" data-pal="' + i + '" aria-pressed="' + (p.n === doc.pal.n) + '"><span>' + [p.paper, p.accent, p.gold, p.ink].map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</span><b>' + p.n + '</b></button>'; }).join('') + '</div>' +
        '<h3>Change one colour</h3><div class="tune">' + [['paper', 'Paper'], ['accent', 'Names'], ['ink', 'Other words'], ['gold', 'Lines and borders']].map(function (c) { return '<label>' + c[1] + '<input type="color" data-col="' + c[0] + '" value="' + doc.pal[c[0]] + '"></label>'; }).join('') + '</div>';
    },
    art: function () {
      var e = cur(), on = e && (e.k === 'art' || e.k === 'vec'), qr = e && e.k === 'qr', h;
      if (on) h = '<h2>' + ((D.art[e.a] || D.vec[e.a] || {}).n || 'Artwork') + '</h2><p class="hint">Drag it on the invitation, or change it here.</p><h3 style="margin-top:0"><label for="aw">Size</label></h3><input id="aw" type="range" min="60" max="1300" value="' + Math.round(geo(e).w) + '"><h3><label for="ar">Turn</label></h3><input id="ar" type="range" min="-180" max="180" value="' + (geo(e).r || 0) + '">' + (e.k === 'vec' ? colourRow(e.c) : '') +
        '<div class="acts4"><button class="btn two sm" type="button" data-a="back0">Put back</button><button class="btn two sm" type="button" data-a="flip">Flip</button><button class="btn two sm" type="button" data-a="dup">Copy</button><button class="btn two sm" type="button" data-a="front">Bring to front</button><button class="btn two sm" type="button" data-a="back">Send behind</button><button class="btn two sm" type="button" data-a="del">Delete</button></div>' +
        '<div class="seg" role="group" aria-label="Artwork" style="margin:24px 0 0"><button type="button" data-m="swap" aria-pressed="' + (artMode === 'swap') + '">Swap it</button><button type="button" data-m="add" aria-pressed="' + (artMode === 'add') + '">Add another</button></div>';
      else if (qr) h = '<h2>Map QR code</h2><p class="hint">Guests scan this to open the venue in Google Maps. Change the link in Details.</p><input id="aw" aria-label="Size" type="range" min="110" max="420" value="' + Math.round(geo(e).w) + '"><div class="acts4"><button class="btn two sm" type="button" data-a="del">Delete</button></div>';
      else h = '<h2>Artwork</h2><p class="hint">Tap a lamp, flower or garland on the invitation to move, swap or remove it. Or add a new piece from here.</p>';
      return h + D.artGroups.map(function (g) { return '<h3>' + g[0] + '</h3><div class="lib">' + g[1].map(function (a) { var v = a.slice(0, 2) === 'v:', n = v ? a.slice(2) : a, t = (v ? D.vec : D.art)[n].n; return '<button type="button" data-art="' + a + '" title="' + t + '" aria-label="' + t + '">' + (v ? '<canvas data-v="' + n + '" width="140" height="140"></canvas>' : '<img src="' + D.src(n) + '" alt="" loading="lazy">') + '</button>'; }).join('') + '</div>'; }).join('');
    },
    photo: function () {
      var e = cur(), on = e && e.k === 'photo';
      return '<h2>Photo</h2><p class="hint">Add a photo of the couple, the child or the family.</p><label class="up"><input type="file" id="ph" accept="image/*" class="vh"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 16V4M7 9l5-5 5 5M4 20h16"/></svg>' + (on ? 'Choose a different photo' : 'Choose a photo') + '</label>' +
        (on ? '<h3>Shape</h3><div class="opts">' + [['arch', 'Arch'], ['circle', 'Circle'], ['square', 'Frame']].map(function (s) { return '<button class="opt" type="button" data-sh="' + s[0] + '" aria-pressed="' + (e.sh === s[0]) + '">' + s[1] + '</button>'; }).join('') + '</div><h3><label for="aw">Size</label></h3><input id="aw" type="range" min="140" max="1000" value="' + Math.round(geo(e).w) + '"><h3><label for="zm">Zoom</label></h3><input id="zm" type="range" min="100" max="260" value="' + (e.zm || 1) * 100 + '"><div class="acts4"><button class="btn two sm" type="button" data-a="front">Bring to front</button><button class="btn two sm" type="button" data-a="back">Send behind</button><button class="btn two sm" type="button" data-a="del">Delete</button></div>' : '<p class="hint" style="margin-top:14px">Photos stay on this phone or computer. When you order, send the same photo in the WhatsApp chat.</p>');
    }
  };
  function thumb(s) { return VZ.mini(VZ.find('digital', s), doc.kind); }
  function colourRow(c) {
    var P = doc.pal, keys = ['accent', 'ink', 'gold', 'paper'], fix = ['#7E1420', '#1F5A35', '#1D5F86', '#D98A1F', '#FFFFFF', '#1C1412'], v = D.color(doc, c);
    return '<h3>Colour</h3><div class="sw">' + keys.map(function (k) { return '<button type="button" data-c="' + k + '" aria-label="' + k + '" aria-pressed="' + (c === k) + '" style="background:' + P[k] + '"></button>'; }).join('') + fix.map(function (k) { return '<button type="button" data-c="' + k + '" aria-label="' + k + '" aria-pressed="' + (c === k) + '" style="background:' + k + '"></button>'; }).join('') + '<label class="any" title="Any colour"><span class="vh">Any colour</span><input type="color" id="anyc" value="' + (/^#[0-9a-f]{6}$/i.test(v) ? v : '#7E1420') + '"></label></div>';
  }
  function lines() {
    return ta() ? ['சுப முகூர்த்தம்', 'பெரியோர்களின் நல்லாசியுடன்', 'வரவேற்பு: மாலை 6.30 மணி', 'விருந்து உபசரிப்பு உண்டு', 'தங்கள் வருகையை எதிர்நோக்கும்', 'அனைவரும் வருக'] :
      ['Your own words', 'With the blessings of our elders', 'Reception from 6.30 pm', 'Lunch follows', 'Your blessings are the best gift', 'We look forward to seeing you'];
  }
  function where(e) { var g = geo(e), al = e.al || 'center', m = Z().W; if (al === 'center') return Math.abs(g.x - home(e)) < 4 || Math.abs(g.x - m / 2) < 4 ? 'center' : ''; return al; }
  function home(e) { var o = original(e); return o ? D.geo(pristine(), page, o).x : Z().W / 2; }
  var pr = {}; function pristine() { var k = doc.t + doc.kind + doc.lang + (doc.size || ''); if (!pr[k]) { pr = {}; pr[k] = VZT.make(doc.t, doc.kind, doc.lang); pr[k].size = doc.size; } pr[k].f = doc.f; return pr[k]; }
  function original(e) { return pristine().pages[page].els.filter(function (o) { return o.id === e.id && o.k === e.k; })[0]; }
  function putBack(e) { var o = original(e), z = Z(); if (doc.alt && doc.alt[doc.size]) delete doc.alt[doc.size][e.id]; if (o) { if (!doc.size || doc.size === 'story') ['x', 'y', 'w', 'h', 's', 'r', 'al'].forEach(function (k) { if (o[k] === undefined) delete e[k]; else e[k] = o[k]; }); else delete e.al; } else { var g = own(e); g.x = z.W / 2; g.y = z.H / 2; g.r = 0; delete e.al; } }
  function align(e, a) { var g = own(e), z = Z(), mg = Math.round(z.W * .075); e.al = a; g.w = Math.min(g.w, z.W - 2 * mg); if (a === 'center') { delete e.al; g.x = z.W / 2; } else g.x = a === 'left' ? mg + g.w / 2 : z.W - mg - g.w / 2; }
  function bound(e) { var m = e.t && /^\{(\w+)\}$/.exec(e.t); return m && m[1] === 'dnum' || m && m[1] === 'day' ? 'date' : m ? m[1] : null; }
  function paneUI(keep) {
    var y = pane.scrollTop; pane.innerHTML = PANES[tab](); pane.scrollTop = keep ? y : 0;
    $$('canvas[data-v]', pane).forEach(function (c) { var n = c.dataset.v, x = c.getContext('2d'), h = n === 'frame' ? 128 : 110 * Math.min(1, D.vec[n].r); x.translate(70, 70); D.vector(x, n, n === 'frame' ? 84 : 110, n === 'divider' ? 16 : h, doc.pal.gold === '#FFFFFF' ? '#B9822B' : doc.pal.gold, 2); });
  }
  /* typing: one undo step per burst */
  var ty; function typed(fn) { mark(); fn(); draw(); clearTimeout(ty); ty = setTimeout(done, 500); save(); }
  pane.addEventListener('input', function (ev) {
    var t = ev.target, e = cur();
    if (t.dataset.f) return typed(function () { doc.f[t.dataset.f] = t.value; delete doc.smp[t.dataset.f]; if (t.dataset.f === 'map' && t.value) ensureQR(); });
    if (t.dataset.col) return typed(function () { doc.pal = Object.assign({}, doc.pal, { n: 'own' }); doc.pal[t.dataset.col] = t.value; });
    if (!e) return;
    if (t.id === 'txt') typed(function () { var k = bound(e); if (k) { doc.f[k] = t.value; delete doc.smp[k]; } else { e.t = t.value; delete e.tx; } });
    if (t.id === 'size') typed(function () { var g = own(e); resizeText(e, g, { s: g.s, w: g.w, h: g.h }, +t.value / g.s); });
    if (t.id === 'aw') typed(function () { var g = own(e), r = +t.value / g.w; g.w = +t.value; if (g.h) g.h *= r; });
    if (t.id === 'ar') typed(function () { var v = +t.value; own(e).r = Math.abs(v) < 5 ? 0 : v; });
    if (t.id === 'zm') typed(function () { e.zm = +t.value / 100; });
    if (t.id === 'anyc') typed(function () { e.c = t.value; });
  });
  pane.addEventListener('change', function (ev) {
    if (ev.target.id === 'kind') { var v = ev.target.value; act(function () { switchTo(slug, v); }); paneUI(true); var u = new URLSearchParams(location.search); u.set('fn', v); history.replaceState(null, '', location.pathname + '?' + u); }
    if (ev.target.id === 'ph' && ev.target.files[0]) addPhoto(ev.target.files[0]);
  });
  function ensureQR() { doc.pages.forEach(function (P) { if (!P.els.some(function (e) { return e.k === 'qr'; })) P.els.push({ id: nid(), k: 'qr', x: 540, y: 1600, w: 170 }); }); }
  function switchTo(s, kind) { var f = doc.f, sm = doc.smp, lang = doc.lang, d = VZT.make(s, kind, lang); if (doc.size) d.size = doc.size; d.pi = page; d.smp = {}; Object.keys(d.f).forEach(function (k) { if (sm[k] || (k === 'b' || k === 'hb') && !f[k]) d.smp[k] = 1; else d.f[k] = f[k]; }); doc = d; sel = null; doc.pages.forEach(function (p) { D.need(p, doc).then(draw); }); }
  pane.addEventListener('click', function (ev) {
    var b = ev.target.closest('button,a'); if (!b) return; var d = b.dataset, e = cur();
    if (d.sw) { ev.preventDefault(); flush(); act(function () { switchTo(d.sw, doc.kind); }); slug = d.sw; item = VZ.find('digital', slug); undo = []; redo = []; history.replaceState(null, '', location.pathname + '?t=' + slug); $('#nm').textContent = VZ.name(item, doc.kind); barUI(); paneUI(); flush(); return; }
    if (d.al && e) { act(function () { align(e, d.al); }); paneUI(true); return; }
    if (d.lang) { act(function () { fresh2(doc, d.lang); }); paneUI(true); return; }
    if (d.pal) { act(function () { doc.pal = Object.assign({}, VZT.list[doc.t].pals[+d.pal]); }); D.need(doc.pages[page], doc).then(draw); paneUI(true); return; }
    if (d.add) { var t = lines()[+d.add]; act(function () { var n = { id: nid(), k: 'text', t: t, x: 540, y: 960, w: 800, h: 90, s: 52, f: ta() ? 'arima' : 'cormorant', c: 'ink' }; els().push(n); sel = n.id; if (doc.size && doc.size !== 'story') { var g = own(n); g.x = Z().W / 2; g.y = Z().H / 2; } }); paneUI(); var x = $('#txt'); x && matchMedia('(min-width:901px)').matches && x.select(); return; }
    if (d.m) { artMode = d.m; paneUI(true); return; }
    if (d.art) { var v = d.art.slice(0, 2) === 'v:', n = v ? d.art.slice(2) : d.art, a = e && (e.k === 'art' || e.k === 'vec');
      act(function () { var w = { lamp: 420, marigold: 1040, thoranam: 1060, 'floral-frame': 1040, 'arch-garland': 1040, 'temple-tank': 1080, 'gopuram-street': 1080, valley: 1080, thinnai: 1000, procession: 1080, valaikappu: 960, cradle: 760, frame: 1000, suzhi: 90, divider: 460 }[n] || 380;
        if (a && artMode === 'swap') { var sz = D.size(doc, e), r = v ? D.vec[n].r : D.art[n].r, k = Math.sqrt(sz.w * sz.h / r); if (doc.alt) Object.keys(doc.alt).forEach(function (z) { delete doc.alt[z][e.id]; }); e.k = v ? 'vec' : 'art'; e.a = n; e.w = Math.round(Math.min(k, 1080)); delete e.h; if (v) { e.c = e.c || 'gold'; if (n === 'frame') { e.w = 1000; e.h = 1840; e.x = 540; e.y = 960; } } }
        else { var full = !v && w === 1080, o = { id: nid(), k: v ? 'vec' : 'art', a: n, x: 540, y: n === 'marigold' ? 224 : n === 'thoranam' ? 455 : full ? 1920 - w * D.art[n].r / 2 : 960, w: w }; if (v) { o.c = 'gold'; if (n === 'frame') o.h = 1840; } if (full || n === 'frame' || n === 'floral-frame' || n === 'arch-garland') els().unshift(o); else els().push(o); sel = o.id; artMode = 'swap'; } });
      D.need(doc.pages[page], doc).then(draw); paneUI(true); return; }
    if (d.font && e) { act(function () { e.f = d.font; }); paneUI(true); return; }
    if (d.c && e) { act(function () { e.c = d.c; }); paneUI(true); return; }
    if (d.sh && e) { act(function () { e.sh = d.sh; }); paneUI(true); return; }
    if (d.a && e) {
      if (d.a === 'del') return del();
      act(function () { var A = els(), i = A.indexOf(e); if (d.a === 'back0') putBack(e); if (d.a === 'flip') e.fl = e.fl ? 0 : 1; if (d.a === 'bold') e.b = e.b ? 0 : 1; if (d.a === 'front') { A.splice(i, 1); A.push(e); } if (d.a === 'back') { A.splice(i, 1); A.unshift(e); } if (d.a === 'dup') { var n = copy(e); n.id = nid(); n.x = Math.min(1000, n.x + 40); n.y = Math.min(1860, n.y + 60); if (doc.size && doc.size !== 'story') { doc.alt = doc.alt || {}; doc.alt[doc.size] = doc.alt[doc.size] || {}; var g0 = geo(e), c0 = {}; ['x', 'y', 'w', 'h', 's', 'r'].forEach(function (k) { if (g0[k] !== undefined) c0[k] = g0[k]; }); c0.x += 40; c0.y += 40; doc.alt[doc.size][n.id] = c0; } if (n.k === 'text') { n.t = D.text(doc, e); delete n.tx; } A.push(n); sel = n.id; } }); paneUI(true);
    }
  });
  function addPhoto(file) {
    var r = new FileReader(); r.onload = function () {
      var im = new Image(); im.onerror = function () { toast('This photo could not be opened. Try a JPG or PNG.'); };
      im.onload = function () { var s = Math.min(1, 1200 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * s; c.height = im.height * s; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); var u = c.toDataURL('image/jpeg', .85), e = cur();
        act(function () { if (e && e.k === 'photo') e.src = u; else { var n = { id: nid(), k: 'photo', src: u, sh: 'arch', x: 540, y: 960, w: 420 }; els().push(n); sel = n.id; if (doc.size && doc.size !== 'story') { var g = own(n); g.x = Z().W / 2; g.y = Z().H / 2; g.w = Z().H * .34; } } }); D.need(doc.pages[page], doc).then(draw); paneUI(); };
      im.src = r.result; }; r.readAsDataURL(file);
  }

  /* ---------- finish ---------- */
  var NAMES = function () { var k = K(); return { a: k.a[0], b: k.two ? k.b[0] : '', ha: k.two ? k.a[0] + '’s family' : 'Hosts', hb: k.two ? k.b[0] + '’s family' : '', date: 'Date', time: 'Time', venue: 'Venue', addr: 'Area and city' }; };
  async function link() { return location.origin + location.pathname + '?t=' + slug + '#d=' + await VZ.pack(slim(doc)); }
  function fileName(i, ext) { return 'vizha-' + (doc.size && doc.size !== 'story' ? doc.size + '-' : '') + (doc.f.a || 'invite').replace(/[\\/:*?"<>|\s]+/g, '-').toLowerCase() + '-v' + (i + 1) + '.' + ext; }
  function dl(blob, name) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); }
  var fin = $('#fin');
  $('#finish').addEventListener('click', async function () {
    flush(); var N = NAMES(), miss = Object.keys(N).filter(function (k) { return N[k] && doc.smp[k]; }), photo = doc.pages[page].els.some(function (e) { return e.k === 'photo'; });
    var past = doc.f.date && !doc.smp.date && new Date(doc.f.date + 'T23:59') < new Date();
    fin.innerHTML = '<button class="ic x" type="button" data-x="close" aria-label="Close"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4l8 8M12 4l-8 8"/></svg></button><div class="fin"><div class="pv"></div><div class="bd"><h2>Your invitation is nearly ready</h2><p class="hint">' + item.t + ', version ' + (page + 1) + ', ' + Z().n.toLowerCase() + ' size, ' + PRICE() + '.</p>' +
      (miss.length ? '<div class="chk"><b>Still showing sample words:</b> ' + miss.map(function (k) { return N[k].toLowerCase(); }).join(', ') + '. <button type="button" data-x="fix">Fill these in</button></div>' : past ? '<div class="chk"><b>Please check the date.</b> ' + VZ.date(doc.f.date) + ' has already passed. <button type="button" data-x="fix">Change it</button></div>' : '<div class="chk">Read the names, date and time once more before you send it.</div>') +
      '<ol><li>Send us the design on WhatsApp.' + (photo ? ' Attach your photo in the same chat.' : '') + '</li><li>We check it with you and ' + (WITH ? 'send it with your card order' : FREE() ? 'send it back, with nothing to pay' : 'share the payment details') + '.</li><li>You get the clean picture and PDF to share.</li></ol>' +
      VZ.phoneField('o-wa') + '<a class="btn wide" id="ord" target="_blank" rel="noopener" href="#">' + (WITH ? 'Send on WhatsApp' : FREE() ? 'Get it free on WhatsApp' : 'Order on WhatsApp, ' + VZ.rs(VZ.price.digital)) + '</a><p class="hint" style="margin-top:12px;text-align:center">The “VIZHA” marks are only on this preview. Your final files are clean.</p>' +
      (OWNER ? '<div class="own"><p class="fl">Vizha team: final files</p><div class="more" style="margin:0"><button class="btn two sm" type="button" data-x="png">PNG</button><button class="btn two sm" type="button" data-x="pdf">PDF</button></div></div>' : '') + '</div></div>';
    $('#ord').addEventListener('click', function (e) { if (this.getAttribute('href') === '#') e.preventDefault(); }); fin.showModal(); var u = await link(), f = doc.f, who = f.b && K().two ? f.a + ' & ' + f.b : f.a;
    var msg = function (n) { return VZ.wa('Hi Vizha! I want to order this image invitation.\n\nDesign: ' + VZ.name(item, doc.kind) + '\nVersion: ' + (page + 1) + '\nSize: ' + Z().n + '\nPrice: ' + (WITH ? 'free with my printed cards, ' + WITH.t : FREE() ? 'free' : VZ.rs(VZ.price.digital)) + '\nName: ' + who + '\nWhatsApp: ' + VZ.phoneShow(n) + '\nDate: ' + VZ.date(f.date) + ', ' + VZ.time(f.time) + '\nVenue: ' + [f.venue, f.addr].filter(Boolean).join(', ') + '\n\nFor the Vizha team: ' + u); };
    $('#ord').addEventListener('click', function (e) { var n = VZ.needPhone('o-wa'); if (n) this.href = msg(n); else e.preventDefault(); });
    var pv = $('.pv', fin); pv.appendChild(await D.export(doc, page, !OWNER, .6)); pv.classList.toggle('stack', Z().W >= Z().H); VZ.guard(pv);
  });
  fin.addEventListener('click', async function (ev) {
    if (ev.target === fin) return fin.close(); var b = ev.target.closest('[data-x]'); if (!b) return; var x = b.dataset.x;
    if (x === 'close') fin.close();
    if (x === 'fix') { fin.close(); tab = 'details'; sel = null; tabsUI(); paneUI(); draw(); var k = Object.keys(NAMES()).filter(function (k) { return doc.smp[k]; })[0] || 'date', i = $('#f-' + k); i && i.focus(); }
    if (x === 'png' && OWNER) { var n = page, p = await D.export(doc, n, false, 1.5); p.toBlob(function (bl) { dl(bl, fileName(n, 'png')); }, 'image/png'); }
    if (x === 'pdf' && OWNER) { dl(await D.pdf([await D.export(doc, page, false, 1.5)]), fileName(page, 'pdf')); }
  });
  window.VZS = { doc: function () { return doc; }, sel: function (i) { sel = i; draw(); }, link: link };
  addEventListener('hashchange', function () { if (location.hash.indexOf('#d=') === 0) location.reload(); });
  boot();
})();
