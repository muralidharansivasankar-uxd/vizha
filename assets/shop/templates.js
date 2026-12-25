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
  var CREAM = { n: 'Sandal', paper: '#FBF1DF', ink: '#4A1A14', accent: '#7E1420', gold: '#B9822B' };

  /* ---------- the templates ---------- */
  T.list = {
    'kuthuvilakku-story': { pals: [CREAM, { n: 'Leaf', paper: '#F1F0DC', ink: '#23402A', accent: '#2F5E38', gold: '#B08A32' }, { n: 'Rose', paper: '#FBE9E2', ink: '#5A1B2A', accent: '#A02844', gold: '#C08A45' }, { n: 'Mustard', paper: '#F9E5B2', ink: '#5A1A10', accent: '#8C1F14', gold: '#A86B12' }, { n: 'Kumkum', paper: '#6E1220', ink: '#FBE9CF', accent: '#FFD98A', gold: '#E2B457' }], make: function (K) {
      return [{ bg: {}, els: [art('arch-garland', 540, 690, 1040), tx(K.h, 540, 330, 620, 80, 46, 'cormorant', 'ink', { b: 1 })].concat(names(K, 540, 610, 660, 420, 132, 'deepam', 'accent'), [tx('{dnum}', 540, 890, 600, 70, 48, 'cormorant', 'ink', { b: 1 }), art('kolam-red', 540, 1720, 700), art('lamp', 540, 1370, 460), art('hibiscus', 118, 1780, 220), art('hibiscus', 962, 1780, 220, { fl: 1 })]) },
        { bg: {}, els: [art('marigold', 540, 200, 1080)].concat(details(K, { top: 420, w: 780 }), [vec('frame', 540, 960, 1010, 'gold', { h: 1850 })]) }];
    } },
    'sunset-gopuram': { pals: [{ n: 'Sunset', paper: '#FCE8CF', ink: '#5A1B1E', accent: '#8A1C2A', gold: '#C4802A', light: '#FFF6E2', shade: 'rgba(74,12,34,.78)' }, { n: 'Night', paper: '#2A0E1E', ink: '#F8E6D0', accent: '#FFD48A', gold: '#E2A94C', light: '#FFE9BE', shade: 'rgba(24,6,30,.88)' }, { n: 'Rose', paper: '#FBE4E0', ink: '#5E1C33', accent: '#A32A4C', gold: '#C78A4A', light: '#FFF3EC', shade: 'rgba(110,20,50,.75)' }], make: function (K) {
      return [{ bg: { img: 'sunset', shade: 'shade' }, els: [tx(K.h, 540, 92, 560, 70, 44, 'cormorant', 'light', { b: 1 }), tx('{a} & {b}', 540, 212, 700, 210, 122, 'deepam', 'light', { sh: 'rgba(60,8,20,.6)', one: 1 }), tx('{date}', 540, 344, 560, 60, 40, 'cormorant', 'light', { b: 1, sh: 'rgba(60,8,20,.6)' })] },
        { bg: {}, els: [art('thoranam', 540, 460, 1080)].concat(details(K, { top: 470, w: 700 }), [art('lamp', 130, 1720, 230), art('lamp', 950, 1720, 230)]) }];
    } },
    'temple-tank': { pals: [{ n: 'Ivory', paper: '#FDF8EE', ink: '#1F3322', accent: '#15401F', gold: '#B8963E' }, { n: 'Sandal', paper: '#FAEFD9', ink: '#4A1A14', accent: '#7E1420', gold: '#B9822B' }, { n: 'Sky', paper: '#EAF3F4', ink: '#17363F', accent: '#125363', gold: '#A98A3F' }, { n: 'Blush', paper: '#FBEDE8', ink: '#552029', accent: '#96283E', gold: '#BD8A48' }], make: function (K) {
      return [{ bg: {}, els: [art('marigold', 540, 226, 1050), tx(K.h, 540, 470, 720, 90, 50, 'cormorant', 'ink', { b: 1 })].concat(names(K, 540, 790, 860, 470, 150, 'deepam', 'accent'), [vec('divider', 540, 1080, 460), tx('{date}', 540, 1160, 760, 80, 56, 'cormorant', 'ink', { b: 1 }), art('temple-tank', 540, 1603, 1080)]) },
        { bg: {}, els: details(K, { top: 300, w: 800 }).concat([art('peacock-banana', 165, 1650, 330), art('banana', 965, 1735, 230)]) }];
    } },
    'procession-story': { pals: [{ n: 'Paper', paper: '#F9EFD8', ink: '#4A2414', accent: '#8C1F1A', gold: '#B07A26' }, { n: 'Leaf', paper: '#EFF0D8', ink: '#29401F', accent: '#3E6324', gold: '#A8802A' }, { n: 'Rose', paper: '#FAE7DD', ink: '#5A1E22', accent: '#A32E35', gold: '#BC8440' }], make: function (K) {
      return [{ bg: {}, els: [vec('suzhi', 540, 74, 62, 'accent'), tx(K.h, 540, 146, 760, 70, 46, 'cormorant', 'ink', { b: 1 }), tx('{a} & {b}', 540, 316, 940, 230, 142, 'deepam', 'accent', { one: 1 }), tx('{date}', 540, 476, 760, 70, 50, 'cormorant', 'ink', { b: 1 }), art('procession', 540, 1241, 1080)] },
        { bg: {}, els: [art('thoranam', 540, 480, 1060)].concat(details(K, { top: 490, w: 700 })) }];
    } },
    'malli-and-marigold': { pals: [{ n: 'Paper', paper: '#FBF4E4', ink: '#3D4A2A', accent: '#A33A56', gold: '#C08A2E' }, { n: 'Blush', paper: '#FBE9E6', ink: '#5A2A33', accent: '#A02C50', gold: '#C28C48' }, { n: 'Mint', paper: '#EAF2E3', ink: '#2B4430', accent: '#3E6B46', gold: '#A98B3A' }, { n: 'Sandal', paper: '#F7E6C4', ink: '#54301A', accent: '#8C2F2A', gold: '#A87422' }], make: function (K) {
      return [{ bg: {}, els: [art('floral-frame', 540, 960, 1060, {}), tx(K.h, 540, 560, 600, 80, 50, 'cormorant', 'ink', { b: 1 })].concat(names(K, 540, 850, 620, 440, 150, 'vibes', 'accent'), [vec('divider', 540, 1120, 380), tx('{date}', 540, 1200, 600, 70, 48, 'cormorant', 'ink', { b: 1 }), tx('{venue}', 540, 1268, 560, 56, 36, 'cormorant', 'ink')]) },
        { bg: {}, els: details(K, { top: 260, w: 820 }).concat([art('flowers', 940, 1690, 260), art('flowers', 140, 1690, 260, { fl: 1 })]) }];
    } },
    'lotus-line': { pals: [{ n: 'Ivory', paper: '#F7F2EA', ink: '#4B4038', accent: '#8A6A2A', gold: '#B8923E' }, { n: 'Kumkum', paper: '#6E1220', ink: '#F7E6CE', accent: '#F4D08A', gold: '#DDB052' }, { n: 'Forest', paper: '#17351F', ink: '#EFE9D2', accent: '#E8CC84', gold: '#CFAA4E' }, { n: 'Blush', paper: '#F8E4DF', ink: '#5B2B31', accent: '#A13C50', gold: '#C08D55' }, { n: 'Night blue', paper: '#14223F', ink: '#E9ECF4', accent: '#F0D595', gold: '#D3AE5B' }], make: function (K) {
      return [{ bg: {}, els: [vec('frame', 540, 960, 980, 'gold', { h: 1820 }), vec('lotus', 540, 400, 420), tx(K.h, 540, 620, 720, 70, 38, 'sans', 'ink', { up: 1, ls: .2 })].concat(names(K, 540, 900, 800, 480, 156, 'flaviotte', 'accent'), [vec('divider', 540, 1210, 420), tx('{day}', 540, 1310, 700, 60, 34, 'sans', 'ink', { up: 1, ls: .18 }), tx('{date}', 540, 1390, 760, 90, 68, 'cormorant', 'ink'), tx('{venue}', 540, 1530, 700, 70, 42, 'cormorant', 'ink')]) },
        { bg: {}, els: [vec('frame', 540, 960, 980, 'gold', { h: 1820 }), vec('lotus', 540, 200, 190)].concat(details(K, { top: 410, w: 760 })) }];
    } },
    'bangles-and-lotus': { pals: [{ n: 'Blush', paper: '#FBE2DC', ink: '#4E2A22', accent: '#1F5A35', gold: '#B98232' }, { n: 'Sandal', paper: '#FBF0DA', ink: '#4A2A18', accent: '#8C2340', gold: '#B9822B' }, { n: 'Leaf', paper: '#EDF1DC', ink: '#2B4028', accent: '#2C6338', gold: '#A98532' }], make: function (K) {
      return [{ bg: {}, els: [art('thoranam', 540, 463, 1080), tx(K.h, 540, 420, 620, 100, 62, 'cormorant', 'accent', { b: 1 })].concat(names(K, 540, 610, 640, 340, 170, 'deepam', 'accent'), [tx('{date}', 540, 770, 620, 70, 48, 'cormorant', 'ink', { b: 1 }), tx('{time}', 540, 836, 600, 50, 36, 'sans', 'ink'), art('valaikappu', 540, 1394, 1080)]) },
        { bg: {}, els: details(K, { top: 380, w: 800 }).concat([art('lotus', 540, 180, 260), art('banana', 965, 1735, 230), art('banana', 115, 1735, 230, { fl: 1 })]) }];
    } },
    'thinnai-doorway': { pals: [{ n: 'Paper', paper: '#FBF0DC', ink: '#4D2A18', accent: '#A2431F', gold: '#B47C26' }, { n: 'Leaf', paper: '#EEF1DD', ink: '#2E4227', accent: '#3B6A33', gold: '#A8842F' }, { n: 'Mustard', paper: '#F8E3AE', ink: '#532213', accent: '#8E2A14', gold: '#A2670F' }], make: function (K) {
      return [{ bg: {}, els: [tx(K.h, 540, 150, 860, 90, 60, 'cormorant', 'ink', { b: 1 }), tx('{a}', 540, 300, 940, 190, 158, 'deepam', 'accent'), vec('divider', 540, 425, 400), tx('{date}', 540, 505, 800, 70, 52, 'cormorant', 'ink', { b: 1 }), art('thinnai', 540, 1236, 1050)] },
        { bg: {}, els: [art('thoranam', 540, 470, 1070)].concat(details(K, { top: 560, w: 680 }), [art('banana', 965, 1735, 230), art('banana', 115, 1735, 230, { fl: 1 })]) }];
    } },
    'thottil-and-peacock': { pals: [{ n: 'Butter', paper: '#FBEBC8', ink: '#4F3316', accent: '#1D5F86', gold: '#C5852A' }, { n: 'Blush', paper: '#FBE3DC', ink: '#59302C', accent: '#B0415A', gold: '#C68B43' }, { n: 'Mint', paper: '#E6F1E5', ink: '#2C4638', accent: '#2B7258', gold: '#B08B35' }, { n: 'Sky', paper: '#E5F0F5', ink: '#24414F', accent: '#1F668A', gold: '#B58A3A' }], make: function (K) {
      return [{ bg: {}, els: [tx(K.h, 540, 130, 860, 90, 60, 'cormorant', 'ink', { b: 1 }), tx('{a}', 540, 284, 920, 200, 178, 'deepam', 'accent'), tx('{date}', 540, 426, 800, 70, 52, 'cormorant', 'ink', { b: 1 }), art('cradle', 560, 1010, 860), art('flowers', 945, 1610, 330), art('peacock', 205, 1560, 440)] },
        { bg: {}, els: [art('marigold', 540, 220, 1040)].concat(details(K, { top: 440, w: 780 }), [art('flowers', 950, 1700, 240), art('flowers', 130, 1700, 240, { fl: 1 })]) }];
    } },
    'mayil-garden': { pals: [{ n: 'Ivory', paper: '#FCF5E6', ink: '#3B3420', accent: '#15567E', gold: '#B9872C' }, { n: 'Leaf', paper: '#EAF1DE', ink: '#2A4229', accent: '#2C6B3D', gold: '#AA8630' }, { n: 'Blush', paper: '#FBE6E0', ink: '#572C2C', accent: '#AA3A58', gold: '#C08940' }], make: function (K) {
      return [{ bg: {}, els: [art('marigold', 540, 232, 1080), tx(K.h, 540, 500, 720, 100, 62, 'cormorant', 'ink', { b: 1 }), tx('{a}', 540, 700, 880, 220, 190, 'deepam', 'accent'), vec('divider', 540, 850, 420), tx('{date}', 540, 940, 760, 80, 58, 'cormorant', 'ink', { b: 1 }), tx('{time}', 540, 1015, 700, 60, 38, 'sans', 'ink'), art('flowers', 910, 1450, 420), art('peacock', 350, 1440, 620)] },
        { bg: {}, els: [art('lotus', 540, 180, 260)].concat(details(K, { top: 390, w: 800 }), [art('flowers', 950, 1700, 240), art('flowers', 130, 1700, 240, { fl: 1 })]) }];
    } },
    'manjal-lotus': { pals: [{ n: 'Manjal', paper: '#F9DC8C', ink: '#5A2410', accent: '#8E1D22', gold: '#A3600C' }, { n: 'Sandal', paper: '#FBEFD6', ink: '#4F2A16', accent: '#93232E', gold: '#B9822B' }, { n: 'Rose', paper: '#FADFDB', ink: '#5A2230', accent: '#A62C52', gold: '#C08744' }], make: function (K) {
      return [{ bg: {}, els: [art('thoranam', 540, 463, 1080), tx(K.h, 540, 450, 640, 130, 60, 'cormorant', 'ink', { b: 1 }), tx('{a}', 540, 680, 660, 200, 168, 'deepam', 'accent'), vec('divider', 540, 830, 420), tx('{date}', 540, 920, 760, 80, 58, 'cormorant', 'ink', { b: 1 }), tx('{time}', 540, 995, 700, 60, 38, 'sans', 'ink'), vec('kolam', 540, 1460, 760, 'accent'), art('lotus', 540, 1460, 330), art('banana', 945, 1700, 270), art('banana', 135, 1700, 270, { fl: 1 })] },
        { bg: {}, els: [art('marigold', 540, 220, 1040)].concat(details(K, { top: 440, w: 780 }), [art('lotus', 160, 1800, 240), art('lotus', 920, 1800, 240)]) }];
    } }
  };
  T.make = function (slug, kind, lang) {
    var t = T.list[slug], it = VZ.find('digital', slug); if (!t) return null; kind = kind || it.fn[0]; id = 0;
    return { v: 1, t: slug, kind: kind, lang: lang || 'en', pi: 0, pal: Object.assign({}, t.pals[0]), f: T.sample(kind, lang), pages: t.make(T.kind[kind]).map(function (p) { if (!p.bg) p.bg = {}; return p; }) };
  };
  if (window.VZD) { var c0 = VZD.paint; VZD.paint = function (x, d, i, o) { var b = d.pages[i].bg, s = b.shade; if (s === 'shade') b = d.pages[i].bg = Object.assign({}, b, { shade: d.pal.shade || 'rgba(74,12,34,.7)' }); var r = c0(x, d, i, o); if (s === 'shade') d.pages[i].bg = Object.assign({}, b, { shade: 'shade' }); return r; }; }
})();
