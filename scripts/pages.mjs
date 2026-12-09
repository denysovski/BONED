// Page bodies. Copy follows ProUI: short headings, real facts only, nothing invented about people or customers.
import { IMG, PHOTOS, ROBOTS, SITE, esc, eur, img, imgUrl, arrow, plus, cross, chip, mark } from './lib.mjs';

const R = Object.fromEntries(ROBOTS.map((r) => [r.slug, r]));
const lines = (...l) => l.map((x) => `<span class="rise-line"><span>${x}</span></span>`).join('');

/* ------------------------------------------------------------------ home */
export const home = () => ({
  file: 'index.html', loader: true,
  title: '', seo: 'BONE: home robots that assist, guard and live quietly', description: 'BONE is a design concept for home robots from Prague: a personal assistant, tech help, money and paperwork, family security. All thinking stays on the robot.',
  body: `
<section class="hero" data-theme="dark" aria-labelledby="h-hero">
  <div class="hero-bg" aria-hidden="true"><img src="assets/img/hero-collage-1672.webp" srcset="assets/img/hero-collage-900.webp 900w, assets/img/hero-collage-1672.webp 1672w" sizes="100vw" width="1672" height="941" alt="" decoding="async"></div>
  <div class="hero-frame" data-tilt-stage>
    <div class="hero-top"><p class="meta">Home robots<br>Three models, one system</p><p class="meta">Designed in Prague<br>Concept 2026</p></div>
    <h1 class="h-1" id="h-hero" data-rise>${lines('Robots that', 'live quietly', 'at home')}</h1>
    <div class="hero-mark" aria-hidden="true">${mark()}</div>
    <div class="hero-robot" data-depth="1"><picture><source type="image/webp" srcset="assets/img/hero-bg-900.webp 900w, assets/img/hero-bg-1600.webp 1600w, assets/img/hero-bg-2400.webp 2400w" sizes="100vw"><img src="assets/img/hero-bg-1600.jpg" srcset="assets/img/hero-bg-900.jpg 900w, assets/img/hero-bg-1600.jpg 1600w, assets/img/hero-bg-2400.jpg 2400w" sizes="100vw" width="2400" height="1139" alt="A BONE humanoid face on, with a black visor, in the dark" fetchpriority="high" decoding="async"></picture></div>
    <div class="hero-stat" data-hero-stat><b>6<span class="unit">h</span></b><span class="meta">Runtime, BONE One</span><br><br><b>23<span class="unit">dB</span></b><span class="meta">When idle</span></div>
    <div class="hero-foot">
      <p>BONE builds home robots that tidy, carry and keep watch. Every model thinks on the robot itself, so nothing it sees leaves your home.</p>
      <div class="hero-actions"><a class="btn line" href="technology.html">How they work</a>${chip('See the robots', 'robots.html', 'red')}</div>
    </div>
  </div>
  <div class="hero-shade" aria-hidden="true"></div>
</section>

<section class="sec over" data-theme="dark" aria-label="What BONE does">
  <div class="wrap grid">
    <p class="two-tone wide-tone" data-fill>A robot for the chores that never end. <span>It learns your home in a day, works while you sleep and never sends a picture anywhere.</span></p>
    <div class="letdo" data-letdo>
      <svg class="letdo-pie" viewBox="0 0 42 42" role="img" aria-label="35 of 60 minutes, about 58 percent"><circle class="pie-bg" cx="21" cy="21" r="15.9155"/><circle class="pie-arc" cx="21" cy="21" r="15.9155" pathLength="100" data-pie="58"/></svg>
      <div><p class="letdo-t">Let them do it.</p><p class="letdo-s">35 of your 60 daily chore minutes, taken over. About 213 hours a year back.</p></div>
    </div>
  </div>
</section>

<section class="zoom" data-zoom data-theme="dark" aria-label="Three robots, one system">
  <div class="zoom-pin">
    <div class="zoom-under" data-zoom-under>${img('hero-mini', { w: 2000, ratio: 16 / 9, alt: '', sizes: '100vw' })}<p class="h-2">Three robots. One quiet system.</p><dl class="zoom-stats" data-zoom-stats><div><dd>3</dd><dt>Robots, one for each job</dt></div><div><dd>1</dd><dt>Map of your home, shared by all three</dt></div><div><dd>0</dd><dt>Pictures that ever leave the house</dt></div></dl></div>
    <p class="zoom-word" data-zoom-word aria-hidden="true"><span>B</span><span data-zoom-o>O</span><span>N</span><span>E</span></p>
  </div>
</section>

<section class="sec" data-theme="dark" aria-labelledby="h-line">
  <div class="wrap">
    <div class="sec-head"><h2 class="h-2" id="h-line">The robots</h2><p class="lead">Pick the one your home needs. Each works alone and all three work together.</p></div>
    <ul class="index" data-index>
      ${ROBOTS.map((r) => `<li><a href="robot-${r.slug}.html" data-follow="${esc(imgUrlFor(r.hero))}"><span class="n">${esc(r.name)}</span><span class="vh">: </span><span class="k dim">${esc(r.line)}</span><span class="vh"> </span><span class="p meta">${esc(r.kind)}</span><span class="go" aria-hidden="true">${arrow}</span></a></li>`).join('\n      ')}
    </ul>
  </div>
  <div class="follow" data-follow-card aria-hidden="true"><img alt="" src="${imgUrlFor('chest')}" width="600" height="750" loading="lazy" decoding="async"></div>
</section>

<section class="turn" data-turn data-theme="dark" aria-labelledby="h-turn">
  <div class="turn-pin">
    <div class="turn-word" aria-hidden="true"><span class="h-mega">One</span></div>
    <h2 class="vh" id="h-turn">BONE One, front and back</h2>
    <div class="turn-stage" data-turn-stage>
      <div class="turn-layer" aria-hidden="true"></div><div class="turn-layer l2" aria-hidden="true"></div>
      <div class="turn-card">${img('turn-front', { w: 900, ratio: 3 / 4, sizes: '(max-width: 760px) 70vw, 460px' })}<div class="tc-over"><p class="tc-k">BONE One, front</p><p class="tc-h">Built like a person</p><dl class="tc-stats"><div><dd>34<small></small></dd><dt>Joints</dt></div><div><dd>11<small></small></dd><dt>Per hand</dt></div><div><dd>1.2<small>m/s</small></dd><dt>Walking</dt></div></dl></div></div>
      <div class="turn-card back">${img('turn-back', { w: 900, ratio: 3 / 4, sizes: '(max-width: 760px) 70vw, 460px' })}<div class="tc-over"><p class="tc-k">BONE One, at work</p><p class="tc-h">Learns your home</p><dl class="tc-stats"><div><dd>1<small>day</small></dd><dt>To map it</dt></div><div><dd>6<small></small></dd><dt>Depth cameras</dt></div><div><dd>0<small></small></dd><dt>Cloud uploads</dt></div></dl></div></div>
    </div>
    <p class="callout" data-callout data-x="-78" data-y="-30"><b>34</b><span>degrees of freedom</span></p>
    <p class="callout" data-callout data-x="40" data-y="-18"><b>6</b><span>depth cameras</span></p>
    <p class="callout" data-callout data-x="-70" data-y="22"><b>11</b><span>joints in each hand</span></p>
    <p class="callout" data-callout data-x="44" data-y="28"><b>2.1 kWh</b><span>swappable battery</span></p>
  </div>
</section>

<section class="sec-tight" data-theme="dark" aria-label="BONE One in numbers">
  <div class="wrap stats">
    ${R.one.stats.map(([n, u, l]) => `<div class="stat"><b data-count-to="${n}">${n}</b><span>${esc(l)}${u ? ` <span class="unit">[${esc(u)}]</span>` : ''}</span></div>`).join('')}
  </div>
</section>

<section class="day" data-day data-theme="dark" aria-labelledby="h-day">
  <div class="day-track" data-day-track tabindex="0" role="region" aria-label="A day with BONE One, scrolls sideways">
    <div class="day-intro"><h2 class="h-2" id="h-day">A day with BONE One</h2><p class="dim">Assistant, adviser and guard in one. Scroll sideways through an ordinary Tuesday.</p></div>
    ${[['07:10', 'Personal assistant', 'Your morning, briefed', 'Calendar, weather and the news you follow, read out while you get ready. The 9:00 call you could not make is already moved.', 'day-brief'],
       ['11:30', 'Tech help', 'Tech, handled', 'Sets up the new phone, updates the router, finds the setting you lost. Then explains it once, in plain words.', 'day-phone'],
       ['16:00', 'Finances and paperwork', 'Money in order', 'Bills paid on time, a forgotten subscription flagged, the small print read before you sign. It tells you when it is time to call a lawyer.', 'day-money'],
       ['19:30', 'Family companion', 'Evening, together', 'Homework questions answered, medicine reminders kept, and a story read aloud at bedtime.', 'chest'],
       ['23:30', 'Family security', 'Night watch', 'Knows who belongs at the door. Watches the house through the night and wakes you only when it matters.', 'day-guard']]
      .map(([t, role, h, p, k]) => `<article class="day-card"><div class="ph" data-day-img>${img(k, { w: 900, ratio: 4 / 5, sizes: '(max-width: 760px) 100vw, 640px' })}</div><p class="meta day-meta"><time>${t}</time><span>${role}</span></p><h3>${h}</h3><p>${p}</p></article>`).join('\n    ')}
  </div>
</section>

<section class="sec" data-theme="light" aria-labelledby="h-tech">
  <div class="wrap">
    <div class="grid" style-x><h2 class="h-2 h-plain" id="h-tech" data-rise>${lines('Built to be trusted', 'in a living room')}</h2></div>
    <div class="bento" data-bento>
      <div class="big">${img('trust', { w: 1650, ratio: 2.3, sizes: '(max-width: 860px) 100vw, 66vw' })}<div class="cap"><h3>Thinks on the robot</h3><p class="cap-p">Maps, faces and voices are processed inside the robot. No cloud account is needed to use it.</p></div></div>
      ${[['hands', 'Hands that feel', 'Force sensing in every finger, so a glass and a pan get different grips.', '11', 'joints per hand'],
         ['privacy', 'A real camera shutter', 'A physical cover you can see, and a light whenever a camera is on.', '0', 'uploads'],
         ['quiet', 'Quiet by design', 'Belt-driven joints keep it at 23 dB when idle, quieter than a fridge.', '23', 'dB idle'],
         ['safe', 'Stops on touch', 'Soft limits on force and speed near people, pets and children.', '25', 'N stop limit']]
        .map(([k, h, p, n, u], i) => `<button class="card chip-card ${i < 2 ? 'w2' : 'w3'}" type="button" data-sheet="${k}">${CHIP}<span class="plus" aria-hidden="true">${plus}</span>${icon(k)}<span class="c-spec" aria-hidden="true"><b>${n}</b>${u}</span><span><h3>${h}<span class="vh">.</span></h3><p>${p}</p></span></button>`).join('\n      ')}
    </div>
  </div>
  ${sheets()}
</section>

<section class="sec models-sec" data-theme="dark" aria-labelledby="h-models">
  <div class="models-bg" aria-hidden="true"><img src="assets/img/models-bg-1821.webp" srcset="assets/img/models-bg-900.webp 900w, assets/img/models-bg-1821.webp 1821w" sizes="100vw" width="1821" height="864" alt="" loading="lazy" decoding="async"></div>
  <div class="wrap">
    <div class="sec-head"><h2 class="h-2" id="h-models">Three robots</h2><p class="lead">One system for the whole home. Each works alone, and together they share one map.</p></div>
    <div class="models">
      ${ROBOTS.map((r) => `<article class="model">
        <div class="model-top"><h3 class="model-name"><a class="stretched" href="robots.html#${r.slug}">${esc(r.name)}</a> <span class="model-k">${({ one: 'Humanoid', arm: 'Prototype', mini: 'Companion' })[r.slug]}</span></h3></div>
        <div class="model-pic">${img('card-' + r.slug, { w: 1100, ratio: 5 / 4, sizes: '(max-width: 760px) 100vw, 50vw' })}</div>
        <div class="model-foot"><dl>${r.stats.slice(0, 3).map(([n, u, l]) => `<div><dd>${esc(n)}<small>${esc(u)}</small></dd><dt>${esc(l)}</dt></div>`).join('')}</dl><span class="btn red chip model-go" aria-hidden="true">See more<i>${arrow}</i></span></div>
      </article>`).join('\n      ')}
      <a class="model model-all" href="robots.html"><span class="model-all-t">See all robots</span><span class="model-all-foot"><span class="model-all-s">Specifications, parts, technology and where each prototype stands.</span><span class="btn red chip model-go" aria-hidden="true">View all<i>${arrow}</i></span></span></a>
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
  <div class="tiles"><a class="tile marks" href="robots.html"><span class="t-label">Explore robots ${arrow}</span></a><a class="tile red marks" href="technology.html"><span class="t-label">How they work ${arrow}</span></a></div>
</section>

${newsletter()}
`});

const imgUrlFor = (k) => imgUrl(k, 560);

function icon(k) {
  const d = {
    hands: 'M8 22V12a2 2 0 0 1 4 0v6M12 12V8a2 2 0 0 1 4 0v10M16 10a2 2 0 0 1 4 0v8M20 13a2 2 0 0 1 4 0v5c0 5-3 8-8 8h-1c-3 0-5-1-7-4l-3-5a2 2 0 0 1 3-2l3 3',
    privacy: 'M4 16s4-8 12-8 12 8 12 8-4 8-12 8S4 16 4 16Z M16 12a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z M5 5l22 22',
    quiet: 'M6 13h5l6-5v16l-6-5H6z M22 12c1.5 1.2 1.5 6.8 0 8 M26 9c3 3 3 11 0 14',
    safe: 'M16 4l10 4v7c0 7-4.5 11-10 13C10.5 26 6 22 6 15V8z M11 16l3.5 3.5L21 13',
  }[k];
  return `<svg class="icon" viewBox="0 0 32 32" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

// Robot-hardware details shared by the bento cards and their sheets: contact pins like a memory card. Purely decorative, hidden from assistive tech.
const CHIP = '<span class="c-pins" aria-hidden="true">' + '<i></i>'.repeat(7) + '</span>';
// Faint copper traces in the sheet's margins only (top band, bottom band, both side gutters), never under the photo or text.
const TRACE = '<span class="sh-trace" aria-hidden="true">'
  + '<svg class="st-top"><line x1="34%" y1="34" x2="84%" y2="34"/><line x1="44%" y1="46" x2="70%" y2="46"/><line x1="58%" y1="46" x2="58%" y2="66"/><circle class="pad" cx="34%" cy="34" r="3.5"/><circle class="pad" cx="84%" cy="34" r="3.5"/><circle class="via" cx="58%" cy="66" r="2.6"/><circle class="via" cx="70%" cy="46" r="2.6"/></svg>'
  + '<svg class="st-side"><line x1="14" y1="18%" x2="14" y2="72%"/><line x1="24" y1="30%" x2="24" y2="58%"/><circle class="pad" cx="14" cy="72%" r="3.5"/><circle class="via" cx="24" cy="30%" r="2.6"/><circle class="via" cx="24" cy="58%" r="2.6"/></svg>'
  + '<svg class="st-side r"><line x1="20" y1="24%" x2="20" y2="64%"/><circle class="pad" cx="20" cy="24%" r="3.5"/><circle class="via" cx="20" cy="64%" r="2.6"/></svg>'
  + '<svg class="st-bot"><line x1="6%" y1="50%" x2="38%" y2="50%"/><line x1="56%" y1="50%" x2="94%" y2="50%"/><line x1="66%" y1="30%" x2="88%" y2="30%"/><circle class="pad" cx="38%" cy="50%" r="3.5"/><circle class="pad" cx="56%" cy="50%" r="3.5"/><circle class="via" cx="66%" cy="30%" r="2.6"/></svg>'
  + '</span>';

const SPEC = { hands: ['11', 'joints per hand'], privacy: ['0', 'uploads'], quiet: ['23', 'dB idle'], safe: ['25', 'N stop limit'] };

function sheets() {
  const S = {
    hands: ['Hands that feel', 'hand', 'Each hand has 11 joints and a force sensor in every fingertip. BONE One learns how hard to hold an object the first time it lifts it, and remembers. Fragile things are moved slowly, with two hands, and never over a person.'],
    privacy: ['A real camera shutter', 'face', 'Cameras sit behind a physical shutter that you can close by hand. A white light shows whenever any camera is on. Video is processed on the robot and is not stored unless you ask for it.'],
    quiet: ['Quiet by design', 'joint', 'Joints are driven by belts instead of gears, and the cooling fan stops when the robot rests. Our design target is 23 dB when idle and under 40 dB while walking on carpet.'],
    safe: ['Stops on touch', 'mech', 'Every joint measures its own load. If BONE meets an unexpected force above 25 N it stops and backs away. Near children and pets it halves its speed.'],
  };
  return Object.entries(S).map(([k, [h, im, p]]) => `<dialog class="sheet chip-sheet" data-sheet-for="${k}" aria-labelledby="sh-${k}">
    <button class="sheet-close" type="button" data-close aria-label="Close">${cross}</button>
    ${CHIP}${TRACE}<div class="sheet-in">${img(im, { w: 1200, ratio: 16 / 9, alt: '', sizes: '760px' })}<div class="sheet-head"><h3 class="h-3" id="sh-${k}">${h}</h3><span class="c-spec" aria-hidden="true"><b>${SPEC[k][0]}</b>${SPEC[k][1]}</span></div><p class="dim">${p}</p></div>
  </dialog>`).join('\n');
}

export const FAQ = [
    ['Can I buy a BONE robot?', 'Not yet. BONE is a design concept: this site shows how the robots would look, move and behave at home.'],
    ['Does it need the internet?', 'No. BONE robots are designed to work offline. Wi-Fi is only for updates and, if you want, messages to your phone.'],
    ['What does it see and keep?', 'Maps of your rooms and the faces you teach it, stored on the robot. Video is not kept unless you ask, and the camera shutter can be closed by hand.'],
    ['How does it learn a new task?', 'You show it once or twice. It practises overnight in a copy of your rooms and asks before trying the task for real.'],
    ['Is it safe around children and pets?', 'Every joint measures its own load. Above 25 N of unexpected force it stops and backs away, and near children and pets it halves its speed.'],
    ['Are the specs real?', 'They are design targets for the concept. They show what the robots are meant to do, not measured results.'],
];
export function faq() {
  return FAQ.map(([q, a]) => `<details><summary>${q}<i aria-hidden="true">${plus}</i></summary><div class="a"><p>${a}</p></div></details>`);
}

export function newsletter(id = 'nl') {
  return `<section class="sec" data-theme="red" aria-labelledby="h-${id}">
  <div class="wrap news">
    <h2 class="h-1" id="h-${id}" data-rise>${lines('Follow the', 'prototypes')}</h2>
    <form class="news-form" data-news novalidate>
      <div class="field"><label for="${id}-email">Email</label>
      <div class="inline-form"><input class="input" id="${id}-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required aria-describedby="${id}-hint ${id}-err"><button class="btn dark" type="submit">Subscribe</button></div>
      <p class="hint" id="${id}-hint">One short letter when a prototype moves on. Unsubscribe in one click.</p>
      <p class="err" id="${id}-err" aria-live="polite"></p></div>
      <p class="done" role="status">You are on the list. Thank you.</p>
    </form>
  </div>
</section>`;
}

/* ------------------------------------------------------------------ shop */
export const shop = () => ({
  file: 'robots.html', title: 'Robots', seo: 'Robots: BONE One, Arm and Mini compared | BONE', description: 'Three BONE home robots compared: One, a full-size humanoid; Arm, a counter-top arm for kitchen and workshop; Mini, a small companion that guards the house.',
  schema: { '@type': 'ItemList', name: 'BONE robots', itemListElement: ROBOTS.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.name, url: `${SITE.url}/robot-${r.slug}` })) },
  body: `
<section class="page-head page-head-c" data-theme="dark">
  <div class="wrap grid">
    <h1 class="h-1" data-rise>${lines('Robots')}</h1>
    <div class="shop-bar"><p class="lead">Three robots, one system. Each works alone; together they share one map of your home.</p></div>
  </div>
</section>
<nav class="rnav-wrap" aria-label="Jump to a robot"><div class="rnav" data-rnav>
  ${ROBOTS.map((r) => `<a href="#${r.slug}" data-rnav-link="${r.slug}"><span class="rnav-k" aria-hidden="true">${esc(r.kind)}</span>${esc(r.name)}</a>`).join('')}<a href="#compare" data-rnav-link="compare"><span class="rnav-k" aria-hidden="true">All three</span>Compare</a>
</div></nav>
${ROBOTS.map((r) => `<section class="rb" id="${r.slug}" data-theme="dark" data-rb="${r.slug}" aria-labelledby="rb-${r.slug}">
  <div class="wrap">
    <div class="rb-intro">
      <div><p class="rb-quote">${esc(r.quote)}</p><h2 class="h-1" id="rb-${r.slug}" data-rise>${lines(r.name)}</h2></div>
      <div class="rb-intro-r"><p class="lead">${esc(r.line)}</p><p class="rb-actions">${chip('Full details', `robot-${r.slug}.html`, 'red', `Full details: ${esc(r.name)}`)}<a class="btn line" href="#h-nl2" aria-label="Follow the prototype: ${esc(r.name)}">Follow the prototype</a></p></div>
    </div>
    <figure class="rb-stage" tabindex="0">${img(r.stage || r.hero, { w: 1800, ratio: 16 / 9, sizes: '100vw' })}
      <figcaption class="rb-stage-cap"><b>${esc(r.name)}</b><span>${esc(r.lead)}</span><dl>${r.life.map(([n, u, l]) => `<div><dt>${esc(l)}</dt><dd>${esc(n)}${u ? `<small>${esc(u)}</small>` : ''}</dd></div>`).join('')}</dl></figcaption>
    </figure>

    <div class="rb-spec">
      <div class="rb-spec-pic">${img(({ one: 'spec-one', arm: 'spec-arm', mini: 'spec-mini' })[r.slug] || r.images[3], { w: 1100, ratio: 4 / 5, sizes: '(max-width: 860px) 100vw, 45vw' })}</div>
      <div class="rb-spec-text">
        <h3 class="h-2">Inside ${esc(r.name)}</h3>
        <div class="rb-big">${r.stats.slice(0, 2).map(([n, u, l]) => `<div><span class="meta">${esc(l)}</span><b>${esc(n)}<small>${esc(u)}</small></b></div>`).join('')}</div>
        <div class="rb-block"><h4>Specifications</h4><dl class="rb-rows">${r.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
        <div class="rb-block"><h4>Components</h4><dl class="rb-rows">${r.parts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
        <div class="rb-block"><h4>Production</h4><dl class="rb-rows">${r.build.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
        <div class="rb-block rb-interest"><h4>Interest</h4><p class="dim">${esc(r.name)} is a concept, so there is no waitlist and no count to show yet. Follow the prototype and you will hear first when test homes open.</p><a class="btn line" href="#h-nl2">Follow ${esc(r.name)}</a></div>
      </div>
    </div>
  </div>
</section>`).join('\n')}
<section class="sec" data-theme="light" id="compare" aria-labelledby="h-cmp">
  <div class="wrap">
    <div class="sec-head"><h2 class="h-2" id="h-cmp">Compare</h2><p class="lead">The numbers side by side.</p></div>
    <div class="table-scroll"><table class="compare">
      <thead><tr><th scope="col"><span class="vh">Spec</span></th>${ROBOTS.map((r) => `<th scope="col">${esc(r.name)}</th>`).join('')}</tr></thead>
      <tbody>
        <tr><th scope="row">Kind</th>${ROBOTS.map((r) => `<td data-l="${esc(r.name)}:">${r.kind}</td>`).join('')}</tr>
        ${['Height', 'Reach', 'Weight', 'Battery', 'Compute', 'Connectivity'].map((s) => `<tr><th scope="row">${s}</th>${ROBOTS.map((r) => `<td data-l="${esc(r.name)}:">${esc((r.specs.find((x) => x[0] === s) || [, '—'])[1]).replace('—', 'Not applicable')}</td>`).join('')}</tr>`).join('\n        ')}
      </tbody>
    </table></div>
  </div>
</section>
${newsletter('nl2')}
`});

/* ------------------------------------------------------------------ product */
// Three cards on each robot's opening photo: one big figure, the feature it stands for, one line on what it does.
const HERO_CARDS = {
  one: [['34', 'joints', 'Moves like you', 'Tidies, carries and fetches around the whole home.'], ['90', 'min', 'Quick charging', 'Docks by itself and is back to 80 % in an hour and a half.'], ['0', 'uploads', 'Private vision', 'Maps, faces and voices never leave the robot.']],
  arm: [['7', 'axes', 'Precise reach', 'Stirs, pours and hands you tools at the worktop.'], ['0.1', 'mm', 'Steady grip', 'Repeats a learned grip to a tenth of a millimetre.'], ['25', 'N', 'Stops on touch', 'Feels an unexpected push and backs away.']],
  mini: [['4K', '', 'Vision security', 'Watches the house while you are out, shutter closed when you are home.'], ['14', 'h', 'Long runtime', 'A full day on one charge, then back to its dock.'], ['3', 's', 'Instant alerts', 'From something unusual to a note on your phone.']],
};
// Size and power at a glance: one big figure per line, a thin rule under each, no drawing.
const DIMS_EXTRA = {
  one: [['Battery', '2.1', 'kWh', 'Swappable pack'], ['Charge to 80 %', '90', 'min', 'Docks by itself']],
  arm: [['Power', '120', 'W', 'Peak, from the mains'], ['Charging', '0', 'min', 'Always plugged in']],
  mini: [['Runtime', '14', 'h', 'On one charge'], ['Charge to full', '2', 'h', 'Docks by itself']],
};
const dimsBlock = (r) => {
  const S = Object.fromEntries(r.specs), u = (v) => String(v).match(/^([\d.,]+)\s*(\S+)/) || [, v, ''];
  const rows = [['Height', ...u(r.dims.h).slice(1)], ['Width', ...u(r.dims.w).slice(1)], ['Depth', ...u(r.dims.d).slice(1)], ['Weight', ...u(S.Weight).slice(1)], ...DIMS_EXTRA[r.slug]];
  return `<dl class="dims">${rows.map(([k, n, unit, note]) => `<div><dt>${k}</dt><dd><b>${esc(n)}<small>${esc(unit)}</small></b>${note ? `<span>${esc(note)}</span>` : ''}</dd></div>`).join('')}</dl>`;
};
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
  file: `robot-${r.slug}.html`, title: r.name, seo: `${r.name}: ${({ one: 'humanoid home robot', arm: 'counter-top robot arm', mini: 'home companion robot' })[r.slug]}, specs | BONE`, crumbs: [['Robots', SITE.url + '/robots'], [r.name, `${SITE.url}/robot-${r.slug}`]],
  description: `${r.name}, ${r.line.charAt(0).toLowerCase() + r.line.slice(1)} Specifications, finishes, photos and where the prototype stands. A BONE home robot concept.`,
  // a concept with no price yet: described as a product model, not an offer
  schema: { '@type': 'ProductModel', name: r.name, description: r.lead, category: 'Home robot', brand: { '@type': 'Brand', name: 'BONE' }, manufacturer: { '@id': SITE.url + '/#org' }, image: `${SITE.url}/${imgUrl(r.hero)}`, url: `${SITE.url}/robot-${r.slug}` },
  body: `
<section class="p-hero" data-theme="dark" aria-labelledby="h-p">
  <div class="bgimg">${img('ph-' + r.slug, { w: 2200, ratio: 16 / 9, eager: true, sizes: '100vw' })}</div>
  <div class="wrap grid">
    <h1 class="h-1" id="h-p" data-rise>${lines(esc(r.name))}</h1>
    <p class="lead">${esc(r.line)}</p>
  </div>
  <ul class="ph-cards" aria-label="${esc(r.name)} at a glance">${HERO_CARDS[r.slug].map(([n, unit, h, p]) => `<li><b>${esc(n)}<small>${esc(unit)}</small></b><span class="phc-h">${esc(h)}</span><span class="phc-p">${esc(p)}</span></li>`).join('')}</ul>
</section>
<nav class="p-sub" aria-label="${esc(r.name)}" data-theme="light"><a href="#look">Look around</a><a href="#specs">Specifications</a><a href="robots.html#compare">Compare</a></nav>
<section class="sec" data-theme="light" aria-labelledby="h-intro">
  <div class="wrap">
    <ol class="crumbs meta"><li><a href="index.html">Home</a></li><li><a href="robots.html">Robots</a></li><li aria-current="page">${esc(r.name)}</li></ol>
    <div class="grid"><h2 class="h-2 h-plain" id="h-intro" data-rise>${lines(r.kind === 'Humanoid' ? 'Strong, calm, careful' : r.kind === 'Arm' ? 'A second pair of hands' : 'Small, watchful, kind')}</h2></div>
    <p class="lead" style-x>${esc(r.lead)}</p>
    <div class="sec-tight">${dimsBlock(r)}</div>
    <dl class="spec-rows" style-x>${r.stats.slice(0, 3).map(([n, u, l]) => `<div><dt>${n} ${u}</dt><dd>${esc(l)}</dd></div>`).join('')}</dl>
  </div>
</section>
<section class="sec" data-theme="dark" id="look" aria-labelledby="h-look">
  <div class="wrap">
    <div class="sec-head"><h2 class="h-2" id="h-look">Look around</h2><p class="lead">${['', 'One view', 'Two views', 'Three views', 'Four views', 'Five views', 'Six views'][r.images.length]}. Pick one below.</p></div>
    <div class="viewer" data-viewer tabindex="0" aria-label="${esc(r.name)} views. Use the tabs below or the left and right arrow keys.">
      ${r.images.map((k, i) => img(k, { w: 1800, ratio: 16 / 9, sizes: '(max-width: 1680px) 100vw, 1680px', cls: i ? '' : 'is-on' })).join('')}
    </div>
    <div class="viewer-tabs" role="tablist" aria-label="Views" data-viewer-tabs data-n="${r.images.length}">${r.images.map((k, i) => `<button type="button" role="tab" aria-selected="${i ? 'false' : 'true'}">${({ 'v-front': 'Front', 'v-profile': 'Side', 'v-body': 'Full', 'v-hands': 'Hands', 'day-phone': 'In use', 'day-money': 'Spotlight', 'day-guard': 'Watch', 'day-brief': 'Profile' })[k] || 'View'}</button>`).join('')}</div>
  </div>
</section>
<section class="sec" data-theme="dark" aria-labelledby="h-col">
  <div class="wrap fin">
    <h2 class="h-1 fin-t" id="h-col" data-rise>${lines('Three finishes')}</h2>
    <p class="lead fin-s">Every finish is wipe-clean and scratch-resistant. Pick one now and change your mind until you confirm.</p>
    <div class="swatches fin-list" role="group" aria-label="Finish" data-swatches>${r.colours.map((c, i) => `<button class="swatch fin-sw" type="button" aria-pressed="${i ? 'false' : 'true'}" data-colour="${c.id}"><i class="sw-${c.id}" aria-hidden="true"></i><span><b>${esc(c.name)}</b><span class="vh">: </span><small>${esc(c.note)}</small></span></button>`).join('')}</div>
  </div>
</section>
<section class="sec-tight" data-theme="dark" aria-label="${esc(r.name)} in numbers">
  <div class="wrap stats">${r.stats.map(([n, u, l]) => `<div class="stat"><b data-count-to="${n}">${n}</b><span>${esc(l)}${u ? ` <span class="unit">[${esc(u)}]</span>` : ''}</span></div>`).join('')}</div>
</section>
<section class="sec" data-theme="light" id="specs" aria-labelledby="h-specs">
  <div class="wrap">
    <div class="label-col"><h2 class="h-3" id="h-specs">Specifications</h2><dl class="spec-rows">${r.specs.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></div>
  </div>
</section>
<section class="sec" data-theme="dark" aria-labelledby="h-other">
  <div class="wrap">
    <h2 class="h-3" id="h-other">The other robots</h2>
    <div class="cards cards-2">${ROBOTS.filter((x) => x.slug !== r.slug).map((x) => `<article class="card"><div class="ph">${img(x.hero, { w: 900, ratio: 4 / 5, sizes: '(max-width: 620px) 100vw, 33vw' })}</div><div class="body"><div class="row"><h3><a class="stretched" href="robot-${x.slug}.html">${esc(x.name)}</a></h3><span class="go-mini" aria-hidden="true">${arrow}</span></div><p class="dim">${esc(x.line)}</p></div></article>`).join('')}</div>
  </div>
</section>
`});

/* ------------------------------------------------------------------ technology */
export const technology = () => ({
  file: 'technology.html', title: 'Technology', seo: 'Technology: on-device AI, robot hands and privacy | BONE', description: 'How BONE robots see, move and decide: on-device thinking, hands with force sensing, a physical camera shutter and quiet belt-driven joints.',
  body: `
<div class="tech-top" data-traces><svg class="traces" aria-hidden="true"></svg>
<section class="page-head tech-head" data-theme="light">
  <div class="wrap tech-grid">
    <h1 class="h-1" data-rise>${lines('Machines that', 'learn the home')}</h1>
    <div class="tech-pic tp-a">${img('day-brief', { w: 700, ratio: 2.4, sizes: '(max-width: 760px) 60vw, 26vw' })}<div class="tp-over"><span>Perception</span><b>6 depth cameras</b></div></div>
    <div class="tech-pic tp-b">${img('arm', { w: 600, ratio: 2.3, sizes: '(max-width: 760px) 50vw, 22vw' })}<div class="tp-over"><span>Touch</span><b>11 joints a hand</b></div></div>
  </div>
</section>
<section class="sec" data-theme="light" aria-label="What BONE does">
  <div class="wrap">
    <p class="rebus" data-rebus>
      <span>Robots</span> <span class="rb-img">${img('hand', { w: 400, ratio: 1.6, sizes: '160px' })}</span> <span>that tidy,</span>
      <span>fetch</span> <span class="rb-ico" aria-hidden="true">${icon('hands')}</span> <span>and keep</span> <span class="rb-out">watch</span>
      <span class="rb-img">${img('face', { w: 400, ratio: 1.6, sizes: '160px' })}</span> <span>while you</span> <span class="rb-out">rest</span>
    </p>
  </div>
</section>
</div>
<section class="hcase" data-hcase data-theme="dark" aria-labelledby="h-sys">
  <div class="hcase-pin">
    <h2 class="vh" id="h-sys">The system</h2>
    <div class="hcase-track" data-hcase-track>
      ${[['Perception', 'Six depth cameras and four microphones build a live map of every room.', 'neck', 'Sock or cable? It knows.', [['6', 'depth cameras'], ['4', 'microphones']], ['See BONE One', 'robots.html#one']],
         ['Hands', 'Grip is learned once per object and remembered, so a glass and a pan get different hands.', 'hand', 'A force sensor in every fingertip', [['11', 'joints per hand'], ['8', 'kg with two hands']], ['See BONE Arm', 'robots.html#arm']],
         ['Mind', 'A planner on the robot breaks "tidy the kitchen" into small steps and checks each one before moving on.', 'day-phone', 'Checks every step', [['1', 'planner, on board'], ['0', 'cloud calls needed']], null],
         ['Privacy', 'Everything is processed on the robot. A shutter you can see covers the cameras.', 'face', 'Light on means camera on', [['1', 'physical shutter'], ['0', 'video uploads']], ['Read the privacy notes', 'privacy.html']],
         ['Power', 'A battery you can swap in seconds, and a dock the robot finds by itself.', 'stand', 'Docks by itself at night', [['2.1', 'kWh, swappable'], ['90', 'min to 80 %']], ['Compare the robots', 'robots.html#compare']]]
        .map(([h, p, k, bub, st, btn], i) => `<article class="hcase-panel v${i % 3}">
        <div class="ph">${img(k, { w: 1400, ratio: [16 / 10, 3 / 4, 1][i % 3], sizes: '(max-width: 760px) 100vw, 60vw' })}<span class="hc-bubble"><i aria-hidden="true"></i>${bub}</span></div>
        <div class="txt"><h3 class="h-2">${h}</h3><p class="dim">${p}</p>
          <dl class="hc-stats">${st.map(([n, l]) => `<div><dd>${n}</dd><dt>${l}</dt></div>`).join('')}</dl>
          ${btn ? `<a class="tlink" href="${btn[1]}"><span>${btn[0]}</span> ${arrow}</a>` : ''}</div>
      </article>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="ready" data-theme="dark" aria-labelledby="h-ready" data-ready data-sink>
  <div class="wrap" data-sink-in>
    <h2 class="ready-t" id="h-ready">${'Ready to be taken <em>care</em> of?'.split(' ').map((w) => `<span class="rw"><span>${w}</span></span>`).join(' ')}</h2>
    <p class="ready-a">${chip('See the robots', 'robots.html', 'red')}</p>
  </div>
  <div class="sink-shade" aria-hidden="true"></div>
</section>
<section class="sec over" data-theme="dark" aria-labelledby="h-learn">
  <div class="wrap grid">
    <div class="learn-head"><h2 class="h-2" id="h-learn" data-rise>${lines('It learns by', 'watching you')}</h2>
      <figure class="learn-pic">${img('joint', { w: 640, ratio: 4 / 3, sizes: '320px' })}<figcaption>Shown once, practised overnight.</figcaption></figure></div>
    <div class="learn-text"><p class="lead">Show it once how you fold a towel or where the cups go. It practises in a simulation of your home overnight and asks before trying something new.</p>
    <dl class="spec-rows"><div><dt>Imitation</dt><dd>Learns a task from one or two demonstrations</dd></div><div><dt>Practice</dt><dd>Rehearses overnight in a copy of your rooms</dd></div><div><dt>Asking</dt><dd>Checks with you before any new kind of task</dd></div></dl></div>
  </div>
</section>
<section class="sec xg-sec" data-theme="dark" aria-labelledby="h-orbit">
  <div class="wrap"><div class="sec-head"><h2 class="h-2" id="h-orbit">Look closer</h2><p class="lead">Drag the field in any direction, or use the arrow keys. Open a card to read about it.</p></div></div>
  <div class="xg" data-xg data-proui-cut-ok tabindex="0" aria-label="What the robots do. Drag or use the arrow keys to move, Enter to open a card.">
    ${Array.from({ length: 36 }, (_, n) => {
      const P = [['xg-stage', 'Family', 'Three robots share one map of your home, so the one nearest does the job.'],
        ['day-guard', 'Security', 'Knows who belongs at the door, checks windows while you are out and calls you if something is off.'],
        ['xg-hand', 'Kitchen', 'Arm stirs, holds and passes, then folds flat against the wall when dinner is done.'],
        ['xg-profile', 'Care', 'Reminders for medicine and appointments, and a story read aloud at bedtime.'],
        ['xg-portrait', 'Communication', 'Talk to it in English, Czech, German or Spanish. It answers, and asks before anything new.'],
        ['day-money', 'Finances', 'Bills paid on time, subscriptions you forgot flagged, a monthly budget that stays honest.'],
        ['xg-stand', 'Energy', 'It docks by itself at night, swaps a 2.1 kWh battery in seconds and rests at 23 dB.'],
        ['xg-head', 'Privacy', 'Video never leaves the robot. A shutter you can see, and a light whenever a camera is on.'],
        ['xg-arm', 'Learning', 'Show it a task once or twice. It practises overnight in a copy of your rooms.'],
        ['xg-side', 'Garden', 'Sealed joints for balconies and gardens: watering, carrying, sweeping the terrace.']];
      const [k, t, f] = P[(n * 3 + Math.floor(n / 9)) % P.length];
      return `<button class="xg-tile" type="button" data-xg-tile data-title="${t}" data-fact="${f}">${img(k, { w: 520, ratio: 4 / 5, alt: '', sizes: '260px' })}<span class="xg-cap"><b>${t}</b></span></button>`;
    }).join('')}
  </div>
  <div class="xg-panel" data-xg-panel role="region" aria-live="polite" aria-labelledby="xg-title" hidden>
    <svg class="xg-circuit" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 520H200L245 475H470"/><path d="M0 536H206L251 491H430"/><path d="M0 600H260L300 640H520"/><path d="M60 0V180L110 230H330"/><path d="M1600 300H1380L1340 340H1150"/><path d="M1600 316H1386L1346 356H1190"/><path d="M1600 420H1440L1400 460V560"/><path d="M1500 900V780L1460 740H1300"/><path d="M380 900V830L420 790H560"/><rect x="130" y="700" width="150" height="90" rx="6"/><path d="M155 700v-14M155 790v14"/><path d="M180 700v-14M180 790v14"/><path d="M205 700v-14M205 790v14"/><path d="M230 700v-14M230 790v14"/><path d="M255 700v-14M255 790v14"/><rect x="1330" y="600" width="120" height="80" rx="6"/><path d="M1354 600v-14M1354 680v14"/><path d="M1378 600v-14M1378 680v14"/><path d="M1402 600v-14M1402 680v14"/><path d="M1426 600v-14M1426 680v14"/><rect class="f" x="1180" y="90" width="12" height="30" rx="2"/><rect class="f" x="1202" y="90" width="12" height="30" rx="2"/><rect class="f" x="1224" y="90" width="12" height="30" rx="2"/><rect class="f" x="1246" y="90" width="12" height="30" rx="2"/><rect class="f" x="1268" y="90" width="12" height="30" rx="2"/><rect class="f" x="1290" y="90" width="12" height="30" rx="2"/><rect class="f" x="220" y="90" width="12" height="30" rx="2"/><rect class="f" x="242" y="90" width="12" height="30" rx="2"/><rect class="f" x="264" y="90" width="12" height="30" rx="2"/><rect class="f" x="286" y="90" width="12" height="30" rx="2"/><circle cx="470" cy="475" r="5"/><circle cx="430" cy="491" r="5"/><circle cx="520" cy="640" r="5"/><circle cx="330" cy="230" r="5"/><circle cx="1150" cy="340" r="5"/><circle cx="1190" cy="356" r="5"/><circle cx="1400" cy="560" r="5"/><circle cx="1300" cy="740" r="5"/><circle cx="560" cy="790" r="5"/><circle class="f" cx="200" cy="520" r="4"/><circle class="f" cx="1380" cy="300" r="4"/><circle class="f" cx="110" cy="230" r="4"/><circle class="f" cx="1440" cy="420" r="4"/></svg>
    <button class="sheet-close" type="button" data-xg-close aria-label="Close">${cross}</button>
    <div class="xg-panel-in"><p class="xg-k">Look closer</p><h3 class="xg-t" id="xg-title" data-xg-title></h3><p class="xg-f" data-xg-fact></p></div>
  </div>
</section>
${newsletter('nl3')}
`});

/* ------------------------------------------------------------------ company */
export const company = () => ({
  file: 'company.html', title: 'Company', seo: 'Company: who builds BONE robots and the roadmap | BONE', description: 'BONE is a design concept for home robots made in Prague: why it exists, who is behind it, how the robots are built and tested, and the roadmap to 2028.',
  body: `
<section class="page-head" data-theme="dark">
  <div class="wrap grid"><h1 class="h-1" data-rise>${lines('Company')}</h1><p class="two-tone">Homes are full of small, endless work. <span>BONE exists to take it over, without watching you while it does.</span></p></div>
</section>
<section class="sec-tight" data-theme="dark" aria-labelledby="h-mission">
  <div class="wrap"><figure class="mission ph-frame wide"><img src="assets/img/mission-1821.webp" srcset="assets/img/mission-900.webp 900w, assets/img/mission-1821.webp 1821w" sizes="100vw" width="1821" height="864" alt="" loading="lazy" decoding="async">
    <figcaption class="mission-in"><h2 class="mission-t" id="h-mission">Give every home its evenings back.</h2>
      <p class="mission-p">BONE is designed in Prague by <b>denysovski</b>, with <b>Ada Kroll</b> on hands and motion, <b>Tomas Vane</b> on the planner and <b>Mira Holt</b> on privacy.</p></figcaption>
  </figure></div>
</section>
<section class="sec-tight" data-theme="dark" aria-label="BONE in figures">
  <div class="wrap"><dl class="co-stats">
    <div><dt>Robots in one system</dt><dd>3</dd></div><div><dt>Video sent to a cloud</dt><dd>0</dd></div><div><dt>Parts you can swap at home</dt><dd>4</dd></div><div><dt>Designed in</dt><dd>Prague</dd></div>
  </dl></div>
</section>
<section class="sec" data-theme="dark" aria-labelledby="h-prin">
  <div class="wrap">
    <div class="label-col no-rule"><h2 class="h-3" id="h-prin">What we hold to</h2>
      <dl class="spec-rows principles">
        <div><dt>Nothing leaves the home</dt><dd>Thinking happens on the robot. No account, no cloud video.</dd></div>
        <div><dt>Quiet over fast</dt><dd>A robot that is calm to live with beats one that is quick.</dd></div>
        <div><dt>Repairable</dt><dd>Batteries, hands and covers can be swapped at home.</dd></div>
        <div><dt>Asks first</dt><dd>Nothing new is tried without your yes.</dd></div>
      </dl>
    </div>
  </div>
</section>
<section class="sec" data-theme="dark" aria-labelledby="h-build">
  <div class="wrap">
    <div class="sec-head"><h2 class="h-2" id="h-build">How we build</h2><p class="lead">Slowly, by hand, and in real homes before anywhere else.</p></div>
    <div class="build">
      ${[['Designed in Prague', 'Every part starts as a drawing and a printed model on one bench in Prague.', 'day-brief'], ['Tested in real homes', 'Prototypes live with test families for months before anything is final.', 'day-guard'], ['Repaired at home', 'Batteries, hands and covers come off with one tool, so a robot lasts.', 'hand']]
        .map(([h, p, k]) => `<article class="build-c"><div class="build-pic">${img(k, { w: 800, ratio: 4 / 3, sizes: '(max-width: 760px) 100vw, 33vw' })}</div><h3 class="h-3">${h}</h3><p class="dim">${p}</p></article>`).join('')}
    </div>
  </div>
</section>
<section class="sec" data-theme="dark" id="roadmap" aria-labelledby="h-road">
  <div class="wrap">
    <h2 class="h-2" id="h-road" data-rise>${lines('Roadmap')}</h2>
    <p class="meta" style-x>Planned dates for the concept.</p>
    <div class="tl-wrap" data-timeline><span class="head" aria-hidden="true"></span>
      <ol class="timeline">
        ${[['Spring 2026', 'Concept and first prototypes', 'Mechanics, hands and the on-device planner tested on the bench.'],
           ['Winter 2026', 'BONE Mini prototype', 'The companion robot leaves the bench for real homes.'],
           ['Spring 2027', 'BONE Arm prototype', 'The counter-top arm in test kitchens and workshops.'],
           ['Autumn 2027', 'BONE One prototype', 'The full-size humanoid lives with its first test families.'],
           ['2028', 'One system', 'All three robots share one map and work as a team.']]
          .map(([t, h, p]) => `<li><time class="meta">${t}</time><h3>${h}</h3><p>${p}</p></li>`).join('\n        ')}
        <li class="tl-final"><span class="meta">The finish line</span><h3>Full release</h3><p>Want to be notified when BONE leaves the prototype stage?</p><p class="tl-cta">${chip('Join the newsletter', '#newsletter', 'red')}</p></li>
      </ol>
    </div>
  </div>
</section>
<section class="sec cyber-sec" data-theme="dark" aria-labelledby="h-partners">
  <div class="wrap">
    <div class="sec-head"><h2 class="h-2" id="h-partners">Collaborations</h2><p class="lead">The workshops and labs BONE is imagined with, and the league it sponsors. All of them are invented for this concept.</p></div>
    <div class="cyber">
      <article class="cy-cell"><span class="cy-k">Actuators</span><p class="cy-logo">KORVA</p><h3 class="cy-name">KORVA Actuators</h3><p class="cy-d">Belt-driven joints that keep BONE One at 23 dB when it rests.</p><a class="tlink" href="technology.html#h-sys"><span>How the joints work</span> ${arrow}</a></article>
      <article class="cy-cell"><span class="cy-k">Vision</span><p class="cy-logo">LUMEN/GRID</p><h3 class="cy-name">Lumengrid</h3><p class="cy-d">Depth cameras with a shutter you can see, built into every visor.</p><a class="tlink" href="privacy.html"><span>Read the privacy notes</span> ${arrow}</a></article>
      <article class="cy-cell"><span class="cy-k">Energy</span><p class="cy-logo">cellform</p><h3 class="cy-name">Cellform Energy</h3><p class="cy-d">The swappable 2.1 kWh pack and the dock the robot finds by itself.</p><a class="tlink" href="robots.html#one"><span>See the battery specs</span> ${arrow}</a></article>
      <article class="cy-cell"><span class="cy-k">Materials</span><p class="cy-logo">STRATA</p><h3 class="cy-name">Strata Materials</h3><p class="cy-d">The wipe-clean, food-safe shell of BONE Arm and its gripper.</p><a class="tlink" href="robots.html#arm"><span>Meet BONE Arm</span> ${arrow}</a></article>
      <article class="cy-cell"><span class="cy-k">Testing</span><p class="cy-logo">ORBIT/LAB</p><h3 class="cy-name">Orbit Kitchen Lab</h3><p class="cy-d">Test kitchens where Arm learns to stir, hold and pass.</p><a class="tlink" href="#roadmap"><span>See the roadmap</span> ${arrow}</a></article>
      <article class="cy-cell"><span class="cy-k">Sponsorship</span><p class="cy-logo">LE CUP</p><h3 class="cy-name">Little Engineers Cup</h3><p class="cy-d">A school robotics league we sponsor: parts, mentors and a summer final.</p><a class="tlink" href="#h-contact"><span>Ask about the league</span> ${arrow}</a></article>
    </div>
  </div>
</section>
<section class="sec" data-theme="light" aria-labelledby="h-contact">
  <div class="wrap label-col co-contact"><h2 class="h-3" id="h-contact">Contact</h2><div><p class="lead">BONE is a concept by the designer behind this site. Questions, ideas and collaborations are welcome on GitHub.</p><p class="co-actions"><a class="btn chip dark" href="https://github.com/denysovski" rel="noopener">github.com/denysovski<i>${arrow}</i></a></p></div></div>
</section>
`});

/* ------------------------------------------------------------------ support */
export const support = () => ({
  file: 'support.html', title: 'Support', seo: 'Support: questions about BONE home robots | BONE', description: 'Answers about BONE home robots: buying, offline use, what the camera keeps, safety around children and pets, and a form to ask anything else.',
  schema: { '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  body: `
<section class="page-head" data-theme="dark"><div class="wrap grid"><h1 class="h-1" data-rise>${lines('Support')}</h1><p class="lead">Most answers are below. If yours is not, write to us.</p></div></section>
<section class="sec-tight" data-theme="dark" aria-label="Questions"><div class="wrap"><div class="acc" data-acc>${faq().join('')}</div></div></section>
<section class="sec paper" data-theme="light" id="contact" aria-labelledby="h-form">
  <div class="wrap contact">
    <div class="contact-side">
      <h2 class="h-2" id="h-form">Ask a question</h2>
      <p class="lead">The robots, privacy, safety or anything else. One form, a real answer.</p>
      <ul class="contact-points">
        <li>${arrow}<span>Answers in English or Czech</span></li>
        <li>${arrow}<span>No account needed</span></li>
        <li>${arrow}<span>Concept site: nothing is sent yet</span></li>
      </ul>
    </div>
    <form class="contact-form panel" data-contact novalidate>
      <div class="row2">
        <div class="field"><label for="c-name">Name</label><input class="input" id="c-name" name="name" autocomplete="name" placeholder="Jana Nováková" required aria-describedby="c-name-err"><p class="err" id="c-name-err" aria-live="polite"></p></div>
        <div class="field"><label for="c-email">Email</label><input class="input" id="c-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required aria-describedby="c-email-err"><p class="err" id="c-email-err" aria-live="polite"></p></div>
      </div>
      <div class="field"><label for="c-topic">Topic</label><select class="input" id="c-topic" name="topic"><option>The robots</option><option>Privacy and data</option><option>Safety</option><option>Press and collaboration</option><option>Something else</option></select></div>
      <div class="field"><div class="label-row"><label for="c-msg">Message</label><span class="hint" data-count-msg aria-hidden="true">0 / 1000</span></div><textarea class="input" id="c-msg" name="message" rows="6" maxlength="1000" placeholder="What would you like to know?" required aria-describedby="c-msg-err"></textarea><p class="err" id="c-msg-err" aria-live="polite"></p></div>
      <div class="form-foot"><p class="hint">We only use your email to answer this question.</p><button class="btn red chip" type="submit">Send question<i>${arrow}</i></button></div>
      <div class="done" role="status" tabindex="-1"><span class="done-mark" aria-hidden="true">${arrow}</span><div><b>Thanks, your question is ready.</b><p>This is a concept site, so nothing was sent. Your words stayed in this tab.</p></div></div>
    </form>
  </div>
</section>
`});

/* ------------------------------------------------------------------ simple pages */
const simple = (file, title, description, h, html, seo = '') => ({ file, title, seo, description, body: `
<section class="page-head" data-theme="dark"><div class="wrap"><h1 class="h-1" data-rise>${lines(h)}</h1></div></section>
<section class="sec-tight" data-theme="dark"><div class="wrap prose">${html}</div></section>` });

export const privacy = () => simple('privacy.html', 'Privacy', 'Privacy on the BONE website: what it stores and what it does not. No cookies, no tracking, no analytics; your preferences stay in your own browser.', 'Privacy', `
<p class="lead">This site does not track you and sets no cookies.</p>
<h2>What is stored, and where</h2>
<p>Only in your own browser (local storage): whether interface sound is on. You can clear it by clearing site data in your browser.</p>
<h2 id="cookies">Cookies</h2>
<p>None. That is why there is no cookie banner.</p>
<h2>Forms</h2>
<p>BONE is a design concept. The newsletter and contact forms check what you type but send nothing to a server.</p>
<h2>Images</h2>
<p>Every image is served from this site. No outside image service sees your visit.</p>`, 'Privacy: no cookies, no tracking, no analytics | BONE');

export const credits = () => simple('credits.html', 'Image credits', 'Image credits for the BONE website: where the robot photos and renders come from and how they may be used.', 'Image credits', `
<p class="lead">The robot images are concept renders made for BONE. They show a design idea, not a built product.</p>
<dl class="spec-rows">${Object.values(PHOTOS).map((p) => `<div><dt>${esc(p.alt)}</dt><dd>BONE concept render</dd></div>`).join('')}</dl>`, 'Image credits: robot photos and renders | BONE');

export const notFound = () => ({ file: '404.html', title: 'Page not found', description: 'This page does not exist.', body: `
<section class="nf" data-theme="dark"><div><h1 class="h-mega" aria-label="Page not found">404</h1><p class="lead">This page walked off. The rest of the site is still here.</p><p><a class="btn chip" href="index.html">Back home<i>${arrow}</i></a> <a class="btn line" href="robots.html">See the robots</a></p></div></section>` });
