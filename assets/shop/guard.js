/* Copy protection and "final" links.
   - VZ.guard: blocks right-click, drag, print and long-press saving on previews, and hides them when a computer screenshot shortcut is pressed.
     No website can stop a phone screenshot, which is why every preview also carries the VIZHA marks.
   - Final links are signed with the team key made on team.html. The site only holds the public half, so nobody else can make a link that opens. */
(function () {
  var V = window.VZ, areas = [], t;
  var css = document.createElement('style'); css.textContent = '.guard{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.guard canvas,.guard img{-webkit-user-drag:none;-webkit-touch-callout:none}html.hush .guard{filter:blur(26px) saturate(.4)!important}@media print{.guard{display:none!important}}'; document.head.appendChild(css);
  function off() { document.documentElement.classList.remove('hush'); }
  function hush() { document.documentElement.classList.add('hush'); hush.at = Date.now(); clearTimeout(t); t = setTimeout(off, 20000); }
  V.guard = function (el) {
    if (areas.indexOf(el) >= 0) return; areas.push(el); el.classList.add('guard'); ['contextmenu', 'dragstart', 'copy'].forEach(function (n) { el.addEventListener(n, function (e) { e.preventDefault(); }); });
    if (areas.length > 1) return;
    addEventListener('keydown', function (e) { if (e.key === 'PrintScreen' || (e.metaKey && e.shiftKey && !/^[a-y]$/i.test(e.key) && e.key.toLowerCase() !== 'z')) hush(); else if (document.documentElement.classList.contains('hush')) off(); }, true);
    addEventListener('keyup', function (e) { if (e.key === 'PrintScreen') { hush(); try { navigator.clipboard.writeText('Please order your invite at Vizha.'); } catch (x) {} } }, true);
    ['pointermove', 'pointerdown', 'wheel'].forEach(function (n) { addEventListener(n, function () { if (document.documentElement.classList.contains('hush') && Date.now() - hush.at > 1200) off(); }, { passive: true, capture: true }); });
  };

  var ALG = { name: 'ECDSA', namedCurve: 'P-256' }, SIG = { name: 'ECDSA', hash: 'SHA-256' }, enc = function (s) { return new TextEncoder().encode(s); };
  function b64(b) { return btoa(String.fromCharCode.apply(null, new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function un(s) { s = atob(s.replace(/-/g, '+').replace(/_/g, '/')); var u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  var pub = function () { return crypto.subtle.importKey('raw', un(V.teamKey), ALG, false, ['verify']); };
  V.makeKey = async function () { var k = await crypto.subtle.generateKey(ALG, true, ['sign', 'verify']), j = await crypto.subtle.exportKey('jwk', k.privateKey); return { key: j, code: b64(await crypto.subtle.exportKey('raw', k.publicKey)) }; };
  V.codeOf = function (j) { var x = un(j.x), y = un(j.y), u = new Uint8Array(65); u[0] = 4; u.set(x, 1); u.set(y, 33); return b64(u); };
  V.isTeam = async function () { // true only where the private half that matches this site is kept
    var j = V.store.get('teamkey'); if (!j || !V.teamKey) return false;
    try { return V.codeOf(j) === V.teamKey && await V.isFinal(await V.sign('check')) === 'check'; } catch (e) { return false; }
  };
  V.sign = async function (body) { var k = await crypto.subtle.importKey('jwk', V.store.get('teamkey'), ALG, false, ['sign']); return 's' + b64(await crypto.subtle.sign(SIG, k, enc(body))) + '.' + body; };
  V.isFinal = async function (s) { var i = s.indexOf('.'); if (!V.teamKey || s[0] !== 's' || i < 0) return null; var body = s.slice(i + 1); try { return await crypto.subtle.verify(SIG, await pub(), un(s.slice(1, i)), enc(body)) ? body : null; } catch (e) { return null; } };
})();
