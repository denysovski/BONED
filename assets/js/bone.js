// BONE interactions: GSAP + ScrollTrigger + Flip, Lenis smooth scroll. Every effect has a still version
// for reduced motion, touch and small screens. Real text stays in the DOM.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const html = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const wide = () => innerWidth > 860;
  const sound = (n) => window.BoneSound && BoneSound.play(n);
  const { gsap, ScrollTrigger, Flip } = window;
  if (!gsap) return;
  gsap.registerPlugin(ScrollTrigger, Flip);
  gsap.defaults({ ease: 'expo.out', duration: 1 });

  /* ---------- smooth scroll ---------- */
  let lenis = null; window.__bone = {};
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: .1, smoothWheel: true }); window.__bone.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollTo = (y) => (lenis ? lenis.scrollTo(y, { duration: 1.2 }) : scrollTo2(y));
  const scrollTo2 = (y) => window.scrollTo({ top: typeof y === 'number' ? y : 0, behavior: reduce ? 'auto' : 'smooth' });
  $$('[data-top]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); scrollTo(0); $('#main').focus?.({ preventScroll: true }); }));
  // Same-page anchors go through Lenis so they glide.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a || a.matches('[data-top], .skip') || a.getAttribute('href') === '#') return;
    const t = $(a.getAttribute('href')); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: -80 }) : t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- toast ---------- */
  const toastEl = $('[data-toast]'); let toastT;
  const toast = (msg) => { if (!toastEl) return; toastEl.textContent = msg; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3200); };
  window.BoneToast = toast;

  /* ---------- pre-order count in the nav ---------- */
  const updateCount = () => { let n = 0; try { n = JSON.parse(localStorage.getItem('bone-reservations') || '[]').length; } catch {} $$('[data-count]').forEach((c) => (c.textContent = n ? String(n) : '')); };
  updateCount(); window.BoneCount = updateCount;

  /* ---------- preloader: once per visit ---------- */
  const loader = $('[data-loader]');
  let firstRun = Promise.resolve();
  if (loader) {
    let seen = false; try { seen = sessionStorage.getItem('bone-seen') === '1'; sessionStorage.setItem('bone-seen', '1'); } catch {}
    if (seen || reduce) loader.remove();
    else {
      lenis?.stop();
      const q = (x) => $(x, loader), m = q('.l-mark'), eye = q('.mark-eye'), scan = q('.l-scan');
      gsap.set(m, { clipPath: 'inset(100% 0 0 0)' });
      firstRun = new Promise((done) => {
        gsap.timeline({ defaults: { ease: 'expo.inOut' }, onComplete: () => { loader.remove(); lenis?.start(); done(); } })
          .to([q('.l-x'), q('.l-y')], { scale: 1, duration: .9, stagger: .1 })
          .to(m, { clipPath: 'inset(0% 0 0 0)', duration: .8 }, .35)
          .from(q('.mark'), { scale: .7, duration: 1 }, .35)
          .fromTo(scan, { top: '0%', opacity: 1 }, { top: '100%', duration: .7, ease: 'power2.inOut' }, .9)
          .set(scan, { opacity: 0 })
          .fromTo(eye, { x: -16 }, { x: 0, duration: .6, ease: 'power3.out' }, 1.1)
          .to(q('.bar i'), { scaleX: 1, duration: 1.5, ease: 'power2.inOut' }, .2)
          .from([q('.l-left'), q('.l-right')], { opacity: 0, y: 8, duration: .6, ease: 'power2.out', stagger: .08 }, .4)
          .to([q('.l-x'), q('.l-y'), q('.meta.l-left'), q('.meta.l-right'), q('.bar')], { opacity: 0, duration: .3, ease: 'none' }, 1.9)
          .to(m, { scale: .6, opacity: 0, duration: .5, ease: 'power3.in' }, 1.9)
          .to(q('.l-top'), { yPercent: -100, duration: .9 }, 2.05)
          .to(q('.l-bot'), { yPercent: 100, duration: .9 }, 2.05);
      });
    }
  }

  /* ---------- page transition: columns rise over the old page, fall away on the new one ---------- */
  const makeCover = () => { const c = document.createElement('div'); c.className = 'cover'; c.setAttribute('aria-hidden', 'true'); c.replaceChildren(...Array.from({ length: innerWidth < 640 ? 3 : 5 }, () => document.createElement('i'))); document.body.append(c); return c; };
  let arrived = false;
  try { arrived = sessionStorage.getItem('bone-pt') === '1'; sessionStorage.removeItem('bone-pt'); } catch {}
  if (arrived && !reduce) {
    const c = makeCover(); gsap.set(c.children, { yPercent: 0 });
    gsap.to(c.children, { yPercent: -100, duration: .75, ease: 'expo.inOut', stagger: .05, delay: .05, onComplete: () => c.remove() });
  }
  if (!reduce) document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || (url.pathname === location.pathname && (url.hash || url.search === location.search))) return;
    e.preventDefault(); closeMenu(false);
    const c = makeCover();
    gsap.fromTo(c.children, { yPercent: 100 }, { yPercent: 0, duration: .55, ease: 'expo.inOut', stagger: .05, onComplete: () => { try { sessionStorage.setItem('bone-pt', '1'); } catch {} location.href = url.href; } });
  });
  addEventListener('pageshow', (e) => { if (e.persisted) $$('.cover').forEach((c) => c.remove()); });

  /* ---------- navigation: dock, hide on the way down, colour from the section under it ---------- */
  const nav = $('[data-nav]');
  if (nav) {
    let lastY = scrollY;
    const onScroll = () => {
      const y = scrollY; nav.classList.toggle('is-docked', y > 80);
      if (!menu?.classList.contains('is-open')) nav.classList.toggle('is-hidden', y > lastY && y > 400 && !nav.contains(document.activeElement));
      lastY = y;
    };
    (lenis ? lenis.on.bind(lenis, 'scroll') : (f) => addEventListener('scroll', f, { passive: true }))(onScroll);
    nav.addEventListener('focusin', () => nav.classList.remove('is-hidden'));
    const setTheme = (t) => { html.classList.toggle('nav-light', t === 'light'); html.classList.toggle('nav-red', t === 'red'); };
    $$('[data-theme]').filter((s) => !s.closest('.menu, dialog') && s.tagName !== 'FOOTER').forEach((s) => ScrollTrigger.create({
      trigger: s, start: 'top 40px', end: 'bottom 40px', onToggle: (self) => self.isActive && setTheme(s.dataset.theme),
    }));
    ScrollTrigger.create({ trigger: 'footer', start: 'top 40px', onToggle: (self) => self.isActive && setTheme('dark') });
  }

  /* ---------- menu ---------- */
  const menu = $('#menu'), menuBtn = $('[data-menu-btn]');
  $$('.menu-big li', menu || document).forEach((li, i) => li.firstElementChild.style.setProperty('--i', i));
  let lastFocus = null;
  function openMenu() {
    if (!menu) return; lastFocus = document.activeElement; menu.classList.add('is-open'); menuBtn.setAttribute('aria-expanded', 'true'); menuBtn.firstChild.textContent = 'Close ';
    lenis?.stop(); document.body.style.overflow = 'hidden'; setTimeout(() => $('.menu-big a', menu)?.focus(), 350); html.classList.add('nav-red-open');
  }
  function closeMenu(restore = true) {
    if (!menu?.classList.contains('is-open')) return; menu.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.firstChild.textContent = 'Menu ';
    lenis?.start(); document.body.style.overflow = ''; html.classList.remove('nav-red-open'); if (restore) lastFocus?.focus?.();
  }
  menuBtn?.addEventListener('click', () => (menu.classList.contains('is-open') ? closeMenu() : openMenu()));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
    if (e.key === 'Tab' && menu?.classList.contains('is-open')) { // keep focus inside the menu and its button
      const f = [menuBtn, ...$$('a, button', menu)]; const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- headlines rise line by line ---------- */
  const rise = () => $$('[data-rise]').forEach((h) => {
    const l = $$('.rise-line > span', h); if (!l.length || reduce) return;
    gsap.from(l, { yPercent: 110, duration: 1.2, stagger: .08, scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
  });

  /* ---------- words ink in with scroll ---------- */
  $$('[data-fill]').forEach((el) => {
    if (reduce) return;
    const walk = (node, dim) => [...node.childNodes].flatMap((n) => {
      if (n.nodeType === 3) return n.textContent.split(/(\s+)/).filter(Boolean).map((w) => { if (/^\s+$/.test(w)) return document.createTextNode(w); const s = document.createElement('span'); s.className = 'w' + (dim ? ' w-dim' : ''); s.textContent = w; return s; });
      const c = n.cloneNode(false); c.append(...walk(n, true)); return [c];
    });
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    el.replaceChildren(...walk(el, false));
    gsap.fromTo($$('.w', el), { opacity: .18 }, { opacity: 1, ease: 'none', stagger: .1, scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  });

  /* ---------- hero: depth on pointer, settle on load, drift on scroll ---------- */
  const stage = $('[data-tilt-stage]');
  if (stage && !reduce) {
    const robot = $('[data-depth]', stage), bg = $('.hero-bg img');
    firstRun.then(() => {
      gsap.from(robot, { scale: 1.12, opacity: 0, duration: 1.8 });
      gsap.from(stage, { scale: .96, duration: 1.6 });
      gsap.from('[data-hero-stat] > *', { opacity: 0, y: 12, stagger: .06, delay: .4 });
      rise();
    });
    gsap.to(bg, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to(robot, { yPercent: 10, scale: .94, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    if (fine) {
      const rx = gsap.quickTo(robot, 'rotationY', { duration: 1.2, ease: 'power3' }), ry = gsap.quickTo(robot, 'rotationX', { duration: 1.2, ease: 'power3' });
      const mx = gsap.quickTo(robot, 'x', { duration: 1.2, ease: 'power3' });
      stage.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; rx(x * 10); ry(-y * 6); mx(x * -24); });
      stage.addEventListener('pointerleave', () => { rx(0); ry(0); mx(0); });
    }
  } else firstRun.then(rise);

  /* ---------- zoom through the O of the wordmark ---------- */
  const zoom = $('[data-zoom]');
  if (zoom && !reduce) {
    const word = $('[data-zoom-word]', zoom), under = $('[data-zoom-under]', zoom);
    const origin = () => { const o = $('[data-zoom-o]', word); gsap.set(word, { transformOrigin: `${o.offsetLeft + o.offsetWidth / 2}px ${o.offsetTop + o.offsetHeight * .5}px` }); };
    origin(); document.fonts?.ready.then(origin); addEventListener('resize', origin); // the centre of the O
    gsap.timeline({ scrollTrigger: { trigger: zoom, start: 'top top', end: 'bottom bottom', scrub: true } })
      .to(word, { scale: 60, ease: 'power3.in', duration: 1 })
      .to(under, { opacity: 1, ease: 'none', duration: .3 }, .42)
      .to(word, { opacity: 0, duration: .15 }, .62)
      .from($('img', under), { scale: 1.3, ease: 'none', duration: .58 }, .42);
  }

  /* ---------- robot index: a photo follows the pointer ---------- */
  const card = $('[data-follow-card]');
  if (card && fine && !reduce) {
    const im = $('img', card), xTo = gsap.quickTo(card, 'x', { duration: .6, ease: 'power3' }), yTo = gsap.quickTo(card, 'y', { duration: .6, ease: 'power3' });
    $$('[data-follow]').forEach((a) => {
      a.addEventListener('pointerenter', () => { im.src = a.dataset.follow; gsap.to(card, { opacity: 1, scale: 1, rotation: -3, duration: .5 }); });
      a.addEventListener('pointerleave', () => gsap.to(card, { opacity: 0, scale: .85, rotation: 0, duration: .4 }));
      a.addEventListener('pointermove', (e) => { xTo(e.clientX + 40); yTo(e.clientY); });
    });
  }

  /* ---------- turn: the robot rotates with scroll, callouts arrive around it ---------- */
  const turn = $('[data-turn]');
  if (turn && !reduce) {
    const st = $('[data-turn-stage]', turn), calls = $$('[data-callout]', turn);
    const place = () => calls.forEach((c) => gsap.set(c, { left: '50%', top: '50%', xPercent: +c.dataset.x < 0 ? -100 : 0, x: (+c.dataset.x / 100) * Math.min(innerWidth * .5, 560), y: (+c.dataset.y / 100) * innerHeight }));
    place(); addEventListener('resize', place);
    gsap.timeline({ scrollTrigger: { trigger: turn, start: 'top top', end: 'bottom bottom', scrub: 1 } })
      .fromTo(st, { rotationY: -24, rotationX: 8, scale: .86 }, { rotationY: 180, rotationX: -4, scale: 1, ease: 'none', duration: 1 })
      .to(calls, { opacity: 1, stagger: .08, duration: .12, ease: 'none' }, .25)
      .to('.turn-word .h-mega', { xPercent: -18, ease: 'none', duration: 1 }, 0);
  }

  /* ---------- numbers count up once ---------- */
  $$('[data-count-to]').forEach((b) => {
    const end = parseFloat(b.dataset.countTo), dec = (b.dataset.countTo.split('.')[1] || '').length;
    if (reduce || !end) return;
    const o = { v: 0 }; b.textContent = (0).toFixed(dec);
    gsap.to(o, { v: end, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 90%', once: true }, onUpdate: () => (b.textContent = o.v.toFixed(dec)) });
  });

  /* ---------- a day, sideways ---------- */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px) and (prefers-reduced-motion: no-preference)', () => {
    const day = $('[data-day]'), track = $('[data-day-track]');
    if (day && track) {
      const dist = () => track.scrollWidth - innerWidth;
      const tw = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: day, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true } });
      $$('[data-day-img] img', track).forEach((im) => gsap.fromTo(im, { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: im.parentNode, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } }));
    }
    const hc = $('[data-hcase]'), ht = $('[data-hcase-track]');
    if (hc && ht) {
      const dist = () => ht.scrollWidth - innerWidth;
      gsap.to(ht, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: hc, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true } });
    }
  });

  /* ---------- parallax photos ---------- */
  if (!reduce) $$('[data-parallax] img').forEach((im) => gsap.fromTo(im, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: im.closest('[data-parallax]'), start: 'top bottom', end: 'bottom top', scrub: true } }));

  /* ---------- bento: cards open into a sheet that grows out of them ---------- */
  $$('[data-sheet]').forEach((b) => b.addEventListener('click', () => {
    const d = $(`[data-sheet-for="${b.dataset.sheet}"]`); if (!d) return;
    d.showModal(); lenis?.stop();
    if (!reduce) { const a = b.getBoundingClientRect(), z = d.getBoundingClientRect();
      gsap.fromTo(d, { x: a.left + a.width / 2 - (z.left + z.width / 2), y: a.top + a.height / 2 - (z.top + z.height / 2), scale: a.width / z.width, opacity: .4 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: .7 }); }
    d._from = b;
  }));
  $$('dialog.sheet').forEach((d) => {
    const close = () => { if (reduce || !d._from) { d.close(); return; } const a = d._from.getBoundingClientRect(), z = d.getBoundingClientRect();
      gsap.to(d, { x: a.left + a.width / 2 - (z.left + z.width / 2), y: a.top + a.height / 2 - (z.top + z.height / 2), scale: a.width / z.width, opacity: 0, duration: .45, ease: 'expo.in', onComplete: () => { d.close(); gsap.set(d, { clearProps: 'all' }); } }); };
    $('[data-close]', d).addEventListener('click', close);
    d.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    d.addEventListener('click', (e) => { if (e.target === d) close(); });
    d.addEventListener('close', () => { lenis?.start(); d._from?.focus(); });
  });

  /* ---------- steps with a sticky picture ---------- */
  const steps = $('[data-steps]');
  if (steps) {
    const imgs = $$('[data-step-img]', steps), items = $$('[data-step]', steps);
    const set = (i) => { items.forEach((x, j) => x.classList.toggle('is-on', j === i)); imgs.forEach((x, j) => x.classList.toggle('is-on', j <= i)); };
    set(0);
    items.forEach((li, i) => ScrollTrigger.create({ trigger: li, start: 'top 60%', end: 'bottom 60%', onToggle: (s) => s.isActive && set(i) }));
  }

  /* ---------- accordion with a measured height ---------- */
  $$('[data-acc] details').forEach((d) => {
    const s = $('summary', d), a = $('.a', d);
    s.addEventListener('click', (e) => {
      if (reduce) return; e.preventDefault();
      if (d.open) gsap.to(a, { height: 0, duration: .5, ease: 'expo.out', onComplete: () => { d.open = false; gsap.set(a, { clearProps: 'height' }); ScrollTrigger.refresh(); } });
      else { d.open = true; gsap.from(a, { height: 0, duration: .7, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() }); }
    });
  });

  /* ---------- 3D tilt on cards (pointer only) ---------- */
  if (fine && !reduce) $$('[data-tilt]').forEach((c) => {
    const rx = gsap.quickTo(c, 'rotationX', { duration: .8, ease: 'power3' }), ry = gsap.quickTo(c, 'rotationY', { duration: .8, ease: 'power3' });
    gsap.set(c, { transformPerspective: 900 });
    c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - .5) * 8); rx(-((e.clientY - r.top) / r.height - .5) * 8); });
    c.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });

  /* ---------- shop filter with Flip ---------- */
  const filter = $('[data-filter]');
  if (filter) {
    const cards = $$('[data-cards] .card'), status = $('[data-filter-status]');
    filter.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', filter).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const state = Flip.getState(cards);
      cards.forEach((c) => (c.hidden = b.dataset.f !== 'all' && c.dataset.kind !== b.dataset.f));
      Flip.from(state, { duration: reduce ? 0 : .7, ease: 'expo.out', absolute: true, onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: .94 }, { opacity: 1, scale: 1, duration: .6 }), onLeave: (els) => gsap.to(els, { opacity: 0, scale: .94, duration: .3 }) });
      const n = cards.filter((c) => !c.hidden).length; status.textContent = `${n} robot${n > 1 ? 's' : ''} shown`;
    });
  }

  /* ---------- product viewer: drag or arrow keys to turn between views ---------- */
  $$('[data-viewer]').forEach((v) => {
    const ims = $$('img', v), tabs = $$('[data-viewer-tabs] button', v.parentNode); let i = 0;
    $('[data-viewer-tabs]', v.parentNode)?.style.setProperty('--n', ims.length);
    const show = (n) => { i = (n + ims.length) % ims.length; ims.forEach((x, j) => x.classList.toggle('is-on', j === i)); tabs.forEach((t, j) => t.setAttribute('aria-selected', String(j === i))); };
    tabs.forEach((t, j) => t.addEventListener('click', () => show(j)));
    let x0 = null, i0 = 0;
    v.addEventListener('pointerdown', (e) => { x0 = e.clientX; i0 = i; v.setPointerCapture(e.pointerId); v.classList.add('is-drag'); });
    v.addEventListener('pointermove', (e) => { if (x0 === null) return; const step = Math.round((x0 - e.clientX) / Math.max(60, v.clientWidth / 10)); if ((i0 + step + ims.length * 10) % ims.length !== i) show(i0 + step); });
    const up = () => { x0 = null; v.classList.remove('is-drag'); }; v.addEventListener('pointerup', up); v.addEventListener('pointercancel', up);
    v.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { show(i + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { show(i - 1); e.preventDefault(); } });
  });

  /* ---------- finishes: the photo wipes to the chosen one ---------- */
  const sw = $('[data-swatches]');
  if (sw) {
    const pic = $('[data-colour-pic]'), buy = $('[data-buy-link]');
    sw.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || b.getAttribute('aria-pressed') === 'true') return;
      $$('button', sw).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const next = $(`[data-colour-img="${b.dataset.colour}"]`, pic), cur = $('img.is-on', pic);
      cur?.classList.remove('is-on'); next.classList.add('is-on');
      if (!reduce) gsap.fromTo(next, { clipPath: 'inset(0 0 0 100%)', scale: 1.08 }, { clipPath: 'inset(0 0 0 0%)', scale: 1, duration: 1.1, ease: 'expo.inOut' });
      if (buy) { const u = new URL(buy.href, location.href); u.searchParams.set('c', b.dataset.colour); buy.href = u.pathname.split('/').pop() + u.search; }
    });
  }

  /* ---------- roadmap line fills as you read ---------- */
  const tl = $('[data-timeline]');
  if (tl) {
    const head = $('.head', tl);
    ScrollTrigger.create({ trigger: tl, start: 'top 60%', end: 'bottom 60%', onUpdate: (s) => head.style.setProperty('--p', s.progress.toFixed(3)) });
    $$('li', tl).forEach((li) => ScrollTrigger.create({ trigger: li, start: 'top 60%', onToggle: (s) => li.classList.toggle('is-on', s.isActive || s.progress === 1), onLeaveBack: () => li.classList.remove('is-on'), onEnter: () => li.classList.add('is-on') }));
    if (!reduce) $$('li', tl).forEach((li, i) => gsap.from(li, { x: i % 2 ? 40 : -40, opacity: 0, duration: 1.1, scrollTrigger: { trigger: li, start: 'top 85%', once: true } }));
  }

  /* ---------- detail ring: photos on a turning 3D ring ---------- */
  const ring = $('[data-ring]');
  if (ring) {
    const inn = $('[data-ring-in]', ring), items = $$('.ring-item', inn); let rot = 0, vel = 0, drag = null;
    let R = 400;
    const layout = () => { R = Math.max(260, Math.min(innerWidth * .42, 620)); items.forEach((it, i) => (it.style.transform = `rotateY(${(i / items.length) * 360}deg) translateZ(${R}px)`)); apply(); };
    const apply = () => (inn.style.transform = `translateZ(${-R}px) rotateY(${rot}deg)`);
    layout(); addEventListener('resize', layout);
    if (!reduce) {
      ScrollTrigger.create({ trigger: ring, start: 'top bottom', end: 'bottom top', onUpdate: (s) => { if (drag === null) { rot = -s.progress * 220 + vel; apply(); } } });
      ring.addEventListener('pointerdown', (e) => { drag = e.clientX; ring.setPointerCapture(e.pointerId); });
      ring.addEventListener('pointermove', (e) => { if (drag === null) return; const dx = e.clientX - drag; drag = e.clientX; vel += dx * .25; rot += dx * .25; apply(); });
      const up = () => { drag = null; }; ring.addEventListener('pointerup', up); ring.addEventListener('pointercancel', up);
    }
  }

  /* ---------- rebus line pops in ---------- */
  const rb = $('[data-rebus]');
  if (rb && !reduce) gsap.from(rb.children, { y: 30, opacity: 0, scale: .9, stagger: .06, duration: 1, scrollTrigger: { trigger: rb, start: 'top 80%', once: true } });

  /* ---------- forms: newsletter and contact ---------- */
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const fieldErr = (input, msg) => { const e = $('#' + input.id + '-err') || input.closest('.field')?.querySelector('.err'); input.setAttribute('aria-invalid', msg ? 'true' : 'false'); if (e) e.textContent = msg || ''; return !msg; };
  window.BoneFieldErr = fieldErr;
  $$('[data-news]').forEach((f) => {
    const inp = $('input[type=email]', f), btn = $('button[type=submit]', f);
    inp.addEventListener('input', () => inp.getAttribute('aria-invalid') === 'true' && EMAIL.test(inp.value.trim()) && fieldErr(inp, ''));
    f.addEventListener('submit', (e) => {
      e.preventDefault(); const v = inp.value.trim();
      if (!v) { fieldErr(inp, 'Enter your email address.'); sound('error'); inp.focus(); return; }
      if (!EMAIL.test(v)) { fieldErr(inp, 'This email looks incomplete. Check the part after @.'); sound('error'); inp.focus(); return; }
      fieldErr(inp, ''); btn.setAttribute('aria-busy', 'true');
      setTimeout(() => { f.classList.add('is-done'); btn.removeAttribute('aria-busy'); sound('success'); }, 450);
    });
  });
  const cf = $('[data-contact]');
  cf?.addEventListener('submit', (e) => {
    e.preventDefault(); const n = $('#c-name'), m = $('#c-email'), t = $('#c-msg');
    const ok = [fieldErr(n, n.value.trim() ? '' : 'Enter your name.'), fieldErr(m, EMAIL.test(m.value.trim()) ? '' : 'Enter an email we can answer to.'), fieldErr(t, t.value.trim().length > 4 ? '' : 'Write a few words about your question.')];
    if (ok.includes(false)) { sound('error'); cf.querySelector('[aria-invalid="true"]').focus(); return; }
    const b = $('button[type=submit]', cf); b.setAttribute('aria-busy', 'true');
    setTimeout(() => { b.removeAttribute('aria-busy'); cf.classList.add('is-done'); $$('.field, .row2, button[type=submit]', cf).forEach((x) => (x.hidden = true)); $('.done', cf).style.display = 'block'; sound('success'); }, 500);
  });

  /* ---------- live clock, Prague ---------- */
  const clocks = $$('[data-clock]');
  if (clocks.length) { const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Prague', hour: '2-digit', minute: '2-digit' }); const tick = () => clocks.forEach((c) => { c.textContent = f.format(new Date()); c.dateTime = new Date().toISOString(); }); tick(); setInterval(tick, 15000); }

  /* ---------- quick reserve from cards: optimistic, then go to checkout ---------- */
  $$('[data-reserve]').forEach((a) => a.addEventListener('click', () => sound('tap')));

  addEventListener('load', () => ScrollTrigger.refresh());
})();
