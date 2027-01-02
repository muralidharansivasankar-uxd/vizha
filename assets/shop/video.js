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
  var halves = function (t) { var w = t.trim().split(/\s+/), k = 1, best = 99; if (w.length < 2) return [t.trim()]; for (var i = 1; i < w.length; i++) { var d = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (d < best) { best = d; k = i; } } return [w.slice(0, k).join(' '), w.slice(k).join(' ')]; };
  /* the questions that wedding and engagement videos share. The last item, when there is one, is the sample word for an engagement */
  var COUPLE = function (S, o) {
    o = o || {}; var L = [['opening_line', 'Opening small line', 'With the blessings of our elders', S[0]], ['opening_title', 'Opening title', 'Our Wedding', S[0], 'Our Engagement'], ['bride_name', 'Bride name', 'Nandhini', S[1]], ['bride_line', 'Bride family line', 'Daughter of Meena and Raghavan', S[1]], ['groom_name', 'Groom name', 'Karthik', S[1]], ['groom_line', 'Groom family line', 'Son of Lakshmi and Senthil', S[1]],
      ['date_title', 'Date title', 'Muhurtham', S[2], 'Ceremony'], ['day', 'Day', '20', S[2]], ['month_year', 'Month and year', 'January 2027', S[2]], ['time', 'Time', '6:00 AM to 7:30 AM', S[2], '10:00 AM onwards'], ['venue_title', 'Venue title', 'Venue', S[3]], ['venue_name', 'Venue name', 'Sri Mahal', S[3]], ['venue_place', 'Venue place', 'Race Course, Coimbatore', S[3]], ['reception_line', 'Reception line', 'Reception: 19 January, 6:30 PM', S[3], ''], ['closing_title', 'Closing title', 'Come and bless us', S[4]], ['closing_date', 'Closing date', '20 . 01 . 2027', S[4]]];
    return L.map(function (f) { if (f[0] in o) f[2] = o[f[0]]; return f; });
  };
  var BAL = ['#DE3350', '#EE7A1E', '#1F8A58', '#2B6FD0', '#7A3CC0'], NV = '#1D2A6B';
  var VID = {
    oonjal: {
      scenes: ['Opening', 'The bride', 'The groom', 'The date', 'The venue', 'The last scene'],
      fields: [['opening_line', 'Opening small line', 'You are invited to our', 0], ['opening_title', 'Opening title', 'Engagement', 0], ['bride_name', 'Bride name', 'Nandhini', 1], ['bride_line', 'Bride family line', '', 1], ['groom_name', 'Groom name', 'Karthik', 2], ['groom_line', 'Groom family line', '', 2],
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
      fields: [['opening_line', 'Opening small line', 'With the blessings of our elders', 0], ['opening_title', 'Opening title', 'Our Wedding', 0], ['bride_name', 'Bride name', 'Nandhini', 1], ['bride_line', 'Bride family line', '', 1], ['groom_name', 'Groom name', 'Karthik', 2], ['groom_line', 'Groom family line', '', 2],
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
    ,pookolam: {
      boards: 1, hd: 1, flowers: 1, scenes: ['Opening', 'The names', 'The date', 'The venue', 'The last scene'], fields: COUPLE([0, 1, 2, 3, 4]),
      words: function (g, W) {
        var P = function (b, t, y, z, at, w, c) { W(b, t, { f: 'l', m: 'powder', z: z, y: y, t: at, w: w || 1.3, sp: .14, span: 12, c: c }); }, F = function (b, t, y, z, kind, at, w, d, o) { W(b, U(t), Object.assign({ f: 'l', m: 'flower', z: z, y: y, c: kind, t: at, w: w || 1.42, sp: .24, span: 26, d: d || .048 }, o)); };
        P('s0', g.opening_line, 1.115, .036, 58, .80); var H = g.opening_title.length > 8 ? halves(g.opening_title) : [g.opening_title], k = H.length > 1 ? 1.385 : 1.48; H.forEach(function (t, i) { F('s0', t, k + i * .235, .145, i || H.length < 2 ? 'mariY' : 'mari', 54 + i * 10, .88, .042); });
        F('s1', g.bride_name, .985, .205, 'mari', 156, 1.34, .060); P('s1', g.bride_line, 1.105, .040, 196); W('s1', '&', { m: 'powder', z: .130, y: 1.455, t: 176 }); F('s1', g.groom_name, 1.865, .205, 'mariY', 156, 1.34, .060); P('s1', g.groom_line, 1.985, .040, 196);
        P('s2', U(g.date_title), 1.115, .034, 322, .56); F('s2', g.day, 1.505, .300, 'rose', 306, .62, .066, { sp: .2 }); P('s2', g.month_year, 1.618, .046, 330, .68); P('s2', g.time, 1.715, .031, 338, .54);
        P('s3', U(g.venue_title), .610, .046, 462); H = g.venue_name.length > 11 ? halves(g.venue_name) : [g.venue_name]; H.forEach(function (t, i) { F('s3', t, H.length > 1 ? .80 + i * .215 : .92, H.length > 1 ? .135 : .17, 'mariY', 458 + i * 8, 1.42, H.length > 1 ? .042 : .050); }); P('s3', g.venue_place, 1.165, .048, 482); P('s3', g.reception_line, 1.330, .038, 490);
        P('s4', g.closing_title, .520, .048, 566); F('s4', g.bride_name, .780, .135, 'mari', 566, 1.3, .042); W('s4', '&', { m: 'powder', z: .070, y: .935, t: 578 }); F('s4', g.groom_name, 1.155, .135, 'mariY', 566, 1.3, .042); P('s4', g.closing_date, 1.345, .066, 590);
      }
    }
    ,mudichu: {
      boards: 1, hd: 1, swap: 1, scenes: ['Opening', 'The names', 'The date', 'The venue', 'The knot'], fields: COUPLE([0, 1, 2, 3, 4]),
      words: function (g, W) {
        var T = function (b, t, y, z, at, c, o) { W(b, t, Object.assign({ m: 'stitch', z: z, y: y, t: at, w: 1.34, c: c || 'gold', span: 34, step: 4 }, o)); }, L = function (b, t, y, z, at, o) { W(b, t, Object.assign({ f: 'l', m: 'rise', z: z, y: y, t: at, w: 1.30, c: '#FFF0CF', sp: .13, span: 12 }, o)); }, H = halves(g.opening_title);
        L('s0', g.opening_line, .62, .038, 60); if (H.length > 1) { T('s0', H[0], .90, .165, 56); T('s0', H[1], 1.20, .165, 66); } else T('s0', H[0], 1.06, .18, 56);
        T('s1', g.bride_name, .70, .175, 154); L('s1', g.bride_line, .81, .036, 194); T('s1', '&', 1.04, .110, 176, 'pink'); T('s1', g.groom_name, 1.36, .175, 154); L('s1', g.groom_line, 1.47, .036, 194);
        L('s2', U(g.date_title), .50, .040, 322); T('s2', g.day, .99, .40, 302, 'gold', { w: .9 }); T('s2', g.month_year, 1.205, .092, 320, 'cream'); L('s2', g.time, 1.36, .046, 338);
        L('s3', U(g.venue_title), .58, .040, 450); H = g.venue_name.length > 12 ? halves(g.venue_name) : [g.venue_name]; if (H.length > 1) { T('s3', H[0], .82, .135, 446); T('s3', H[1], 1.05, .135, 456); } else T('s3', H[0], .95, .18, 446); L('s3', g.venue_place, 1.22, .048, 474); L('s3', g.reception_line, 1.38, .038, 482);
        L('s4', g.closing_title, 1.245, .040, 584); var both = g.bride_name + ' & ' + g.groom_name; if (both.length > 20) { T('s4', g.bride_name + ' &', 1.405, .095, 580); T('s4', g.groom_name, 1.555, .095, 588); L('s4', g.closing_date, 1.68, .056, 606); } else { T('s4', both, 1.46, .125, 580); L('s4', g.closing_date, 1.625, .066, 604); }
      }
    }
    ,talkies: {
      boards: 1, hd: 1, swap: 1, slot: { b: 't', y: -.168, z: -5.268 }, scenes: ['The marquee', 'The poster', 'The ticket', 'The big screen', 'The last frame'],
      fields: COUPLE([0, 1, 2, 3, 4], { opening_line: 'Now showing', closing_title: 'A new story begins' }).concat([['poster_line', 'Poster line', 'For the first time together', 1], ['ticket_line', 'Ticket line', 'Admit: family and friends', 2]]),
      words: function (g, W, X) {
        var K = '#1B1216', R = '#9C1620', I = '#5A0E16', S = { m: 'block', side: '#2A0410', edge: '#2A0410' }, M = function (t, y, z, at, c) { W('m', U(t), { f: 'l', z: z, y: y, t: at, w: 1.20, c: c || K, m: 'stamp', span: 24, sp: .16, step: 2.4 }); }, L = function (b, t, y, z, at, c, w, o) { W(b, t, Object.assign({ f: 'l', m: 'rise', z: z, y: y, t: at, w: w, c: c, sp: .13, span: 10 }, o)); }, H = halves(g.opening_title);
        M(g.opening_line, .245, .060, 50, R); if (H.length > 1) { M(H[0], .500, .125, 58); M(H[1], .735, .125, 66); } else M(H[0], .62, .15, 58); M(g.month_year, .925, .058, 78, R);
        L('p', U(g.poster_line), 1.375, .034, 150, '#F7C766', 1.2); W('p', U(g.bride_name), Object.assign({ z: .160, y: 1.600, t: 158, w: 1.18, c: '#FFC53A', span: 16 }, S)); W('p', '&', Object.assign({ z: .075, y: 1.715, t: 176, c: '#FF6A4A' }, S)); W('p', U(g.groom_name), Object.assign({ z: .160, y: 1.915, t: 158, w: 1.18, c: '#FFC53A', span: 16 }, S)); L('p', g.bride_line, 2.030, .0335, 192, '#FBE8C4', 1.24); L('p', g.groom_line, 2.100, .0335, 196, '#FBE8C4', 1.24);
        var c = function (t, y, z, col, o) { W('t', t, Object.assign({ f: 'l', z: z, y: y, c: col || I, w: .84, sp: .14 }, o)); };
        c(U(g.ticket_line), .185, .032); c(U(g.date_title), .330, .042, R); W('t', g.day, { z: .320, y: .740, c: R, w: .80 }); W('t', g.month_year, { z: .075, y: .885, c: I, w: .82 }); c(V.weekday(g.day, g.month_year), .965, .032); c(g.time, 1.090, .048, R); c('No. ' + String(g.closing_date).replace(/\D/g, '').slice(0, 8), 1.215, .030);
        [.235, 1.010, 1.135].forEach(function (y) { X('t', function (x, q) { x.fillStyle = I; for (var i = 0; i < 29; i++) { var p = q(-.40 + i * .0286, y); if (p) { x.beginPath(); x.arc(p[0], p[1], 1.5, 0, 6.3); x.fill(); } } }); });
        X('s', function (x, q, t, f) { // the countdown on old film reels: 3, 2, 1
          var k = Math.floor((f - 470) / 11), u = ((f - 470) % 11) / 11; if (k > 2) return; var o = q(0, .72), e = q(.40, .72), m = q(.34, .72), T = q(0, 0), B = q(0, 1.44), l = q(-.58, .72), r = q(.58, .72); if (!o || !e || !T || !B || !l || !r) return; var R1 = e[0] - o[0], R2 = m[0] - o[0];
          x.fillStyle = 'rgba(60,44,30,.20)'; x.beginPath(); x.moveTo(o[0], o[1]); x.arc(o[0], o[1], R1 * 1.9, -1.571, -1.571 + u * 6.283); x.closePath(); x.save(); x.beginPath(); x.rect(l[0], T[1], r[0] - l[0], B[1] - T[1]); x.clip(); x.beginPath(); x.moveTo(o[0], o[1]); x.arc(o[0], o[1], R1 * 1.9, -1.571, -1.571 + u * 6.283); x.closePath(); x.fill(); x.restore();
          x.strokeStyle = 'rgba(30,20,16,.85)'; x.lineWidth = 3; [R1, R2].forEach(function (w) { x.beginPath(); x.arc(o[0], o[1], w, 0, 6.3); x.stroke(); }); x.lineWidth = 2; x.beginPath(); x.moveTo(l[0], o[1]); x.lineTo(r[0], o[1]); x.moveTo(o[0], T[1]); x.lineTo(o[0], B[1]); x.stroke();
          x.fillStyle = K; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 ' + R1 * 1.5 + 'px "Vizha Deepam",serif'; x.fillText(3 - k, o[0], o[1] + R1 * .06);
        }, { t: 470, t1: 502 });
        var e1 = 570, sp = function (t, y, z, at, col, o) { W('s', t, Object.assign({ z: z, y: y, t: at, t1: e1, c: col, w: 1.02, m: 'rise', span: 14 }, o)); }; H = g.venue_name.length > 12 ? halves(g.venue_name) : [g.venue_name];
        sp(U(g.venue_title), .330, .046, 500, R, { f: 'l', sp: .2 }); if (H.length > 1) { sp(H[0], .580, .130, 504, K); sp(H[1], .790, .130, 510, K); } else sp(H[0], .690, .165, 504, K); sp(g.venue_place, .940, .046, 516, K, { f: 'l', sp: .1 }); sp(g.reception_line, 1.120, .036, 524, R, { f: 'l', sp: .1 });
        var z = function (t, y, zz, at, col, o) { W('s', t, Object.assign({ z: zz, y: y, t: at, c: col, w: 1.02, m: 'rise', span: 14 }, o)); }; z(g.closing_title, .260, .043, 580, R, { f: 'l', sp: .12 }); z(g.bride_name, .530, .140, 584, K); z('&', .680, .070, 592, R); z(g.groom_name, .890, .140, 584, K); z(g.closing_date, 1.140, .075, 602, R, { f: 'l', sp: .1 });
      }
    }
    ,mazhai: { // a short teaser: three thoughts written on one misty window
      boards: 1, hd: 1, plate: 'mazhai-clear.webp', scenes: ['The glass', 'The names', 'The day'],
      fields: [['opening_title', 'First words', 'We’re getting married', 0, 'She said yes'], ['bride_name', 'Bride name', 'Nandhini', 1], ['groom_name', 'Groom name', 'Karthik', 1], ['day', 'Day', '20', 2], ['month', 'Month number', '01', 2], ['year', 'Year, two numbers', '27', 2], ['venue_name', 'Venue name', 'Sri Mahal', 2], ['venue_place', 'Venue place', 'Coimbatore', 2], ['closing_title', 'Closing line', 'See you there', 2]],
      words: function (g, W) {
        var M = function (t, y, z, at, out, o) { W('g', t, Object.assign({ f: 'l', m: 'mist', z: z, y: y, t: at, t1: out, w: .60, sp: .10, span: 34, step: 4, pen: 15 }, o)); }, H = halves(g.opening_title);
        if (H.length > 1) { M(H[0], .42, .060, 18, 118); M(H[1], .55, .060, 40, 118); } else M(H[0], .48, .072, 18, 118);
        M(g.bride_name, .40, .078, 130, 240); M(g.groom_name, .60, .078, 152, 240);
        M(g.day + '.' + g.month + '.' + g.year, .42, .092, 254, 0, { pen: 18, sp: .02 }); M(g.venue_name, .585, .042, 290, 0, { pen: 17 }); M(g.venue_place, .67, .036, 306, 0, { pen: 19 }); M(g.closing_title, .815, .034, 330, 0, { pen: 19 });
      }
    }
    ,vaanoli: {
      boards: 1, hd: 1, scenes: ['Switching on', 'The names', 'The day', 'The place', 'Signing off'],
      fields: COUPLE([0, 1, 2, 3, 4], { opening_line: 'This is a special broadcast', opening_title: 'Two hearts, one station', bride_line: '', groom_line: '', date_title: 'Tune in on', venue_title: 'Live from', reception_line: '', closing_title: 'Stay tuned. We are waiting for you' }).filter(function (f) { return !/_line$/.test(f[0]) || f[0] === 'opening_line'; }),
      words: function (g, W) {
        // the needle crosses the glass five times. Words light up as it passes and go out on its next pass
        var SW = [[58, 118], [150, 206], [286, 338], [412, 462], [520, 566]], N = .565, ss = function (t) { return t * t * t * (t * (t * 6 - 15) + 10); };
        var when = function (k) { return function (x) { if (k >= SW.length) return 1e9; var a = SW[k][0], b = SW[k][1], s = k % 2 ? -1 : 1, want = (x / N * s + 1) / 2; for (var f = a; f < b; f++) if (ss((f - a) / (b - a)) >= want) return f; return b; }; };
        var G = function (k, t, x, y, z, c, w, o) { W('d', t, Object.assign({ m: 'glow', x: x, y: y, z: z, c: c, w: w, at: when(k), out: when(k + 1) }, o)); }, L = '#FFC56E', C = '#FFF0CC', sm = { f: 'l', sp: .14 };
        G(0, U(g.opening_line), 0, .165, .030, L, 1.06, sm); var H = g.opening_title.length > 16 ? halves(g.opening_title) : [g.opening_title]; if (H.length > 1) { G(0, H[0], 0, .335, .085, C, 1.06); G(0, H[1], 0, .495, .085, C, 1.06); } else G(0, H[0], 0, .42, .115, C, 1.06);
        G(1, g.bride_name, -.290, .375, .080, C, .47); G(1, '&', 0, .368, .058, L, .1); G(1, g.groom_name, .290, .375, .080, C, .47);
        G(2, U(g.date_title), .22, .190, .030, L, .60, sm); G(2, g.day, -.345, .465, .270, C, .42); G(2, g.month_year, .22, .330, .070, C, .66); G(2, V.weekday(g.day, g.month_year), .22, .410, .034, L, .6, sm); G(2, g.time, .22, .505, .036, C, .66, sm);
        G(3, U(g.venue_title), 0, .165, .030, L, 1.0, sm); G(3, g.venue_name, 0, .365, .125, C, 1.06); G(3, g.venue_place, 0, .505, .042, L, 1.04, sm);
        G(4, g.bride_name + ' & ' + g.groom_name, 0, .250, .098, C, 1.06); G(4, g.closing_date, 0, .385, .060, L, .9, sm); G(4, g.closing_title, 0, .510, .032, C, 1.06, sm);
      }
    }
    ,theppam: {
      boards: 1, hd: 1, scenes: ['The temple tank', 'The names', 'The day', 'The float'],
      fields: COUPLE([0, 1, 2, 3, 3], { opening_line: 'On a night of a thousand lamps', opening_title: 'We are getting married', bride_line: '', groom_line: '', date_title: 'Save the date', venue_title: 'Come to', reception_line: '', closing_title: 'Your light will make it brighter' }).filter(function (f) { return !/(_line|closing_date)$/.test(f[0]) || f[0] === 'opening_line'; }),
      words: function (g, W) {
        var S = function (t, y, z, at, out, o) { W('sky', t, Object.assign({ m: 'star', z: z, y: y, d: z * .115, w: 14.4, t: at, t1: out, span: 46, step: 2 }, o)); }, H = halves(g.opening_title);
        W('sky', g.opening_line, { f: 'l', m: 'fade', z: .78, y: .6, c: '#FFE2A8', w: 14, sp: .06, t: 14, t1: 128, span: 24 }); if (H.length > 1) { S(H[0], 3.25, 2.1, 24, 128); S(H[1], 5.7, 2.2, 44, 128); } else S(H[0], 3.6, 2.6, 24, 128);
        var D = function (b, t, y, z, at, out, o) { W(b, t, Object.assign({ m: 'diya', z: z, y: y, d: .118, w: 3.7, t: at, t1: out, span: 54, step: 3 }, o)); };
        D('w1', g.bride_name, 1.15, 1.16, 176, 352); D('w1', '&', 2.10, .70, 206, 352, { d: .10 }); D('w1', g.groom_name, 3.20, 1.10, 216, 352, { w: 3.3 });
        W('w2', g.date_title, { f: 'l', m: 'fade', z: .30, y: .14, c: '#FFD98E', w: 3.6, sp: .10, t: 384, t1: 512, span: 24 }); D('w2', g.day, 2.0, 1.66, 392, 512, { d: .13 }); D('w2', g.month_year, 2.98, .62, 416, 512, { d: .092, w: 3.2 }); W('w2', V.weekday(g.day, g.month_year) + ', ' + g.time, { f: 'l', m: 'fade', z: .24, y: 3.50, c: '#FFE9BE', w: 2.9, sp: .03, t: 438, t1: 512, span: 24 });
        var K = '#6A1016', P = function (t, y, z, at, o) { W('s', t, Object.assign({ m: 'fade', c: K, z: z, y: y, w: 3.0, t: at, span: 22 }, o)); };
        P(g.bride_name + ' & ' + g.groom_name, .52, .36, 544); P(g.venue_title, .90, .17, 552, { f: 'l', c: '#8A5A12', sp: .08 }); var N = g.venue_name.length > 12 ? halves(g.venue_name) : [g.venue_name]; if (N.length > 1) { P(N[0], 1.32, .40, 558); P(N[1], 1.74, .40, 562); } else P(N[0], 1.52, .54, 558); P(g.venue_place, 2.10, .20, 568, { f: 'l', c: '#3A1A10' }); P(g.closing_title, 2.50, .15, 580, { f: 'l', c: '#8A5A12' });
      }
    }
    ,payanam: {
      boards: 1, hd: 1, scenes: ['First station', 'The names', 'The day', 'Last stop'],
      fields: COUPLE([0, 1, 2, 3, 3], { opening_line: 'Next stop', opening_title: 'Forever', bride_line: '', groom_line: '', date_title: 'Arriving on', venue_title: 'Get down at', reception_line: '', closing_title: 'Your seat is kept' }).filter(function (f) { return !/(_line|closing_date)$/.test(f[0]) || f[0] === 'opening_line'; }),
      words: function (g, W) {
        var K = '#17130E', B = function (b, t, y, z, o) { W(b, t, Object.assign({ f: 'l', z: z, y: y, c: K, w: 1.02, sp: .08 }, o)); }, R = '#8E1414';
        B('b0', U(g.opening_line), .300, .058); var H = g.opening_title.length > 11 ? halves(g.opening_title) : [g.opening_title]; if (H.length > 1) { B('b0', U(H[0]), .540, .125); B('b0', U(H[1]), .760, .125); } else B('b0', U(H[0]), .640, .165); B('b0', g.month_year, .940, .055, { c: R });
        B('b1', U(g.bride_name), .435, .150); B('b1', '&', .620, .085, { f: 'n', c: R }); B('b1', U(g.groom_name), .865, .150);
        B('b2', U(g.date_title), .270, .046); B('b2', g.day, .665, .320, { f: 'n' }); B('b2', U(g.month_year), .800, .075); B('b2', g.time, .930, .050, { c: R });
        B('b3', U(g.venue_title), .270, .046); H = g.venue_name.length > 11 ? halves(g.venue_name) : [g.venue_name]; if (H.length > 1) { B('b3', U(H[0]), .460, .105); B('b3', U(H[1]), .630, .105); } else B('b3', U(H[0]), .550, .145); B('b3', g.venue_place, .760, .052); B('b3', g.closing_title, .940, .050, { c: R });
      }
    }
    ,naatkaatti: {
      boards: 1, page: { w: .5, h: .505 }, hd: 1,
      scenes: ['The first page', 'The names', 'The date', 'The venue', 'The last page'],
      fields: COUPLE([0, 1, 2, 3, 4]).concat([['join_word', 'Word between the names', 'weds', 1, 'and']]),
      words: function (g, W, X) {
        var R = '#A9161F', K = '#3A1A12', GR = '#1B5E3F', M = 'January February March April May June July August September October November December'.split(' ');
        var small = function (p, t, y, z, c, o) { W(p, t, Object.assign({ f: 'l', z: z || .0125, y: y, c: c || K, w: .41, sp: .12 }, o)); };
        var split = function (p, t, y, z, c, o) { var w = t.trim().split(/\s+/); if (t.length > 12 && w.length > 1) { var k = 1, best = 99; for (var i = 1; i < w.length; i++) { var d = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (d < best) { best = d; k = i; } } W(p, w.slice(0, k).join(' '), Object.assign({ z: z * .86, y: y - z * .78, c: c, w: .42 }, o)); W(p, w.slice(k).join(' '), Object.assign({ z: z * .86, y: y + z * .58, c: c, w: .42 }, o)); } else W(p, t, Object.assign({ z: z, y: y, c: c, w: .42 }, o)); };
        var rule = function (p, y, c) { X(p, function (x, q) { var a = q(-.16, y), b = q(-.02, y), d = q(.02, y), e = q(.16, y), m = q(0, y - .006), n = q(0, y + .006), l = q(-.008, y), r = q(.008, y); if (!a || !e) return; x.strokeStyle = x.fillStyle = c; x.lineWidth = 1.3; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.moveTo(d[0], d[1]); x.lineTo(e[0], e[1]); x.stroke(); x.beginPath(); x.moveTo(m[0], m[1]); x.lineTo(r[0], r[1]); x.lineTo(n[0], n[1]); x.lineTo(l[0], l[1]); x.fill(); }); };
        small('p0', g.opening_line, .125, .0135, K); rule('p0', .155, R); split('p0', g.opening_title, .290, .066, R); rule('p0', .375, R); small('p0', g.month_year, .415, .0150, GR);
        W('p1', g.bride_name, { z: .060, y: .150, c: R, w: .42 }); small('p1', g.bride_line, .183, .0112); W('p1', g.join_word, { z: .024, y: .250, c: GR, w: .3 }); W('p1', g.groom_name, { z: .060, y: .355, c: R, w: .42 }); small('p1', g.groom_line, .388, .0112);
        var day = parseInt(g.day, 10), mi = M.findIndex(function (m) { return g.month_year.toLowerCase().indexOf(m.slice(0, 3).toLowerCase()) === 0; }), yr = +(/\d{4}/.exec(g.month_year) || [0])[0];
        for (var i = 0; i < 8; i++) { if (!day) break; var dd = day - 8 + i, my = g.month_year; if (dd < 1) { if (mi >= 0 && yr) { var b = new Date(yr, mi, dd); dd = b.getDate(); my = M[b.getMonth()] + ' ' + b.getFullYear(); } else dd += 30; }
          small('p' + (i + 2), my, .092, .0150, K); W('p' + (i + 2), String(dd), { z: .200, y: .345, c: K, w: .40 }); small('p' + (i + 2), V.weekday(dd, my), .420, .0165, K); }
        small('p10', g.month_year, .088, .0185, GR); W('p10', g.day, { z: .165, y: .326, c: R, w: .40 }); small('p10', V.weekday(g.day, g.month_year), .088, .012, K, { y: .112 }); W('p10', g.date_title, { z: .024, y: .402, c: GR, w: .4 }); small('p10', g.time, .440, .0155, K);
        X('p10', function (x, q, t) { // a red pencil ring round the day
          var N = 90, e = Math.min(1, t / .9); e = e * e * (3 - 2 * e); x.strokeStyle = 'rgba(196,24,34,.9)'; x.lineCap = 'round'; for (var i = 1; i <= N * e; i++) { var A = function (j) { var a = -2.2 + j / N * 6.95, k = 1 + .035 * Math.sin(j * .09) + j / N * .05; return q(.158 * k * Math.cos(a), .2435 + .112 * k * Math.sin(a)); }, a = A(i - 1), b = A(i); if (!a || !b) return; x.lineWidth = 4.2 + 1.5 * Math.sin(i * .07); x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); } }, { t: 306 });
        small('p11', g.venue_title, .105, .0165, GR); rule('p11', .135, R); split('p11', g.venue_name, .245, .056, R); small('p11', g.venue_place, .325, .0150, K); rule('p11', .360, R); small('p11', g.reception_line, .405, .0125, GR);
        small('p12', g.closing_title, .105, .0165, GR); W('p12', g.bride_name, { z: .050, y: .195, c: R, w: .42 }); W('p12', '&', { z: .024, y: .242, c: GR }); W('p12', g.groom_name, { z: .050, y: .315, c: R, w: .42 }); rule('p12', .355, R); small('p12', g.closing_date, .410, .0230, K);
      }
    }
  }, D = VID[it.s], BOTH = D.boards && it.fn.length > 1, kind = BOTH && Q.get('f') === 'engagement' ? 'engagement' : 'wedding';

  /* ---------- state ---------- */
  var data = {}, child = 'girl', sample = {}; var base = function (f) { return kind === 'engagement' && f.length > 4 ? f[4] : f[2]; }; // f[4] = the sample word when the video is for an engagement
  if (V.samples) V.samples.video(it.s, D.fields);
  D.fields.forEach(function (f) { sample[f[0]] = f[2]; });
  function take(o) { o = o || {}; if (BOTH && (o.kind === 'engagement' || o.kind === 'wedding') && !Q.get('f')) kind = o.kind; D.fields.forEach(function (f) { data[f[0]] = typeof o[f[0]] === 'string' ? o[f[0]].slice(0, 60) : base(f); }); child = o.child === 'boy' ? 'boy' : 'girl'; }
  take(V.store.get('video:' + it.s + (BOTH && Q.get('f') === 'engagement' ? ':e' : '')));
  var file = function () { return 'assets/video/' + it.s + (D.child ? '-' + child : '') + (D.swap && kind === 'engagement' ? '-engagement' : '') + '.mp4'; };

  /* ---------- drawing ---------- */
  var ZT = 3.30, Y = -.42, W0 = 720, H0 = 1280, PX = 200, cv, cx, meas = document.createElement('canvas').getContext('2d'), scenes = [], starts = [], words = [], CAP = { n: .6295, l: .5584 }, UNIT = {};
  var FONT = { n: '"Vz Name","Arima Tamil","Noto Serif Tamil",serif', l: '"Vz Label","Catamaran Tamil",sans-serif' }, KERN = { YA: 1, AY: 1, TA: 1, AT: 1, VA: 1, AV: 1, WA: 1, AW: 1, LT: 1, LY: 1, LV: 1, PA: 1, FA: 1 };
  var seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter('ta', { granularity: 'grapheme' }) : null;
  function chars(t) { return seg ? Array.from(seg.segment(t), function (x) { return x.segment; }) : Array.from(t); }
  function build() { // lay out every scene once. Runs again only when a word changes
    if (BD) { words = BD.build(data); return; }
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
  var BD = null;
  function view(c) { var S = H0 * 63.8232 / 36; return function (x, y, z) { x -= c[3]; y -= c[7]; z -= c[11]; var a = c[0] * x + c[4] * y + c[8] * z, b = c[1] * x + c[5] * y + c[9] * z, d = -(c[2] * x + c[6] * y + c[10] * z); return d < .05 ? null : [W0 / 2 + S * a / d, H0 / 2 - S * b / d, S / d]; }; }
  function paint(ctx, t, scale, mark) {
    if (BD) { var z = BD.paint(ctx, t, scale, mark); if (mark === true) marks(ctx); return z; }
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
    if (mark === true) marks(ctx);
    return s;
  }
  function marks(ctx) { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.24)'; ctx.strokeStyle = 'rgba(40,6,12,.2)'; ctx.lineWidth = 1; ctx.textAlign = 'center'; ctx.font = '400 44px Flaviotte,Georgia,serif'; ctx.rotate(-.45); for (var y = 100, l = 0; y < 1700; y += 210, l++) for (var x = -500 + (l % 2) * 170; x < 900; x += 340) { ctx.strokeText('VIZHA', x, y); ctx.fillText('VIZHA', x, y); } ctx.restore(); }
  function balloon(ctx, k, p, l, c) {
    if (!p || !l) return; var r = .115 * p[2] * .93; ctx.setTransform(k, 0, 0, k, 0, 0); ctx.strokeStyle = 'rgba(' + D.thread + ',.6)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(p[0], p[1] + r * 1.3); ctx.lineTo(l[0], l[1]); ctx.stroke();
    ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(p[0], p[1] + r * 1.16); ctx.lineTo(p[0] - r * .15, p[1] + r * 1.4); ctx.lineTo(p[0] + r * .15, p[1] + r * 1.4); ctx.fill();
    ctx.beginPath(); ctx.moveTo(p[0], p[1] - r * 1.12); ctx.bezierCurveTo(p[0] + r * 1.28, p[1] - r * 1.12, p[0] + r * 1.12, p[1] + r * .5, p[0], p[1] + r * 1.22); ctx.bezierCurveTo(p[0] - r * 1.12, p[1] + r * .5, p[0] - r * 1.28, p[1] - r * 1.12, p[0], p[1] - r * 1.12); ctx.fill();
    var g = ctx.createRadialGradient(p[0] - r * .35, p[1] - r * .5, r * .05, p[0], p[1], r * 1.3); g.addColorStop(0, 'rgba(255,255,255,.5)'); g.addColorStop(.35, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(20,0,40,.3)'); ctx.fillStyle = g; ctx.fill();
  }

  /* ---------- page ---------- */
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }, PR = V.rs(V.price.video);
  document.title = V.name(it, BOTH ? kind : undefined) + ', video invitation | Vizha';
  function form() {
    var h = '<p class="label">Video invitation</p><h1>' + V.name(it, BOTH ? kind : undefined) + '</h1><p class="hint">' + it.d + '</p>' + V.priceBlock(PR, V.rs(V.regular.video), V.off(it), 'for your full HD video') + '<div id="team"></div>' + (BOTH ? '<p class="fl" id="kl">This video is for</p><div class="seg" role="group" aria-labelledby="kl"><button type="button" data-kd="wedding" aria-pressed="' + (kind === 'wedding') + '">Wedding</button><button type="button" data-kd="engagement" aria-pressed="' + (kind === 'engagement') + '">Engagement</button></div>' : '');
    D.scenes.forEach(function (n, s) {
      var F = D.fields.filter(function (f) { return f[3] === s; }); h += '<h2 class="g"><span>' + n + '</span><button type="button" data-go="' + s + '">Show this scene</button></h2>';
      if (D.child && s === 1) h += '<div class="seg" role="group" aria-label="Picture"><button type="button" data-ch="girl" aria-pressed="' + (child === 'girl') + '">Girl</button><button type="button" data-ch="boy" aria-pressed="' + (child === 'boy') + '">Boy</button></div>';
      h += F.map(function (f) { return '<div class="f"><label class="fl" for="v-' + f[0] + '">' + f[1] + (base(f) ? '' : ' <small>(optional)</small>') + '</label><input id="v-' + f[0] + '" data-f="' + f[0] + '" data-s="' + s + '" maxlength="' + (f[0] === 'day' || f[0] === 'age' ? 3 : 40) + '" autocomplete="off" value="' + esc(data[f[0]]) + '"' + (base(f) ? ' placeholder="' + esc(base(f)) + '"' : '') + '></div>'; }).join('');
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
  Promise.all([new FontFace('Vz Name', 'url(assets/video/name.woff2)').load(), new FontFace('Vz Label', 'url(assets/video/label.woff2)').load(), document.fonts.load('40px "Arima Tamil"', 'அ'), document.fonts.load('40px "Catamaran Tamil"', 'அ'), document.fonts.load('40px Flaviotte'), fetch('assets/video/' + it.s + '.json').then(function (r) { return r.json(); }), D.flowers ? V.flowers() : 0, D.plate ? new Promise(function (ok) { var i = new Image(); i.onload = function () { D.plateIm = i; ok(); }; i.onerror = ok; i.src = 'assets/video/' + D.plate; }) : 0]).then(function (r) {
    document.fonts.add(r[0]); document.fonts.add(r[1]); if (D.boards) { scenes = r[5].scenes; scenes.forEach(function (s) { starts.push(s.a - 1); s.n = s.s - s.a + 15; }); BD = V.boards(D, r[5], FONT); } else { scenes = r[5]; var n = 0; scenes.forEach(function (s) { starts.push(n); n += s.n; }); }
    if (!BD) ['n', 'l'].forEach(function (f) { meas.font = PX + 'px ' + FONT[f]; UNIT[f] = CAP[f] / meas.measureText('H').actualBoundingBoxAscent; }); build(); load(); show();
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches) vid.play().catch(function () {}); state(); V.videoReady = true;
  });
  function save() { var o = Object.assign({}, data); if (D.child) o.child = child; if (BOTH) o.kind = kind; V.store.set('video:' + it.s + (BOTH && Q.get('f') === 'engagement' ? ':e' : ''), o); V.touch('video', it.s); return o; }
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
  function details() { return '# VIZHA VIDEO: ' + V.name(it, BOTH ? kind : undefined) + '. Save this as Details.txt in the video’s folder, then double-click "Make video.command"\n\n' + (D.child ? 'Child = ' + child + '\n' : '') + D.fields.map(function (f) { return f[1] + ' = ' + data[f[0]]; }).join('\n') + '\n'; }
  $('#form').addEventListener('click', async function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.go) { still(+b.dataset.go); if (innerWidth <= 960) return; }
    if (b.dataset.kd && b.dataset.kd !== kind) {
      var old = {}; D.fields.forEach(function (f) { old[f[0]] = base(f); }); kind = b.dataset.kd; D.fields.forEach(function (f) { if (data[f[0]] === old[f[0]]) data[f[0]] = base(f); });
      form(); build(); save(); if (D.swap) load(); still(D.swap ? D.scenes.length - 1 : 0); var nb = $('[data-kd="' + kind + '"]'); if (nb) nb.focus(); return;
    }
    if (b.dataset.ch) { child = b.dataset.ch; save(); [].forEach.call(document.querySelectorAll('[data-ch]'), function (x) { x.setAttribute('aria-pressed', x === b); }); load(); still(1); }
    if (b.id === 'go') {
      var n = V.needPhone('v-wa'); if (!n) return; var w = window.open('', '_blank'), o = save(), link = location.href.replace(/[?#].*/, '') + '?t=' + it.s + '#d=' + await V.pack(o);
      var same = D.fields.filter(function (f) { return base(f) && data[f[0]] === base(f) && /^(bride_name|groom_name|child_name|family|age|day|date|month_year|time|pot_time|lunch|reception_line|venue_name|venue_place|closing_date)$/.test(f[0]); }).map(function (f) { return f[1]; });
      var u = V.wa('Hi Vizha! I want to order this video invitation.\n\nDesign: ' + V.name(it, BOTH ? kind : undefined) + '\nPrice: ' + PR + '\n\n' + (D.child ? 'Picture: ' + child + '\n' : '') + (BOTH ? 'For: ' + kind + '\n' : '') + D.fields.filter(function (f) { return data[f[0]]; }).map(function (f) { return f[1] + ': ' + data[f[0]]; }).join('\n') + (same.length ? '\n\nStill the sample words, please check: ' + same.join(', ') : '') + '\n\nMy WhatsApp: ' + V.phoneShow(n) + '\n\nFor the Vizha team: ' + link);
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
      var out = await V.saveVideo({ src: D.hd ? file().replace('.mp4', '-hd.mp4') : file(), w: 1080, h: 1920, fps: FPS, music: music, paint: function (g, t) { paint(g, t, 1.5, 'keep'); }, step: function (x) { x = Math.floor(x * 100); if (x !== n) { n = x; b.textContent = 'Saving, ' + x + '%'; } } });
      var a = document.createElement('a'); a.href = URL.createObjectURL(out); a.download = (data.bride_name ? data.bride_name + ' and ' + data.groom_name : data.child_name || data.family).replace(/[\/\\:]/g, ' ') + (music ? '' : ' (no music)') + '.mp4'; a.click(); toast('Video saved');
    } catch (e) { console.error('Save failed:', e); toast(e.message === 'old' ? 'Use the newest Chrome on a computer for this.' : 'That did not save. Reload the page and try again.'); }
    all.forEach(function (x) { x.disabled = false; }); b.textContent = was;
  }
  (async function () {
    var m = /^#d=(.+)/.exec(location.hash), ok = await V.isTeam(); if (m) try { take(await V.unpack(m[1])); form(); build(); load(); history.replaceState(null, '', location.pathname + location.search); } catch (e) { m = null; }
    if (m || ok) $('#team').innerHTML = '<div class="team"><h2>For the Vizha team</h2><p class="hint">' + (D.boards ? '' : 'Save Details.txt into the video’s folder on your Mac and double-click Make video. That gives the best quality, in English.') + (ok ? (D.boards ? 'Save the full HD video here, in English or Tamil.' : ' For Tamil, or when you are in a hurry, save the video here.') + ' Keep this tab open until it finishes.' : ' To save videos from this page too, set up your key on the <a href="team.html">team page</a>.') + '</p><div class="acts2">' + (D.boards ? '' : '<button class="btn two sm" type="button" id="t-file">Download Details.txt</button>') + (ok ? '<button class="btn two sm" type="button" id="t-rec">Save the video here</button><button class="btn two sm" type="button" id="t-mute">Save without music</button>' : '') + '</div></div>';
  })();
  V.videoTest = { paint: paint, still: still, vid: vid };
})();
