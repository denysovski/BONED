// BONE interactions: GSAP + ScrollTrigger + Flip, Lenis smooth scroll, and a small router so moving between
// pages never reloads: the cover rises, the next page (already prefetched) is swapped in under it, the cover
// falls away. Every effect has a still version for reduced motion, touch and small screens.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const html = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const sound = (n) => window.BoneSound && BoneSound.play(n);
  const { gsap, ScrollTrigger, Flip } = window;
  if (!gsap) return;
  gsap.registerPlugin(ScrollTrigger, Flip);
  gsap.defaults({ ease: 'expo.out', duration: 1 });
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* ================= global: lives for the whole visit ================= */

  let lenis = null; window.__bone = {};
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: .11, smoothWheel: true, wheelMultiplier: 1 }); window.__bone.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const jump = (target, smooth = true) => {
    if (lenis) lenis.scrollTo(target, smooth ? { offset: typeof target === 'number' ? 0 : ($('[data-rnav]') ? -170 : -80), duration: 2, easing: (t) => (t < .5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2) } : { immediate: true, force: true });
    else if (typeof target === 'number') scrollTo({ top: target, behavior: smooth && !reduce ? 'smooth' : 'auto' });
    else target.scrollIntoView({ behavior: smooth && !reduce ? 'smooth' : 'auto' });
  };

  // Toast and the reservation count in the nav.
  const toastEl = $('[data-toast]'); let toastT;
  window.BoneToast = (msg) => { if (!toastEl) return; toastEl.textContent = msg; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3200); };
  const updateCount = () => { let n = 0; try { n = JSON.parse(localStorage.getItem('bone-reservations') || '[]').length; } catch {} $$('[data-count]').forEach((c) => (c.textContent = n ? String(n) : '')); };
  updateCount(); window.BoneCount = updateCount;

  // Preloader: once per visit, only on a full load of the home page. It waits for what the first screen really
  // needs (the hero photos and the font), never less than a beat so the mark reads, never more than 3.2 s. The hero
  // starts to rise while the two halves part, so the hand-over has no dead frame.
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const imgReady = (im, max) => new Promise((r) => {
    if (!im || (im.complete && im.naturalWidth)) return r();
    const t = setTimeout(r, max), f = () => { clearTimeout(t); r(); };
    im.addEventListener('load', f, { once: true }); im.addEventListener('error', f, { once: true });
  });
  const loader = $('[data-loader]');
  let firstRun = Promise.resolve();
  if (loader) {
    let seen = false; try { seen = sessionStorage.getItem('bone-seen') === '1'; sessionStorage.setItem('bone-seen', '1'); } catch {}
    if (seen || reduce) loader.remove();
    else {
      lenis?.stop();
      const q = (x) => $(x, loader), m = q('.l-mark'), eye = q('.mark-eye'), scan = q('.l-scan'), bar = q('.bar i');
      const crit = $$('.hero img'); let got = 0;
      const tick = () => { gsap.to(bar, { scaleX: .12 + .88 * (++got / (crit.length + 1)), duration: .5, ease: 'power3.out', overwrite: true }); }; // no return: a killed tween never resolves
      const assets = Promise.all([...crit.map((im) => imgReady(im, 3000).then(tick)), (document.fonts ? document.fonts.ready : Promise.resolve()).then(tick)]);
      gsap.set(m, { clipPath: 'inset(100% 0 0 0)' });
      gsap.timeline({ defaults: { ease: 'expo.inOut' } })
        .to([q('.l-x'), q('.l-y')], { scale: 1, duration: .8, stagger: .08 })
        .to(m, { clipPath: 'inset(0% 0 0 0)', duration: .7 }, .25)
        .from(q('.mark'), { scale: .7, duration: .9 }, .25)
        .from([q('.l-left'), q('.l-right')], { opacity: 0, y: 8, duration: .5, ease: 'power2.out', stagger: .06 }, .3)
        .fromTo(eye, { x: -16 }, { x: 0, duration: .5, ease: 'power3.out' }, .8);
      firstRun = new Promise((done) => {
        Promise.race([Promise.all([assets, wait(1100)]), wait(3200)]).then(() => {
          const finish = () => { lenis?.start(); done(); };
          gsap.to(bar, { scaleX: 1, duration: .3, ease: 'power2.out', overwrite: true });
          gsap.timeline({ defaults: { ease: 'expo.inOut' }, onComplete: () => loader.remove() })
            .fromTo(scan, { top: '0%', opacity: 1 }, { top: '100%', duration: .5, ease: 'power2.inOut' }, 0)
            .set(scan, { opacity: 0 })
            .to([q('.l-x'), q('.l-y'), q('.l-left'), q('.l-right'), q('.bar')], { opacity: 0, duration: .3, ease: 'none' }, .3)
            .to(m, { scale: .6, opacity: 0, duration: .4, ease: 'power3.in' }, .3)
            .to(q('.l-top'), { yPercent: -100, duration: .85 }, .55)
            .to(q('.l-bot'), { yPercent: 100, duration: .85 }, .55)
            .add(finish, .65);
          setTimeout(finish, 1600); setTimeout(() => loader.remove(), 2600); // throttled frames never hold the page
        });
      });
    }
  }

  // Navigation: always in view; it docks into a slimmer bar after 80 px. No layout shift: the scrollbar gutter is reserved in CSS.
  const nav = $('[data-nav]'), menu = $('#menu'), menuBtn = $('[data-menu-btn]');
  if (nav) {
    const onScroll = () => nav.classList.toggle('is-docked', (lenis ? lenis.scroll : scrollY) > 80);
    lenis ? lenis.on('scroll', onScroll) : addEventListener('scroll', onScroll, { passive: true });
  }
  const setTheme = (t) => { html.classList.toggle('nav-light', t === 'light'); html.classList.toggle('nav-red', t === 'red'); };

  // Menu: the page under it stays still (Lenis stops), nothing else changes size.
  $$('.menu-big li', menu || document).forEach((li, i) => li.firstElementChild.style.setProperty('--i', i));
  let lastFocus = null;
  // Technology head: circuit traces, like the copper on a chip, run from the title and both photos down into the
  // rebus. Routed from the real layout (straight runs, 45° corners, a pad at every end, vias where runs meet),
  // redrawn on resize, and drawn in as you scroll.
  function traces(box) {
    if (!box) return;
    const svg = $('svg.traces', box); if (!svg) return;
    const NS = 'http://www.w3.org/2000/svg';
    const draw = () => {
      svg.replaceChildren();
      if (!matchMedia('(min-width: 761px)').matches) return [];
      const o = box.getBoundingClientRect(), r = (el) => { const b = el.getBoundingClientRect(), x = +gsap.getProperty(el, 'x') || 0, y = +gsap.getProperty(el, 'y') || 0; return { l: b.left - o.left - x, t: b.top - o.top - y, r: b.right - o.left - x, b: b.bottom - o.top - y, w: b.width, h: b.height }; };
      const T = r($('.tech-grid .h-1', box)), A = r($('.tp-a', box)), B = r($('.tp-b', box)), R = r($('.rebus', box));
      const words = $$('.rebus > span', box), W1 = r(words[0]), P1 = r($('.rebus .rb-img', box));
      svg.setAttribute('viewBox', `0 0 ${o.width} ${o.height}`);
      // Short, direct routes: straight runs joined by 45° bends, each going the way a trace on a board would.
      const c = 16, top = R.t - 4, gap = top - B.b, Bm = B.t + B.h / 2, d0 = 30;
      const xT = T.l + T.w * .66, xA = A.l + A.w * .3, xB = B.l + B.w * .8, x4 = B.l + B.w * .45;
      const yJ = B.b + gap * .62, y1 = B.b + gap * .3, y4 = B.b + gap * .8;
      const xR1 = W1.l + W1.w * .5, xR2 = P1.l + P1.w * .5;
      const path = (pts) => { let d = `M${pts[0][0]} ${pts[0][1]}`;
        for (let i = 1; i < pts.length - 1; i++) { const [p, q, n] = [pts[i - 1], pts[i], pts[i + 1]];
          const a = Math.hypot(q[0] - p[0], q[1] - p[1]), b = Math.hypot(n[0] - q[0], n[1] - q[1]);
        const perp = Math.abs((q[0] - p[0]) * (n[0] - q[0]) + (q[1] - p[1]) * (n[1] - q[1])) < 1e-6, k = perp ? Math.min(c, a / 2, b / 2) : 0;
          d += ` L${q[0] - (q[0] - p[0]) / a * k} ${q[1] - (q[1] - p[1]) / a * k} L${q[0] + (n[0] - q[0]) / b * k} ${q[1] + (n[1] - q[1]) / b * k}`; }
        const z = pts[pts.length - 1]; return d + ` L${z[0]} ${z[1]}`; };
      const xJ = xR2, sgn = (v) => (v < 0 ? -1 : 1);
      const dT = Math.max(0, Math.min(d0, Bm - (T.b + 2) - 8));
      const runs = [
        // title down, one bend, straight into the side of the left photo
        [[xT, T.b + 2], [xT, Bm - dT], [xT - dT, Bm], [B.r, Bm]],
        // left photo, bottom right: bend out, run across, bend down into the junction
        [[xB, B.b], [xB + (y1 - B.b - 12) * sgn(xJ - xB), y1], [xJ - (yJ - y1) * sgn(xJ - xB), y1], [xJ, yJ]],
        // right photo straight down, one bend, across to the junction
        [[xA, A.b], [xA, yJ - d0], [xA - d0 * sgn(xA - xJ), yJ], [xJ, yJ]],
        // junction down into the picture in the rebus
        [[xJ, yJ], [xJ, top]],
        // left photo, bottom left: down, one bend, across, down onto the first word
        [[x4, B.b], [x4, y4 - d0], [x4 + d0 * sgn(xR1 - x4), y4], [xR1, y4], [xR1, top]],
      ];
      // A trace beside a trace: the same route shifted sideways (miter offset), so straight runs and 45° turns stay true.
    const off = (pts, d) => pts.map((q, i) => {
      const nrm = (u, v) => { const L = Math.hypot(v[0] - u[0], v[1] - u[1]); return [-(v[1] - u[1]) / L, (v[0] - u[0]) / L]; };
      const n1 = i > 0 ? nrm(pts[i - 1], q) : null, n2 = i < pts.length - 1 ? nrm(q, pts[i + 1]) : null;
      if (!n1 || !n2) { const n = n1 || n2; return [q[0] + n[0] * d, q[1] + n[1] * d]; }
      const m = [n1[0] + n2[0], n1[1] + n2[1]], L = Math.hypot(...m), k = d / ((m[0] / L) * n1[0] + (m[1] / L) * n1[1]);
      return [q[0] + m[0] / L * k, q[1] + m[1] / L * k]; });
    const bundle = { 0: [-9, 9], 4: [-9, 9] }, ends = []; // the drop from the junction stays single, so it leaves the line above cleanly
    const els = runs.flatMap((pts, i) => [pts, ...(bundle[i] || []).map((d) => off(pts, d))].map((q, k) => {
      const p = document.createElementNS(NS, 'path'); p.setAttribute('d', path(q)); p.setAttribute('class', i === 1 || i === 2 ? 'bus' : k ? 'thin' : '');
      if (k) ends.push(q[0], q[q.length - 1]); svg.append(p); return p; }));
    // a small field of vias between the title and the right photo, like the pin grid under a chip
    const gx = A.l - 70, gy = A.b + 40, vias = [];
    for (let a = 0; a < 3; a++) for (let b = 0; b < 4; b++) vias.push([gx + b * 16, gy + a * 16]);
        const dot = (x, y, cls) => { const e = document.createElementNS(NS, 'circle'); e.setAttribute('cx', x); e.setAttribute('cy', y); e.setAttribute('r', cls.includes('sm') ? 2.6 : cls.startsWith('via') ? 5 : 4.5); e.setAttribute('class', cls); svg.append(e); return e; };
      const pads = []; // no dots: the traces alone
      els.forEach((p) => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
      return { els, pads };
    };
    let tl;
    const build = () => { tl?.scrollTrigger?.kill(); tl?.kill(); const g = draw(); if (!g || !g.els.length) return;
      if (reduce) { g.els.forEach((p) => (p.style.strokeDashoffset = 0)); return; }
      tl = gsap.timeline({ scrollTrigger: { trigger: box, start: 'top top', end: () => `+=${Math.max(300, box.offsetHeight * .45)}`, scrub: .8 } })
        .to(g.els, { strokeDashoffset: 0, duration: 1, ease: 'none', stagger: .06 }, .05);
    };
    build();
    let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(build, 200); }).observe(box);
    document.fonts?.ready.then(build);
  }

  // Hero: where the pointer passes, the whole frame (photo, headline, text, buttons) breaks into large pixels that
  // smear like liquid and then settle. Each pixel carries a 0 or a 1, mostly faint white. Canvas 2D over the frame:
  // the frame is redrawn once into a block-sized copy (photo as shown, text with its own font, buttons and mark),
  // a coarse grid holds heat and flow per cell, and hot cells are painted as one flat block taken against the flow.
  // The loop runs only while something moves. Off on touch, small screens and reduced motion.
  // The same effect runs on each robot card of the home page ("Three robots"): there the photo fills the card
  // (cover, centred), a dark wash sits at the top and the bottom, and the "See more" button stays out of it.
  function pixelHover(stage, o = {}) {
    const { pic = '.hero-robot img', posY = .2, wash = 'left' } = o;
    const img = $(pic, stage);
    if (!img || reduce || !fine || !matchMedia('(min-width: 861px)').matches) return;
    const cv = document.createElement('canvas'); cv.className = 'px-hover'; cv.setAttribute('aria-hidden', 'true'); stage.append(cv);
    const ctx = cv.getContext('2d'), full = document.createElement('canvas'), fctx = full.getContext('2d'), low = document.createElement('canvas'), lctx = low.getContext('2d');
    const B = 26; let keep = [], W = 0, H = 0, cols = 0, rows = 0, heat, vx, vy, tmp, bit, op, raf = 0, px = null, py = null, ready = false, dirty = true, building = null;
    const rel = (el) => { const s = stage.getBoundingClientRect(), k = stage.offsetWidth / s.width, r = el.getBoundingClientRect(); return { x: (r.left - s.left) * k, y: (r.top - s.top) * k, w: r.width * k, h: r.height * k, k }; };
    const build = async () => {
      W = stage.offsetWidth; H = stage.offsetHeight; if (!W || !H || !img.naturalWidth) return;
      const dpr = Math.min(devicePixelRatio || 1, 2); cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.imageSmoothingEnabled = false;
      cols = Math.ceil(W / B); rows = Math.ceil(H / B); const n = cols * rows;
      if (!heat || heat.length !== n) { heat = new Float32Array(n); vx = new Float32Array(n); vy = new Float32Array(n); tmp = new Float32Array(n); bit = new Uint8Array(n); op = new Float32Array(n);
        for (let i = 0; i < n; i++) { bit[i] = Math.random() < .5 ? 1 : 0; op[i] = .14 + Math.random() * Math.random() * .6; } }
      full.width = W; full.height = H; const f = fctx; f.fillStyle = '#000'; f.fillRect(0, 0, W, H);
      // the photo, as the browser shows it (object-fit: cover at 50% 20%), with its fade on the left
      const p = rel(img), iw = img.naturalWidth, ih = img.naturalHeight, k = Math.max(p.w / iw, p.h / ih), dw = iw * k, dh = ih * k;
      f.save(); f.beginPath(); f.rect(p.x, p.y, p.w, p.h); f.clip(); f.filter = getComputedStyle(img).filter !== 'none' ? getComputedStyle(img).filter : 'none'; const opos = getComputedStyle(img).objectPosition.split(' ').map((v) => (v.endsWith('%') ? parseFloat(v) / 100 : null)); f.drawImage(img, p.x + (p.w - dw) * (opos[0] ?? .5), p.y + (p.h - dh) * (wash === 'left' ? posY : opos[1] ?? posY), dw, dh); f.filter = 'none';
      if (wash === 'left') { const g = f.createLinearGradient(p.x, 0, p.x + p.w * .14, 0); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); f.fillStyle = g; f.fillRect(p.x, p.y, p.w * .14, p.h); }
      else { const g = f.createLinearGradient(0, p.y, 0, p.y + p.h); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(.26, 'rgba(0,0,0,0)'); g.addColorStop(.52, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.85)'); f.fillStyle = g; f.fillRect(p.x, p.y, p.w, p.h); }
      f.restore();
      // buttons stay out of the effect: their cells are never heated
      // buttons are not copied: they sit above the canvas, and the effect runs on behind them, blurred by the button itself
      keep = [];
      // the logo mark
      const m = $('.hero-mark svg', stage);
      if (m) { const c = m.cloneNode(true), r = rel(m); c.setAttribute('width', r.w); c.setAttribute('height', r.h); c.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        $$('path', m).forEach((q, i) => c.querySelectorAll('path')[i].setAttribute('fill', getComputedStyle(q).fill));
        await new Promise((ok) => { const im = new Image(); im.onload = () => { f.drawImage(im, r.x, r.y, r.w, r.h); ok(); }; im.onerror = ok; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(c.outerHTML); }); }
      // every word of text, in its own font and colour, where it sits
      const walk = document.createTreeWalker(stage, NodeFilter.SHOW_TEXT, { acceptNode: (t) => t.nodeValue.trim() && !t.parentElement.closest('.btn, svg, [hidden]') ? 1 : 2 });
      for (let t; (t = walk.nextNode());) {
        const el = t.parentElement, cs = getComputedStyle(el); if (cs.visibility === 'hidden' || +cs.opacity === 0) continue;
        f.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; f.fillStyle = cs.color; f.textBaseline = 'alphabetic';
        const up = cs.textTransform === 'uppercase', rg = document.createRange(), re = /\S+/g; let mt;
        while ((mt = re.exec(t.nodeValue))) { rg.setStart(t, mt.index); rg.setEnd(t, mt.index + mt[0].length); const rr = rg.getBoundingClientRect(); if (!rr.width) continue;
          const s0 = stage.getBoundingClientRect(), kk = stage.offsetWidth / s0.width, fs = parseFloat(cs.fontSize);
          f.fillText(up ? mt[0].toUpperCase() : mt[0], (rr.left - s0.left) * kk, (rr.top - s0.top) * kk + rr.height * kk * .5 + fs * .36); } }
      low.width = cols; low.height = rows; lctx.imageSmoothingEnabled = true; lctx.imageSmoothingQuality = 'high'; lctx.drawImage(full, 0, 0, cols * B, rows * B, 0, 0, cols, rows);
      ready = true; dirty = false;
    };
    const ensure = () => (dirty && !building ? (building = build().finally(() => (building = null))) : building);
    const tick = () => {
      raf = 0; if (!ready) return; let live = false;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const i = r * cols + c;
        const nb = (c > 0 ? heat[i - 1] : 0) + (c < cols - 1 ? heat[i + 1] : 0) + (r > 0 ? heat[i - cols] : 0) + (r < rows - 1 ? heat[i + cols] : 0);
        tmp[i] = (heat[i] * .8 + nb * .05) * .955; }
      heat.set(tmp); ctx.clearRect(0, 0, W, H);
      ctx.font = `500 ${Math.round(B * .5)}px ui-monospace, SFMono-Regular, Menlo, monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const i = r * cols + c, h = heat[i];
        vx[i] *= .9; vy[i] *= .9;
        if (h < .12) { if (h < .01) heat[i] = 0; continue; }
        live = true;
        if (keep.some(([a, b, e, g]) => c >= a && c < e && r >= b && r < g)) { heat[i] = 0; continue; }
        const sc = Math.min(cols - 1, Math.max(0, Math.round(c - vx[i]))), sr = Math.min(rows - 1, Math.max(0, Math.round(r - vy[i])));
        ctx.drawImage(low, sc, sr, 1, 1, c * B, r * B, B, B);
        if (Math.random() < .02) bit[i] ^= 1;
        ctx.fillStyle = `rgba(255,255,255,${(op[i] * Math.min(1, h * 1.6)).toFixed(3)})`; ctx.fillText(bit[i] ? '1' : '0', c * B + B / 2, r * B + B / 2 + 1); }
      if (live) raf = requestAnimationFrame(tick); else ctx.clearRect(0, 0, W, H);
    };
    const move = (e) => {
      if (!ready) { ensure(); return; }
      const rc = stage.getBoundingClientRect(), k = W / rc.width, x = (e.clientX - rc.left) * k, y = (e.clientY - rc.top) * k;
      const dx = px == null ? 0 : x - px, dy = py == null ? 0 : y - py; px = x; py = y;
      const R = 3.2, cx = x / B, cy = y / B;
      for (let r = Math.max(0, Math.floor(cy - R)); r <= Math.min(rows - 1, Math.ceil(cy + R)); r++) for (let c = Math.max(0, Math.floor(cx - R)); c <= Math.min(cols - 1, Math.ceil(cx + R)); c++) {
        const d = Math.hypot(c + .5 - cx, r + .5 - cy); if (d > R || keep.some(([a, b, e, g]) => c >= a && c < e && r >= b && r < g)) continue; const f = 1 - d / R, i = r * cols + c;
        heat[i] = Math.min(1.4, heat[i] + f * .55); vx[i] = Math.max(-4, Math.min(4, vx[i] + dx / B * f * .9)); vy[i] = Math.max(-4, Math.min(4, vy[i] + dy / B * f * .9)); }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    // the copy is rebuilt whenever the pointer comes back, so it always matches the frame as it now looks
    const enter = () => { px = py = null; dirty = true; if (!raf) ensure(); };
    const ro = new ResizeObserver(() => { dirty = true; ready = false; }); ro.observe(stage);
    on(stage, 'pointerenter', enter); on(stage, 'pointermove', move, { passive: true }); on(stage, 'pointerleave', () => { px = py = null; });
    cleanups.push(() => { ro.disconnect(); cancelAnimationFrame(raf); cv.remove(); });
  }

  // Turn card: four red ropes pinned into the front of the card, tied off outside the frame. They are real
  // verlet ropes (gravity, length, stiffness, a little air drag) whose card end follows the pin as the card turns.
  // As the card swings round, the pins let go one by one and the ropes fall and swing from their ties; scrolling
  // back hooks them on again. The pins are tiny hidden markers inside the card, so the browser does the 3D
  // projection and the ropes always meet the card exactly. Drawn on one canvas with a soft shadow on the backdrop.
  function ropes(turn, stage) {
    // Four cables run in from above the screen and plug into the back of the card, so the card hides the plugs
    // while it faces us. They are verlet ropes (gravity, length, a little air drag); as the card turns they
    // unplug one by one, drop and swing, and scrolling back plugs them in again. Each cable is worn: scuffs,
    // a torn patch of braid with copper showing and a few loose fibres. The plug points are hidden markers on
    // the back face, so the browser does the 3D projection. Drawn behind the card, with a shadow on the backdrop.
    const pin = $('.turn-pin', turn), back = $('.turn-card.back', stage); if (!pin || !back) return;
    const cv = document.createElement('canvas'); cv.className = 'turn-ropes'; cv.setAttribute('aria-hidden', 'true'); pin.append(cv);
    let ctx = cv.getContext('2d');
    // tie: where the cable leaves the screen (share of the frame); at: plug on the back face (mirrored left to right); off: angle it unplugs at
    const DEF = [
      { tie: [.07], at: [.86, .2], off: 18 },
      { tie: [.93], at: [.14, .24], off: 40 },
      { tie: [.22], at: [.9, .6], off: 62 },
      { tie: [.78], at: [.1, .66], off: 84 },
    ];
    const N = 34, G = 1800, ITER = 26, DT = 1 / 120, STIFF = .55; // STIFF: how much the cable resists bending (a fibre cable, not a rope)
    const R = DEF.map((d) => { const m = document.createElement('i'); m.className = 'rope-pin'; m.style.left = d.at[0] * 100 + '%'; m.style.top = d.at[1] * 100 + '%'; back.append(m);
      const r0 = Math.random;
      // wear, different on every visit: a few scuffs, one to three tears of any size, loose fibres at each tear
      const scuffs = Array.from({ length: 3 + Math.floor(r0() * 8) }, () => [.42 + r0() * .55, .2 + r0() * .8, r0() < .5 ? -1 : 1]);
      const tears = Array.from({ length: 1 + Math.floor(r0() * 3) }, () => ({ t: .45 + r0() * .5, len: 5 + r0() * 14, open: .35 + r0() * .6, wires: 2 + Math.floor(r0() * 4), tilt: (r0() - .5) * .6,
        fibres: Array.from({ length: 2 + Math.floor(r0() * 7) }, () => [(r0() - .5) * .03, r0() < .5 ? -1 : 1, 3 + r0() * 9, (r0() - .5) * .9]) }));
      return { ...d, m, p: [], q: [], len: 0, on: true, grab: 1, scuffs, tears }; });
    let W = 0, H = 0, dpr = 1, raf = 0, acc = 0, last = 0, visible = false, settled = 0;
    // the cables come out from under the section before (the three figures), which sits above them; they ride up with it as it scrolls away
    const above = turn.previousElementSibling?.matches('[data-zoom]') ? turn.previousElementSibling : $('[data-zoom]', main) || turn.previousElementSibling;
    let tieY = 0; const tieXY = (r) => [r.tie[0] * W, tieY], ax0 = (r) => r.tie[0] * W;
    const measureTie = () => { const a = above?.getBoundingClientRect(), c = cv.getBoundingClientRect(); tieY = a ? a.bottom - c.top - 24 : 0; };
    const pinXY = (r) => { const a = r.m.getBoundingClientRect(), b = cv.getBoundingClientRect(); return [a.left + a.width / 2 - b.left, a.top + a.height / 2 - b.top]; };
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2); W = pin.clientWidth; H = pin.clientHeight; cv.width = W * dpr; cv.height = H * 2 * dpr;
      measureTie(); R.forEach((r) => { const [ax, ay] = tieXY(r), [bx, by] = pinXY(r); r.len = Math.hypot(bx - ax, by - ay) * 1.04 / (N - 1);
        r.p = Array.from({ length: N }, (_, i) => { const t = i / (N - 1); return [ax + (bx - ax) * t, ay + (by - ay) * t + Math.sin(t * Math.PI) * 24]; }); r.q = r.p.map((v) => [...v]); });
    };
    const step = () => {
      const rot = gsap.getProperty(stage, 'rotationY'); measureTie();
      R.forEach((r) => {
        const want = rot < r.off;
        if (r.on && !want) r.on = false; // unplugged: no kick, it just lets go
        if (!r.on && want) { r.on = true; r.grab = 0; }
        // while plugged in, the cable pays out as the section above scrolls away, so it never stretches like rubber
        if (r.on) { const [bx, by] = pinXY(r), need = Math.hypot(bx - ax0(r), by - tieY) * 1.1 / (N - 1); if (need > r.len) r.len = need; }
        const [ax, ay] = tieXY(r);
        for (let i = 0; i < N; i++) { const p = r.p[i], q = r.q[i], vx = (p[0] - q[0]) * .955, vy = (p[1] - q[1]) * .955; q[0] = p[0]; q[1] = p[1]; p[0] += vx; p[1] += vy + G * DT * DT; }
        const end = r.on ? pinXY(r) : null; if (r.on && r.grab < 1) { // plugging back in: the loose end is drawn slowly towards its socket (about 1.6 s), then locks
          r.grab = Math.min(1, r.grab + DT / 1.6); const e = r.p[N - 1], k = .004 + .05 * r.grab * r.grab * (3 - 2 * r.grab); e[0] += (end[0] - e[0]) * k; e[1] += (end[1] - e[1]) * k;
          if (r.grab >= 1 && Math.hypot(end[0] - e[0], end[1] - e[1]) > 2) r.grab = .999; }
        for (let k = 0; k < ITER; k++) {
          r.p[0][0] = ax; r.p[0][1] = ay;
          if (end && r.grab >= 1) { const e = r.p[N - 1]; e[0] = end[0]; e[1] = end[1]; }
          for (let i = 0; i < N - 1; i++) { const a = r.p[i], b = r.p[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1e-6;
            if (d <= r.len) continue; // a cable pulls, it never pushes
            const df = (d - r.len) / d, wa = i === 0 ? 0 : 1, wb = i + 1 === N - 1 && end && r.grab >= 1 ? 0 : 1, sw = wa + wb || 1;
            a[0] += dx * df * wa / sw; a[1] += dy * df * wa / sw; b[0] -= dx * df * wb / sw; b[1] -= dy * df * wb / sw; }
          // bending stiffness: every point is pulled a little towards the middle of its two neighbours
          for (let i = 1; i < N - 1; i++) { if (i === N - 2 && end && r.grab >= 1) continue; const a0 = r.p[i - 1], b0 = r.p[i + 1], c = r.p[i];
            c[0] += ((a0[0] + b0[0]) / 2 - c[0]) * STIFF * .25; c[1] += ((a0[1] + b0[1]) / 2 - c[1]) * STIFF * .25; }
        }
      });
    };
    const path = (r, ox = 0, oy = 0, from = 0, to = 1) => { const p = r.p, a = Math.floor(from * (N - 1)), b = Math.ceil(to * (N - 1)); ctx.beginPath(); ctx.moveTo(p[a][0] + ox, p[a][1] + oy);
      for (let i = a + 1; i < b; i++) { const mx = (p[i][0] + p[i + 1][0]) / 2, my = (p[i][1] + p[i + 1][1]) / 2; ctx.quadraticCurveTo(p[i][0] + ox, p[i][1] + oy, mx + ox, my + oy); }
      ctx.lineTo(p[b][0] + ox, p[b][1] + oy); };
    // a point and its direction at a share t along the cable
    const at = (r, t) => { const f = t * (N - 1), i = Math.min(N - 2, Math.floor(f)), k = f - i, a = r.p[i], b = r.p[i + 1]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(b[1] - a[1], b[0] - a[0])]; };
    const T = 8;
    // film grain, made once, laid over the cables only
    const grain = document.createElement('canvas'); grain.width = grain.height = 128; { const g = grain.getContext('2d'), d = g.createImageData(128, 128); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }
    const layer = document.createElement('canvas'), lctx = layer.getContext('2d'); let grainPat = null;
    const draw = () => {
      if (layer.width !== cv.width || layer.height !== cv.height) { layer.width = cv.width; layer.height = cv.height; grainPat = lctx.createPattern(grain, 'repeat'); }
      const out = ctx; out.setTransform(1, 0, 0, 1, 0, 0); out.clearRect(0, 0, cv.width, cv.height);
      // shadows go straight onto the canvas; the cables are drawn on a layer, given grain, softened, then laid on top
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      // cast shadow: the light comes from above left, so the shadow falls down and to the right, soft and wide
      ctx.save(); ctx.filter = 'blur(9px)'; ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.lineWidth = T + 6; R.forEach((r) => { path(r, 14, 22); ctx.stroke(); }); ctx.restore();
      ctx.save(); ctx.filter = 'blur(2.5px)'; ctx.strokeStyle = 'rgba(0,0,0,.45)'; ctx.lineWidth = T; R.forEach((r) => { path(r, 4, 6); ctx.stroke(); }); ctx.restore();
      const main_ = ctx; lctx.setTransform(1, 0, 0, 1, 0, 0); lctx.clearRect(0, 0, layer.width, layer.height); lctx.setTransform(dpr, 0, 0, dpr, 0, 0); lctx.lineCap = 'round'; lctx.lineJoin = 'round'; ctx = lctx;
      R.forEach((r) => {
        // a round matt cable: soft dark grey, shaded from the lower edge to a dull lit edge
        [[T + 1.2, 'rgba(8,8,9,.9)', 0, 0], [T, '#1c1c1e', .5, .8], [T - 2, '#2a2a2c', -.3, -.4], [T - 4.5, '#353538', -.8, -1.2], [1.1, 'rgba(255,255,255,.12)', -1.5, -2.2]].forEach(([w, c, ox, oy]) => { ctx.strokeStyle = c; ctx.lineWidth = w; path(r, ox, oy); ctx.stroke(); });
        // braid: short slanted strands that turn with the cable
        let i = 0; ctx.lineCap = 'butt'; ctx.lineWidth = 1;
        for (let t = 0; t < 1; t += .006) { const [x, y, an] = at(r, t), nx = Math.cos(an + Math.PI / 2), ny = Math.sin(an + Math.PI / 2), tx = Math.cos(an), ty = Math.sin(an), sl = i++ % 2 ? 1.8 : -1.8;
          if (r.tears.some((w) => Math.abs(t - w.t) < w.len / 600)) continue;
          ctx.strokeStyle = i % 2 ? 'rgba(0,0,0,.35)' : 'rgba(255,255,255,.05)'; ctx.beginPath(); ctx.moveTo(x - nx * T * .42 - tx * sl, y - ny * T * .42 - ty * sl); ctx.lineTo(x + nx * T * .42 + tx * sl, y + ny * T * .42 + ty * sl); ctx.stroke(); }
        ctx.lineCap = 'round';
        // scuffs: worn, lighter patches where the jacket rubbed
        r.scuffs.forEach(([t, l, sd]) => { const [x, y, an] = at(r, Math.min(.97, t)); ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.fillStyle = `rgba(150,150,150,${.12 + l * .14})`; ctx.beginPath(); ctx.ellipse(0, sd * 1.6, 4 + l * 14, .8 + l, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); });
        // tears: the jacket split open, copper and coloured wires inside, frayed fibres standing out
        r.tears.forEach((w) => { const [x, y, an] = at(r, w.t); ctx.save(); ctx.translate(x, y); ctx.rotate(an + w.tilt * .2);
          ctx.fillStyle = '#050505'; ctx.beginPath(); ctx.ellipse(0, 0, w.len, T * .5 * w.open, 0, 0, Math.PI * 2); ctx.fill();
          const cols = ['#b87333', '#e3a35a', '#c9c9c9', '#e00b0b', '#2f6fd6'];
          for (let k = 0; k < w.wires; k++) { const yk = (k - (w.wires - 1) / 2) * (T * .8 * w.open / w.wires); ctx.strokeStyle = cols[k % cols.length]; ctx.lineWidth = 1.1;
            ctx.beginPath(); ctx.moveTo(-w.len * .9, yk); ctx.bezierCurveTo(-w.len * .3, yk + (k % 2 ? 1.2 : -1.2), w.len * .3, yk - (k % 2 ? 1.2 : -1.2), w.len * .9, yk); ctx.stroke(); }
          ctx.restore();
          ctx.strokeStyle = '#2a2a2b'; ctx.lineWidth = .8; w.fibres.forEach(([dt, side, l, bend]) => { const [fx, fy, fa] = at(r, Math.min(.99, w.t + dt)), n = fa + Math.PI / 2 * side;
            ctx.beginPath(); ctx.moveTo(fx + Math.cos(n) * T * .4, fy + Math.sin(n) * T * .4); ctx.quadraticCurveTo(fx + Math.cos(n) * (T * .4 + l * .6) + Math.cos(fa) * 3, fy + Math.sin(n) * (T * .4 + l * .6) + Math.sin(fa) * 3, fx + Math.cos(n + bend) * (T * .4 + l), fy + Math.sin(n + bend) * (T * .4 + l)); ctx.stroke(); }); });
        // the plug: a metal sleeve with grooves; once unplugged it hangs free with its pin showing
        const e = r.p[N - 1], pv = r.p[N - 3], an = Math.atan2(e[1] - pv[1], e[0] - pv[0]);
        ctx.save(); ctx.translate(e[0], e[1]); ctx.rotate(an);
        const g = ctx.createLinearGradient(0, -6, 0, 6); g.addColorStop(0, '#f4f4f4'); g.addColorStop(.3, '#a2a2a2'); g.addColorStop(.7, '#333'); g.addColorStop(1, '#888');
        ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-16, -6, 16, 12, 2.5); ctx.fill();
        ctx.fillStyle = 'rgba(0,0,0,.4)'; for (let k = 1; k < 5; k++) ctx.fillRect(-16 + k * 3.2, -6, .9, 12);
        if (!r.on) { ctx.fillStyle = '#c9c9c9'; ctx.fillRect(0, -1.6, 7, 3.2); ctx.fillStyle = '#777'; ctx.fillRect(0, .6, 7, 1); }
        ctx.restore();
      });
      ctx = main_;
      lctx.setTransform(1, 0, 0, 1, 0, 0); lctx.globalCompositeOperation = 'source-atop'; lctx.globalAlpha = .09; lctx.fillStyle = grainPat; lctx.fillRect(0, 0, layer.width, layer.height); lctx.globalAlpha = 1; lctx.globalCompositeOperation = 'source-over';
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = `blur(${(.45 * dpr).toFixed(2)}px) brightness(.88)`; ctx.drawImage(layer, 0, 0); ctx.filter = 'none';
    };
    const loop = (now) => {
      raf = 0; if (!visible) return;
      acc = Math.min(acc + (last ? (now - last) / 1000 : DT), .1); last = now;
      let moved = 0; while (acc >= DT) { step(); acc -= DT; }
      R.forEach((r) => r.p.forEach((p, i) => { moved = Math.max(moved, Math.abs(p[0] - r.q[i][0]) + Math.abs(p[1] - r.q[i][1])); }));
      draw();
      settled = moved < .02 ? settled + 1 : 0;
      if (settled < 30) raf = requestAnimationFrame(loop); else last = 0;
    };
    const wake = () => { settled = 0; if (!raf && visible) { last = 0; raf = requestAnimationFrame(loop); } };
    size();
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); }, { rootMargin: '0px 0px 100% 0px' }).observe(turn);
    ScrollTrigger.create({ trigger: turn, start: 'top 200%', end: 'bottom top', onUpdate: wake });
    const ro = new ResizeObserver(() => { size(); wake(); }); ro.observe(pin);
    cleanups.push(() => { ro.disconnect(); cancelAnimationFrame(raf); cv.remove(); R.forEach((r) => r.m.remove()); });
  }

  function openMenu() {
    if (!menu) return; lastFocus = document.activeElement; menu.classList.add('is-open'); menuBtn.setAttribute('aria-expanded', 'true'); menuBtn.firstChild.textContent = 'Close ';
    lenis?.stop(); html.classList.add('nav-red-open'); setTimeout(() => $('.menu-big a', menu)?.focus({ preventScroll: true }), 350);
  }
  function closeMenu(restore = true) {
    if (!menu?.classList.contains('is-open')) return; menu.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.firstChild.textContent = 'Menu ';
    lenis?.start(); html.classList.remove('nav-red-open'); if (restore) lastFocus?.focus?.({ preventScroll: true });
  }
  menuBtn?.addEventListener('click', () => (menu.classList.contains('is-open') ? closeMenu() : openMenu()));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
    if (e.key === 'Tab' && menu?.classList.contains('is-open')) {
      const f = [menuBtn, ...$$('a, button', menu)]; const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });

  // Forms shared by the footer and pages.
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const fieldErr = (input, msg) => { const e = $('#' + input.id + '-err') || input.closest('.field')?.querySelector('.err'); input.setAttribute('aria-invalid', msg ? 'true' : 'false'); if (e) e.textContent = msg || ''; return !msg; };
  window.BoneFieldErr = fieldErr;
  const bindNews = (f) => {
    if (f.dataset.bound) return; f.dataset.bound = '1';
    const inp = $('input[type=email]', f), btn = $('button[type=submit]', f);
    inp.addEventListener('input', () => inp.getAttribute('aria-invalid') === 'true' && EMAIL.test(inp.value.trim()) && fieldErr(inp, ''));
    f.addEventListener('submit', (e) => {
      e.preventDefault(); const v = inp.value.trim();
      if (!v) { fieldErr(inp, 'Enter your email address.'); sound('error'); inp.focus(); return; }
      if (!EMAIL.test(v)) { fieldErr(inp, 'This email looks incomplete. Check the part after @.'); sound('error'); inp.focus(); return; }
      fieldErr(inp, ''); btn.setAttribute('aria-busy', 'true');
      setTimeout(() => { f.classList.add('is-done'); btn.removeAttribute('aria-busy'); sound('success'); }, 450);
    });
  };
  $$('footer [data-news]').forEach(bindNews);

  // Live clock in the footer.
  const clocks = $$('[data-clock]');
  if (clocks.length) { const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Prague', hour: '2-digit', minute: '2-digit' }); const tick = () => clocks.forEach((c) => { c.textContent = f.format(new Date()); c.dateTime = new Date().toISOString(); }); tick(); setInterval(tick, 15000); }

  // Same-page anchors glide; back to top.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a || a.matches('.skip') || a.getAttribute('href') === '#') return;
    e.preventDefault();
    if (a.matches('[data-top]')) { jump(0); return; }
    const t = $(a.getAttribute('href')); if (t) jump(t);
  });

  /* ================= custom select: own listbox, inside the window, on top ================= */

  function enhanceSelect(sel) {
    if (sel.dataset.enhanced) return; sel.dataset.enhanced = '1';
    const id = sel.id || 'sel' + Math.random().toString(36).slice(2, 7);
    const wrap = document.createElement('div'); wrap.className = 'dd';
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'input dd-btn'; btn.id = id + '-btn';
    btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
    const label = $(`label[for="${sel.id}"]`); if (label) { label.htmlFor = btn.id; btn.setAttribute('aria-labelledby', `${label.id || (label.id = id + '-lbl')} ${btn.id}`); }
    const val = document.createElement('span'); val.className = 'dd-val';
    const chev = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); chev.setAttribute('viewBox', '0 0 16 16'); chev.setAttribute('class', 'dd-chev'); chev.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', 'M4 6l4 4 4-4'); chev.append(p); btn.append(val, chev);
    const list = document.createElement('ul'); list.className = 'dd-list'; list.setAttribute('role', 'listbox'); list.id = id + '-list'; list.tabIndex = -1;
    if (label) list.setAttribute('aria-labelledby', label.id);
    const opts = [...sel.options].map((o, i) => { const li = document.createElement('li'); li.setAttribute('role', 'option'); li.id = `${id}-o${i}`; li.dataset.i = i; li.textContent = o.textContent; list.append(li); return li; });
    sel.classList.add('vh'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
    sel.after(wrap); wrap.append(sel, btn, list);
    let active = sel.selectedIndex, open = false, typed = '', typedT;
    const sync = () => { val.textContent = sel.options[sel.selectedIndex]?.textContent || ''; opts.forEach((li, i) => li.setAttribute('aria-selected', String(i === sel.selectedIndex))); };
    const highlight = (i) => { active = Math.max(0, Math.min(opts.length - 1, i)); opts.forEach((li, j) => li.classList.toggle('is-active', j === active)); list.setAttribute('aria-activedescendant', opts[active].id); opts[active].scrollIntoView({ block: 'nearest' }); };
    const place = () => { // flip up when there is no room below, never wider than the window
      list.classList.remove('up'); const r = btn.getBoundingClientRect(), h = Math.min(list.scrollHeight, 280);
      if (innerHeight - r.bottom < h + 16 && r.top > innerHeight - r.bottom) list.classList.add('up');
    };
    const show = () => { if (open) return; open = true; wrap.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); place(); highlight(sel.selectedIndex); list.focus({ preventScroll: true }); sound('tap');
      if (!reduce) gsap.fromTo(list, { opacity: 0, y: list.classList.contains('up') ? 8 : -8, scale: .98 }, { opacity: 1, y: 0, scale: 1, duration: .35 }); };
    const hide = (focusBtn = true) => { if (!open) return; open = false; wrap.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); if (focusBtn) btn.focus({ preventScroll: true }); };
    const choose = (i) => { sel.selectedIndex = i; sel.dispatchEvent(new Event('change', { bubbles: true })); sync(); hide(); };
    btn.addEventListener('click', () => (open ? hide() : show()));
    btn.addEventListener('keydown', (e) => { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); show(); } });
    list.addEventListener('click', (e) => { const li = e.target.closest('[role=option]'); if (li) choose(+li.dataset.i); });
    list.addEventListener('pointermove', (e) => { const li = e.target.closest('[role=option]'); if (li && +li.dataset.i !== active) highlight(+li.dataset.i); });
    list.addEventListener('keydown', (e) => {
      const k = e.key;
      if (k === 'ArrowDown') highlight(active + 1); else if (k === 'ArrowUp') highlight(active - 1);
      else if (k === 'Home') highlight(0); else if (k === 'End') highlight(opts.length - 1);
      else if (k === 'Enter' || k === ' ') choose(active); else if (k === 'Escape') hide(); else if (k === 'Tab') { hide(false); return; }
      else if (k.length === 1) { typed += k.toLowerCase(); clearTimeout(typedT); typedT = setTimeout(() => (typed = ''), 600); const i = opts.findIndex((o) => o.textContent.toLowerCase().startsWith(typed)); if (i > -1) highlight(i); }
      else return;
      e.preventDefault();
    });
    list.addEventListener('focusout', (e) => { if (!wrap.contains(e.relatedTarget)) hide(false); });
    document.addEventListener('pointerdown', (e) => { if (open && !wrap.contains(e.target)) hide(false); });
    sel.addEventListener('change', sync);
    sync();
  }
  window.BoneSelect = enhanceSelect;

  /* ================= page: set up after every load or route change ================= */

  let cleanups = [], mm = null;
  const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); cleanups.push(() => t.removeEventListener(ev, fn, o)); };


  // Detail sheets: grow out of the thing that opened them, the backdrop fades in, the content follows; closing runs
  // it backwards into the same place. Shared by the bento cards and the parts field.
  const toward = (d, from) => { const a = from.getBoundingClientRect(), z = d.getBoundingClientRect();
    return { x: a.left + a.width / 2 - (z.left + z.width / 2), y: a.top + a.height / 2 - (z.top + z.height / 2), scale: Math.max(.2, a.width / z.width) }; };
  function sheetOpen(d, from) {
    d.showModal(); lenis?.stop(); d._from = from; d._closing = false;
    requestAnimationFrame(() => d.classList.add('is-open'));
    if (reduce) return;
    const kids = $$('.sheet-in > *, .sheet-close, .c-pins', d);
    gsap.timeline()
      .fromTo(d, { ...toward(d, from), opacity: 0 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: .75, ease: 'expo.out' })
      .fromTo(kids, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .6, stagger: .06, ease: 'expo.out', clearProps: 'opacity,transform' }, .15);
  }
  function sheetClose(d) {
    if (d._closing || !d.open) return; d._closing = true; d.classList.remove('is-open');
    const done = () => { d.close(); gsap.set(d, { clearProps: 'all' }); };
    if (reduce || !d._from) return done();
    gsap.timeline({ onComplete: done })
      .to($$('.sheet-in > *, .sheet-close', d), { opacity: 0, y: 10, duration: .2, stagger: .03, ease: 'power2.in' })
      .to(d, { ...toward(d, d._from), opacity: 0, duration: .55, ease: 'expo.inOut' }, .1);
  }
  function sheetWire(d) {
    $('[data-close]', d).addEventListener('click', () => sheetClose(d));
    d.addEventListener('cancel', (e) => { e.preventDefault(); sheetClose(d); });
    d.addEventListener('click', (e) => { if (e.target === d) sheetClose(d); });
    d.addEventListener('close', () => { lenis?.start(); gsap.set($$('.sheet-in > *, .sheet-close', d), { clearProps: 'opacity,transform' }); d._from?.focus({ preventScroll: true }); });
  }

  let gen = 0;
  const idle = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 120 }) : (f) => setTimeout(f, 16);

  // A page starts in two parts: what the first screen needs runs at once, everything else runs in small slices
  // when the browser is idle, so the first frames never wait on work for sections far below. The returned promise
  // settles when all of it is in place. `gate` is when the page may start to move: after the preloader, or as the
  // route cover leaves.
  function initPage(gate = Promise.resolve(), now = false) {
    const my = ++gen; mm = gsap.matchMedia();
    const main = $('#main'), tasks = [], task = (f) => tasks.push(f);
    gate = gate.then(() => imgReady($('.hero-robot img, .p-hero img', main), 900)); // the first picture is there before the page moves
    $$('img').forEach((i) => i.complete && i.naturalWidth && i.classList.add('is-in'));

    // Nav colour follows the section under it.
    $$('[data-theme]', main).filter((s) => !s.closest('dialog')).forEach((s) => ScrollTrigger.create({
      trigger: s, start: 'top 40px', end: 'bottom 40px', refreshPriority: -1, onToggle: (self) => self.isActive && setTheme(s.dataset.theme),
    }));
    ScrollTrigger.create({ trigger: 'footer', start: 'top 40px', refreshPriority: -1, onToggle: (self) => self.isActive && setTheme('dark') });
    setTheme($('[data-theme]', main)?.dataset.theme || 'dark');

    // Headlines rise line by line, with a slight lean that straightens as they land.
    $$('[data-rise]', main).forEach((h) => {
      const l = $$('.rise-line > span', h); if (!l.length || reduce) return;
      ScrollTrigger.create({ trigger: h, start: 'top 90%', once: true, refreshPriority: -1, onEnter: () => gate.then(() =>
        gsap.fromTo(l, { yPercent: 110, y: 0, rotation: 2.5, transformOrigin: '0% 100%' }, { yPercent: 0, rotation: 0, duration: 1.2, stagger: .08, ease: 'expo.out' })) });
    });

    // First screen: the hero photo opens from below, the background settles, the small print follows.
    const hero = $('.hero', main), ph = $('.p-hero', main);
    if (hero && !reduce) {
      const bgWrap = $('.hero-bg', hero), bg = $('img', bgWrap), rob = $('.hero-robot', hero), robImg = $('img', rob), bits = $$('.hero-top > *, .hero-foot > *, .hero-stat, .hero-mark', hero);
      gate.then(() => {
        [bgWrap, rob, ...bits].forEach((e) => e.classList.add('rv-on'));
        gsap.timeline({ defaults: { ease: 'expo.out' } })
          .fromTo(bgWrap, { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'power2.out' }, 0)
          .fromTo(bg, { scale: 1.3 }, { scale: 1.08, duration: 2.4 }, 0)
          .fromTo(rob, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut' }, .1)
          .fromTo(robImg, { scale: 1.25, yPercent: 6 }, { scale: 1, yPercent: 0, duration: 2 }, .2)
          .fromTo(bits, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1, stagger: .06 }, .7)
          .add(() => gsap.set(rob, { clearProps: 'clipPath' }));
      });
    } else if (ph && !reduce) {
      const w = $('.bgimg', ph), im = $('img', w), lead = $('.lead', ph);
      gate.then(() => {
        [w, lead].forEach((e) => e?.classList.add('rv-on'));
        gsap.timeline({ defaults: { ease: 'expo.out' } })
          .fromTo(w, { opacity: 0, clipPath: 'inset(14% 18% 14% 18% round 28px)' }, { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.6, ease: 'expo.inOut' }, 0)
          .fromTo(im, { scale: 1.45 }, { scale: 1.18, duration: 2.2 }, 0)
          .fromTo(lead, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1 }, .75)
          .add(() => gsap.set(w, { clearProps: 'clipPath' }));
      });
    }

    // Pinned sections first, top to bottom, so every trigger below them measures the page with its pins in place.
    task(() => {
    // Sideways sections on wide screens.
    mm.add('(min-width: 761px) and (prefers-reduced-motion: no-preference)', () => {
      const day = $('[data-day]', main), track = $('[data-day-track]', main);
      if (day && track) {
        const dist = () => track.scrollWidth - innerWidth;
        const tw = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: day, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .8, invalidateOnRefresh: true } });
        $$('[data-day-img] img', track).forEach((im) => gsap.fromTo(im, { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: im.parentNode, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } }));
      }
      const hc = $('[data-hcase]', main), ht = $('[data-hcase-track]', main);
      if (hc && ht) {
        const dist = () => ht.scrollWidth - innerWidth;
        gsap.to(ht, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: hc, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .8, invalidateOnRefresh: true } });
        // It arrives as a smaller window and grows to fill the screen just as it pins.
        if (!reduce) gsap.fromTo($('.hcase-pin', hc), { scale: .78, borderRadius: 40 }, { scale: 1, borderRadius: 0, ease: 'none',
          scrollTrigger: { trigger: hc, start: 'top 95%', end: 'top top', scrub: true } });
      }
    });
    });

    task(() => {
    // Words ink in with scroll.
    if (!reduce) $$('[data-fill]', main).forEach((el) => {
      const walk = (node, dim) => [...node.childNodes].flatMap((n) => {
        if (n.nodeType === 3) return n.textContent.split(/(\s+)/).filter(Boolean).map((w) => { if (/^\s+$/.test(w)) return document.createTextNode(w); const s = document.createElement('span'); s.className = 'w' + (dim ? ' w-dim' : ''); s.textContent = w; return s; });
        const c = n.cloneNode(false); c.append(...walk(n, true)); return [c];
      });
      el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
      el.replaceChildren(...walk(el, false));
      gsap.fromTo($$('.w', el), { opacity: .18 }, { opacity: 1, ease: 'none', stagger: .1, scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
    });
    });

    // Hero depth: drift on scroll.
    task(() => {
      const stage = $('[data-tilt-stage]', main);
      if (!stage || reduce) return;
      const robot = $('[data-depth]', stage), bg = $('.hero-bg img', main);
      gsap.to(bg, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to(robot, { yPercent: 10, scale: .94, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      // The hero stays put and sinks back into the dark while the next section slides up over it.
      const hero = $('.hero', main), shade = $('.hero-shade', hero);
      gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true, pin: true, pinSpacing: false } })
        .to(stage, { scale: .86, yPercent: 4, ease: 'none' }, 0)
        .to(shade, { opacity: .75, ease: 'none' }, 0);
      pixelHover(stage);
      $$('.model:not(.model-all)', main).forEach((card) => pixelHover(card, { pic: '.model-pic img', posY: .5, wash: 'card' }));
    });

    task(() => {
    // Zoom through the O.
    const zoom = $('[data-zoom]', main);
    if (zoom && !reduce) {
      const word = $('[data-zoom-word]', zoom), under = $('[data-zoom-under]', zoom);
      // The zoom aims at the middle of the O's counter, measured from the glyph's ink (not its line box), and the word
      // slides so that point ends in the middle of the screen.
      const pin = word.parentElement, aim = { x: 0, y: 0, dx: 0, dy: 0, s: 60 };
      const origin = () => {
        const o = $('[data-zoom-o]', word), cs = getComputedStyle(o), m = document.createElement('canvas').getContext('2d');
        m.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; const t = m.measureText('O');
        const lead = (o.offsetHeight - (t.fontBoundingBoxAscent + t.fontBoundingBoxDescent)) / 2, base = o.offsetTop + lead + t.fontBoundingBoxAscent;
        aim.x = o.offsetLeft + (t.actualBoundingBoxRight - t.actualBoundingBoxLeft) / 2; aim.y = base - (t.actualBoundingBoxAscent - t.actualBoundingBoxDescent) / 2;
        aim.dx = pin.clientWidth / 2 - (word.offsetLeft + aim.x); aim.dy = pin.clientHeight / 2 - (word.offsetTop + aim.y);
        // the counter's own size, read from the drawn glyph: the zoom must end with the hole wider than the screen
        const F = 400, cv = document.createElement('canvas'), c2 = cv.getContext('2d', { willReadFrequently: true }); cv.width = F * 1.4; cv.height = F * 1.4;
        c2.font = `${cs.fontStyle} ${cs.fontWeight} ${F}px ${cs.fontFamily}`; c2.textBaseline = 'alphabetic'; c2.fillText('O', F * .2, F * 1.1); const mm = c2.measureText('O');
        const d = c2.getImageData(0, 0, cv.width, cv.height).data, ink = (x, y) => d[(y * cv.width + x) * 4 + 3] > 128;
        let x0 = 0, x1 = 0, mx = 0, my = Math.round(F * 1.1 - (mm.actualBoundingBoxAscent - mm.actualBoundingBoxDescent) / 2);
        for (let x = 0; x < cv.width; x++) if (ink(x, my)) { if (!x0) x0 = x; x1 = x; }
        mx = Math.round((x0 + x1) / 2); let a = mx, b = mx; while (a > 0 && !ink(a, my)) a--; while (b < cv.width && !ink(b, my)) b++;
        let c = my, e = my; while (c > 0 && !ink(mx, c)) c--; while (e < cv.height && !ink(mx, e)) e++;
        const k = parseFloat(cs.fontSize) / F, hw = Math.max(1, (b - a) * k), hh = Math.max(1, (e - c) * k);
        // the counter's centre from the same scan, relative to where the glyph starts (x) and to its baseline (y)
        aim.x = o.offsetLeft + ((a + b) / 2 - F * .2) * k; aim.y = base - (F * 1.1 - (c + e) / 2) * k;
        aim.dx = pin.clientWidth / 2 - (word.offsetLeft + aim.x); aim.dy = pin.clientHeight / 2 - (word.offsetTop + aim.y);
        aim.s = Math.hypot(pin.clientWidth / hw, pin.clientHeight / hh) * 1.08; // the counter, an ellipse, covers the corners too
        gsap.set(word, { transformOrigin: `${aim.x}px ${aim.y}px` }); };
      origin(); document.fonts?.ready.then(() => { origin(); ScrollTrigger.refresh(); }); on(window, 'resize', origin);
      // the three figures rise in once, the first time the picture is open, and then stay: they are not tied to the
      // scrub, so a refresh, a fast scroll or scrolling back can never play their fade a second time
      const stats = $$('[data-zoom-stats] > div', under); let shown = false;
      gsap.set(stats, { yPercent: 60, opacity: 0 });
      const showStats = () => { if (shown) return; shown = true; gsap.to(stats, { yPercent: 0, opacity: 1, stagger: .08, duration: .7, ease: 'expo.out', overwrite: true }); };
      gsap.timeline({ scrollTrigger: { trigger: zoom, start: 'top top', end: 'bottom bottom', scrub: .6, invalidateOnRefresh: true, onUpdate: (st) => { if (st.progress > .74) showStats(); } } })
        // first the O slides to the middle, then it grows around its own centre, so the ring stays even
        .to(word, { x: () => aim.dx, y: () => aim.dy, ease: 'power2.inOut', duration: .22 }, 0)
        .to(word, { scale: () => aim.s, ease: 'power2.in', duration: .8 }, 0)
        .to(under, { opacity: 1, ease: 'none', duration: .3 }, .5)
        .to(word, { opacity: 0, ease: 'none', duration: .14 }, .66)
        .from($('img', under), { scale: 1.3, ease: 'none', duration: .5 }, .5)
        .to({}, { duration: .24 }, .76);
    }
    });

    task(() => {
    // Robot index: a photo follows the pointer.
    const card = $('[data-follow-card]', main);
    if (card && fine && !reduce) {
      // the card lives on the body while this page is open, so no section edge can clip it
      document.body.append(card); cleanups.push(() => card.remove());
      const im = $('img', card), xTo = gsap.quickTo(card, 'x', { duration: .6, ease: 'power3' }), yTo = gsap.quickTo(card, 'y', { duration: .6, ease: 'power3' });
      // Scrolling moves the rows under a still pointer without a pointerleave, so after every scroll we look again
      // at what is really under the pointer, and hide the photo unless it is a row.
      let px = -1, py = -1, cur = null;
      const hide = () => { cur = null; gsap.to(card, { opacity: 0, scale: .85, rotation: 0, duration: .4, overwrite: 'auto' }); };
      // every row tilts its photo its own way, so moving between rows swings the card
      const TILT = [-14, 5, -19], rows = $$('[data-follow]', main);
      const show = (a) => { if (cur === a) return; cur = a; im.src = a.dataset.follow; gsap.to(card, { opacity: 1, scale: 1, rotation: TILT[rows.indexOf(a) % TILT.length], duration: .7, ease: 'back.out(1.6)', overwrite: 'auto' }); };
      $$('[data-follow]', main).forEach((a) => {
        a.addEventListener('pointerenter', (e) => { px = e.clientX; py = e.clientY; xTo(px + 40); yTo(py); show(a); });
        a.addEventListener('pointerleave', hide);
        a.addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY; xTo(px + 40); yTo(py); });
      });
      const check = () => { if (!cur) return; const a = px < 0 ? null : document.elementFromPoint(px, py)?.closest('[data-follow]'); if (a && main.contains(a)) show(a); else hide(); };
      addEventListener('scroll', check, { passive: true }); cleanups.push(() => removeEventListener('scroll', check));
    }
    });

    task(() => {
    // Turn: the robot rotates with scroll, callouts arrive around it.
    const turn = $('[data-turn]', main);
    if (turn && !reduce) {
      const st = $('[data-turn-stage]', turn), calls = $$('[data-callout]', turn);
      const place = () => calls.forEach((c) => gsap.set(c, { left: '50%', top: '50%', xPercent: +c.dataset.x < 0 ? -100 : 0, x: (+c.dataset.x / 100) * Math.min(innerWidth * .5, 560), y: (+c.dataset.y / 100) * innerHeight }));
      place(); on(window, 'resize', place);
      const shadow = document.createElement('i'); shadow.className = 'turn-shadow'; shadow.setAttribute('aria-hidden', 'true'); st.before(shadow);
      const face = () => { const r = gsap.getProperty(st, 'rotationY') * Math.PI / 180, sc = gsap.getProperty(st, 'scale'); shadow.style.setProperty('--face', (Math.max(.06, Math.abs(Math.cos(r))) * sc).toFixed(3)); };
      gsap.timeline({ scrollTrigger: { trigger: turn, start: 'top top', end: 'bottom bottom', scrub: 1 }, onUpdate: face })
        .fromTo(st, { rotationY: -24, rotationX: 8, scale: .86 }, { rotationY: 180, rotationX: -4, scale: 1, ease: 'none', duration: 1, onStart: face })
        .to(calls, { opacity: 1, stagger: .08, duration: .12, ease: 'none' }, .25)
        .to($('.turn-word .h-mega', turn), { xPercent: -18, ease: 'none', duration: 1 }, 0);
      if (fine && matchMedia('(min-width: 861px)').matches) ropes(turn, st);
    }
    });

    task(() => {
    // Numbers count up once.
    if (!reduce) $$('[data-count-to]', main).forEach((b) => {
      const end = parseFloat(b.dataset.countTo), dec = (b.dataset.countTo.split('.')[1] || '').length;
      if (!end) return;
      const o = { v: 0 }; b.textContent = (0).toFixed(dec);
      gsap.to(o, { v: end, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 92%', once: true }, onUpdate: () => (b.textContent = o.v.toFixed(dec)) });
    });
    });

    task(() => {
    // Parallax photos.
    if (!reduce) $$('[data-parallax] img', main).forEach((im) => gsap.fromTo(im, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: im.closest('[data-parallax]'), start: 'top bottom', end: 'bottom top', scrub: true } }));
    });

    task(() => {
    // Bento cards open into a sheet that grows out of them.
    $$('[data-sheet]', main).forEach((b) => b.addEventListener('click', () => {
      const d = $(`[data-sheet-for="${b.dataset.sheet}"]`, main); if (d) sheetOpen(d, b);
    }));
    $$('dialog.sheet:not([data-xg-sheet])', main).forEach(sheetWire);
    });

    task(() => {
    // Steps with a sticky picture.
    const steps = $('[data-steps]', main);
    if (steps) {
      const imgs = $$('[data-step-img]', steps), items = $$('[data-step]', steps);
      const set = (i) => { items.forEach((x, j) => x.classList.toggle('is-on', j === i)); imgs.forEach((x, j) => x.classList.toggle('is-on', j <= i)); };
      set(0);
      items.forEach((li, i) => ScrollTrigger.create({ trigger: li, start: 'top 60%', end: 'bottom 60%', onToggle: (s) => s.isActive && set(i) }));
    }
    });

    task(() => {
    // Accordion with a measured height (no ScrollTrigger refresh, so the page never jumps).
    $$('[data-acc] details', main).forEach((d) => {
      // The wanted state lives in a class, not in d.open: d.open stays true while the answer is closing,
      // so fast clicks always flip the wanted state and the height animates from wherever it is now.
      const s = $('summary', d), a = $('.a', d);
      d.classList.toggle('is-open', d.open);
      const set = (open) => {
        if (d.classList.contains('is-open') === open) return;
        d.classList.toggle('is-open', open);
        if (reduce) { d.open = open; return; }
        const from = d.open ? a.offsetHeight : 0;
        gsap.killTweensOf(a);
        if (open) { d.open = true; gsap.fromTo(a, { height: from }, { height: 'auto', duration: .5, ease: 'power3.out', onComplete: () => gsap.set(a, { clearProps: 'height' }) }); }
        else gsap.fromTo(a, { height: from }, { height: 0, duration: .4, ease: 'power3.out', onComplete: () => { if (!d.classList.contains('is-open')) { d.open = false; gsap.set(a, { clearProps: 'height' }); } } });
      };
      d._set = set;
      s.addEventListener('click', (e) => {
        e.preventDefault();
        const open = !d.classList.contains('is-open');
        // only one answer open at a time in each list
        if (open) $$('details', d.closest('[data-acc]')).forEach((o) => { if (o !== d) o._set?.(false); });
        set(open);
      });
    });
    });

    task(() => {
    // 3D tilt on cards (pointer only).
    if (fine && !reduce) $$('[data-tilt]', main).forEach((c) => {
      const rx = gsap.quickTo(c, 'rotationX', { duration: .8, ease: 'power3' }), ry = gsap.quickTo(c, 'rotationY', { duration: .8, ease: 'power3' });
      gsap.set(c, { transformPerspective: 900 });
      c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - .5) * 8); rx(-((e.clientY - r.top) / r.height - .5) * 8); });
      c.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });
    });

    task(() => {
    // Robots page: the jump bar marks the robot you are reading.
    const rnav = $('[data-rnav]', main);
    if (rnav) $$('[data-rnav-link]', rnav).forEach((a) => { const sec = $('#' + a.dataset.rnavLink, main); if (!sec) return;
      ScrollTrigger.create({ trigger: sec, start: 'top 45%', end: 'bottom 45%', refreshPriority: -1, onToggle: (st) => { if (st.isActive) { $$('[data-rnav-link]', rnav).forEach((x) => x.removeAttribute('aria-current')); a.setAttribute('aria-current', 'true'); rnav.scrollTo?.({ left: a.offsetLeft - 16, behavior: 'smooth' }); } else a.removeAttribute('aria-current'); } }); });
    // The jump bar starts in the middle and slides to the left edge once you reach the first robot.
    if (rnav && !reduce && matchMedia('(min-width: 861px)').matches) {
      
      // Docked, it sits inside the photo's corner: inset by a fixed gap, its radius the photo's radius minus that gap.
      const stage = $('.rb-stage', main), GAP = 14;
      const rad = () => Math.max(8, parseFloat(getComputedStyle(stage).borderTopLeftRadius) - GAP);
      // Docked from the first robot until the compare table, where it moves back to the middle.
      const dock = (on) => gsap.to(rnav, { x: on ? stage.getBoundingClientRect().left + GAP - rnav.getBoundingClientRect().left + gsap.getProperty(rnav, 'x') : 0, '--rr': on ? rad() + 'px' : '16px', duration: .8, ease: 'expo.inOut', overwrite: true });
      const cmp = $('#compare', main);
      const topAt = () => `top ${parseFloat(getComputedStyle(rnav.parentElement).top) + parseFloat(getComputedStyle(rnav.parentElement).paddingTop || 0) - GAP}px`;
      ScrollTrigger.create({ trigger: stage, start: topAt, endTrigger: cmp || stage, end: cmp ? 'top 60%' : 'max', invalidateOnRefresh: true, refreshPriority: -1,
        onToggle: (st) => dock(st.isActive), onRefresh: (st) => gsap.set(rnav, { x: 0, '--rr': '16px' }) && st.isActive && dock(true) });
    }
    // Ready to be taken care of stays put and sinks back while the next section slides up over it, like the home hero.
    $$('[data-sink]', main).forEach((sec) => { if (reduce) return;
      gsap.timeline({ scrollTrigger: { trigger: sec, start: 'bottom bottom', end: 'bottom top', scrub: true, pin: true, pinSpacing: false } })
        .to($('[data-sink-in]', sec), { scale: .86, yPercent: 4, ease: 'none' }, 0)
        .to($('.sink-shade', sec), { opacity: .75, ease: 'none' }, 0); });
    // Ready to be taken care of: words rise out of a blur as the section scrolls in.
    const ready = $('[data-ready]', main);
    if (ready && !reduce) gsap.fromTo($$('.rw > span', ready), { yPercent: 110, opacity: 0, filter: 'blur(18px)' }, { yPercent: 0, opacity: 1, filter: 'blur(0px)', stagger: .08, ease: 'power2.out',
      scrollTrigger: { trigger: ready, start: 'top 80%', end: 'center 55%', scrub: .6, refreshPriority: -1 } });
    // Technology head: the two layers of strokes drift at different speeds as you scroll.
    traces($('[data-traces]', main));
    // Let them do it: the pie fills when it comes into view.
    const pie = $('[data-pie]', main);
    if (pie && !reduce) { const v = +pie.dataset.pie; gsap.set(pie, { strokeDasharray: '0 100' }); ScrollTrigger.create({ trigger: pie, start: 'top 90%', once: true, refreshPriority: -1, onEnter: () => gate.then(() => gsap.to(pie, { strokeDasharray: `${v} 100`, duration: 1.6, delay: .3, ease: 'expo.out' })) }); }

    // Shop filter with Flip.
    const filter = $('[data-filter]', main);
    if (filter) {
      const cards = $$('[data-cards] .card', main), status = $('[data-filter-status]', main);
      filter.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        $$('button', filter).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        const state = Flip.getState(cards);
        cards.forEach((c) => (c.hidden = b.dataset.f !== 'all' && c.dataset.kind !== b.dataset.f));
        Flip.from(state, { duration: reduce ? 0 : .6, ease: 'expo.out', absolute: true, onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: .94 }, { opacity: 1, scale: 1, duration: .5 }), onLeave: (els) => gsap.to(els, { opacity: 0, scale: .94, duration: .25 }) });
        const n = cards.filter((c) => !c.hidden).length; status.textContent = `${n} robot${n > 1 ? 's' : ''} shown`;
      });
    }
    });

    task(() => {
    // Product viewer: the tabs below (or arrow keys) switch views; no dragging.
    $$('[data-viewer]', main).forEach((v) => {
      const ims = $$('img', v), tabs = $$('[data-viewer-tabs] button', v.parentNode); let i = 0;
      $('[data-viewer-tabs]', v.parentNode)?.style.setProperty('--n', ims.length);
      const show = (n) => { i = (n + ims.length) % ims.length; ims.forEach((x, j) => x.classList.toggle('is-on', j === i)); tabs.forEach((t, j) => t.setAttribute('aria-selected', String(j === i))); };
      tabs.forEach((t, j) => t.addEventListener('click', () => show(j)));
      v.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { show(i + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { show(i - 1); e.preventDefault(); } });
    });
    });

    task(() => {
    // Finishes: the photo wipes to the chosen one.
    const sw = $('[data-swatches]', main);
    if (sw) {
      const pic = $('[data-colour-pic]', main), buy = $('[data-buy-link]', main);
      sw.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b || b.getAttribute('aria-pressed') === 'true') return;
        $$('button', sw).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        const next = pic && $(`[data-colour-img="${b.dataset.colour}"]`, pic), cur = pic && $('img.is-on', pic);
        cur?.classList.remove('is-on'); next?.classList.add('is-on');
        if (next && !reduce) gsap.fromTo(next, { clipPath: 'inset(0 0 0 100%)', scale: 1.08 }, { clipPath: 'inset(0 0 0 0%)', scale: 1, duration: 1, ease: 'expo.inOut' });
        if (buy) { const u = new URL(buy.href, location.href); u.searchParams.set('c', b.dataset.colour); buy.href = u.pathname.split('/').pop() + u.search; }
      });
    }
    });

    task(() => {
    // Roadmap line fills as you read.
    const tl = $('[data-timeline]', main);
    if (tl) {
      const head = $('.head', tl);
      const last = () => { const l = $$('li', tl).at(-1); if (l) tl.style.setProperty('--tl-e', l.offsetTop + 11.5 + 'px'); }; // the centre of the last ring
      last(); const ro = new ResizeObserver(last); ro.observe(tl); cleanups.push(() => ro.disconnect());
      ScrollTrigger.create({ trigger: tl, start: 'top 60%', end: 'bottom 60%', onUpdate: (s) => head.style.setProperty('--p', s.progress.toFixed(3)) });
      $$('li', tl).forEach((li) => ScrollTrigger.create({ trigger: li, start: 'top 60%', onEnter: () => li.classList.add('is-on'), onLeaveBack: () => li.classList.remove('is-on') }));
      if (!reduce) $$('li', tl).forEach((li, i) => gsap.from(li, { x: i % 2 ? 40 : -40, opacity: 0, duration: 1, scrollTrigger: { trigger: li, start: 'top 88%', once: true } }));
    }
    });

    task(() => {
    // Look closer: an infinite field of parts. Drag in any direction with momentum; tiles near the centre come
    // into focus; the page scroll drifts the field; a part opens into a sheet that grows out of its tile.
    const xg = $('[data-xg]', main);
    if (xg) {
      const tiles = $$('[data-xg-tile]', xg), cols = 9, rows = Math.ceil(tiles.length / cols), gap = 20;
      let x = 0, y = 0, vx = 0, vy = 0, drag = null, moved = 0, cw = 0, ch = 0, W = 0, H = 0, raf = 0;
      const measure = () => { const t = tiles[0]; cw = t.offsetWidth + gap; ch = t.offsetHeight + gap; W = cols * cw; H = rows * ch; };
      const render = () => {
        const R = xg.getBoundingClientRect(), cx = R.width / 2, cy = R.height / 2, maxD = Math.hypot(cx, cy);
        tiles.forEach((t, i) => {
          const c = i % cols, r = Math.floor(i / cols), off = (c % 2) * ch * .45;
          const px = ((c * cw + x) % W + W) % W - cw, py = ((r * ch + off + y) % H + H) % H - ch;
          const d = Math.hypot(px + cw / 2 - cx, py + ch / 2 - cy) / maxD, f = Math.max(0, 1 - d * 1.4);
          t.style.transform = `translate3d(${px}px, ${py}px, 0) scale(${(.86 + f * .14).toFixed(3)})`;
          t.style.setProperty('--f', f.toFixed(3));
        });
      };
      const loop = () => { if (!drag) { x += vx; y += vy; vx *= .93; vy *= .93; } render(); raf = drag || Math.abs(vx) + Math.abs(vy) > .05 ? requestAnimationFrame(loop) : 0; };
      const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
      measure(); render();
      on(window, 'resize', () => { measure(); render(); });
      const touch = (e) => e.pointerType === 'touch';
      xg.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, t: touch(e) }; moved = 0; vx = vy = 0; if (!drag.t) xg.setPointerCapture(e.pointerId); xg.classList.add('is-drag'); kick(); });
      xg.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag.x, dy = drag.t ? 0 : e.clientY - drag.y; x += dx; y += dy; vx = dx; vy = dy; moved += Math.abs(dx) + Math.abs(dy); drag.x = e.clientX; drag.y = e.clientY; });
      const end = () => { drag = null; xg.classList.remove('is-drag'); if (reduce) vx = vy = 0; kick(); };
      xg.addEventListener('pointerup', end); xg.addEventListener('pointercancel', end); xg.addEventListener('pointerleave', () => drag && !drag.t && end());
      xg.addEventListener('wheel', (e) => { const dx = e.deltaX || (e.shiftKey ? e.deltaY : 0); if (!dx) return; e.preventDefault(); x -= dx; render(); }, { passive: false });
      xg.addEventListener('keydown', (e) => { const k = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!k || e.target !== xg) return; e.preventDefault(); vx = k[0] * 16; vy = k[1] * 16; kick(); });
      if (!reduce) ScrollTrigger.create({ trigger: xg, start: 'top bottom', end: 'bottom top', onUpdate: (s) => { y -= s.getVelocity() / 260; render(); } });
      if (!reduce) { gsap.set(tiles, { opacity: 0 }); tiles.forEach((t) => t.classList.add('rv-on')); ScrollTrigger.create({ trigger: xg, start: 'top 85%', once: true, refreshPriority: -1, onEnter: () => gate.then(() => gsap.to(tiles, { opacity: 1, duration: .9, ease: 'power2.out', stagger: { each: .025, from: 'center' }, clearProps: 'opacity' })) }); }
      // Open a card: the whole section fills with red from the card, big white words in the middle.
      const sec = xg.closest('.xg-sec'), panel = $('[data-xg-panel]', main), pin = $('.xg-panel-in', panel); let from = null;
      const at = (t) => { const a = t.getBoundingClientRect(), b = sec.getBoundingClientRect(); return `${a.left - b.left + a.width / 2}px ${a.top - b.top + a.height / 2}px`; };
      const openPanel = (t) => {
        from = t; $('[data-xg-title]', panel).textContent = t.dataset.title; $('[data-xg-fact]', panel).textContent = t.dataset.fact;
        panel.hidden = false; $('[data-xg-close]', panel).focus({ preventScroll: true });
        if (reduce) return;
        gsap.timeline().fromTo(panel, { clipPath: `circle(0% at ${at(t)})` }, { clipPath: `circle(150% at ${at(t)})`, duration: .9, ease: 'expo.inOut' })
          .fromTo(pin.children, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .7, stagger: .07, ease: 'expo.out' }, .35);
      };
      const closePanel = () => {
        if (panel.hidden) return;
        const done = () => { panel.hidden = true; gsap.set([panel, ...pin.children], { clearProps: 'all' }); from?.focus({ preventScroll: true }); };
        if (reduce) return done();
        // closing: the panel shrinks towards the close button in the top right corner and fades as it goes
        gsap.timeline({ onComplete: done }).to(pin.children, { opacity: 0, y: -8, duration: .18, stagger: .02, ease: 'power2.in' })
          .to(panel, { scale: .35, opacity: 0, borderRadius: 40, transformOrigin: '96% 4%', duration: .45, ease: 'power3.inOut' }, .05);
      };
      // With the pointer captured by the field, the click lands on the field, not the card: find the card under the pointer.
      // Keyboard Enter or Space still clicks the card itself.
      xg.addEventListener('click', (e) => {
        if (moved > 6) return;
        const t = e.target.closest?.('[data-xg-tile]') || document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-xg-tile]');
        if (t && xg.contains(t)) openPanel(t);
      });
      $('[data-xg-close]', panel).addEventListener('click', closePanel);
      panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePanel(); });
      cleanups.push(() => cancelAnimationFrame(raf));
    }
    });

    task(() => {
    // Forms on the page.
    $$('[data-news]', main).forEach(bindNews);
    $$('select.input', main).forEach(enhanceSelect);
    const cf = $('[data-contact]', main);
    if (cf) {
      const msg = $('#c-msg', cf), count = $('[data-count-msg]', cf);
      msg?.addEventListener('input', () => { if (count) count.textContent = `${msg.value.length} / 1000`; if (msg.getAttribute('aria-invalid') === 'true' && msg.value.trim().length > 4) fieldErr(msg, ''); });
      $$('input', cf).forEach((i) => i.addEventListener('input', () => i.getAttribute('aria-invalid') === 'true' && i.value.trim() && fieldErr(i, '')));
      cf.addEventListener('submit', (e) => {
        e.preventDefault(); const n = $('#c-name'), m = $('#c-email');
        const ok = [fieldErr(n, n.value.trim() ? '' : 'Enter your name.'), fieldErr(m, EMAIL.test(m.value.trim()) ? '' : 'Enter an email we can answer to.'), fieldErr(msg, msg.value.trim().length > 4 ? '' : 'Write a few words about your question.')];
        if (ok.includes(false)) { sound('error'); cf.querySelector('[aria-invalid="true"]').focus(); return; }
        const b = $('button[type=submit]', cf); b.setAttribute('aria-busy', 'true');
        setTimeout(() => { b.removeAttribute('aria-busy'); cf.classList.add('is-done'); $('.done', cf).focus?.(); sound('success'); }, 500);
      });
    }
    $$('[data-reserve]', main).forEach((a) => a.addEventListener('click', () => sound('tap')));
    });

    // Things arrive as they scroll in (see reveals), and the pictures of the next sections load just ahead of you.
    task(() => reveals(main, gate));
    Promise.race([gate.then(() => imgReady($('.hero img, .p-hero img', main), 1500)), wait(2500)]).then(() => { if (my === gen) ahead(main); });

    // After a route change the cover hides the work, so everything runs at once and the cover can leave right away.
    if (now) { tasks.forEach((f) => { try { f(); } catch (err) { console.error(err); } }); ScrollTrigger.refresh(); return Promise.resolve(); }
    return new Promise((done) => {
      const next = (dl) => {
        if (my !== gen) return done();
        do { const f = tasks.shift(); if (!f) { ScrollTrigger.refresh(); return done(); } try { f(); } catch (err) { console.error(err); } }
        while (dl && dl.timeRemaining && dl.timeRemaining() > 8 && tasks.length);
        idle(next);
      };
      idle(next);
    });
  }

  // Load the pictures of a section before it scrolls into view, one section ahead at a time.
  function ahead(main) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      $$('img[loading="lazy"]', e.target).forEach((im) => { im.loading = 'eager'; });
    }), { rootMargin: '0px 0px 200% 0px' });
    [...main.children, $('footer')].forEach((x) => x && io.observe(x));
    cleanups.push(() => io.disconnect());
    // Once the first screen has settled, the rest trickles in behind, two at a time in page order, so a fast scroll
    // still finds pictures waiting. Not on a data saver or a very slow line.
    const c = navigator.connection; if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return;
    const my = gen;
    const trickle = () => {
      if (my !== gen) return;
      const next = $$('img[loading="lazy"]', main).filter((i) => !i.complete).slice(0, 2); if (!next.length) return;
      next.forEach((i) => { i.loading = 'eager'; });
      Promise.all(next.map((i) => imgReady(i, 4000))).then(() => setTimeout(trickle, 120));
    };
    setTimeout(trickle, 2500);
  }

  // Scroll reveals. One family of moves: rise and fade for text and rows, a lift with a little tilt for cards, a
  // frame that opens for pictures, a line that draws across for the index, masked lines for headings. Each plays
  // once, never before the page is allowed to move, and hands the element back to its own CSS when it lands.
  // The selectors match the hidden states in bone.css (loading and motion).
  const RV = {
    up: '.tech-pic, .co-stats > div, .build-c, .cy-cell, .letdo, .models > *, .rb-intro > *, .rb-block, .rb-big, .sec-head > .lead, .page-head .lead, .page-head .two-tone, .page-head .shop-bar, .stat, .acc details, .acc > p, .spec-rows > div, .contact-points li, .contact .panel, .crumbs, .seg, .viewer-tabs, .table-scroll, .col-text > p, .swatches, .learn-text > *, .prose > *, .news-form, .foot-top > div, .foot-tiles > div, .foot-bottom, .day-intro > p, .foot-line, .foot-sign .btn',
    card: '.cards .card, .bento > .card',
    frame: '.bento .big, .ph-frame, .viewer, .tiles .tile, .rb-stage, .rb-spec-pic',
    line: '.index li',
    mark: '.foot-sign .mark',
    rebus: '.rebus > *',
    split: 'main h2.h-2:not([data-rise]), main h2.h-3:not([data-rise])',
  };
  const play = (els, from, to) => {
    els.forEach((e) => e.classList.add('rv-on'));
    return gsap.fromTo(els, { ...from, transition: 'none' }, { ...to, overwrite: 'auto', onComplete: () => gsap.set(els, { clearProps: 'transition,transform,opacity,visibility,clipPath' }) });
  };
  function reveals(main, gate) {
    if (reduce) return;
    const fresh = (sel) => $$(sel).filter((e) => !e.classList.contains('rv-on') && !e.closest('dialog, .hero, .p-hero, .day-card, [data-hcase-track]'));
    const nets = [];
    const batch = (sel, fn, start = 'top 88%') => {
      const els = fresh(sel); if (!els.length) return; nets.push([els, fn]);
      ScrollTrigger.batch(els, { start, once: true, interval: .08, refreshPriority: -1, onEnter: (b) => gate.then(() => { b = b.filter((e) => !e.classList.contains('rv-on')); if (b.length) fn(b); }) });
    };
    const radius = (el) => getComputedStyle(el).borderTopLeftRadius || '0px';

    batch(RV.up, (b) => play(b, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 1.1, stagger: .07, ease: 'expo.out' }));
    batch(RV.card, (b) => {
      play(b, { opacity: 0, y: 70, rotationX: -10, transformPerspective: 1200, transformOrigin: '50% 0%' }, { opacity: 1, y: 0, rotationX: 0, duration: 1.3, stagger: .1, ease: 'expo.out' });
      const ims = b.map((c) => $('.ph img', c)).filter(Boolean);
      if (ims.length) gsap.fromTo(ims, { scale: 1.25, transition: 'none' }, { scale: 1, duration: 1.8, stagger: .1, ease: 'expo.out', clearProps: 'transform,transition' });
    });
    batch(RV.frame, (b) => b.forEach((el, i) => {
      const r = radius(el), im = el.matches('.bento .big') && $('img', el);
      // The frame opens and the photo settles as one move: same length, same curve, and only once the photo is
      // decoded, so a lazy picture never pops in halfway or races ahead of its frame.
      const run = () => {
        play([el], { opacity: 1, clipPath: `inset(10% 7% 10% 7% round ${r})` }, { clipPath: `inset(0% 0% 0% 0% round ${r})`, duration: 1.5, delay: i * .1, ease: 'power3.inOut' });
        if (im) gsap.fromTo(im, { scale: 1.14, opacity: 0, transition: 'none' }, { scale: 1, opacity: 1, duration: 1.5, delay: i * .1, ease: 'power3.inOut', clearProps: 'transform,transition,opacity' });
      };
      if (im && !im.complete) { gsap.set(el, { clipPath: `inset(10% 7% 10% 7% round ${r})` }); im.loading = 'eager'; Promise.race([im.decode?.().catch(() => 0), wait(900)]).then(run); } else run();
    }), 'top 92%');
    batch(RV.line, (b) => {
      play(b, { opacity: 1, clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, stagger: .12, ease: 'expo.inOut' });
      gsap.fromTo(b.map((li) => $('.n', li)).filter(Boolean), { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.2, stagger: .12, delay: .25, ease: 'expo.out', clearProps: 'transform,opacity' });
    });
    batch(RV.mark, (b) => play(b, { opacity: 0, rotation: -90, scale: .6 }, { opacity: 1, rotation: 0, scale: 1, duration: 1.4, ease: 'expo.out' }));
    batch(RV.rebus, (b) => {
      play(b, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .9, stagger: .05, ease: 'expo.out' });
      // The picture pills open sideways from a closed circle; the border is drawn by the pill itself, so nothing clips it.
      b.filter((el) => el.matches('.rb-img, .rb-ico')).forEach((el, i) => {
        gsap.set(el, { transition: 'none' }); gsap.fromTo(el, { aspectRatio: 1 }, { aspectRatio: el.classList.contains('rb-ico') ? 1.15 : 1.6, duration: 1.3, delay: .25 + i * .12, ease: 'expo.inOut', clearProps: 'aspectRatio,transition' });
        const im = $('img, svg', el); if (im) gsap.fromTo(im, { scale: 1.35 }, { scale: 1, duration: 1.6, delay: .25 + i * .12, ease: 'expo.out', clearProps: 'transform' });
      });
    }, 'top 85%');

    // Headings: lines rise out of a mask. Splits again on resize and when the font arrives, keeping its progress.
    if (window.SplitText) fresh(RV.split).forEach((h) => {
      const st = SplitText.create(h, { type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true, onSplit: (self) => (h._rv = gsap.fromTo(self.lines, { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: .08, ease: 'expo.out', paused: !h._played })) });
      h.classList.add('rv-on'); cleanups.push(() => st.revert());
      ScrollTrigger.create({ trigger: h, start: 'top 88%', once: true, refreshPriority: -1, onEnter: () => gate.then(() => { h._played = true; h._rv?.play(); }) });
    });
    else fresh(RV.split).forEach((h) => h.classList.add('rv-on'));

    // Net for the first screen: whatever sits in view once the page has settled is shown, even if a trigger
    // was measured before fonts or images moved it, so a page never waits for a scroll to appear.
    const g0 = gen, firstScreen = () => gate.then(() => { if (g0 !== gen) return; ScrollTrigger.update(); const H = innerHeight;
      nets.forEach(([els, fn]) => { const left = els.filter((e) => e.isConnected && !e.classList.contains('rv-on') && e.getBoundingClientRect().top < H); if (left.length) fn(left); });
      $$('main h1, main h2').forEach((h) => { if (h._rv && !h._played && h.getBoundingClientRect().top < H) { h._played = true; h._rv.play(); } }); });
    setTimeout(firstScreen, 900); setTimeout(firstScreen, 2200);
    // At the very end of the page some rows can never climb to their start line: show whatever is left.
    ScrollTrigger.create({ start: () => ScrollTrigger.maxScroll(window) - 4, end: 'max', once: true, refreshPriority: -2, onEnter: () => gate.then(() => {
      nets.forEach(([els, fn]) => { const left = els.filter((e) => e.isConnected && !e.classList.contains('rv-on')); if (left.length) fn(left); });
      $$('main h2').forEach((h) => { if (h._rv && !h._played) { h._played = true; h._rv.play(); } });
    }) });
  }

  function teardown() {
    gen++;
    cleanups.forEach((f) => { try { f(); } catch (err) { console.error(err); } }); cleanups = [];
    mm?.revert();
    ScrollTrigger.getAll().forEach((t) => t.kill());
    gsap.globalTimeline.getChildren(true, true, false).forEach((t) => t.kill());
  }

  /* ================= router: pages swap under a cover, never a blank reload ================= */

  const cache = new Map();
  const same = (u) => u.origin === location.origin && /(\.html|\/[^./]*)$/.test(u.pathname);
  // One name per page whatever the spelling: /robots, /robots.html; / and /index.html.
  const key = (p) => p.replace(/\.html$/, '').replace(/\/index$/, '/');
  const clean = (u) => { const c = new URL(u.href); c.pathname = key(c.pathname); return c; };
  if (key(location.pathname) !== location.pathname) history.replaceState(history.state, '', clean(location).href);
  const fetchPage = (href) => { const k = clean(new URL(href)).href.split('#')[0]; if (!cache.has(k)) cache.set(k, fetch(k, { credentials: 'same-origin' }).then((r) => (r.ok ? r.text() : Promise.reject(r.status)))); return cache.get(k); };
  const prefetch = (e) => { const a = e.target.closest?.('a[href]'); if (!a || a.target === '_blank') return; const u = new URL(a.href, location.href); if (same(u) && key(u.pathname) !== key(location.pathname)) fetchPage(u.href).catch(() => cache.delete(u.href.split('#')[0])); };
  document.addEventListener('pointerover', prefetch, { passive: true });
  document.addEventListener('focusin', prefetch);
  document.addEventListener('touchstart', prefetch, { passive: true });

  const live = document.createElement('p'); live.className = 'vh'; live.setAttribute('aria-live', 'polite'); document.body.append(live);
  const makeCover = () => { const c = document.createElement('div'); c.className = 'cover'; c.setAttribute('aria-hidden', 'true'); c.replaceChildren(...Array.from({ length: innerWidth < 640 ? 3 : 5 }, () => document.createElement('i'))); document.body.append(c); return c; };
  const loadedScripts = new Set($$('script[src]').map((s) => new URL(s.src, location.href).pathname));
  let busy = false;

  // Last resort after a page change: anything in or above the window that is still hidden by an intro that never
  // ran is shown as it is meant to end up, so a page is never left blank.
  function rescue() {
    const H = innerHeight, all = Object.values(RV).join(', ');
    $$(all, $('#main')).forEach((el) => { if (el.classList.contains('rv-on') || el.getBoundingClientRect().top > H) return;
      const cs = getComputedStyle(el); if (+cs.opacity > .05 && cs.visibility !== 'hidden' && cs.clipPath === 'none') return;
      gsap.killTweensOf(el); gsap.set(el, { clearProps: 'opacity,visibility,transform,clipPath,filter' }); el.classList.add('rv-on'); });
    $$('#main .split-line', document).forEach((l) => { if (l.getBoundingClientRect().top < H && +gsap.getProperty(l, 'yPercent') > 50) gsap.set(l, { yPercent: 0 }); });
  }

  async function go(url, push = true) {
    if (busy) return; busy = true; closeMenu(false);
    lenis?.stop(); // wheel momentum must not carry the next page down while it is swapped in
    const c = reduce ? null : makeCover();
    // last guard: if the cover is somehow still up long after, load the page the ordinary way
    if (c) setTimeout(() => { if (c.isConnected) location.href = url.href; }, 7000);
    // The cover never holds the page hostage: if animation frames are throttled, a timer finishes the step.
    if (c) gsap.to('#main', { y: -60, opacity: .4, duration: .55, ease: 'power3.in' }); // the old page eases away under the cover
    const coverIn = c ? Promise.race([new Promise((r) => gsap.fromTo(c.children, { yPercent: 100, y: 0 }, { yPercent: 0, y: 0, duration: .5, ease: 'expo.inOut', stagger: .035, onComplete: r })), wait(900).then(() => gsap.set(c.children, { yPercent: 0, y: 0 }))]) : Promise.resolve();
    let text;
    try { [text] = await Promise.all([fetchPage(url.href), coverIn]); } catch { busy = false; location.href = url.href; return; }
    // Whatever goes wrong while the new page is put in place (a browser quirk, a script error), the visitor never
    // stays behind the cover: the page is loaded the ordinary way instead.
    try {
      const doc = new DOMParser().parseFromString(text, 'text/html'), next = doc.getElementById('main');
      if (!next) { busy = false; location.href = url.href; return; }
      teardown();
      document.title = doc.title;
      for (const sel of ['meta[name="description"]', 'link[rel="canonical"]', 'meta[property="og:title"]', 'meta[property="og:description"]']) { const a = $(sel), b = doc.querySelector(sel); if (a && b) a.replaceWith(b.cloneNode(true)); }
      $('#main').replaceWith(document.adoptNode(next));
      $$('.nav a[href], #menu a[href]').forEach((a) => { key(new URL(a.href).pathname) === key(url.pathname) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
      if (push) history.pushState({ bone: 1 }, '', clean(url).href);
      // Page scripts (checkout) load once, then init themselves.
      for (const s of doc.querySelectorAll('script[src]')) {
        const p = new URL(s.getAttribute('src'), url.href).pathname;
        if (!loadedScripts.has(p)) { loadedScripts.add(p); await new Promise((r) => { const n = document.createElement('script'); n.src = s.getAttribute('src'); n.onload = n.onerror = r; document.body.append(n); }); }
      }
      lenis?.start(); jump(0, false); window.scrollTo(0, 0); lenis?.stop();
      nav?.classList.remove('is-hidden', 'is-docked');
      // The new page sets itself up under the cover (at most 1.2 s), then its intro plays as the cover leaves.
      let open; const gate = new Promise((r) => (open = r));
      try { initPage(gate, true); } catch (err) { console.error(err); }
      $('#main').focus({ preventScroll: true }); live.textContent = doc.title;
      // scrolling comes back once the new page is in place; a page that is still scrolled or hidden then gets rescued
    // a link with a #section lands there: the jump happens after the layout is measured, and nothing sends the page back to the top
    setTimeout(() => { lenis?.start(); ScrollTrigger.refresh(); let t = url.hash && $(url.hash);
      // a hidden heading inside a pinned section (the horizontal system tour) stands for the whole section: go to its start
      const pinSec = t && t.classList.contains('vh') && t.closest('[data-hcase], section'); if (pinSec) t = pinSec;
      if (t) { if (lenis) lenis.scrollTo(t, { offset: pinSec ? 0 : ($('[data-rnav]') ? -170 : -80), immediate: true, force: true }); else t.scrollIntoView(); }
      else lenis?.scrollTo(0, { immediate: true, force: true }); }, c ? 500 : 0);
    [1300, 2600, 4500].forEach((t) => setTimeout(rescue, t));
    if (c) { gsap.to(c.children, { yPercent: -100, duration: .65, ease: 'expo.inOut', stagger: .035, onComplete: () => c.remove() }); setTimeout(() => c.remove(), 1400); setTimeout(open, 60); }
      else open();
    } catch (err) { console.error(err); c?.remove(); busy = false; location.href = url.href; return; }
    busy = false;
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (!same(url) || a.getAttribute('href').startsWith('#')) return;
    if (key(url.pathname) === key(location.pathname) && url.search === location.search) { if (url.hash) { e.preventDefault(); const t = $(url.hash); if (t) jump(t); } return; }
    e.preventDefault(); go(url);
  });
  addEventListener('popstate', () => go(new URL(location.href), false));
  history.scrollRestoration = 'manual';
  history.replaceState({ bone: 1 }, '');

  initPage(firstRun);
  html.classList.add('is-ready');
  addEventListener('load', () => ScrollTrigger.refresh());
})();
