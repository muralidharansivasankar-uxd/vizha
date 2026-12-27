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
    digital: 49,                // one mobile invite, all details on one page. Free with a printed order (see V.offer)
    web: 499,                   // one website invite
    album: 3999,                // album design starts from
    // printed cards: price of ONE card at each quantity
    gate:    { 100: 74, 200: 62, 300: 54, 500: 48, 750: 44, 1000: 40 },
    royal:   { 100: 185, 200: 160, 300: 145, 500: 130, 750: 120, 1000: 112 },
    window:  { 100: 130, 200: 112, 300: 100, 500: 90, 750: 82, 1000: 76 },
    suite:   { 100: 110, 200: 95, 300: 85, 500: 75, 750: 69, 1000: 64 },
    divine:  { 100: 120, 200: 104, 300: 94, 500: 84, 750: 77, 1000: 72 },
    floral:  { 100: 98, 200: 84, 300: 75, 500: 66, 750: 61, 1000: 57 },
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

  /* sorting and filters for printed cards. A card gets the Premium tag by itself when its lowest price is this much or more */
  V.premiumFrom = 70;
  V.sorts = [['new', 'Newest first'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['name', 'Name: A to Z']];
  V.bands = [['', 'Any price'], ['0-60', 'From under ₹60'], ['60-90', 'From ₹60 to ₹90'], ['90-9999', 'From above ₹90']]; // compares the "From" price shown on each card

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
    digital: { n: 'Digital invitations', d: 'All details on one page, in two versions. Change the names, colours and artwork yourself.', cta: 'Edit this design', custom: ['A mobile invite drawn for your family.', 'Tell us the colours, artwork and wording you have in mind, in Tamil or English. We send a price first, and a first design to check before anything is final.'] },
    web:     { n: 'Website invites', d: 'Answer a few steps and get one link with your events, maps, countdown and RSVP.', cta: 'Make it yours', custom: ['A website designed around your vizha.', 'Your photographs, your story and your events, laid out for you. Tell us what you want and we send a price before we start.'] },
    album:   { n: 'Album design', d: 'Your edited photographs, laid out spread by spread as a story.' },
    extras:  { n: 'Wedding extras', d: 'Welcome boards, thank you cards and gift boxes that match your invitation.', cta: 'See prices', custom: ['Extras made just for your function.', 'Need another size, another item, or a theme of your own? Tell us what you need and how many. We send a price before we start.'] }
  };

  /* ---------- 5. designs ----------
     k: category, s: address name, t: title, l: line, fn: functions, im: pictures (assets/cards/…), h: wide picture for the first screen
     p: price list above (printed + extras), match: the mobile invite in the same theme
     ask: 1 shows "Price on request". To give a price, add a price list above, put its name in p, and remove ask
     tags: what people search for (Premium is added by itself), col: colours for the filter, on: date added
     spec: card details shown above the order form. Paper and thickness are SAMPLES until the printer confirms */
  var PAPER = '300 gsm art board, about 0.4 mm thick', MORE = ['Extra card for each function', 'Map as a QR code', 'Tamil, English or both', 'Family and relatives’ names', 'A photo of the couple', 'A verse or blessing', 'Guest names on the envelope'];
  function pics(s, n) { for (var L = [], i = 1; i <= n; i++) L.push(s + '-' + i + '.webp'); return L; }
  V.items = [
    { k: 'invites', s: 'magic-slide', on: 7, ask: 1, near: 1, t: 'Magic slide', l: 'Pull card that changes in the window', fn: ['wedding'], im: pics('magic-slide', 6), tags: ['Pull card', 'Couple picture', 'Cut-out window', 'Banana leaf', 'Lotus', 'Temple', 'English'], col: ['Ivory', 'Green', 'Gold'], match: 'peacock-and-kolam', th: { bg: '#F7F2E7', ink: '#2F5138', top: '', art: 'banana' },
      d: 'Pull the card down and the couple in the arched window turns into your wedding details. Banana leaves, lotus and marigold on ivory, with both families on the back. Your own photo can go in the window.',
      spec: [['Size', '5.5 x 8.5 in closed, about 9.6 in long when pulled'], ['Fold', 'Pull card that slides inside a cover'], ['Thickness', '250 gsm smooth card'], ['Envelope', 'Fits a 6 x 9 in envelope'], ['Finish', 'Gold names and lines'], ['In the set', '1 pull card, put together'], ['Printed sides', 'Cover, picture, details and back']] },
    { k: 'invites', s: 'vinayagar-window', on: 6, t: 'Vinayagar window', l: 'Cut-out window card in rose sandal', fn: ['wedding'], im: pics('vinayagar-window', 9), p: 'window', tags: ['Vinayagar', 'Cut-out window', 'Raised pattern', 'Lotus damask', 'Tamil', 'Family names', 'Hindu', 'Bifold'], col: ['Beige', 'Maroon', 'Gold'], match: 'vinayagar-window', th: { bg: '#E4D1BE', ink: '#7E1420', top: '', art: 'ganesha' },
      d: 'A gold Vinayagar seen through a cut-out window, on raised lotus damask. Tamil invitation on one page, English and the programme on the other, and both families on the back.',
      spec: [['Size', '7 x 7 in closed, 14 x 7 in open'], ['Fold', 'Bifold, opens like a book'], ['Thickness', PAPER], ['Envelope', '150 gsm with a 2.6 in cut-out window, wine lining'], ['Finish', 'Raised gold and a raised pattern'], ['In the set', '1 envelope and 1 folded card'], ['Printed sides', 'Front, both inside pages and back']] },
    { k: 'invites', s: 'neelam-garden', on: 5, t: 'Neelam garden', l: 'Flower card in navy and ivory', fn: ['wedding', 'engagement'], im: pics('neelam-garden', 6), p: 'floral', tags: ['Floral', 'Painted', 'Modern', 'Any religion', 'English', 'Bifold'], col: ['Navy', 'Ivory'], match: 'neelam-garden', th: { bg: '#F7F1E2', ink: '#14265E', top: '', art: 'corner-navy' },
      d: 'Blue roses, lotus and lilac poppies on ivory, inside a navy envelope lined with the same flowers.',
      spec: [['Size', '9 x 6 in closed, 9 x 12 in open'], ['Fold', 'Bifold, opens upwards'], ['Thickness', PAPER], ['Envelope', '150 gsm, printed outside and inside'], ['Finish', 'Raised gold on the names and lines'], ['In the set', '1 envelope and 1 folded card'], ['Printed sides', 'Front, both inside pages and back']] },
    { k: 'invites', s: 'kumkum-garden', on: 4, t: 'Kumkum garden', l: 'Flower card in maroon', fn: ['wedding', 'engagement'], im: pics('kumkum-garden', 6), p: 'floral', tags: ['Floral', 'Painted', 'Silk saree border', 'Any religion', 'English', 'Bifold'], col: ['Maroon', 'Gold'], match: 'kumkum-garden', th: { bg: '#6E0F1A', ink: '#F6D489', top: '', art: 'corner-maroon' },
      d: 'Red lotus, coral poppies and pink peonies on maroon, with woven silk saree corners on the envelope.',
      spec: [['Size', '9 x 6 in closed, 9 x 12 in open'], ['Fold', 'Bifold, opens upwards'], ['Thickness', PAPER], ['Envelope', '150 gsm, printed outside and inside'], ['Finish', 'Raised gold on the names and lines'], ['In the set', '1 envelope and 1 folded card'], ['Printed sides', 'Front, both inside pages and back']] },
    { k: 'invites', s: 'vel-and-peacock', on: 3, t: 'Vel and peacock', l: 'Murugan card in Tamil and English', fn: ['wedding'], im: pics('vel-and-peacock', 7), p: 'divine', tags: ['Illustrated', 'Murugan', 'Peacock', 'Tamil', 'Thirukkural', 'Hindu', 'Bifold'], col: ['Beige', 'Green', 'Gold'], match: 'vel-and-peacock', th: { bg: '#F5ECDB', ink: '#8A4F12', top: 'bell-garland', art: 'vel' },
      d: 'Murugan on his peacock under a marigold garland. A full Tamil invitation on one page, English on the other, and a Thirukkural on the back.',
      spec: [['Size', '8 x 8 in closed, 16 x 8 in open'], ['Fold', 'Bifold, opens like a book'], ['Thickness', PAPER], ['Envelope', '150 gsm, feather lining inside'], ['Finish', 'Raised gold names and a raised pattern on the envelope'], ['In the set', '1 envelope and 1 folded card'], ['Printed sides', 'Front, both inside pages and back']] },
    { k: 'invites', s: 'navy-kattam', on: 2, t: 'Navy kattam', l: 'Three cards in one envelope', fn: ['wedding'], im: pics('navy-kattam', 6), p: 'suite', tags: ['Minimal', 'Kattam checks', 'Gold motifs', 'Card set', 'Hindu', 'English'], col: ['Navy', 'Gold'], match: 'navy-kattam', th: { bg: '#101E4E', ink: '#F3D58F', top: '', art: 'm-gopuram' },
      d: 'Woven checks with small gold elephants, parrots and lamps. One card each for the wedding, the reception and the celebrations.',
      spec: [['Size', '8 x 8 in envelope, 7.75 x 7.75 in cards'], ['Fold', 'Flat cards, no fold'], ['Thickness', PAPER + ', each card'], ['Envelope', '150 gsm, wine lining with gold motifs'], ['Finish', 'Raised gold on names and motifs'], ['In the set', '1 envelope and 3 cards'], ['Printed sides', 'Front of each card. The back is free for family details']] },
    { k: 'invites', s: 'emerald-gopuram', on: 1, t: 'Emerald gopuram', l: 'Gatefold with emblem and wax seal', fn: ['wedding'], im: pics('emerald-gopuram', 6), p: 'royal', tags: ['Royal', 'Temple', 'Floral', 'Gatefold', 'Wax seal', 'Hindu', 'English'], col: ['Green', 'Gold', 'Ivory'], match: 'emerald-gopuram', th: { bg: '#0B4030', ink: '#F2D48E', top: '', art: 'gopuram-gold' },
      d: 'Two doors held by your monogram emblem, ivory lotus and roses, and a gold gopuram on the back. The envelope closes with a wax seal.',
      spec: [['Size', '9 x 9 in closed, 18 x 9 in open'], ['Fold', 'Gatefold, two doors'], ['Thickness', PAPER + '. Emblem on 350 gsm board'], ['Envelope', '150 gsm with a window for the emblem'], ['Finish', 'Raised gold, die-cut emblem, wax seal'], ['In the set', '1 envelope, 1 gatefold card, 1 emblem, 1 seal'], ['Printed sides', 'Doors, three inside pages and back']] },
    { k: 'invites', s: 'peacock-and-kolam', on: 0, t: 'Peacock and kolam', l: 'Tamil gatefold', fn: ['wedding'], im: pics('peacock-and-kolam', 3), p: 'gate', tags: ['Illustrated', 'Peacock', 'Kolam', 'Tamil', 'Marigold', 'Hindu', 'Gatefold'], col: ['Ivory', 'Green'], match: 'peacock-and-kolam', th: { bg: '#F7F1DD', ink: '#1F4A2C', top: 'marigold', art: 'peacock-banana' },
      d: 'A gatefold card with a green kolam flap, marigold strings, a peacock and a temple tank on the back.',
      spec: [['Size', 'We confirm the size with you on WhatsApp'], ['Fold', 'Gatefold with a side flap'], ['Thickness', PAPER], ['Envelope', 'Plain or printed, your choice'], ['Finish', 'Matt print'], ['In the set', '1 gatefold card'], ['Printed sides', 'Front, inside and back']] },

    // mobile invites: one for every printed card, in the same theme. The wording changes with the function
    { k: 'digital', s: 'vinayagar-window', t: 'Vinayagar window', fn: ['wedding', 'engagement', 'housewarming', 'naming', 'kaathani'], tags: ['Vinayagar', 'Lotus damask', 'Hindu'] },
    { k: 'digital', s: 'neelam-garden', t: 'Neelam garden', fn: ['wedding', 'engagement', 'housewarming', 'naming', 'birthday'], tags: ['Floral', 'Modern', 'Any religion'] },
    { k: 'digital', s: 'kumkum-garden', t: 'Kumkum garden', fn: ['wedding', 'engagement', 'valaikappu', 'manjal', 'birthday'], tags: ['Floral', 'Painted', 'Any religion'] },
    { k: 'digital', s: 'vel-and-peacock', t: 'Vel and peacock', fn: ['wedding', 'housewarming', 'kaathani', 'naming'], tags: ['Illustrated', 'Murugan', 'Hindu'] },
    { k: 'digital', s: 'navy-kattam', t: 'Navy kattam', fn: ['wedding', 'engagement', 'housewarming'], tags: ['Minimal', 'Kattam checks', 'Gold motifs'] },
    { k: 'digital', s: 'emerald-gopuram', t: 'Emerald gopuram', fn: ['wedding', 'engagement'], tags: ['Royal', 'Temple', 'Floral'] },
    { k: 'digital', s: 'peacock-and-kolam', t: 'Peacock and kolam', fn: ['wedding', 'engagement', 'kaathani', 'valaikappu', 'manjal'], tags: ['Illustrated', 'Peacock', 'Marigold'] },

    // One example website for now. It works for every function; add more here as they are designed.
    { k: 'web', s: 'kovil-sunrise', t: 'Kovil sunrise', l: 'Works for every function', fn: ['wedding', 'engagement', 'valaikappu', 'housewarming', 'birthday', 'naming', 'kaathani', 'manjal'], im: ['website.webp'], tags: ['Events', 'Maps', 'Countdown', 'RSVP'] },

    { k: 'extras', s: 'welcome-board', t: 'Welcome board set', l: 'Entrance board and table signs', fn: ['wedding', 'engagement'], im: ['tba-board.webp'], tba: 1, p: 'board', unit: 'set', d: 'An entrance welcome board with matching table signs.' },
    { k: 'extras', s: 'lotus-thank-you', t: 'Lotus thank you card', l: 'Thank you cards', fn: ['wedding', 'engagement', 'valaikappu', 'housewarming'], im: ['tba-thanks.webp'], tba: 1, p: 'thanks', unit: 'card', d: 'A small thank you card to go with the return gift.' },
    { k: 'extras', s: 'return-gift-box', t: 'Return gift box', l: 'Gift boxes and tags', fn: ['wedding', 'engagement', 'valaikappu', 'birthday'], im: ['tba-gift.webp'], tba: 1, p: 'gift', unit: 'box', d: 'A printed box and tag for your thamboolam or return gift.' },
    { k: 'extras', s: 'countdown-graphics', t: 'Countdown graphics', l: 'Status and story pictures', fn: ['wedding', 'engagement', 'housewarming', 'birthday'], im: ['tba-social.webp'], tba: 1, p: 'social', unit: 'picture', d: 'Countdown pictures for WhatsApp status and Instagram stories.' }
  ];

  /* ---------- 6. albums: occasions and styles. The spreads show our cards, marked Image to be added, until real album photos are ready ---------- */
  V.albumFor = { wedding: ['Wedding', ['kumkum-garden', 'emerald-gopuram', 'vel-and-peacock', 'neelam-garden']], engagement: ['Engagement', ['neelam-garden', 'kumkum-garden', 'navy-kattam', 'emerald-gopuram']], prewedding: ['Pre-wedding', ['emerald-gopuram', 'neelam-garden', 'kumkum-garden', 'navy-kattam']], family: ['Family functions', ['vel-and-peacock', 'peacock-and-kolam', 'kumkum-garden', 'emerald-gopuram']] };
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
    if (i.ask) return 1e9;      // no price yet: never inside a price band, never first by price
    if (i.k === 'digital') return V.price.digital;
    if (i.k === 'web') return V.price.web;
    var p = V.price[i.p]; return Math.min.apply(0, Object.keys(p).map(function (q) { return p[q]; }));
  };
  V.priceLine = function (i) {
    if (i.ask) return 'Price on request';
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
  V.pic = function (i) { return i.k === 'invites' ? 'assets/s/' + i.s + '.webp' : i.im ? 'assets/s/' + i.im[0] : 'assets/thumbs/' + i.k + '-' + i.s + '.jpg'; };
  V.big = function (i, n) { return (i.k === 'invites' ? 'assets/cards/' : 'assets/s/') + i.im[n || 0]; };
  V.more = MORE;
  V.premium = function (i) { return i.k === 'invites' && !i.ask && V.lowest(i) >= V.premiumFrom; };
  V.tags = function (i) { return (V.premium(i) ? ['Premium'] : []).concat(i.tags || []); };
  /* everything a visitor might type for this design */
  V.words = function (i) { return [i.t, i.l, i.d, V.tags(i).join(' '), (i.col || []).join(' '), i.fn.map(function (f) { return V.fn[f].n + ' ' + V.fn[f].ta; }).join(' '), i.tags && i.tags.indexOf('Tamil') >= 0 ? 'தமிழ்' : '', i.s === 'vel-and-peacock' ? 'முருகன் மயில் வேல் god' : ''].join(' ').toLowerCase(); };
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
