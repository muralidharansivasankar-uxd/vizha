/* Words that sit on things inside the video: a calendar page, a stone floor, a name board.
   Blender saves where each "board" is in every frame (assets/video/<name>.json). Here each letter is laid on its board
   and seen through the same camera, so it moves, tilts and bends with it. Used by video.js for videos with boards: 1. */
(function () {
  var V = window.VZ, FPS = 25, W0 = 720, H0 = 1280, PX = 200, meas = document.createElement('canvas').getContext('2d');
  var seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter('ta', { granularity: 'grapheme' }) : null;
  function chars(t) { var L = seg ? Array.from(seg.segment(t), function (x) { return x.segment; }) : Array.from(t), o = []; L.forEach(function (c) { if (/^ஷ/.test(c) && /க்$/.test(o[o.length - 1] || '')) o[o.length - 1] += c; else o.push(c); }); return o; } // க்ஷ is one letter shape
  var clamp = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; }, ease = function (x) { x = clamp(x); return 1 - Math.pow(1 - x, 3); }, soft = function (x) { x = clamp(x); return x * x * (3 - 2 * x); };

  /* letters made of flowers: the letter is filled with points, the middle of each stroke first, and a flower lands on each */
  var ROW = { mari: [0, 1, 2, 3, 20, 22], mariY: [4, 5, 6, 7, 21, 23], rose: [8, 11, 12, 13, 17, 18] }, PTS = {};
  function points(ch, font, d) {
    var k = ch + '|' + font + '|' + Math.round(d); if (PTS[k]) return PTS[k]; var c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }), P = 60; x.font = PX + 'px ' + font; var w = Math.ceil(x.measureText(ch).width) + P * 2, h = PX * 1.7 | 0, B = PX * 1.15 | 0; c.width = w; c.height = h;
    x.font = PX + 'px ' + font; x.lineJoin = 'round'; x.fillText(ch, P, B); x.lineWidth = 3; x.strokeText(ch, P, B); var a = x.getImageData(0, 0, w, h).data, D = new Float32Array(w * h), i, j, v, L = [], out = [], q = d * .68;
    for (j = 1; j < h; j++) for (i = 1; i < w - 1; i++) { v = j * w + i; D[v] = a[v * 4 + 3] > 120 ? Math.min(D[v - 1] + 1, D[v - w] + 1, D[v - w - 1] + 1.4, D[v - w + 1] + 1.4) : 0; }
    for (j = h - 2; j >= 0; j--) for (i = w - 2; i > 0; i--) { v = j * w + i; if (D[v]) { D[v] = Math.min(D[v], D[v + 1] + 1, D[v + w] + 1, D[v + w + 1] + 1.4, D[v + w - 1] + 1.4); } }
    for (j = 1; j < h - 1; j++) for (i = 1; i < w - 1; i++) { v = j * w + i; if (D[v] > 1.5 && D[v] >= D[v - 1] && D[v] >= D[v + 1] && D[v] >= D[v - w] - .5 && D[v] >= D[v + w] - .5 || D[v] > d * .62) L.push([i, j, D[v]]); }
    L.sort(function (m, n) { return m[1] - n[1] || m[0] - n[0]; }); // top to bottom, so a stroke gets an even row
    var seen = L.slice(); var last = seen[0]; while (last) { out.push(last); var best = null, bd = 1e9; seen = seen.filter(function (p) { var e = Math.hypot(p[0] - last[0], p[1] - last[1]); return e >= q; }); seen.forEach(function (p) { var e = Math.hypot(p[0] - last[0], p[1] - last[1]) - p[2] * .2; if (e < bd) { bd = e; best = p; } }); last = best; }
    return (PTS[k] = out.map(function (p) { return [p[0] - P, p[1] - B]; }));
  }
  var grain = null; function powder(ctx) { // rice flour: white with specks missing
    if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 128; var g = grain.getContext('2d'), I = g.createImageData(128, 128), s = 7; for (var i = 0; i < 16384; i++) { s = (s * 16807) % 2147483647; var v = s / 2147483647; I.data[i * 4] = 250; I.data[i * 4 + 1] = 244; I.data[i * 4 + 2] = 230; I.data[i * 4 + 3] = v < .12 ? 90 : 215 + v * 40; } g.putImageData(I, 0, 0); }
    return ctx.createPattern(grain, 'repeat');
  }
  var SAT = {}; function satin(ctx, c, z) { // silk embroidery: close slanting stitches, light on one side of each thread
    if (!SAT[c]) { var q = { gold: ['#A8701F', '#DDA23C', '#FFE08C'], cream: ['#C9B58F', '#EBDCB8', '#FFF9E6'], pink: ['#A01C50', '#DE3A72', '#FF93B6'] }[c], n = 10, C = SAT[c] = document.createElement('canvas'); C.width = C.height = n * 4; var g = C.getContext('2d'); g.fillStyle = q[1]; g.fillRect(0, 0, 99, 99); for (var i = -4; i < 9; i++) { g.lineWidth = 2; g.strokeStyle = q[0]; g.beginPath(); g.moveTo(i * n, 0); g.lineTo(i * n + 40, 40); g.stroke(); g.lineWidth = 2.6; g.strokeStyle = q[2]; g.beginPath(); g.moveTo(i * n + 4.4, 0); g.lineTo(i * n + 44.4, 40); g.stroke(); } }
    var p = ctx.createPattern(SAT[c], 'repeat'); if (p.setTransform && window.DOMMatrix) p.setTransform(new DOMMatrix().scale(Math.min(.8, .082 / z))); return p; // stitches stay the same size on big and small letters
  }
  /* letters made of little lamps: the same points as the flower letters, each one a clay lamp with its own flame */
  var LAMP = {}; function lamp(star) { if (LAMP[star]) return LAMP[star]; var c = LAMP[star] = document.createElement('canvas'), g; c.width = c.height = 128; var x = c.getContext('2d');
    g = x.createRadialGradient(64, 60, 2, 64, 62, 62); (star ? [[0, 'rgba(255,214,130,.85)'], [.22, 'rgba(255,170,70,.34)'], [.6, 'rgba(255,130,40,.07)'], [1, 'rgba(255,120,30,0)']] : [[0, 'rgba(255,176,70,.95)'], [.25, 'rgba(255,128,30,.46)'], [.6, 'rgba(230,84,12,.13)'], [1, 'rgba(200,60,0,0)']]).forEach(function (q) { g.addColorStop(q[0], q[1]); }); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    if (star) { x.fillStyle = '#FFF6DC'; x.beginPath(); x.arc(64, 62, 13, 0, 7); x.fill(); return c; }
    x.fillStyle = '#5E2410'; x.beginPath(); x.ellipse(64, 80, 25, 11, 0, 0, 7); x.fill(); x.fillStyle = '#E07A2C'; x.beginPath(); x.ellipse(64, 77, 21, 7.5, 0, 0, 7); x.fill();
    x.fillStyle = '#FFC23E'; x.beginPath(); x.moveTo(64, 24); x.bezierCurveTo(83, 50, 82, 76, 64, 78); x.bezierCurveTo(46, 76, 45, 50, 64, 24); x.fill(); x.fillStyle = '#FFFBE6'; x.beginPath(); x.moveTo(64, 38); x.bezierCurveTo(75, 56, 74, 73, 64, 74); x.bezierCurveTo(54, 73, 53, 56, 64, 38); x.fill(); return c; }
  var FL = null; V.flowers = function () { return FL || (FL = new Promise(function (ok) { var i = new Image(); i.onload = function () { V.flowers.im = i; ok(); }; i.onerror = ok; i.src = 'assets/video/flowers.webp'; })); };

  V.boards = function (D, J, FONT) {
    var n = J.cam.length, S = H0 / 2 / Math.tan(J.fov * Math.PI / 360), items = [], H = (D.page || {}).h || 1, PW = (D.page || {}).w || 1, UNIT = {}, tex = {}, SPR = {};
    Object.keys(J.b).forEach(function (k) { var b = J.b[k]; for (var i = 1; i < b.length; i++) if (b[i] === 0) b[i] = b[i - 1]; }); // 0 = same as the frame before, 1 = not in the picture
    Object.keys(FONT).forEach(function (f) { meas.font = PX + 'px ' + FONT[f]; UNIT[f] = 1 / meas.measureText('H').actualBoundingBoxAscent; });
    function at(k, f) { var b = J.b[k], v = b && b[Math.min(f, b.length) - 1]; return v === 1 || !v ? null : v; }
    function eye(f) { var c = J.cam[Math.min(n, Math.max(1, f)) - 1]; return function (x, y, z) { x -= c[3]; y -= c[7]; z -= c[11]; var a = c[0] * x + c[4] * y + c[8] * z, b = c[1] * x + c[5] * y + c[9] * z, d = -(c[2] * x + c[6] * y + c[10] * z); return d < .02 ? null : [W0 / 2 + S * a / d, H0 / 2 - S * b / d, d]; }; }
    /* a point on a board: x to the right of its top middle, s down its length. A page with a curl bends outward as s grows */
    function on(b, P) {
      var nx = -(b[7] * b[5] - b[8] * b[4]), ny = -(b[8] * b[3] - b[6] * b[5]), nz = -(b[6] * b[4] - b[7] * b[3]), cu = b[9] || 0, N = 48, C = [0], O = [0], h = H / N, i, a;
      if (cu) for (i = 1; i <= N; i++) { a = (i - .5) * h; a = a * a / (H * H) * cu; C[i] = C[i - 1] + Math.cos(a) * h; O[i] = O[i - 1] + Math.sin(a) * h; }
      var g = function (x, s, up) { var c = s, o = up || 0; if (cu && s > 0) { var q = Math.min(N - .001, s / h), j = Math.floor(q), t = q - j; c = C[j] + (C[j + 1] - C[j]) * t; o += O[j] + (O[j + 1] - O[j]) * t; } return P(b[0] + b[3] * x - b[6] * c + nx * o, b[1] + b[4] * x - b[7] * c + ny * o, b[2] + b[5] * x - b[8] * c + nz * o); };
      return g;
    }
    /* W(board, words, {f font, z height of a capital, x, y, a 'c'|'l'|'r', c colour, t first frame, t1 last frame, m how it arrives, w widest, sp letter gap, span frames from first to last letter}) */
    function build(data) {
      items = [];
      D.words(data, function (b, t, o) {
        t = String(t || '').trim(); if (!t) return 0; if (/[\u0B80-\u0BFF]/.test(t)) o = Object.assign({}, o, { z: o.z * .80, y: o.y - o.z * .10, d: o.d && o.d * .58, sp: (o.sp || 0) * .5 }); /* Tamil letters reach lower and have finer strokes */ var f = o.f || 'n', u = UNIT[f] * o.z, gl = [], cs = chars(t), x = 0; meas.font = PX + 'px ' + FONT[f];
        cs.forEach(function (ch, i) { var pair = i ? meas.measureText(cs[i - 1] + ch).width - meas.measureText(cs[i - 1]).width - meas.measureText(ch).width : 0; x += pair * u; var w = meas.measureText(ch).width * u; if (!/^\s$/.test(ch)) gl.push({ ch: ch, x: x, w: w }); x += w + (o.sp || 0) * o.z; });
        x -= (o.sp || 0) * o.z; var k = Math.min(1, (o.w || 9) / x), L = o.a === 'l' ? 0 : o.a === 'r' ? -x * k : -x * k / 2, step = gl.length > 1 ? Math.min(o.step || 3, (o.span || 18) / gl.length) : 0;
        gl.forEach(function (g, i) { items.push({ k: 'g', b: b, ch: g.ch, f: f, x: (o.x || 0) + L + g.x * k, y: o.y, w: g.w * k, u: u * k, z: o.z * k, c: o.c, t: o.at ? o.at((o.x || 0) + L + (g.x + g.w / 2) * k) : (o.t || 1) + i * step, t1: o.out ? o.out((o.x || 0) + L + (g.x + g.w / 2) * k) : o.t1 || 1e9, m: o.m || 'ink', i: i, o: o }); });
        return x * k;
      }, function (b, draw, o) { items.push(Object.assign({ k: 'd', b: b, draw: draw, t: 1, t1: 1e9 }, o)); });
      return [items];
    }
    function hideUnder(ctx, g, sc) { // keeps words out of the area covered by a flying page. Strip by strip, because the page folds over itself
      var w = PW / 2, N = 10, A = g(-w, 0), B = g(w, 0);
      for (var i = 1; i <= N; i++) { var c = g(-w, H * i / N), d = g(w, H * i / N); if (A && B && c && d) { ctx.beginPath(); ctx.rect(-9999, -9999, 29999, 29999); var ox = (A[0] - c[0]) * .12, oy = (A[1] - c[1]) * .12; ctx.moveTo((A[0] + ox) * sc, (A[1] + oy) * sc); ctx.lineTo((B[0] + ox) * sc, (B[1] + oy) * sc); ctx.lineTo(d[0] * sc, d[1] * sc); ctx.lineTo(c[0] * sc, c[1] * sc); ctx.closePath(); ctx.clip('evenodd'); } A = c; B = d; }
    }
    function paint(ctx, t, sc, mark) {
      var f = Math.min(n, Math.max(1, Math.round(t * FPS) + 1)), P = eye(f), G = {}, tear = J.tear, last = null; ctx.setTransform(1, 0, 0, 1, 0, 0); if (mark !== 'keep') ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.lineJoin = 'round';
      var off = null, inked = false, top = tear ? tear.filter(function (x) { return f >= x; }).length : 0, clip = false;
      if (D.plateIm) { off = D.offC || (D.offC = document.createElement('canvas')); if (off.width !== ctx.canvas.width) { off.width = ctx.canvas.width; off.height = ctx.canvas.height; } else { var oc = off.getContext('2d'); oc.setTransform(1, 0, 0, 1, 0, 0); oc.globalAlpha = 1; oc.clearRect(0, 0, off.width, off.height); } }
      items.forEach(function (e) {
        if (f < e.t || f > e.t1) return; var bn = e.b, pg = tear && /^p\d+$/.test(bn) ? +bn.slice(1) : -1; if (pg > top) return;
        if (!(bn in G)) { var b = at(bn, f); G[bn] = b ? on(b, P) : null; } var g = G[bn]; if (!g) return;
        if (bn !== last) {
          if (clip) { ctx.restore(); clip = false; } last = bn;
          if (D.slot && D.slot.b === bn) { var sl = P(0, D.slot.y, D.slot.z); ctx.save(); clip = true; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(-9, sl[1] * sc, 9999, 9999); ctx.clip(); } // paper still inside the machine
          if (pg > 0) { ctx.save(); clip = true; for (var j = 0; j < pg; j++) { var q = at('p' + j, f); if (!q) continue; ctx.setTransform(1, 0, 0, 1, 0, 0); hideUnder(ctx, on(q, P), sc); } }
        }
        var A = e.t1 < 1e8 ? clamp((e.t1 - f) / 8) : 1; if (pg >= 0 && pg < top) A *= clamp(1 - (f - tear[pg] - 4) / 8); if (A <= 0) return;
        if (e.k === 'd') { ctx.save(); ctx.globalAlpha = A; ctx.setTransform(sc, 0, 0, sc, 0, 0); e.draw(ctx, g, (f - e.t) / FPS, f, sc); ctx.restore(); return; }
        var q2 = (f - e.t) / FPS, s = 1, dy = 0, al = 1, lift = 0;
        if (e.m === 'rise') { var E = ease(q2 / .6); al = clamp(q2 / .25); dy = (1 - E) * e.z * .9; }
        else if (e.m === 'fade') al = soft(q2 / .7);
        else if (e.m === 'pop') { var v = clamp(q2 / .5); s = ease(v) * (1 + .22 * Math.sin(Math.PI * v)); }
        else if (e.m === 'stamp') { s = 1 + 1.1 * (1 - ease(q2 / .22)); al = clamp(q2 / .1); }
        else if (e.m === 'write') al = clamp(q2 / .28);
        if (al <= 0 || s < .02) return; var mx = e.x + e.w / 2, my = e.y - e.z * .5, X = function (x, y) { return g(mx + (x - mx) * s, my + (y - my) * s + dy, lift); };
        var o = X(e.x, e.y), r = X(e.x + e.w, e.y), u = X(e.x, e.y - e.z); if (!o || !r || !u) return;
        if ((r[0] - o[0]) * (o[1] - u[1]) - (r[1] - o[1]) * (o[0] - u[0]) <= 0) return; // turned away from us
        var kx = e.u / e.w * sc, ky = e.u / e.z * sc; ctx.setTransform((r[0] - o[0]) * kx, (r[1] - o[1]) * kx, (o[0] - u[0]) * ky, (o[1] - u[1]) * ky, o[0] * sc, o[1] * sc); ctx.globalAlpha = A * al; ctx.font = PX + 'px ' + FONT[e.f];
        if (e.m === 'flower') { var im = V.flowers.im; if (!im) return; var d = e.o.d * (e.z / e.o.z) / e.u, L = points(e.ch, FONT[e.f], d), R = ROW[e.c], sd = e.i * 37 + e.ch.charCodeAt(0); ctx.globalAlpha = A;
          for (var n_ = 0; n_ < L.length; n_++) { var h = (Math.sin(sd + n_ * 12.9898) * 43758.5453) % 1; h = Math.abs(h); var v2 = clamp((q2 - n_ / L.length * .7 - h * .15) / .28); if (!v2) continue; var z2 = d * 1.24 * (.9 + h * .2) * (v2 < 1 ? 1.7 - .7 * ease(v2) : 1), id = R[Math.floor(h * 997) % R.length];
            ctx.globalAlpha = A * .42 * v2; ctx.fillStyle = '#05060c'; ctx.beginPath(); ctx.ellipse(L[n_][0] + d * .17, L[n_][1] + d * .10, d * .56, d * .54, 0, 0, 6.3); ctx.fill();
            ctx.globalAlpha = A * clamp(v2 * 2); ctx.save(); ctx.translate(L[n_][0], L[n_][1]); ctx.rotate(h * .9 - .45); ctx.drawImage(im, id % 8 * 128, (id >> 3) * 128, 128, 128, -z2 / 2, -z2 / 2, z2, z2); ctx.restore(); }
          return; }
        if (e.m === 'diya' || e.m === 'star') { var im3 = lamp(e.m === 'star' ? 1 : 0), d3 = e.o.d * (e.z / e.o.z) / e.u, L3 = points(e.ch, FONT[e.f], d3), sd3 = e.i * 53 + e.ch.charCodeAt(0), pass = e.m === 'star' ? 1 : 0;
          for (var n3 = 0; n3 < L3.length; n3++) { var h3 = Math.abs(Math.sin(sd3 + n3 * 12.9898) * 43758.5453) % 1, v3 = clamp((q2 - n3 / L3.length * .5 - h3 * .5) / .16); if (!v3) continue; var fk = .82 + .18 * Math.sin(f * (.35 + h3 * .3) + n3 * 2.1), z3 = d3 * (pass ? 2.9 : 3.1) * (.9 + .2 * h3) * (v3 < 1 ? .5 + .5 * ease(v3) : 1) * (.94 + .06 * fk), yb = pass ? 0 : Math.sin(f * .05 + h3 * 6) * d3 * .07;
            ctx.globalAlpha = A * v3 * (.8 + .2 * fk); ctx.drawImage(im3, L3[n3][0] - z3 / 2, L3[n3][1] - z3 / 2 + yb, z3, z3); }
          return; }
        if (e.m === 'glow') { // lit from behind, with a flicker as the station comes in
          var g1 = clamp(q2 / .5), fl = q2 < .6 ? .55 + .45 * Math.abs(Math.sin(f * 1.7 + e.i)) : 1; ctx.globalAlpha = A * ease(g1) * fl; ctx.fillStyle = e.c; ctx.shadowColor = e.o.halo || 'rgba(255,120,20,.95)'; ctx.shadowBlur = (e.z > .1 ? 20 : 11) * sc; ctx.fillText(e.ch, 0, 0); ctx.shadowBlur = 0; ctx.globalAlpha *= .75; ctx.fillText(e.ch, 0, 0); return; }
        if (e.m === 'mist') { // a finger wipes the glass: the clear street shows through
          var v5 = clamp(q2 / .42); if (!v5 || !off) return; var ox_ = off.getContext('2d'); ox_.setTransform(ctx.getTransform()); ox_.globalAlpha = A; ox_.save(); if (v5 < 1) { ox_.beginPath(); ox_.rect(-40, -PX * 1.4, (e.w / e.u + 70) * v5, PX * 2.3); ox_.clip(); }
          ox_.font = ctx.font; ox_.lineJoin = ox_.lineCap = 'round'; ox_.fillStyle = ox_.strokeStyle = '#fff'; ox_.lineWidth = e.o.pen || 13; ox_.fillText(e.ch, 0, 0); ox_.strokeText(e.ch, 0, 0); ox_.restore();
          var hh = Math.abs(Math.sin((e.i + 1) * 78.233 + e.ch.charCodeAt(0)) * 43758.5) % 1; if (hh < .34 && e.z > .05) { var dl_ = clamp((q2 - .5 - hh * 2) / 3.2); if (dl_ > 0) { var dx_ = e.w / e.u * (.3 + hh); ox_.lineWidth = 7; ox_.beginPath(); ox_.moveTo(dx_, -6); ox_.lineTo(dx_, PX * (.25 + 1.1 * hh * 2) * dl_); ox_.stroke(); ox_.beginPath(); ox_.arc(dx_, PX * (.25 + 1.1 * hh * 2) * dl_, 7.5, 0, 6.3); ox_.fill(); } }
          inked = true; return; }
        if (e.m === 'stitch') { // sewn from left to right
          var v3 = clamp(q2 / .5); if (!v3) return; ctx.save(); ctx.globalAlpha = A; if (v3 < 1) { ctx.beginPath(); ctx.rect(-60, -PX * 1.3, (e.w / e.u + 90) * v3, PX * 2.2); ctx.clip(); }
          ctx.fillStyle = ctx.strokeStyle = 'rgba(3,8,28,.55)'; ctx.lineWidth = 9; ctx.strokeText(e.ch, 4, 7); ctx.fillText(e.ch, 4, 7); ctx.fillStyle = ctx.strokeStyle = satin(ctx, e.c, e.z); ctx.lineWidth = 5; ctx.strokeText(e.ch, 0, 0); ctx.fillText(e.ch, 0, 0); ctx.restore(); return; }
        if (e.m === 'block') { // painted cinema letters with a solid side, as on old film posters
          var v4 = clamp(q2 / .32); if (!v4) return; var k4 = 1 + .5 * (1 - ease(v4)); ctx.globalAlpha = A * clamp(v4 * 3); ctx.transform(k4, 0, 0, k4, -e.w / e.u / 2 * (k4 - 1), PX * .35 * (k4 - 1)); ctx.lineWidth = 16; ctx.strokeStyle = e.o.side; ctx.fillStyle = e.o.side; for (var z4 = 18; z4 > 0; z4 -= 3) { ctx.strokeText(e.ch, z4, z4); } ctx.strokeStyle = e.o.edge || e.o.side; ctx.lineWidth = 9; ctx.strokeText(e.ch, 0, 0); ctx.fillStyle = e.c; ctx.fillText(e.ch, 0, 0); return; }
        if (e.m === 'powder') { al = soft(q2 / .5); ctx.globalAlpha = A * al; ctx.fillStyle = ctx.strokeStyle = powder(ctx); ctx.lineWidth = 5; ctx.fillText(e.ch, 0, 0); ctx.strokeText(e.ch, 0, 0); return; }
        if (e.o.shadow) { ctx.fillStyle = e.o.shadow; ctx.fillText(e.ch, PX * .025, PX * .035); } ctx.fillStyle = e.c; ctx.fillText(e.ch, 0, 0);
      });
      if (clip) ctx.restore(); if (inked) { var o2 = off.getContext('2d'); o2.setTransform(1, 0, 0, 1, 0, 0); o2.globalAlpha = 1; o2.globalCompositeOperation = 'source-in'; o2.drawImage(D.plateIm, 0, 0, off.width, off.height); o2.globalCompositeOperation = 'source-atop'; o2.fillStyle = 'rgba(9,16,44,.62)'; o2.fillRect(0, 0, off.width, off.height); o2.globalCompositeOperation = 'source-over'; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.shadowColor = 'rgba(8,12,26,.75)'; ctx.shadowBlur = 5 * sc; ctx.drawImage(off, 0, 0); ctx.shadowBlur = 0; }
      ctx.globalAlpha = 1; ctx.setTransform(sc, 0, 0, sc, 0, 0);
      var s0 = 0; J.scenes.forEach(function (x, i) { if (f >= x.a) s0 = i; }); return s0;
    }
    return { build: build, paint: paint, n: n };
  };
  /* a date typed as day + month and year, when it can be understood: gives the weekday */
  V.weekday = function (day, my) { var x = new Date(parseInt(day, 10) + ' ' + my); return isNaN(x) || !/\d{4}/.test(my) ? '' : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][x.getDay()]; };
})();
