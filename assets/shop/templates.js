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
  function names(K, x, y, w, h, s, f, c, o) { // couple stacked with "&", or one name
    if (!K.two) return [tx('{a}', x, y, w, h * .62, s * 1.08, f, c, o)];
    return [tx('{a}', x, y - h * .33, w, h * .34, s, f, c, o), tx('&', x, y, 200, h * .2, s * .52, 'cormorant', 'gold', { sh: (o || {}).sh }), tx('{b}', x, y + h * .33, w, h * .34, s, f, c, o)];
  }
  function details(K, o) { // page two: everything a guest needs
    o = o || {}; var top = (o.top || 300) + (K.two ? 0 : 70), ink = o.ink || 'ink', ac = o.ac || 'accent', w = o.w || 760, L = [];
    L.push(tx('{msg}', 540, top, w, 190, 44, 'cormorant', ink, { lh: 1.32 }));
    if (K.two) {
      L.push(tx('{a}', 540, top + 200, w, 110, 88, 'deepam', ac), tx('{ha}', 540, top + 298, w, 96, 33, 'sans', ink, { lh: 1.35 }), tx('&', 540, top + 385, 100, 70, 58, 'cormorant', 'gold'),
        tx('{b}', 540, top + 465, w, 110, 88, 'deepam', ac), tx('{hb}', 540, top + 563, w, 96, 33, 'sans', ink, { lh: 1.35 }));
    } else L.push(tx('{a}', 540, top + 225, w, 150, 112, 'deepam', ac), tx('{ha}', 540, top + 360, w, 110, 36, 'sans', ink, { lh: 1.35 }));
    var y = top + (K.two ? 670 : 480);
    L.push(vec('divider', 540, y, 420), tx('{day}', 540, y + 78, w, 60, 34, 'sans', ink, { up: 1, ls: .14 }), tx('{date}', 540, y + 150, w, 90, 72, 'deepam', ac), tx('{time}', 540, y + 224, w, 60, 40, 'sans', ink),
      tx('{venue}', 540, y + 330, w, 80, 56, 'deepam', ac), tx('{addr}', 540, y + 405, w, 90, 35, 'sans', ink, { lh: 1.35 }));
    L.push({ id: 'e' + ++id, k: 'qr', x: 540, y: y + 560, w: 190 });
    return L;
  }

  var EMERALD = { n: 'Emerald', img: 'bg-emerald', paper: '#0B4030', ink: '#F5EBD2', accent: '#F2D48E', gold: '#D9B25F' }, MAROON = { n: 'Maroon', img: 'bg-maroon', paper: '#6E0F1A', ink: '#FBE9CF', accent: '#F6D489', gold: '#E2B457' },
      NAVY = { n: 'Navy', img: 'bg-navy', paper: '#101E4E', ink: '#EEF0F8', accent: '#F3D58F', gold: '#D9B25F' }, IVORY = { n: 'Ivory', img: 'bg-ivory', paper: '#F7F1E2', ink: '#4A1A14', accent: '#7E1420', gold: '#B07A2A' };

  /* ---------- the templates: one for every printed card, in the same theme ---------- */
  T.list = {
    'peacock-and-kolam': { pals: [{ n: 'Ivory', paper: '#FDF8EE', ink: '#1F3322', accent: '#15401F', gold: '#B8963E' }, { n: 'Sandal', paper: '#FAEFD9', ink: '#4A1A14', accent: '#7E1420', gold: '#B9822B' }, { n: 'Sky', paper: '#EAF3F4', ink: '#17363F', accent: '#125363', gold: '#A98A3F' }, { n: 'Blush', paper: '#FBEDE8', ink: '#552029', accent: '#96283E', gold: '#BD8A48' }], make: function (K) {
      return [{ bg: {}, els: [art('marigold', 540, 226, 1050), tx(K.h, 540, 490, 720, 90, 50, 'cormorant', 'ink', { b: 1 })].concat(names(K, 540, 800, 860, 470, 150, 'deepam', 'accent'), [vec('divider', 540, 1090, 460), tx('{date}', 540, 1170, 760, 80, 56, 'cormorant', 'ink', { b: 1 }), art('peacock-banana', 235, 1520, 430), art('banana', 905, 1650, 330)]) },
        { bg: {}, els: details(K, { top: 300, w: 800 }).concat([art('peacock-banana', 165, 1650, 330), art('banana', 965, 1735, 230)]) }];
    } },
    'emerald-gopuram': { pals: [EMERALD, MAROON, NAVY, IVORY], make: function (K) {
      return [{ bg: {}, els: [art('filigree', 540, 222, 1040), art('gopuram-gold', 540, 1405, 660)].concat([tx(K.h, 540, 380, 620, 80, 48, 'cormorant', 'ink', { b: 1 })], names(K, 540, 680, 820, 440, 156, 'vibes', 'accent'), [vec('divider', 540, 960, 420), tx('{date}', 540, 1040, 760, 80, 54, 'cormorant', 'ink', { b: 1 }), art('garden-ivory', 540, 1650, 1080)]) },
        { bg: {}, els: [art('filigree', 540, 222, 1040)].concat(details(K, { top: 390, w: 720 }), [art('corner-ivory', 165, 1734, 330), art('corner-ivory', 915, 1734, 330, { fl: 1 })]) }];
    } },
    'navy-kattam': { pals: [NAVY, Object.assign({}, MAROON, { tile: ['rgba(220,70,80,.30)', 'rgba(30,0,6,.5)'] }), Object.assign({}, EMERALD, { tile: ['rgba(70,170,120,.30)', 'rgba(0,18,12,.5)'] })], make: function (K) {
      return [{ bg: { pat: 'kattam' }, els: [art('m-gopuram', 540, 380, 130), tx(K.h, 540, 540, 700, 80, 48, 'cormorant', 'ink', { b: 1 })].concat(names(K, 540, 880, 760, 500, 158, 'vibes', 'accent'), [vec('divider', 540, 1190, 420), tx('{date}', 540, 1280, 720, 80, 56, 'cormorant', 'ink', { b: 1 }), tx('{time}', 540, 1352, 640, 56, 36, 'sans', 'ink'), tx('{venue}', 540, 1440, 700, 70, 46, 'cormorant', 'ink')]) },
        { bg: { pat: 'kattam' }, els: details(K, { top: 270, w: 700 }) }];
    } },
    'vel-and-peacock': { pals: [{ n: 'Sandal', img: 'bg-beige', paper: '#F5ECDB', ink: '#4A2A18', accent: '#8A4F12', gold: '#B07A2A' }, Object.assign({}, IVORY, { ink: '#1F3B30', accent: '#1F6B5C', gold: '#B07A2A' }), { n: 'Rose', paper: '#FBE9E2', ink: '#5A1B2A', accent: '#A02844', gold: '#C08A45' }], make: function (K) {
      return [{ bg: {}, els: [art('bell-garland', 540, 262, 1080), tx(K.h, 540, 400, 560, 80, 50, 'cormorant', 'ink', { b: 1 })].concat(names(K, 540, 655, 660, 390, 128, 'deepam', 'accent'), [tx('{date}', 540, 900, 760, 70, 50, 'cormorant', 'ink', { b: 1 }), art('murugan', 540, 1420, 620)]) },
        { bg: {}, els: [art('vel', 540, 190, 190)].concat(details(K, { top: 440, w: 760 }), [art('mayil', 130, 1690, 230), art('mayil', 950, 1690, 230, { fl: 1 })]) }];
    } },
    'kumkum-garden': { pals: [MAROON, IVORY, EMERALD, NAVY], make: function (K) {
      return [{ bg: {}, els: [vec('frame', 540, 960, 1000, 'gold', { h: 1840 }), tx(K.h, 540, 330, 760, 80, 50, 'cormorant', 'ink', { b: 1 })].concat(names(K, 540, 690, 860, 500, 176, 'vibes', 'accent'), [vec('divider', 540, 1010, 420), tx('{date}', 540, 1100, 760, 80, 58, 'cormorant', 'ink', { b: 1 }), tx('{venue}', 540, 1185, 700, 70, 44, 'cormorant', 'ink'), art('garden-maroon', 540, 1650, 1080)]) },
        { bg: {}, els: [vec('frame', 540, 960, 1000, 'gold', { h: 1840 })].concat(details(K, { top: 270, w: 760 }), [art('corner-maroon', 165, 1734, 330), art('corner-maroon', 915, 1734, 330, { fl: 1 })]) }];
    } },
    'neelam-garden': { pals: [Object.assign({}, IVORY, { ink: '#1B2750', accent: '#14265E' }), NAVY], make: function (K) {
      return [{ bg: {}, els: [art('corner-navy', 230, 262, 460, { r: 180, fl: 1 }), art('corner-navy', 850, 262, 460, { r: 180 }), art('corner-navy', 230, 1660, 460), art('corner-navy', 850, 1660, 460, { fl: 1 }), tx(K.h, 540, 620, 700, 80, 50, 'cormorant', 'ink', { b: 1 })].concat(names(K, 540, 910, 860, 440, 146, 'deepam', 'accent', { up: 1, b: 1 }), [vec('divider', 540, 1190, 420), tx('{date}', 540, 1275, 760, 80, 56, 'cormorant', 'ink', { b: 1 })]) },
        { bg: {}, els: details(K, { top: 250, w: 780 }).concat([art('corner-navy', 175, 1723, 350), art('corner-navy', 905, 1723, 350, { fl: 1 })]) }];
    } }
  };
  T.make = function (slug, kind, lang) {
    var t = T.list[slug], it = VZ.find('digital', slug); if (!t) return null; kind = kind || it.fn[0]; id = 0;
    return { v: 1, t: slug, kind: kind, lang: lang || 'en', pi: 0, pal: Object.assign({}, t.pals[0]), f: T.sample(kind, lang), pages: t.make(T.kind[kind]).map(function (p) { if (!p.bg) p.bg = {}; return p; }) };
  };
  if (window.VZD) { var c0 = VZD.paint; VZD.paint = function (x, d, i, o) { var b = d.pages[i].bg, s = b.shade; if (s === 'shade') b = d.pages[i].bg = Object.assign({}, b, { shade: d.pal.shade || 'rgba(74,12,34,.7)' }); var r = c0(x, d, i, o); if (s === 'shade') d.pages[i].bg = Object.assign({}, b, { shade: 'shade' }); return r; }; }
})();
