/* Editable digital invites. Positions are the centre of each piece on a 1080 x 1920 page. */
(function () {
  var T = (window.VZT = {}), id = 0;
  function tx(t, x, y, w, h, s, f, c, o) { var e = { id: 'e' + ++id, k: 'text', x: x, y: y, w: w, h: h, s: s, f: f, c: c }; if (typeof t === 'string') e.t = t; else e.tx = { en: t[0], ta: t[1] }; for (var k in o || {}) e[k] = o[k]; return e; }
  function art(a, x, y, w, o) { var e = { id: 'e' + ++id, k: 'art', a: a, x: x, y: y, w: w }; for (var k in o || {}) e[k] = o[k]; return e; }
  function vec(a, x, y, w, c, o) { var e = { id: 'e' + ++id, k: 'vec', a: a, x: x, y: y, w: w, c: c || 'gold' }; for (var k in o || {}) e[k] = o[k]; return e; }
  /* bottom-aligned art */
  function bot(a, w, o) { var h = w * VZD.art[a].r; return art(a, o && o.x || 540, 1920 - h / 2 + (o && o.dy || 0), w, { }); }

  /* ---------- wording per function ---------- */
  T.kind = {
    wedding: { h: ['Wedding invitation', 'திருமண அழைப்பிதழ்'], m: ['Together with our families, we invite you to celebrate our wedding.', 'எங்கள் திருமண விழாவிற்குத் தங்கள் குடும்பத்துடன் வந்து வாழ்த்த அன்புடன் அழைக்கிறோம்.'], two: 1, a: ['Bride', 'மணமகள்'], b: ['Groom', 'மணமகன்'], sa: ['Kavya', 'காவ்யா'], sb: ['Arjun', 'அர்ஜுன்'],
      ha: ['Daughter of\nMeena and Raghavan', 'மீனா ராகவன்\nதம்பதியரின் மகள்'], hb: ['Son of\nLakshmi and Senthil', 'லட்சுமி செந்தில்\nதம்பதியரின் மகன்'], time: '09:00' },
    engagement: { h: ['Engagement', 'நிச்சயதார்த்த விழா'], m: ['With the blessings of our elders, please join us for our engagement.', 'பெரியோர்களின் நல்லாசியுடன் நடைபெறும் எங்கள் நிச்சயதார்த்த விழாவிற்கு அன்புடன் அழைக்கிறோம்.'], two: 1, a: ['Bride', 'மணமகள்'], b: ['Groom', 'மணமகன்'], sa: ['Nila', 'நிலா'], sb: ['Karthik', 'கார்த்திக்'], ha: ['Daughter of\nVani and Prakash', 'வாணி பிரகாஷ்\nதம்பதியரின் மகள்'], hb: ['Son of\nDevi and Mohan', 'தேவி மோகன்\nதம்பதியரின் மகன்'], time: '18:30' },
    valaikappu: { h: ['Valaikappu', 'வளைகாப்பு விழா'], m: ['Bangles, blessings and a little one on the way. Please come and bless our mother-to-be.', 'எங்கள் வீட்டு வளைகாப்பு விழாவிற்கு வந்து தாயையும் சேயையும் வாழ்த்த அன்புடன் அழைக்கிறோம்.'], a: ['Mother-to-be', 'தாயாகப் போகிறவர்'], sa: ['Janani', 'ஜனனி'], ha: ['With love from\nJanani and Vignesh', 'அன்புடன்\nஜனனி விக்னேஷ்'], time: '10:30' },
    housewarming: { h: ['Housewarming', 'புதுமனை புகுவிழா'], m: ['Our new home is ready. Come and share the first pongal with us.', 'எங்கள் புதிய இல்லத்தின் புதுமனை புகுவிழாவிற்குத் தங்களை அன்புடன் அழைக்கிறோம்.'], a: ['Home or family name', 'இல்லத்தின் பெயர்'], sa: ['Anbu Illam', 'அன்பு இல்லம்'], ha: ['With love from\nRevathi and Suresh', 'அன்புடன்\nரேவதி சுரேஷ்'], time: '07:30' },
    birthday: { h: ['First birthday', 'முதல் பிறந்தநாள் விழா'], m: ['Our little one is turning one. Come celebrate with us.', 'எங்கள் செல்லக் குழந்தையின் முதல் பிறந்தநாள் விழாவிற்கு அன்புடன் அழைக்கிறோம்.'], a: ['Child’s name', 'குழந்தையின் பெயர்'], sa: ['Aadhira', 'ஆதிரா'], ha: ['With love from\nPriya and Hari', 'அன்புடன்\nபிரியா ஹரி'], time: '18:00' },
    naming: { h: ['Naming ceremony', 'பெயர் சூட்டு விழா'], m: ['Please join us as we name our little one.', 'எங்கள் குழந்தையின் பெயர் சூட்டு விழாவிற்கு அன்புடன் அழைக்கிறோம்.'], a: ['Child’s name', 'குழந்தையின் பெயர்'], sa: ['Aadhira', 'ஆதிரா'], ha: ['With love from\nPriya and Hari', 'அன்புடன்\nபிரியா ஹரி'], time: '10:00' },
    kaathani: { h: ['Kaathani vizha', 'காதணி விழா'], m: ['Please join us for our little one’s ear piercing ceremony.', 'எங்கள் குழந்தையின் காதணி விழாவிற்கு வந்து வாழ்த்த அன்புடன் அழைக்கிறோம்.'], a: ['Child’s name', 'குழந்தையின் பெயர்'], sa: ['Yazhini', 'யாழினி'], ha: ['With love from\nSelvi and Kumar', 'அன்புடன்\nசெல்வி குமார்'], time: '10:00' },
    manjal: { h: ['Manjal neerattu vizha', 'மஞ்சள் நீராட்டு விழா'], m: ['Please join our family and bless our daughter.', 'எங்கள் இல்ல மஞ்சள் நீராட்டு விழாவிற்கு வந்து வாழ்த்த அன்புடன் அழைக்கிறோம்.'], a: ['Daughter’s name', 'மகளின் பெயர்'], sa: ['Tamizhini', 'தமிழினி'], ha: ['With love from\nMalar and Selvam', 'அன்புடன்\nமலர் செல்வம்'], time: '11:00' }
  };
  T.K = function (slug, kind) { var t = T.list && T.list[slug]; return Object.assign({}, T.kind[kind], t && t.k && t.k[kind]); };
  T.sample = function (kind, lang, slug) {
    var K = T.K(slug, kind), i = lang === 'ta' ? 1 : 0;
    return Object.assign({ a: K.sa[i], b: K.two ? K.sb[i] : '', ha: K.ha[i], hb: K.two ? K.hb[i] : '', date: '2027-02-14', time: K.time, venue: ['Sri Mahal', 'ஸ்ரீ மஹால்'][i], addr: ['Avinashi Road, Coimbatore', 'அவிநாசி சாலை, கோயம்புத்தூர்'][i], map: '', msg: K.m[i] }, slug && window.VZ && VZ.samples ? VZ.samples.image(slug, kind, i) : {});
  };

  /* ---------- building blocks ---------- */
  /* Every version is ONE page with all the details. Version 1 keeps both names side by side and leaves room for the artwork;
     version 2 stacks the names one below the other. o.top = first line, o.w = width of the words */
  function where(L, y, w, ink, ac, o) { // date, time, place
    L.push(vec('divider', 540, y, 400), tx('{day}', 540, y + 66, w, 48, 32, 'sans', ink, { up: 1, ls: .14 }), tx('{date}', 540, y + 134, w, 84, o.ds || 68, o.df || 'deepam', ac, { b: o.df ? 1 : 0 }), tx('{time}', 540, y + 202, w, 52, 37, 'sans', ink),
      tx('{venue}', 540, y + 288, w, 72, 52, 'deepam', ac), tx('{addr}', 540, y + 352, w, 66, 34, 'sans', ink, { lh: 1.35 }));
    var k = o.k || 1; if (k !== 1) L.forEach(function (e) { e.y = Math.round(o.top + (e.y - o.top) * k); e.x = Math.round(540 + (e.x - 540) * (e.w * k > w ? 1 : Math.min(k, 1.04))); if (e.s) e.s = Math.round(e.s * k); if (e.h) e.h = Math.round(e.h * k); if (e.w < w) e.w = Math.min(w, Math.round(e.w * k)); });
    var q = o.qr || 160; L.push({ id: 'e' + ++id, k: 'qr', x: 540, y: Math.round(o.top + (y + 392 - o.top) * k + 20 + q / 2), w: q }); return L;
  }
  function side(K, o) { // version 1
    var y = o.top, w = o.w || 860, ink = 'ink', ac = 'accent', nf = o.nf || 'deepam', no = o.no || {}, L = [tx(K.h, 540, y, w * .8, 76, 48, 'cormorant', ink, { b: 1 }), tx('{msg}', 540, y + 108, w * .84, 124, 39, 'cormorant', ink, { lh: 1.28 })];
    if (K.two) { var c = w / 4 + 12, n = w / 2 - 70; L.push(tx('{a}', 540 - c, y + 254, n - 14, 130, o.ns || 104, nf, ac, no), tx('&', 540, y + 258, 90, 80, 62, 'cormorant', 'gold'), tx('{b}', 540 + c, y + 254, n - 14, 130, o.ns || 104, nf, ac, no), tx('{ha}', 540 - c, y + 360 + (nf === 'vibes' ? 22 : 0), n + 20, 88, 31, 'sans', ink, { lh: 1.35 }), tx('{hb}', 540 + c, y + 360 + (nf === 'vibes' ? 22 : 0), n + 20, 88, 31, 'sans', ink, { lh: 1.35 })); }
    else L.push(tx('{a}', 540, y + 252, w, 140, (o.ns || 104) * 1.2, nf, ac, no), tx('{ha}', 540, y + 360 + (nf === 'vibes' ? 34 : nf === 'cormorant' ? 10 : 0), w, 88, 33, 'sans', ink, { lh: 1.35 }));
    return where(L, y + (nf === 'vibes' ? (K.two ? 458 : 470) : 442), w, ink, ac, o);
  }
  function stack(K, o) { // version 2
    var y = o.top, w = o.w || 760, ink = 'ink', ac = 'accent', nf = o.nf || 'deepam', no = o.no || {}, ns = o.ns || 104, L = [tx(K.h, 540, y, w, 76, 48, 'cormorant', ink, { b: 1 }), tx('{msg}', 540, y + 112, w, 128, 40, 'cormorant', ink, { lh: 1.28 })], e;
    if (K.two) { var v = nf === 'vibes' ? 20 : 0; L.push(tx('{a}', 540, y + 258 - v / 2, w, 120, ns, nf, ac, no), tx('{ha}', 540, y + 360 + v / 2, w, 88, 32, 'sans', ink, { lh: 1.35 }), tx('&', 540, y + 440 + v, 100, 66, 56, 'cormorant', 'gold'), tx('{b}', 540, y + 522 + v, w, 120, ns, nf, ac, no), tx('{hb}', 540, y + 624 + v * 2.2, w, 88, 32, 'sans', ink, { lh: 1.35 })); e = 714 + v * 2.2; }
    else { L.push(tx('{a}', 540, y + 300, w, 160, ns * 1.35, nf, ac, no), tx('{ha}', 540, y + 440, w, 96, 35, 'sans', ink, { lh: 1.35 })); e = 560; }
    return where(L, y + e, w, ink, ac, o);
  }

  var EMERALD = { n: 'Emerald', img: 'bg-emerald', paper: '#0B4030', ink: '#F5EBD2', accent: '#F2D48E', gold: '#D9B25F' }, MAROON = { n: 'Maroon', img: 'bg-maroon', paper: '#6E0F1A', ink: '#FBE9CF', accent: '#F6D489', gold: '#E2B457' },
      NAVY = { n: 'Navy', img: 'bg-navy', paper: '#101E4E', ink: '#EEF0F8', accent: '#F3D58F', gold: '#D9B25F' }, IVORY = { n: 'Ivory', img: 'bg-ivory', paper: '#F7F1E2', ink: '#4A1A14', accent: '#7E1420', gold: '#B07A2A' };

  /* ---------- the templates: one for every printed card, in the same theme ---------- */
  T.list = {
    'vinayagar-window': { pals: [{ n: 'Rose sandal', img: 'bg-damask', paper: '#E4D1BE', ink: '#43241C', accent: '#7E1420', gold: '#B07A2A' }, Object.assign({}, MAROON, { fill: 'rgba(94,10,22,.92)' }), Object.assign({}, EMERALD, { fill: 'rgba(8,50,37,.92)' })], make: function (K) {
      return [{ bg: {}, els: [vec('panel', 540, 960, 940, 'gold', { h: 1780 }), art('ganesha', 540, 420, 330)].concat(side(K, { top: 760, k: 1.08, w: 800, nf: 'cormorant', ns: 96, no: { b: 1 }, qr: 130 })) },
        { bg: {}, els: [vec('panel', 540, 960, 940, 'gold', { h: 1780 }), art('ganesha', 540, 300, 190)].concat(stack(K, { top: 500, k: 1.05, w: 760, nf: 'cormorant', ns: 100, no: { b: 1 }, qr: 120 })) }];
    } },
    'peacock-and-kolam': { pals: [{ n: 'Ivory', paper: '#FDF8EE', ink: '#1F3322', accent: '#15401F', gold: '#B8963E' }, { n: 'Sandal', paper: '#FAEFD9', ink: '#4A1A14', accent: '#7E1420', gold: '#B9822B' }, { n: 'Sky', paper: '#EAF3F4', ink: '#17363F', accent: '#125363', gold: '#A98A3F' }, { n: 'Blush', paper: '#FBEDE8', ink: '#552029', accent: '#96283E', gold: '#BD8A48' }], make: function (K) {
      return [{ bg: {}, els: [art('marigold', 540, 232, 1082)].concat(side(K, { top: 440, w: 860, ns: 100, qr: 170 }), [art('peacock-banana', 195, 1557, 390), art('banana', 915, 1654, 330)]) },
        { bg: {}, els: [art('marigold', 540, 160, 1082)].concat(stack(K, { top: 330, w: 760, qr: 190 }), [art('peacock-banana', 150, 1665, 300), art('banana', 965, 1735, 230)]) }];
    } },
    'emerald-gopuram': { pals: [EMERALD, MAROON, NAVY, IVORY], make: function (K) {
      return [{ bg: {}, els: [art('filigree', 540, 212, 1090), art('gopuram-gold', 540, 1500, 560)].concat(side(K, { top: 320, k: 1.05, w: 800, nf: 'vibes', ns: 116, qr: 150 }), [art('garden-ivory', 540, 1690, 1080)]) },
        { bg: {}, els: [art('filigree', 540, 212, 1090)].concat(stack(K, { top: 380, w: 720, nf: 'vibes', ns: 118, qr: 180 }), [art('corner-ivory', 165, 1734, 330), art('corner-ivory', 915, 1734, 330, { fl: 1 })]) }];
    } },
    'navy-kattam': { pals: [NAVY, Object.assign({}, MAROON, { tile: ['rgba(220,70,80,.30)', 'rgba(30,0,6,.5)'] }), Object.assign({}, EMERALD, { tile: ['rgba(70,170,120,.30)', 'rgba(0,18,12,.5)'] })], make: function (K) {
      return [{ bg: { pat: 'kattam' }, els: [art('m-gopuram', 540, 350, 170)].concat(side(K, { top: 540, k: 1.07, w: 740, nf: 'vibes', ns: 104, qr: 180 })) },
        { bg: { pat: 'kattam' }, els: stack(K, { top: 320, k: 1.06, w: 700, nf: 'vibes', ns: 116, qr: 200 }) }];
    } },
    'vel-and-peacock': { pals: [{ n: 'Sandal', img: 'bg-beige', paper: '#F5ECDB', ink: '#4A2A18', accent: '#8A4F12', gold: '#B07A2A' }, Object.assign({}, IVORY, { ink: '#1F3B30', accent: '#1F6B5C', gold: '#B07A2A' }), { n: 'Rose', paper: '#FBE9E2', ink: '#5A1B2A', accent: '#A02844', gold: '#C08A45' }], make: function (K) {
      return [{ bg: {}, els: [art('bell-garland', 540, 262, 1080), art('murugan', 540, 500, 420)].concat(side(K, { top: 900, w: 860, ns: 100, qr: 140 })) },
        { bg: {}, els: [art('vel', 540, 180, 170)].concat(stack(K, { top: 396, w: 740, qr: 180 }), [art('mayil', 115, 1730, 230), art('mayil', 965, 1730, 230, { fl: 1 })]) }];
    } },
    'kumkum-garden': { pals: [MAROON, IVORY, EMERALD, NAVY], make: function (K) {
      return [{ bg: {}, els: [vec('frame', 540, 960, 1000, 'gold', { h: 1840 })].concat(side(K, { top: 250, k: 1.12, w: 800, nf: 'vibes', ns: 118, qr: 160 }), [art('garden-maroon', 540, 1650, 1080)]) },
        { bg: {}, els: [vec('frame', 540, 960, 1000, 'gold', { h: 1840 })].concat(stack(K, { top: 240, k: 1.1, w: 740, nf: 'vibes', ns: 122, qr: 190 }), [art('corner-maroon', 165, 1734, 330), art('corner-maroon', 915, 1734, 330, { fl: 1 })]) }];
    } },
    'neelam-garden': { pals: [Object.assign({}, IVORY, { ink: '#1B2750', accent: '#14265E' }), NAVY], make: function (K) {
      return [{ bg: {}, els: [art('corner-navy', 210, 240, 420, { r: 180, fl: 1 }), art('corner-navy', 870, 240, 420, { r: 180 }), art('corner-navy', 230, 1660, 460), art('corner-navy', 850, 1660, 460, { fl: 1 })].concat(side(K, { top: 530, k: 1.08, w: 860, ns: 90, no: { up: 1, b: 1 }, qr: 170 })) },
        { bg: {}, els: stack(K, { top: 210, k: 1.14, w: 780, qr: 200 }).concat([art('corner-navy', 175, 1723, 350), art('corner-navy', 905, 1723, 350, { fl: 1 })]) }];
    } }
  };
  /* ---------- flat card artwork: one painting per design (assets/art/bg-r-….jpg) that runs right to the page edges, with only the words kept inside a margin ----------
     h: height of the painting at 1080 wide. c: the row that is repeated to make it as tall as a phone. b: clear part, as
     [left, from the top, right, up from the bottom]. Made for the phone shape only, so the painting is never cropped or squeezed */
  function fit(L, b) {
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    L.forEach(function (e) { var w = e.w / 2, h = (e.h || e.w * (e.k === 'vec' ? VZD.vec[e.a].r : 1)) / 2; x0 = Math.min(x0, e.x - w); x1 = Math.max(x1, e.x + w); y0 = Math.min(y0, e.y - h); y1 = Math.max(y1, e.y + h); });
    var B = [b[0] * 1080, b[1], b[2] * 1080, 1920 - b[3]], k = Math.min(1.12, (B[2] - B[0]) / (x1 - x0), (B[3] - B[1]) / (y1 - y0)), cx = (B[0] + B[2]) / 2, cy = (B[1] + B[3]) / 2;
    L.forEach(function (e) { e.x = Math.round(cx + (e.x - (x0 + x1) / 2) * k); e.y = Math.round(cy + (e.y - (y0 + y1) / 2) * k); e.w = Math.round(e.w * k); if (e.h) e.h = Math.round(e.h * k); if (e.s) e.s = Math.round(e.s * k); });
    /* the map code only shows once a map link is typed, so the words sit a little lower, where the eye expects them */
    var q = L.filter(function (e) { return e.k === 'qr'; })[0]; if (q) L.forEach(function (e) { if (e !== q) e.y += Math.round(q.w * .45); });
    return L;
  }
  function card(slug, o) {
    var pals = o.inks.map(function (p) { return { n: p[0], img: 'bg-r-' + slug, paper: o.paper, ink: p[1], accent: p[2], gold: p[3] }; });
    T.list[slug] = { pals: pals, card: 1, k: o.k, make: function (K) {
      var bg = function () { return { card: { c: o.c, d: o.d } }; }, st = { top: 0, w: 780, nf: o.nf, ns: o.ns || 100, qr: 130 };
      return [{ bg: bg(), els: fit(side(K, st), o.b) }, { bg: bg(), els: fit(stack(K, Object.assign({}, st, { w: 720 })), o.b) }];
    } };
  }
  var DARK = [['Classic', '#2E2118', '#7A1F2B', '#A87A2C'], ['Forest', '#1F2E22', '#1F5138', '#A87A2C']], LIGHT = [['Gold', '#FBF3E2', '#F6D489', '#E2B457'], ['White', '#FFFFFF', '#FFFFFF', '#E2B457']];
  var nikah = { h: ['Nikah', 'நிக்காஹ் அழைப்பிதழ்'], m: ['By the grace of Allah, our families invite you to our nikah.', 'இறைவன் அருளால் நடைபெறும் எங்கள் நிக்காஹ் விழாவிற்கு அன்புடன் அழைக்கிறோம்.'], sa: ['Aisha', 'ஆயிஷா'], sb: ['Imran', 'இம்ரான்'], ha: ['Daughter of\nFathima and Rahman', 'பாத்திமா ரஹ்மான்\nதம்பதியரின் மகள்'], hb: ['Son of\nZainab and Ibrahim', 'ஜைனப் இப்ராஹிம்\nதம்பதியரின் மகன்'], time: '11:00' },
    church = { h: ['Holy matrimony', 'திருமண அழைப்பிதழ்'], m: ['With God’s blessing, our families invite you to our wedding.', 'கர்த்தரின் கிருபையால் நடைபெறும் எங்கள் திருமண விழாவிற்கு அன்புடன் அழைக்கிறோம்.'], sa: ['Angela', 'ஏஞ்சலா'], sb: ['Joshua', 'ஜோஷுவா'], ha: ['Daughter of\nMary and Thomas', 'மேரி தாமஸ்\nதம்பதியரின் மகள்'], hb: ['Son of\nStella and David', 'ஸ்டெல்லா டேவிட்\nதம்பதியரின் மகன்'], time: '16:00' };
  var eng = function (K) { return { sa: K.sa, sb: K.sb, ha: K.ha, hb: K.hb }; };
  card('rose-arch', { paper: '#183325', c: 760, b: [.2, 520, .8, 430], inks: DARK, nf: 'vibes', k: { wedding: nikah } });
  card('ivory-garden', { paper: '#ECDFC9', c: 740, b: [.15, 240, .85, 430], inks: DARK, nf: 'vibes', k: { wedding: nikah, engagement: eng(nikah) } });
  card('lily-garden', { paper: '#96AABD', c: 560, b: [.11, 130, .89, 660], inks: [['Navy', '#14233F', '#0F2556', '#6B4A17'], ['Wine', '#3A1420', '#6B1730', '#6B4A17']], nf: 'vibes', k: { wedding: church, engagement: eng(church) } });
  card('temple-car', { paper: '#F4E7D6', c: 900, b: [.11, 120, .89, 915], inks: [['Kumkum', '#4A1A14', '#8A1420', '#A87A2C'], DARK[1]] });
  card('thamboolam', { paper: '#0F514E', c: 900, b: [.15, 130, .85, 880], inks: LIGHT, nf: 'vibes' });
  card('cradle', { paper: '#CF8A80', c: 900, b: [.12, 130, .88, 900], inks: [['Wine', '#3A0F14', '#6E0F1A', '#6E3A12'], ['Deep green', '#14291D', '#12402A', '#6E3A12']] });
  card('green-canopy', { paper: '#AE8D9D', c: 900, b: [.12, 130, .88, 780], inks: [['Plum', '#2E0F24', '#4E123A', '#5A3408'], ['Deep green', '#14291D', '#12402A', '#5A3408']] });
  card('village-temple', { paper: '#CA6538', c: 900, b: [.12, 130, .88, 720], inks: [['Brown', '#2A0E05', '#3D0A04', '#5A2A00'], ['Cream', '#FFF6E6', '#FFF1C4', '#FFE08A']] });
  card('little-krishna', { paper: '#86A6BC', c: 900, b: [.13, 130, .87, 820], inks: [['Navy', '#0E1F36', '#0B2450', '#5A3F0A'], ['Wine', '#3A0F14', '#6E0F1A', '#5A3F0A']] });
  card('pudhumanai', { paper: '#F2E2C9', c: 900, b: [.11, 130, .89, 640], inks: [['Kumkum', '#4A1A14', '#8A1420', '#A87A2C'], DARK[1]] });

  /* ---------- save the date ----------
     Every design has its own lettering and its own arrangement, and the words always fill the clear part of the painting.
     b: that clear part as [left, top, right, bottom] in page pixels. f: lettering for head, names, date and small lines.
     l: the two arrangements to offer, from SDL below. An arrangement is a stack of rows [words, height, role, colour, options];
     a row can also hold side by side cells: { h: height, row: [[share, stack], ...] } */
  var SD = { h: ['Save the date', 'நாள் குறித்தாச்சு'], h1: ['Save', 'நாள்'], h2: ['the', '❀'], h3: ['Date', 'குறித்தாச்சு'], h23: ['the Date', 'குறித்தாச்சு'], and: ['and', 'மற்றும்'], who: ['Who', 'யார்'], when: ['When', 'எப்போது'], where: ['Where', 'எங்கே'] };
  var SDK = { wedding: Object.assign({}, SD, { m: ['for the wedding of', 'எங்கள் திருமண நாள்'], m2: ['are getting married', 'திருமணம்'] }), engagement: Object.assign({}, SD, { m: ['for the engagement of', 'எங்கள் நிச்சயதார்த்த நாள்'], m2: ['are getting engaged', 'நிச்சயதார்த்தம்'] }) };
  var SDL = {
    names: function (K) { return [K.h && [K.h, 9, 's', 'ink', { up: 1, ls: .1 }], ['{a}', 21, 'n', 'accent'], ['&', 8, 'n', 'gold'], ['{b}', 21, 'n', 'accent'], ['{dd} {mon} {yyyy}', 15, 'd', 'ink'], ['{day}, {time}', 8, 's', 'ink'], ['{venue}', 11, 'n', 'accent'], ['{addr}', 7, 's', 'ink']]; },
    letter: function (K) { return [K.h && [K.h, 9, 's', 'ink', { up: 1, ls: .08 }], ['{a}', 24, 'n', 'accent', { k: 1 }], [K.and, 9, 'n', 'gold', { k: .7 }], ['{b}', 24, 'n', 'accent', { k: 1 }], ['div', 5], ['{dd} {mon} {yyyy}', 13, 'd', 'ink'], ['{day}, {time}', 8, 's', 'ink'], ['{venue}', 11, 'd', 'accent'], ['{addr}', 7, 's', 'ink']]; },
    poster: function (K) { return [[K.h1, 22, 'h', 'accent', { k: 1 }], [K.h2, 11, 'h', 'gold'], [K.h3, 22, 'h', 'accent', { k: 1 }], ['{a} & {b}', 13, 'n', 'ink'], ['{dd} {mon} {yyyy}', 13, 'd', 'accent'], ['{day}, {time}', 8, 's', 'ink'], ['{venue}', 11, 'n', 'accent'], ['{addr}', 7, 's', 'ink']]; },
    left: function (K) { return [[K.h, 11, 'h', 'gold', { al: 'left' }], ['{a}', 23, 'n', 'accent', { al: 'left', k: 1 }], ['& {b}', 23, 'n', 'accent', { al: 'left', k: 1 }], ['{dd} {mon} {yyyy}', 14, 'd', 'ink', { al: 'left' }], ['{day}, {time}', 8, 's', 'ink', { al: 'left' }], ['{venue}', 11, 'd', 'accent', { al: 'left' }], ['{addr}', 8, 's', 'ink', { al: 'left' }]]; },
    label: function (K) { return [[K.h, 13, 'h', 'gold'], ['{a}', 16, 'n', 'accent'], ['& {b}', 16, 'n', 'accent'], ['{dd}', 34, 'd', 'ink', { k: 1.05 }], ['{mon} {yyyy}', 13, 'd', 'accent'], ['{day}, {time}', 8, 's', 'ink'], ['{venue}', 11, 'n', 'accent'], ['{addr}', 7, 's', 'ink']]; },
    line: function (K) { return [[K.h, 13, 'h', 'ink', { w: .74 }], ['{a} & {b}', 15, 'n', 'accent', { w: .96 }], ['{d2}.{m2}.{y2}', 27, 'd', 'accent', { k: 1 }], ['{day}, {time}', 9, 's', 'ink', { w: .9 }], ['{venue}', 11, 'n', 'accent', { w: .8 }], ['{addr}', 7, 's', 'ink', { w: .66 }]]; },
    numbers: function (K) { return [{ h: 72, row: [[.43, [['{d2}', 1, 'd', 'accent', { al: 'left', k: 1.12 }], ['{m2}', 1, 'd', 'gold', { al: 'left', k: 1.12 }], ['{y2}', 1, 'd', 'accent', { al: 'left', k: 1.12 }]]], [.04, []], [.53, [[K.h1, 14, 'h', 'ink', { al: 'left' }], [K.h23, 14, 'h', 'ink', { al: 'left' }], ['{a}', 17, 'n', 'accent', { al: 'left' }], ['& {b}', 17, 'n', 'accent', { al: 'left' }], ['{day}', 9, 's', 'ink', { al: 'left' }], ['{time}', 9, 's', 'ink', { al: 'left' }]]]] }, ['{venue}', 13, 'n', 'gold', { al: 'left' }], ['{addr}', 9, 's', 'ink', { al: 'left' }]]; },
    split: function (K) { return [[K.h, 24, 'h', 'accent', { k: 1 }], ['{a} & {b}', 18, 'n', 'ink'], { h: 36, row: [[.40, [['{dd}', 1, 'd', 'accent', { k: 1.2 }]]], [.60, [['{mon}', 15, 'd', 'gold', { al: 'left', k: .95 }], ['{yyyy}', 13, 'd', 'gold', { al: 'left', k: .95 }], ['{day}, {time}', 8, 's', 'ink', { al: 'left' }]]]] }, ['{venue}', 12, 'n', 'accent'], ['{addr}', 8, 's', 'ink']]; },
    three: function (K) { return [[K.h1, 19, 'h', 'accent', { k: 1 }], [K.h23, 19, 'h', 'accent', { k: 1 }], ['{a} & {b}', 12, 'n', 'ink'], { h: 24, row: [[.31, [['{day}', 1, 's', 'ink', { k: .3 }]]], [.38, [['{dd}', 1, 'd', 'accent', { k: 1.1 }]]], [.31, [['{time}', 1, 's', 'ink', { k: .3 }]]]] }, ['{mon} {yyyy}', 11, 'd', 'accent'], ['{venue}', 10, 'n', 'ink'], ['{addr}', 7, 's', 'ink']]; },
    tall: function (K) { return [[K.h, 12, 'h', 'ink'], ['{a} & {b}', 14, 'n', 'accent'], ['{dd}', 30, 'd', 'accent', { k: 1.1 }], ['{mon}', 17, 'd', 'gold', { k: 1 }], ['{yyyy}', 14, 'd', 'accent', { k: .95 }], ['{day}, {time}', 8, 's', 'ink'], ['{venue}', 11, 'n', 'accent'], ['{addr}', 7, 's', 'ink']]; },
    lesson: function (K) { var q = function (l, a, b) { return { h: 22, row: [[.27, [[l, 1, 's', 'gold', { al: 'left', k: .36 }]]], [.73, [[a, 13, 'n', 'ink', { al: 'left' }], [b, 9, 's', 'ink', { al: 'left' }]]]] }; }; return [[K.h, 21, 'h', 'accent', { k: 1 }], q(K.who, '{a} & {b}', K.m2), q(K.when, '{dd} {mon} {yyyy}', '{day}, {time}'), q(K.where, '{venue}', '{addr}')]; }
  };
  function fill(L, x, y, w, h, rows, o) {
    rows = rows.filter(Boolean); var sum = rows.reduce(function (a, r) { return a + (r.h || r[1]); }, 0), at = y;
    rows.forEach(function (r) {
      var rh = (r.h || r[1]) / sum * h;
      if (r.row) { var cx = x; r.row.forEach(function (c) { fill(L, cx, at, w * c[0], rh, c[1], o); cx += w * c[0]; }); }
      else if (r[0] === 'div') L.push(vec('divider', x + w / 2, at + rh / 2, w * .6));
      else { var q = Object.assign({ one: 1 }, (o.o || {})[r[2]], r[4]), k = (q.k || .84) * ((o.z || {})[r[2]] || 1), rw = w * (r[0] === '{addr}' && o.a || q.w || 1); delete q.k; delete q.w; if (o.sh) q.sh = o.sh;
        var c = o.c && o.c[r[3]] || r[3]; L.push(tx(r[0], Math.round(x + w / 2), Math.round(at + rh / 2), Math.round(rw), Math.round(rh * 1.3), Math.round(rh * k), o.f[r[2]], c, q)); }
      at += rh;
    }); return L;
  }
  function lk(n, t, x, y, w, h, s, f, c, c2, q) { return Object.assign(tx(t, x, y, w, h, s, f, c, { one: 1 }), { lock: n, lf: f }, c2 ? { c2: c2 } : {}, q || {}); }
  function savedate(slug, o) {
    T.list[slug] = { card: 1, k: SDK, pals: o.inks.map(function (p) { return { n: p[0], img: 'bg-r-' + slug, paper: o.paper, ink: p[1], accent: p[2], gold: p[3] }; }), make: function (K) {
      if (o.set) { var L0 = o.set(K); L0.push({ id: 'e' + ++id, k: 'qr', x: o.q[0], y: o.q[1], w: 150 }); return [{ bg: { card: { c: 900 } }, els: L0 }]; }
      return o.l.map(function (n) { var b = o.b, L = [], k = o.cap ? Object.assign({}, K, { h: '' }) : K; if (o.cap) L.push(tx(K.h, o.cap[0], o.cap[1], o.cap[2], 130, o.cap[3], o.f.h, o.cap[4], { one: 1, up: 1, ls: .03 }));
        fill(L, b[0], b[1], b[2] - b[0], b[3] - b[1], SDL[n](k).filter(function (r) { return r && (r.h || r[0]); }), o); L.push({ id: 'e' + ++id, k: 'qr', x: o.q[0], y: o.q[1], w: 150 }); return { bg: { card: { c: 900 }, shade: o.shade }, els: L }; });
    } };
  }
  savedate('milestone', { paper: '#3E9BAA', q: [800, 1340], inks: [['Maroon', '#262019', '#8E1F1A', '#B07A1E'], ['Teal', '#262019', '#0B535C', '#B07A1E']], set: function (K) { return [
    tx(K.h, 572, 317, 620, 70, 42, 'jost', '#3A2803', { one: 1, up: 1, ls: .24 }), tx('{a}', 572, 524, 700, 160, 114, 'playfair', 'accent', { one: 1, up: 1, ls: .1 }), tx('&', 572, 640, 200, 120, 92, 'playfairi', 'gold'), tx('{b}', 572, 746, 700, 160, 114, 'playfair', 'accent', { one: 1, up: 1, ls: .1 }),
    vec('divider', 572, 852, 380), tx('{dd} {mon} {yyyy}', 572, 922, 690, 100, 68, 'playfair', 'ink', { one: 1 }), tx('{day}, {time}', 572, 1008, 690, 66, 43, 'jost', 'ink', { one: 1 }), tx('{venue}', 572, 1074, 690, 66, 43, 'jost', 'ink', { one: 1 }), tx('{addr}', 572, 1136, 690, 66, 43, 'jost', 'ink', { one: 1 })]; } });
  savedate('silk-letter', { paper: '#0E3B2A', q: [880, 1560], inks: [['Wine', '#33251C', '#7C1420', '#8A5E17'], ['Emerald', '#22302A', '#0F4A35', '#8A5E17']], set: function (K) { return [
    tx(K.h, 385, 215, 650, 210, 158, 'pinyon', '#F6E3B4', { one: 1 }), tx('{a}', 480, 640, 720, 310, 245, 'pinyon', 'accent', { one: 1 }), tx(K.and, 300, 800, 220, 120, 88, 'pinyon', 'gold', { one: 1 }), tx('{b}', 565, 905, 720, 310, 245, 'pinyon', 'accent', { one: 1 }),
    vec('divider', 527, 1122, 420), tx('{dd} {mon} {yyyy}', 527, 1215, 740, 110, 88, 'cormorant', 'ink', { one: 1, b: 1 }), tx('{day}, {time}', 527, 1318, 740, 76, 58, 'cormorant', 'ink', { one: 1, b: 1 }),
    tx('{venue}', 560, 1590, 480, 90, 74, 'cormorant', '#F6E3B4', { one: 1, b: 1 }), tx('{addr}', 560, 1670, 480, 64, 48, 'cormorant', '#FFFFFF', { one: 1, b: 1 })]; } });
  savedate('bougainvillea', { paper: '#EE6F62', q: [540, 1640], inks: [['Cream', '#FFFFFF', '#FFF9EC', '#FFF3C4'], ['Gold', '#FFFFFF', '#FFF0BE', '#FFF9EC']], set: function (K) { return [
    tx(K.h, 540, 470, 540, 130, 100, 'parisienne', 'gold', { one: 1 }), tx('{a}', 540, 628, 560, 170, 138, 'yeseva', 'accent', { one: 1 }), tx('& {b}', 540, 776, 560, 170, 138, 'yeseva', 'accent', { one: 1 }),
    vec('divider', 540, 892, 360), tx('{dd} {mon} {yyyy}', 540, 974, 560, 90, 62, 'yeseva', 'ink', { one: 1 }), tx('{day}, {time}', 540, 1056, 540, 64, 44, 'jost', 'ink', { one: 1 }), tx('{venue}', 540, 1160, 540, 74, 54, 'yeseva', 'gold', { one: 1 }), tx('{addr}', 540, 1230, 540, 64, 44, 'jost', 'ink', { one: 1 })]; } });
  savedate('backwater', { paper: '#2C2560', q: [900, 1790], shade: 'rgba(24,14,60,.55)', inks: [['Cream', '#FFFFFF', '#FFF7E6', '#FFD98A'], ['Gold', '#FFFFFF', '#FFDF94', '#FFFFFF']], set: function (K) { var s = { one: 1, sh: 'rgba(30,10,50,.8)' }; return [
    tx(K.h, 540, 262, 800, 120, 92, 'allura', 'gold', s), tx('{a}', 540, 420, 920, 220, 176, 'dmserif', 'accent', s), tx('& {b}', 540, 600, 920, 220, 176, 'dmserif', 'accent', s),
    tx('{dd} {mon} {yyyy}', 540, 762, 860, 110, 84, 'dmserif', 'ink', s), tx('{day}, {time}', 540, 858, 820, 72, 50, 'jost', 'ink', s), tx('{venue}', 540, 1500, 760, 90, 72, 'dmserif', 'gold', s), tx('{addr}', 540, 1582, 760, 68, 48, 'jost', 'ink', s)]; } });
  savedate('matchbox', { paper: '#E8B32C', q: [540, 1640], inks: [['Vermilion', '#1C2340', '#C22A1A', '#17603B'], ['Green', '#1C2340', '#17603B', '#C22A1A']], set: function (K) { return [
    lk('leaf', K.h, 540, 765, 500, 370, 80, 'yatra', 'accent'),
    tx('{a}', 540, 1030, 580, 172, 132, 'yatra', 'ink', { one: 1 }),
    tx('& {b}', 540, 1162, 580, 172, 132, 'yatra', 'ink', { one: 1 }),
    tx('{dd} {mon} {yyyy}', 540, 1292, 580, 91, 70, 'yatra', 'gold', { one: 1 }),
    tx('{day}, {time}', 540, 1374, 560, 62, 48, 'jost', 'ink', { one: 1 }),
    tx('{venue}', 540, 1466, 560, 91, 70, 'yatra', 'accent', { one: 1 }),
    tx('{addr}', 540, 1546, 520, 57, 44, 'jost', 'ink', { one: 1 })]; } });
  savedate('paper-moon', { paper: '#16213F', q: [540, 1180], inks: [['Night', '#2A2338', '#1C2A55', '#8A4E0C'], ['Plum', '#2A2338', '#5A1638', '#8A4E0C']], set: function (K) { return [
    lk('fine', K.h, 540, 272, 500, 360, 80, 'marcellus', 'accent'),
    tx('{a} & {b}', 540, 508, 820, 130, 100, 'cinzeldeco', 'accent', { one: 1 }),
    tx('{dd} {mon} {yyyy}', 540, 620, 800, 114, 88, 'marcellus', 'gold', { one: 1 }),
    tx('{day}, {time}', 540, 715, 700, 68, 52, 'marcellus', 'ink', { one: 1 }),
    tx('{venue}', 540, 805, 640, 81, 62, 'marcellus', 'accent', { one: 1 }),
    tx('{addr}', 540, 880, 560, 60, 46, 'marcellus', 'ink', { one: 1 })]; } });
  savedate('brass-plate', { paper: '#4A0A14', q: [880, 1560], inks: [['Wine', '#240705', '#3E040C', '#FFF6DC'], ['Black', '#1A1106', '#1A1106', '#FFF6DC']], set: function (K) { return [
    lk('cross', K.h, 540, 392, 480, 340, 64, 'cinzel', 'accent'),
    tx('{a} & {b}', 540, 640, 820, 120, 92, 'cinzel', 'accent', { one: 1, up: 1 }),
    tx('{dd} {mon} {yyyy}', 540, 750, 740, 91, 70, 'cinzel', 'ink', { one: 1 }),
    tx('{day}, {time}', 540, 840, 600, 65, 50, 'cinzel', 'ink', { one: 1 }),
    tx('{venue}', 540, 1520, 800, 101, 78, 'cinzel', '#F2CE86', { one: 1 }),
    tx('{addr}', 540, 1604, 800, 62, 48, 'cinzel', '#FFF1DC', { one: 1 })]; } });
  savedate('egret-lotus', { paper: '#FBF7F2', q: [590, 1400], inks: [['Rose', '#2F3A3C', '#A12F54', '#7C5D22'], ['Lotus leaf', '#2F3A3C', '#1F565C', '#7C5D22']], set: function (K) { return [
    lk('brush', K.h, 545, 385, 640, 520, 110, 'parisienne', 'accent'),
    tx('{a}', 550, 730, 600, 195, 150, 'parisienne', 'ink', { one: 1 }),
    tx('& {b}', 560, 875, 600, 195, 150, 'parisienne', 'ink', { one: 1 }),
    tx('{dd} {mon} {yyyy}', 550, 1005, 600, 104, 80, 'cormorant', 'accent', { one: 1, b: 1 }),
    tx('{day}, {time}', 550, 1085, 560, 70, 54, 'cormorant', 'ink', { one: 1, b: 1 }),
    tx('{venue}', 550, 1175, 560, 83, 64, 'cormorant', 'accent', { one: 1, b: 1 }),
    tx('{addr}', 550, 1242, 540, 65, 50, 'cormorant', 'ink', { one: 1, b: 1 })]; } });
  savedate('terrace-stars', { paper: '#101A44', q: [560, 1740], inks: [['Gold', '#FFFFFF', '#F6D894', '#FFC27A'], ['White', '#FFFFFF', '#FFFFFF', '#F6D894']], set: function (K) { return [
    lk('tail', K.h, 540, 410, 680, 490, 100, 'josefin', 'accent', 0, { sh: 'rgba(5,8,34,.8)' }),
    tx('{a} & {b}', 540, 730, 900, 140, 108, 'josefin', 'ink', { one: 1, up: 1, ls: .03, sh: 'rgba(5,8,34,.8)' }),
    tx('{dd} {mon} {yyyy}', 540, 842, 860, 99, 76, 'josefin', 'accent', { one: 1, sh: 'rgba(5,8,34,.8)' }),
    tx('{day}, {time}', 540, 926, 800, 65, 50, 'josefin', 'ink', { one: 1, sh: 'rgba(5,8,34,.8)' }),
    tx('{venue}', 540, 1012, 800, 83, 64, 'josefin', 'accent', { one: 1, sh: 'rgba(5,8,34,.8)' }),
    tx('{addr}', 540, 1082, 800, 62, 48, 'josefin', 'ink', { one: 1, sh: 'rgba(5,8,34,.8)' })]; } });
  savedate('ring-day', { paper: '#3A1130', q: [540, 1820], inks: [['Gold', '#FFF3DE', '#F9CF7A', '#FFB25B'], ['Ivory', '#FFF3DE', '#FFF6E4', '#FFB25B']], set: function (K) { return [
    lk('heart', K.h, 540, 478, 420, 410, 90, 'fraunces', 'accent'),
    tx('{a} & {b}', 540, 742, 900, 135, 104, 'fraunces', 'ink', { one: 1 }),
    tx('{dd} {mon} {yyyy}', 540, 842, 860, 96, 74, 'fraunces', 'accent', { one: 1 }),
    tx('{day}, {time}', 540, 916, 800, 60, 46, 'jost', 'ink', { one: 1 }),
    tx('{venue}', 540, 982, 800, 68, 52, 'fraunces', 'accent', { one: 1 }),
    tx('{addr}', 540, 1036, 700, 55, 42, 'jost', 'ink', { one: 1 })]; } });
  savedate('palace-mural', { paper: '#D9B47C', q: [540, 1340], inks: [['Red oxide', '#3A1F12', '#7E1E12', '#1E4A3A'], ['Indigo', '#2A2018', '#1E3358', '#7E1E12']], set: function (K) { return [
    lk('curl', K.h, 545, 535, 500, 505, 90, 'rozha', 'accent'),
    tx('{a} & {b}', 540, 862, 640, 120, 92, 'rozha', 'gold', { one: 1 }),
    tx('{dd} {mon} {yyyy}', 540, 962, 640, 96, 74, 'rozha', 'accent', { one: 1 }),
    tx('{day}, {time}', 540, 1040, 600, 73, 56, 'cormorant', 'ink', { one: 1, b: 1 }),
    tx('{venue}', 540, 1122, 600, 83, 64, 'rozha', 'accent', { one: 1 }),
    tx('{addr}', 540, 1178, 430, 65, 50, 'cormorant', 'ink', { one: 1, b: 1 })]; } });
  savedate('chalk-slate', { paper: '#4FB3AE', q: [540, 1260], inks: [['Chalk', '#FFFFFF', '#FFFFFF', '#FFD65E'], ['Yellow chalk', '#FFFFFF', '#FFE28A', '#FFB38A']], set: function (K) { return [
    lk('pen', K.h, 545, 500, 700, 330, 110, 'kalam', 'gold'),
    tx('{a} & {b}', 545, 690, 740, 146, 112, 'kalam', 'accent', { one: 1 }),
    tx('{dd} {mon} {yyyy}', 545, 808, 740, 107, 82, 'kalam', 'gold', { one: 1 }),
    tx('{day}, {time}', 545, 892, 700, 70, 54, 'kalam', 'ink', { one: 1 }),
    tx('{venue}', 545, 972, 700, 83, 64, 'kalam', 'gold', { one: 1 }),
    tx('{addr}', 545, 1036, 680, 62, 48, 'kalam', 'ink', { one: 1 })]; } });
  T.make = function (slug, kind, lang) {
    var t = T.list[slug], it = VZ.find('digital', slug); if (!t) return null; kind = kind || it.fn[0]; id = 0;
    return { v: 2, t: slug, kind: kind, lang: lang || 'en', pi: 0, pal: Object.assign({}, t.pals[0]), f: T.sample(kind, lang, slug), pages: t.make(T.K(slug, kind)).map(function (p) { if (!p.bg) p.bg = {}; return p; }) };
  };
  if (window.VZD) { var c0 = VZD.paint; VZD.paint = function (x, d, i, o) { var b = d.pages[i].bg, s = b.shade; if (s === 'shade') b = d.pages[i].bg = Object.assign({}, b, { shade: d.pal.shade || 'rgba(74,12,34,.7)' }); var r = c0(x, d, i, o); if (s === 'shade') d.pages[i].bg = Object.assign({}, b, { shade: 'shade' }); return r; }; }
})();
