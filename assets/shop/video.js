/* Video invitations. The scenery is a finished video with no words in it. The words are drawn on top, in the same 3D space,
   with the camera path saved from Blender, so they move with the scene. assets/video/<name>.json holds that path. */
(function () {
  var V = window.VZ, $ = function (s) { return document.querySelector(s); }, Q = new URLSearchParams(location.search), FPS = 25;
  var L = V.items.filter(function (i) { return i.k === 'video'; }), it = L.filter(function (i) { return i.s === Q.get('t'); })[0] || L[0];

  /* ---------- each video: fields, colours, how the words arrive, and where they sit ----------
     fields: [id, label used in Details.txt, sample, scene]. W = a word: text, font (n name, l label), size, height, first frame, spread, colours, gap, widest, motion */
  var U = function (t) { return String(t || '').toUpperCase(); };
  var two = function (W, t, c, z, size, st, mode, split) {
    var w = t.trim().split(/\s+/);
    if (split && t.length > 13 && w.length > 1) {
      var k = 1, best = 1e9; for (var i = 1; i < w.length; i++) { var d = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (d < best) { best = d; k = i; } }
      W(U(w.slice(0, k).join(' ')), 'n', size * .62, z + .15, st, 20, c, .10, 1.42, mode); W(U(w.slice(k).join(' ')), 'n', size * .62, z - .14, st + 10, 20, c, .10, 1.42, mode); return;
    }
    W(U(t), 'n', size, z, st, 24, c, .10, 1.42, mode);
  };
  var BAL = ['#DE3350', '#EE7A1E', '#1F8A58', '#2B6FD0', '#7A3CC0'], NV = '#1D2A6B';
  var VID = {
    oonjal: {
      scenes: ['Opening', 'The bride', 'The groom', 'The date', 'The venue', 'The last scene'],
      fields: [['opening_line', 'Opening small line', 'You are invited to our', 0], ['opening_title', 'Opening title', 'Engagement', 0], ['bride_name', 'Bride name', 'Yazhini', 1], ['bride_line', 'Bride family line', '', 1], ['groom_name', 'Groom name', 'Karthik', 2], ['groom_line', 'Groom family line', '', 2],
        ['date_title', 'Date title', 'The Ceremony', 3], ['day', 'Day', '20', 3], ['month_year', 'Month and year', 'January 2027', 3], ['time', 'Time', '9:00 AM onwards', 3], ['venue_title', 'Venue title', 'Venue', 4], ['venue_name', 'Venue name', 'Sri Mahal', 4], ['venue_place', 'Venue place', 'Race Course, Coimbatore', 4], ['closing_title', 'Closing title', 'Save the date', 5], ['closing_date', 'Closing date', '20 . 01 . 2027', 5]],
      thread: '255,214,150', draw: function (g, s, W) {
        var C = ['#F9DFB0'], G = ['#F1C579'], lab = function (t) { W(U(t), 'l', .105, 2.87, 46, 14, G, .22, 1.15, 'drop'); }, nm = function (t, z, k) { W(U(t), 'n', k || .40, z || 2.43, 52, 26, C, .10, 1.42, 'hang'); }, sm = function (t, z, st, k) { W(t, 'l', k || .088, z, st || 78, 16, G, .09, 1.3, 'drop'); };
        if (s === 0) { lab(g.opening_line); nm(g.opening_title, 2.46, .34); }
        if (s === 1) { lab('The bride'); nm(g.bride_name); sm(g.bride_line, 2.26); }
        if (s === 2) { lab('The groom'); nm(g.groom_name); sm(g.groom_line, 2.26); }
        if (s === 3) { lab(g.date_title); nm(g.day, 2.32, .50); W(U(g.month_year), 'n', .19, 2.02, 68, 16, C, .12, 1.3, 'drop'); sm(g.time, 1.83, 80, .11); }
        if (s === 4) { lab(g.venue_title); if (g.venue_name.length > 13 && /\S\s+\S/.test(g.venue_name.trim())) { two(W, g.venue_name, C, 2.42, .385, 52, 'hang', 1); sm(g.venue_place, 2.11); } else { nm(g.venue_name, 2.44, .34); sm(g.venue_place, 2.25, 78, .10); } }
        if (s === 5) { lab(g.closing_title); nm(g.bride_name + ' & ' + g.groom_name, 2.50, .34); sm(g.closing_date, 2.28, 80, .13); }
      }
    },
    vidiyal: {
      scenes: ['Opening', 'The bride', 'The groom', 'The date', 'The venue', 'The last scene'],
      fields: [['opening_line', 'Opening small line', 'With the blessings of our elders', 0], ['opening_title', 'Opening title', 'Our Wedding', 0], ['bride_name', 'Bride name', 'Yazhini', 1], ['bride_line', 'Bride family line', '', 1], ['groom_name', 'Groom name', 'Karthik', 2], ['groom_line', 'Groom family line', '', 2],
        ['date_title', 'Date title', 'Muhurtham', 3], ['day', 'Day', '20', 3], ['month_year', 'Month and year', 'January 2027', 3], ['time', 'Time', '6:00 AM to 7:30 AM', 3], ['venue_title', 'Venue title', 'Venue', 4], ['venue_name', 'Venue name', 'Sri Mahal', 4], ['venue_place', 'Venue place', 'Race Course, Coimbatore', 4], ['reception_line', 'Reception line', 'Reception: 19 January, 6:30 PM', 4], ['closing_title', 'Closing title', 'Come and bless us', 5], ['closing_date', 'Closing date', '20 . 01 . 2027', 5]],
      thread: '255,214,150', draw: function (g, s, W) {
        var C = ['#FFF4CC'], G = ['#FFE09A'], lab = function (t) { W(U(t), 'l', .105, 2.87, 44, 14, G, .22, 1.3, 'rise'); }, sm = function (t, z, st, k, c) { W(t, 'l', k || .095, z, st || 76, 14, c || G, .09, 1.45, 'rise'); };
        if (s === 0) { lab(g.opening_line); two(W, g.opening_title, C, 2.46, .34, 50, 'rise'); }
        if (s === 1 || s === 2) { var k = s === 1 ? 'bride' : 'groom'; W(U('The ' + k), 'l', .095, 2.73, 44, 14, G, .22, 1.0, 'rise'); W(U(g[k + '_name']), 'n', .34, 2.33, 50, 24, C, .10, 1.16, 'rise'); W(g[k + '_line'], 'l', .08, 2.19, 76, 14, G, .09, 1.15, 'rise'); }
        if (s === 3) { lab(g.date_title); two(W, g.day, C, 2.30, .52, 50, 'rise'); W(U(g.month_year), 'n', .19, 1.99, 66, 16, C, .12, 1.35, 'rise'); sm(g.time, 1.80, 78, .11); }
        if (s === 4) { var d = g.venue_name.length > 13 ? .06 : 0; lab(g.venue_title); two(W, g.venue_name, C, 2.56, .32, 50, 'rise', 1); sm(g.venue_place, 2.38 - d, 74, .10); sm(g.reception_line, 2.21 - d, 84, .085, C); }
        if (s === 5) { lab(g.closing_title); two(W, g.bride_name + ' & ' + g.groom_name, C, 2.50, .34, 50, 'rise'); sm(g.closing_date, 2.29, 80, .13); }
      }
    },
    vaanam: {
      scenes: ['Opening', 'The child', 'The age', 'The date', 'The venue', 'The last scene'], child: 1, bold: 1,
      fields: [['opening_title', 'Opening title', 'Birthday', 0], ['opening_line', 'Opening small line', 'You are invited!', 0], ['child_name', 'Child name', 'Nila', 1], ['age_line', 'Age line', 'is turning', 2], ['age', 'Age', '1', 2], ['date_title', 'Date title', 'Party time', 3], ['date', 'Date', '20 January 2027', 3], ['time', 'Time', '5:30 PM onwards', 3],
        ['venue_title', 'Venue title', 'Party place', 4], ['venue_name', 'Venue name', 'Sri Mahal', 4], ['venue_place', 'Venue place', 'Race Course, Coimbatore', 4], ['closing_title', 'Closing title', 'See you there', 5], ['parents_line', 'Parents line', 'With love, Amma and Appa', 5]],
      thread: '70,70,110', draw: function (g, s, W) {
        var N = [NV], lab = function (t, z, st) { W(U(t), 'l', .105, z, st, 14, N, .22, 1.3, 'rise'); }, sm = function (t, z, st, k) { W(t, 'l', k, z, st, 14, N, .09, 1.45, 'rise'); };
        if (s === 0) { lab(g.opening_line, 2.13, 44); two(W, g.opening_title, BAL, 2.30, .30, 40, 'balloon'); }
        if (s === 1) two(W, g.child_name, BAL, 2.20, .40, 36, 'balloon');
        if (s === 2) { lab(g.child_name + ' ' + g.age_line, 2.72, 20); W(g.age, 'n', 1.75, 1.0, 26, 10, ['#E98A12'], .06, 1.5, 'rise'); }
        if (s === 3) { lab(g.date_title, 2.80, 24); two(W, g.date, ['#D81F45'], 2.48, .34, 30, 'rise'); sm(g.time, 2.27, 54, .125); }
        if (s === 4) { lab(g.venue_title, 2.86, 24); two(W, g.venue_name, ['#7A3CC0'], 2.50, .34, 44, 'rise', 1); sm(g.venue_place, 2.18, 66, .11); }
        if (s === 5) { two(W, g.child_name, BAL, 2.22, .34, 36, 'balloon'); lab(g.closing_title, 2.06, 58); sm(g.parents_line, .22, 70, .10); }
      }
    },
    pudhumanai: {
      scenes: ['Opening', 'The pooja', 'The date', 'The address'],
      fields: [['family', 'Family name', 'The Raman Family', 0], ['opening_line', 'Opening small line', 'You are invited to our', 0], ['opening_title', 'Opening title', 'House Warming', 0], ['pot_title', 'Pooja title', 'Pooja and milk boiling', 1], ['pot_time', 'Pooja time', '6:00 AM', 1], ['pot_line', 'Pooja line', 'With the blessings of our elders', 1],
        ['date_title', 'Date title', 'Save the date', 2], ['day', 'Day', '20', 2], ['month_year', 'Month and year', 'January 2027', 2], ['lunch', 'Lunch line', 'Lunch from 12:00 noon', 2], ['venue_title', 'Venue title', 'Our new home', 3], ['venue_name', 'Address line 1', '12, Temple Street', 3], ['venue_place', 'Address line 2', 'Race Course, Coimbatore', 3]],
      thread: '140,60,30', draw: function (g, s, W) {
        var C = ['#7C1622'], G = ['#8E3317'], lab = function (t, z) { W(U(t), 'l', .105, z || 2.90, 44, 14, G, .20, 1.06, 'rise'); }, sm = function (t, z, st, k) { W(t, 'l', k, z, st || 76, 14, G, .09, 1.45, 'rise'); };
        if (s === 0) { lab(g.opening_line); two(W, g.opening_title, C, 2.50, .34, 50, 'hang'); sm(g.family, 2.30, 76, .11); }
        if (s === 1) { lab(g.pot_title); two(W, g.pot_time, C, 2.44, .38, 50, 'hang'); sm(g.pot_line, 2.25, 76, .10); }
        if (s === 2) { lab(g.date_title, 2.87); two(W, g.day, C, 2.32, .50, 50, 'hang'); W(U(g.month_year), 'n', .19, 2.02, 68, 16, C, .12, 1.35, 'rise'); sm(g.lunch, 1.84, 80, .088); }
        if (s === 3) { lab(g.venue_title); two(W, g.venue_name, C, 2.46, .32, 50, 'hang'); sm(g.venue_place, 2.27, 76, .11); }
      }
    }
  }, D = VID[it.s];

  /* ---------- state ---------- */
  var data = {}, child = 'girl', sample = {}; D.fields.forEach(function (f) { sample[f[0]] = f[2]; });
  function take(o) { o = o || {}; D.fields.forEach(function (f) { data[f[0]] = typeof o[f[0]] === 'string' ? o[f[0]].slice(0, 60) : f[2]; }); child = o.child === 'boy' ? 'boy' : 'girl'; }
  take(V.store.get('video:' + it.s));
  var file = function () { return 'assets/video/' + it.s + (D.child ? '-' + child : '') + '.mp4'; };

  /* ---------- drawing ---------- */
  var ZT = 3.30, Y = -.42, W0 = 720, H0 = 1280, PX = 200, cv, cx, meas = document.createElement('canvas').getContext('2d'), scenes = [], starts = [], words = [], CAP = { n: .6295, l: .5584 }, UNIT = {};
  var FONT = { n: '"Vz Name","Arima Tamil","Noto Serif Tamil",serif', l: '"Vz Label","Catamaran Tamil",sans-serif' }, KERN = { YA: 1, AY: 1, TA: 1, AT: 1, VA: 1, AV: 1, WA: 1, AW: 1, LT: 1, LY: 1, LV: 1, PA: 1, FA: 1 };
  var seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter('ta', { granularity: 'grapheme' }) : null;
  function chars(t) { return seg ? Array.from(seg.segment(t), function (x) { return x.segment; }) : Array.from(t); }
  function build() { // lay out every scene once. Runs again only when a word changes
    words = D.scenes.map(function (_, s) {
      var out = [], shift = (scenes[s] || {}).shift || 0;
      D.draw(data, s, function (txt, f, size, z, start, span, cols, gap, maxw, mode) {
        txt = String(txt || '').trim(); if (!txt) return; var gl = [], x = 0, pv = '', u = UNIT[f] * size; meas.font = PX + 'px ' + FONT[f];
        chars(txt).forEach(function (ch) {
          if (/^\s$/.test(ch)) { x += size * .34; pv = ''; return; }
          if (KERN[pv + ch]) x -= size * .11; var m = meas.measureText(ch), x0 = -m.actualBoundingBoxLeft * u, x1 = m.actualBoundingBoxRight * u;
          gl.push({ ch: ch, f: f, ox: x - x0, x0: x0, x1: x1, top: m.actualBoundingBoxAscent * u, c: cols[gl.length % cols.length] }); x += x1 - x0 + size * gap; pv = ch;
        });
        if (!gl.length) return; var w = x - size * gap, k = Math.min(1, maxw / Math.max(w, .001)), step = Math.min(mode === 'hang' ? 4 : 1.2, span / gl.length);
        gl.forEach(function (g, i) { g.i = i; g.k = k; g.u = u * k; g.cx = (g.ox + (g.x0 + g.x1) / 2 - w / 2) * k + shift; g.L = ZT - z; g.mid = (g.x0 + g.x1) / 2 * k; g.top *= k; g.f0 = start + i * step; g.mode = mode; out.push(g); });
      });
      return out;
    });
  }
  function view(c) { var S = H0 * 63.8232 / 36; return function (x, y, z) { x -= c[3]; y -= c[7]; z -= c[11]; var a = c[0] * x + c[4] * y + c[8] * z, b = c[1] * x + c[5] * y + c[9] * z, d = -(c[2] * x + c[6] * y + c[10] * z); return d < .05 ? null : [W0 / 2 + S * a / d, H0 / 2 - S * b / d, S / d]; }; }
  function paint(ctx, t, scale, mark) {
    var f = Math.max(0, Math.round(t * FPS)), s = starts.length - 1; while (s > 0 && f < starts[s]) s--; var S = scenes[s]; if (!S) return s;
    var n = Math.min(S.n, f - starts[s] + 1), P = view(S.cam[n - 1]), A = 1, e = Math.exp, sin = Math.sin, cos = Math.cos; if (s < scenes.length - 1) A = Math.max(0, Math.min(1, (S.n - n) / 7));
    ctx.setTransform(1, 0, 0, 1, 0, 0); if (!mark || mark !== 'keep') ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height); ctx.globalAlpha = A; ctx.textBaseline = 'alphabetic';
    words[s].forEach(function (g) {
      var q = (n - g.f0) / FPS, dz = 0, a = 0, dx = 0, sc = 1, i = g.i; if (q < 0) return;
      if (g.mode === 'rise') { var u = Math.min(1, q / .55), E = 1 - Math.pow(1 - u, 3); sc = E * (1 + .18 * sin(Math.PI * u)); dz = -.28 * (1 - E) + .006 * sin(n * .07 + i * .7); if (sc < .01) return; }
      else if (g.mode === 'balloon') { dz = -5.2 * e(-3.1 * q) * cos(2.2 * q) + .022 * sin(n * .085 + i * 1.3); a = .01 * sin(n * .07 + i * 1.1); dx = .003 * sin(n * .05 + i); }
      else if (g.mode === 'hang') { dz = Math.max(2 * e(-6.5 * q) * cos(8.5 * q), -.1); a = .11 * e(-1.5 * q) * sin(6.3 * q) * (i % 2 ? 1 : -1) + .012 * sin(n * .08 + i * .8); }
      else dz = Math.max(2 * e(-6.5 * q) * cos(8.5 * q), -.03);
      var ca = cos(a), sa = sin(a), X = function (lx, lz, y) { return P(g.cx + dx + lx * ca + lz * sa, Y + (y || 0), ZT + dz - lx * sa + lz * ca); };
      if (g.mode === 'hang') { var p1 = X(0, -.26), p2 = X(0, -g.L + g.top); if (p1 && p2 && p2[1] > p1[1]) { ctx.setTransform(scale, 0, 0, scale, 0, 0); var gr = ctx.createLinearGradient(0, p1[1], 0, p1[1] + 60); gr.addColorStop(0, 'rgba(' + D.thread + ',0)'); gr.addColorStop(1, 'rgba(' + D.thread + ',.75)'); ctx.strokeStyle = gr; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); } }
      if (g.mode === 'balloon') balloon(ctx, scale, X(0, -g.L + g.top + .36 + (i % 2 ? .2 : 0), .1), X(0, -g.L + g.top * .9), g.c);
      var lx = -g.mid * sc, lz = -g.L + (g.mode === 'rise' ? g.top * .5 * (1 - sc) : 0), o = X(lx, lz), r = X(lx + .2, lz), d = X(lx, lz + .2); if (!o || !r || !d) return; var k = g.u * sc / .2 * scale;
      ctx.setTransform((r[0] - o[0]) * k, (r[1] - o[1]) * k, (o[0] - d[0]) * k, (o[1] - d[1]) * k, o[0] * scale, o[1] * scale); ctx.font = PX + 'px ' + FONT[g.f]; ctx.fillStyle = g.c;
      if (D.bold) { ctx.strokeStyle = g.c; ctx.lineWidth = g.f === 'n' ? 9 : 7; ctx.lineJoin = 'round'; ctx.strokeText(g.ch, 0, 0); } ctx.fillText(g.ch, 0, 0);
    });
    ctx.globalAlpha = 1; ctx.setTransform(scale, 0, 0, scale, 0, 0);
    if (mark === true) { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.24)'; ctx.strokeStyle = 'rgba(40,6,12,.2)'; ctx.lineWidth = 1; ctx.textAlign = 'center'; ctx.font = '400 44px Flaviotte,Georgia,serif'; ctx.rotate(-.45); for (var y = 100, l = 0; y < 1700; y += 210, l++) for (var x = -500 + (l % 2) * 170; x < 900; x += 340) { ctx.strokeText('VIZHA', x, y); ctx.fillText('VIZHA', x, y); } ctx.restore(); }
    return s;
  }
  function balloon(ctx, k, p, l, c) {
    if (!p || !l) return; var r = .115 * p[2] * .93; ctx.setTransform(k, 0, 0, k, 0, 0); ctx.strokeStyle = 'rgba(' + D.thread + ',.6)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(p[0], p[1] + r * 1.3); ctx.lineTo(l[0], l[1]); ctx.stroke();
    ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(p[0], p[1] + r * 1.16); ctx.lineTo(p[0] - r * .15, p[1] + r * 1.4); ctx.lineTo(p[0] + r * .15, p[1] + r * 1.4); ctx.fill();
    ctx.beginPath(); ctx.moveTo(p[0], p[1] - r * 1.12); ctx.bezierCurveTo(p[0] + r * 1.28, p[1] - r * 1.12, p[0] + r * 1.12, p[1] + r * .5, p[0], p[1] + r * 1.22); ctx.bezierCurveTo(p[0] - r * 1.12, p[1] + r * .5, p[0] - r * 1.28, p[1] - r * 1.12, p[0], p[1] - r * 1.12); ctx.fill();
    var g = ctx.createRadialGradient(p[0] - r * .35, p[1] - r * .5, r * .05, p[0], p[1], r * 1.3); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(.35, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(20,0,40,.3)'); ctx.fillStyle = g; ctx.fill();
  }

  /* ---------- page ---------- */
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }, PR = V.rs(V.price.video);
  document.title = V.name(it) + ', video invitation | Vizha';
  function form() {
    var h = '<p class="label">Video invitation</p><h1>' + V.name(it) + '</h1><p class="hint">' + it.d + '</p><p class="pr1"><b>' + PR + '</b><s aria-label="regular price">' + V.rs(V.regular.video) + '</s>' + (V.off(it) ? '<span class="ofb">' + V.offerName + ': ' + V.off(it) + '% off</span>' : '') + '</p><div id="team"></div>';
    D.scenes.forEach(function (n, s) {
      var F = D.fields.filter(function (f) { return f[3] === s; }); h += '<h2 class="g"><span>' + n + '</span><button type="button" data-go="' + s + '">Show this scene</button></h2>';
      if (D.child && s === 1) h += '<div class="seg" role="group" aria-label="Picture"><button type="button" data-ch="girl" aria-pressed="' + (child === 'girl') + '">Girl</button><button type="button" data-ch="boy" aria-pressed="' + (child === 'boy') + '">Boy</button></div>';
      h += F.map(function (f) { return '<div class="f"><label class="fl" for="v-' + f[0] + '">' + f[1] + (f[2] ? '' : ' <small>(optional)</small>') + '</label><input id="v-' + f[0] + '" data-f="' + f[0] + '" data-s="' + s + '" maxlength="' + (f[0] === 'day' || f[0] === 'age' ? 3 : 40) + '" autocomplete="off" value="' + esc(data[f[0]]) + '"' + (f[2] ? ' placeholder="' + esc(f[2]) + '"' : '') + '></div>'; }).join('');
    });
    h += '<div class="ord"><h2 class="vh">Order</h2>' + V.phoneField('v-wa') + '<button class="btn wide" type="button" id="go">Order on WhatsApp, ' + PR + '</button><p class="hint" style="margin-top:14px">We check the words with you, take the payment and send the full HD video without the Vizha marks. The pictures stay as you see them. For your own photo or face in the video, ask us on WhatsApp.</p></div>';
    $('#form').innerHTML = h;
  }
  form();
  $('#vp').innerHTML = '<div class="scn" id="scn"><video id="vid" playsinline muted loop preload="auto" poster="assets/video/' + it.s + '.webp" disablepictureinpicture controlslist="nodownload"></video><canvas id="cv" width="' + W0 + '" height="' + H0 + '" aria-hidden="true"></canvas><button class="pl" type="button" id="pl" aria-label="Play the video"><i><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg></i></button></div><div class="vc"><button class="snd" type="button" id="snd" aria-pressed="false" aria-label="Turn sound on" title="Sound"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path class="off" d="M17 9l5 6M22 9l-5 6"/><path class="on" d="M16.5 8.5a5 5 0 010 7M19.5 6a8.5 8.5 0 010 12"/></svg></button><input type="range" id="bar" min="0" max="31" step="0.04" value="0" aria-label="Place in the video"></div>';
  $('#oth').innerHTML = '<div class="in"><h2>Other videos</h2><div class="og">' + L.filter(function (i) { return i !== it; }).map(function (i) { return '<a href="' + V.href(i) + '"><img src="' + V.big(i) + '" alt="" loading="lazy"><b>' + V.name(i) + '</b><span>' + V.line(i) + '</span></a>'; }).join('') + '</div></div>';
  var vid = $('#vid'), scn = $('#scn'), bar = $('#bar'); cv = $('#cv'); cx = cv.getContext('2d'); V.guard($('#vp'));
  function show(t) { paint(cx, t === undefined ? vid.currentTime : t, 1, true); if (document.activeElement !== bar || !vid.paused) bar.value = vid.currentTime; }
  var want = 0; // where to go once a newly chosen video has loaded
  function seekTo(t) { want = t; if (vid.readyState) vid.currentTime = t; }
  vid.addEventListener('loadedmetadata', function () { bar.max = vid.duration; if (want) vid.currentTime = want; });
  function load() { want = vid.readyState ? vid.currentTime : want; vid.src = file(); }
  (function tick() { if (vid.requestVideoFrameCallback) vid.requestVideoFrameCallback(function (_, m) { show(m.mediaTime); tick(); }); else requestAnimationFrame(function () { show(); tick(); }); })();
  function state() { scn.classList.toggle('on', !vid.paused); if (!vid.paused) scn.classList.add('was'); $('#pl').setAttribute('aria-label', vid.paused ? 'Play the video' : 'Pause the video'); }
  ['play', 'pause'].forEach(function (n) { vid.addEventListener(n, state); }); vid.addEventListener('seeked', function () { show(); });
  function still(s) { scn.classList.add('was'); vid.pause(); var S = scenes[s]; if (S) seekTo((starts[s] + S.n - 14) / FPS); }
  Promise.all([new FontFace('Vz Name', 'url(assets/video/name.woff2)').load(), new FontFace('Vz Label', 'url(assets/video/label.woff2)').load(), document.fonts.load('40px "Arima Tamil"', 'அ'), document.fonts.load('40px "Catamaran Tamil"', 'அ'), document.fonts.load('40px Flaviotte'), fetch('assets/video/' + it.s + '.json').then(function (r) { return r.json(); })]).then(function (r) {
    document.fonts.add(r[0]); document.fonts.add(r[1]); scenes = r[5]; var n = 0; scenes.forEach(function (s) { starts.push(n); n += s.n; });
    ['n', 'l'].forEach(function (f) { meas.font = PX + 'px ' + FONT[f]; UNIT[f] = CAP[f] / meas.measureText('H').actualBoundingBoxAscent; }); build(); load(); show();
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches) vid.play().catch(function () {}); state(); V.videoReady = true;
  });
  function save() { var o = Object.assign({}, data); if (D.child) o.child = child; V.store.set('video:' + it.s, o); V.touch('video', it.s); return o; }
  function toast(t) { var e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('on'); }, 2800); }
  function onsaid(e) { var k = e.target.dataset.f; if (!k) return; data[k] = e.target.value; build(); save(); still(+e.target.dataset.s); show(); }
  $('#form').addEventListener('input', onsaid);
  $('#form').addEventListener('focusin', function (e) { if (e.target.matches('input,textarea')) $('main.vd').classList.add('typing'); });
  $('#form').addEventListener('focusout', function () { $('main.vd').classList.remove('typing'); });
  $('#form').addEventListener('focusin', function (e) { if (e.target.dataset.s) still(+e.target.dataset.s); });
  $('#pl').onclick = function () { vid.paused ? vid.play() : vid.pause(); };
  $('#snd').onclick = function () { vid.muted = !vid.muted; this.setAttribute('aria-label', vid.muted ? 'Turn sound on' : 'Turn sound off'); this.setAttribute('aria-pressed', !vid.muted); if (!vid.muted) vid.play(); };
  bar.oninput = function () { seekTo(+bar.value); };

  /* what the Mac tool reads. The labels must stay the same as in Details.txt */
  function details() { return '# VIZHA VIDEO: ' + V.name(it) + '. Save this as Details.txt in the video’s folder, then double-click "Make video.command"\n\n' + (D.child ? 'Child = ' + child + '\n' : '') + D.fields.map(function (f) { return f[1] + ' = ' + data[f[0]]; }).join('\n') + '\n'; }
  $('#form').addEventListener('click', async function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.go) { still(+b.dataset.go); if (innerWidth <= 960) return; }
    if (b.dataset.ch) { child = b.dataset.ch; save(); [].forEach.call(document.querySelectorAll('[data-ch]'), function (x) { x.setAttribute('aria-pressed', x === b); }); load(); still(1); }
    if (b.id === 'go') {
      var n = V.needPhone('v-wa'); if (!n) return; var w = window.open('', '_blank'), o = save(), link = location.href.replace(/[?#].*/, '') + '?t=' + it.s + '#d=' + await V.pack(o);
      var same = D.fields.filter(function (f) { return f[2] && data[f[0]] === f[2] && /^(bride_name|groom_name|child_name|family|age|day|date|month_year|time|pot_time|lunch|reception_line|venue_name|venue_place|closing_date)$/.test(f[0]); }).map(function (f) { return f[1]; });
      var u = V.wa('Hi Vizha! I want to order this video invitation.\n\nDesign: ' + V.name(it) + '\nPrice: ' + PR + '\n\n' + (D.child ? 'Picture: ' + child + '\n' : '') + D.fields.filter(function (f) { return data[f[0]]; }).map(function (f) { return f[1] + ': ' + data[f[0]]; }).join('\n') + (same.length ? '\n\nStill the sample words, please check: ' + same.join(', ') : '') + '\n\nMy WhatsApp: ' + V.phoneShow(n) + '\n\nFor the Vizha team: ' + link);
      if (w) { w.opener = null; w.location = u; } else location.href = u;
    }
    if (b.id === 't-file') { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([details()], { type: 'text/plain' })); a.download = 'Details.txt'; a.click(); toast('Details.txt downloaded'); }
    if (b.id === 't-rec') record(b, true); if (b.id === 't-mute') record(b, false);
  });

  /* ---------- for the team ---------- */
  var js = function (u) { return new Promise(function (ok, no) { var e = document.createElement('script'); e.src = u; e.onload = ok; e.onerror = no; document.head.appendChild(e); }); };
  async function record(b, music) { // saves it without marks, frame by frame. Works for Tamil too
    var all = [].slice.call(document.querySelectorAll('.team button')), was = b.textContent, n = -1; all.forEach(function (x) { x.disabled = true; }); vid.pause(); b.textContent = 'Saving';
    try {
      if (!V.saveVideo) { await js('assets/shop/mp4-muxer.js'); await js('assets/shop/video-save.js'); }
      var out = await V.saveVideo({ src: file(), w: 1080, h: 1920, fps: FPS, music: music, paint: function (g, t) { paint(g, t, 1.5, 'keep'); }, step: function (x) { x = Math.floor(x * 100); if (x !== n) { n = x; b.textContent = 'Saving, ' + x + '%'; } } });
      var a = document.createElement('a'); a.href = URL.createObjectURL(out); a.download = (data.bride_name ? data.bride_name + ' and ' + data.groom_name : data.child_name || data.family).replace(/[\/\\:]/g, ' ') + (music ? '' : ' (no music)') + '.mp4'; a.click(); toast('Video saved');
    } catch (e) { console.error('Save failed:', e); toast(e.message === 'old' ? 'Use the newest Chrome on a computer for this.' : 'That did not save. Reload the page and try again.'); }
    all.forEach(function (x) { x.disabled = false; }); b.textContent = was;
  }
  (async function () {
    var m = /^#d=(.+)/.exec(location.hash), ok = await V.isTeam(); if (m) try { take(await V.unpack(m[1])); form(); build(); load(); history.replaceState(null, '', location.pathname + location.search); } catch (e) { m = null; }
    if (m || ok) $('#team').innerHTML = '<div class="team"><h2>For the Vizha team</h2><p class="hint">Save Details.txt into the video’s folder on your Mac and double-click Make video. That gives the best quality, in English.' + (ok ? ' For Tamil, or when you are in a hurry, save the video here. Keep this tab open until it finishes.' : ' To save videos from this page too, set up your key on the <a href="team.html">team page</a>.') + '</p><div class="acts2"><button class="btn two sm" type="button" id="t-file">Download Details.txt</button>' + (ok ? '<button class="btn two sm" type="button" id="t-rec">Save the video here</button><button class="btn two sm" type="button" id="t-mute">Save without music</button>' : '') + '</div></div>';
  })();
  V.videoTest = { paint: paint, still: still, vid: vid };
})();
