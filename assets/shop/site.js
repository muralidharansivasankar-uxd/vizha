/* Site header for the pages outside the home page: same links as the home page, with a full menu on phones */
(function () {
  var V = window.VZ, top = document.querySelector('header.top'); if (!V || !top) return;
  var here = location.pathname.split('/').pop(), H = document.documentElement, R = top.dataset.root || '';
  var cats = [['invites', R + 'printed.html', 'kumkum-garden'], ['digital', R + 'index.html?show=digital#work', 'digital'], ['video', R + 'index.html?show=video#work', 'video-oonjal'], ['web', R + 'index.html?show=web#work', 'website'], ['album', R + 'index.html?show=album#work', 'album'], ['extras', R + 'index.html?show=extras#work', 'extras']];
  var links = [[R + 'printed.html', 'Printed cards'], [R + 'index.html#work', 'All designs'], [R + 'index.html#about', 'The studio'], [R + 'index.html#love', 'Kind words'], [R + 'index.html#start', 'Talk to us']];
  var a = links.map(function (l) { return '<a href="' + l[0] + '"' + (l[0] === here ? ' aria-current="page"' : '') + '>' + l[1] + '</a>'; }).join('');
  top.querySelector('.acts').insertAdjacentHTML('beforebegin', '<nav class="sn" aria-label="Main"><details><summary>What we create <svg width="10" height="7" viewBox="0 0 10 7" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M1 1.200l4 4 4-4"/></svg></summary><div class="dd">' + cats.map(function (c) { return '<a href="' + c[1] + '">' + V.cat[c[0]].n + '</a>'; }).join('') + '</div></details>' + a + '</nav>');
  top.querySelector('.acts').innerHTML = (here === 'printed.html' ? '<a class="btn sm sn-c" href="' + V.wa('Hi Vizha! I need help choosing a printed card.') + '" target="_blank" rel="noopener">Ask on WhatsApp</a>' : '<a class="btn sm sn-c" href="' + R + 'printed.html">Choose a card <span class="ar" aria-hidden="true">→</span></a>') + '<button class="btn two sm sn-b" type="button" aria-expanded="false" aria-controls="sn-m">Menu</button>';
  top.insertAdjacentHTML('afterend', '<div class="sn-m" id="sn-m" inert><nav aria-label="Menu">' + cats.map(function (c) { return '<a class="c" href="' + c[1] + '"><img src="' + R + 'assets/s/' + c[2] + '.webp" alt="" loading="lazy">' + V.cat[c[0]].n + '</a>'; }).join('') + '<div class="l">' + a + '</div></nav></div>');
  var b = top.querySelector('.sn-b'), m = document.getElementById('sn-m'), d = top.querySelector('details');
  function set(o) { H.classList.toggle('sn-o', o); b.textContent = o ? 'Close' : 'Menu'; b.setAttribute('aria-expanded', o); m.inert = !o; }
  b.addEventListener('click', function () { set(!H.classList.contains('sn-o')); });
  m.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', function (e) { if (!d.contains(e.target)) d.open = false; });
  addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; if (H.classList.contains('sn-o')) { set(false); b.focus(); } if (d.open) { d.open = false; d.querySelector('summary').focus(); } });
  matchMedia('(min-width:1041px)').addEventListener('change', function () { set(false); });
})();
