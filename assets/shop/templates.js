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
  T.sample = function (kind, lang) {
    var K = T.kind[kind], i = lang === 'ta' ? 1 : 0;
    return { a: K.sa[i], b: K.two ? K.sb[i] : '', ha: K.ha[i], hb: K.two ? K.hb[i] : '', date: '2027-02-14', time: K.time, venue: ['Sri Mahal', 'ஸ்ரீ மஹால்'][i], addr: ['Avinashi Road, Coimbatore', 'அவிநாசி சாலை, கோயம்புத்தூர்'][i], map: '', msg: K.m[i] };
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
      return [{ bg: {}, els: [art('marigold', 540, 226, 1050)].concat(side(K, { top: 440, w: 860, ns: 100, qr: 170 }), [art('peacock-banana', 215, 1560, 390), art('banana', 905, 1650, 330)]) },
        { bg: {}, els: [art('marigold', 540, 130, 900)].concat(stack(K, { top: 330, w: 760, qr: 190 }), [art('peacock-banana', 150, 1665, 300), art('banana', 965, 1735, 230)]) }];
    } },
    'emerald-gopuram': { pals: [EMERALD, MAROON, NAVY, IVORY], make: function (K) {
      return [{ bg: {}, els: [art('filigree', 540, 222, 1040), art('gopuram-gold', 540, 1500, 560)].concat(side(K, { top: 320, k: 1.05, w: 800, nf: 'vibes', ns: 116, qr: 150 }), [art('garden-ivory', 540, 1690, 1080)]) },
        { bg: {}, els: [art('filigree', 540, 222, 1040)].concat(stack(K, { top: 380, w: 720, nf: 'vibes', ns: 118, qr: 180 }), [art('corner-ivory', 165, 1734, 330), art('corner-ivory', 915, 1734, 330, { fl: 1 })]) }];
    } },
    'navy-kattam': { pals: [NAVY, Object.assign({}, MAROON, { tile: ['rgba(220,70,80,.30)', 'rgba(30,0,6,.5)'] }), Object.assign({}, EMERALD, { tile: ['rgba(70,170,120,.30)', 'rgba(0,18,12,.5)'] })], make: function (K) {
      return [{ bg: { pat: 'kattam' }, els: [art('m-gopuram', 540, 350, 170)].concat(side(K, { top: 540, k: 1.07, w: 740, nf: 'vibes', ns: 104, qr: 180 })) },
        { bg: { pat: 'kattam' }, els: stack(K, { top: 320, k: 1.06, w: 700, nf: 'vibes', ns: 116, qr: 200 }) }];
    } },
    'vel-and-peacock': { pals: [{ n: 'Sandal', img: 'bg-beige', paper: '#F5ECDB', ink: '#4A2A18', accent: '#8A4F12', gold: '#B07A2A' }, Object.assign({}, IVORY, { ink: '#1F3B30', accent: '#1F6B5C', gold: '#B07A2A' }), { n: 'Rose', paper: '#FBE9E2', ink: '#5A1B2A', accent: '#A02844', gold: '#C08A45' }], make: function (K) {
      return [{ bg: {}, els: [art('bell-garland', 540, 262, 1080), art('murugan', 540, 500, 420)].concat(side(K, { top: 900, w: 860, ns: 100, qr: 140 })) },
        { bg: {}, els: [art('vel', 540, 180, 170)].concat(stack(K, { top: 396, w: 740, qr: 180 }), [art('mayil', 130, 1690, 230), art('mayil', 950, 1690, 230, { fl: 1 })]) }];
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
  T.make = function (slug, kind, lang) {
    var t = T.list[slug], it = VZ.find('digital', slug); if (!t) return null; kind = kind || it.fn[0]; id = 0;
    return { v: 2, t: slug, kind: kind, lang: lang || 'en', pi: 0, pal: Object.assign({}, t.pals[0]), f: T.sample(kind, lang), pages: t.make(T.kind[kind]).map(function (p) { if (!p.bg) p.bg = {}; return p; }) };
  };
  if (window.VZD) { var c0 = VZD.paint; VZD.paint = function (x, d, i, o) { var b = d.pages[i].bg, s = b.shade; if (s === 'shade') b = d.pages[i].bg = Object.assign({}, b, { shade: d.pal.shade || 'rgba(74,12,34,.7)' }); var r = c0(x, d, i, o); if (s === 'shade') d.pages[i].bg = Object.assign({}, b, { shade: 'shade' }); return r; }; }
})();
