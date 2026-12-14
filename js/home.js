/* TBOS homepage: shared layout, motion and wiring.
   Nothing sector-specific lives here: it all comes from sectors/<id>.js.
   The edition is picked from ?secteur=<id>, then <html data-sector>, then "beton". */
(() => {
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SAVE_DATA = !!(navigator.connection && navigator.connection.saveData);
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

/* Links to the app. Change here when the routes move. */
/* Where the app lives, and the sales WhatsApp line for callback requests. Shared by every sector. */
const APP = 'https://app.tbos.pro';
const SALES_WHATSAPP = '18085974138'; // temporary: Max's personal line until the TBOS sales number is ready
const LINKS = { demo: APP + '/demo', login: APP + '/auth', signup: APP + '/signup' };
$$('[data-link]').forEach(a => { const u = LINKS[a.dataset.link]; if (u) a.href = u; });

const ALL = window.TBOS_SECTORS || {};
const want = new URLSearchParams(location.search).get('secteur') || document.documentElement.dataset.sector || 'beton';
const ID = ALL[want] ? want : 'beton';
const S = ALL[ID];
document.documentElement.dataset.sector = ID;
if (!S) { console.error('TBOS: no sector config loaded'); return; }

/* SEO per sector */
if (S.seo) {
  document.title = S.seo.title;
  const set = (id, v) => { const m = document.getElementById(id); if (m && v) m.setAttribute('content', v); };
  set('mdesc', S.seo.description); set('ogt', S.seo.title); set('ogd', S.hero.lead);
}

/* nav border */
const nav = $('#nav');
addEventListener('scroll', () => nav.classList.toggle('sc', scrollY > 10), {passive:true});

/* hero copy */
const H = S.hero;
$('#hkick').textContent = H.kick; $('#hlead').textContent = H.lead; $('#hlive').textContent = H.live;
const h1 = $('#h1'); h1.textContent = H.h1;
h1.innerHTML = H.h1.split(' ').map((w,i) => `<span class="w" style="transition-delay:${i*70}ms">${w.replace(/</g,'&lt;')}</span>`).join(' ');
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('ready')));

/* reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.15, rootMargin:'0px 0px -40px 0px'});
const watch = () => $$('.rv:not(.in),.s3:not(.in)').forEach((el,i) => { el.style.transitionDelay = (el.classList.contains('s3') || el.parentElement.classList.contains('plans') || el.closest('.trust')) ? (i%4)*90+'ms' : ''; io.observe(el); });

/* hero live card */
const stepsEl = $('#steps'), prog = $('#hprog');
stepsEl.innerHTML = H.steps.map(x => `<div class="st"><small>${x[0]}</small><b>${x[1]}</b><em>${x[2]}</em></div>`).join('');
const steps = $$('#steps .st');
let p = 0;
const setP = n => {
  p = n;
  steps.forEach((st,i) => { st.classList.toggle('on', i === n); st.classList.toggle('dn', i < n); });
  if (!RM) { prog.classList.remove('run'); void prog.offsetWidth; prog.classList.add('run'); }
};
setP(0);
if (!RM) setInterval(() => setP((p+1)%H.steps.length), 2600);

/* hero video: muted, looping, inline autoplay. No click needed.
   Poster shows first; the video fades in once it actually plays.
   Not loaded at all with reduced motion or data saver. */
const hv = $('.hv'), vid = $('#hvid'), snd = $('#hsnd');
hv.style.backgroundImage = `url("${H.poster}")`;
if (RM || SAVE_DATA || !H.video) {
  vid.remove(); snd.hidden = true;
} else {
  hv.classList.add('kb');
  vid.muted = true; vid.defaultMuted = true; vid.playsInline = true; vid.loop = true; vid.autoplay = true;
  vid.poster = H.poster;
  let wantPlay = true, started = false;
  const label = () => { const on = !vid.paused; snd.textContent = on ? 'Pause' : 'Lecture'; snd.setAttribute('aria-label', on ? 'Mettre la vidéo en pause' : 'Lancer la vidéo'); };
  const tryPlay = () => { if (!wantPlay || !vid.paused) return; vid.muted = true; const pr = vid.play(); if (pr && pr.catch) pr.catch(() => {}); };
  vid.addEventListener('playing', () => { if (!started) { started = true; vid.classList.add('on'); hv.classList.remove('kb'); } label(); });
  vid.addEventListener('pause', label);
  vid.addEventListener('canplay', tryPlay);
  vid.addEventListener('error', () => { snd.hidden = true; });
  vid.src = H.video;
  tryPlay(); label();
  /* Low-power modes can refuse the first play(): retry when the tab returns or on the first interaction. */
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tryPlay(); });
  ['pointerdown','touchstart','keydown','scroll'].forEach(ev => addEventListener(ev, tryPlay, {passive:true, once:true}));
  snd.addEventListener('click', () => { if (vid.paused) { wantPlay = true; tryPlay(); } else { wantPlay = false; vid.pause(); } });
  /* pause while the hero is off screen */
  new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) vid.pause(); else tryPlay(); })).observe($('#hero'));
}

/* Demandez à TBOS */
const QA = S.ask || [];
const fmt = n => n.toLocaleString('fr-FR').replace(/ | /g,' ');
if (!QA.length) { const s = $('#ia'); if (s) s.remove(); $$('a[href="#ia"]').forEach(a => a.remove()); }
else {
  const qs = $('#qs'), typed = $('#typed'), ans = $('#ans');
  qs.innerHTML = QA.map((x,i) => `<button type="button" data-i="${i}">${x.q}</button>`).join('');
  const btns = $$('#qs button');
  let qi = 0, tmr = [], auto;
  const show = i => {
    tmr.forEach(clearTimeout); tmr = [];
    qi = i; btns.forEach((b,k) => b.classList.toggle('on', k === i));
    const x = QA[i], max = Math.max(...x.rows.map(r => r[1]));
    ans.classList.remove('in'); typed.textContent = '';
    const done = () => {
      ans.innerHTML = `<p>${x.a}</p><div class="chart">${x.rows.map(r => `<div class="row${r[2]?' hi':''}"><span>${r[0]}</span><div class="tr"><div class="fi" data-w="${r[1]/max*100}"></div></div><span class="v">${fmt(r[1])}${x.unit}</span></div>`).join('')}</div><div class="src">${x.src.map(s => `<span>${s}</span>`).join('')}</div>`;
      ans.classList.add('in');
      tmr.push(setTimeout(() => ans.querySelectorAll('.fi').forEach(f => f.style.width = f.dataset.w + '%'), 120));
    };
    if (RM) { typed.textContent = x.q; done(); return; }
    [...x.q].forEach((c,k) => tmr.push(setTimeout(() => { typed.textContent += c; }, 28*k)));
    tmr.push(setTimeout(done, 28*x.q.length + 350));
  };
  btns.forEach(b => b.addEventListener('click', () => { clearInterval(auto); show(+b.dataset.i); }));
  new IntersectionObserver((es,o) => { if (es[0].isIntersecting) { show(0); if (!RM) auto = setInterval(() => show((qi+1)%QA.length), 7500); o.disconnect(); } }, {threshold:.35}).observe($('.term'));
}

/* product tour */
if (S.tour) { $('#teye').textContent = S.tour.eye; $('#th2').textContent = S.tour.h2; $('#tsub').textContent = S.tour.sub; }
const CH = S.chapters;
const chaps = $('#chaps'), screen = $('#screen');
chaps.innerHTML = CH.map((c,i) => `<article class="chap" data-i="${i}">${c.photo ? `<figure class="shot"><img src="${c.photo}" alt="${c.alt}" loading="lazy" decoding="async"></figure>` : ''}<p class="n">${c.t}</p><h3>${c.h}</h3><p>${c.p}</p><ul>${c.l.map(x=>`<li>${x}</li>`).join('')}</ul><div class="mob"><div class="screen"><div class="pane" data-i="${i}" style="--bg:url(&quot;${c.photo}&quot;)">${c.pane}</div></div></div></article>`).join('');
screen.innerHTML = CH.map((c,i) => `<div class="pane" data-i="${i}" style="--bg:url(&quot;${c.photo}&quot;)">${c.pane}</div>`).join('');

const play = pane => {
  pane.querySelectorAll('[data-c]').forEach(b => {
    const end = +b.dataset.c, u = b.dataset.u || '';
    if (RM) { b.textContent = fmt(end)+u; return; }
    const t0 = performance.now(), d = 1100;
    const tick = t => { const k = Math.min(1,(t-t0)/d), e = 1-Math.pow(1-k,3); b.textContent = fmt(Math.round(end*e))+u; if (k<1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
  pane.querySelectorAll('.lvl,.cash i').forEach(x => x.style.height = x.dataset.h + '%');
  pane.querySelectorAll('.bub').forEach(x => x.classList.add('in'));
};
const reset = pane => {
  pane.querySelectorAll('.lvl,.cash i').forEach(x => x.style.height = '0');
  pane.querySelectorAll('.bub').forEach(x => x.classList.remove('in'));
};
let cur = -1;
const act = i => {
  if (i === cur) return; cur = i;
  $$('#chaps .chap').forEach((c,k) => c.classList.toggle('on', k === i));
  $$('#screen .pane').forEach((pn,k) => { const on = k === i; pn.classList.toggle('on', on); on ? play(pn) : reset(pn); });
};
const cio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) act(+e.target.dataset.i); }), {rootMargin:'-45% 0px -45% 0px'});
$$('#chaps .chap').forEach(c => cio.observe(c));
const mio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const pn = e.target; pn.classList.add('on'); play(pn); mio.unobserve(pn); } }), {threshold:.3});
$$('.mob .pane').forEach(pn => mio.observe(pn));
act(0);

/* FAQ */
$('#faq').innerHTML = (S.faq || []).map(f => `<details class="rv"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');

/* callback form: opens WhatsApp to the sales line with the request filled in. */
$('#rappel').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, g = k => (f.elements[k].value || '').trim();
  if (!g('n') || !g('t')) { (g('n') ? f.elements.t : f.elements.n).focus(); f.classList.add('err'); return; }
  f.classList.remove('err');
  const msg = ['Bonjour, je souhaite être rappelé au sujet de TBOS.',
    'Nom : ' + g('n'), 'Téléphone : ' + g('t'),
    g('s') && 'Société : ' + g('s'), g('v') && 'Ville : ' + g('v')].filter(Boolean).join('\n');
  window.open('https://wa.me/' + SALES_WHATSAPP + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  $('#ok').classList.add('in');
});

watch();
})();
