/* TBOS homepage: shared layout, motion and wiring.
   Nothing sector-specific lives here: it all comes from sectors/<id>.js.
   The edition is picked from ?secteur=<id>, then <html data-sector>, then "beton".
   The default edition's content is also written into index.html (tools/prerender.py) so crawlers,
   link previews and no-JS visitors see it; this script then only wires the motion. */
(() => {
const DOC = document.documentElement;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CONN = navigator.connection || {};
const SAVE_DATA = !!CONN.saveData || /(^|-)2g|3g/.test(CONN.effectiveType || '');
const FINE = matchMedia('(pointer: fine)').matches;
const PRERENDER = new URLSearchParams(location.search).has('prerender');
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const later = (fn, ms) => setTimeout(fn, ms);

/* Interface strings that live in code, per page language (<html lang>). Page copy lives in the HTML and sectors/<id>[.<lang>].js. */
const LANG = (DOC.lang || 'fr').slice(0, 2);
const UI = {
  fr: { num: 'fr-FR', play: 'Lecture', pause: 'Pause', pauseL: 'Mettre en pause la vidéo et les animations', playL: 'Relancer la vidéo et les animations',
        hi: 'Bonjour, je souhaite être rappelé au sujet de TBOS.', hiFond: 'Bonjour, je souhaite réserver une place Centrale Fondatrice TBOS.',
        n: 'Nom', t: 'Téléphone', s: 'Société', v: 'Ville',
        blocked: u => `Votre navigateur a bloqué WhatsApp. <a href="${u}" target="_blank" rel="noopener">Ouvrir WhatsApp avec votre demande</a>, puis envoyez le message.`,
        sent: 'Merci ! WhatsApp s\'ouvre avec votre demande : envoyez le message et l\'équipe vous rappelle sous 24 h ouvrées.', tenant: 'Centrale démo',
        mailSent: 'Merci ! Votre messagerie s\'ouvre avec votre demande pour contact@tbos.pro : envoyez le message et l\'équipe vous rappelle sous 24 h ouvrées.' },
  en: { num: 'en-US', play: 'Play', pause: 'Pause', pauseL: 'Pause the video and animations', playL: 'Play the video and animations',
        hi: 'Hello, I would like a call back about TBOS.', hiFond: 'Hello, I would like to reserve a TBOS Founding Plant place.',
        n: 'Name', t: 'Phone', s: 'Company', v: 'City',
        blocked: u => `Your browser blocked WhatsApp. <a href="${u}" target="_blank" rel="noopener">Open WhatsApp with your request</a>, then send the message.`,
        sent: 'Thank you! WhatsApp is opening with your request: send the message and the team will call you back within one working day.', tenant: 'Demo plant',
        mailSent: 'Thank you! Your email app is opening with your request to contact@tbos.pro: send it and the team will call you back within one working day.' },
  ar: { num: 'fr-FR', play: 'تشغيل', pause: 'إيقاف', pauseL: 'إيقاف الفيديو والحركات مؤقتًا', playL: 'تشغيل الفيديو والحركات',
        hi: 'السلام عليكم، أود أن تتصلوا بي بخصوص TBOS.', hiFond: 'السلام عليكم، أود حجز مكان ضمن المحطات المؤسِّسة لـ TBOS.',
        n: 'الاسم', t: 'الهاتف', s: 'الشركة', v: 'المدينة',
        blocked: u => `منع متصفحك فتح واتساب. <a href="${u}" target="_blank" rel="noopener">افتح واتساب مع طلبك</a>، ثم أرسل الرسالة.`,
        sent: 'شكرًا! يُفتح واتساب مع طلبك: أرسل الرسالة وسيتصل بك الفريق خلال يوم عمل.', tenant: 'محطة تجريبية',
        mailSent: 'شكرًا! يُفتح بريدك الإلكتروني مع طلبك إلى contact@tbos.pro: أرسل الرسالة وسيتصل بك الفريق خلال يوم عمل.' }
};
const T = UI[LANG] || UI.fr;

/* Where the app lives, and the sales line. Shared by every sector. */
const APP = 'https://app.tbos.pro';
// 18/12 (Max): the old line belonged to another business; no TBOS phone yet. Set wa/tel/label once the TBOS line exists.
const PHONE = { wa: '', tel: '', label: '' };
const LINKS = { demo: APP + '/demo', login: APP + '/auth', signup: APP + '/signup' };
$$('[data-link]').forEach(a => { const u = LINKS[a.dataset.link]; if (u) a.href = u; });
$$('a.tel').forEach(a => { if (!PHONE.tel) { a.remove(); return; } a.href = 'tel:' + PHONE.tel; if (/\d/.test(a.textContent)) a.textContent = PHONE.label; });

const ALL = window.TBOS_SECTORS || {};
const want = new URLSearchParams(location.search).get('secteur') || DOC.dataset.sector || 'beton';
const ID = ALL[want] ? want : 'beton';
const S = ALL[ID];
if (!S) { console.error('TBOS: no sector config loaded'); DOC.classList.remove('js'); return; }
/* Content already in the HTML for this sector? Then don't rebuild it. */
const PRE = !PRERENDER && DOC.dataset.pre === ID;
DOC.dataset.sector = ID;

const esc = t => String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const fmt = n => { const t = n.toLocaleString(T.num); return LANG === 'ar' ? t.replace(/[\u00a0]/g,'\u202f') : t.replace(/[\u202f\u00a0]/g,' '); };

/* SEO per sector */
if (S.seo) {
  document.title = S.seo.title;
  const set = (id, v) => { const m = document.getElementById(id); if (m && v) m.setAttribute('content', v); };
  set('mdesc', S.seo.description); set('ogt', S.seo.title); set('ogd', S.hero.lead);
}

/* ---------- builders (also used by tools/prerender.py) ---------- */
const H = S.hero, CH = S.chapters || [], QA = S.ask || [];
const pic = (base, alt, sizes, eager) => `<img src="${base}-1024.webp" srcset="${base}-640.webp 640w, ${base}-1024.webp 1024w" sizes="${sizes}" width="1024" height="576" alt="${esc(alt)}"${eager ? '' : ' loading="lazy"'} decoding="async">`;
const B = {
  steps: () => H.steps.map(x => `<div class="st"><small>${x[0]}</small><b>${x[1]}</b><em>${x[2]}</em></div>`).join(''),
  qs: () => QA.map((x,i) => `<button type="button" data-i="${i}">${x.q}</button>`).join(''),
  chaps: () => CH.map((c,i) => `<article class="chap" data-i="${i}">${c.photo ? `<figure class="shot">${pic(c.photo, c.alt, '(max-width:980px) 92vw, 460px')}</figure>` : ''}<p class="n">${String(i+1).padStart(2,'0')} · ${c.t}</p><h3>${c.h}</h3><p>${c.p}</p><ul>${c.l.map(x=>`<li>${x}</li>`).join('')}</ul><div class="mob" aria-hidden="true"><div class="screen"><div class="pane" data-i="${i}">${c.pane}</div></div></div></article>`).join(''),
  rail: () => CH.map((c,i) => `<button type="button" data-i="${i}" tabindex="-1"><i></i><span>${c.r || c.t}</span></button>`).join(''),
  screen: () => `<div class="chrome"><span class="dots"><i></i><i></i><i></i></span><b>TBOS</b><span class="tn">${esc(S.tenant || T.tenant)}</span></div><div class="side">${CH.map(() => '<i></i>').join('')}</div>` + CH.map((c,i) => `<div class="pane" data-i="${i}">${c.pane}</div>`).join(''),
  faq: () => (S.faq || []).map(f => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')
};
if (!PRE) {
  $('#hkick').textContent = H.kick; $('#hlead').textContent = H.lead; $('#hlive').textContent = H.live; $('#h1').textContent = H.h1;
  if (S.tour) { $('#teye').textContent = S.tour.eye; $('#th2').textContent = S.tour.h2; $('#tsub').textContent = S.tour.sub; }
  Object.keys(B).forEach(k => { const el = document.getElementById(k); if (el) el.innerHTML = B[k](); });
}
if (!QA.length) { const s = $('#ia'); if (s) s.remove(); $$('a[href="#ia"]').forEach(a => a.remove()); }
if (PRERENDER) { DOC.classList.remove('js'); window.__TBOS_PRE = true; return; }

/* poster fades in once decoded, so it never pops */
const poster = $('.hv img');
if (poster) { const ld = () => poster.classList.add('ld'); poster.complete && poster.naturalWidth ? ld() : (poster.addEventListener('load', ld), poster.addEventListener('error', ld)); }

/* ---------- word masks for the headline and section titles ---------- */
const split = (el, step) => {
  if (!el || el.dataset.split) return; el.dataset.split = 1;
  const text = el.textContent.trim(); el.setAttribute('aria-label', text);
  /* the hero headline keeps one sentence per line; titles keep their natural wrap */
  const parts = (el.id === 'h1' || el.dataset.lines) ? text.split(/(?<=[.!?])\s+/) : [text];
  let i = 0;
  el.innerHTML = parts.map(pt => `<span class="s" aria-hidden="true">` + pt.split(/\s+/).map(w => `<span class="w"><span style="transition-delay:${(i++)*step}ms">${esc(w)}</span></span>`).join(' ') + `</span>`).join(' ');
};
split($('#h1'), 80);
$$('.h2.rv').forEach(h => split(h, 45));

/* page is ready once fonts are in (max 700 ms), so the headline doesn't reflow mid-animation */
const go = () => { if (!DOC.classList.contains('ready')) { DOC.classList.add('ready'); document.body.classList.add('ready'); startHero(); } };
(document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise(r => later(r, 700))]) : Promise.resolve()).then(() => requestAnimationFrame(() => requestAnimationFrame(go)));

/* ---------- nav: border, scroll progress, current section ---------- */
const nav = $('#nav'), bar = $('#spb');
const onScroll = () => {
  nav.classList.toggle('sc', scrollY > 10);
  if (RM || !CSS.supports('animation-timeline: scroll()')) { const h = DOC.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; }
};
addEventListener('scroll', onScroll, {passive:true}); onScroll();
const navLinks = $$('.links a');
const sio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('cur', a.getAttribute('href') === '#' + e.target.id)); }), {rootMargin:'-45% 0px -50% 0px'});
navLinks.forEach(a => { const t = $(a.getAttribute('href')); if (t) sio.observe(t); });

/* ---------- reveals ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.14, rootMargin:'0px 0px -40px 0px'});
const watch = () => $$('.rv:not(.in)').forEach(el => {
  const p = el.parentElement;
  if (p && (p.classList.contains('three') || p.classList.contains('plans') || p.closest('.trust'))) el.style.transitionDelay = ([...p.children].indexOf(el) % 4) * 90 + 'ms';
  io.observe(el);
});

/* ---------- hero: one delivery, BL to payment, played once ---------- */
const stepsEl = $('#steps'), prog = $('#hprog'), rep = $('#hrep'), cta = $('#hcta');
const steps = $$('#steps .st');
const ems = steps.map(st => st.querySelector('em'));
const emTxt = ems.map(e => e.textContent);
let timers = [], running = false, paused = false;
/* before a step runs, its value reads as pending: 0 m³, 0 MAD, ... and 6 360 MAD still owed */
const NUM = /\d[\d ,\u202f]*\d|\d/;
const num = t => +String(t).replace(/[\s,]/g,'');
const owed = (emTxt[1].match(NUM) || ['0'])[0];
const pending = emTxt.map((t,i) => i === emTxt.length - 1 ? t.replace(NUM, owed) : NUM.test(t) ? t.replace(NUM, '0') : '…');
const clear = () => { timers.forEach(clearTimeout); timers = []; };
const count = (el, from, to, unit, d) => {
  const t0 = performance.now();
  const tick = t => { if (!running) return; const k = Math.max(0, Math.min(1, (t - t0) / d)), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(Math.round(from + (to - from) * e)) + unit; if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
};
const finalState = () => {
  clear(); running = false;
  steps.forEach((st,i) => { st.classList.remove('on'); st.classList.add('dn'); ems[i].textContent = emTxt[i]; });
  steps[steps.length-1].classList.add('fin');
  prog.style.transition = 'none'; prog.style.transform = 'scaleX(1)';
  rep.classList.add('in');
};
const runDelivery = () => {
  clear(); running = true; rep.classList.remove('in');
  steps.forEach((st,i) => { st.classList.remove('on','dn','fin'); ems[i].textContent = pending[i]; });
  prog.style.transition = 'none'; prog.style.transform = 'scaleX(0)'; void prog.offsetWidth;
  const STEP = 900, n = steps.length;
  prog.style.transition = `transform ${STEP * n}ms linear`; prog.style.transform = 'scaleX(1)';
  steps.forEach((st,i) => {
    timers.push(later(() => {
      if (i) { steps[i-1].classList.remove('on'); steps[i-1].classList.add('dn'); }
      st.classList.add('on');
      const m = emTxt[i].match(/^(\d[\d ,\u202f]*\d|\d)(\s.*)$/);
      if (m) { const v = num(m[1]); i === n - 1 ? count(ems[i], num(owed), v, m[2], 700) : count(ems[i], 0, v, m[2], 700); }
      else ems[i].textContent = emTxt[i];
    }, i * STEP));
  });
  timers.push(later(() => {
    steps[n-1].classList.remove('on'); steps[n-1].classList.add('dn','fin');
    running = false; rep.classList.add('in');
    if (cta) { cta.classList.add('shine'); later(() => cta.classList.remove('shine'), 1200); }
  }, n * STEP));
};
rep.addEventListener('click', () => { paused = false; DOC.classList.remove('still'); runDelivery(); });
function startHero() {
  if (RM) { finalState(); rep.hidden = true; return; }
  if (!running) steps.forEach((st,i) => { ems[i].textContent = pending[i]; });
  /* on phones the card sits below the fold: play it when it is actually seen */
  if (innerWidth <= 980) new IntersectionObserver((es,o) => { if (es[0].isIntersecting) { o.disconnect(); if (!paused) runDelivery(); } }, {threshold:.6}).observe($('#stage'));
  else timers.push(later(runDelivery, 1100));
}

/* ---------- hero video: muted, looping, inline autoplay. No click needed. ----------
   The poster (first frame) paints first; the video loads after the page, picked for the screen,
   and fades in once it truly plays. Skipped for reduced motion, data saver and slow networks. */
const vid = $('#hvid'), snd = $('#hsnd');
const pickVideo = v => {
  if (!v) return null; if (typeof v === 'string') return v;
  const w = innerWidth, dpr = devicePixelRatio || 1;
  if (w <= 760 && innerHeight > w) return v.portrait || v.std;
  return (w >= 1280 || w * dpr >= 2200) && v.wide ? v.wide : (v.std || v.wide);
};
const setSnd = playing => { snd.textContent = playing ? T.pause : T.play; snd.setAttribute('aria-pressed', String(!playing)); snd.setAttribute('aria-label', playing ? T.pauseL : T.playL); };
let wantPlay = true;
if (RM || SAVE_DATA || !H.video) {
  vid.remove();
  snd.hidden = RM;            // with data saver the button still pauses the animations
  if (!RM) snd.addEventListener('click', () => { const on = DOC.classList.toggle('still'); paused = on; if (on) finalState(); setSnd(!on); });
  setSnd(!RM); snd.classList.add('in');
} else {
  vid.muted = true; vid.defaultMuted = true; vid.playsInline = true; vid.loop = true;
  const tryPlay = () => { if (!wantPlay || !vid.src || !vid.paused) return; vid.muted = true; const pr = vid.play(); if (pr && pr.catch) pr.catch(() => {}); };
  vid.addEventListener('playing', () => { vid.classList.add('on'); snd.classList.add('in'); setSnd(true); });
  vid.addEventListener('pause', () => setSnd(false));
  vid.addEventListener('canplay', tryPlay);
  vid.addEventListener('error', () => { vid.remove(); });
  const load = () => { vid.preload = 'auto'; vid.src = pickVideo(H.video); vid.autoplay = true; tryPlay(); };
  const idle = window.requestIdleCallback || (f => later(f, 300));
  if (document.readyState === 'complete') idle(load, {timeout:1200}); else addEventListener('load', () => idle(load, {timeout:1200}));
  /* Low-power modes can refuse the first play(): retry when the tab returns or on the first interaction. */
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tryPlay(); });
  ['pointerdown','touchstart','keydown','scroll'].forEach(ev => addEventListener(ev, tryPlay, {passive:true, once:true}));
  snd.addEventListener('click', () => {
    if (wantPlay) { wantPlay = false; paused = true; vid.pause(); DOC.classList.add('still'); finalState(); setSnd(false); }
    else { wantPlay = true; paused = false; DOC.classList.remove('still'); tryPlay(); setSnd(true); }
  });
  new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) vid.pause(); else tryPlay(); })).observe($('#hero'));
  setSnd(true);
}

/* ---------- mobile dock: only once the hero is behind you ---------- */
/* hidden over the hero and over the final form, which has the same buttons */
const dock = $('#dock'), dockOff = new Set(['hero']);
const dio = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? dockOff.add(e.target.id) : dockOff.delete(e.target.id)); dock.classList.toggle('show', dockOff.size === 0); }, {threshold:.08});
dio.observe($('#hero')); dio.observe($('#demo'));

/* ---------- Demandez à TBOS ---------- */
if (QA.length) {
  const typed = $('#typed'), ans = $('#ans'), think = $('#think'), status = $('#ask-status');
  const btns = $$('#qs button');
  const auto = !RM && innerWidth > 980, term = $('.term');
  let qi = 0, tmr = [], cycle = null, seen = 0, inView = false, held = false;
  term.addEventListener('pointerenter', () => held = true); term.addEventListener('pointerleave', () => held = false);
  $('#ia').addEventListener('focusin', () => held = true); $('#ia').addEventListener('focusout', () => held = false);
  const show = (i, user) => {
    tmr.forEach(clearTimeout); tmr = [];
    qi = i; btns.forEach((b,k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', String(k === i)); });
    const x = QA[i], max = x.unit.trim() === '%' ? 100 : Math.max(...x.rows.map(r => r[1]));
    think.classList.remove('in'); typed.textContent = '';
    const had = ans.classList.contains('in');
    ans.classList.remove('in'); if (had && !RM) ans.classList.add('out');
    if (had && !RM) tmr.push(later(() => { ans.classList.remove('out'); ans.innerHTML = ''; }, 200)); else { ans.classList.remove('out'); ans.innerHTML = ''; }
    const done = () => {
      think.classList.remove('in');
      ans.innerHTML = `<p>${x.a}</p><div class="chart">${x.rows.map(r => `<div class="row${r[2]?' hi':''}"><span>${r[0]}</span><div class="tr"><div class="fi" data-w="${r[1]/max}"></div></div><span class="v">${fmt(r[1])}${x.unit}</span></div>`).join('')}</div><div class="src">${x.src.map(s => `<span>${s}</span>`).join('')}</div>`;
      ans.classList.add('in');
      tmr.push(later(() => ans.querySelectorAll('.fi').forEach((f,k) => { f.style.transitionDelay = k*70+'ms'; f.style.transform = `scaleX(${f.dataset.w})`; }), 120));
      if (user) status.textContent = x.q + ' ' + ans.querySelector('p').textContent;
    };
    if (RM) { typed.textContent = x.q; done(); return; }
    if (paused) { typed.textContent = x.q; tmr.push(later(done, 220)); return; }
    const T0 = had ? 220 : 0;
    [...x.q].forEach((c,k) => tmr.push(later(() => { typed.textContent += c; }, T0 + 22*k)));
    tmr.push(later(() => think.classList.add('in'), T0 + 22*x.q.length + 80));
    tmr.push(later(done, T0 + 22*x.q.length + 580));
  };
  btns.forEach(b => b.addEventListener('click', () => { clearInterval(cycle); show(+b.dataset.i, true); }));
  let started = false;
  const mobile = innerWidth <= 980;
  new IntersectionObserver(es => { inView = es[0].isIntersecting; if (inView && !started) {
    started = true; show(0);
    /* plays each example once, only while on screen and not being read or hovered, then stops */
    if (auto) cycle = setInterval(() => { if (!inView || held || paused) return; if (++seen >= QA.length) { clearInterval(cycle); return; } show((qi+1) % QA.length); }, 7000);
  } }, {threshold: mobile ? .6 : .35, rootMargin: mobile ? '0px 0px -96px 0px' : '0px'}).observe(term);
}

/* ---------- product tour ---------- */
const play = pane => {
  pane.querySelectorAll('[data-c]').forEach(b => {
    const end = +b.dataset.c, u = b.dataset.u || '';
    if (RM) { b.textContent = fmt(end)+u; return; }
    const t0 = performance.now(), d = 1100;
    const tick = t => { const k = Math.min(1,(t-t0)/d), e = 1-Math.pow(1-k,3); b.textContent = fmt(Math.round(end*e))+u; if (k<1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
  pane.querySelectorAll('.lvl,.cash i').forEach((x,k) => { x.style.transitionDelay = (x.matches('.cash i') ? k*45 : k*90) + 'ms'; x.style.transform = `scaleY(${x.dataset.h/100})`; });
  pane.querySelectorAll('.bub').forEach(x => x.classList.add('in'));
};
const reset = pane => {
  pane.querySelectorAll('.lvl,.cash i').forEach(x => { x.style.transitionDelay = '0ms'; x.style.transform = 'scaleY(0)'; });
  pane.querySelectorAll('.bub').forEach(x => x.classList.remove('in'));
};
const chapEls = $$('#chaps .chap'), railBtns = $$('#rail button'), panes = $$('#screen .pane');
let cur = -1;
const act = i => {
  if (i === cur) return; cur = i;
  chapEls.forEach((c,k) => c.classList.toggle('on', k === i));
  railBtns.forEach((b,k) => { b.classList.toggle('on', k === i); b.classList.toggle('dn', k < i); });
  $$('#screen .side i').forEach((d,k) => d.classList.toggle('on', k === i));
  panes.forEach((pn,k) => { const on = k === i; pn.classList.toggle('on', on); on ? play(pn) : reset(pn); });
};
railBtns.forEach(b => b.addEventListener('click', () => chapEls[+b.dataset.i].scrollIntoView({behavior: RM ? 'auto' : 'smooth', block:'center'})));
const cio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) act(+e.target.dataset.i); }), {rootMargin:'-45% 0px -45% 0px'});
chapEls.forEach(c => cio.observe(c));
const mio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const pn = e.target; pn.classList.add('on'); play(pn); mio.unobserve(pn); } }), {threshold:.3});
$$('.mob .pane').forEach(pn => mio.observe(pn));
act(0);

/* ---------- founder card: the gold light follows the cursor ---------- */
const fond = $('#fond');
const glow = $('#glow');
if (fond && glow) {
  const home = () => { const r = fond.getBoundingClientRect(); return [r.width * .82, r.height * .12]; };
  let [x, y] = home(), [tx, ty] = [x, y], raf = 0;
  const draw = () => { x += (tx - x) * .12; y += (ty - y) * .12; glow.style.transform = `translate3d(${x}px,${y}px,0)`; raf = (Math.abs(tx - x) + Math.abs(ty - y) > .5) ? requestAnimationFrame(draw) : 0; };
  const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
  glow.style.transform = `translate3d(${x}px,${y}px,0)`;
  if (FINE && !RM) {
    fond.addEventListener('pointermove', e => { const r = fond.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; kick(); });
    fond.addEventListener('pointerleave', () => { [tx, ty] = home(); kick(); });
  }
  addEventListener('resize', () => { [tx, ty] = home(); x = tx; y = ty; glow.style.transform = `translate3d(${x}px,${y}px,0)`; });
}

/* ---------- setup steps: 1 fills, the link draws, then 2, then 3 ---------- */
const three = $('.three'), s3 = $$('.three .s3');
if (three) {
  if (RM) three.classList.add('no-seq');
  else new IntersectionObserver((es,o) => { if (!es[0].isIntersecting) return; o.disconnect();
    s3.forEach((c,i) => { later(() => c.classList.add('lit'), 300 + i * 700); if (i < s3.length - 1) later(() => c.classList.add('link'), 300 + i * 700 + 450); });
  }, {threshold:.5}).observe(three);
}

/* ---------- callback form: opens WhatsApp to the sales line with the request filled in ---------- */
let intent = 'call';
$$('[data-msg="fond"]').forEach(a => a.addEventListener('click', () => { intent = 'fond'; }));
const form = $('#rappel'), ok = $('#ok');
const fields = { n: [form.elements.n, $('#e-n'), v => v.length > 1], t: [form.elements.t, $('#e-t'), v => (v.match(/\d/g) || []).length >= 8] };
Object.values(fields).forEach(([inp, msg, test]) => inp.addEventListener('input', () => { if (test(inp.value.trim())) { inp.removeAttribute('aria-invalid'); msg.hidden = true; } }));
form.addEventListener('submit', e => {
  e.preventDefault();
  const g = k => (form.elements[k].value || '').trim();
  let first = null;
  Object.values(fields).forEach(([inp, msg, test]) => { const bad = !test(inp.value.trim()); bad ? inp.setAttribute('aria-invalid','true') : inp.removeAttribute('aria-invalid'); msg.hidden = !bad; if (bad && !first) first = inp; });
  if (first) { first.focus(); ok.textContent = ''; return; }
  const sep = LANG === 'fr' ? ' : ' : ': ';
  const msg = [intent === 'fond' ? T.hiFond : T.hi,
    T.n + sep + g('n'), T.t + sep + g('t'),
    g('s') && T.s + sep + g('s'), g('v') && T.v + sep + g('v')].filter(Boolean).join('\n');
  if (!PHONE.wa) { // no TBOS WhatsApp yet: the request goes by email to contact@tbos.pro
    location.href = 'mailto:contact@tbos.pro?subject=' + encodeURIComponent(T.hi) + '&body=' + encodeURIComponent(msg);
    ok.textContent = T.mailSent; return;
  }
  const url = 'https://wa.me/' + PHONE.wa + '?text=' + encodeURIComponent(msg);
  const w = window.open(url, '_blank'); if (w) w.opener = null;
  ok.innerHTML = w === null ? T.blocked(url) : T.sent;
});

watch();
})();
