// Builds the static site into the repository root (GitHub Pages serves main / root): pages from scripts/pages.mjs, assets, vendor libraries and fonts.
// Usage: node scripts/build.mjs [--check]   (--check fails if the committed pages are out of date)
import { mkdirSync, writeFileSync, readFileSync, copyFileSync, cpSync, existsSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { page, ROBOTS, SITE } from './lib.mjs';
import * as P from './pages.mjs';

const root = new URL('..', import.meta.url).pathname;
const out = root;
const check = process.argv.includes('--check');
const written = new Map();
const put = (rel, data) => written.set(rel, data);

const pages = [P.home(), P.shop(), ...ROBOTS.map(P.product), P.technology(), P.company(), P.support(), P.privacy(), P.credits(), P.notFound()];
// Clean addresses: GitHub Pages serves robots.html at /robots, so links, canonicals and the sitemap use /robots and /.
const slug = (file) => (file === 'index.html' ? '' : file.replace(/\.html$/, ''));
const clean = (html) => html.replace(/href="([a-z0-9-]+)\.html(#[^"]*)?"/g, (m, f, h = '') => `href="${f === 'index' ? './' : f}${h}"`);
for (const p of pages) put(p.file, clean(page(p).replace(/ style-x/g, '')));

const today = '2026-12-10'; // last content change: update with real edits (a build-day date would fail npm run check tomorrow)
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => p.file !== '404.html')
  .map((p) => `  <url><loc>${SITE.url}/${slug(p.file)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
put('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);
put('llms.txt', `# BONE\n\n> Design concept for home robots: BONE One (humanoid), BONE Arm (counter-top arm), BONE Mini (companion). Specs are design targets.\n\n${pages.filter((p) => p.file !== '404.html').map((p) => `- [${p.title || 'Home'}](${SITE.url}/${slug(p.file)}): ${p.description}`).join('\n')}\n`);
put('site.webmanifest', JSON.stringify({ name: 'BONE', short_name: 'BONE', start_url: './', display: 'standalone', background_color: '#0a0a0a', theme_color: '#0a0a0a',
  icons: [{ src: 'assets/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'assets/icon-512.png', sizes: '512x512', type: 'image/png' }] }, null, 2));
put('.nojekyll', '');

let stale = 0;
for (const [rel, data] of written) {
  const f = join(out, rel);
  if (check) { if (!existsSync(f) || readFileSync(f, 'utf8') !== data) { console.error('out of date: ' + rel); stale++; } continue; }
  mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, data);
}
if (check) { if (stale) { console.error('Run npm run build.'); process.exit(1); } console.log('Pages are up to date.'); process.exit(0); }

// Assets, vendor libraries (self-hosted, no CDN) and fonts.
cpSync(join(root, 'src/assets'), join(out, 'assets'), { recursive: true });
const nm = (p) => join(root, 'node_modules', p);
mkdirSync(join(out, 'assets/vendor'), { recursive: true }); mkdirSync(join(out, 'assets/fonts'), { recursive: true });
for (const f of ['gsap.min.js', 'ScrollTrigger.min.js', 'Flip.min.js', 'SplitText.min.js']) copyFileSync(nm('gsap/dist/' + f), join(out, 'assets/vendor', f));
copyFileSync(nm('lenis/dist/lenis.min.js'), join(out, 'assets/vendor/lenis.min.js'));
copyFileSync(nm('@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2'), join(out, 'assets/fonts/inter-tight.woff2'));
console.log(`${pages.length} pages and assets written to the repository root`);
