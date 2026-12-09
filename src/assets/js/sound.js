// Interface sound. On by default (the owner's choice); the visitor turns it off with the footer switch, and that choice
// is remembered. Short, quiet, never the only feedback. Browsers keep audio silent until the first click, tap or key
// on the page, so the context is resumed on that first gesture.
// Names match Bencho's sound set (tap, hover, toggle-on, toggle-off, success, error): to use Bencho Pro sounds,
// put the files in assets/sounds/<name>.mp3 and list the names in FILES below. Until then the sounds are synthesised.
(() => {
  const KEY = 'bone-sound', FILES = [];
  let ctx, on = false, buffers = {};
  try { on = localStorage.getItem(KEY) !== '0'; } catch { on = true; }
  const ac = () => (ctx ||= new (window.AudioContext || window.webkitAudioContext)());
  const tone = (f1, f2, dur, gain = .045, type = 'sine') => {
    const c = ac(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
    o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + .02);
  };
  const SYN = {
    hover: () => tone(1800, 1500, .03, .012),
    tap: () => tone(900, 520, .06, .04, 'triangle'),
    'toggle-on': () => { tone(600, 900, .07); setTimeout(() => tone(900, 1200, .06, .03), 60); },
    'toggle-off': () => { tone(900, 600, .07); setTimeout(() => tone(600, 420, .06, .03), 60); },
    success: () => { tone(660, 660, .09, .04); setTimeout(() => tone(990, 990, .14, .04), 90); },
    error: () => { tone(240, 180, .12, .05, 'square'); },
    // the loader's dial: a dry, very short tick; every fourth year a little lower and firmer
    tick: (strong) => { const c = ac(), t = c.currentTime, n = Math.floor(c.sampleRate * .016), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 5);
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = strong ? 1500 : 2600; f.Q.value = 1.6;
      g.gain.value = strong ? .3 : .16; s.connect(f).connect(g).connect(c.destination); s.start(t); },
  };
  const load = async (name) => {
    if (!FILES.includes(name) || buffers[name]) return;
    const r = await fetch(`assets/sounds/${name}.mp3`); buffers[name] = await ac().decodeAudioData(await r.arrayBuffer());
  };
  const play = (name, arg) => {
    if (!on || matchMedia('(prefers-reduced-motion: reduce)').matches && name === 'hover') return;
    try {
      if (name === 'tick') { if (ac().state === 'running') SYN.tick(arg); return; }
      if (buffers[name]) { const s = ac().createBufferSource(); s.buffer = buffers[name]; const g = ac().createGain(); g.gain.value = .5; s.connect(g).connect(ac().destination); s.start(); return; }
      (SYN[name] || SYN.tap)(); load(name).catch(() => {});
    } catch {}
  };
  const set = (v) => { on = v; try { localStorage.setItem(KEY, v ? '1' : '0'); } catch {} document.querySelectorAll('[data-sound]').forEach((b) => b.setAttribute('aria-pressed', String(v))); };
  window.BoneSound = { play, set, get on() { return on; } };
  // audio may only start after a gesture: resume on the first one, wherever it lands
  const unlock = () => { try { ac().resume(); } catch {} ['pointerdown', 'keydown', 'touchstart'].forEach((t) => removeEventListener(t, unlock, true)); };
  ['pointerdown', 'keydown', 'touchstart'].forEach((t) => addEventListener(t, unlock, true));
  try { ac(); } catch {} // created early: browsers that allow it (a returning visitor, a high-engagement site) play from the start
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-sound]').forEach((b) => {
      b.setAttribute('aria-pressed', String(on));
      b.addEventListener('click', () => { set(!on); play(on ? 'toggle-on' : 'toggle-off'); });
    });
    // Taps on buttons and links; a soft tick on hover for primary controls only (pointer devices).
    document.addEventListener('pointerdown', (e) => { if (e.target.closest('.btn, .nav-cta, .tile, .swatch, .seg button, summary, .nav-menu-btn')) play('tap'); });
    if (matchMedia('(hover: hover)').matches) document.addEventListener('pointerover', (e) => {
      const t = e.target.closest('.btn, .nav-link, .nav-cta, .tile'); if (t && !t.contains(e.relatedTarget)) play('hover');
    });
  });
})();
