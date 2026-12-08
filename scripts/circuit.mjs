// Circuit-board drawings for the preloader, made from a fixed seed so every build is the same.
// tile(): a seamless-enough background tile of traces that turn at 45 degrees and end in pads.
// net(): a few traces that run from the edge of the screen in towards the orb, for the pulses.
import { writeFileSync } from 'node:fs';

const rng = (seed) => () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const DIRS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];

export function tile(size = 480, step = 12, seed = 7) {
  const r = rng(seed), n = size / step, used = new Set(), key = (x, y) => x + ',' + y;
  const paths = [], pads = [];
  for (let tries = 0; tries < 900 && paths.length < 70; tries++) {
    let x = 2 + Math.floor(r() * (n - 4)), y = 2 + Math.floor(r() * (n - 4)), d = Math.floor(r() * 4) * 2;
    if (used.has(key(x, y))) continue;
    const pts = [[x, y]], len = 6 + Math.floor(r() * 22);
    for (let i = 0; i < len; i++) {
      if (r() < .22) d = (d + (r() < .5 ? 1 : 7)) % 8; // a 45 degree turn now and then
      const nx = x + DIRS[d][0], ny = y + DIRS[d][1];
      if (nx < 1 || ny < 1 || nx > n - 2 || ny > n - 2 || used.has(key(nx, ny))) break;
      x = nx; y = ny; pts.push([x, y]);
    }
    if (pts.length < 5) continue;
    pts.forEach(([a, b]) => { used.add(key(a, b)); DIRS.forEach(([dx, dy]) => used.add(key(a + dx, b + dy))); });
    // keep only the corners so the path stays small
    const k = pts.filter((p, i) => i === 0 || i === pts.length - 1 || (pts[i + 1][0] - p[0]) !== (p[0] - pts[i - 1][0]) || (pts[i + 1][1] - p[1]) !== (p[1] - pts[i - 1][1]));
    paths.push('M' + k.map(([a, b]) => `${a * step} ${b * step}`).join('L'));
    pads.push(pts[0], pts[pts.length - 1]);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><g fill="none" stroke="#fff" stroke-width="1">${paths.map((p) => `<path d="${p}"/>`).join('')}</g><g fill="#fff">${pads.map(([a, b], i) => `<circle cx="${a * step}" cy="${b * step}" r="${i % 2 ? 2.6 : 2}"/>`).join('')}</g></svg>`;
}

// Traces from the screen edges to a ring around the orb (viewBox 1600 x 1000, centre 800 500), drawn by hand
// so they bend at 45 degrees like real board traces and all end just outside the orb.
export function net() {
  return [
    ['M-20 200H300L560 460H636', [636, 460]],
    ['M-20 700H330L470 560H640', [640, 560]],
    ['M380 -20V170L640 430', [640, 430]],
    ['M1180 -20V140L930 390', [930, 390]],
    ['M1620 260H1320L1080 500H965', [965, 500]],
    ['M1620 820H1310L1050 560H962', [962, 560]],
    ['M380 1020V900L680 600', [680, 600]],
    ['M1180 1020V900L900 620', [900, 620]],
  ].map(([d, end]) => ({ d, end }));
}

if (process.argv[2] === 'tile') { writeFileSync(process.argv[3], tile()); console.log('tile written'); }
