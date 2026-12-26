/* ==========================================================================
   VIZHA CATALOGUE: the one file to edit for prices, designs and contact links.
   Every page (home, card, studio, website, invite) reads from here.
   ========================================================================== */
(function () {
  var V = (window.VZ = {});

  /* ---------- 1. contact ---------- */
  V.contact = {
    whatsapp: '',               // e.g. '919876543210' (country code, no + or spaces). Empty = WhatsApp asks who to send to
    email: 'hello@vizha.in',
    instagram: ''               // e.g. 'https://www.instagram.com/yourpage/'
  };

  /* the public team code from team.html. Final website links and clean downloads only work once this is filled in */
  V.teamKey = '';

  /* ---------- 2. prices (SAMPLE FIGURES, replace with real ones) ---------- */
  V.samplePrices = true;        // set to false once the prices below are real; hides the "sample prices" note
  V.price = {
    digital: 49,                // one mobile invite, all pages. Free with a printed order (see V.offer)
    web: 499,                   // one website invite
    album: 3999,                // album design starts from
    // printed cards: price of ONE card at each quantity
    classic: { 100: 28, 200: 22, 300: 18, 500: 15, 750: 13, 1000: 12 },
    foil:    { 100: 65, 200: 54, 300: 46, 500: 40, 750: 37, 1000: 35 },
    gate:    { 100: 74, 200: 62, 300: 54, 500: 48, 750: 44, 1000: 40 },
    box:     { 50: 420, 100: 360, 200: 320, 300: 295 },
    // extras
    board:   { 1: 1299, 2: 1199, 3: 1099 },
    thanks:  { 100: 12, 200: 10, 300: 8, 500: 7 },
    gift:    { 50: 49, 100: 42, 200: 36, 300: 32 },
    social:  { 1: 149, 3: 129, 5: 99 }
  };

  /* what people get when they order printed cards (SAMPLE OFFERS) */
  V.offer = {
    digital: 0,                 // mobile invite in the same theme: free
    web: 299,                   // website invite, in place of V.price.web
    album: 500,                 // rupees off album design
    extras: 10                  // percent off matching extras added to the same order
  };

  /* printed cards are shown in two groups; every price list belongs to one of them */
  V.tier = { affordable: 'Affordable', premium: 'Premium' };
  V.tierOf = function (i) { return i.p === 'classic' ? 'affordable' : 'premium'; };
  V.max = 10;                   // at most this many designs in each group of each function

  /* ---------- 3. functions ---------- */
  V.fn = {
    wedding:      { n: 'Wedding',       ta: 'திருமணம்' },
    engagement:   { n: 'Engagement',    ta: 'நிச்சயதார்த்தம்' },
    valaikappu:   { n: 'Valaikappu',    ta: 'வளைகாப்பு' },
    housewarming: { n: 'Housewarming',  ta: 'புதுமனை புகுவிழா' },
    birthday:     { n: 'Birthday',      ta: 'பிறந்தநாள் விழா' },
    naming:       { n: 'Naming',        ta: 'பெயர் சூட்டு விழா' },
    kaathani:     { n: 'Kaathani vizha', ta: 'காதணி விழா' },
    manjal:       { n: 'Manjal neerattu', ta: 'மஞ்சள் நீராட்டு விழா' }
  };

  /* ---------- 4. categories ---------- */
  V.cat = {
    invites: { n: 'Printed invitations', d: 'Choose a card and how many you need. Send us your details on WhatsApp and we print them.', unit: 'card', cta: 'See prices' },
    digital: { n: 'Digital invitations', d: 'Change the names, colours and artwork yourself, in phone, square or wide sizes.', cta: 'Edit this design', custom: ['A mobile invite drawn for your family.', 'Tell us the colours, artwork and wording you have in mind, in Tamil or English. We send a price first, and a first design to check before anything is final.'] },
    web:     { n: 'Website invites', d: 'Answer a few steps and get one link with your events, maps, countdown and RSVP.', cta: 'Make it yours', custom: ['A website designed around your vizha.', 'Your photographs, your story and your events, laid out for you. Tell us what you want and we send a price before we start.'] },
    album:   { n: 'Album design', d: 'Your edited photographs, laid out spread by spread as a story.' },
    extras:  { n: 'Wedding extras', d: 'Welcome boards, thank you cards and gift boxes that match your invitation.', cta: 'See prices', custom: ['Extras made just for your function.', 'Need another size, another item, or a theme of your own? Tell us what you need and how many. We send a price before we start.'] }
  };

  /* ---------- 5. designs ----------
     k: category, s: address name, t: title, l: line, fn: functions, im: pictures (assets/…),
     p: price list above (printed + extras), match: the digital invite with the same artwork */
  V.items = [
    { k: 'invites', s: 'peacock-and-kolam', t: 'Peacock and kolam', l: 'Wedding gatefold', fn: ['wedding'], im: ['peacock-front.jpg', 'peacock-inside.jpg', 'peacock-back.jpg'], p: 'gate', d: 'A gatefold card with a green kolam flap, marigold strings, a peacock and a temple tank on the back.', match: 'temple-tank', th: { bg: '#F7F1DD', ink: '#1F4A2C', top: 'marigold', art: 'peacock-banana' } },
    { k: 'invites', s: 'kanjivaram-border', t: 'Kanjivaram border', l: 'Wedding card', fn: ['wedding'], im: ['traditional.jpg'], p: 'foil', d: 'Kumkum red with a zari-style gold border, like the edge of a Kanjivaram saree.', match: 'kuthuvilakku-story', th: { bg: '#7E1420', ink: '#F3D9A0', top: 'marigold', art: 'lamp' } },
    { k: 'invites', s: 'gopuram-foil', t: 'Gopuram foil suite', l: 'Wedding card and envelope', fn: ['wedding'], im: ['printed.jpg'], p: 'foil', d: 'A gold foil temple tower on red, with a sealed envelope.', match: 'sunset-gopuram', th: { bg: '#8E1A22', ink: '#F3D9A0', top: 'marigold', art: 'kolam-red' } },
    { k: 'invites', s: 'procession-storybook', t: 'Procession storybook', l: 'Illustrated wedding card', fn: ['wedding'], im: ['illustrated.jpg'], p: 'classic', d: 'A painted wedding procession with an elephant, nadaswaram players and a mango leaf border.', match: 'procession-story', th: { bg: '#F8EFD8', ink: '#5A2A14', top: '', art: 'procession' } },
    { k: 'invites', s: 'velvet-box', t: 'Velvet box suite', l: 'Boxed wedding suite', fn: ['wedding'], im: ['luxury.jpg'], p: 'box', d: 'An acrylic panel, a foil card and a tassel in a velvet keepsake box.', match: 'sunset-gopuram', near: 1, th: { bg: '#3A0A14', ink: '#E9C98B', top: '', art: 'lamp' } },
    { k: 'invites', s: 'malli-and-marigold', t: 'Malli and marigold', l: 'Engagement card', fn: ['engagement', 'wedding'], im: ['floral.jpg'], p: 'classic', d: 'Hand-painted lotus, jasmine and marigold around your words.', match: 'malli-and-marigold', th: { bg: '#FBF3E6', ink: '#8A2B3F', top: 'marigold', art: 'lotus' } },
    { k: 'invites', s: 'lotus-line', t: 'Lotus line', l: 'Engagement card', fn: ['engagement'], im: ['minimal.jpg'], p: 'foil', d: 'Deckle-edged paper with a single gold lotus.', match: 'lotus-line', th: { bg: '#F4EFE6', ink: '#6B4A34', top: '', art: 'lotus' } },
    { k: 'invites', s: 'bangles-and-lotus', t: 'Bangles and lotus', l: 'Valaikappu card', fn: ['valaikappu'], im: ['valaikappu.jpg'], p: 'classic', d: 'Blush pink and leaf green with glass bangles and a mango leaf thoranam.', match: 'bangles-and-lotus', th: { bg: '#FBE5E3', ink: '#2F5E38', top: 'thoranam', art: 'valaikappu' } },
    { k: 'invites', s: 'thinnai-doorway', t: 'Thinnai doorway', l: 'Housewarming card', fn: ['housewarming'], im: ['housewarming.jpg'], p: 'classic', d: 'A tiled thinnai home with a kolam, mango leaves and the pongal pot.', match: 'thinnai-doorway', th: { bg: '#F9E9D2', ink: '#6B2A14', top: 'marigold', art: 'thinnai' } },
    { k: 'invites', s: 'thottil-and-peacock', t: 'Thottil and peacock', l: 'Birthday and naming card', fn: ['birthday', 'naming'], im: ['birthday.jpg'], p: 'classic', d: 'A garlanded cradle, a peacock and paper lanterns.', match: 'thottil-and-peacock', th: { bg: '#FBEBC4', ink: '#1F4A5C', top: '', art: 'cradle' } },
    { k: 'invites', s: 'kolam-geometry', t: 'Kolam geometry', l: 'Housewarming and birthday card', fn: ['housewarming', 'birthday'], im: ['modern.jpg'], p: 'foil', d: 'A bright, modern kolam in terracotta, mustard and teal, with a matching envelope.', match: 'thinnai-doorway', near: 1, th: { bg: '#F6D9D0', ink: '#7A2E1E', top: '', art: 'kolam-red' } },

    { k: 'digital', s: 'kuthuvilakku-story', t: 'Kuthuvilakku story', fn: ['wedding'] },
    { k: 'digital', s: 'sunset-gopuram', t: 'Sunset gopuram', fn: ['wedding'] },
    { k: 'digital', s: 'temple-tank', t: 'Temple tank', fn: ['wedding'] },
    { k: 'digital', s: 'procession-story', t: 'Procession story', fn: ['wedding'] },
    { k: 'digital', s: 'malli-and-marigold', t: 'Malli and marigold', fn: ['engagement', 'wedding'] },
    { k: 'digital', s: 'lotus-line', t: 'Lotus line', fn: ['engagement', 'wedding'] },
    { k: 'digital', s: 'bangles-and-lotus', t: 'Bangles and lotus', fn: ['valaikappu'] },
    { k: 'digital', s: 'thinnai-doorway', t: 'Thinnai doorway', fn: ['housewarming'] },
    { k: 'digital', s: 'thottil-and-peacock', t: 'Thottil and peacock', fn: ['birthday', 'naming'] },
    { k: 'digital', s: 'mayil-garden', t: 'Mayil garden', fn: ['kaathani', 'birthday'] },
    { k: 'digital', s: 'manjal-lotus', t: 'Manjal and lotus', fn: ['manjal'] },

    // One example website for now. It works for every function; add more here as they are designed.
    { k: 'web', s: 'kovil-sunrise', t: 'Kovil sunrise', l: 'Works for every function', fn: ['wedding', 'engagement', 'valaikappu', 'housewarming', 'birthday', 'naming', 'kaathani', 'manjal'], im: ['website.jpg'] },

    { k: 'extras', s: 'welcome-board', t: 'Welcome board set', l: 'Entrance board and table signs', fn: ['wedding', 'engagement'], im: ['extras.jpg'], p: 'board', unit: 'set', d: 'An entrance welcome board with matching table signs.' },
    { k: 'extras', s: 'lotus-thank-you', t: 'Lotus thank you card', l: 'Thank you cards', fn: ['wedding', 'engagement', 'valaikappu', 'housewarming'], im: ['minimal.jpg'], p: 'thanks', unit: 'card', d: 'A small thank you card to go with the return gift.' },
    { k: 'extras', s: 'return-gift-box', t: 'Return gift box', l: 'Gift boxes and tags', fn: ['wedding', 'engagement', 'valaikappu', 'birthday'], im: ['luxury.jpg'], p: 'gift', unit: 'box', d: 'A printed box and tag for your thamboolam or return gift.' },
    { k: 'extras', s: 'countdown-graphics', t: 'Countdown graphics', l: 'Status and story pictures', fn: ['wedding', 'engagement', 'housewarming', 'birthday'], im: ['modern.jpg'], p: 'social', unit: 'picture', d: 'Countdown pictures for WhatsApp status and Instagram stories.' }
  ];

  /* ---------- 6. albums: occasions and styles. The spreads use artwork from the site until real album photos are ready ---------- */
  V.albumFor = { wedding: ['Wedding', ['album-2', 'album-1', 'a-procession', 'a-lamp']], engagement: ['Engagement', ['album-1', 'album-2', 'a-lamp', 'a-gopuram-street']], prewedding: ['Pre-wedding', ['a-sunset', 'a-valley', 'a-temple-tank', 'a-gopuram-street']], family: ['Family functions', ['a-valaikappu', 'a-cradle', 'a-thinnai', 'a-lamp']] };
  V.albumStyle = {
    minimal: ['Minimal editorial', 'One photo at a time, with plenty of white space.'],
    traditional: ['Traditional', 'Gold borders and arches, with rituals in order.'],
    cinematic: ['Cinematic', 'Wide photos across both pages, on dark paper.'],
    magazine: ['Magazine', 'Big headlines, captions and mixed photo sizes.']
  };

  /* ---------- helpers ---------- */
  V.withCard = function (slug) { return slug && V.find('invites', slug); };
  V.rs = function (n) { return '₹' + Number(n).toLocaleString('en-IN'); };
  V.find = function (k, s) { return V.items.filter(function (i) { return i.k === k && i.s === s; })[0]; };
  V.unit = function (i) { return i.unit || (V.cat[i.k] || {}).unit || 'piece'; };
  V.plural = function (n, u) { return n === 1 ? u : u === 'box' ? 'boxes' : u + 's'; };
  V.lowest = function (i) {
    if (i.k === 'digital') return V.price.digital;
    if (i.k === 'web') return V.price.web;
    var p = V.price[i.p]; return Math.min.apply(0, Object.keys(p).map(function (q) { return p[q]; }));
  };
  V.priceLine = function (i) {
    if (i.k === 'digital' || i.k === 'web') return V.rs(V.lowest(i));
    return 'From ' + V.rs(V.lowest(i)) + ' a ' + V.unit(i);
  };
  V.catFrom = function (k) {
    if (k === 'album') return 'From ' + V.rs(V.price.album);
    if (k === 'digital' || k === 'web') return V.rs(V.price[k]) + (k === 'web' ? ' a website' : ' an invite');
    var L = V.items.filter(function (i) { return i.k === k; }).sort(function (a, b) { return V.lowest(a) - V.lowest(b); });
    return V.priceLine(L[0]);
  };
  V.href = function (i) {
    return i.k === 'digital' ? 'studio.html?t=' + i.s : i.k === 'web' ? 'website.html?t=' + i.s : 'card.html?c=' + i.s;
  };
  V.pic = function (i) { return i.im ? 'assets/s/' + i.im[0].replace('.jpg', '.webp') : 'assets/thumbs/' + i.k + '-' + i.s + '.jpg'; };
  V.line = function (i) { return i.l || i.fn.map(function (f) { return V.fn[f].n; }).join(' and '); };
  V.wa = function (text, to) { var n = to === undefined ? V.contact.whatsapp : to; return 'https://wa.me/' + String(n || '').replace(/\D/g, '') + '?text=' + encodeURIComponent(text); };
  V.store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem('vizha:' + k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem('vizha:' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del: function (k) { try { localStorage.removeItem('vizha:' + k); } catch (e) {} },
    keys: function () { try { return Object.keys(localStorage).filter(function (k) { return k.indexOf('vizha:') === 0; }).map(function (k) { return k.slice(6); }); } catch (e) { return []; } }
  };

  /* design <-> short text that fits in a link */
  function b64(u) { var s = ''; for (var i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64(s) { s = atob(s.replace(/-/g, '+').replace(/_/g, '/')); var u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  V.pack = async function (o) {
    var u = new TextEncoder().encode(JSON.stringify(o));
    if (!window.CompressionStream) return 'j' + b64(u);
    var r = new Response(new Blob([u]).stream().pipeThrough(new CompressionStream('deflate-raw')));
    return 'z' + b64(new Uint8Array(await r.arrayBuffer()));
  };
  V.unpack = async function (s) {
    var u = unb64(s.slice(1));
    if (s[0] === 'z') u = new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    return JSON.parse(new TextDecoder().decode(u));
  };

  /* dates and times in English and Tamil */
  var EM = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      TM = ['ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்'],
      ED = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      TD = ['ஞாயிற்றுக்கிழமை', 'திங்கட்கிழமை', 'செவ்வாய்க்கிழமை', 'புதன்கிழமை', 'வியாழக்கிழமை', 'வெள்ளிக்கிழமை', 'சனிக்கிழமை'];
  V.date = function (iso, lang, how) {
    var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(iso || ''); if (!m) return '';
    var d = new Date(+m[1], m[2] - 1, +m[3]), ta = lang === 'ta';
    if (how === 'day') return (ta ? TD : ED)[d.getDay()];
    if (how === 'num') return m[3] + ' . ' + m[2] + ' . ' + m[1];
    return +m[3] + ' ' + (ta ? TM : EM)[m[2] - 1] + ' ' + m[1];
  };
  V.time = function (t, lang) {
    var m = /^(\d\d):(\d\d)/.exec(t || ''); if (!m) return '';
    var h = +m[1], h12 = h % 12 || 12;
    if (lang === 'ta') return (h < 12 ? 'காலை' : h < 16 ? 'பிற்பகல்' : h < 19 ? 'மாலை' : 'இரவு') + ' ' + h12 + '.' + m[2] + ' மணி';
    return h12 + ':' + m[2] + (h < 12 ? ' am' : ' pm');
  };
})();
