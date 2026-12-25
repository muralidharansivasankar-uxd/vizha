/* Draws an invite on a canvas. The same code paints the live preview and the downloaded picture. */
(function () {
  var D = (window.VZD = { W: 1080, H: 1920 });

  D.fonts = [
    { id: 'deepam', n: 'Vizha Deepam', css: '"Vizha Deepam"', w: [400, 600] },
    { id: 'cormorant', n: 'Cormorant', css: '"Cormorant Garamond"', w: [500, 700] },
    { id: 'vibes', n: 'Great Vibes', css: '"Great Vibes"', w: [400, 400] },
    { id: 'flaviotte', n: 'Flaviotte', css: '"Flaviotte"', w: [400, 400] },
    { id: 'sans', n: 'General Sans', css: '"General Sans"', w: [450, 600] },
    { id: 'arima', n: 'அரிமா', ta: 1, css: '"Arima Tamil","Vizha Deepam"', w: [400, 700] },
    { id: 'notoserif', n: 'செரிஃப்', ta: 1, css: '"Noto Serif Tamil","Cormorant Garamond"', w: [400, 700] },
    { id: 'kavi', n: 'கவிவாணர்', ta: 1, css: '"Kavivanar","Great Vibes"', w: [400, 400] },
    { id: 'meera', n: 'மீரா', ta: 1, css: '"Meera Inimai","General Sans"', w: [400, 400] },
    { id: 'catamaran', n: 'கட்டுமரம்', ta: 1, css: '"Catamaran Tamil","General Sans"', w: [400, 700] }
  ];
  D.font = function (id) { return D.fonts.filter(function (f) { return f.id === id; })[0] || D.fonts[0]; };
  D.isTa = function (s) { return /[\u0B80-\u0BFF]/.test(s || ''); };
  D.stack = function (id) { return D.font(id).css + ',"Arima Tamil","General Sans",serif'; };
  D.loadFonts = function () {
    if (!document.fonts) return Promise.resolve();
    var names = ['400 40px "Vizha Deepam"', '600 40px "Vizha Deepam"', '500 40px "Cormorant Garamond"', '700 40px "Cormorant Garamond"', '400 40px "Great Vibes"', '400 40px "Flaviotte"', '450 40px "General Sans"', '600 40px "General Sans"'],
        ta = ['400 40px "Arima Tamil"', '700 40px "Arima Tamil"', '400 40px "Noto Serif Tamil"', '700 40px "Noto Serif Tamil"', '400 40px "Kavivanar"', '400 40px "Meera Inimai"', '400 40px "Catamaran Tamil"', '700 40px "Catamaran Tamil"'];
    return Promise.all(names.map(function (n) { return document.fonts.load(n, 'Aa'); }).concat(ta.map(function (n) { return document.fonts.load(n, 'அழைப்பு'); }))).catch(function () {});
  };

  /* ---------- pictures ---------- */
  var cache = {}, base = 'assets/art/';
  D.art = {
    lamp: { n: 'Kuthuvilakku', r: 1.521 }, 'kolam-red': { n: 'Kumkum kolam', r: 0.5944 }, lotus: { n: 'Lotus', r: 0.7357 }, peacock: { n: 'Peacock', r: 1.4804 },
    'peacock-banana': { n: 'Peacock and leaf', r: 1.8677 }, banana: { n: 'Banana leaf', r: 1.6152 }, marigold: { n: 'Marigold strings', r: 0.4296 }, thoranam: { n: 'Mango thoranam', r: 0.8565 },
    hibiscus: { n: 'Hibiscus', r: 1.1605 }, flowers: { n: 'Flower corner', r: 1.8304 }, 'floral-frame': { n: 'Flower frame', r: 1.4944 }, 'arch-garland': { n: 'Garland arch', r: 1.2509 },
    cradle: { n: 'Thottil', r: 1.1827 }, valaikappu: { n: 'Valaikappu', r: 0.981 }, thinnai: { n: 'Thinnai home', r: 1.2352 }, procession: { n: 'Procession', r: 1.2574 },
    'temple-tank': { n: 'Temple tank', r: 0.587 }, 'gopuram-street': { n: 'Gopuram street', r: 1.0019 }, valley: { n: 'Valley sunrise', r: 0.8972 }
  };
  D.artGroups = [
    ['Lamps and kolam', ['lamp', 'kolam-red', 'v:kolam', 'v:lotus', 'v:divider']],
    ['Flowers and leaves', ['marigold', 'thoranam', 'lotus', 'hibiscus', 'flowers', 'banana']],
    ['Birds and people', ['peacock', 'peacock-banana', 'cradle', 'valaikappu', 'procession']],
    ['Temples and homes', ['temple-tank', 'gopuram-street', 'valley', 'thinnai']],
    ['Frames', ['floral-frame', 'arch-garland', 'v:frame', 'v:suzhi']]
  ];
  D.vec = { kolam: { n: 'Line kolam', r: 1 }, lotus: { n: 'Line lotus', r: .62 }, divider: { n: 'Divider', r: .09 }, frame: { n: 'Gold border', r: 1.78 }, suzhi: { n: 'Pillaiyar suzhi', r: 1 } };
  D.src = function (a) { return a.indexOf('data:') === 0 ? a : a === 'sunset' ? base + 'sunset.jpg' : base + a + '.webp'; };
  D.img = function (a) {
    var s = D.src(a), c = cache[s]; if (c) return c;
    c = cache[s] = { ok: false }; var im = new Image();
    c.p = new Promise(function (res) { im.onload = function () { c.ok = true; c.im = im; c.r = im.height / im.width; res(c); }; im.onerror = function () { c.bad = true; res(c); }; });
    im.src = s; return c;
  };
  D.need = function (page) {
    var L = [];
    if (page.bg && page.bg.img) L.push(D.img(page.bg.img).p);
    page.els.forEach(function (e) { if (e.k === 'art') L.push(D.img(e.a).p); if (e.k === 'photo' && e.src) L.push(D.img(e.src).p); });
    return Promise.all(L);
  };

  /* ---------- colours ---------- */
  D.color = function (doc, c) { return (doc.pal && doc.pal[c]) || c || '#33090F'; };

  /* ---------- text ---------- */
  var KEY = /\{(\w+)\}/g;
  D.value = function (doc, key) {
    var f = doc.f, L = doc.lang;
    if (key === 'date') return VZ.date(f.date, L); if (key === 'day') return VZ.date(f.date, L, 'day'); if (key === 'dnum') return VZ.date(f.date, L, 'num');
    if (key === 'time') return VZ.time(f.time, L);
    return f[key] || '';
  };
  D.text = function (doc, e) {
    var s = e.t !== undefined && e.t !== null ? e.t : (e.tx ? e.tx[doc.lang] || e.tx.en : '');
    return s.replace(KEY, function (_, k) { return D.value(doc, k); }).replace(/[ \t]+\n/g, '\n').replace(/\n{2,}/g, '\n').trim();
  };
  function wrap(ctx, s, w) {
    var out = [];
    s.split('\n').forEach(function (p) {
      var line = ''; p.split(/\s+/).forEach(function (wd) { var t = line ? line + ' ' + wd : wd; if (line && ctx.measureText(t).width > w) { out.push(line); line = wd; } else line = t; });
      out.push(line);
    });
    return out;
  }
  D.fit = function (ctx, doc, e) {
    var s = D.text(doc, e), ta = D.isTa(s), fid = e.f, F = D.font(fid);
    if (ta && !F.ta) F = D.font(F.id === 'sans' ? 'catamaran' : 'arima');
    if (e.up && !ta) s = s.toUpperCase();
    var size = e.s * (ta ? (e.f === 'vibes' ? .62 : e.f === 'sans' ? .94 : .82) : 1), lh = e.lh || (ta ? 1.42 : 1.22), lines, w, min = size * .45;
    for (;;) {
      ctx.font = F.w[e.b ? 1 : 0] + ' ' + size + 'px ' + F.css + ',"Arima Tamil","General Sans",serif';
      if ('letterSpacing' in ctx) ctx.letterSpacing = (ta ? 0 : (e.ls || 0) * size) + 'px';
      lines = wrap(ctx, s, e.w); w = Math.max.apply(0, lines.map(function (l) { return ctx.measureText(l).width; }).concat(0));
      if ((w <= e.w + 1 && lines.length * size * lh <= e.h + size * .3 && !(e.one && lines.length > 1)) || size <= min) break;
      size *= .95;
    }
    return { lines: lines, size: size, lh: lh * size, w: w, h: lines.length * lh * size, empty: !s };
  };

  /* ---------- line art (takes any colour) ---------- */
  function petal(c, a, l, w) { c.save(); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-w, -l * .35, -w * .8, -l * .72, 0, -l); c.bezierCurveTo(w * .8, -l * .72, w, -l * .35, 0, 0); c.stroke(); c.restore(); }
  D.vector = function (c, n, w, h, col, lw) {
    c.strokeStyle = c.fillStyle = col; c.lineCap = c.lineJoin = 'round';
    if (n === 'lotus') {
      c.lineWidth = lw || Math.max(2, w * .0075); c.save(); c.translate(0, h * .44);
      [[0, .98, .17], [-.36, .9, .16], [.36, .9, .16], [-.72, .82, .15], [.72, .82, .15], [-1.08, .74, .13], [1.08, .74, .13]].forEach(function (p) { petal(c, p[0], h * p[1], w * p[2]); });
      c.beginPath(); c.moveTo(-w * .2, h * .05); c.quadraticCurveTo(0, h * .13, w * .2, h * .05); c.stroke(); c.restore();
    } else if (n === 'divider') {
      c.lineWidth = lw || Math.max(1.6, w * .004); var g = h * .9;
      [-1, 1].forEach(function (s) { c.beginPath(); c.moveTo(s * g * 1.15, 0); c.lineTo(s * w * .47, 0); c.stroke(); c.beginPath(); c.arc(s * w * .485, 0, h * .09, 0, 7); c.fill(); c.beginPath(); c.arc(s * g * .98, 0, h * .06, 0, 7); c.fill(); });
      c.save(); c.translate(0, h * .36); [0, -.6, .6, -1.15, 1.15].forEach(function (a, i) { petal(c, a, h * (.86 - i * .05), h * .2); }); c.restore();
    } else if (n === 'kolam') {
      c.lineWidth = lw || Math.max(2, w * .009); var R = w * .36, r = R / 8, i, t, k;
      [0, Math.PI / 8].forEach(function (off, q) { c.beginPath(); for (i = 0; i <= 640; i++) { t = i / 640 * Math.PI * 2; k = R * (q ? .62 : .86) + R * .32 * Math.cos(8 * t); var x = k * Math.cos(t + off) + R * .24 * Math.sin(8 * t) * -Math.sin(t + off), y = k * Math.sin(t + off) + R * .24 * Math.sin(8 * t) * Math.cos(t + off); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); });
      for (i = 0; i < 16; i++) { t = i * Math.PI / 8; k = i % 2 ? R * .86 : R * 1.02; c.beginPath(); c.arc(Math.cos(t) * k, Math.sin(t) * k, w * .011, 0, 7); c.fill(); if (i % 2) { c.beginPath(); c.arc(Math.cos(t) * R * 1.3, Math.sin(t) * R * 1.3, w * .008, 0, 7); c.fill(); } }
      c.beginPath(); c.arc(0, 0, w * .02, 0, 7); c.fill(); for (i = 0; i < 8; i++) { c.save(); c.rotate(i * Math.PI / 4); c.translate(0, -R * .1); petal(c, 0, R * .2, R * .07); c.restore(); }
    } else if (n === 'frame') {
      [[0, lw || 5, 46], [18, 2, 40]].forEach(function (f) {
        var o = f[0], q = f[2], x = -w / 2 + o, y = -h / 2 + o, W = w - 2 * o, H = h - 2 * o; c.lineWidth = f[1];
        c.beginPath(); c.moveTo(x + q, y); c.lineTo(x + W - q, y); c.arc(x + W, y, q, Math.PI, Math.PI / 2, true); c.lineTo(x + W, y + H - q); c.arc(x + W, y + H, q, -Math.PI / 2, Math.PI, true); c.lineTo(x + q, y + H); c.arc(x, y + H, q, 0, -Math.PI / 2, true); c.lineTo(x, y + q); c.arc(x, y, q, Math.PI / 2, 0, true); c.closePath(); c.stroke();
      });
    } else if (n === 'suzhi') { c.font = '700 ' + w * .72 + 'px "Noto Serif Tamil"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('உ', 0, h * .04); }
  };

  /* ---------- size of anything ---------- */
  D.size = function (doc, e) {
    if (e.k === 'text') return { w: e.w, h: e.h };
    if (e.k === 'art') return { w: e.w, h: e.w * ((D.art[e.a] || {}).r || D.img(e.a).r || 1) };
    if (e.k === 'vec') return { w: e.w, h: e.h || e.w * D.vec[e.a].r };
    if (e.k === 'photo') return { w: e.w, h: e.w * (e.sh === 'circle' ? 1 : 1.25) };
    return { w: e.w, h: e.w };
  };

  /* e.x, e.y = centre of the element on a 1080 x 1920 page */
  D.paint = function (ctx, doc, pi, o) {
    o = o || {}; var P = doc.pages[pi], boxes = {}, W = D.W, H = D.H;
    ctx.save(); ctx.fillStyle = D.color(doc, P.bg.c || 'paper'); ctx.fillRect(0, 0, W, H);
    if (P.bg.img) { var b = D.img(P.bg.img); if (b.ok) { ctx.globalAlpha = P.bg.o || 1; ctx.drawImage(b.im, 0, 0, W, H); ctx.globalAlpha = 1; } }
    else { var g = ctx.createRadialGradient(W / 2, H * .42, 100, W / 2, H * .45, H * .72); g.addColorStop(0, 'rgba(255,255,255,.28)'); g.addColorStop(.55, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(70,30,10,.10)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    if (P.bg.shade) { var q = ctx.createLinearGradient(0, 0, 0, H * .5); q.addColorStop(0, P.bg.shade); q.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = q; ctx.fillRect(0, 0, W, H * .5); }
    P.els.forEach(function (e) {
      if (e.hide) return; if (e.k === 'qr' && !(e.u || doc.f.map)) return;
      var z = D.size(doc, e); boxes[e.id] = { w: z.w, h: z.h };
      ctx.save(); ctx.translate(e.x, e.y); if (e.r) ctx.rotate(e.r * Math.PI / 180); if (e.fl) ctx.scale(-1, 1);
      if (e.o !== undefined) ctx.globalAlpha = e.o;
      if (e.k === 'text') {
        var F = D.fit(ctx, doc, e); ctx.fillStyle = D.color(doc, e.c); ctx.textBaseline = 'alphabetic'; var al = e.al || 'center'; ctx.textAlign = al;
        if (e.sh) { ctx.shadowColor = e.sh; ctx.shadowBlur = 24; }
        var x = al === 'center' ? 0 : al === 'left' ? -e.w / 2 : e.w / 2, y = -F.h / 2 + F.lh * .5 + F.size * .32;
        F.lines.forEach(function (l, i) { ctx.fillText(l, x, y + i * F.lh); });
        boxes[e.id].th = F.h; boxes[e.id].tw = F.w; if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
      } else if (e.k === 'art') { var im = D.img(e.a); if (im.ok) ctx.drawImage(im.im, -z.w / 2, -z.h / 2, z.w, z.h); }
      else if (e.k === 'vec') D.vector(ctx, e.a, z.w, z.h, D.color(doc, e.c || 'gold'));
      else if (e.k === 'photo') photo(ctx, doc, e, z);
      else if (e.k === 'qr') qr(ctx, doc, e, z);
      ctx.restore();
    });
    if (o.mark) mark(ctx);
    ctx.restore(); return boxes;
  };
  function shape(c, sh, w, h) { c.beginPath(); if (sh === 'circle') c.arc(0, 0, w / 2, 0, 7); else if (sh === 'arch') { c.moveTo(-w / 2, h / 2); c.lineTo(-w / 2, -h / 2 + w / 2); c.arc(0, -h / 2 + w / 2, w / 2, Math.PI, 0); c.lineTo(w / 2, h / 2); c.closePath(); } else c.rect(-w / 2, -h / 2, w, h); }
  function photo(c, doc, e, z) {
    var im = e.src && D.img(e.src); c.save(); shape(c, e.sh, z.w, z.h); c.clip(); c.fillStyle = 'rgba(126,20,32,.12)'; c.fillRect(-z.w / 2, -z.h / 2, z.w, z.h);
    if (im && im.ok) { var s = Math.max(z.w / im.im.width, z.h / im.im.height) * (e.zm || 1), w = im.im.width * s, h = im.im.height * s; c.drawImage(im.im, -w / 2, -h / 2, w, h); }
    c.restore(); c.strokeStyle = D.color(doc, 'gold'); c.lineWidth = 6; shape(c, e.sh, z.w + 18, z.h + 18); c.stroke();
  }
  function qr(c, doc, e, z) {
    var u = e.u || doc.f.map; if (!u || !window.qrcode) return; var q;
    try { q = qrcode(0, 'M'); q.addData(u); q.make(); } catch (x) { return; }
    var n = q.getModuleCount(), p = z.w / (n + 4), i, j; c.fillStyle = '#fff'; c.fillRect(-z.w / 2, -z.w / 2, z.w, z.w); c.fillStyle = '#2A060B';
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) if (q.isDark(i, j)) c.fillRect(-z.w / 2 + (j + 2) * p, -z.w / 2 + (i + 2) * p, p + .4, p + .4);
  }
  function mark(c) { c.save(); c.globalAlpha = .13; c.fillStyle = '#5E0E18'; c.font = '400 54px "Flaviotte"'; c.textAlign = 'center'; c.translate(540, 960); c.rotate(-.5); for (var y = -1300; y < 1300; y += 250) for (var x = -1000; x < 1100; x += 480) c.fillText('VIZHA', x + (y / 250 % 2 ? 240 : 0), y); c.restore(); }

  D.export = async function (doc, pi, mk, scale) {
    await D.need(doc.pages[pi]); var c = document.createElement('canvas'), s = scale || 1; c.width = D.W * s; c.height = D.H * s; var x = c.getContext('2d'); x.scale(s, s); x.imageSmoothingQuality = 'high'; D.paint(x, doc, pi, { mark: mk }); return c;
  };
  /* small PDF writer: one full-page picture per page */
  D.pdf = async function (canvases) {
    var enc = new TextEncoder(), parts = [], len = 0, off = [];
    function put(x) { var u = typeof x === 'string' ? enc.encode(x) : x; parts.push(u); len += u.length; }
    function obj(n, body) { off[n] = len; put(n + ' 0 obj\n'); body(); put('\nendobj\n'); }
    put('%PDF-1.4\n'); var N = canvases.length, kids = [];
    for (var i = 0; i < N; i++) kids.push(3 + i * 3 + ' 0 R');
    obj(1, function () { put('<</Type/Catalog/Pages 2 0 R>>'); }); obj(2, function () { put('<</Type/Pages/Count ' + N + '/Kids[' + kids.join(' ') + ']>>'); });
    for (i = 0; i < N; i++) {
      var cv = canvases[i], bl = await new Promise(function (r) { cv.toBlob(r, 'image/jpeg', .92); }), jp = new Uint8Array(await bl.arrayBuffer()), k = 3 + i * 3, st = 'q 405 0 0 720 0 0 cm /I Do Q';
      obj(k, function () { put('<</Type/Page/Parent 2 0 R/MediaBox[0 0 405 720]/Contents ' + (k + 1) + ' 0 R/Resources<</XObject<</I ' + (k + 2) + ' 0 R>>>>>>'); });
      obj(k + 1, function () { put('<</Length ' + st.length + '>>stream\n' + st + '\nendstream'); });
      obj(k + 2, function () { put('<</Type/XObject/Subtype/Image/Width ' + cv.width + '/Height ' + cv.height + '/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ' + jp.length + '>>stream\n'); put(jp); put('\nendstream'); });
    }
    var x = len, n = off.length; put('xref\n0 ' + n + '\n0000000000 65535 f \n'); for (i = 1; i < n; i++) put(('0000000000' + off[i]).slice(-10) + ' 00000 n \n');
    put('trailer<</Size ' + n + '/Root 1 0 R>>\nstartxref\n' + x + '\n%%EOF'); return new Blob(parts, { type: 'application/pdf' });
  };
})();
