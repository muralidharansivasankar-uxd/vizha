/* The names, halls, places and dates shown before a customer types their own. Every design gets its own couple and hall.
   To change one: edit VID below for videos. Image invitations and printed cards take the next couple from the lists, in catalog order */
(function () {
  var two = function (s) { return s.split(',').map(function (x) { return x.trim().split('|'); }); };
  var BR = two('Kavya|காவ்யா,Aishwarya|ஐஸ்வர்யா,Divya|திவ்யா,Gayathri|காயத்ரி,Harini|ஹரிணி,Pavithra|பவித்ரா,Meenakshi|மீனாட்சி,Oviya|ஓவியா,Sneha|சினேகா,Deepika|தீபிகா,Bhavani|பவானி,Ramya|ரம்யா,Keerthana|கீர்த்தனா,Nivetha|நிவேதா,Sandhya|சந்தியா,Amudha|அமுதா,Lavanya|லாவண்யா,Preethi|பிரீத்தி,Janaki|ஜானகி,Vaishnavi|வைஷ்ணவி,Ezhil|எழில்,Radhika|ராதிகா,Madhumitha|மதுமிதா,Nithya|நித்யா,Kalpana|கல்பனா,Subha|சுபா,Poornima|பூர்ணிமா,Varsha|வர்ஷா,Anitha|அனிதா,Brindha|பிருந்தா,Kanimozhi|கனிமொழி,Dharani|தரணி,Sangeetha|சங்கீதா,Indhu|இந்து,Jeevitha|ஜீவிதா,Ranjani|ரஞ்சனி,Mythili|மைதிலி,Shalini|ஷாலினி,Tamilselvi|தமிழ்ச்செல்வி,Priyanka|பிரியங்கா,Manimegalai|மணிமேகலை,Yamuna|யமுனா,Charulatha|சாருலதா');
  var GR = two('Arjun|அர்ஜுன்,Ashwin|அஸ்வின்,Pranav|பிரணவ்,Saravanan|சரவணன்,Naveen|நவீன்,Dinesh|தினேஷ்,Ilango|இளங்கோ,Kishore|கிஷோர்,Varun|வருண்,Raghav|ராகவ்,Siva|சிவா,Manoj|மனோஜ்,Sriram|ஸ்ரீராம்,Vishal|விஷால்,Ganesh|கணேஷ்,Tamilarasan|தமிழரசன்,Balaji|பாலாஜி,Sanjay|சஞ்சய்,Kannan|கண்ணன்,Rahul|ராகுல்,Parthiban|பார்த்திபன்,Gautham|கௌதம்,Vasanth|வசந்த்,Ravi|ரவி,Aravind|அரவிந்த்,Madhan|மதன்,Hari|ஹரி,Jeeva|ஜீவா,Deepak|தீபக்,Yuvan|யுவன்,Nithin|நிதின்,Selva|செல்வா,Prasanth|பிரசாந்த்,Lokesh|லோகேஷ்,Tharun|தருண்,Anand|ஆனந்த்,Rajesh|ராஜேஷ்,Kamal|கமல்,Vinoth|வினோத்,Jagan|ஜெகன்,Surendar|சுரேந்தர்,Vignesh|விக்னேஷ்');
  var PA = two('Meena|மீனா|Raghavan|ராகவன்,Lakshmi|லட்சுமி|Senthil|செந்தில்,Vani|வாணி|Prakash|பிரகாஷ்,Devi|தேவி|Mohan|மோகன்,Selvi|செல்வி|Kumar|குமார்,Geetha|கீதா|Murugan|முருகன்,Malar|மலர்|Selvam|செல்வம்,Sumathi|சுமதி|Rajan|ராஜன்,Uma|உமா|Shankar|சங்கர்,Latha|லதா|Natarajan|நடராஜன்,Revathi|ரேவதி|Suresh|சுரேஷ்,Chitra|சித்ரா|Velu|வேலு,Padma|பத்மா|Sekar|சேகர்,Jaya|ஜெயா|Krishnan|கிருஷ்ணன்,Indira|இந்திரா|Ramesh|ரமேஷ்,Shanthi|சாந்தி|Palani|பழனி,Bhanu|பானு|Gopal|கோபால்,Kala|கலா|Subramani|சுப்பிரமணி,Rani|ராணி|Baskar|பாஸ்கர்');
  var HA = two('Sri Mahal|ஸ்ரீ மஹால்,Malligai Mahal|மல்லிகை மஹால்,Anandham Mahal|ஆனந்தம் மஹால்,Thamarai Mahal|தாமரை மஹால்,Mangalam Hall|மங்களம் ஹால்,Ponni Mahal|பொன்னி மஹால்,Vasantham Mahal|வசந்தம் மஹால்,Amutham Hall|அமுதம் ஹால்,Kaveri Mahal|காவேரி மஹால்,Muthu Mahal|முத்து மஹால்,Roja Mahal|ரோஜா மஹால்,Sangamam Hall|சங்கமம் ஹால்,Vaigai Mahal|வைகை மஹால்');
  var AD = ['Avinashi Road, Coimbatore|அவிநாசி சாலை, கோயம்புத்தூர்', 'KK Nagar, Madurai|கே கே நகர், மதுரை', 'Mylapore, Chennai|மயிலாப்பூர், சென்னை', 'Thillai Nagar, Trichy|தில்லை நகர், திருச்சி', 'Fairlands, Salem|ஃபேர்லேண்ட்ஸ், சேலம்', 'Perundurai Road, Erode|பெருந்துறை சாலை, ஈரோடு', 'Race Course, Coimbatore|ரேஸ் கோர்ஸ், கோயம்புத்தூர்', 'Kangeyam Road, Tiruppur|காங்கேயம் சாலை, திருப்பூர்', 'South Main Street, Thanjavur|தெற்கு வீதி, தஞ்சாவூர்', 'T Nagar, Chennai|தி நகர், சென்னை', 'Palayamkottai, Tirunelveli|பாளையங்கோட்டை, திருநெல்வேலி'].map(function (s) { return s.split('|'); });
  var DT = '2027-02-14 2027-02-19 2027-02-21 2027-02-26 2027-03-03 2027-03-05 2027-03-07 2027-03-14 2027-04-16 2027-04-18 2027-04-23 2027-04-25 2027-05-02 2027-05-07 2027-05-16 2027-05-23 2027-05-28 2027-06-06 2027-06-13 2027-06-18 2027-06-20 2027-08-22 2027-08-27'.split(' ');
  var TM = { wedding: ['09:00', '07:30', '10:30', '06:00', '09:30'], engagement: ['18:30', '18:00', '10:30', '17:30'] };
  /* other functions: the child, the mother-to-be or the house */
  var ONE = { valaikappu: two('Janani|ஜனனி,Swetha|ஸ்வேதா,Abirami|அபிராமி,Nandhini|நந்தினி'), housewarming: two('Anbu Illam|அன்பு இல்லம்,Amma Illam|அம்மா இல்லம்,Vasantha Illam|வசந்த இல்லம்,Annai Illam|அன்னை இல்லம்,Selva Illam|செல்வ இல்லம்'), birthday: two('Aadhira|ஆதிரா,Inba|இன்பா,Magizhan|மகிழன்,Dhruv|துருவ்'), naming: two('Iniyan|இனியன்,Aarav|ஆரவ்,Tara|தாரா,Vetri|வெற்றி'), kaathani: two('Yazhini|யாழினி,Nila|நிலா,Kavin|கவின்,Thamarai|தாமரை'), manjal: two('Tamizhini|தமிழினி,Abinaya|அபிநயா,Malarvizhi|மலர்விழி') };
  /* videos: short names that look good big */
  var VID = { theppam: ['Nandhini', 'Karthik', 'Priya', 'Hari'], vidiyal: ['Yazhini', 'Kathir'], naatkaatti: ['Malar', 'Vetri', 'Divya', 'Arun'], pookolam: ['Anjali', 'Surya', 'Kavitha', 'Ramesh'], mudichu: ['Iniya', 'Mukilan', 'Sathya', 'Ashok'], talkies: ['Kayal', 'Adithya', 'Vidhya', 'Mohan'], mazhai: ['Mithra', 'Vikram', 'Nila', 'Ajay'], payanam: ['Abinaya', 'Gokul', 'Revathi', 'Sathish'], vaanoli: ['Janani', 'Prabhu', 'Sharmila', 'Guna'], oonjal: ['Swathi', 'Bharath', 'Swathi', 'Bharath'] };
  var VK = Object.keys(VID).concat(['vaanam', 'pudhumanai']), MN = 'January February March April May June July August September October November December'.split(' ');
  var at = function (L, n) { return L[(n % L.length + L.length) % L.length]; };
  function spot(slug, kind, k) { // where this design stands in its own list; engagements carry on after the weddings
    var it = VZ.items.filter(function (i) { return i.s === slug && i.k === k; })[0], L = VZ.items.filter(function (i) { return it && i.k === it.k && i.fn.indexOf(kind) >= 0; }), n = Math.max(0, L.indexOf(it));
    return n + (kind === 'engagement' ? VZ.items.filter(function (i) { return it && i.k === it.k && i.fn.indexOf('wedding') >= 0; }).length : 0) + (it && it.k === 'invites' ? 11 : 0);
  }
  var S = VZ.samples = {
    // an image invitation: the same fields as VZT.sample. Parents never share a name with the couple
    image: function (slug, kind, ta) {
      var i = ta ? 1 : 0, n = spot(slug, kind, 'digital'), couple = kind === 'wedding' || kind === 'engagement', o = { date: at(DT, n * 5), venue: at(HA, n)[i], addr: at(AD, n * 3)[i] };
      if (TM[kind]) o.time = at(TM[kind], n);
      if (couple) { var p = at(PA, n), q = at(PA, n * 3 + 1); if (q === p) q = at(PA, n * 3 + 2); o.a = at(BR, n)[i]; o.b = at(GR, n)[i]; o.ha = ta ? p[1] + ' ' + p[3] + '\nதம்பதியரின் மகள்' : 'Daughter of\n' + p[0] + ' and ' + p[2]; o.hb = ta ? q[1] + ' ' + q[3] + '\nதம்பதியரின் மகன்' : 'Son of\n' + q[0] + ' and ' + q[2]; }
      else if (ONE[kind]) { var r = at(PA, n * 2 + 3), me = at(ONE[kind], n), g = at(GR, n * 4 + 2); o.a = me[i]; o.ha = kind === 'valaikappu' ? (ta ? 'அன்புடன்\n' + me[1] + ' ' + g[1] : 'With love from\n' + me[0] + ' and ' + g[0]) : ta ? 'அன்புடன்\n' + r[1] + ' ' + r[3] : 'With love from\n' + r[0] + ' and ' + r[2]; if (kind === 'housewarming') o.venue = me[i]; }
      return o;
    },
    couple: function (slug) { var n = spot(slug, 'wedding', 'invites'); return at(BR, n)[0] + ' & ' + at(GR, n)[0]; },
    // a video: new sample words for the questions it asks. Empty questions stay empty
    video: function (slug, fields) {
      var n = VK.indexOf(slug), C = VID[slug], f2 = function (x) { return ('0' + x).slice(-2); };
      var words = function (e) {
        var k = n + (e ? 7 : 0), d = new Date(at(DT, k * 5 + 1) + 'T12:00'), b = new Date(+d - 864e5), h = at(HA, n * 2 + (e ? 5 : 1)), p = at(PA, k * 2), q = at(PA, k * 2 + 5), my = MN[d.getMonth()] + ' ' + d.getFullYear(), w = { day: String(d.getDate()), month_year: my, month: f2(d.getMonth() + 1), year: String(d.getFullYear()).slice(2), date: d.getDate() + ' ' + my, closing_date: f2(d.getDate()) + ' . ' + f2(d.getMonth() + 1) + ' . ' + d.getFullYear(), venue_name: h[0], venue_place: at(AD, k * 3 + 2)[0], bride_line: 'Daughter of ' + p[0] + ' and ' + p[2], groom_line: 'Son of ' + q[0] + ' and ' + q[2] };
        if (slug === 'mazhai') w.venue_place = w.venue_place.split(', ')[1]; if (C) { w.bride_name = C[e ? 2 : 0]; w.groom_name = C[e ? 3 : 1]; }
        if (!e && C && slug !== 'oonjal') { w.time = at(['6:00 AM to 7:30 AM', '7:30 AM to 9:00 AM', '9:00 AM to 10:30 AM', '10:30 AM to 12:00 PM'], n); w.reception_line = 'Reception: ' + b.getDate() + ' ' + MN[b.getMonth()] + ', 6:30 PM'; }
        return w;
      }, W = words(0), E = words(1);
      if (slug === 'pudhumanai') W.family = 'The Raman Family';
      fields.forEach(function (f) { if (!f[2]) return; if (!(f[0] in W)) return; var e = f.length > 4 ? f[4] : f[0] in E ? E[f[0]] : f[2]; f[2] = W[f[0]]; if (f[4] === undefined) f[4] = e; });
      return fields;
    }
  };
})();
