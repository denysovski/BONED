// Page bodies. Copy follows ProUI: short headings, real facts only, nothing invented about people or customers.
import { IMG, ROBOTS, SITE, esc, eur, img, arrow, plus, chip } from './lib.mjs';

const R = Object.fromEntries(ROBOTS.map((r) => [r.slug, r]));
const lines = (...l) => l.map((x) => `<span class="rise-line"><span>${x}</span></span>`).join('');

/* ------------------------------------------------------------------ home */
export const home = () => ({
  file: 'index.html', loader: true,
  title: '', description: 'BONE makes home robots that tidy, carry and keep watch, with all thinking done on the robot. Reserve one free; pay nothing until it ships.',
  schema: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'BONE', url: SITE.url, logo: SITE.url + '/assets/icon-512.png' }),
  body: `
<section class="hero" data-theme="dark" aria-labelledby="h-hero">
  <div class="hero-bg" aria-hidden="true">${img('outside', { w: 2000, ratio: 16 / 9, eager: true, alt: '', sizes: '100vw' })}</div>
  <div class="hero-frame marks" data-tilt-stage>
    <div class="hero-top"><p class="meta">Pre-orders open<br>Pay nothing until it ships</p><p class="meta">Designed in Prague<br>Concept 2026</p></div>
    <h1 class="h-1" id="h-hero" data-rise>${lines('Robots that', 'live quietly', 'at home')}</h1>
    <div class="hero-robot" data-depth="1">${img('chest', { w: 1400, ratio: 4 / 5, eager: true, sizes: '(max-width: 860px) 100vw, 60vw' })}</div>
    <div class="hero-stat" data-hero-stat><b>6<span class="unit">h</span></b><span class="meta">Runtime, BONE One</span><br><br><b>23<span class="unit">dB</span></b><span class="meta">When idle</span></div>
    <div class="hero-foot">
      <p>BONE builds home robots that tidy, carry and keep watch. Every model thinks on the robot itself, so nothing it sees leaves your home.</p>
      <div class="hero-actions"><a class="btn line" href="robots.html">See the robots</a>${chip('Reserve free', 'preorder.html', 'red')}</div>
    </div>
  </div>
</section>

<section class="sec" data-theme="dark" aria-label="What BONE does">
  <div class="wrap grid">
    <p class="meta" style-x>Why BONE</p>
    <p class="two-tone" data-fill>A robot for the chores that never end. <span>It learns your home in a day, works while you sleep and never sends a picture anywhere.</span></p>
  </div>
</section>

<section class="zoom" data-zoom data-theme="dark" aria-label="Three robots, one system">
  <div class="zoom-pin">
    <div class="zoom-under" data-zoom-under>${img('group', { w: 2000, ratio: 16 / 9, alt: '', sizes: '100vw' })}<p class="h-2">Three robots. One quiet system.</p></div>
    <p class="zoom-word" data-zoom-word aria-hidden="true"><span>B</span><span data-zoom-o>O</span><span>N</span><span>E</span></p>
  </div>
</section>

<section class="sec" data-theme="dark" aria-labelledby="h-line">
  <div class="wrap">
    <div class="label-col" style-x><h2 class="meta" id="h-line">The robots</h2><p class="lead">Pick the one your home needs. Each works alone and all three work together.</p></div>
    <ul class="index" data-index>
      ${ROBOTS.map((r) => `<li><a href="robot-${r.slug}.html" data-follow="${esc(imgUrlFor(r.hero))}"><span class="n">${esc(r.name)}</span><span class="k dim">${esc(r.line)}</span><span class="p meta">From ${eur(r.price)}<br>Ships ${esc(r.ships)}</span><span class="go" aria-hidden="true">${arrow}</span></a></li>`).join('\n      ')}
    </ul>
  </div>
  <div class="follow" data-follow-card aria-hidden="true"><img alt="" src="${imgUrlFor('chest')}" width="600" height="750"></div>
</section>

<section class="turn" data-turn data-theme="dark" aria-labelledby="h-turn">
  <div class="turn-pin">
    <div class="turn-word" aria-hidden="true"><span class="h-mega">One</span></div>
    <h2 class="vh" id="h-turn">BONE One, front and back</h2>
    <div class="turn-stage" data-turn-stage>
      <div class="turn-layer" aria-hidden="true"></div><div class="turn-layer l2" aria-hidden="true"></div>
      <div class="turn-card">${img('chest', { w: 900, ratio: 3 / 4, sizes: '(max-width: 760px) 70vw, 460px' })}</div>
      <div class="turn-card back">${img('stand', { w: 900, ratio: 3 / 4, sizes: '(max-width: 760px) 70vw, 460px' })}</div>
    </div>
    <p class="callout" data-callout data-x="-78" data-y="-30"><b>34</b> degrees of freedom</p>
    <p class="callout" data-callout data-x="40" data-y="-18"><b>6</b> depth cameras</p>
    <p class="callout" data-callout data-x="-70" data-y="22"><b>11</b> joints in each hand</p>
    <p class="callout" data-callout data-x="44" data-y="28"><b>2.1 kWh</b> swappable battery</p>
  </div>
</section>

<section class="sec-tight" data-theme="dark" aria-label="BONE One in numbers">
  <div class="wrap stats">
    ${R.one.stats.map(([n, u, l]) => `<div class="stat"><b data-count-to="${n}">${n}</b><span>${esc(l)}${u ? ` <span class="unit">[${esc(u)}]</span>` : ''}</span></div>`).join('')}
  </div>
</section>

<section class="sec day" data-day data-theme="dark" aria-labelledby="h-day">
  <div class="day-track" data-day-track>
    <div class="day-intro"><h2 class="h-2" id="h-day">A day with BONE One</h2><p class="dim">It works around you, not in your way. Scroll sideways through an ordinary Tuesday.</p></div>
    ${[['07:10', 'Breakfast cleared', 'Plates to the rack, crumbs off the table, coffee machine refilled.', 'profile'],
       ['10:30', 'Laundry folded', 'Out of the dryer, folded by type and carried to the right shelves.', 'full'],
       ['14:00', 'Delivery taken in', 'Groceries to the fridge and the pantry, cold things first.', 'hand'],
       ['19:00', 'Table set', 'Set for the people at home tonight, cleared when you stand up.', 'neck'],
       ['23:30', 'House checked', 'Doors locked, windows closed, then back to the dock to charge.', 'stand']]
      .map(([t, h, p, k]) => `<article class="day-card"><div class="ph" data-day-img>${img(k, { w: 900, ratio: 4 / 5, lazy: false, sizes: '(max-width: 760px) 100vw, 640px' })}</div><time class="meta">${t}</time><h3>${h}</h3><p>${p}</p></article>`).join('\n    ')}
  </div>
</section>

<section class="sec" data-theme="light" aria-labelledby="h-tech">
  <div class="wrap">
    <div class="grid" style-x><h2 class="h-2 h-plain" id="h-tech" data-rise>${lines('Built to be trusted', 'in a living room')}</h2></div>
    <div class="bento" data-bento>
      <div class="big">${img('mech2', { w: 1400, ratio: 4 / 3, sizes: '(max-width: 860px) 100vw, 66vw' })}<div class="cap"><h3>Thinks on the robot</h3><p class="cap-p">Maps, faces and voices are processed inside the robot. No cloud account is needed to use it.</p></div></div>
      ${[['hands', 'Hands that feel', 'Force sensing in every finger, so a glass and a pan get different grips.'],
         ['privacy', 'A real camera shutter', 'A physical cover you can see, and a light whenever a camera is on.'],
         ['quiet', 'Quiet by design', 'Belt-driven joints keep it at 23 dB when idle, quieter than a fridge.'],
         ['safe', 'Stops on touch', 'Soft limits on force and speed near people, pets and children.']]
        .map(([k, h, p], i) => `<button class="card ${i < 2 ? 'w2' : 'w3'}" type="button" data-sheet="${k}"><span class="plus" aria-hidden="true">${plus}</span>${icon(k)}<span><h3>${h}</h3><p>${p}</p></span></button>`).join('\n      ')}
    </div>
  </div>
  ${sheets()}
</section>

<section class="sec" data-theme="dark" aria-labelledby="h-steps">
  <div class="wrap">
    <div class="label-col" style-x><h2 class="meta" id="h-steps">How pre-orders work</h2><p class="lead">Three steps, and you pay nothing until the robot is ready to ship.</p></div>
    <div class="steps" data-steps>
      <div class="steps-pic" aria-hidden="true">${['face', 'mech', 'full'].map((k, i) => img(k, { w: 1000, ratio: 4 / 5, alt: '', sizes: '(max-width: 860px) 100vw, 40vw', attrs: `data-step-img="${i}"` })).join('')}</div>
      <ol class="steps-list">
        <li data-step="0"><h3 class="h-3">Reserve free</h3><p class="dim">Choose a robot and a colour. We keep your place in the queue. No card, no deposit.</p></li>
        <li data-step="1"><h3 class="h-3">Confirm when ready</h3><p class="dim">When your robot is ready to ship, we write to you with the final price and date. Confirm or cancel with one click.</p></li>
        <li data-step="2"><h3 class="h-3">Delivered and set up</h3><p class="dim">A technician brings it home, maps the rooms with you and stays until it works.</p></li>
      </ol>
    </div>
  </div>
</section>

<section class="sec" data-theme="dark" aria-labelledby="h-faq">
  <div class="wrap grid">
    <h2 class="h-2" id="h-faq">Questions</h2>
    <div class="acc" data-acc>${faq().slice(0, 4).join('')}<p><a class="tlink" href="support.html"><span>All questions</span> ${arrow}</a></p></div>
  </div>
</section>

<section aria-label="Next steps" data-theme="dark">
  <div class="tiles"><a class="tile marks" href="robots.html"><span class="t-label">Explore robots ${arrow}</span></a><a class="tile red marks" href="preorder.html"><span class="t-label">Reserve free ${arrow}</span></a></div>
</section>

${newsletter()}
`});

const imgUrlFor = (k) => `https://images.unsplash.com/${IMG[k].id}?w=600&h=750&fit=crop&auto=format&q=70&sat=-100`;

function icon(k) {
  const d = {
    hands: 'M8 22V12a2 2 0 0 1 4 0v6M12 12V8a2 2 0 0 1 4 0v10M16 10a2 2 0 0 1 4 0v8M20 13a2 2 0 0 1 4 0v5c0 5-3 8-8 8h-1c-3 0-5-1-7-4l-3-5a2 2 0 0 1 3-2l3 3',
    privacy: 'M4 16s4-8 12-8 12 8 12 8-4 8-12 8S4 16 4 16Z M16 12a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z M5 5l22 22',
    quiet: 'M6 13h5l6-5v16l-6-5H6z M22 12c1.5 1.2 1.5 6.8 0 8 M26 9c3 3 3 11 0 14',
    safe: 'M16 4l10 4v7c0 7-4.5 11-10 13C10.5 26 6 22 6 15V8z M11 16l3.5 3.5L21 13',
  }[k];
  return `<svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function sheets() {
  const S = {
    hands: ['Hands that feel', 'hand', 'Each hand has 11 joints and a force sensor in every fingertip. BONE One learns how hard to hold an object the first time it lifts it, and remembers. Fragile things are moved slowly, with two hands, and never over a person.'],
    privacy: ['A real camera shutter', 'face', 'Cameras sit behind a physical shutter that you can close by hand. A white light shows whenever any camera is on. Video is processed on the robot and is not stored unless you ask for it.'],
    quiet: ['Quiet by design', 'joint', 'Joints are driven by belts instead of gears, and the cooling fan stops when the robot rests. Our design target is 23 dB when idle and under 40 dB while walking on carpet.'],
    safe: ['Stops on touch', 'mech', 'Every joint measures its own load. If BONE meets an unexpected force above 25 N it stops and backs away. Near children and pets it halves its speed.'],
  };
  return Object.entries(S).map(([k, [h, im, p]]) => `<dialog class="sheet" data-sheet-for="${k}" aria-labelledby="sh-${k}">
    <button class="sheet-close" type="button" data-close aria-label="Close">${plus.replace('class="arrow"', 'class="arrow" style-x')}</button>
    <div class="sheet-in">${img(im, { w: 1200, ratio: 16 / 9, alt: '', sizes: '760px' })}<h3 class="h-3" id="sh-${k}">${h}</h3><p class="dim">${p}</p></div>
  </dialog>`).join('\n');
}

export function faq() {
  return [
    ['Do I pay anything to pre-order?', 'No. A reservation is free and needs no card. We write when your robot is ready to ship, with the final price and date, and you decide then.'],
    ['Can I cancel?', 'Yes, at any time before you confirm, with the link in any email from us. After you confirm, you have 14 days to return the robot.'],
    ['Does it need the internet?', 'No. BONE robots work offline. Wi-Fi is used for updates and, if you want, for messages to your phone.'],
    ['What does it see and keep?', 'Maps of your rooms and the faces you teach it, stored on the robot. Video is not kept unless you ask, and the camera shutter can be closed by hand.'],
    ['Where do you deliver?', 'First deliveries are planned for Czechia, Slovakia, Austria and Germany, with more countries after the first year.'],
    ['Is this a real product?', 'BONE is a design concept. Specs on this site are design targets, and pre-orders here are not stored by a company.'],
  ].map(([q, a]) => `<details><summary>${q}<i aria-hidden="true">${plus}</i></summary><div class="a"><p>${a}</p></div></details>`);
}

export function newsletter(id = 'nl') {
  return `<section class="sec" data-theme="red" aria-labelledby="h-${id}">
  <div class="wrap news">
    <h2 class="h-1" id="h-${id}" data-rise>${lines('Hear first', 'when it ships')}</h2>
    <form class="news-form" data-news novalidate>
      <div class="field"><label for="${id}-email">Email</label>
      <div class="inline-form"><input class="input" id="${id}-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required aria-describedby="${id}-hint ${id}-err"><button class="btn dark" type="submit">Subscribe</button></div>
      <p class="hint" id="${id}-hint">One email when ordering opens. Unsubscribe in one click.</p>
      <p class="err" id="${id}-err" aria-live="polite"></p></div>
      <p class="done" role="status">You are on the list. See you at launch.</p>
    </form>
  </div>
</section>`;
}

/* ------------------------------------------------------------------ shop */
export const shop = () => ({
  file: 'robots.html', title: 'Robots', description: 'Three BONE robots for the home: One, a full-size humanoid; Arm, a counter-top arm; Mini, a small companion. Reserve any of them free.',
  body: `
<section class="page-head" data-theme="dark">
  <div class="wrap grid">
    <h1 class="h-1" data-rise>${lines('Robots')}</h1>
    <div class="shop-bar"><p class="lead">Three robots, one system. All of them can be reserved free today.</p></div>
  </div>
</section>
<section class="sec-tight" data-theme="dark" aria-label="All robots">
  <div class="wrap">
    <div class="seg" role="group" aria-label="Filter robots" data-filter>
      <button type="button" aria-pressed="true" data-f="all">All</button>${[...new Set(ROBOTS.map((r) => r.kind))].map((k) => `<button type="button" aria-pressed="false" data-f="${k}">${k}</button>`).join('')}
    </div>
    <p class="vh" aria-live="polite" data-filter-status></p>
    <div class="cards" data-cards>
      ${ROBOTS.map((r) => `<article class="card" data-kind="${r.kind}" data-tilt>
        <div class="ph">${img(r.hero, { w: 900, ratio: 4 / 5, lazy: false, sizes: '(max-width: 620px) 100vw, (max-width: 960px) 50vw, 33vw' })}<span class="tag">Ships ${esc(r.ships)}</span></div>
        <div class="body"><div class="row"><h2><a class="stretched" href="robot-${r.slug}.html">${esc(r.name)}</a></h2><span class="price">From ${eur(r.price)}</span></div><p class="dim">${esc(r.line)}</p></div>
        <div class="actions"><a class="btn sm red" href="preorder.html?m=${r.slug}" data-reserve="${r.slug}">Reserve free</a><a class="btn sm line" href="robot-${r.slug}.html">Details</a></div>
      </article>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="sec" data-theme="light" id="compare" aria-labelledby="h-cmp">
  <div class="wrap">
    <div class="label-col"><h2 class="meta" id="h-cmp">Compare</h2><p class="lead">The numbers side by side.</p></div>
    <div class="table-scroll"><table class="compare">
      <thead><tr><th scope="col"><span class="vh">Spec</span></th>${ROBOTS.map((r) => `<th scope="col">${esc(r.name)}</th>`).join('')}</tr></thead>
      <tbody>
        <tr><th scope="row">Kind</th>${ROBOTS.map((r) => `<td data-l="${esc(r.name)}:">${r.kind}</td>`).join('')}</tr>
        <tr><th scope="row">Planned price</th>${ROBOTS.map((r) => `<td data-l="${esc(r.name)}:">${eur(r.price)}</td>`).join('')}</tr>
        <tr><th scope="row">Ships</th>${ROBOTS.map((r) => `<td data-l="${esc(r.name)}:">${r.ships}</td>`).join('')}</tr>
        ${['Height', 'Reach', 'Weight', 'Battery', 'Compute', 'Connectivity'].map((s) => `<tr><th scope="row">${s}</th>${ROBOTS.map((r) => `<td data-l="${esc(r.name)}:">${esc((r.specs.find((x) => x[0] === s) || [, '—'])[1]).replace('—', 'Not applicable')}</td>`).join('')}</tr>`).join('\n        ')}
      </tbody>
    </table></div>
  </div>
</section>
${newsletter('nl2')}
`});

/* ------------------------------------------------------------------ product */
const drawings = {
  Humanoid: `<path class="ln" d="M150 20h40l6 8v26l-6 8h-40l-6-8V28z M158 62h24v10h-24z M120 74h100l10 12v74l-12 10H122l-12-10V86z M110 86l-24 70-6 70 M230 86l24 70 6 70 M80 226l-4 18h16l-2-18 M260 226l2 18h-16l2-18 M136 170l-6 112 4 96 M204 170l6 112-4 96 M120 378h28 M192 378h28 M150 112h40 M140 132h60"/>`,
  Arm: `<path class="ln" d="M120 380h100 M140 380v-24h60v24 M170 356V250 M152 250a18 18 0 1 0 36 0a18 18 0 1 0-36 0 M182 238l60-120 M228 104a16 16 0 1 0 32 0a16 16 0 1 0-32 0 M232 92l-40-52 M180 44l-18-10 M196 30l-6-18 M188 40l18-16"/>`,
  Companion: `<path class="ln" d="M120 150c0-50 30-80 50-80s50 30 50 80v20H120z M140 120h60v26h-60z M160 132h4 M176 132h4 M130 170h80l12 120H118z M126 290h88 M140 290v40 M200 290v40 M120 330a20 20 0 1 0 40 0a20 20 0 1 0-40 0 M180 330a20 20 0 1 0 40 0a20 20 0 1 0-40 0"/>`,
};
const drawing = (r) => `<svg class="drawing" viewBox="0 0 390 430" role="img" aria-label="Line drawing of ${esc(r.name)}, ${r.dims.w} wide, ${r.dims.h} tall">
  ${drawings[r.kind]}
  <path class="dim" d="M300 20v370 M294 20h12 M294 390h12 M100 404h140 M100 398v12 M240 398v12"/>
  <text x="308" y="210">${r.dims.h}</text><text x="150" y="418">${r.dims.w}</text>
</svg>`;

export const product = (r) => ({
  file: `robot-${r.slug}.html`, title: r.name, description: `${r.name}: ${r.line} Planned price from ${eur(r.price)}, ships ${r.ships}. Reserve free.`,
  schema: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: r.name, description: r.lead, brand: { '@type': 'Brand', name: 'BONE' }, image: `https://images.unsplash.com/${IMG[r.hero].id}?w=1200`,
    offers: { '@type': 'Offer', priceCurrency: 'EUR', price: r.price, availability: 'https://schema.org/PreOrder', url: `${SITE.url}/robot-${r.slug}.html` } }),
  body: `
<section class="p-hero" data-theme="dark" aria-labelledby="h-p">
  <div class="bgimg parallax" data-parallax>${img(r.hero, { w: 2200, ratio: 16 / 9, eager: true, sizes: '100vw' })}</div>
  <div class="wrap grid">
    <h1 class="h-1" id="h-p" data-rise>${lines(esc(r.name))}</h1>
    <p class="lead">${esc(r.line)}</p>
  </div>
</section>
<nav class="p-sub" aria-label="${esc(r.name)}" data-theme="light"><a href="preorder.html?m=${r.slug}">Reserve free</a><a href="#specs">Specifications</a><a href="robots.html#compare">Compare</a></nav>
<section class="sec" data-theme="light" aria-labelledby="h-intro">
  <div class="wrap">
    <ol class="crumbs meta"><li><a href="index.html">Home</a></li><li><a href="robots.html">Robots</a></li><li aria-current="page">${esc(r.name)}</li></ol>
    <div class="grid"><h2 class="h-2 h-plain" id="h-intro" data-rise>${lines(r.kind === 'Humanoid' ? 'Strong, calm, careful' : r.kind === 'Arm' ? 'A second pair of hands' : 'Small, watchful, kind')}</h2></div>
    <p class="lead" style-x>${esc(r.lead)}</p>
    <div class="sec-tight">${drawing(r)}</div>
    <dl class="spec-rows" style-x>${r.stats.slice(0, 3).map(([n, u, l]) => `<div><dt>${n} ${u}</dt><dd>${esc(l)}</dd></div>`).join('')}</dl>
  </div>
</section>
<section class="sec" data-theme="dark" aria-labelledby="h-look">
  <div class="wrap">
    <div class="label-col"><h2 class="meta" id="h-look">Look around</h2><p class="lead">Drag to turn between views, or pick one below.</p></div>
    <div class="viewer" data-viewer tabindex="0" aria-label="${esc(r.name)} views. Use left and right arrow keys to turn.">
      ${r.images.map((k, i) => img(k, { w: 1800, ratio: 16 / 9, sizes: '(max-width: 1680px) 100vw, 1680px', cls: i ? '' : 'is-on' })).join('')}
      <span class="meta hint">Drag to turn</span>
    </div>
    <div class="viewer-tabs" role="tablist" aria-label="Views" data-viewer-tabs data-n="${r.images.length}">${r.images.map((k, i) => `<button type="button" role="tab" aria-selected="${i ? 'false' : 'true'}">${['Front', 'Side', 'Full', 'Detail'][i]}</button>`).join('')}</div>
  </div>
</section>
<section class="sec" data-theme="dark" aria-labelledby="h-col">
  <div class="wrap grid">
    <div class="col-text"><h2 class="h-2" id="h-col">Three finishes</h2><p class="dim">Every finish is wipe-clean and scratch-resistant. Pick one now and change your mind until you confirm.</p>
      <div class="swatches" role="group" aria-label="Finish" data-swatches>${r.colours.map((c, i) => `<button class="swatch" type="button" aria-pressed="${i ? 'false' : 'true'}" data-colour="${c.id}"><i class="sw-${c.id}" aria-hidden="true"></i>${c.name}</button>`).join('')}</div>
    </div>
    <div class="ph-frame col-pic" data-colour-pic>${r.colours.map((c, i) => img(c.img, { w: 1200, ratio: 4 / 5, sizes: '(max-width: 860px) 100vw, 50vw', cls: i ? '' : 'is-on', attrs: `data-colour-img="${c.id}"` })).join('')}</div>
  </div>
</section>
<section class="sec-tight" data-theme="dark" aria-label="${esc(r.name)} in numbers">
  <div class="wrap stats">${r.stats.map(([n, u, l]) => `<div class="stat"><b data-count-to="${n}">${n}</b><span>${esc(l)}${u ? ` <span class="unit">[${esc(u)}]</span>` : ''}</span></div>`).join('')}</div>
</section>
<section class="sec" data-theme="light" id="specs" aria-labelledby="h-specs">
  <div class="wrap">
    <div class="label-col"><h2 class="meta" id="h-specs">Specifications</h2><dl class="spec-rows">${r.specs.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></div>
    <p class="meta" style-x>Specs are design targets and may change before ordering opens.</p>
  </div>
</section>
<section class="sec" data-theme="dark" aria-labelledby="h-other">
  <div class="wrap">
    <h2 class="h-3" id="h-other">The other robots</h2>
    <div class="cards cards-2">${ROBOTS.filter((x) => x.slug !== r.slug).map((x) => `<article class="card" data-tilt><div class="ph">${img(x.hero, { w: 900, ratio: 4 / 5, sizes: '(max-width: 620px) 100vw, 33vw' })}</div><div class="body"><div class="row"><h3><a class="stretched" href="robot-${x.slug}.html">${esc(x.name)}</a></h3><span class="price">From ${eur(x.price)}</span></div><p class="dim">${esc(x.line)}</p></div></article>`).join('')}</div>
  </div>
</section>
<div class="buy-bar" data-buy><span><b>${esc(r.name)}</b> <span class="meta">From ${eur(r.price)}, ships ${esc(r.ships)}</span></span><a class="btn sm red" href="preorder.html?m=${r.slug}" data-buy-link>Reserve free</a></div>
`});

/* ------------------------------------------------------------------ technology */
export const technology = () => ({
  file: 'technology.html', title: 'Technology', description: 'How BONE robots see, move and decide: on-device thinking, hands with force sensing, a physical camera shutter and quiet belt-driven joints.',
  body: `
<section class="page-head tech-head" data-theme="light">
  <div class="wrap">
    <p class="ghost" aria-hidden="true">Motion</p>
    <h1 class="h-1" data-rise>${lines('Machines that', 'learn the home')}</h1>
  </div>
</section>
<section class="sec" data-theme="light" aria-label="What BONE does">
  <div class="wrap">
    <p class="rebus" data-rebus>
      <span>Robots</span> <span class="rb-img">${img('hand', { w: 400, ratio: 1.6, alt: 'Robot hand', sizes: '160px' })}</span> <span>that tidy,</span>
      <span>fetch</span> <span class="rb-ico" aria-hidden="true">${icon('hands')}</span> <span>and keep</span> <span class="rb-out">watch</span>
      <span class="rb-img">${img('face', { w: 400, ratio: 1.6, alt: 'Robot face', sizes: '160px' })}</span> <span>while you</span> <span class="rb-out">rest</span>
    </p>
  </div>
</section>
<section class="hcase" data-hcase data-theme="dark" aria-labelledby="h-sys">
  <div class="hcase-pin">
    <h2 class="vh" id="h-sys">The system</h2>
    <div class="hcase-track" data-hcase-track>
      ${[['Perception', 'Six depth cameras and four microphones build a live map of every room. It knows the difference between a sock and a cable.', 'neck'],
         ['Hands', 'Eleven joints and fingertip force sensors per hand. Grip is learned once per object and remembered.', 'hand'],
         ['Mind', 'A planner on the robot breaks "tidy the kitchen" into small steps and checks each one before moving on.', 'mech2'],
         ['Privacy', 'Everything is processed on the robot. A physical shutter covers the cameras, and a light shows when they are on.', 'face'],
         ['Power', 'A 2.1 kWh battery you can swap in seconds, and a dock the robot finds by itself.', 'stand']]
        .map(([h, p, k]) => `<article class="hcase-panel"><div class="ph">${img(k, { w: 1200, ratio: 4 / 3, lazy: false, sizes: '(max-width: 760px) 100vw, 60vw' })}</div><div class="txt"><h3 class="h-2">${h}</h3><p class="dim">${p}</p></div></article>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="sec" data-theme="dark" aria-labelledby="h-learn">
  <div class="wrap grid">
    <h2 class="h-2" id="h-learn" data-rise>${lines('It learns by', 'watching you')}</h2>
    <div class="learn-text"><p class="lead">Show it once how you fold a towel or where the cups go. It practises in a simulation of your home overnight and asks before trying something new.</p>
    <dl class="spec-rows"><div><dt>Imitation</dt><dd>Learns a task from one or two demonstrations</dd></div><div><dt>Practice</dt><dd>Rehearses overnight in a copy of your rooms</dd></div><div><dt>Asking</dt><dd>Checks with you before any new kind of task</dd></div></dl></div>
  </div>
</section>
<section class="sec" data-theme="light" aria-labelledby="h-orbit">
  <div class="wrap">
    <div class="label-col"><h2 class="meta" id="h-orbit">Details</h2><p class="lead">Drag the ring, or scroll, to look at the parts.</p></div>
    <div class="ring" data-ring aria-label="Photos of robot details. Drag to turn.">
      <div class="ring-in" data-ring-in>${['chest', 'profile', 'neck', 'joint', 'hand', 'mech', 'face', 'stand'].map((k) => `<figure class="ring-item">${img(k, { w: 500, ratio: 3 / 4, sizes: '240px' })}</figure>`).join('')}</div>
    </div>
  </div>
</section>
${newsletter('nl3')}
`});

/* ------------------------------------------------------------------ company */
export const company = () => ({
  file: 'company.html', title: 'Company', description: 'BONE is a design concept for home robots made in Prague: why it exists, how it is built and when each robot is planned to ship.',
  body: `
<section class="page-head" data-theme="dark">
  <div class="wrap grid"><h1 class="h-1" data-rise>${lines('Company')}</h1><p class="two-tone">Homes are full of small, endless work. <span>BONE exists to take it over, without watching you while it does.</span></p></div>
</section>
<section class="sec-tight" data-theme="dark" aria-label="Photo">
  <div class="wrap"><div class="ph-frame parallax wide" data-parallax>${img('group', { w: 2000, ratio: 21 / 9, sizes: '100vw' })}</div></div>
</section>
<section class="sec" data-theme="dark" aria-labelledby="h-prin">
  <div class="wrap">
    <div class="label-col"><h2 class="meta" id="h-prin">What we hold to</h2>
      <dl class="spec-rows principles">
        <div><dt>Nothing leaves the home</dt><dd>Thinking happens on the robot. No account, no cloud video.</dd></div>
        <div><dt>Quiet over fast</dt><dd>A robot that is calm to live with beats one that is quick.</dd></div>
        <div><dt>Repairable</dt><dd>Batteries, hands and covers can be swapped at home.</dd></div>
        <div><dt>Honest dates</dt><dd>You pay when it ships, not before.</dd></div>
      </dl>
    </div>
  </div>
</section>
<section class="sec" data-theme="dark" id="roadmap" aria-labelledby="h-road">
  <div class="wrap">
    <h2 class="h-2" id="h-road" data-rise>${lines('Roadmap')}</h2>
    <p class="meta" style-x>Planned dates. We will write to everyone with a reservation if any of them move.</p>
    <div class="tl-wrap" data-timeline><span class="head" aria-hidden="true"></span>
      <ol class="timeline">
        ${[['Spring 2026', 'Concept and first prototypes', 'Mechanics, hands and the on-device planner tested on the bench.'],
           ['Winter 2026', 'BONE Mini ships', 'First deliveries in Czechia, Slovakia, Austria and Germany.'],
           ['Spring 2027', 'BONE Arm ships', 'Counter-top arm for kitchens and workshops.'],
           ['Autumn 2027', 'BONE One ships', 'The full-size humanoid, delivered and set up at home.'],
           ['2028', 'More countries', 'Delivery and service across the rest of the EU.']]
          .map(([t, h, p]) => `<li><time class="meta">${t}</time><h3>${h}</h3><p>${p}</p></li>`).join('\n        ')}
      </ol>
    </div>
  </div>
</section>
<section class="sec" data-theme="light" aria-labelledby="h-contact">
  <div class="wrap label-col"><h2 class="meta" id="h-contact">Contact</h2><div><p class="lead">BONE is a concept by the designer behind this site. Questions and ideas are welcome on GitHub.</p><p><a class="btn chip dark" href="https://github.com/denysovski" rel="noopener">github.com/denysovski<i>${arrow}</i></a></p></div></div>
</section>
`});

/* ------------------------------------------------------------------ support */
export const support = () => ({
  file: 'support.html', title: 'Support', description: 'Answers about BONE pre-orders, privacy, delivery and cancelling, and a form to ask anything else.',
  body: `
<section class="page-head" data-theme="dark"><div class="wrap grid"><h1 class="h-1" data-rise>${lines('Support')}</h1><p class="lead">Most answers are below. If yours is not, write to us.</p></div></section>
<section class="sec-tight" data-theme="dark" aria-label="Questions"><div class="wrap"><div class="acc" data-acc>${faq().join('')}</div></div></section>
<section class="sec paper" data-theme="light" id="contact" aria-labelledby="h-form">
  <div class="wrap label-col"><h2 class="meta" id="h-form">Ask a question</h2>
    <form class="contact-form" data-contact novalidate>
      <div class="row2">
        <div class="field"><label for="c-name">Name</label><input class="input" id="c-name" name="name" autocomplete="name" required aria-describedby="c-name-err"><p class="err" id="c-name-err"></p></div>
        <div class="field"><label for="c-email">Email</label><input class="input" id="c-email" name="email" type="email" autocomplete="email" inputmode="email" required aria-describedby="c-email-err"><p class="err" id="c-email-err"></p></div>
      </div>
      <div class="field"><label for="c-topic">Topic</label><select class="input select" id="c-topic" name="topic"><option>Pre-order</option><option>Delivery</option><option>Privacy</option><option>Something else</option></select></div>
      <div class="field"><label for="c-msg">Message</label><textarea class="input" id="c-msg" name="message" rows="5" required aria-describedby="c-msg-err"></textarea><p class="err" id="c-msg-err"></p></div>
      <div><button class="btn red" type="submit">Send question</button></div>
      <p class="done" role="status">Thanks. This is a concept site, so nothing was sent, but your words were checked and kept only in this tab.</p>
    </form>
  </div>
</section>
`});

/* ------------------------------------------------------------------ checkout */
export const preorder = () => ({
  file: 'preorder.html', title: 'Pre-order', description: 'Reserve a BONE robot in three steps. No card and no deposit: you confirm and pay only when it is ready to ship.', scripts: ['checkout.js'],
  body: `
<section class="sec paper co-sec" data-theme="light" aria-labelledby="h-co">
  <div class="wrap">
    <h1 class="h-2" id="h-co">Reserve your robot</h1>
    <p class="dim co-lead">Free, no card. You confirm and pay only when it is ready to ship.</p>
    <div class="co">
      <form class="co-form" data-checkout novalidate>
        <ol class="co-steps" data-co-steps><li aria-current="step">Robot</li><li>Your details</li><li>Review</li></ol>
        <fieldset class="co-panel" data-panel="0"><legend class="vh">Choose a robot and finish</legend>
          <div class="pick" role="radiogroup" aria-label="Robot">${ROBOTS.map((r, i) => `<input type="radio" name="model" id="m-${r.slug}" value="${r.slug}"${i ? '' : ' checked'}><label for="m-${r.slug}">${img(r.hero, { w: 144, ratio: 1, alt: '', sizes: '72px', lazy: false })}<span><b>${esc(r.name)}</b><small>${esc(r.line)}</small></span><span>${eur(r.price)}</span></label>`).join('')}</div>
          <div class="field"><span class="label-txt">Finish</span><div class="swatches" role="radiogroup" aria-label="Finish" data-co-finish>${['steel', 'graphite', 'bone'].map((c, i) => `<button class="swatch" type="button" role="radio" aria-checked="${i ? 'false' : 'true'}" data-finish="${c}"><i class="sw-${c}" aria-hidden="true"></i>${{ steel: 'Brushed steel', graphite: 'Graphite', bone: 'Bone white' }[c]}</button>`).join('')}</div></div>
          <div class="field"><span class="label-txt">Set-up at home</span>
            <label class="check"><input type="checkbox" name="setup" checked> Technician set-up on delivery, included</label>
            <label class="check"><input type="checkbox" name="care"> BONE Care, 3 years of repairs and parts (+€390)</label></div>
          <div class="co-nav"><span></span><button class="btn red chip" type="button" data-next>Continue<i>${arrow}</i></button></div>
        </fieldset>
        <fieldset class="co-panel" data-panel="1" hidden><legend class="vh">Your details</legend>
          <div class="row2">
            <div class="field"><label for="d-name">Full name</label><input class="input" id="d-name" name="name" autocomplete="name" required aria-describedby="d-name-err"><p class="err" id="d-name-err" aria-live="polite"></p></div>
            <div class="field"><label for="d-email">Email</label><input class="input" id="d-email" name="email" type="email" autocomplete="email" inputmode="email" required aria-describedby="d-email-hint d-email-err"><p class="hint" id="d-email-hint">We send the confirmation link here.</p><p class="err" id="d-email-err" aria-live="polite"></p></div>
          </div>
          <div class="row2">
            <div class="field"><label for="d-country">Delivery country</label><select class="input select" id="d-country" name="country" autocomplete="country-name"><option>Czechia</option><option>Slovakia</option><option>Austria</option><option>Germany</option></select></div>
            <div class="field"><label for="d-zip">Postcode</label><input class="input" id="d-zip" name="zip" autocomplete="postal-code" inputmode="numeric" required aria-describedby="d-zip-err"><p class="err" id="d-zip-err" aria-live="polite"></p></div>
          </div>
          <label class="check"><input type="checkbox" name="news" data-news-opt> Also send me the newsletter</label>
          <div class="co-nav"><button class="btn line" type="button" data-back>Back</button><button class="btn red chip" type="button" data-next>Review<i>${arrow}</i></button></div>
        </fieldset>
        <fieldset class="co-panel" data-panel="2" hidden><legend class="vh">Review</legend>
          <dl class="review" data-review></dl>
          <label class="check"><input type="checkbox" id="d-terms" name="terms" required aria-describedby="d-terms-err"> I have read the <a href="terms.html" target="_blank" rel="noopener">pre-order terms</a>. A reservation is free and I can cancel any time.</label>
          <p class="err" id="d-terms-err" aria-live="polite"></p>
          <div class="co-nav"><button class="btn line" type="button" data-back>Back</button><button class="btn red chip" type="submit" data-submit>Reserve free<i>${arrow}</i></button></div>
        </fieldset>
        <div class="success" data-success hidden tabindex="-1"><p class="meta">Reserved</p><p class="code" data-code></p><p>Your place is kept. We will write to <b data-success-email></b> when your robot is ready to ship. Nothing has been charged.</p><p class="meta">Concept site: this reservation is kept only in this browser.</p><p><a class="btn chip" href="index.html">Back home<i>${arrow}</i></a></p></div>
      </form>
      <aside class="summary" aria-label="Summary" data-summary>
        <img data-sum-img src="" alt="" width="800" height="600">
        <dl>
          <div><dt>Robot</dt><dd data-sum-model></dd></div>
          <div><dt>Finish</dt><dd data-sum-finish></dd></div>
          <div><dt>Ships</dt><dd data-sum-ships></dd></div>
          <div><dt>Planned price</dt><dd data-sum-price></dd></div>
          <div data-sum-care-row hidden><dt>BONE Care</dt><dd>€390</dd></div>
          <div><dt>Due today</dt><dd class="total">€0</dd></div>
        </dl>
        <p class="note">You confirm and pay only when your robot is ready to ship. Prices include VAT.</p>
      </aside>
    </div>
  </div>
</section>
`});

/* ------------------------------------------------------------------ simple pages */
const simple = (file, title, description, h, html) => ({ file, title, description, body: `
<section class="page-head" data-theme="dark"><div class="wrap"><h1 class="h-1" data-rise>${lines(h)}</h1></div></section>
<section class="sec-tight" data-theme="dark"><div class="wrap prose">${html}</div></section>` });

export const privacy = () => simple('privacy.html', 'Privacy', 'What this site stores and what it does not: no cookies, no tracking, preferences kept in your browser.', 'Privacy', `
<p class="lead">This site does not track you and sets no cookies.</p>
<h2>What is stored, and where</h2>
<p>Only in your own browser (local storage): whether interface sound is on, and a draft of a reservation while you fill it in. You can clear both by clearing site data in your browser.</p>
<h2 id="cookies">Cookies</h2>
<p>None. That is why there is no cookie banner.</p>
<h2>Forms</h2>
<p>BONE is a design concept. The newsletter, contact and reservation forms check what you type but send nothing to a server.</p>
<h2>Photos</h2>
<p>Photos load from Unsplash's image service, which receives your IP address like any web server. See <a href="https://unsplash.com/privacy" rel="noopener">Unsplash's privacy policy</a>.</p>`);

export const terms = () => simple('terms.html', 'Pre-order terms', 'How a BONE reservation works: free, no card, cancel any time, confirm and pay only when it ships.', 'Pre-order terms', `
<p class="lead">A reservation keeps your place. It is not a purchase.</p>
<h2>Free and without a card</h2><p>Reserving costs nothing and asks for no payment details.</p>
<h2>Confirming</h2><p>When your robot is ready to ship we send the final price, the delivery date and a link to confirm. If you do not confirm within 14 days, the reservation ends.</p>
<h2>Cancelling</h2><p>You can cancel at any time before you confirm. After delivery you have 14 days to return the robot.</p>
<h2>Specifications</h2><p>Specs and prices on this site are design targets and may change. You will see the final ones before you confirm.</p>
<h2>Concept</h2><p>BONE is a design concept. Reservations on this site are kept only in your browser.</p>`);

export const credits = () => simple('credits.html', 'Photo credits', 'The photographers whose Unsplash photos are used on this site.', 'Photo credits', `
<p class="lead">Every photo on this site is from Unsplash, shown in black and white.</p>
<dl class="spec-rows">${[...new Set(Object.values(IMG).filter((p) => p.by).map((p) => p.by))].map((u) => `<div><dt><a href="https://unsplash.com/@${u}?utm_source=bone&utm_medium=referral" rel="noopener">@${u}</a></dt><dd>${Object.values(IMG).filter((p) => p.by === u).length} photo${Object.values(IMG).filter((p) => p.by === u).length > 1 ? 's' : ''}</dd></div>`).join('')}</dl>
<p class="meta">Licence: <a href="https://unsplash.com/license" rel="noopener">Unsplash License</a>.</p>`);

export const notFound = () => ({ file: '404.html', title: 'Page not found', description: 'This page does not exist.', body: `
<section class="nf" data-theme="dark"><div><h1 class="h-mega" aria-label="Page not found">404</h1><p class="lead">This page walked off. The rest of the site is still here.</p><p><a class="btn chip" href="index.html">Back home<i>${arrow}</i></a> <a class="btn line" href="robots.html">See the robots</a></p></div></section>` });
