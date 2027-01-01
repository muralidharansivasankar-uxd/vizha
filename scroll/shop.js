/* Only on the Vizha website: the way back to the design page, the order button and the preview marks.
   Guests who open a final link (?i=name) see none of this. */
{
const root = document.documentElement, slug = root.dataset.vizha, item = VZ.find('web', slug), box = document.getElementById('edit'), openB = document.getElementById('open'), framed = self !== top;
const page = new URL('../../theme.html?t=' + slug, location.href).href;
const css = document.createElement('style'); css.textContent = `
#vz-back{position:fixed;z-index:21;left:14px;top:max(14px,env(safe-area-inset-top,0px));display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 18px 0 13px;border-radius:99px;background:var(--plum,#3b2013);color:var(--cream,#fff6e6);text-decoration:none;font:600 16px/1 "General Sans",system-ui,sans-serif;transition:opacity .25s,visibility .25s}
#vz-back.off{opacity:0;visibility:hidden}
#vz-back svg{width:18px;height:18px}
body:has(#vz-back) #sound{top:calc(max(14px,env(safe-area-inset-top,0px)) + 54px)}
#edit .vz-o{display:grid;gap:8px;background:#fff3d6;border-radius:18px;padding:16px;margin-bottom:18px;font-size:15px;line-height:1.45}
#edit .vz-o .b{width:100%}
body.vz-mk::after{content:"";position:fixed;inset:0;z-index:18;pointer-events:none;opacity:.3;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='190'%3E%3Cg transform='rotate(-28 130 95)' font-family='Georgia,serif' text-anchor='middle' fill='%23fff' stroke='%233a0d4e' stroke-width='.7'%3E%3Ctext x='130' y='92' font-size='30' letter-spacing='6'%3EVIZHA%3C/text%3E%3Ctext x='130' y='112' font-size='12' stroke-width='.3'%3Epreview, not for sharing%3C/text%3E%3C/g%3E%3C/svg%3E")}
@media print{body.vz-mk{display:none}}`; document.head.append(css);

/* the customer's words without photos and songs, only what differs from the sample, short enough for a link */
const words = v => { const o = JSON.parse(JSON.stringify(v, (k, x) => typeof x === 'string' && x.startsWith('data:') ? '' : x)); for (const k of Object.keys(o)) if (JSON.stringify(o[k]) === JSON.stringify(INVITE.sample[k])) delete o[k]; return o; };
const own = () => Object.keys(INVITE.sample).some(k => k !== 'show' && JSON.stringify(V.data[k]) !== JSON.stringify(INVITE.sample[k]));
async function orderLink() {
  const c = V.data.couple, w = words(V.data), any = Object.keys(w).length, link = any ? location.href.replace(/[?#].*/, '') + '#d=' + await VZ.pack(w) : '';
  return VZ.wa(`Hi Vizha! I want to order this website invite.\n\nDesign: ${VZ.name(item)}\nPrice: ${VZ.rs(VZ.price.web)}\nNames: ${[c.one, c.two].filter(Boolean).join(' & ')}\nDate: ${VZ.date(c.date)}\n\nI will send my photos and details file in this chat.${link ? `\n\nFor the Vizha team: ${link}` : ''}`);
}

V.ready.then(async loaded => {
  if (loaded || V.guest) return;
  if (framed) { openB.style.display = 'none'; openB.hidden = true; root.style.scrollbarWidth = 'none'; return; }
  document.body.insertAdjacentHTML('beforeend', `<a id="vz-back" href="${page}"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.500 4l-6 6 6 6"/></svg>Vizha</a>`);
  const back = document.getElementById('vz-back'), see = () => back.classList.toggle('off', scrollY > innerHeight * .4); addEventListener('scroll', see, {passive: true}); see(); // only on the opening screen, so it never covers the words
  const m = /^#d=(.+)/.exec(location.hash); if (m) try { const d = await VZ.unpack(m[1]); setTimeout(() => { V.data = V.clean(d); V.render(); }, 400); history.replaceState(null, '', location.pathname); } catch {}
  const r = V.render; V.render = () => { r(); document.body.classList.toggle('vz-mk', own()); }; setTimeout(() => document.body.classList.toggle('vz-mk', own()), 900);
  new MutationObserver(() => { const t = box.querySelector('.tools'); if (!t || box.querySelector('.vz-o')) return;
    t.insertAdjacentHTML('beforebegin', `<div class="vz-o"><span>Fill in your details below and watch the invitation change. When it looks right, order it and we send you the final link after payment.</span><a class="b" id="vz-go" target="_blank" rel="noopener" href="#">Order on WhatsApp, ${VZ.rs(VZ.price.web)}</a></div>`);
    const f = document.getElementById('e-form'); f.textContent = 'Load a filled details form'; f.classList.add('alt');
    const go = document.getElementById('vz-go'), up = () => orderLink().then(u => { go.href = u; }); up(); go.addEventListener('pointerenter', up); go.addEventListener('focus', up); let w; box.addEventListener('input', () => { clearTimeout(w); w = setTimeout(up, 500); });
  }).observe(box, {childList: true});
});
}
