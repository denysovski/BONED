// Shared pieces for the BONE build: images, logo mark, icons, head, navigation, menu, footer.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const ver = (f) => createHash('sha1').update(readFileSync(new URL('../src/assets/' + f, import.meta.url))).digest('hex').slice(0, 8);

const IMAGES = JSON.parse(readFileSync(new URL('../src/data/images.json', import.meta.url), 'utf8'));
export const PHOTOS = IMAGES.photos;
export const IMG = Object.fromEntries(Object.entries(IMAGES.use).map(([k, v]) => [k, PHOTOS[v]]));
export const ROBOTS = JSON.parse(readFileSync(new URL('../src/data/robots.json', import.meta.url), 'utf8'));
export const SITE = { name: 'BONE', url: 'https://denysovski.github.io/BONED', lang: 'en', year: 2026 };

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const eur = (n) => '€' + n.toLocaleString('en-GB');

// Self-hosted photos (greyscale WebP at three widths). Every card crops with object-fit: cover; the op-<file>
// class keeps each photo's subject in view (object-position from images.json), so no card ever shows an empty band.
import { existsSync } from 'node:fs';
const has2400 = (p) => existsSync(new URL(`../src/assets/img/p-${p.file}-2400.webp`, import.meta.url));
const WS = [560, 1100, 1650];
const src = (p, w) => `assets/img/p-${p.file}-${w}.webp`;
export function img(key, { w = 1200, ratio = 4 / 5, cls = '', sizes = '100vw', eager = false, lazy = true, alt, attrs = '' } = {}) {
  const p = IMG[key]; if (!p) throw new Error('No image ' + key);
  const h = Math.round(w / ratio);
  const set = [...WS, 2400].filter((ww) => existsSync(new URL(`../src/assets/img/p-${p.file}-${ww}.webp`, import.meta.url))).map((ww) => `${src(p, ww)} ${ww}w`).join(', ');
  const c = `op-${p.file}${cls ? ' ' + cls : ''}`;
  return `<img src="${src(p, 1100)}" srcset="${set}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt ?? p.alt)}" class="${c}" ${eager ? 'fetchpriority="high"' : lazy ? 'loading="lazy"' : ''} decoding="async"${attrs ? ' ' + attrs : ''}>`;
}
export const imgUrl = (key, w = 1100) => src(IMG[key], WS.includes(w) ? w : 1100);
export const photoCss = () => Object.values(PHOTOS).map((p) => `img.op-${p.file} { object-position: ${p.pos}; }`).join('\n');

// Logo mark: a head-on robot visor. An asymmetric cut octagon with a slanted visor slot and one red sensor.
export const MARK_BODY = 'M18 3H40L45 8V36L36 45H8L3 40V18Z M11 21H38L35 27H8Z';
export const MARK_EYE = 'M28 22.5h6l-1.5 3h-6z';
export const mark = (cls = '', label = '') =>
  `<svg class="mark ${cls}" viewBox="0 0 48 48" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}><path class="mark-body" fill-rule="evenodd" d="${MARK_BODY}"/><path class="mark-eye" d="${MARK_EYE}"/></svg>`;

// Arrow 22 from SHAPEIT (denysovski.github.io/SHAPEIT/#/422), filled in the text colour
export const arrow = `<svg class="arrow" viewBox="-8 -8 116 116" aria-hidden="true"><path fill="currentColor" d="m6 7.26l88 42.74l-88 42.74l44.06-42.74z"/></svg>`;
export const plus = `<svg class="arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M2 8h12" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
export const cross = `<svg class="arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
export const chip = (label, href, cls = '', aria = '') => `<a class="btn chip ${cls}" href="${href}"${aria ? ` aria-label="${aria}"` : ''}>${label}<i aria-hidden="true">${arrow}</i></a>`;

const NAV_L = [['technology.html', 'Technology']];
const NAV_R = [['company.html', 'Company']];
const roll = (t) => `<span class="roll"><span>${t}</span><span aria-hidden="true">${t}</span></span>`;

export function nav(current) {
  const link = ([h, t]) => `<a class="nav-link only-wide" href="${h}"${h === current ? ' aria-current="page"' : ''}>${roll(t)}</a>`;
  return `<a class="skip" href="#main">Skip to content</a>
<header class="nav" data-nav>
  <nav class="nav-bar" aria-label="Main">
    <div class="nav-side"><a class="nav-cta" href="robots.html"${current === 'robots.html' ? ' aria-current="page"' : ''}>See the robots</a>${NAV_L.map(link).join('')}</div>
    <a class="nav-logo" href="index.html" aria-label="BONE, home">${mark('', '')}</a>
    <div class="nav-side end">${NAV_R.map(link).join('')}
      <a class="nav-cta only-narrow" href="robots.html" tabindex="-1" aria-hidden="true">See the robots</a>
      <button class="nav-menu-btn" type="button" aria-expanded="false" aria-controls="menu" data-menu-btn><span class="nav-menu-t">Menu</span> <i aria-hidden="true"></i></button>
    </div>
  </nav>
</header>
<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu" data-theme="red">
  <div class="menu-in">
    <div>
      <div class="menu-word">${mark('', '')}</div>
      <div class="menu-small">
        ${ROBOTS.map((r) => `<a href="robot-${r.slug}.html">${esc(r.name)} ${arrow}</a>`).join('')}
        <a href="support.html">Support ${arrow}</a><a href="credits.html">Photo credits ${arrow}</a><a href="privacy.html">Privacy ${arrow}</a>
      </div>
    </div>
    <ul class="menu-big">
      ${[['index.html', 'Home', 'Start'], ['robots.html', 'Robots', 'Three models'], ['technology.html', 'Technology', 'How they work'], ['company.html', 'Company', 'Who and when']]
        .map(([h, t, s]) => `<li><a href="${h}"${h === current ? ' aria-current="page"' : ''}><small aria-hidden="true">${s}</small>${t}</a></li>`).join('\n      ')}
    </ul>
    <div class="menu-foot"><p class="meta" style-free>Home robots, designed in Prague.</p></div>
  </div>
</div>`.replace(' style-free', '');
}

export function footer() {
  return `<footer class="foot" data-theme="carbon">
  <div class="wrap">
    <div class="foot-top">
      <div class="foot-news" id="newsletter">
        <h2>Newsletter</h2>
        <p>One short letter when a prototype moves on. Nothing else.</p>
        <form class="news-form" data-news novalidate>
          <div class="field"><label class="vh" for="fn-email">Email</label>
          <div class="inline-form"><input class="input" id="fn-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required aria-describedby="fn-err"><button class="btn sm" type="submit">Subscribe</button></div>
          <p class="err" id="fn-err" aria-live="polite"></p></div>
          <p class="done" role="status">You are on the list. ${arrow}</p>
        </form>
      </div>
      <div><h2>Robots</h2><ul>${ROBOTS.map((r) => `<li><a href="robot-${r.slug}.html">${esc(r.name)}</a></li>`).join('')}<li><a href="robots.html#compare">Compare</a></li></ul></div>
      <div><h2>Company</h2><ul><li><a href="technology.html">Technology</a></li><li><a href="company.html">Company</a></li><li><a href="company.html#roadmap">Roadmap</a></li></ul></div>
      <div><h2>Help</h2><ul><li><a href="support.html">Support</a></li><li><a href="support.html#contact">Contact</a></li><li><a href="https://github.com/denysovski/BONED" rel="noopener">Source on GitHub</a></li></ul></div>
      <div><h2>Legal</h2><ul><li><a href="privacy.html">Privacy</a></li><li><a href="credits.html">Photo credits</a></li><li><a href="privacy.html#cookies">No cookies</a></li></ul></div>
    </div>
    <div class="foot-tiles">
      <div><span class="meta">Status</span><b><span class="status-dot" aria-hidden="true"></span>Prototypes in testing</b></div>
      <div><span class="meta">Prague</span><b><time data-clock>--:--</time></b></div>
      <div><span class="meta">Next prototype</span><b>BONE Mini, winter 2026</b></div>
      <div><span class="meta">Interface sound</span><button class="toggle" type="button" aria-pressed="false" aria-label="Interface sound" data-sound>Sound <span class="sw" aria-hidden="true"></span></button></div>
    </div>
    <div class="foot-sign">${mark('', '')}<p class="foot-line">Robots that live quietly at home.</p><a class="btn chip red" href="robots.html">See the robots<i>${arrow}</i></a></div>
    <div class="foot-bottom">
      <p>© ${SITE.year} BONE. A design concept by <a href="https://github.com/denysovski" rel="noopener">denysovski</a>. Specs are design targets.</p>
      <a class="tlink" href="#top" data-top><span>Back to top</span></a>
    </div>
  </div>
</footer>
<div class="toast" role="status" aria-live="polite" data-toast></div>`;
}

// First-visit loader: a tuning dial of years. Minimal and heavy: one mark per year, a label every four, a red needle
// that runs from the wheel to a huge read-out. The wheel turns from 2020 to 2048 and the read-out rolls along.
const DIAL = { r: 760, from: 2004, to: 2064, step: 3.2 }; // step: degrees per year
function loaderMarkup() {
  const { r, from, to, step } = DIAL, ticks = [], labels = [], dots = [];
  // five marks a year, like a tuning scale: a long one on the year (longer still every two years, where the label
  // is) and four short ones between
  for (let y = from; y <= to; y++) for (let k = 0; k < 5 && !(y === to && k); k++) {
    const deg = -((y - 2020) + k / 5) * step, a = deg * Math.PI / 180, len = k ? 14 : (y % 2 ? 30 : 46), r0 = r - len;
    ticks.push(`<line x1="${(Math.cos(a) * r0).toFixed(1)}" y1="${(Math.sin(a) * r0).toFixed(1)}" x2="${(Math.cos(a) * r).toFixed(1)}" y2="${(Math.sin(a) * r).toFixed(1)}"${k ? '' : y % 2 ? ' class="yr"' : ' class="mj"'}/>`);
    if (!k && y % 2 === 0) labels.push(`<text x="${r - 70}" y="0" transform="rotate(${deg})" dy=".35em" data-y="${y}">${y}</text>`);
  }
  for (let d = -110; d <= 80; d += .8) { const a = d * Math.PI / 180, rr = r + 42; dots.push(`<circle cx="${(Math.cos(a) * rr).toFixed(1)}" cy="${(Math.sin(a) * rr).toFixed(1)}" r="1.3"/>`); }
  const box = 2 * (r + 60), vb = `${-box / 2} ${-box / 2} ${box} ${box}`;
  // each rolling column is a small drum of ten digits (ProUI rotating word wheel): the one in the middle is sharp,
  // its neighbours above and below shrink, fade and blur with their distance from it; a hidden 0 gives the width
  const col = `<span class="ld-ph">0</span>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<span class="ld-d">${n}</span>`).join('')}`;
  return `<div class="loader" data-loader aria-hidden="true">
  <div class="ld-bg"></div>
  <div class="ld-in">
    <div class="ld-wheelwrap" data-ld-wrap>
      <div class="ld-dial ld-dots" data-ld-dots><svg viewBox="${vb}">${dots.join('')}</svg></div>
      <div class="ld-dial" data-ld-wheel><svg viewBox="${vb}"><g id="ld-wh"><circle class="ld-rim" r="${r}"/><g class="ld-ticks">${ticks.join('')}</g><g class="ld-nums">${labels.join('')}</g></g></svg></div>
      <div class="ld-dial ld-smear" data-ld-wheel-blur><svg viewBox="${vb}">${[-.9, -.6, -.3, .3, .6, .9].map((o) => `<use href="#ld-wh" transform="rotate(${o})"/>`).join('')}</svg></div>
    </div>
    <span class="ld-win" data-ld-win><i></i></span>
    <span class="ld-needle" data-ld-needle></span>
    <div class="ld-display">
      <p class="ld-title" data-ld-fade>Future is now<sup>(Robots)</sup></p>
      <p class="ld-num" data-ld-pill><span class="ld-dim">20</span><span class="ld-roll"><span class="ld-col" data-ld-col>${col}</span><span class="ld-col" data-ld-col>${col}</span></span></p>
      <p class="ld-unit" data-ld-fade>Year</p>
    </div>
    <p class="ld-top" data-ld-fade><span class="ld-live"></span><span data-ld-time>00:00</span></p>
  </div>
</div>`;
}

// Head and structured data for every page. seo: the full search title (50 to 60 characters, keywords first);
// schema: page data (one object or a list) added to one graph with the site, the organisation and the breadcrumb.
export function page({ file, title, seo = '', description, body, theme = 'dark', scripts = [], loader = false, schema = '', image = 'chest', crumbs = null }) {
  const t = seo || (title ? `${title} | BONE` : 'BONE: robots that live quietly at home');
  const url = `${SITE.url}/${file === 'index.html' ? '' : file.replace(/\.html$/, '')}`, lost = file === '404.html';
  const ORG = { '@type': 'Organization', '@id': SITE.url + '/#org', name: 'BONE', url: SITE.url + '/', logo: SITE.url + '/assets/icon-512.png', description: 'A design concept for home robots from Prague.', sameAs: ['https://github.com/denysovski/BONED'] };
  const WEB = { '@type': 'WebSite', '@id': SITE.url + '/#site', name: 'BONE', url: SITE.url + '/', inLanguage: 'en', publisher: { '@id': SITE.url + '/#org' } };
  const PAGE = { '@type': 'WebPage', '@id': url + '#page', url, name: t, description, inLanguage: 'en', isPartOf: { '@id': SITE.url + '/#site' } };
  const trail = crumbs || (file === 'index.html' || lost ? null : [[title, url]]);
  const BC = trail && { '@type': 'BreadcrumbList', itemListElement: [['Home', SITE.url + '/'], ...trail].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) };
  const own = schema ? (Array.isArray(schema) ? schema : [schema]) : [];
  const graph = lost ? '' : JSON.stringify({ '@context': 'https://schema.org', '@graph': [ORG, WEB, PAGE, ...(BC ? [BC] : []), ...own] }).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="en" data-nav-start="${theme}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t)}</title>
<meta name="description" content="${esc(description)}">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; font-src 'self'; connect-src 'self'; base-uri 'self'; form-action 'self'; object-src 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="theme-color" content="#0a0a0a">
${lost ? '<meta name="robots" content="noindex, follow">' : `<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website"><meta property="og:site_name" content="BONE"><meta property="og:locale" content="en_GB"><meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE.url}/assets/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="BONE home robots: a black humanoid head on a dark background">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${SITE.url}/assets/og.png">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="assets/icon-180.png"><link rel="manifest" href="site.webmanifest">
<link rel="preload" href="assets/fonts/inter-tight.woff2" as="font" type="font/woff2" crossorigin>
<script src="assets/js/boot.js?v=${ver('js/boot.js')}"></script>
<link rel="stylesheet" href="assets/css/bone.css?v=${ver('css/bone.css')}">
${graph ? `<script type="application/ld+json">${graph}</script>` : ''}
<script src="assets/vendor/gsap.min.js" defer></script>
<script src="assets/vendor/ScrollTrigger.min.js" defer></script>
<script src="assets/vendor/Flip.min.js" defer></script>
<script src="assets/vendor/SplitText.min.js" defer></script>
<script src="assets/vendor/lenis.min.js" defer></script>
<script src="assets/js/sound.js?v=${ver('js/sound.js')}" defer></script>
<script src="assets/js/bone.js?v=${ver('js/bone.js')}" defer></script>
${scripts.map((s) => `<script src="assets/js/${s}?v=${ver('js/' + s)}" defer></script>`).join('\n')}
</head>
<body id="top">
${loader ? loaderMarkup() : ''}
${nav(file)}
<main id="main" tabindex="-1">
${body}
</main>
${footer()}
</body>
</html>
`;
}
