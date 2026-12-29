// Small helpers used by The Night Post and The Curlipede Caves. Both folders hold the same copy.
const KIT = (() => {
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[r(0, a.length - 1)];
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = r(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Which concept each puzzle of a run is about, gentlest first.
  // ladder: every concept this game can ask, easiest first.
  function plan(ladder, task, mastery, n) {
    const asked = (task?.concepts || []).filter(c => ladder.includes(c));
    if (task && asked.length && (task.mode === 'check' || task.mode === 'recheck')) {
      const count = task.questions || 3;
      return Array.from({ length: count }, (_, i) => ({ c: asked[i % asked.length], tier: { easy: 0, core: 1, stretch: 2 }[task.levels?.[i]] ?? (i ? 1 : 0) }));
    }
    if (task?.mode === 'learn' && asked.length) return Array.from({ length: n }, (_, i) => ({ c: asked[0], tier: i ? null : 0 }));
    let pool = asked;
    if (!pool.length) {
      const dim = ladder.filter(c => !(mastery[c] >= .8));
      pool = (dim.length ? dim : ladder.slice(-4)).slice(0, 4);
    }
    const byEase = [...pool].sort((a, b) => ladder.indexOf(a) - ladder.indexOf(b));
    return Array.from({ length: n }, (_, i) => i ? { c: pool[(i - 1) % pool.length], tier: null } : { c: byEase[0], tier: 0 });
  }
  // How hard a concept is for her just now: 0, 1 or 2. Two good ones move it up, a miss moves it back.
  const tierOf = (skill, c) => Math.min(2, Math.floor((skill[c] || 0) / 2));
  const learn = (skill, c, ok) => { skill[c] = Math.max(0, Math.min(5, (skill[c] || 0) + (ok ? 1 : -2))); };
  // Scores for a check or recheck, from first tries
  function results(log) {
    const by = {}; for (const x of log) (by[x.c] ||= []).push(x.ok ? 1 : 0);
    return Object.fromEntries(Object.entries(by).map(([c, v]) => [c, v.reduce((a, b) => a + b, 0) / v.length]));
  }

  // Her own dragon. Toggle steps in until she has one that has hatched, and takes the egg along.
  const isEgg = app => app.dragon?.stage === 'egg';
  const dragon = (app, opt = {}) => myDragonSVG(isEgg(app) ? null : app.dragon || null, opt);
  const egg = (app, x, y, size) => isEgg(app) ? place(myDragonSVG(app.dragon, {}), x, y, size, size) : '';
  const dragonName = app => !isEgg(app) && app.dragon?.name || 'Toggle';
  const place = (svg, x, y, w, h, extra = '') => svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${h}" ${extra} `);

  // A few soft notes, made on the spot
  let ctx = null, on = true;
  function note(f, at = 0, len = .22, type = 'triangle', loud = .12) {
    if (!on) return;
    try {
      ctx ||= new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(loud, t + .015); g.gain.exponentialRampToValueAtTime(.0008, t + len);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len + .02);
    } catch {}
  }
  const SCALE = [392, 440, 523, 587, 659, 784, 880];
  const sound = {
    set(v) { on = v; }, get on() { return on; },
    step: i => note(SCALE[i % 7], 0, .3), tap: () => note(330, 0, .08, 'sine', .07),
    good: () => [523, 659, 784, 1047].forEach((f, i) => note(f, i * .09, .35)),
    bad: () => { note(220, 0, .25, 'sine'); note(175, .14, .35, 'sine'); }
  };
  const soundButton = () => `<button class="snd" data-act="sound" aria-pressed="${on}" aria-label="Sound"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor"/>${on ? '<path d="M16 8q4 4 0 8M18.5 5q7 7 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' : '<path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'}</svg></button>`;

  // Runs fn(0..1) for ms milliseconds
  const tween = (ms, fn) => new Promise(done => {
    if (still) ms = Math.min(ms, 60);
    const t0 = performance.now();
    const go = t => { const k = Math.min(1, Math.max(0, (t - t0) / ms)); fn(k); k < 1 ? requestAnimationFrame(go) : done(); };
    requestAnimationFrame(go);
  });
  const wait = ms => new Promise(f => setTimeout(f, still ? Math.min(ms, 60) : ms));
  return { r, pick, shuffle, esc, still, plan, tierOf, learn, results, isEgg, dragon, egg, dragonName, place, sound, soundButton, tween, wait };
})();
