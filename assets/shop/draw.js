/* Draws an invite on a canvas. The same code paints the live preview and the downloaded picture. */
(function () {
  var D = (window.VZD = { W: 1080, H: 1920 });

  /* ---------- sizes: every design is laid out for the phone page and re-flowed for the others ---------- */
  D.sizes = { story: { n: 'Phone', W: 1080, H: 1920, d: 'WhatsApp and status' }, post: { n: 'Portrait', W: 1080, H: 1350, d: 'Instagram post' }, square: { n: 'Square', W: 1080, H: 1080, d: 'Groups and posts' }, wide: { n: 'Wide', W: 1920, H: 1080, d: 'Laptop, TV and hall screen' } };
  D.dim = function (doc) { return D.sizes[doc.size] || D.sizes.story; };
  D.geo = function (doc, pi, e) { // where this piece sits in the current size
    if (!doc.size || doc.size === 'story') return e;
    var a = doc.alt && doc.alt[doc.size] && doc.alt[doc.size][e.id]; return Object.assign({}, e, a || flow(doc, pi, e));
  };
  D.own = function (doc, pi, e) { // the same, but ready to be changed by the person editing
    if (!doc.size || doc.size === 'story') return e; doc.alt = doc.alt || {}; var A = doc.alt[doc.size] = doc.alt[doc.size] || {};
    return A[e.id] || (A[e.id] = flow(doc, pi, e));
  };
  var SCENE = { 'garden-ivory': 1, 'garden-maroon': 1, 'garden-navy': 1, 'temple-tank': 1, 'gopuram-street': 1, valley: 1 }, HANG = { marigold: 1, filigree: 1, 'bell-garland': 1 }, TOP = { filigree: 1, 'bell-garland': 1, marigold: 1, thoranam: 1, 'arch-garland': 1 }, AROUND = { 'floral-frame': 1, 'arch-garland': 1 };
  function inText(e) { return e.k === 'text' || e.k === 'qr' || e.k === 'vec' && e.a !== 'frame' && e.a !== 'panel' && e.a !== 'kolam'; }
  function flow(doc, pi, e) {
    var Z = D.dim(doc), W = Z.W, H = Z.H, k = H / 1920, P = doc.pages[pi], els = P.els.filter(function (x) { return !x.hide; }), g = { x: e.x, y: e.y, w: e.w }, wide = doc.size === 'wide', X = function (m) { return W / 2 + (e.x - 540) * m; };
    ['h', 's', 'r'].forEach(function (p) { if (e[p] !== undefined) g[p] = e[p]; });
    function sc(m, tm) { g.w = e.w * m; if (e.h) g.h = e.h * m; if (e.s) g.s = e.s * (tm || m); }
    if (e.k === 'vec' && e.a === 'panel') { g.x = W / 2; g.y = H / 2; g.w = W - 130; g.h = H - 130; return g; }
    if (e.k === 'vec' && e.a === 'frame') { g.x = W / 2; g.y = H / 2; g.w = W - 70; g.h = H - 70; return g; }
    var r = e.k === 'art' ? D.art[e.a].r : 1, div = els.filter(function (x) { return x.k === 'vec' && x.a === 'divider'; })[0], T = els.filter(function (x) { return inText(x) && !(x.k === 'qr' && !(x.u || doc.f.map)); });
    var y0 = Math.min.apply(0, T.map(function (x) { return x.y - (x.h || x.w * (x.k === 'vec' ? D.vec[x.a].r : 1)) / 2; })), y1 = Math.max.apply(0, T.map(function (x) { return x.y + (x.h || x.w * (x.k === 'vec' ? D.vec[x.a].r : 1)) / 2; }));
    var around = els.some(function (x) { return x.k === 'art' && AROUND[x.a]; });
    /* details page: two columns, names on one side, date and place on the other */
    if (pi === 1 && doc.size !== 'post' && div) {
      if (inText(e)) {
        var m = wide ? .98 : .7, right = e.y > div.y, tight = (P.bg.pat || els.some(function (x) { return x.a === 'panel'; })) && !wide, cx = right ? W * (tight ? .685 : .73) : W * (tight ? .315 : .27), col = wide ? 700 : tight ? 340 : 430, A = T.filter(function (x) { return x !== div && (x.y > div.y) === right && !(x.k === 'qr' && !(x.u || doc.f.map)); }), a0 = Math.min.apply(0, A.map(function (x) { return x.y - (x.h || x.w) / 2; })), a1 = Math.max.apply(0, A.map(function (x) { return x.y + (x.h || x.w) / 2; }));
        m = Math.min(tight ? .6 : m, H * (wide ? P.bg.pat ? .66 : .8 : .7) / (a1 - a0));
        if (e === div) { g.x = W / 2; g.y = H / 2 + (wide ? 20 : 40); g.w = H * .44; g.r = 90; return g; }
        sc(m); if (e.k === 'text') g.w = Math.min(e.w * m, col); g.x = cx + (e.x - 540) * m; g.y = H / 2 + (wide ? 20 : 40) + (e.y - (a0 + a1) / 2) * m; return g;
      }
      if (e.a === 'thoranam' || e.a === 'arch-garland') { g.w = W * (wide ? .19 : .32); g.x = W / 2; g.y = g.w * r * (wide ? .3 : .36); return g; }
      if (HANG[e.a]) { g.w = W * (wide ? .985 : 1); g.x = W / 2; g.y = g.w * r / 2 - g.w * r * .42; return g; }
      if (e.k === 'art' && e.y < 500 && !TOP[e.a]) { sc(.62); g.x = X(1); g.y = Math.max(g.w * r / 2 + 14, e.y * .5); return g; }
      edge(.62); return g;
    }
    function edge(m) { // corner pieces keep to their own corner
      sc(m); g.x = e.x < 300 ? e.x * m : e.x > 780 ? W - (1080 - e.x) * m : X(m); g.y = e.y > 960 ? H - (1920 - e.y) * m : e.y * m;
    }
    /* cover, wide: words on the left, artwork on the right */
    if (pi === 0 && wide && !around && !P.bg.img) {
      var hang = els.some(function (x) { return x.a === 'thoranam'; }), tm = Math.min(1.12, H * (hang ? .56 : P.bg.pat || els.some(function (x) { return x.a === 'frame' || x.a === 'panel'; }) ? .72 : .82) / (y1 - y0)), tx = els.some(function (x) { return !inText(x) && !TOP[x.a] && x.a !== 'frame' && String(x.a).indexOf('corner-'); }) ? W * .29 : W / 2;
      if (inText(e)) { sc(tm); if (e.k === 'text') g.w = Math.min(e.w * tm, W * .5); g.x = tx + (e.x - 540) * tm; g.y = H * (hang ? .58 : .5) + (e.y - (y0 + y1) / 2) * tm; return g; }
      if (e.k === 'art' && !e.a.indexOf('corner-')) { edge(.8); return g; }
      if (HANG[e.a]) { g.w = W * .56; g.x = tx; g.y = g.w * r * .12; return g; }
      if (e.a === 'thoranam') { g.w = W * .52; g.x = tx; g.y = g.w * r / 2; return g; }
      if (SCENE[e.a]) { g.w = W * .52; g.x = W - g.w / 2; g.y = Math.max(H - g.w * r / 2, H * .5) + (g.w * r > H ? g.w * r / 2 - H / 2 : 0) * 0; g.fe = 1; return g; }
      var M = els.filter(function (x) { return x.k === 'art' && !TOP[x.a] && !SCENE[x.a] || x.k === 'vec' && x.a === 'kolam' || x.k === 'photo'; }), b = [1e9, 1e9, -1e9, -1e9];
      M.forEach(function (x) { var z = D.size(doc, x); b = [Math.min(b[0], x.x - z.w / 2), Math.min(b[1], x.y - z.h / 2), Math.max(b[2], x.x + z.w / 2), Math.max(b[3], x.y + z.h / 2)]; });
      var bx = P.bg.pat || els.some(function (x) { return x.a === 'frame' || x.a === 'panel'; }), am = Math.min(W * (bx ? .26 : .46) / (b[2] - b[0]), H * (bx ? .56 : .94) / (b[3] - b[1])); sc(am); if (bx) { g.x = W * .73 + (e.x - (b[0] + b[2]) / 2) * am; g.y = H / 2 + (e.y - (b[1] + b[3]) / 2) * am; return g; } g.x = W * .75 + (e.x - (b[0] + b[2]) / 2) * am; g.y = H - 8 + (e.y - b[3]) * am; if (e.a === 'valaikappu') g.x = W - g.w / 2; return g;
    }
    /* everything else: the phone page, gently squeezed */
    if (inText(e)) { sc(k, k * (doc.size === 'square' ? 1.1 : 1.08)); if (e.k === 'text') g.w = Math.min(W * (wide ? .5 : .88), e.w * Math.max(k, around || els.some(function (x) { return x.a === 'thoranam'; }) ? k : .86)); g.x = X(k); g.y = e.y * k; return g; }
    if (HANG[e.a]) { g.w = W; g.x = W / 2; g.y = W * r / 2 - W * r * (1 - k) * .62; return g; }
    if (e.a === 'thoranam') { g.w = Math.min(W, 1080 * Math.max(k, .74)); g.x = W / 2; g.y = g.w * r / 2 + (e.y - e.w * r / 2) * k; return g; }
    if (SCENE[e.a]) { g.w = W; g.x = W / 2; g.y = Math.max(H - W * r / 2, (e.y - e.w * r / 2) * k + W * r / 2); return g; }
    if (e.a === 'valaikappu') { sc(k * 1.08); g.x = W - g.w / 2; g.y = H - g.w * r / 2; return g; }
    if (e.k === 'art' && (e.x < 300 || e.x > 780)) { edge(Math.min(1, k * 1.15)); return g; }
    sc(k); g.x = X(k); g.y = e.y * k; return g;
  }

  D.fonts = [
    { id: 'deepam', n: 'Vizha Deepam', css: '"Vizha Deepam"', w: [400, 600] },
    { id: 'cormorant', n: 'Cormorant', css: '"Cormorant Garamond"', w: [500, 700] },
    { id: 'vibes', n: 'Great Vibes', css: '"Great Vibes"', w: [400, 400] },
    { id: 'flaviotte', n: 'Flaviotte', css: '"Flaviotte"', w: [400, 400] },
    { id: 'sans', n: 'General Sans', css: '"General Sans"', w: [450, 600] },
    { id: 'anton', n: 'Anton', css: '"Anton"', w: [400, 400], tf: 'catamaran', tb: 1 },
    { id: 'pinyon', n: 'Pinyon Script', css: '"Pinyon Script"', w: [400, 400], tf: 'kavi' },
    { id: 'yeseva', n: 'Yeseva One', css: '"Yeseva One"', w: [400, 400], tf: 'notoserif', tb: 1 },
    { id: 'dmserif', n: 'DM Serif Display', css: '"DM Serif Display"', w: [400, 400], tf: 'notoserif', tb: 1 },
    { id: 'cinzeldeco', n: 'Cinzel Decorative', css: '"Cinzel Decorative"', w: [400, 400], tf: 'arima', tb: 1 },
    { id: 'cinzel', n: 'Cinzel', css: '"Cinzel"', w: [400, 400], tf: 'notoserif', tb: 1 },
    { id: 'parisienne', n: 'Parisienne', css: '"Parisienne"', w: [400, 400], tf: 'kavi' },
    { id: 'josefin', n: 'Josefin Sans', css: '"Josefin Sans"', w: [400, 400], tf: 'meera' },
    { id: 'fraunces', n: 'Fraunces', css: '"Fraunces"', w: [400, 400], tf: 'catamaran', tb: 1 },
    { id: 'yatra', n: 'Yatra One', css: '"Yatra One"', w: [400, 400], tf: 'arima', tb: 1 },
    { id: 'rozha', n: 'Rozha One', css: '"Rozha One"', w: [400, 400], tf: 'notoserif', tb: 1 },
    { id: 'marcellus', n: 'Marcellus', css: '"Marcellus"', w: [400, 400], tf: 'arima' },
    { id: 'playfair', n: 'Playfair', css: '"Playfair Display"', w: [400, 400], tf: 'notoserif', tb: 1 },
    { id: 'playfairi', n: 'Playfair Italic', css: '"Playfair Italic"', w: [400, 400], tf: 'kavi' },
    { id: 'jost', n: 'Jost', css: '"Jost"', w: [400, 400], tf: 'meera' },
    { id: 'allura', n: 'Allura', css: '"Allura"', w: [400, 400], tf: 'kavi' },
    { id: 'kalam', n: 'Kalam', css: '"Kalam"', w: [400, 400], tf: 'kavi' },
    { id: 'chalk', n: 'Fredericka the Great', css: '"Fredericka the Great"', w: [400, 400], tf: 'kavi' },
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
    var names = ['400 40px "Vizha Deepam"', '600 40px "Vizha Deepam"', '500 40px "Cormorant Garamond"', '700 40px "Cormorant Garamond"', '400 40px "Great Vibes"', '400 40px "Flaviotte"', '400 40px "Elsie Swash"', '400 40px "Kaushan Script"', '400 40px "Leckerli One"', '400 40px "Berkshire Swash"', '400 40px "Mr Dafoe"', '450 40px "General Sans"', '600 40px "General Sans"'].concat(D.fonts.filter(function (f) { return f.tf; }).map(function (f) { return '400 40px ' + f.css; })),
        ta = ['400 40px "Arima Tamil"', '700 40px "Arima Tamil"', '400 40px "Noto Serif Tamil"', '700 40px "Noto Serif Tamil"', '400 40px "Kavivanar"', '400 40px "Meera Inimai"', '400 40px "Catamaran Tamil"', '700 40px "Catamaran Tamil"'];
    return Promise.all(names.map(function (n) { return document.fonts.load(n, 'Aa'); }).concat(ta.map(function (n) { return document.fonts.load(n, 'அழைப்பு'); }))).catch(function () {});
  };

  /* ---------- pictures ---------- */
  var cache = {}, base = 'assets/art/';
  D.art = {
    ganesha: { n: 'Vinayagar', r: 1.4382 }, murugan: { n: 'Murugan', r: 1.5013 }, vel: { n: 'Vel', r: 1.6095 }, mayil: { n: 'Peacock on stone', r: 1.6565 }, 'bell-garland': { n: 'Garland with bells', r: 0.488 }, filigree: { n: 'Gold filigree', r: 0.4 }, 'gopuram-gold': { n: 'Gold gopuram', r: 0.5513 },
    'garden-ivory': { n: 'Ivory flowers', r: .5 }, 'garden-maroon': { n: 'Red flowers', r: .5 }, 'garden-navy': { n: 'Blue flowers', r: .5 }, 'corner-ivory': { n: 'Ivory corner', r: 1.1258 }, 'corner-maroon': { n: 'Red corner', r: 1.1258 }, 'corner-navy': { n: 'Blue corner', r: 1.1258 },
    'm-elephant': { n: 'Gold elephant', r: 0.75 }, 'm-parrot': { n: 'Gold parrot', r: 1.4444 }, 'm-lotus': { n: 'Gold lotus', r: 0.6827 }, 'm-mango': { n: 'Gold mango', r: 1.6911 }, 'm-lamp': { n: 'Gold lamp', r: 1.9439 }, 'm-kolam': { n: 'Gold flower', r: 1.0048 }, 'm-gopuram': { n: 'Gold temple', r: 1.0722 },
    lamp: { n: 'Kuthuvilakku', r: 1.521 }, 'kolam-red': { n: 'Kumkum kolam', r: 0.5944 }, lotus: { n: 'Lotus', r: 0.7357 }, peacock: { n: 'Peacock', r: 1.4804 },
    'peacock-banana': { n: 'Peacock and leaf', r: 1.8677 }, banana: { n: 'Banana leaf', r: 1.6152 }, marigold: { n: 'Marigold strings', r: 0.4296 }, thoranam: { n: 'Mango thoranam', r: 0.8565 },
    hibiscus: { n: 'Hibiscus', r: 1.1605 }, flowers: { n: 'Flower corner', r: 1.8304 }, 
    
    'temple-tank': { n: 'Temple tank', r: 0.587 }, 'gopuram-street': { n: 'Gopuram street', r: 1.0019 }
  };
  D.artGroups = [
    ['Gold', ['filigree', 'gopuram-gold', 'm-elephant', 'm-parrot', 'm-lotus', 'm-mango', 'm-lamp', 'm-kolam', 'm-gopuram']],
    ['Lamps and kolam', ['vel', 'lamp', 'kolam-red', 'v:kolam', 'v:lotus', 'v:divider']],
    ['Flowers and leaves', ['garden-maroon', 'garden-navy', 'garden-ivory', 'corner-maroon', 'corner-navy', 'corner-ivory', 'bell-garland', 'marigold', 'thoranam', 'lotus', 'hibiscus', 'flowers', 'banana']],
    ['Gods and birds', ['ganesha', 'murugan', 'mayil', 'peacock', 'peacock-banana']],
    ['Temples', ['temple-tank', 'gopuram-street']],
    ['Frames', ['v:frame', 'v:suzhi']]
  ];
  D.vec = { kolam: { n: 'Line kolam', r: 1 }, lotus: { n: 'Line lotus', r: .62 }, divider: { n: 'Divider', r: .09 }, frame: { n: 'Gold border', r: 1.78 }, panel: { n: 'Writing panel', r: 1.78 }, suzhi: { n: 'Pillaiyar suzhi', r: 1 } };
  D.src = function (a) { return a.indexOf('data:') === 0 ? a : a.indexOf('bg-') === 0 ? base + a + '.jpg' : base + a + '.webp'; };
  D.img = function (a) {
    var s = D.src(a), c = cache[s]; if (c) return c;
    c = cache[s] = { ok: false }; var im = new Image();
    c.p = new Promise(function (res) { im.onload = function () { c.ok = true; c.im = im; c.r = im.height / im.width; res(c); }; im.onerror = function () { c.bad = true; res(c); }; });
    im.src = s; return c;
  };
  var MOT = ['m-elephant', 'm-lotus', 'm-parrot', 'm-mango', 'm-kolam', 'm-lamp', 'm-gopuram'];
  D.need = function (page, doc) {
    var L = [];
    if (doc && doc.pal && doc.pal.img) L.push(D.img(doc.pal.img).p);
    if (page.bg && page.bg.pat) MOT.forEach(function (m) { L.push(D.img(m).p); });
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
    if (/^(dd|d2|m2|y2|mon|yyyy)$/.test(key)) { var p = /^(\d{4})-(\d\d)-(\d\d)/.exec(f.date || ''); if (!p) return ''; var M = L === 'ta' ? 'ஜனவரி பிப்ரவரி மார்ச் ஏப்ரல் மே ஜூன் ஜூலை ஆகஸ்ட் செப்டம்பர் அக்டோபர் நவம்பர் டிசம்பர்' : 'January February March April May June July August September October November December'; return { dd: String(+p[3]), d2: p[3], m2: p[2], y2: p[1].slice(2), yyyy: p[1], mon: M.split(' ')[+p[2] - 1] }[key]; } // pieces of the date, for save the date designs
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
    var tb = ta && F.tb; if (ta && !F.ta) F = D.font(F.tf || (F.id === 'sans' ? 'catamaran' : 'arima'));
    if (e.up && !ta) s = s.toUpperCase();
    var size = e.s * (ta ? (e.f === 'vibes' ? .62 : e.f === 'sans' ? .94 : .82) : 1), lh = e.lh || (ta ? 1.42 : 1.22), lines, w, min = size * .32;
    for (;;) {
      ctx.font = F.w[e.b || tb ? 1 : 0] + ' ' + size + 'px ' + F.css + ',"Arima Tamil","General Sans",serif';
      if ('letterSpacing' in ctx) ctx.letterSpacing = (ta ? 0 : (e.ls || 0) * size) + 'px';
      lines = wrap(ctx, s, e.w); w = Math.max.apply(0, lines.map(function (l) { return ctx.measureText(l).width; }).concat(0));
      if ((w <= e.w + 1 && lines.length * size * lh <= e.h + size * .3 && !(e.one && lines.length > 1)) || size <= min) break;
      size *= .95;
    }
    return { lines: lines, size: size, lh: lh * size, w: w, h: lines.length * lh * size, empty: !s };
  };

  /* ---------- line art (takes any colour) ---------- */
  function petal(c, a, l, w) { c.save(); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-w, -l * .35, -w * .8, -l * .72, 0, -l); c.bezierCurveTo(w * .8, -l * .72, w, -l * .35, 0, 0); c.stroke(); c.restore(); }
  D.vector = function (c, n, w, h, col, lw, fill) {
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
    } else if (n === 'frame' || n === 'panel') {
      [[0, lw || 5, 46], [18, 2, 40]].forEach(function (f) {
        var o = f[0], q = f[2], x = -w / 2 + o, y = -h / 2 + o, W = w - 2 * o, H = h - 2 * o; c.lineWidth = f[1];
        c.beginPath(); c.moveTo(x + q, y); c.lineTo(x + W - q, y); c.arc(x + W, y, q, Math.PI, Math.PI / 2, true); c.lineTo(x + W, y + H - q); c.arc(x + W, y + H, q, -Math.PI / 2, Math.PI, true); c.lineTo(x + q, y + H); c.arc(x, y + H, q, 0, -Math.PI / 2, true); c.lineTo(x, y + q); c.arc(x, y, q, Math.PI / 2, 0, true); c.closePath(); if (fill && !o) { c.fillStyle = fill; c.fill(); } c.stroke();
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

  /* a flat card painting on a taller page: everything above and below row c stays as painted, and the gap between them is
     filled by mirroring the band just above c, so nothing is cropped or squashed */
  function stretch(ctx, im, W, H, o) {
    var c = o.c, s = W / im.width, extra = H / s - im.height, n = Math.max(1, Math.ceil(extra / 2 / (o.d || 200))), seg = extra / (2 * n);
    ctx.save(); ctx.scale(s, s);
    if (extra <= 0) { ctx.drawImage(im, 0, 0); ctx.restore(); return; }
    ctx.drawImage(im, 0, 0, im.width, c, 0, 0, im.width, c);
    for (var i = 0; i < 2 * n; i++) { ctx.save(); ctx.translate(0, c + i * seg + (i % 2 ? 0 : seg)); if (!(i % 2)) ctx.scale(1, -1); ctx.drawImage(im, 0, c - seg, im.width, seg, 0, 0, im.width, seg + 1); ctx.restore(); }
    ctx.drawImage(im, 0, c, im.width, im.height - c, 0, c + extra, im.width, im.height - c); ctx.restore();
  }

  /* e.x, e.y = centre of the element on a 1080 x 1920 page */
  D.paint = function (ctx, doc, pi, o) {
    o = o || {}; var P = doc.pages[pi], boxes = {}, Z = D.dim(doc), W = Z.W, H = Z.H;
    ctx.save(); ctx.fillStyle = D.color(doc, P.bg.c || 'paper'); ctx.fillRect(0, 0, W, H);
    var bi = P.bg.img || doc.pal && doc.pal.img; if (bi) { var b = D.img(bi); if (b.ok) P.bg.card ? stretch(ctx, b.im, W, H, P.bg.card) : cover(ctx, b.im, W, H); }
    else { var g = ctx.createRadialGradient(W / 2, H * .42, 100, W / 2, H * .45, Math.max(H * .72, W * .62)); g.addColorStop(0, 'rgba(255,255,255,.28)'); g.addColorStop(.55, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(70,30,10,.10)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    if (P.bg.pat) checks(ctx, W, H, doc.pal);
    if (P.bg.shade) { var q = ctx.createLinearGradient(0, 0, 0, H * .5); q.addColorStop(0, P.bg.shade); q.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = q; ctx.fillRect(0, 0, W, H * .5); }
    P.els.forEach(function (e0) {
      var e = D.geo(doc, pi, e0); if (e.hide) return; if (e.k === 'qr' && !(e.u || doc.f.map)) return;
      var z = D.size(doc, e); boxes[e.id] = { x: e.x, y: e.y, r: e.r || 0, w: z.w, h: z.h };
      ctx.save(); ctx.translate(e.x, e.y); if (e.r) ctx.rotate(e.r * Math.PI / 180); if (e.fl) ctx.scale(-1, 1);
      if (e.o !== undefined) ctx.globalAlpha = e.o;
      if (e.k === 'text' && lettered(ctx, doc, e, boxes[e.id])) { /* drawn lettering */ }
      else if (e.k === 'text') {
        var F = D.fit(ctx, doc, e); ctx.fillStyle = D.color(doc, e.c); ctx.textBaseline = 'alphabetic'; var al = e.al || 'center';
        if (e.sh) { ctx.shadowColor = e.sh; ctx.shadowBlur = 24; }
        /* place each line by the ink itself, so Tamil and English both sit exactly where they should */
        ctx.textAlign = 'left'; var y = -F.h / 2 + F.lh * .5 + F.size * .32;
        F.lines.forEach(function (l, i) { var m = ctx.measureText(l), L = -m.actualBoundingBoxLeft, R = m.actualBoundingBoxRight; if (!isFinite(L) || !isFinite(R) || R <= L) { L = 0; R = m.width; } ctx.fillText(l, al === 'center' ? -(L + R) / 2 : al === 'left' ? -e.w / 2 - L : e.w / 2 - R, y + i * F.lh); });
        boxes[e.id].al = al;
        boxes[e.id].th = F.h; boxes[e.id].tw = F.w; if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
      } else if (e.k === 'art') { var im = D.img(e.a); if (im.ok) e.fe ? feather(ctx, im.im, z.w, z.h) : ctx.drawImage(im.im, -z.w / 2, -z.h / 2, z.w, z.h); }
      else if (e.k === 'vec') D.vector(ctx, e.a, z.w, z.h, D.color(doc, e.c || 'gold'), 0, e.a === 'panel' ? doc.pal.fill || 'rgba(252,246,236,.95)' : '');
      else if (e.k === 'photo') photo(ctx, doc, e, z);
      else if (e.k === 'qr') qr(ctx, doc, e, z);
      ctx.restore();
    });
    if (o.mark) mark(ctx, W, H);
    ctx.restore(); return boxes;
  };
  // "Save the date" as drawn lettering (lettering.js). Other words, Tamil or another font fall back to normal text
  function lettered(ctx, doc, e, box) {
    var L = e.lock && D.lock && D.lock[e.lock]; if (!L || e.f !== e.lf || !/^save the date$/i.test(D.text(doc, e))) return false;
    var k = Math.min(e.w / 1000, e.h / L.h), m = ctx.getTransform ? Math.max(1, Math.abs(ctx.getTransform().a)) : 1, o = document.createElement('canvas'), z = k * m * 1.25; o.width = Math.ceil(1080 * z); o.height = Math.ceil((L.h + 80) * z);
    var c = o.getContext('2d'); c.scale(z, z); c.translate(40, 40); c.fillStyle = c.strokeStyle = D.color(doc, e.c); c.g2 = D.color(doc, e.c2 || 'gold'); L.d(c);
    if (e.sh) { ctx.shadowColor = e.sh; ctx.shadowBlur = 24; } ctx.drawImage(o, -1080 * k / 2, -(L.h + 80) * k / 2, 1080 * k, (L.h + 80) * k);
    box.al = 'center'; box.tw = 1000 * k; box.th = L.h * k; return true;
  }
  function checks(c, W, H, pal) { // the woven check border of the kattam card, one square deep on any page size
    var nx = Math.round(W / 120), ny = Math.round(H / 120), tw = W / nx, th = H / ny, k = 0, x, y, d = pal.tile || ['rgba(62,92,190,.42)', 'rgba(2,5,24,.5)'];
    function cell(i, j) { var a = (i + j) % 2; c.fillStyle = d[a]; c.fillRect(i * tw, j * th, tw + .5, th + .5); if (a) { var m = D.img(MOT[k++ % MOT.length]); if (m.ok) { var s = Math.min(tw * .56 / m.im.width, th * .56 / m.im.height), w = m.im.width * s, h = m.im.height * s; c.drawImage(m.im, (i + .5) * tw - w / 2, (j + .5) * th - h / 2, w, h); } } }
    for (x = 0; x < nx; x++) cell(x, 0); for (y = 1; y < ny; y++) cell(nx - 1, y); for (x = nx - 2; x >= 0; x--) cell(x, ny - 1); for (y = ny - 2; y > 0; y--) cell(0, y);
    c.strokeStyle = c.fillStyle = pal.gold; c.lineWidth = 3; c.strokeRect(tw + 16, th + 16, W - 2 * tw - 32, H - 2 * th - 32); c.lineWidth = 1.5; c.strokeRect(tw + 26, th + 26, W - 2 * tw - 52, H - 2 * th - 52);
  }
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
  function mark(c, W, H) { // copy protection: runs across every name, on light and dark paper alike
    c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.translate(W / 2, H / 2); c.rotate(-.46); var R = Math.hypot(W, H) / 2, n = 0;
    for (var y = -R; y < R; y += 150) { n++; for (var x = -R - (n % 2) * 210; x < R + 210; x += 420) { c.font = '400 46px "Flaviotte",serif'; c.lineWidth = 2.5; c.strokeStyle = 'rgba(255,255,255,.4)'; c.strokeText('VIZHA', x, y); c.fillStyle = 'rgba(94,14,24,.27)'; c.fillText('VIZHA', x, y); c.font = '500 17px "General Sans",sans-serif'; c.strokeText('© preview, not for sharing', x, y + 40); c.fillText('© preview, not for sharing', x, y + 40); } }
    c.restore();
  }
  function cover(c, im, W, H) { // full-page pictures: fill the page, mirrored at the sides when the page is wide
    var s = Math.max(H / im.height, Math.min(W, 1080) / im.width), w = im.width * s, h = im.height * s, y = (H - h) * .62; if (W <= w + 2) return c.drawImage(im, (W - w) / 2, y, w, h);
    for (var x = (W - w) / 2, i = 0; i < 2; i++) { c.save(); c.translate(i ? x + 2 * w : x, y); c.scale(-1, 1); c.drawImage(im, 0, 0, w, h); c.restore(); } c.drawImage(im, x, y, w, h);
  }
  function feather(c, im, w, h) { // soften the left side of a scene that no longer spans the page
    var t = document.createElement('canvas'); t.width = 960; t.height = Math.round(960 * h / w); var x = t.getContext('2d'); x.drawImage(im, 0, 0, t.width, t.height); x.globalCompositeOperation = 'destination-in'; var g = x.createLinearGradient(0, 0, t.width * .42, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, t.width, t.height); c.drawImage(t, -w / 2, -h / 2, w, h);
  }

  D.export = async function (doc, pi, mk, scale) {
    await D.need(doc.pages[pi], doc); var c = document.createElement('canvas'), s = scale || 1, Z = D.dim(doc); c.width = Math.round(Z.W * s); c.height = Math.round(Z.H * s); var x = c.getContext('2d'); x.scale(s, s); x.imageSmoothingQuality = 'high'; D.paint(x, doc, pi, { mark: mk }); return c;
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
      var cv = canvases[i], bl = await new Promise(function (r) { cv.toBlob(r, 'image/jpeg', .92); }), jp = new Uint8Array(await bl.arrayBuffer()), k = 3 + i * 3, pw = 720 * cv.width / Math.max(cv.width, cv.height), ph = 720 * cv.height / Math.max(cv.width, cv.height), st = 'q ' + pw + ' 0 0 ' + ph + ' 0 0 cm /I Do Q';
      obj(k, function () { put('<</Type/Page/Parent 2 0 R/MediaBox[0 0 ' + pw + ' ' + ph + ']/Contents ' + (k + 1) + ' 0 R/Resources<</XObject<</I ' + (k + 2) + ' 0 R>>>>>>'); });
      obj(k + 1, function () { put('<</Length ' + st.length + '>>stream\n' + st + '\nendstream'); });
      obj(k + 2, function () { put('<</Type/XObject/Subtype/Image/Width ' + cv.width + '/Height ' + cv.height + '/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ' + jp.length + '>>stream\n'); put(jp); put('\nendstream'); });
    }
    var x = len, n = off.length; put('xref\n0 ' + n + '\n0000000000 65535 f \n'); for (i = 1; i < n; i++) put(('0000000000' + off[i]).slice(-10) + ' 00000 n \n');
    put('trailer<</Size ' + n + '/Root 1 0 R>>\nstartxref\n' + x + '\n%%EOF'); return new Blob(parts, { type: 'application/pdf' });
  };
})();
