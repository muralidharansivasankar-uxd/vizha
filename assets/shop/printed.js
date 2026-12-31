/* Printed cards page. Filters come from V.facets in catalog.js; every choice is kept in the address, so any view can be shared or bookmarked */
(function () {
  var V = window.VZ, D = document, $ = function (s) { return D.querySelector(s); }, all = V.items.filter(function (i) { return i.k === 'invites'; });
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var S, shut = {}, wide = matchMedia('(min-width:961px)');
  ['language', 'shape', 'colour', 'price'].forEach(function (x) { shut[x] = 1; });   // closed at first, so the main four are seen without scrolling

  function read() {
    var u = new URLSearchParams(location.search), f = u.get('for'); S = { fn: V.fn[f] ? f : '', q: u.get('q') || '', tag: u.get('tag') || '', sort: V.sorts.some(function (s) { return s[0] === u.get('sort'); }) ? u.get('sort') : 'new', on: {} };
    V.facets.forEach(function (F) { var ok = (u.get(F.id) || '').split(',').filter(function (x) { return F.o.some(function (o) { return o[0] === x; }); }); S.on[F.id] = !F.for || F.for === S.fn ? ok : []; if (ok.length) shut[F.id] = 0; });
  }
  function write() {
    var u = new URLSearchParams(); if (S.fn) u.set('for', S.fn); V.facets.forEach(function (F) { if (S.on[F.id].length) u.set(F.id, S.on[F.id].join(',')); });
    if (S.tag) u.set('tag', S.tag); if (S.q.trim()) u.set('q', S.q.trim()); if (S.sort !== 'new') u.set('sort', S.sort);
    var s = u.toString().replace(/%2C/g, ','); history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
  }
  function base(i) { var t = V.words(i); return (!S.tag || V.tags(i).indexOf(S.tag) >= 0) && S.q.trim().toLowerCase().split(/\s+/).every(function (w) { return t.indexOf(w) >= 0; }); }
  /* any choice inside a group, and every group. skip leaves one group out, to count its options */
  function match(i, skip) { return base(i) && (!S.fn || i.fn.indexOf(S.fn) >= 0) && V.facets.every(function (F) { var c = S.on[F.id]; return F.id === skip || !c.length || F.o.some(function (o) { return c.indexOf(o[0]) >= 0 && V.fits(i, F.id, o); }); }); }
  function order(x, y) { var a = V.lowest(x), b = V.lowest(y); return S.sort === 'low' ? a - b : S.sort === 'high' ? (y.ask ? 0 : b) - (x.ask ? 0 : a) : S.sort === 'name' ? x.t.localeCompare(y.t) : (y.on || 0) - (x.on || 0); }
  var chosen = function () { return V.facets.reduce(function (n, F) { return n + S.on[F.id].length; }, 0); };

  function side() {
    var act = D.activeElement && D.activeElement.id, top = $('#side').scrollTop;
    $('#fac').innerHTML = V.facets.filter(function (F) { return !F.for || F.for === S.fn; }).map(function (F) {
      var L = all.filter(function (i) { return match(i, F.id); }), O = F.o.filter(function (o) { return all.some(function (i) { return V.fits(i, F.id, o); }); }), c = S.on[F.id];
      return '<details class="fg" data-g="' + F.id + '"' + (shut[F.id] ? '' : ' open') + '><summary>' + F.n + (c.length ? '<b>' + c.length + ' chosen</b>' : '') + '</summary><div class="ol" role="group" aria-label="' + F.n + '">' + O.map(function (o) {
        var n = L.filter(function (i) { return V.fits(i, F.id, o); }).length, on = c.indexOf(o[0]) >= 0, no = !n && !on;
        return '<label' + (no ? ' class="no"' : '') + '><input type="checkbox" id="f-' + F.id + '-' + o[0] + '" data-g="' + F.id + '" value="' + o[0] + '"' + (on ? ' checked' : '') + (no ? ' disabled' : '') + '>' + (F.id === 'colour' ? '<span class="sw" style="background:' + o[2] + '"></span>' : '') + '<span>' + o[1] + '</span><i>' + n + '</i></label>';
      }).join('') + '</div></details>';
    }).join('');
    $('#side').scrollTop = top; if (act && /^f-/.test(act) && D.getElementById(act)) D.getElementById(act).focus({ preventScroll: true });
  }
  function draw() {
    var L = all.filter(function (i) { return match(i); }).sort(order), n = L.length, k = chosen(), f = S.fn && V.fn[S.fn], any = k || S.tag || S.q.trim(), say = n + (n === 1 ? ' card' : ' cards');
    $('#h').textContent = f ? f.n + ' cards' : 'All printed cards'; D.title = (f ? f.n + ' cards' : 'Printed invitations') + ' | Vizha';
    $('#sub').textContent = (f ? f.ta + '. ' : '') + V.cat.invites.d + ' Delivery in about ' + V.delivery.days + ', anywhere in India.';
    $('#fn').innerHTML = [''].concat(Object.keys(V.fn).filter(function (x) { return all.some(function (i) { return i.fn.indexOf(x) >= 0; }); })).map(function (x) { var t = x ? V.fn[x].n : 'All'; return '<button type="button" class="chip ' + (t.length <= 10 ? 's' : t.length <= 14 ? 'm' : 'l') + '" data-fn="' + x + '" aria-pressed="' + (x === S.fn) + '">' + t + '</button>'; }).join('');
    side(); $('#n').textContent = say; $('#go').textContent = n ? 'Show ' + say : 'No cards match'; $('#fbt').textContent = k ? 'Filters (' + k + ')' : 'Filters'; $('#fb').classList.toggle('two', !k);
    var X = '<svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9"/></svg>', pill = function (g, v, t) { return '<button type="button" data-rm="' + g + '" data-v="' + esc(v) + '" aria-label="Remove ' + esc(t) + '">' + esc(t) + X + '</button>'; };
    $('#app').innerHTML = V.facets.map(function (F) { return F.o.filter(function (o) { return S.on[F.id].indexOf(o[0]) >= 0; }).map(function (o) { return pill(F.id, o[0], o[1]); }).join(''); }).join('') + (S.tag ? pill('tag', S.tag, S.tag) : '') + (S.q.trim() ? pill('q', S.q, '“' + S.q.trim() + '”') : '');
    $('.sh .clr').hidden = !any;
    var ask = V.wa('Hi Vizha! I need help choosing a printed card' + (f ? ' for a ' + f.n.toLowerCase() : '') + '.');
    $('#grid').className = 'grid' + (n ? '' : ' none');
    $('#grid').innerHTML = L.map(function (i, x) { return '<a class="kc" href="' + V.href(i) + '"><div class="im"><img src="' + V.pic(i) + '" alt=""' + (x > 7 ? ' loading="lazy"' : '') + '>' + V.badge(i) + '</div><h2>' + esc(i.t) + '</h2><p class="ln">' + esc(i.l) + '</p><p class="pr">' + V.priceHtml(i) + '</p></a>'; }).join('') +
      '<div class="end"><div><h2>' + (n ? 'Not sure which one?' : 'No card matches all of that yet.') + '</h2><p>' + (n ? 'Tell us your function and what you like. We reply in Tamil and English.' : 'Remove a filter, or tell us what you want and we will suggest one.') + '</p></div><div>' + (n ? '' : '<button class="btn" type="button" data-clear>Clear all filters</button>') + '<a class="btn' + (n ? '' : ' two') + '" href="' + ask + '" target="_blank" rel="noopener">Ask on WhatsApp</a></div></div>';
  }
  function go() { write(); draw(); }
  function sheet(o) { D.documentElement.classList.toggle('open', o); $('#fb').setAttribute('aria-expanded', o); ['main > .ph', '#fn', '.res', '.top'].forEach(function (s) { $(s).inert = o; }); if (o) $('.sh .x').focus(); else if (!wide.matches) $('#fb').focus(); }

  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-fn],[data-rm],[data-clear],[data-close],#fb'); if (!b) return; var d = b.dataset;
    if (b.id === 'fb') return sheet(true); if ('close' in d) return D.documentElement.classList.contains('open') && sheet(false);
    if ('fn' in d) { S.fn = d.fn; V.facets.forEach(function (F) { if (F.for && F.for !== S.fn) S.on[F.id] = []; }); go(); return $('[data-fn="' + d.fn + '"]').focus({ preventScroll: true }); }
    if ('clear' in d) { V.facets.forEach(function (F) { S.on[F.id] = []; }); S.tag = S.q = $('#q').value = ''; go(); return D.documentElement.classList.contains('open') ? $('.sh .x').focus() : $('#q').focus({ preventScroll: true }); }
    if (d.rm === 'tag') S.tag = ''; else if (d.rm === 'q') S.q = $('#q').value = ''; else S.on[d.rm] = S.on[d.rm].filter(function (x) { return x !== d.v; });
    go(); ($('#app button') || $('#q')).focus({ preventScroll: true });
  });
  $('#fac').addEventListener('change', function (e) { var g = e.target.dataset.g, v = e.target.value; S.on[g] = e.target.checked ? S.on[g].concat(v) : S.on[g].filter(function (x) { return x !== v; }); go(); });
  $('#fac').addEventListener('toggle', function (e) { if (e.target.dataset.g) shut[e.target.dataset.g] = !e.target.open; }, true);
  $('#q').addEventListener('input', function (e) { S.q = e.target.value; go(); });
  $('#sort').addEventListener('change', function (e) { S.sort = e.target.value; go(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && D.documentElement.classList.contains('open')) sheet(false); });
  wide.addEventListener('change', function () { if (D.documentElement.classList.contains('open')) sheet(false); });

  read(); $('#q').value = S.q; $('#sort').innerHTML = V.sorts.map(function (s) { return '<option value="' + s[0] + '"' + (s[0] === S.sort ? ' selected' : '') + '>' + s[1] + '</option>'; }).join('');
  if (!V.samplePrices) $('#sample').remove(); draw();
})();
