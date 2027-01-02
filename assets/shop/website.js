/* Website invitation, step by step. Live preview on the right, one link at the end. */
(function () {
  var $ = function (s) { return document.querySelector(s); }, q = new URLSearchParams(location.search), item = VZ.find('web', q.get('t')) || VZ.items.filter(function (i) { return i.k === 'web' && !i.live; })[0];
  var WITH = VZ.withCard(q.get('with')), PR = WITH ? VZ.offer.web : VZ.price.web;
  var OWNER = false; // true only in the Vizha team's own browser (team.html)
  var STEPS = ['Names', 'Family', 'Events', 'Look', 'Order'], step = 0, W, opened = false, ready = false;
  var PALS = [{ n: 'Sandal', paper: '#FBF1DF', ink: '#4A1A14', accent: '#7E1420', gold: '#B9822B' }, { n: 'Rose', paper: '#FBE9E6', ink: '#5A2A33', accent: '#A02C50', gold: '#C28C48' }, { n: 'Leaf', paper: '#EFF2E0', ink: '#23402A', accent: '#2F5E38', gold: '#A98535' }, { n: 'Sky', paper: '#EAF1F5', ink: '#1D3A4A', accent: '#17587E', gold: '#B08A3E' }];
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var gone = null;
  function toast(t, undo) { var e = $('#toast'); e.textContent = t; if (undo) e.insertAdjacentHTML('beforeend', ' <button type="button" data-x="undo">Undo</button>'); e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('on'); }, undo ? 7000 : 2600); }
  var K = function () { return VZT.kind[W.kind]; }, I = function () { return W.lang === 'ta' ? 1 : 0; };
  var FIRST = { wedding: ['Muhurtham', 'முகூர்த்தம்'], engagement: ['Engagement', 'நிச்சயதார்த்தம்'] };
  function evName(k, i) { return (FIRST[k] || VZT.kind[k].h)[i]; }
  function fresh(kind, lang) {
    var s = VZT.sample(kind, lang), i = lang === 'ta' ? 1 : 0, w = { kind: kind, lang: lang, a: s.a, b: s.b, ha: s.ha, hb: s.hb, msg: s.msg, wa: '', pal: PALS[0], on: { fam: 1, count: 1, rsvp: 1, petals: 1 }, smp: { a: 1, b: 1, ha: 1, hb: 1, msg: 1 }, ev: [{ n: evName(kind, i), d: s.date, t: s.time, v: s.venue, ad: s.addr, m: '', smp: 1 }] };
    if (kind === 'wedding') w.ev.push({ n: ['Reception', 'வரவேற்பு'][i], d: '2027-02-13', t: '18:30', v: s.venue, ad: s.addr, m: '', smp: 1 });
    return w;
  }
  function start(kind, lang) {
    var w = fresh(kind, lang), my = VZ.store.get('details');
    if (my && my.kind === kind) { ['a', 'b', 'ha', 'hb', 'msg'].forEach(function (k) { if (my.f[k]) { w[k] = my.f[k]; delete w.smp[k]; } }); var e = w.ev[0], f = my.f; if (f.date) { e.d = f.date; delete e.smp; w.ev.length = 1; } if (f.time) e.t = f.time; if (f.venue) { e.v = f.venue; e.ad = f.addr || ''; } if (f.map) e.m = f.map; }
    return w;
  }
  function relang(lang) { var s = fresh(W.kind, lang); Object.keys(W.smp).forEach(function (k) { W[k] = s[k]; }); W.ev.forEach(function (e, i) { if (e.smp && s.ev[i]) W.ev[i] = s.ev[i]; else { [0, 1].forEach(function (j) { if (e.n === evName(W.kind, j)) e.n = evName(W.kind, lang === 'ta' ? 1 : 0); }); } }); W.lang = lang; }
  var sv; function save() { VZ.touch('web', item.s, W.kind); clearTimeout(sv); sv = setTimeout(function () { VZ.store.set('web', W); var f = {}; ['a', 'b', 'ha', 'hb', 'msg'].forEach(function (k) { if (!W.smp[k] && W[k]) f[k] = W[k]; }); var e = W.ev[0]; if (e && !e.smp) { f.date = e.d; f.time = e.t; f.venue = e.v; f.addr = e.ad; f.map = e.m; } if (Object.keys(f).length) VZ.store.set('details', { kind: W.kind, lang: W.lang, f: Object.assign((VZ.store.get('details') || {}).kind === W.kind ? VZ.store.get('details').f : {}, f) }); }, 300); }
  function push(at, guest) { if (ready) $('#fr').contentWindow.postMessage({ vizha: clean(), open: opened, mark: !OWNER, at: at, guest: guest || '' }, location.origin); }
  function clean() { var w = JSON.parse(JSON.stringify(W)); delete w.smp; w.ev.forEach(function (e) { delete e.smp; }); if (!K().two) { w.b = ''; w.hb = ''; } return w; }
  addEventListener('message', function (e) { if (e.origin === location.origin && e.data && e.data.vizhaReady) { ready = true; if (W) push(); } });
  var AT = ['.cov', '.fam', '.evs', null, null];

  function inp(k, label, area, type) { var s = W.smp[k]; return '<div class="f"><label class="fl" for="w-' + k + '">' + label + '</label>' + (area ? '<textarea id="w-' + k + '" data-k="' + k + '" rows="2" placeholder="' + esc(s ? W[k] : '') + '">' + esc(s ? '' : W[k]) + '</textarea>' : '<input id="w-' + k + '" data-k="' + k + '" type="' + (type || 'text') + '" placeholder="' + esc(s ? W[k] : '') + '" value="' + esc(s ? '' : W[k]) + '" autocomplete="off">') + '</div>'; }
  var F = [
    function () { var k = K(); return '<h1>Whose vizha is it?</h1><p class="hint">Watch the preview change as you type. The grey words are samples.</p><div class="f"><label class="fl" for="kind">Function</label><select id="kind">' + item.fn.map(function (f) { return '<option value="' + f + '"' + (f === W.kind ? ' selected' : '') + '>' + VZ.fn[f].n + ' · ' + VZ.fn[f].ta + '</option>'; }).join('') + '</select></div><p class="fl">Language guests will see</p><div class="seg" role="group" aria-label="Language"><button type="button" data-lang="en" aria-pressed="' + !I() + '">English</button><button type="button" data-lang="ta" aria-pressed="' + !!I() + '">தமிழ்</button></div>' + inp('a', k.a[0]) + (k.two ? inp('b', k.b[0]) : ''); },
    function () { var k = K(); return '<h1>Who is inviting?</h1><p class="hint">Add the parents or hosts, and a short message for your guests.</p>' + inp('ha', k.two ? k.a[0] + '’s family' : 'Hosts', 1) + (k.two ? inp('hb', k.b[0] + '’s family', 1) : '') + inp('msg', 'Invitation message', 1); },
    function () { return '<h1>When and where?</h1><p class="hint">Put your main event first: its date goes on the cover and the countdown. Guests get a map and calendar button for every event.</p>' + W.ev.map(function (e, i) { var s = e.smp, f = function (k, l, t, ph) { return '<div class="f"><label class="fl" for="e' + i + k + '">' + l + '</label><input id="e' + i + k + '" data-e="' + i + '" data-p="' + k + '" type="' + (t || 'text') + '" value="' + esc(s && (k === 'v' || k === 'ad') ? '' : e[k]) + '" placeholder="' + esc(ph || (s ? e[k] : '')) + '" autocomplete="off"></div>'; }; return '<div class="evc"><div class="h"><b>' + (i ? 'Event ' + (i + 1) : 'Main event') + '</b>' + (W.ev.length > 1 ? '<button type="button" data-rm="' + i + '">Remove</button>' : '') + '</div>' + f('n', 'Event name') + '<div class="two">' + f('d', 'Date', 'date') + f('t', 'Time', 'time') + '</div>' + f('v', 'Venue') + f('ad', 'Area and city') + f('m', 'Google Maps link <small>(optional)</small>', 'url', 'Paste the link from Google Maps') + '</div>'; }).join('') + (W.ev.length < 6 ? '<button class="btn two" type="button" data-addev>Add another event</button>' : ''); },
    function () { var t = function (k, a, b) { return '<label class="tg"><span><b>' + a + '</b><span class="hint">' + b + '</span></span><input type="checkbox" role="switch" data-on="' + k + '"' + (W.on[k] ? ' checked' : '') + '></label>'; }; return '<h1>How should it look?</h1><p class="hint">Pick a colour and choose what guests see.</p><div class="pals">' + PALS.map(function (p, i) { return '<button class="pal" type="button" data-pal="' + i + '" aria-pressed="' + (p.n === W.pal.n) + '"><span>' + [p.paper, p.accent, p.gold].map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</span><b>' + p.n + '</b></button>'; }).join('') + '</div>' + t('count', 'Countdown', 'Days, hours and minutes to the main event') + t('fam', 'Family names', 'Parents or hosts under your names') + t('petals', 'Falling petals', 'Soft petals over the page') + t('rsvp', 'RSVP on WhatsApp', 'Guests reply to your number in one tap') + (W.on.rsvp ? '<div class="f" style="margin-top:18px"><label class="fl" for="w-wa">WhatsApp number for replies <small>with country code</small></label><input id="w-wa" data-k="wa" type="tel" inputmode="tel" value="' + esc(W.wa) + '" placeholder="91 98765 43210"></div>' : ''); },
    function () {
      var N = { a: K().a[0], b: K().two ? K().b[0] : '', ha: 'family', hb: '' }, miss = Object.keys(N).filter(function (k) { return N[k] && W.smp[k]; }).map(function (k) { return N[k].toLowerCase(); }); if (W.ev.some(function (e) { return e.smp; })) miss.push('events');
      var warn = (miss.length ? '<p class="chk"><b style="font-weight:500">Still showing sample words:</b> ' + miss.join(', ') + '. <button type="button" data-go="' + (W.smp.a || W.smp.b ? 0 : W.smp.ha ? 1 : 2) + '">Fill these in</button></p>' : '') + (W.on.rsvp && !W.wa ? '<p class="chk">RSVP stays hidden until you add a WhatsApp number. <button type="button" data-go="3">Add it</button></p>' : '');
      if (OWNER) return '<h1>Final link</h1><p class="hint">You are in the Vizha team view. Send these only after the customer has paid.</p>' + warn +
        '<div class="box"><h2>Website link</h2><p class="hint">Opens for every guest, with no preview marks.</p><div class="lk"><input class="inp" id="lnk" readonly aria-label="Final website link"><button class="btn two sm" type="button" data-x="copy">Copy</button></div><a class="btn two sm" id="try" target="_blank" rel="noopener" href="#">Open the website</a></div>' +
        '<div class="box"><h2>Guest name page</h2><p class="hint">Send this too. The family adds their guests’ names there and gets a “Dear …” link for each one.</p><div class="lk" style="margin:0"><input class="inp" id="glk" readonly aria-label="Guest name page link"><button class="btn two sm" type="button" data-x="copyg">Copy</button></div></div>';
      return '<h1>Order your website</h1><p class="hint">Check everything in the preview once more. We send the working link after payment.</p>' + warn +
        '<div class="box"><h2>' + VZ.name(item, W.kind) + ', ' + VZ.rs(PR) + '</h2><ol class="ol"><li>Send us your website on WhatsApp.</li><li>We check it with you and share the payment details.</li><li>You get the final link, and a page to greet each guest by name.</li></ol></div>' +
        VZ.phoneField('o-wa') + '<a class="btn wide" id="ord" target="_blank" rel="noopener" href="#">Order on WhatsApp, ' + VZ.rs(PR) + '</a>';
    }];
  async function link(edit) { var w = clean(); if (edit) { w.smp = W.smp; return new URL('website.html?t=' + item.s + '#', location.href).href + await VZ.pack(w); } return new URL('invite.html#', location.href).href + await VZ.sign(await VZ.pack(w)); }
  async function share() {
    if (OWNER) { var u = await link(); if (step !== 4) return; $('#lnk').value = u; $('#try').href = u; $('#glk').value = u.replace('invite.html', 'guests.html'); return; }
    var ed = await link(1); if (step !== 4) return; var f = W.ev[0] || {};
    var msg = function (n) { return VZ.wa('Hi Vizha! I want to order this website invitation.\n\nDesign: ' + VZ.name(item, W.kind) + '\nPrice: ' + VZ.rs(PR) + (WITH ? ', with my printed cards, ' + WITH.t : '') + '\nName: ' + W.a + (K().two ? ' & ' + W.b : '') + '\nWhatsApp: ' + VZ.phoneShow(n) + '\nMain event: ' + [f.n, VZ.date(f.d), VZ.time(f.t)].filter(Boolean).join(', ') + '\n\nFor the Vizha team: ' + ed); };
    $('#ord').addEventListener('click', function (e) { var n = VZ.needPhone('o-wa'); if (n) this.href = msg(n); else e.preventDefault(); });
  }
  function show(focus) {
    $('#steps').innerHTML = STEPS.map(function (s, i) { return '<li class="' + (i < step ? 'd' : i === step ? 'c' : '') + '"><button type="button" data-go="' + i + '"' + (i === step ? ' aria-current="step"' : '') + '>' + s + '</button></li>'; }).join('');
    $('#form').innerHTML = F[step](); $('#nav').innerHTML = (step ? '<button class="btn two" type="button" data-go="' + (step - 1) + '">Back</button>' : '') + (step < 4 ? '<button class="btn" type="button" data-go="' + (step + 1) + '">Next: ' + STEPS[step + 1].toLowerCase() + '</button>' : '');
    if (step === 4) share(); if (focus) { scrollTo({ top: 0 }); if (step > 0) opened = true; push(AT[step]); }
  }
  document.addEventListener('click', async function (ev) {
    var b = ev.target.closest('button'); if (!b) return; var d = b.dataset;
    if (d.go) { if (+d.go !== step) { step = +d.go; history.pushState({ s: step }, ''); VZ.store.set('webstep', step); } return show(1); }
    if (d.x === 'undo') { if (gone) { W.ev.splice(gone[0], 0, gone[1]); gone = null; $('#toast').classList.remove('on'); show(); push('.evs'); save(); } return; }
    if (d.lang) { relang(d.lang); show(); push(); return save(); }
    if (d.pal) { W.pal = PALS[+d.pal]; show(); push(); return save(); }
    if (d.rm) { gone = [+d.rm, W.ev.splice(+d.rm, 1)[0]]; toast('Event removed', 1); show(); push('.evs'); return save(); }
    if ('addev' in d) { var l = W.ev[W.ev.length - 1] || {}; W.ev.push({ n: '', d: l.d || '', t: '', v: l.smp ? '' : l.v || '', ad: l.smp ? '' : l.ad || '', m: l.smp ? '' : l.m || '' }); show(); push(); var x = $('#e' + (W.ev.length - 1) + 'n'); x && x.focus(); return save(); }
    if (d.x === 'copy') return copy($('#lnk').value); if (d.x === 'copyg') return copy($('#glk').value);
    if (d.dv) { device(d.dv); return void setTimeout(function () { push(AT[step]); }, 550); }
    if (b.id === 'pvb') { $('#ph').classList.add('on'); opened = true; fitDev(); push(AT[step]); } if (b.id === 'pvx') $('#ph').classList.remove('on');
  });
  async function copy(t) { try { await navigator.clipboard.writeText(t); toast('Link copied'); } catch (e) { prompt('Copy this link', t); } }
  /* the same page at real phone, tablet and laptop widths, scaled to fit */
  var dv = 'phone', DV = { phone: [390, 780, 358], tablet: [820, 1100, 560], laptop: [1280, 800, 720] };
  function device(k) { dv = k; document.querySelector('.wz').dataset.dv = k; [].forEach.call(document.querySelectorAll('[data-dv]'), function (b) { if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', b.dataset.dv === k); }); fitDev(); }
  function fitDev() {
    var D = DV[dv], box = $('#dev'), fr = $('#fr'), small = innerWidth <= 960, maxW = small ? innerWidth - 32 : $('#ph').clientWidth, maxH = innerHeight - (small ? 150 : 205), pad = dv === 'phone' ? 22 : 20, z = Math.min((Math.min(maxW, D[2] + pad) - pad) / D[0], (maxH - pad) / (dv === 'phone' ? 560 : D[1])), h = Math.min(D[1], (maxH - pad) / z);
    box.style.width = D[0] * z + pad + 'px'; box.style.height = h * z + pad + 'px'; box.className = 'dev ' + dv; fr.style.width = D[0] + 'px'; fr.style.height = h + 'px'; fr.style.transform = 'scale(' + z + ')';
  }
  addEventListener('resize', fitDev);
  new ResizeObserver(function () { if (innerWidth > 960) fitDev(); }).observe($('#ph'));
  document.addEventListener('input', function (ev) {
    var t = ev.target, d = t.dataset; if (d.k) { W[d.k] = t.value; delete W.smp[d.k]; } else if (d.e) { var e = W.ev[+d.e]; if (e.smp) { delete e.smp; if (d.p !== 'v') { e.v = ''; } if (d.p !== 'ad') e.ad = ''; } e[d.p] = t.value; } else return; push(); save();
  });
  document.addEventListener('change', function (ev) { var t = ev.target; if (t.id === 'kind') { var k = t.value, p = W.pal, l = W.lang, o = W; W = start(k, l); W.pal = p; W.on = o.on; W.wa = o.wa; show(); push(); save(); } if (t.dataset.on) { W.on[t.dataset.on] = t.checked ? 1 : 0; if (t.dataset.on === 'rsvp') show(); push({ count: '.cnt', fam: '.fam', rsvp: '.rs' }[t.dataset.on]); save(); } });
  (async function () {
    var h = location.hash.slice(1); if (h) { try { W = await VZ.unpack(h); W.smp = W.smp || {}; delete W.dr; history.replaceState(null, '', location.pathname + location.search); } catch (e) { toast('That link looks incomplete, so this is a fresh start'); } }
    if (!W) { W = VZ.store.get('web'); var fn = q.get('fn'); if (!W || !W.ev || (fn && W.kind !== fn && VZ.fn[fn])) { var my = VZ.store.get('details') || {}; W = start(VZ.fn[fn] ? fn : 'wedding', my.lang || 'en'); } }
    OWNER = await VZ.isTeam(); VZ.guard($('#ph')); if (OWNER && h) step = 4; else if (!h && VZ.store.get('web') && !q.get('fn')) step = Math.min(4, VZ.store.get('webstep') || 0); history.replaceState({ s: step }, ''); VZ.touch('web', item.s, W.kind); show(step ? 1 : 0); push(); device(dv);
  })();
  addEventListener('popstate', function (e) { if (W && e.state && 's' in e.state) { step = e.state.s; VZ.store.set('webstep', step); show(1); } });
  addEventListener('hashchange', function () { if (location.hash.length > 1) location.reload(); });
  window.VZW = { link: link };
})();
