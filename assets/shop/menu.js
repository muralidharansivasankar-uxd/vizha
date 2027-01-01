/* The menus, the same on every page: "What we create" on computers and the full menu on phones. Needs catalog.js first */
(function () {
  var V = window.VZ, D = document, $ = function (s) { return D.querySelector(s); }, top = $('header.top'), home = !top, R = top && top.dataset.root || '', here = location.pathname.split('/').pop();
  var AR = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  var P = home ? '' : R + 'index.html', links = [[R + 'printed.html', 'Printed cards'], [P + '#work', 'All designs'], [P + '#about', 'The studio'], [P + '#love', 'Kind words'], [P + '#start', 'Talk to us']], N = V.create.length;
  var words = ['', 'One way', 'Two ways', 'Three ways', 'Four ways', 'Five ways', 'Six ways', 'Seven ways', 'Eight ways'];
  if (top) { // the home page has its header in its own file
    top.querySelector('.acts').insertAdjacentHTML('beforebegin', '<nav class="hnav" aria-label="Main"><button type="button" id="mgb" aria-expanded="false" aria-controls="mega">What we create <svg width="10" height="7" viewBox="0 0 10 7" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M1 1.200l4 4 4-4"/></svg></button>' + links.map(function (l) { var c = l[0] === here; return '<a href="' + l[0] + '"' + (c ? ' class="cur" aria-current="page"' : '') + '>' + l[1] + '</a>'; }).join('') + '</nav>');
    top.querySelector('.acts').innerHTML = '<button class="btn two sm" id="mbtn" type="button" aria-expanded="false" aria-controls="menu"><span class="lb"><span>Menu</span><span aria-hidden="true">Close</span></span></button>' + (here === 'printed.html' ? '<a class="btn sm go" href="' + V.wa('Hi Vizha! I need help choosing a printed card.') + '" target="_blank" rel="noopener">Ask on WhatsApp</a>' : '<a class="btn sm go" href="' + R + 'printed.html">Choose a card <span class="ar" aria-hidden="true">→</span></a>');
    top.insertAdjacentHTML('afterend', '<div id="menu" aria-hidden="true" inert></div><div id="mega" class="styles" aria-hidden="true" inert></div><div class="peek" id="peek" aria-hidden="true"></div>');
  }
  var rows = '<div class="slist">' + V.create.map(function (c, i) {
    var k = V.cat[c.k]; return '<a class="srow" href="' + (c.k === 'invites' ? R + 'printed.html' : R + 'index.html?show=' + c.k + '#work') + '" data-k="' + c.k + '" data-i="' + i + '"><img class="thumb" src="' + R + 'assets/s/' + c.i + '.webp" alt=""' + (home ? '' : ' loading="lazy"') + '><h3>' + k.n + '</h3><div><p>' + k.m + '</p><div class="stags">' + [V.catFrom(c.k)].concat(c.t).map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div></div><span class="go">' + AR + '</span></a>';
  }).join('') + '</div>';
  var C = V.contact, mi = function (d, t) { return '<span class="mk"><span class="mi" style="--d:' + d + '">' + t + '</span></span>'; };
  $('#mega').innerHTML = '<div class="wrap" style="--rows:' + N + ';max-width:1240px;margin:0 auto"><div class="mtop"><div><h2 class="t">' + words[N] + ' to design your vizha.</h2></div><p class="lead">In print and on screen, with the price on every design. Choose one to see what we have.</p></div>' + rows + '</div>';
  $('#menu').innerHTML = '<div class="styles mfive">' + rows + '</div><nav aria-label="Menu"><ul class="mlist">' + links.map(function (l, i) { return '<li>' + mi(i + 1, '<a href="' + l[0] + '">' + l[1] + '</a>') + '</li>'; }).join('') + '</ul></nav><div class="mfoot">' + mi(6, '<nav aria-label="Contact"><a href="' + V.wa('Hi Vizha! I need an invitation for my function.') + '" target="_blank" rel="noopener">WhatsApp</a>' + (C.instagram ? '<a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a>' : '') + '<a href="mailto:' + C.email + '">' + C.email + '</a></nav>') + mi(7, 'A design of love for every vizha') + '</div>';

  /* the picture that follows the pointer */
  var peek = $('#peek'), tx = 0, ty = 0, qx = 0, qy = 0, on = false, pics;
  function loop() { qx += (tx - qx) * .14; qy += (ty - qy) * .14; peek.style.left = qx + 'px'; peek.style.top = qy + 'px'; peek.style.rotate = Math.max(-1, Math.min(1, (tx - qx) / 40)) * 8 + 'deg'; if (peek.classList.contains('show') || Math.abs(tx - qx) > 1) requestAnimationFrame(loop); else on = false; }
  D.querySelectorAll('#mega .srow').forEach(function (r) {
    r.addEventListener('pointerenter', function () { if (!pics) { peek.innerHTML = V.create.map(function (c) { return '<img src="' + R + 'assets/s/' + c.i + '.webp" alt="">'; }).join(''); pics = [].slice.call(peek.children); } pics.forEach(function (p, j) { p.classList.toggle('on', j == r.dataset.i); }); peek.classList.add('show'); if (!on) { on = true; loop(); } });
    r.addEventListener('pointerleave', function () { peek.classList.remove('show'); });
  });
  addEventListener('pointermove', function (e) { tx = e.clientX + 150; ty = e.clientY; }, { passive: true });
  if (home) return; // the home page opens and closes them itself, because its links scroll instead of loading a page

  var H = D.documentElement, mgb = $('#mgb'), mega = $('#mega'), btn = $('#mbtn'), m = $('#menu'), s = D.createElement('div'); s.className = 'scrimm'; D.body.appendChild(s);
  function setMega(o, f) { H.classList.toggle('mega', o); mgb.setAttribute('aria-expanded', o); mega.inert = !o; mega.setAttribute('aria-hidden', !o); if (!o) { peek.classList.remove('show'); if (f) mgb.focus(); } else if (f) setTimeout(function () { mega.querySelector('.srow').focus(); }, 60); }
  function setMenu(o, f) { H.classList.toggle('menu', o); btn.setAttribute('aria-expanded', o); m.inert = !o; m.setAttribute('aria-hidden', !o); if (!o && f) btn.focus({ preventScroll: true }); }
  mgb.addEventListener('click', function (e) { setMega(!H.classList.contains('mega'), e.detail === 0); });
  btn.addEventListener('click', function () { setMenu(!H.classList.contains('menu'), true); });
  addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; if (H.classList.contains('mega')) setMega(false, true); if (H.classList.contains('menu')) setMenu(false, true); });
  addEventListener('pageshow', function (e) { if (e.persisted) { setMega(false); setMenu(false); } });
  matchMedia('(min-width:1041px)').addEventListener('change', function () { setMega(false); setMenu(false); });
})();
