/* ==========================================================================
   VIZHA CATALOGUE: the one file to edit for prices, designs and contact links.
   Every page (home, card, studio, website, invite) reads from here.
   ========================================================================== */
(function () {
  var V = (window.VZ = {});

  /* ---------- 1. contact ---------- */
  V.contact = {
    whatsapp: '919659490703',   // e.g. '919876543210' (country code, no + or spaces). Empty = WhatsApp asks who to send to
    email: 'hello@vizha.in',
    instagram: ''               // e.g. 'https://www.instagram.com/yourpage/'
  };

  /* the public team code from team.html. Final website links and clean downloads only work once this is filled in */
  V.teamKey = 'BC0zTNM5eB1WG2uw_i9pqVa5CsWuEySbuzXEEGeKBoXhVDM0Xsc4j3_neNg4YE9qyqztwxy0snobYGrbmE35nAc';

  /* ---------- 2. prices (SAMPLE FIGURES, replace with real ones) ---------- */
  V.samplePrices = true;        // set to false once the prices below are real; hides the "sample prices" note
  V.price = {
    digital: 9,                 // one image invitation, all details on one page. Free for every function except some wedding designs (see V.free), and all are free with a printed order
    web: 99,                    // one website invitation
    video: 49,                  // one video invitation
    // printed cards: price of ONE card at each quantity
    gate:    { 100: 74, 200: 62, 300: 54, 500: 48, 750: 44, 1000: 40 },
    royal:   { 100: 185, 200: 160, 300: 145, 500: 130, 750: 120, 1000: 112 },
    window:  { 100: 130, 200: 112, 300: 100, 500: 90, 750: 82, 1000: 76 },
    suite:   { 100: 110, 200: 95, 300: 85, 500: 75, 750: 69, 1000: 64 },
    divine:  { 100: 120, 200: 104, 300: 94, 500: 84, 750: 77, 1000: 72 },
    floral:  { 100: 98, 200: 84, 300: 75, 500: 66, 750: 62, 1000: 59 },
    flat:    { 100: 45, 200: 38, 300: 34, 500: 30, 750: 27, 1000: 25 },      // Retro cards: flat, no gold foil
    slide:   { 100: 165, 200: 142, 300: 128, 500: 115, 750: 105, 1000: 98 },   // Magic slide pull card
    // extras
    board:   { 1: 1299, 2: 1199, 3: 1099 },
    thanks:  { 100: 12, 200: 10, 300: 8, 500: 7 },
    gift:    { 50: 49, 100: 42, 200: 36, 300: 32 },
    social:  { 1: 149, 3: 129, 5: 99 }
  };

  /* what people get when they order printed cards (SAMPLE OFFERS) */
  V.offer = {
    digital: 0,                 // image invitation in the same theme: free
    web: 49,                    // website invitation, in place of V.price.web
    album: 10,                  // percent off album design
    extras: 10                  // percent off matching extras added to the same order
  };

  /* cards on offer: the usual price at each quantity. The offer price is the one in V.price.
     Only list a price here if you have really sold at it. To end an offer, delete its line */
  V.was = {
    floral: { 100: 132, 200: 113, 300: 101, 500: 89, 750: 83, 1000: 80 }
  };
  V.offerName = 'Opening offer';
  V.offerEnds = '';             // e.g. '2027-01-31'. Leave empty until there is a real last day

  /* mobile, video and website invitations: the regular price, shown crossed out beside the offer price in V.price.
     This is the price you go back to when the offer ends. To end an offer, put the same number in V.price, or delete the line here */
  V.regular = { digital: 90, web: 990, video: 490 };

  /* image invitations that cost nothing: every design for these functions, and these designs for every function */
  /* image invitations are marketing, not income: every function except weddings is free; for weddings, these designs are free and the rest are paid */
  V.free = { fn: ['engagement', 'valaikappu', 'manjal', 'kaathani', 'naming', 'birthday', 'housewarming'], designs: ['vinayagar-window', 'neelam-garden', 'kumkum-garden', 'navy-kattam', 'milestone', 'bougainvillea', 'matchbox', 'paper-moon', 'egret-lotus', 'terrace-stars', 'palace-mural', 'chalk-slate'] };

  /* albums: price of ONE sheet at each number of sheets. The first number is the smallest order */
  V.sheets = { 20: 80, 40: 76, 60: 73, 100: 70 };

  /* sorting and filters for printed cards. A card gets the Premium tag by itself when its lowest price is this much or more */
  V.premiumFrom = 70;
  V.sorts = [['new', 'Newest first'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['name', 'Name: A to Z']];
  V.bands = [['', 'Any price'], ['0-60', 'From under ₹60'], ['60-90', 'From ₹60 to ₹90'], ['90-9999', 'From above ₹90']]; // compares the "From" price shown on each card

  /* delivery, shown on every card page, in the questions and in the terms */
  V.delivery = { days: '7 to 10 working days', area: 'We send by courier anywhere in India', cost: 'The courier charge depends on your PIN code. We tell you before you pay.' };

  /* customer reviews, up to three. The ones marked sample: 1 are filler to show the layout, and the line under the heading says so.
     When a real review comes in, change q, n, city and fn, and remove sample: 1. The line changes by itself once all are real */
  V.reviews = [
    { sample: 1, fn: 'Wedding', q: 'Card super-ah vandhuchu. Relatives ellarum enga print panneenga nu kettaanga.', n: 'Divya S', city: 'Coimbatore' },
    { sample: 1, fn: 'Housewarming', q: 'Tamil wording ellam correct-ah pannitaanga. Amma ku romba happy.', n: 'Senthil Kumar', city: 'Coimbatore' },
    { sample: 1, fn: 'Engagement', q: 'We just sent the names on WhatsApp. Invite ready aana udane family group la share pannitom.', n: 'Nandhini R', city: 'Madurai' }
  ];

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
  /* the menu: k category, i picture in assets/s/, t small label. The line in the menu is m in V.cat */
  V.create = [{ k: 'invites', i: 'kumkum-garden', t: ['Tamil and English'] }, { k: 'digital', i: 'digital', t: ['Free with printed cards'] }, { k: 'video', i: 'video-oonjal', t: ['Your names inside'] }, { k: 'web', i: 'website', t: ['One link to share'] }, { k: 'album', i: 'album', t: ['From your photos'] }, { k: 'extras', i: 'extras', t: ['Match your card'] }];
  V.cat = {
    invites: { n: 'Printed invitations', m: 'Choose a card and how many. We print them.', d: 'Choose a card and how many you need. Send us your details on WhatsApp and we print them.', unit: 'card', cta: 'See prices' },
    digital: { n: 'Image invitations', m: 'One picture to share on WhatsApp. You edit it.', d: 'All details on one page. Change the names, colours and artwork yourself. Free for engagements and family functions; for weddings, some designs are free.', cta: 'Edit this design', custom: ['An image invitation drawn for your family.', 'Tell us the colours, artwork and wording you have in mind, in Tamil or English. We send a price first, and a first design to check before anything is final.'] },
    web:     { n: 'Website invitations', m: 'One link with events, maps, countdown and RSVP.', d: 'Answer a few steps and get one link with your events, maps, countdown and RSVP.', cta: 'Make it yours', custom: ['A website designed around your vizha.', 'Your photographs, your story and your events, laid out for you. Tell us what you want and we send a price before we start.'] },
    video:   { n: 'Video invitations', m: 'See your own names moving inside the video.', d: 'Type your names, date and venue, and watch them move inside the video. Order it and we send the full HD video for WhatsApp and Instagram.', cta: 'Put your names in', custom: ['A video made for your family.', 'Your own photos, your likeness or a story of your own. Tell us what you have in mind. We send a price first, and a first look to check before anything is final.'] },
    album:   { n: 'Album design', m: 'Designed for you, from your photographs.', d: 'Every album is designed for you, from your own photographs. See the styles we work in, then choose how many sheets you need.' },
    extras:  { n: 'Wedding extras', m: 'Boards, thank you cards and gift boxes to match.', d: 'Welcome boards, thank you cards and gift boxes that match your invitation.', cta: 'See prices', custom: ['Extras made just for your function.', 'Need another size, another item, or a theme of your own? Tell us what you need and how many. We send a price before we start.'] }
  };

  /* ---------- 5. designs ----------
     k: category, s: address name, t: title, l: line, fn: functions, im: pictures (assets/cards/…), h: wide picture for the first screen
     p: price list above (printed + extras), match: the image invitation in the same theme
     p: the name of its price list above. Every card needs one
     near: 1 when the image invitation only goes with the card and is not the same theme. who: names shown on the matching board and gifts
     tags: what people search for (Premium is added by itself), col: colours for the filter, on: date added
     spec: card details shown above the order form. Paper and thickness are SAMPLES until the printer confirms */
  var PAPER = '300 gsm art board, about 0.4 mm thick', MORE = ['Extra card for each function', 'Map as a QR code', 'Tamil, English or both', 'Family and relatives’ names', 'A photo of the couple', 'A verse or blessing', 'Guest names on the envelope'];
  function pics(s, n) { for (var L = [], i = 1; i <= n; i++) L.push(s + '-' + i + '.webp'); return L; }
  function flat(size, sides) { return [['Size', size], ['Fold', 'Flat card, no fold'], ['Thickness', PAPER], ['Envelope', 'Plain or printed, your choice'], ['Finish', 'Matt print'], ['In the set', '1 card'], ['Printed sides', sides]]; }
  V.items = [
    // Retro collection: flat cards printed on both sides. Pictures: mockup, front, back. Prices are the flat list above
    { k: 'invites', s: 'retro-temple-tank', on: 24, p: 'flat', near: 1, t: 'Retro temple tank', l: 'Landscape Tamil wedding card', fn: ['wedding'], im: pics('retro-temple-tank', 3), tags: ['Retro', 'Illustrated', 'Temple', 'Elephant', 'Lotus', 'Banana leaf', 'Tamil', 'Family names', 'Hindu', 'Landscape', 'Flat card'], col: ['Pink', 'Ivory', 'Maroon'], match: 'peacock-and-kolam', th: { bg: '#D9827F', ink: '#7E1420', top: 'thoranam', art: 'lotus' },
      d: 'A temple tank full of lotus, a dressed elephant and a kuthuvilakku under a mango leaf thoranam. The full Tamil invitation is on the back.',
      spec: flat('9 x 6 in, landscape', 'Front and back') },
    { k: 'invites', s: 'retro-rose-arch', on: 23, p: 'flat', t: 'Retro rose arch', l: 'Nikah card in emerald and ivory', fn: ['wedding'], im: pics('retro-rose-arch', 3), tags: ['Retro', 'Illustrated', 'Nikah', 'Muslim', 'Mosque', 'Lantern', 'Floral', 'Bismillah', 'English', 'Portrait', 'Flat card'], col: ['Green', 'Ivory', 'Gold'], match: 'rose-arch', who: 'Aisha & Imran', th: { bg: '#12402C', ink: '#F2D48E', top: '', art: 'corner-ivory' },
      d: 'A carved arch wrapped in roses, with lanterns above and a mosque garden below. Both families and the venue are on the back, over a flowering tree.',
      spec: flat('5 x 7 in, portrait', 'Front and back') },
    { k: 'invites', s: 'retro-pudhumanai', on: 22, p: 'flat', t: 'Retro pudhumanai', l: 'Housewarming card in Tamil', fn: ['housewarming'], im: pics('retro-pudhumanai', 3), tags: ['Retro', 'Illustrated', 'Traditional house', 'Kolam', 'Pongal pot', 'Cow and calf', 'Banana leaf', 'Tamil', 'Hindu', 'Square', 'Flat card'], col: ['Ivory', 'Maroon'], match: 'pudhumanai', th: { bg: '#F5E6CB', ink: '#7E1420', top: 'thoranam', art: 'kolam-red' },
      d: 'A tiled village house with banana trees at the door, a boiling pongal pot, a cow and calf, and a kolam in the yard. The Tamil invitation is on the back.',
      spec: flat('6.5 x 6.5 in, square', 'Front and back') },
    { k: 'invites', s: 'retro-lily-garden', on: 21, p: 'flat', t: 'Retro lily garden', l: 'Church wedding card in blue', fn: ['wedding'], im: pics('retro-lily-garden', 3), tags: ['Retro', 'Illustrated', 'Church', 'Christian', 'Lily', 'Dove', 'Floral', 'Bible verse', 'English', 'Portrait', 'Flat card'], col: ['Blue', 'Ivory'], match: 'lily-garden', who: 'Rebecca & Daniel', th: { bg: '#7F9FC4', ink: '#FFFFFF', top: '', art: 'corner-navy' },
      d: 'A white church among palms and lilies, with a dove above the names. A Bible verse, both families and the service times are on the ivory back.',
      spec: flat('5 x 7 in, portrait', 'Front and back') },
    { k: 'invites', s: 'retro-cradle', on: 20, p: 'flat', t: 'Retro cradle', l: 'Valaikappu card in pink', fn: ['valaikappu'], im: pics('retro-cradle', 3), tags: ['Retro', 'Illustrated', 'Cradle', 'Bangles', 'Baby shower', 'Parrot', 'Lotus', 'Tamil and English', 'Hindu', 'Portrait', 'Flat card'], col: ['Pink', 'Maroon'], match: 'cradle', who: 'Priya', th: { bg: '#D98886', ink: '#6B1020', top: '', art: 'lotus' },
      d: 'A carved wooden cradle hung with flowers, with trays of bangles, fruit and kumkum in front. Tamil heading with English details on the back.',
      spec: flat('5 x 7 in, portrait', 'Front and back') },
    { k: 'invites', s: 'retro-village-temple', on: 19, p: 'flat', t: 'Retro village temple', l: 'Kaadhu kuthu card in Tamil', fn: ['kaathani'], im: pics('retro-village-temple', 3), tags: ['Retro', 'Illustrated', 'Ear piercing', 'Village temple', 'Ayyanar horse', 'Banyan tree', 'Kids', 'Tamil', 'Hindu', 'Square', 'Flat card'], col: ['Orange', 'Maroon'], match: 'village-temple', th: { bg: '#CF622D', ink: '#FCE3A8', top: '', art: 'lamp' },
      d: 'A village temple under a banyan tree, with terracotta horses, a toy horse, pinwheels and the gold earrings on a tray. The Tamil invitation is on the back.',
      spec: flat('6 x 6 in, square', 'Front and back') },
    { k: 'invites', s: 'retro-mehendi-and-haldi', on: 18, p: 'flat', near: 1, t: 'Retro mehendi and haldi', l: 'One card for two functions', fn: ['wedding'], im: pics('retro-mehendi-and-haldi', 3), tags: ['Retro', 'Illustrated', 'Mehendi', 'Haldi', 'Marigold', 'Two functions', 'English', 'Hindu', 'Portrait', 'Flat card'], col: ['Green', 'Yellow'], match: 'peacock-and-kolam', th: { bg: '#8C9A66', ink: '#FDF3DC', top: 'marigold', art: 'marigold' },
      d: 'Mehendi on one side in leaf green, haldi on the other in turmeric yellow. Each side has its own date, time and place.',
      spec: flat('5 x 7 in, portrait', 'Mehendi on one side, haldi on the other') },
    { k: 'invites', s: 'retro-thamboolam', on: 17, p: 'flat', t: 'Retro thamboolam', l: 'Engagement card in Tamil', fn: ['engagement'], im: pics('retro-thamboolam', 3), tags: ['Retro', 'Illustrated', 'Nichayathartham', 'Thamboolam plate', 'Silk saree', 'Parrot', 'Lotus', 'Tamil', 'Hindu', 'Tall', 'Flat card'], col: ['Green', 'Gold', 'Maroon'], match: 'thamboolam', th: { bg: '#0F5A55', ink: '#F2D48E', top: '', art: 'lotus' },
      d: 'A thamboolam plate with a silk saree, fruit, betel leaves and a garland, watched by two parrots. The Tamil invitation is on the back.',
      spec: flat('4.5 x 8 in, tall', 'Front and back') },
    { k: 'invites', s: 'retro-night-garden', on: 16, p: 'flat', near: 1, t: 'Retro night garden', l: 'Walima card in midnight blue', fn: ['wedding'], im: pics('retro-night-garden', 3), tags: ['Retro', 'Illustrated', 'Walima', 'Muslim', 'Reception', 'Lantern', 'Palace garden', 'Monogram', 'English', 'Landscape', 'Flat card'], col: ['Navy', 'Gold'], match: 'neelam-garden', who: 'Aisha & Imran', th: { bg: '#0F2B47', ink: '#F2D48E', top: '', art: 'corner-navy' },
      d: 'A palace garden and pool at night, lit by lanterns under a crescent moon. Your monogram sits above a flowering tree on the back.',
      spec: flat('9 x 6 in, landscape', 'Front and back') },
    { k: 'invites', s: 'retro-royal-peacocks', on: 15, p: 'flat', near: 1, t: 'Retro royal peacocks', l: 'Reception card in deep green', fn: ['wedding'], im: pics('retro-royal-peacocks', 3), tags: ['Retro', 'Illustrated', 'Reception', 'Peacock', 'Lotus', 'Jasmine garland', 'Royal', 'English', 'Hindu', 'Landscape', 'Flat card'], col: ['Green', 'Gold'], match: 'peacock-and-kolam', th: { bg: '#143F28', ink: '#F2D48E', top: '', art: 'peacock' },
      d: 'Two peacocks on stone pillars, facing each other over a lotus pond, with a jasmine garland along the top. Both families and the venue are on the back.',
      spec: flat('9 x 5 in, landscape', 'Front and back') },
    { k: 'invites', s: 'retro-temple-car', on: 14, p: 'flat', t: 'Retro temple car', l: 'Tamil wedding card in ivory', fn: ['wedding'], im: pics('retro-temple-car', 3), tags: ['Retro', 'Illustrated', 'Temple car', 'Ther', 'Kolam', 'Temple', 'Tamil', 'Family names', 'Hindu', 'Portrait', 'Flat card'], col: ['Ivory', 'Maroon'], match: 'temple-car', th: { bg: '#F5E9D3', ink: '#7E1420', top: 'thoranam', art: 'kolam-red' },
      d: 'A wooden temple car on a street covered in kolam, with the gopuram behind it. The full Tamil invitation is on the back.',
      spec: flat('5 x 7 in, portrait', 'Front and back') },
    { k: 'invites', s: 'retro-rose-balcony', on: 13, p: 'flat', near: 1, t: 'Retro rose balcony', l: 'Nikah and walima card in rose', fn: ['wedding'], im: pics('retro-rose-balcony', 3), tags: ['Retro', 'Illustrated', 'Nikah', 'Walima', 'Muslim', 'Floral', 'Lantern', 'Bismillah', 'English', 'Square', 'Flat card'], col: ['Pink', 'Maroon', 'Ivory'], match: 'kumkum-garden', who: 'Mariam & Yusuf', th: { bg: '#CF7F78', ink: '#FFF6E6', top: '', art: 'flowers' },
      d: 'Two doves on a carved marble balcony, framed by roses and lanterns. Nikah and walima details are both on the wine back.',
      spec: flat('6.5 x 6.5 in, square', 'Front and back') },
    { k: 'invites', s: 'retro-chapel-by-the-sea', on: 12, p: 'flat', near: 1, t: 'Retro chapel by the sea', l: 'Church wedding card in green', fn: ['wedding'], im: pics('retro-chapel-by-the-sea', 3), tags: ['Retro', 'Illustrated', 'Church', 'Christian', 'Beach', 'Lily', 'Dove', 'Rose', 'Bible verse', 'English', 'Landscape', 'Flat card'], col: ['Green', 'Ivory'], match: 'emerald-gopuram', who: 'Angela & Joshua', th: { bg: '#254B36', ink: '#F7EBD0', top: '', art: 'corner-ivory' },
      d: 'A small white chapel by the sea, inside a border of white lilies and blush roses. A Bible verse, both families and the timings are on the back.',
      spec: flat('9 x 6 in, landscape', 'Front and back') },
    { k: 'invites', s: 'retro-ivory-garden', on: 11, p: 'flat', t: 'Retro ivory garden', l: 'Minimal nikah card', fn: ['wedding'], im: pics('retro-ivory-garden', 3), tags: ['Retro', 'Illustrated', 'Nikah', 'Muslim', 'Minimal', 'Floral', 'Mosque', 'Lantern', 'Bismillah', 'English', 'Portrait', 'Flat card'], col: ['Ivory', 'Green'], match: 'ivory-garden', who: 'Nadia & Farhan', th: { bg: '#F6EFDF', ink: '#3F6347', top: '', art: 'corner-ivory' },
      d: 'Rose vines on plain ivory, with one lantern and a mosque in soft green. Both families and the venue are on the sage back.',
      spec: flat('5 x 7 in, portrait', 'Front and back') },
    { k: 'invites', s: 'retro-little-krishna', on: 10, p: 'flat', t: 'Retro little Krishna', l: 'Naming ceremony card in blue', fn: ['naming'], im: pics('retro-little-krishna', 3), tags: ['Retro', 'Illustrated', 'Krishna', 'Cradle', 'Peacock', 'Flute', 'Cow', 'Baby', 'Tamil and English', 'Hindu', 'Portrait', 'Flat card'], col: ['Blue', 'Green'], match: 'little-krishna', th: { bg: '#7FA3C7', ink: '#FFF6E0', top: '', art: 'peacock' },
      d: 'A cradle, a flute, butter pots, a calf and a peacock from little Krishna’s story. Tamil heading with English details on the back.',
      spec: flat('5 x 7 in, portrait', 'Front and back') },
    { k: 'invites', s: 'retro-sixtieth-wedding', on: 9, p: 'flat', near: 1, t: 'Retro sixtieth wedding', l: 'Sashtiapthapoorthi card in Tamil', fn: ['wedding'], im: pics('retro-sixtieth-wedding', 3), tags: ['Retro', 'Illustrated', 'Sixtieth wedding', 'Arubadham kalyanam', 'Sashtiapthapoorthi', 'Couple picture', 'Kalasam', 'Tamil', 'Hindu', 'Portrait', 'Flat card'], col: ['Maroon', 'Gold'], match: 'vinayagar-window', who: 'Selvi & Murugan', th: { bg: '#6E0F16', ink: '#F6D489', top: '', art: 'lamp' },
      d: 'The couple seated in silk and garlands, with kalasams and lamps in front. The Tamil invitation from the children is on the back.',
      spec: flat('5 x 7 in, portrait', 'Front and back') },
    { k: 'invites', s: 'retro-green-canopy', on: 8, p: 'flat', t: 'Retro green canopy', l: 'Manjal neerattu card in Tamil', fn: ['manjal'], im: pics('retro-green-canopy', 3), tags: ['Retro', 'Illustrated', 'Puberty ceremony', 'Leaf canopy', 'Banana leaf', 'Seer thattu', 'Tamil', 'Family names', 'Hindu', 'Portrait', 'Flat card'], col: ['Purple', 'Maroon'], match: 'green-canopy', th: { bg: '#9A7BA0', ink: '#FFF3D6', top: 'thoranam', art: 'lotus' },
      d: 'A green leaf canopy between banana trees, with the seer plates laid out in front. The Tamil invitation is on the back.',
      spec: flat('5 x 7 in, portrait', 'Front and back') },

    // Illustrated Tamil trifolds. Pictures: closed, opening, inside, back
    { k: 'invites', s: 'kalyana-veedu', on: 26, p: 'gate', near: 1, t: 'Kalyana veedu', l: 'Tamil trifold with a village house', fn: ['wedding'], im: pics('kalyana-veedu', 4), tags: ['Illustrated', 'Traditional house', 'Couple picture', 'Nadaswaram', 'Peacock', 'Banana leaf', 'Thirukkural', 'Tamil and English', 'Family names', 'Hindu', 'Trifold', 'Portrait'], col: ['Maroon', 'Green', 'Yellow'], match: 'peacock-and-kolam', th: { bg: '#8E1220', ink: '#F7CF62', top: 'thoranam', art: 'lamp' },
      d: 'The door of a Tamil village house opens to your full invitation, with nadaswaram players on one side and the mandapam on the other. The couple sit under a flower canopy on the back, with a Thirukkural.',
      spec: [['Size', '14 x 9 in open'], ['Fold', 'Trifold, two flaps'], ['Thickness', PAPER], ['Envelope', 'Plain or printed, your choice'], ['Finish', 'Matt print'], ['In the set', '1 trifold card'], ['Printed sides', 'Front, inside and back']] },
    { k: 'invites', s: 'temple-door', on: 25, p: 'gate', near: 1, t: 'Temple door', l: 'Tamil trifold in ivory and gold', fn: ['wedding'], im: pics('temple-door', 4), tags: ['Illustrated', 'Temple', 'Temple door', 'Yali pillar', 'Couple picture', 'Marigold', 'Kurunthogai', 'Tamil and English', 'Family names', 'Hindu', 'Trifold', 'Portrait'], col: ['Ivory', 'Gold', 'Maroon'], match: 'emerald-gopuram', th: { bg: '#F4E8D0', ink: '#7E1420', top: 'marigold', art: 'gopuram-gold' },
      d: 'A carved ivory temple door beside a yali pillar. It opens to a pillared hall with the full invitation, and the couple climb the temple steps at sunrise on the back, with lines from Kurunthogai.',
      spec: [['Size', '14 x 9 in open'], ['Fold', 'Trifold, two flaps'], ['Thickness', PAPER], ['Envelope', 'Plain or printed, your choice'], ['Finish', 'Matt print'], ['In the set', '1 trifold card'], ['Printed sides', 'Front, inside and back']] },

    { k: 'invites', s: 'magic-slide', on: 7, p: 'slide', near: 1, t: 'Magic slide', l: 'Pull card that changes in the window', fn: ['wedding'], im: pics('magic-slide', 6), tags: ['Pull card', 'Couple picture', 'Cut-out window', 'Banana leaf', 'Lotus', 'Temple', 'English', 'Hindu', 'Portrait'], col: ['Ivory', 'Green', 'Gold'], match: 'peacock-and-kolam', th: { bg: '#F7F2E7', ink: '#2F5138', top: '', art: 'banana' },
      d: 'Pull the card down and the couple in the arched window turns into your wedding details. Banana leaves, lotus and marigold on ivory, with both families on the back. Your own photo can go in the window.',
      spec: [['Size', '5.5 x 8.5 in closed, about 9.6 in long when pulled'], ['Fold', 'Pull card that slides inside a cover'], ['Thickness', '250 gsm smooth card'], ['Envelope', 'Fits a 6 x 9 in envelope'], ['Finish', 'Gold names and lines'], ['In the set', '1 pull card, put together'], ['Printed sides', 'Cover, picture, details and back']] },
    { k: 'invites', s: 'vinayagar-window', on: 6, t: 'Vinayagar window', l: 'Cut-out window card in rose sandal', fn: ['wedding'], im: pics('vinayagar-window', 9), p: 'window', tags: ['Vinayagar', 'Cut-out window', 'Raised pattern', 'Lotus damask', 'Tamil and English', 'Family names', 'Hindu', 'Bifold', 'Square'], col: ['Beige', 'Maroon', 'Gold'], match: 'vinayagar-window', th: { bg: '#E4D1BE', ink: '#7E1420', top: '', art: 'ganesha' },
      d: 'A gold Vinayagar seen through a cut-out window, on raised lotus damask. Tamil invitation on one page, English and the programme on the other, and both families on the back.',
      spec: [['Size', '7 x 7 in closed, 14 x 7 in open'], ['Fold', 'Bifold, opens like a book'], ['Thickness', PAPER], ['Envelope', '150 gsm with a 2.6 in cut-out window, wine lining'], ['Finish', 'Raised gold and a raised pattern'], ['In the set', '1 envelope and 1 folded card'], ['Printed sides', 'Front, both inside pages and back']] },
    { k: 'invites', s: 'neelam-garden', on: 5, t: 'Neelam garden', l: 'Flower card in navy and ivory', fn: ['wedding', 'engagement'], im: pics('neelam-garden', 6), p: 'floral', tags: ['Floral', 'Painted', 'Modern', 'Any religion', 'English', 'Bifold', 'Landscape'], col: ['Navy', 'Ivory'], match: 'neelam-garden', th: { bg: '#F7F1E2', ink: '#14265E', top: '', art: 'corner-navy' },
      d: 'Blue roses, lotus and lilac poppies on ivory, inside a navy envelope lined with the same flowers.',
      spec: [['Size', '9 x 6 in closed, 9 x 12 in open'], ['Fold', 'Bifold, opens upwards'], ['Thickness', PAPER], ['Envelope', '150 gsm, printed outside and inside'], ['Finish', 'Raised gold on the names and lines'], ['In the set', '1 envelope and 1 folded card'], ['Printed sides', 'Front, both inside pages and back']] },
    { k: 'invites', s: 'kumkum-garden', on: 4, t: 'Kumkum garden', l: 'Flower card in maroon', fn: ['wedding', 'engagement'], im: pics('kumkum-garden', 6), p: 'floral', tags: ['Floral', 'Painted', 'Silk saree border', 'Any religion', 'English', 'Bifold', 'Landscape'], col: ['Maroon', 'Gold'], match: 'kumkum-garden', th: { bg: '#6E0F1A', ink: '#F6D489', top: '', art: 'corner-maroon' },
      d: 'Red lotus, coral poppies and pink peonies on maroon, with woven silk saree corners on the envelope.',
      spec: [['Size', '9 x 6 in closed, 9 x 12 in open'], ['Fold', 'Bifold, opens upwards'], ['Thickness', PAPER], ['Envelope', '150 gsm, printed outside and inside'], ['Finish', 'Raised gold on the names and lines'], ['In the set', '1 envelope and 1 folded card'], ['Printed sides', 'Front, both inside pages and back']] },
    { k: 'invites', s: 'vel-and-peacock', on: 3, t: 'Vel and peacock', l: 'Murugan card in Tamil and English', fn: ['wedding'], im: pics('vel-and-peacock', 7), p: 'divine', tags: ['Illustrated', 'Murugan', 'Peacock', 'Tamil and English', 'Thirukkural', 'Hindu', 'Bifold', 'Square'], col: ['Beige', 'Green', 'Gold'], match: 'vel-and-peacock', th: { bg: '#F5ECDB', ink: '#8A4F12', top: 'bell-garland', art: 'vel' },
      d: 'Murugan on his peacock under a marigold garland. A full Tamil invitation on one page, English on the other, and a Thirukkural on the back.',
      spec: [['Size', '8 x 8 in closed, 16 x 8 in open'], ['Fold', 'Bifold, opens like a book'], ['Thickness', PAPER], ['Envelope', '150 gsm, feather lining inside'], ['Finish', 'Raised gold names and a raised pattern on the envelope'], ['In the set', '1 envelope and 1 folded card'], ['Printed sides', 'Front, both inside pages and back']] },
    { k: 'invites', s: 'navy-kattam', on: 2, t: 'Navy kattam', l: 'Three cards in one envelope', fn: ['wedding'], im: pics('navy-kattam', 6), p: 'suite', tags: ['Minimal', 'Kattam checks', 'Gold motifs', 'Card set', 'Hindu', 'English', 'Reception', 'Flat card', 'Square'], col: ['Navy', 'Gold'], match: 'navy-kattam', th: { bg: '#101E4E', ink: '#F3D58F', top: '', art: 'm-gopuram' },
      d: 'Woven checks with small gold elephants, parrots and lamps. One card each for the wedding, the reception and the celebrations.',
      spec: [['Size', '8 x 8 in envelope, 7.75 x 7.75 in cards'], ['Fold', 'Flat cards, no fold'], ['Thickness', PAPER + ', each card'], ['Envelope', '150 gsm, wine lining with gold motifs'], ['Finish', 'Raised gold on names and motifs'], ['In the set', '1 envelope and 3 cards'], ['Printed sides', 'Front of each card. The back is free for family details']] },
    { k: 'invites', s: 'emerald-gopuram', on: 1, t: 'Emerald gopuram', l: 'Gatefold with emblem and wax seal', fn: ['wedding'], im: pics('emerald-gopuram', 6), p: 'royal', tags: ['Royal', 'Temple', 'Floral', 'Gatefold', 'Wax seal', 'Hindu', 'English', 'Square'], col: ['Green', 'Gold', 'Ivory'], match: 'emerald-gopuram', th: { bg: '#0B4030', ink: '#F2D48E', top: '', art: 'gopuram-gold' },
      d: 'Two doors held by your monogram emblem, ivory lotus and roses, and a gold gopuram on the back. The envelope closes with a wax seal.',
      spec: [['Size', '9 x 9 in closed, 18 x 9 in open'], ['Fold', 'Gatefold, two doors'], ['Thickness', PAPER + '. Emblem on 350 gsm board'], ['Envelope', '150 gsm with a window for the emblem'], ['Finish', 'Raised gold, die-cut emblem, wax seal'], ['In the set', '1 envelope, 1 gatefold card, 1 emblem, 1 seal'], ['Printed sides', 'Doors, three inside pages and back']] },
    { k: 'invites', s: 'peacock-and-kolam', on: 0, t: 'Peacock and kolam', l: 'Tamil trifold', fn: ['wedding'], im: pics('peacock-and-kolam', 3), p: 'gate', tags: ['Illustrated', 'Peacock', 'Kolam', 'Tamil', 'Marigold', 'Hindu', 'Trifold', 'Portrait'], col: ['Ivory', 'Green'], match: 'peacock-and-kolam', th: { bg: '#F7F1DD', ink: '#1F4A2C', top: 'marigold', art: 'peacock-banana' },
      d: 'A trifold card with a green kolam flap, marigold strings, a peacock and a temple tank on the back.',
      spec: [['Size', 'We confirm the size with you on WhatsApp'], ['Fold', 'Trifold with a side flap'], ['Thickness', PAPER], ['Envelope', 'Plain or printed, your choice'], ['Finish', 'Matt print'], ['In the set', '1 trifold card'], ['Printed sides', 'Front, inside and back']] },

    // image invitations: one for every printed card, in the same theme. The wording changes with the function
    // save the date: the date is the hero. Each one works for a wedding and an engagement
    { k: 'digital', s: 'milestone', t: 'Milestone', fn: ['wedding', 'engagement'], tags: ['Save the date', 'Illustrated', 'Scooter', 'Village road', 'Any religion'] },
    { k: 'digital', s: 'silk-letter', t: 'Silk letter', fn: ['wedding', 'engagement'], tags: ['Save the date', 'Realistic', 'Jasmine', 'Wax seal', 'Minimal', 'Any religion'] },
    { k: 'digital', s: 'bougainvillea', t: 'Bougainvillea wall', fn: ['wedding', 'engagement'], tags: ['Save the date', 'Painted', 'Chettinad', 'Floral', 'Kolam'] },
    { k: 'digital', s: 'backwater', t: 'Backwater dusk', fn: ['wedding', 'engagement'], tags: ['Save the date', 'Painted', 'Oil painting', 'Boat', 'Sunset', 'Any religion'] },
    { k: 'digital', s: 'matchbox', t: 'Matchbox', fn: ['wedding', 'engagement'], tags: ['Save the date', 'Illustrated', 'Retro', 'Parrots', 'Bold'] },
    { k: 'digital', s: 'paper-moon', t: 'Paper moon', fn: ['wedding', 'engagement'], tags: ['Save the date', 'Paper cut', 'Gopuram', 'Moon', 'Night'] },
    { k: 'digital', s: 'brass-plate', t: 'Brass plate', fn: ['wedding', 'engagement'], tags: ['Save the date', 'Realistic', 'Marigold', 'Rings', 'Silk', 'Thamboolam'] },
    { k: 'digital', s: 'egret-lotus', t: 'Egret and lotus', fn: ['wedding', 'engagement'], tags: ['Save the date', 'Watercolour', 'Lotus', 'Light', 'Minimal', 'Any religion'] },
    { k: 'digital', s: 'terrace-stars', t: 'Terrace under stars', fn: ['wedding', 'engagement'], tags: ['Save the date', 'Realistic', 'Night', 'Lamp', 'Oonjal'] },
    { k: 'digital', s: 'ring-day', t: 'Ring day', fn: ['wedding', 'engagement'], tags: ['Save the date', 'Illustrated', 'Couple', 'Banana leaf', 'Modern'] },
    { k: 'digital', s: 'palace-mural', t: 'Palace mural', fn: ['wedding', 'engagement'], tags: ['Save the date', 'Painted', 'Peacock', 'Thanjavur', 'Kerala', 'Traditional'] },
    { k: 'digital', s: 'chalk-slate', t: 'Chalk slate', fn: ['wedding', 'engagement'], tags: ['Save the date', 'Realistic', 'Marigold', 'Filter coffee', 'Fun', 'Any religion'] },
    { k: 'digital', s: 'vinayagar-window', t: 'Vinayagar window', fn: ['wedding', 'engagement', 'housewarming', 'naming', 'kaathani'], tags: ['Vinayagar', 'Lotus damask', 'Hindu'] },
    { k: 'digital', s: 'neelam-garden', t: 'Neelam garden', fn: ['wedding', 'engagement', 'housewarming', 'naming', 'birthday'], tags: ['Floral', 'Modern', 'Any religion'] },
    { k: 'digital', s: 'kumkum-garden', t: 'Kumkum garden', fn: ['wedding', 'engagement', 'valaikappu', 'manjal', 'birthday'], tags: ['Floral', 'Painted', 'Any religion'] },
    { k: 'digital', s: 'vel-and-peacock', t: 'Vel and peacock', fn: ['wedding', 'housewarming', 'kaathani', 'naming'], tags: ['Illustrated', 'Murugan', 'Hindu'] },
    { k: 'digital', s: 'navy-kattam', t: 'Navy kattam', fn: ['wedding', 'engagement', 'housewarming'], tags: ['Minimal', 'Kattam checks', 'Gold motifs'] },
    { k: 'digital', s: 'emerald-gopuram', t: 'Emerald gopuram', fn: ['wedding', 'engagement'], tags: ['Royal', 'Temple', 'Floral'] },
    { k: 'digital', s: 'peacock-and-kolam', t: 'Peacock and kolam', fn: ['wedding', 'engagement', 'kaathani', 'valaikappu', 'manjal'], tags: ['Illustrated', 'Peacock', 'Marigold'] },
    { k: 'digital', s: 'rose-arch', t: 'Rose arch', fn: ['wedding'], tags: ['Nikah', 'Muslim', 'Mosque'] },
    { k: 'digital', s: 'ivory-garden', t: 'Ivory garden', fn: ['wedding', 'engagement'], tags: ['Nikah', 'Muslim', 'Minimal'] },
    { k: 'digital', s: 'lily-garden', t: 'Lily garden', fn: ['wedding', 'engagement'], tags: ['Church', 'Christian', 'Lily'] },
    { k: 'digital', s: 'temple-car', t: 'Temple car', fn: ['wedding'], tags: ['Temple car', 'Kolam', 'Hindu'] },
    { k: 'digital', s: 'thamboolam', t: 'Thamboolam', fn: ['engagement', 'wedding'], tags: ['Thamboolam plate', 'Nichayathartham'] },
    { k: 'digital', s: 'cradle', t: 'Cradle and bangles', fn: ['valaikappu'], tags: ['Cradle', 'Bangles', 'Baby shower'] },
    { k: 'digital', s: 'green-canopy', t: 'Green canopy', fn: ['manjal'], tags: ['Leaf canopy', 'Traditional'] },
    { k: 'digital', s: 'village-temple', t: 'Village temple', fn: ['kaathani'], tags: ['Village temple', 'Ear piercing'] },
    { k: 'digital', s: 'little-krishna', t: 'Little Krishna', fn: ['naming', 'birthday'], tags: ['Krishna', 'Peacock', 'Cradle'] },
    { k: 'digital', s: 'pudhumanai', t: 'Pudhumanai', fn: ['housewarming'], tags: ['Traditional house', 'Pongal pot', 'Kolam'] },

    // Video invites. The words are drawn live in video.html, and each one has files in assets/video/
    { k: 'video', s: 'theppam', t: 'Theppam', l: 'Names in a thousand floating lamps', fn: ['wedding', 'engagement'], im: ['video-theppam.webp'], tags: ['Video', 'Temple tank', 'Lamps', 'Night', 'Fireworks', 'Grand', 'Hindu', '26 seconds'],
      d: 'Float festival night at the temple tank. Lamps drift together on the water to write your names and your date, fireworks open over the gopuram, and the lit float carries your venue. 26 seconds with music.' },
    { k: 'video', s: 'vidiyal', t: 'Vidiyal', l: 'From starry night to sunrise', fn: ['wedding'], im: ['video-vidiyal.webp'], tags: ['Video', 'Temple tank', 'Gopuram', 'Lotus', 'Muhurtham', 'Hindu', '31 seconds'],
      d: 'A wedding day from a starry night to sunrise over a temple tank. A lotus opens for the muhurtham, and sky lanterns rise at the end. 31 seconds with music.' },
    { k: 'video', s: 'naatkaatti', t: 'Naatkaatti', l: 'A daily calendar counts to your day', fn: ['wedding', 'engagement'], im: ['video-naatkaatti.webp'], tags: ['Video', 'Calendar', 'Pillaiyar', 'Marigold', 'Nostalgia', 'Hindu', '26 seconds'],
      d: 'The daily tear-off calendar from every Tamil home. Pages fly away one by one until your date is circled in red. 26 seconds with music.' },
    { k: 'video', s: 'pookolam', t: 'Pookolam', l: 'Your names in fresh flowers', fn: ['wedding', 'engagement'], im: ['video-pookolam.webp'], tags: ['Video', 'Kolam', 'Flowers', 'Marigold', 'Lamps', 'Temple floor', 'Banana leaf', 'Hindu', '26 seconds'],
      d: 'Seen from straight above: a walk over a temple floor where a kolam draws itself and both names bloom in marigolds, with the date inside a flower carpet. 26 seconds with music.' },
    { k: 'video', s: 'mudichu', t: 'Mudichu', l: 'Two threads tie one knot', fn: ['wedding', 'engagement'], im: ['video-mudichu.webp'], tags: ['Video', 'Silk saree', 'Kanchipuram', 'Thaali', 'Rings', 'Thread', 'Zari', 'Hindu', '26 seconds'],
      d: 'Two gold needles sew along a Kanchipuram silk and your names appear in zari. The threads meet in one knot: with a thaali for a wedding, or two rings for an engagement. 26 seconds with music.' },
    { k: 'video', s: 'talkies', t: 'Kalyana Talkies', l: 'Your love story, now showing', fn: ['wedding', 'engagement'], im: ['video-talkies.webp'], tags: ['Video', 'Cinema', 'Theatre', 'Movie poster', 'Ticket', 'Fun', 'Neon', 'Tamil cinema', '27 seconds'],
      d: 'First day, first show. Your names on a hand-painted film poster, the date on a cinema ticket, then the curtain opens for the big screen. 27 seconds with music.' },
    { k: 'video', s: 'mazhai', t: 'Mazhai', l: 'Written on a rainy window', fn: ['wedding', 'engagement'], im: ['video-mazhai.webp'], tags: ['Video', 'Rain', 'Night', 'Save the date', 'Filter coffee', 'Modern', 'Any religion', '16 seconds'],
      d: 'A rainy night, two tumblers of coffee, and your names written with a finger on the misty glass. A short save the date, 16 seconds with the sound of rain.' },
    { k: 'video', s: 'payanam', t: 'Payanam', l: 'From a train window', fn: ['wedding', 'engagement'], im: ['video-payanam.webp'], tags: ['Video', 'Train', 'Travel', 'Paddy fields', 'Station', 'Any religion', '30 seconds'],
      d: 'A window seat through paddy fields and palms. Each station board brings your names, your day and the last stop: your venue. 30 seconds with music.' },
    { k: 'video', s: 'vaanoli', t: 'Vaanoli', l: 'A special broadcast on an old radio', fn: ['wedding', 'engagement'], im: ['video-vaanoli.webp'], tags: ['Video', 'Radio', 'Nostalgia', 'Evening', 'Any religion', '26 seconds'],
      d: 'An old valve radio warms up at dusk. The needle sweeps across the glass and your names, date and place light up, station by station. 26 seconds with music.' },
    { k: 'video', s: 'oonjal', t: 'Oonjal', l: 'On a flower swing', fn: ['engagement'], im: ['video-oonjal.webp'], tags: ['Video', 'Oonjal', 'Swing', 'Pillaiyar', 'Lamps', 'Rings', 'Nichayathartham', 'Hindu', '31 seconds'],
      d: 'A wall of oil lamps lights up, a kolam draws itself, and each letter of your name hangs on a flower string. 31 seconds with music.' },
    { k: 'video', s: 'vaanam', t: 'Vaanam', l: 'Balloons in the clouds', fn: ['birthday'], im: ['video-vaanam.webp'], tags: ['Video', 'Kids', 'Balloons', 'Elephant', 'Rainbow', 'Clouds', 'Girl', 'Boy', 'Any religion', '31 seconds'],
      d: 'Balloons carry your child’s name into the sky, with a baby elephant and a house in the clouds. Choose a girl or a boy. 31 seconds with music.' },
    { k: 'video', s: 'pudhumanai', t: 'Pudhumanai', l: 'Milk boiling in a pongal pot', fn: ['housewarming'], im: ['video-pudhumanai.webp'], tags: ['Video', 'Pillaiyar', 'Milk boiling', 'Kolam', 'Kalasam', 'Grihapravesam', 'Hindu', '21 seconds'],
      d: 'Pillaiyar, a pot of milk boiling over and a sunlit doorway, in turmeric yellow. 21 seconds with music.' },

    // Scroll websites. live: 1 means the finished invitation is in scroll/<s>/ and opens from theme.html
    { k: 'web', live: 1, s: 'first-light', t: 'First light', l: 'A walk through a temple at sunrise', fn: ['wedding'], im: ['web-first-light.webp'], tags: ['3D scroll', 'Temple', 'Realistic', 'Maps', 'Countdown'],
      d: 'Guests walk through a real-looking Tamil temple on a bright morning: past the brass lamp, through the teak doors and the pillared corridor, to the tank, the wedding stage and the tower.' },
    { k: 'web', live: 1, s: 'temple-tank', t: 'Temple tank at dusk', l: 'A walk from dusk to sky lanterns', fn: ['wedding'], im: ['web-temple-tank.webp'], tags: ['3D scroll', 'Temple', 'Painted', 'Maps', 'Countdown'],
      d: 'Guests scroll from a lamp-lit temple tank, through the gopuram at sunrise and a pillared hall, to a night sky of lanterns. The light changes for every function.' },
    { k: 'web', live: 1, s: 'painted-courtyard', t: 'Painted courtyard', l: 'Bright flowers and a painted mandapam', fn: ['wedding'], im: ['web-painted-courtyard.webp'], tags: ['3D scroll', 'Colourful', 'Floral', 'Maps', 'Countdown'],
      d: 'A ring of roses, jasmine and marigolds opens around the names, then the view rises to a colourful mandapam and steps inside. Every section has its own bright colour.' },
    // Answer a few steps and get a simple website. It works for every function
    { k: 'web', s: 'kovil-sunrise', t: 'Kovil sunrise', l: 'Works for every function', fn: ['wedding', 'engagement', 'valaikappu', 'housewarming', 'birthday', 'naming', 'kaathani', 'manjal'], im: ['website.webp'], tags: ['Events', 'Maps', 'Countdown', 'RSVP'] },

    { k: 'extras', s: 'welcome-board', t: 'Welcome board set', l: 'Entrance board and table signs', fn: ['wedding', 'engagement'], im: ['tba-board.webp'], tba: 1, p: 'board', unit: 'set', d: 'An entrance welcome board with matching table signs.' },
    { k: 'extras', s: 'lotus-thank-you', t: 'Lotus thank you card', l: 'Thank you cards', fn: ['wedding', 'engagement', 'valaikappu', 'housewarming'], im: ['tba-thanks.webp'], tba: 1, p: 'thanks', unit: 'card', d: 'A small thank you card to go with the return gift.' },
    { k: 'extras', s: 'return-gift-box', t: 'Return gift box', l: 'Gift boxes and tags', fn: ['wedding', 'engagement', 'valaikappu', 'birthday'], im: ['tba-gift.webp'], tba: 1, p: 'gift', unit: 'box', d: 'A printed box and tag for your thamboolam or return gift.' },
    { k: 'extras', s: 'countdown-graphics', t: 'Countdown graphics', l: 'Status and story pictures', fn: ['wedding', 'engagement', 'housewarming', 'birthday'], im: ['tba-social.webp'], tba: 1, p: 'social', unit: 'picture', d: 'Countdown pictures for WhatsApp status and Instagram stories.' }
  ];

  /* ---------- filters on the printed cards page (printed.html) ----------
     Every option looks for the tags listed after its name, so a card joins a filter as soon as it has the tag.
     An option with no cards stays hidden. for: shows the group only under that function */
  V.facets = [
    { id: 'event', n: 'Wedding event', for: 'wedding', o: [['nikah', 'Nikah', ['Nikah']], ['walima', 'Walima', ['Walima']], ['church', 'Church wedding', ['Church']], ['reception', 'Reception', ['Reception']], ['mehendi', 'Mehendi and haldi', ['Mehendi', 'Haldi']], ['sixtieth', 'Sixtieth wedding', ['Sixtieth wedding']]] },
    { id: 'tradition', n: 'Tradition', o: [['hindu', 'Hindu', ['Hindu', 'Any religion']], ['muslim', 'Muslim', ['Muslim', 'Any religion']], ['christian', 'Christian', ['Christian', 'Any religion']]] },
    { id: 'style', n: 'Style', o: [['retro', 'Retro', ['Retro']], ['floral', 'Floral', ['Floral']], ['temple', 'Temple', ['Temple', 'Village temple', 'Temple car']], ['divine', 'Gods', ['Vinayagar', 'Murugan', 'Krishna']], ['royal', 'Royal', ['Royal', 'Palace garden']], ['minimal', 'Minimal', ['Minimal']], ['modern', 'Modern', ['Modern']]] },
    { id: 'type', n: 'Card type', o: [['flat', 'Flat card', ['Flat card']], ['bifold', 'Bifold', ['Bifold']], ['trifold', 'Trifold', ['Trifold']], ['gatefold', 'Gatefold', ['Gatefold']], ['window', 'Cut-out window', ['Cut-out window']], ['pull', 'Pull card', ['Pull card']], ['set', 'Card set', ['Card set']]] },
    { id: 'language', n: 'Language', o: [['tamil', 'Tamil', ['Tamil', 'Tamil and English']], ['english', 'English', ['English', 'Tamil and English']]] },
    { id: 'shape', n: 'Shape', o: [['portrait', 'Portrait', ['Portrait', 'Tall']], ['landscape', 'Landscape', ['Landscape']], ['square', 'Square', ['Square']]] },
    { id: 'colour', n: 'Colour', o: [['ivory', 'Ivory', '#F6ECD6'], ['beige', 'Beige', '#DCC6A8'], ['gold', 'Gold', '#D0A145'], ['yellow', 'Yellow', '#EDB72F'], ['orange', 'Orange', '#D2652C'], ['pink', 'Pink', '#DC8883'], ['maroon', 'Maroon', '#7E1420'], ['purple', 'Purple', '#9A7BA0'], ['blue', 'Blue', '#7F9FC4'], ['navy', 'Navy', '#14265E'], ['green', 'Green', '#1F5A3F']] },
    { id: 'price', n: 'Price', o: [['0-60', 'From under ₹60'], ['60-90', 'From ₹60 to ₹90'], ['90-9999', 'From above ₹90'], ['offer', 'On offer']] }
  ];
  V.fits = function (i, id, o) { // does card i belong to option o of filter id
    if (id === 'colour') return (i.col || []).indexOf(o[1]) >= 0;
    if (id === 'price') { if (o[0] === 'ask') return !!i.ask; if (o[0] === 'offer') return V.off(i) > 0; var r = o[0].split('-').map(Number), p = V.lowest(i); return !i.ask && p >= r[0] && p < r[1]; }
    return o[2].some(function (t) { return (i.tags || []).indexOf(t) >= 0; });
  };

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
    if (i.k === 'video') return V.price.video;
    var p = V.price[i.p]; return Math.min.apply(0, Object.keys(p).map(function (q) { return p[q]; }));
  };
  V.isFree = function (i, fn) { return i.k === 'digital' && (V.free.designs.indexOf(i.s) >= 0 || V.free.fn.indexOf(fn) >= 0); };
  V.wasLow = function (i) { if (V.regular[i.k]) return V.regular[i.k] > V.lowest(i) ? V.regular[i.k] : 0; var w = !i.ask && V.was[i.p]; return w ? Math.min.apply(0, Object.keys(w).map(function (q) { return w[q]; })) : 0; };
  V.off = function (i) { var w = V.wasLow(i); return w ? Math.round((1 - V.lowest(i) / w) * 100) : 0; };       // percent off
  V.priceLine = function (i, fn) {
    if (i.ask) return 'Price on request';
    if (i.k === 'digital') return V.isFree(i, fn) ? 'Free' : V.rs(V.price.digital);
    if (i.k === 'web' || i.k === 'video') return V.rs(V.lowest(i));
    return 'From ' + V.rs(V.lowest(i)) + ' a ' + V.unit(i);
  };
  /* the same line with the usual price crossed out, for cards on offer */
  V.priceHtml = function (i, fn) { var w = V.wasLow(i); if (w && V.regular[i.k] && !V.isFree(i, fn)) return '<s aria-label="regular price">' + V.rs(w) + '</s> ' + V.rs(V.lowest(i)); if (V.regular[i.k]) return V.priceLine(i, fn); return w ? 'From <s aria-label="usual price">' + V.rs(w) + '</s> ' + V.rs(V.lowest(i)) + ' a ' + V.unit(i) : V.priceLine(i, fn); };
  V.offOf = function (k) { return Math.round((1 - V.price[k] / V.regular[k]) * 100); };
  V.offTxt = function (k) { return V.regular[k] > V.price[k] ? ', ' + V.offOf(k) + '% off' : ''; };
  /* the price on a design's own page: one price to read (what you pay), what it buys, then the offer in a single line.
     No struck-through number beside it: two prices and a percentage side by side read as a puzzle. */
  V.priceBlock = function (now, was, off, note) {
    return '<div class="price"><p><b>' + now + '</b> <span>' + note + '</span></p>' +
      (off ? '<p class="deal"><span class="ofb in">' + off + '% off</span><span>' + V.offerName + (V.offerEnds ? ' until ' + V.date(V.offerEnds) : '') + '. Regular price <s>' + was + '</s></span></p>' : '') + '</div>';
  };
  V.freeBadge = '<span class="ofb free">Free</span>';
  V.badge = function (i) { return V.off(i) ? '<span class="ofb">' + V.off(i) + '% off</span>' : ''; };
  V.sheetLow = function () { return Math.min.apply(0, Object.keys(V.sheets).map(function (q) { return V.sheets[q]; })); };
  /* the one line under each name in the menu */
  V.starts = function (k) {
    if (k === 'digital') return 'Starts from free';
    if (k === 'web' || k === 'video') return 'Starts from ' + V.rs(V.price[k]);
    if (k === 'album') return 'Starts from ' + V.rs(V.sheetLow()) + ' a sheet';
    return 'Starts from ' + V.rs(Math.min.apply(0, V.items.filter(function (i) { return i.k === k; }).map(V.lowest)));
  };
  V.catFrom = function (k) {
    if (k === 'album') return 'From ' + V.rs(V.sheetLow()) + ' a sheet';
    if (k === 'digital') return 'Free, or ' + V.rs(V.price.digital);
    if (k === 'web') return V.rs(V.price.web) + V.offTxt(k);
    if (k === 'video') return V.rs(V.price.video) + V.offTxt(k);
    var L = V.items.filter(function (i) { return i.k === k; }).sort(function (a, b) { return V.lowest(a) - V.lowest(b); });
    return V.priceLine(L[0]);
  };
  V.href = function (i) {
    return i.k === 'digital' ? 'studio.html?t=' + i.s : i.k === 'video' ? 'video.html?t=' + i.s : i.k === 'web' ? (i.live ? 'theme.html?t=' : 'website.html?t=') + i.s : 'card.html?c=' + i.s;
  };
  /* image invitation pictures: one for each function the design suits, made with that function's own words */
  var infn = function (i, fn) { return i.fn.indexOf(fn) >= 0 ? fn : i.fn[0]; };
  /* the name people see: function first, then the theme, such as Engagement: Oonjal. Printed cards and extras keep the theme name alone */
  V.name = function (i, fn) { return i.k === 'digital' || i.k === 'video' || i.k === 'web' ? V.fn[infn(i, fn)].n + ': ' + i.t : i.t; };
  V.mini = function (i, fn) { return 'assets/thumbs/full-' + i.s + '-' + infn(i, fn) + '.webp'; };
  V.pic = function (i, fn) { return i.k === 'invites' ? 'assets/s/' + i.s + '.webp' : i.im ? 'assets/s/' + i.im[0] : 'assets/thumbs/' + i.k + '-' + i.s + '-' + infn(i, fn) + '.webp'; };
  V.big = function (i, n) { return (i.k === 'invites' ? 'assets/cards/' : 'assets/s/') + i.im[n || 0]; };
  V.more = MORE;
  V.premium = function (i) { return i.k === 'invites' && !i.ask && V.lowest(i) >= V.premiumFrom; };
  V.tags = function (i) { return (V.premium(i) ? ['Premium'] : []).concat(i.tags || []); };
  /* everything a visitor might type for this design */
  V.words = function (i) { return [i.t, i.l, i.d, V.tags(i).join(' '), (i.col || []).join(' '), i.fn.map(function (f) { return V.fn[f].n + ' ' + V.fn[f].ta; }).join(' '), i.tags && /Tamil/.test(i.tags.join()) ? 'தமிழ்' : '', i.s === 'vel-and-peacock' ? 'முருகன் மயில் வேல் god' : ''].join(' ').toLowerCase(); };
  V.line = function (i) { return i.l || i.fn.map(function (f) { return V.fn[f].n; }).join(' and '); };
  V.wa = function (text, to) { var n = to === undefined ? V.contact.whatsapp : to; return 'https://wa.me/' + String(n || '').replace(/\D/g, '') + '?text=' + encodeURIComponent(text); };
  /* every order needs a WhatsApp number we can reply to and follow up on. Returns it as 919876543210, or '' if it is not a real number.
     Ten digit Indian numbers work with or without 0 or 91 in front. Other countries need the + and country code */
  V.phone = function (v) {
    v = String(v || '').trim(); var d = v.replace(/\D/g, ''), abroad = /^(\+|00)/.test(v); if (/^00/.test(v)) d = d.slice(2);
    var m = d.match(/^(?:91|0)?([6-9]\d{9})$/); if (m) return '91' + m[1];
    return abroad && d.slice(0, 2) !== '91' && d.length >= 8 && d.length <= 15 ? d : '';
  };
  V.phoneShow = function (n) { return /^91\d{10}$/.test(n) ? '+91 ' + n.slice(2, 7) + ' ' + n.slice(7) : '+' + n; };
  V.phoneField = function (id) { return '<div class="f wf"><label class="fl" for="' + id + '">Your WhatsApp number</label><input id="' + id + '" type="tel" inputmode="tel" autocomplete="tel" placeholder="98765 43210" required aria-describedby="e-' + id + '" value="' + (V.store.get('wa') ? V.phoneShow(V.store.get('wa')) : '') + '"><p class="er" id="e-' + id + '" role="alert" hidden></p><p class="pn">Only for this order. <a href="privacy.html" target="_blank">Privacy</a></p></div>'; };
  /* checks the number in a field, shows what is wrong and remembers a good one for the next order */
  V.needPhone = function (id) {
    var i = document.getElementById(id), n = V.phone(i.value), e = document.getElementById('e-' + id);
    e.hidden = !!n; i.setAttribute('aria-invalid', !n); if (n) { V.store.set('wa', n); return n; }
    e.textContent = i.value.trim() ? 'Check this number. It should have 10 digits, or start with + and the country code.' : 'Add your WhatsApp number so we can send it to you.';
    var d = i.closest('details'); if (d) d.open = true; i.focus(); return '';
  };
  document.addEventListener('input', function (ev) { var e = ev.target.id && document.getElementById('e-' + ev.target.id); if (e && ev.target.type === 'tel' && !e.hidden && V.phone(ev.target.value)) { e.hidden = true; ev.target.removeAttribute('aria-invalid'); } });
  V.store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem('vizha:' + k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem('vizha:' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del: function (k) { try { localStorage.removeItem('vizha:' + k); } catch (e) {} },
    keys: function () { try { return Object.keys(localStorage).filter(function (k) { return k.indexOf('vizha:') === 0; }).map(function (k) { return k.slice(6); }); } catch (e) { return []; } }
  };

  /* the design being worked on last, for the "Continue" card on the home page */
  V.touch = function (k, s, fn) { V.store.set('last', { k: k, s: s, fn: fn || '' }); };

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
