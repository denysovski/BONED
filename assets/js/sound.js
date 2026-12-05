// Interface sound. Off until the visitor turns it on (ProUI sounds/README). Short, quiet, never the only feedback.
// Names match Bencho's sound set (tap, hover, toggle-on, toggle-off, success, error): to use Bencho Pro sounds,
// put the files in assets/sounds/<name>.mp3 and list the names in FILES below. Until then the sounds are synthesised.
(() => {
  const KEY = 'bone-sound', FILES = [];
  let ctx, on = false, buffers = {};
  try { on = localStorage.getItem(KEY) === '1'; } catch {}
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
  };
  const load = async (name) => {
    if (!FILES.includes(name) || buffers[name]) return;
    const r = await fetch(`assets/sounds/${name}.mp3`); buffers[name] = await ac().decodeAudioData(await r.arrayBuffer());
  };
  const play = (name) => {
    if (!on || matchMedia('(prefers-reduced-motion: reduce)').matches && name === 'hover') return;
    try {
      if (buffers[name]) { const s = ac().createBufferSource(); s.buffer = buffers[name]; const g = ac().createGain(); g.gain.value = .5; s.connect(g).connect(ac().destination); s.start(); return; }
      (SYN[name] || SYN.tap)(); load(name).catch(() => {});
    } catch {}
  };
  const set = (v) => { on = v; try { localStorage.setItem(KEY, v ? '1' : '0'); } catch {} document.querySelectorAll('[data-sound]').forEach((b) => b.setAttribute('aria-pressed', String(v))); };
  window.BoneSound = { play, set, get on() { return on; } };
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
