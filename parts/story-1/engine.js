/* The story player. A chapter is an async function that awaits pages, choices and puzzles.
   Everything she does goes in a log, and opening the chapter again replays the log up to where she was. */
const STORY = (() => {
  const $ = (q, r = document) => r.querySelector(q), scene = $('#scene'), panel = $('#panel');
  const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const NAME = { toggle: ['Toggle', '#f0906a'], ottoline: ['Ottoline', '#a5cc7c'], sprocket: ['Sprocket', '#5cc9c4'], quillan: ['Quillan', '#8fc0f0'], wick: ['Wick', '#9ff0d8'], hill: ['The hill', '#c9d8a0'], umberlow: ['Umberlow', '#c9d8a0'] };
  let app, chapter, log = [], at = 0, first = true, run = 0, drawn = null, fresh = false; // fresh: the last step was done just now, not replayed

  function draw(name, st) { drawn = [name, st]; scene.innerHTML = ART.scene(name, { dragon: app.dragon, ...st }, scene.clientWidth / scene.clientHeight); }
  const lineHTML = (l) => typeof l === 'string' ? `<p>${esc(l)}</p>` : `<p><b style="color:${NAME[l[0]][1]}">${NAME[l[0]][0]}</b>${esc(l[1])}</p>`;
  const lines = (ls) => `<div class="lines">${ls.filter(Boolean).map(lineHTML).join('')}</div>`;
  const show = (html) => { panel.innerHTML = html; panel.scrollTop = 0; };
  const persist = () => app.save({ v: 1, log, done: !first });

  /* One recorded step. `ui(done)` shows it; done(value) stores the value and carries on. */
  function step(kind, ui, mine) {
    if (at < log.length) { fresh = false; return Promise.resolve(log[at++][1]); }
    return new Promise((res) => {
      let over = false;
      ui((v) => { if (over || mine !== run) return; over = true; log.push([kind, v]); at++; fresh = true; persist(); res(v); });
    });
  }
  // Back goes one page, never past a choice or a puzzle.
  const backBtn = () => log.length && log.at(-1)[0] === 'page' ? '<button class="btn quiet back">Back</button>' : '';
  const wireBack = () => { const b = $('.back', panel); if (b) b.onclick = () => { log.pop(); persist(); play(); }; };

  function maker(mine) {
    let art = null;
    const live = () => at >= log.length && mine === run;
    const s = {
      name: app.player.name || 'Lamplighter', dragon: app.dragon, story: app.story, live,
      hatched: !!app.dragon && app.dragon.stage !== 'egg', egg: app.dragon?.stage === 'egg',
      art(name, st = {}) { art = [name, st]; },
      redraw(st) { if (live()) draw(art[0], { ...art[1], ...st }); },
      page(...ls) {
        return step('page', (done) => {
          show(lines(ls) + `<div class="foot">${backBtn()}<button class="btn next">Next</button></div>`); draw(...art);
          wireBack(); $('.next', panel).onclick = () => done(1); $('.next', panel).focus({ preventScroll: true });
        }, mine);
      },
      choose(ls, opts) { // opts: [[key, label], ...]
        return step('choice', (done) => {
          show(lines(ls) + `<div class="choices">${opts.map(([k, t]) => `<button class="btn" data-k="${k}">${esc(t)}</button>`).join('')}</div>` + (backBtn() ? `<div class="foot">${backBtn()}</div>` : '')); draw(...art);
          wireBack(); panel.querySelectorAll('[data-k]').forEach((b) => b.onclick = () => done(b.dataset.k));
        }, mine);
      },
      /* A puzzle draws its own controls. It gets { draw, show, lines, panel, scene, done }. */
      puzzle(ui) { return step('puzzle', (done) => { draw(...art); ui({ redraw: s.redraw, show, lines, panel, scene, done }); }, mine); },
      answer(a) { if (first && fresh) app.answer(a); },
      keep(o) { app.saveStory(o); }
    };
    return s;
  }

  async function play() {
    const mine = ++run; at = 0;
    const s = maker(mine);
    if (!log.length) await new Promise((res) => {
      draw(...(typeof chapter.cover === 'function' ? chapter.cover(app.story) : chapter.cover));
      show(`<div class="card"><small>Chapter ${chapter.n}</small><h1>${esc(chapter.title)}</h1><button class="btn">${first ? 'Begin' : 'Read it again'}</button></div>`);
      $('.btn', panel).onclick = res;
    });
    const kept = await chapter.tell(s); // what she chose, for later chapters
    if (mine !== run) return;
    app.saveStory({ ['c' + chapter.n]: kept });
    const again = !first; first = false; log = []; persist();
    app.finish({ summary: again ? 'Read the chapter again' : 'Read the chapter' });
    show(`<div class="card"><small>End of chapter ${chapter.n}</small><h1>${esc(chapter.last)}</h1><p>${esc(chapter.other(kept))}</p><div class="row"><button class="btn quiet re">Read it again</button><button class="btn out">Back to the map</button></div></div>`);
    $('.re', panel).onclick = () => play(); $('.out', panel).onclick = () => app.exit();
  }

  /* ---------- puzzle pieces used by more than one chapter ---------- */
  // A stepper: − value + and an OK button. fmt(value) is the label.
  function stepper({ show, lines, panel, redraw }, { text, ask, value, step: by, min, max, fmt, ok, art }) {
    return new Promise((res) => {
      show(lines(text) + `<p class="ask">${esc(ask)}</p><div class="row"><button class="btn quiet" data-d="-1" aria-label="Less">−${by > 1 ? by : ''}</button><output>${fmt(value)}</output><button class="btn quiet" data-d="1" aria-label="More">+${by > 1 ? by : ''}</button><button class="btn end">${ok}</button></div>`);
      const out = $('output', panel), put = () => { out.textContent = fmt(value); art && redraw(art(value)); };
      panel.querySelectorAll('[data-d]').forEach((b) => b.onclick = () => { value = Math.max(min, Math.min(max, value + by * b.dataset.d)); put(); });
      $('.end', panel).onclick = () => res(value); put();
    });
  }
  // Number buttons, up to `len` digits.
  function numpad({ show, lines, panel }, { text, ask, len = 3, unit = '', ok }) {
    return new Promise((res) => {
      let v = '';
      show(lines(text) + `<p class="ask">${esc(ask)}</p><div class="row"><div class="pad">${[1, 2, 3, 4, 5, 'C', 6, 7, 8, 9, 0].map((k) => `<button data-n="${k}" ${k === 'C' ? 'aria-label="Rub out"' : ''}>${k === 'C' ? '⌫' : k}</button>`).join('')}</div><output>&nbsp;</output><button class="btn end" disabled>${ok}</button></div>`);
      const press = (k) => { v = k === 'C' ? v.slice(0, -1) : v.length < len ? (v === '0' ? '' : v) + k : v; $('output', panel).textContent = v ? v + unit : ' '; $('.end', panel).disabled = !v; };
      panel.querySelectorAll('[data-n]').forEach((b) => b.onclick = () => press(b.dataset.n));
      $('.end', panel).onclick = () => res(+v);
    });
  }

  // Blink a lamp n times, then send. art(n) is what to redraw.
  function flash({ show, lines, panel, redraw }, { text, ask, pull = 'Pull the shutter', max = 18, art }) {
    return new Promise((res) => {
      let n = 0;
      show(lines(text) + `<p class="ask">${esc(ask)}</p><div class="row"><button class="btn quiet pull">${pull}</button><output>0 blinks</output><button class="btn quiet zero">Start again</button><button class="btn end" disabled>Send it</button></div>`);
      const put = () => { $('output', panel).textContent = `${n} blink${n === 1 ? '' : 's'}`; $('.end', panel).disabled = !n; redraw(art(n)); };
      $('.pull', panel).onclick = () => { if (n < max) n++; put(); }; $('.zero', panel).onclick = () => { n = 0; put(); }; $('.end', panel).onclick = () => res(n);
    });
  }
  new ResizeObserver(() => { const v = scene.firstElementChild; if (v && drawn) { const t = document.createElement('div'); t.innerHTML = ART.scene(drawn[0], { dragon: app.dragon, ...drawn[1] }, scene.clientWidth / scene.clientHeight); v.setAttribute('viewBox', t.firstElementChild.getAttribute('viewBox')); } }).observe(scene);
  addEventListener('keydown', (e) => {
    if (/^\d$/.test(e.key)) $(`[data-n="${e.key}"]`, panel)?.click(); else if (e.key === 'Backspace') $('[data-n="C"]', panel)?.click();
    const t = e.target.closest?.('[data-tap]'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); t.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  });
  return {
    stepper, numpad, flash, esc,
    async start(ch) {
      chapter = ch; app = await Skerrivane.ready();
      app.story ||= {}; app.saveStory ||= () => {};
      const st = await app.load(); if (st?.v === 1) { log = st.log || []; first = !st.done; }
      play();
    }
  };
})();
