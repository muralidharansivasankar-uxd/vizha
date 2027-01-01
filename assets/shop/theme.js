/* One scroll website: see it running, open it full screen, order it */
(function () {
  var $ = function (s) { return document.querySelector(s); }, q = new URLSearchParams(location.search), L = VZ.items.filter(function (i) { return i.k === 'web' && i.live; }), it = L.filter(function (i) { return i.s === q.get('t'); })[0] || L[0];
  var WITH = VZ.withCard(q.get('with')), PR = WITH ? VZ.offer.web : VZ.price.web, U = 'scroll/' + it.s + '/index.html';
  document.title = VZ.name(it) + ', website invitation | Vizha';
  var wa = VZ.wa('Hi Vizha! I want to order this website invite.\n\nDesign: ' + VZ.name(it) + '\nPrice: ' + VZ.rs(PR) + (WITH ? ', with my printed cards, ' + WITH.t : '') + '\nNames: \nFunction date: \n\nDesign link: ' + new URL('theme.html?t=' + it.s, location.href).href);
  var rows = [['Sections', it.s === 'first-light' ? 'Names, families, functions, countdown, venue and travel, contacts' : 'Families, story, functions, countdown, venue, feast, dress code, photos, good to know, contacts'], ['For every function', 'Date, map and save the date buttons'], ['Works on', 'Phone, tablet and laptop'], ['You can change', it.s === 'first-light' ? 'Every word and the song. Hide any section' : 'Every word, photo and song. Hide any section']];
  $('#m').innerHTML = '<section class="pd th"><div class="inf"><p class="label">Scroll website</p><h1>' + VZ.name(it) + '</h1><p class="ds">' + it.d + '</p><p class="fr">' + (VZ.regular.web > PR ? '<s aria-label="regular price">' + VZ.rs(VZ.regular.web) + '</s> ' : '') + VZ.rs(PR) + ' for the whole website</p>' +
    '<div class="acts2"><a class="btn" href="' + wa + '" target="_blank" rel="noopener">Order on WhatsApp</a><a class="btn two" href="' + U + '">Open full screen</a></div><p class="hint">Want to see your own names in it? Open it full screen and press Customise.</p>' + (WITH ? '' : '<p class="hint">' + VZ.offerName + ', ' + VZ.offOf('web') + '% off. ' + VZ.rs(VZ.regular.web) + ' after the offer.</p>') +
    '<ul class="ls">' + rows.map(function (r) { return '<li><span>' + r[0] + '</span><span>' + r[1] + '</span></li>'; }).join('') + '</ul>' +
    '<ol class="ol"><li>Send us your order on WhatsApp.</li><li>We send a short form, or you fill in the details yourself.</li><li>You check it, pay, and get one link to share with every guest.</li></ol></div>' +
    '<a class="cov" href="' + U + '" aria-label="Open ' + VZ.name(it) + ' full screen"><img src="' + VZ.big(it) + '" alt="' + VZ.name(it) + ' on a phone"></a>' +
    '<aside class="ph" id="ph" aria-label="Live preview"><div class="dvs" role="group" aria-label="Preview size"><button type="button" data-dv="phone" aria-pressed="true">Phone</button><button type="button" data-dv="laptop" aria-pressed="false">Laptop</button></div><div class="dev phone" id="dev"><iframe id="fr" title="' + it.t + ', running live"></iframe></div><p class="hint">This is the real invitation. Scroll inside it, or use its arrows.</p></aside></section>' +
    '<section class="oth" style="padding-top:0"><div class="in"><h2>Other websites</h2><div class="og">' + VZ.items.filter(function (i) { return i.k === 'web' && i !== it; }).map(function (i) { return '<a href="' + VZ.href(i) + '"><img src="' + VZ.big(i) + '" alt="" loading="lazy"><b>' + VZ.name(i) + '</b><span>' + VZ.line(i) + '</span></a>'; }).join('') + '</div></div></section>';
  var dv = 'phone', DV = { phone: [390, 800, 372], laptop: [1280, 800, 760] };
  function fit() {
    if (innerWidth <= 960) return; var fr = $('#fr'); if (!fr.src) { fr.src = U; VZ.guard($('#ph')); }
    var D = DV[dv], pad = 22, z = Math.min((Math.min($('#ph').clientWidth, D[2] + pad) - pad) / D[0], (innerHeight - 210) / D[1]); z = Math.max(z, .3);
    $('#dev').className = 'dev ' + dv; $('#dev').style.width = D[0] * z + pad + 'px'; $('#dev').style.height = D[1] * z + pad + 'px'; fr.style.width = D[0] + 'px'; fr.style.height = D[1] + 'px'; fr.style.transform = 'scale(' + z + ')';
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-dv]'); if (!b) return; dv = b.dataset.dv; [].forEach.call(document.querySelectorAll('[data-dv]'), function (x) { x.setAttribute('aria-pressed', x === b); }); fit(); });
  addEventListener('resize', fit); fit();
})();
