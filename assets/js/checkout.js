// Pre-order checkout: three steps, a live summary, a draft that survives a reload, no double submit.
// Concept site: the reservation is kept in this browser only (localStorage), nothing is sent.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const form = $('[data-checkout]'); if (!form) return;
  const ROBOTS = {
    one: { name: 'BONE One', price: 18900, ships: 'Autumn 2027', img: 'photo-1625314868143-20e93ce3ff33' },
    arm: { name: 'BONE Arm', price: 4900, ships: 'Spring 2027', img: 'photo-1535378273068-9bb67d5beacd' },
    mini: { name: 'BONE Mini', price: 1290, ships: 'Winter 2026', img: 'photo-1737644467636-6b0053476bb2' },
  };
  const FIN = { steel: 'Brushed steel', graphite: 'Graphite', bone: 'Bone white' };
  const eur = (n) => '€' + n.toLocaleString('en-GB');
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sound = (n) => window.BoneSound && BoneSound.play(n);
  const err = (i, m) => (window.BoneFieldErr ? BoneFieldErr(i, m) : !m);
  const panels = $$('[data-panel]', form), stepsEl = $$('[data-co-steps] li', form);
  let step = 0, finish = 'steel';
  const DRAFT = 'bone-draft';

  // Start from the link (?m=arm&c=graphite) or a saved draft.
  const q = new URLSearchParams(location.search);
  let draft = {}; try { draft = JSON.parse(sessionStorage.getItem(DRAFT) || '{}'); } catch {}
  const model0 = ROBOTS[q.get('m')] ? q.get('m') : draft.model;
  if (model0 && ROBOTS[model0]) $(`#m-${model0}`).checked = true;
  finish = FIN[q.get('c')] ? q.get('c') : (FIN[draft.finish] ? draft.finish : 'steel');
  for (const k of ['name', 'email', 'zip', 'country']) if (draft[k] && form.elements[k]) form.elements[k].value = draft[k];
  if (typeof draft.care === 'boolean') form.elements.care.checked = draft.care;

  const data = () => ({ model: form.elements.model.value, finish, care: form.elements.care.checked, setup: form.elements.setup.checked,
    name: form.elements.name.value.trim(), email: form.elements.email.value.trim(), country: form.elements.country.value, zip: form.elements.zip.value.trim(), news: form.elements.news.checked });
  const save = () => { try { sessionStorage.setItem(DRAFT, JSON.stringify(data())); } catch {} };

  const sum = () => {
    const d = data(), r = ROBOTS[d.model];
    $('[data-sum-model]').textContent = r.name; $('[data-sum-finish]').textContent = FIN[d.finish]; $('[data-sum-ships]').textContent = r.ships;
    $('[data-sum-price]').textContent = eur(r.price + (d.care ? 390 : 0)); $('[data-sum-care-row]').hidden = !d.care;
    const im = $('[data-sum-img]'), src = `https://images.unsplash.com/${r.img}?w=800&h=600&fit=crop&auto=format&q=70&sat=-100`;
    if (im.getAttribute('src') !== src) { im.src = src; im.alt = r.name; if (!reduce && window.gsap) gsap.fromTo(im, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: .6 }); }
    $$('[data-finish]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.finish === d.finish)));
    save();
  };

  const go = (n) => {
    const from = panels[step]; step = n; const to = panels[step];
    stepsEl.forEach((li, i) => { li.toggleAttribute('aria-current', i === step); if (i === step) li.setAttribute('aria-current', 'step'); li.classList.toggle('is-done', i < step); });
    if (step === 2) review();
    from.hidden = true; to.hidden = false;
    if (!reduce && window.gsap) gsap.from(to, { x: 24, opacity: 0, duration: .5, ease: 'expo.out' });
    const h = to.querySelector('input, select, button'); h?.focus({ preventScroll: true });
    form.closest('section').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  const validate1 = () => {
    const n = form.elements.name, m = form.elements.email, z = form.elements.zip;
    const ok = [err(n, n.value.trim().length > 1 ? '' : 'Enter your full name.'),
      err(m, !m.value.trim() ? 'Enter your email address.' : EMAIL.test(m.value.trim()) ? '' : 'This email looks incomplete. Check the part after @.'),
      err(z, /^[0-9A-Za-z][0-9A-Za-z \-]{2,9}$/.test(z.value.trim()) ? '' : 'Enter the postcode, for example 110 00.')];
    if (ok.includes(false)) { sound('error'); form.querySelector('[aria-invalid="true"]').focus(); return false; }
    return true;
  };

  const review = () => {
    const d = data(), r = ROBOTS[d.model];
    const rows = [['Robot', r.name], ['Finish', FIN[d.finish]], ['Set-up', d.setup ? 'Technician, included' : 'I will set it up'], ['BONE Care', d.care ? '3 years, €390' : 'No'],
      ['Name', d.name], ['Email', d.email], ['Delivery', `${d.zip}, ${d.country}`], ['Ships', r.ships], ['Planned price', eur(r.price + (d.care ? 390 : 0))], ['Due today', '€0']];
    $('[data-review]').replaceChildren(...rows.map(([a, b]) => { const div = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = a; dd.textContent = b; div.append(dt, dd); return div; }));
  };

  form.addEventListener('change', sum);
  form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') err(e.target, ''); save(); });
  $$('[data-finish]').forEach((b) => b.addEventListener('click', () => { finish = b.dataset.finish; sum(); }));
  $('[data-co-finish]').addEventListener('keydown', (e) => { // radio group arrows
    const bs = $$('[data-finish]'), i = bs.findIndex((b) => b.dataset.finish === finish);
    const n = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (n) { e.preventDefault(); const b = bs[(i + n + bs.length) % bs.length]; finish = b.dataset.finish; b.focus(); sum(); }
  });
  $$('[data-next]').forEach((b) => b.addEventListener('click', () => { if (step === 1 && !validate1()) return; go(step + 1); }));
  $$('[data-back]').forEach((b) => b.addEventListener('click', () => go(step - 1)));

  let sent = false;
  form.addEventListener('submit', (e) => {
    e.preventDefault(); if (sent) return;
    if (step < 2) { if (step === 1 && !validate1()) return; go(step + 1); return; }
    const t = form.elements.terms;
    if (!err(t, t.checked ? '' : 'Tick this to reserve. Reserving is free and you can cancel any time.')) { sound('error'); t.focus(); return; }
    sent = true; const btn = $('[data-submit]'); btn.setAttribute('aria-busy', 'true');
    const d = data(), code = 'BN-' + [...crypto.getRandomValues(new Uint8Array(3))].map((x) => x.toString(16).padStart(2, '0')).join('').toUpperCase() + '-' + d.model.toUpperCase();
    setTimeout(() => {
      try { const list = JSON.parse(localStorage.getItem('bone-reservations') || '[]'); list.push({ code, model: d.model, finish: d.finish, at: Date.now() }); localStorage.setItem('bone-reservations', JSON.stringify(list)); sessionStorage.removeItem(DRAFT); } catch {}
      window.BoneCount?.();
      panels.forEach((p) => (p.hidden = true)); $('[data-co-steps]').hidden = true;
      const s = $('[data-success]'); s.hidden = false; $('[data-code]').textContent = code; $('[data-success-email]').textContent = d.email;
      s.focus(); sound('success');
      if (!reduce && window.gsap) gsap.from(s, { y: 24, opacity: 0, duration: .8, ease: 'expo.out' });
    }, 650);
  });
  sum();
})();
