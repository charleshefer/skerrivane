// The Curlipede Caves. Bugs sleep curled up, all the same size. Woken, each unrolls to its true length.
(async () => {
  const C = CAVE, K = KIT, $ = s => document.querySelector(s), N = 5;
  const app = await Skerrivane.ready(), old = await app.load();
  const S = { v: 1, run: null, skill: {}, found: [], sound: true, trips: 0, ...(old?.v === 1 ? old : {}) };
  K.sound.set(S.sound);
  const save = () => app.save(S), name = K.dragonName(app), nameH = K.esc(name);
  if (S.run && (S.run.i >= S.run.plan.length || (S.run.task || '') !== (app.task?.id || ''))) S.run = null;
  let R = S.run, L = null, busy = false, hintLevel = 0, box = { w: 0, h: 0 }, homeDone = null;

  function newRun() {
    S.run = R = { task: app.task?.id || '', plan: K.plan(C.LADDER, app.task, app.mastery, N), i: 0, log: [], got: [], hue: 0, wall: nextWalls()[0] };
    puzzle();
  }
  // Two paintings to choose between, new ones first
  function nextWalls() {
    const seen = new Set([...S.found, ...(S.run?.got || [])]), all = PAINT.map((_, i) => i).filter(i => i !== S.run?.wall), fresh = all.filter(i => !seen.has(i));
    return [...K.shuffle(fresh), ...K.shuffle(all.filter(i => seen.has(i)))].slice(0, 2);
  }
  function puzzle() {
    const x = R.plan[R.i]; R.p = C.make(x.c, x.tier ?? K.tierOf(S.skill, x.c)); R.ids = []; R.tries = 0; R.hint = false; R.won = false; R.doors = null; hintLevel = 0; save();
  }

  // ---- numbers. SVG and HTML versions of a stacked fraction ----
  const split = t => t.match(/^(?:(\d+) )?(\d+)\/(\d+)$/);
  function numSVG(t, x, y, size, fill) {
    const m = split(t); if (!m) return `<text x="${x}" y="${y + size * .35}" text-anchor="middle" font-size="${size}" fill="${fill}">${t}</text>`;
    const s = size * .82, wide = Math.max(m[2].length, m[3].length) * s * .52 + 4, off = m[1] ? size * .3 : 0;
    return `${m[1] ? `<text x="${x - wide / 2 - 1}" y="${y + size * .42}" text-anchor="middle" font-size="${size * 1.2}" fill="${fill}">${m[1]}</text>` : ''}<text x="${x + off}" y="${y - size * .1}" text-anchor="middle" font-size="${s}" fill="${fill}">${m[2]}</text><rect x="${x + off - wide / 2}" y="${y - 1}" width="${wide}" height="2.6" rx="1.3" fill="${fill}"/><text x="${x + off}" y="${y + size * .78}" text-anchor="middle" font-size="${s}" fill="${fill}">${m[3]}</text>`;
  }
  const num = t => { const m = split(t); return m ? `<span class="nw">${m[1] || ''}<span class="fr"><i>${m[2]}</i><i>${m[3]}</i></span></span>` : `<b>${t}</b>`; };

  // ---- layout and scenery ----
  const HUES = [['#1b1a30', '#2a2745', '#3a3560', '#544c80'], ['#13262b', '#1d3a40', '#29525a', '#3f737a'], ['#2a1a22', '#402733', '#5c3846', '#83515c'], ['#1c2418', '#2b3725', '#3f5036', '#5d734e']];
  function layout() {
    const { w, h } = box, tray = Math.min(150, h * .29), y = Math.round((h - tray) * .66), x0 = Math.max(136, w * .17);
    const span = R.p.target > R.p.D ? 2 : 1, unit = (w - x0 - 118) / span, gap = unit * R.p.target / R.p.D, x1 = x0 + gap;
    const n = R.p.bugs.length, room = Math.min(132, (w - 40) / n);
    return { w, h, y, x0, x1, unit, span, floor: h - tray, home: R.p.bugs.map((_, i) => ({ x: w / 2 + (i - (n - 1) / 2) * room, y: h - tray / 2 + 4 })) };
  }
  const len = i => R.p.bugs[i].n / R.p.D * L.unit;
  function scenery() {
    const { w, h, y, x0, x1, floor, unit, span } = L, c = HUES[R.hue % 4], p = R.p, ph = Math.min(210, Math.max(100, (y - 96) * .5), y - 96), pw = ph / .6, px = Math.min(w - pw - 30, x0 + 20 + (w - x0 - pw) * .5);
    let s = `<rect width="${w}" height="${h}" fill="${c[1]}"/><path d="M0 0H${w}V60Q${w * .9} 90 ${w * .82} 44T${w * .62} 50T${w * .44} 40T${w * .24} 56T0 84z" fill="${c[0]}"/>`;
    for (const [k, z] of [[.1, 60], [.34, 40], [.57, 66], [.88, 48]]) s += `<path d="M${w * k - 16} 30L${w * k} ${46 + z}L${w * k + 16} 30z" fill="${c[0]}"/>`;
    s += `<g id="wall" transform="translate(${px} ${Math.max(58, y - ph - 74)})"><rect x="-10" y="-8" width="${pw + 20}" height="${ph + 16}" rx="26" fill="${c[2]}"/><svg id="art" width="${pw}" height="${ph}" viewBox="0 0 200 120" opacity="${R.won ? 1 : .07}">${PAINT[R.wall].art}</svg></g>`;
    // the drop, with glowing water a long way down
    s += `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${floor - y + 20}" fill="${c[0]}"/><path d="M${x0} ${floor - 22}q${(x1 - x0) / 4} -10 ${(x1 - x0) / 2} 0t${(x1 - x0) / 2} 0V${floor + 20}H${x0}z" fill="#2f8f94" opacity=".75"/>`;
    s += `<path d="M0 ${y}H${x0}L${x0 - 5} ${y + 40}L${x0} ${floor + 10}H0z" fill="${c[3]}"/><path d="M${w} ${y}H${x1}L${x1 + 5} ${y + 36}L${x1} ${floor + 10}H${w}z" fill="${c[3]}"/>`;
    s += `<path d="M${w - 74} ${y}v-62a34 34 0 0 1 68 0v62z" fill="${c[0]}"/>`;
    // measuring string: one whole span, and what the gap takes up of it
    const sy = y + 26, tick = (x, a, b, z = 3) => `<path d="M${x} ${sy - a}V${sy + b}" stroke="#dce8ec" stroke-width="${z}" stroke-linecap="round"/>`;
    let r = `<path d="M${x0} ${sy}H${x0 + unit * span}" stroke="#dce8ec" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/>${tick(x0, 12, 12, 4)}`;
    for (let k = 1; k <= span; k++) r += tick(x0 + unit * k, 12, 12, 4) + `<text x="${x0 + unit * k}" y="${sy + 34}" text-anchor="middle" font-size="20" fill="#dce8ec">${k}</text>`;
    r += `<text x="${x0 + 10}" y="${sy + 34}" text-anchor="middle" font-size="20" fill="#dce8ec">0</text>`;
    if (p.label === null) for (let k = 1; k < p.ticks * span; k++) if (k % p.ticks) r += tick(x0 + unit * k / p.ticks, 8, 8);
    s += `<g id="string">${r}</g><g id="grid"></g>`;
    // the sign over the gap
    const mid = Math.min((x0 + x1) / 2, w - 90);
    s += `<g id="sign"><path d="M${x0} ${y - 14}V${y - 24}H${x1}V${y - 14}" fill="none" stroke="#f6b93b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="${mid - 48}" y="${y - 74}" width="96" height="58" rx="12" fill="#f6b93b"/>${p.label === null ? `<text x="${mid}" y="${y - 32}" text-anchor="middle" font-size="38" fill="#2a1c00">?</text>` : p.label.includes('whole') ? `<text x="${mid}" y="${y - 48}" text-anchor="middle" font-size="23" fill="#2a1c00">1 whole</text><text x="${mid}" y="${y - 26}" text-anchor="middle" font-size="21" fill="#2a1c00">span</text>` : numSVG(p.label, mid, y - 46, 29, '#2a1c00')}</g>`;
    return s + `<path d="M0 ${floor}Q${w * .2} ${floor - 14} ${w * .45} ${floor}T${w} ${floor - 6}V${h}H0z" fill="${c[2]}"/><path d="M0 ${floor + 14}Q${w * .3} ${floor + 2} ${w * .6} ${floor + 14}T${w} ${floor + 12}V${h}H0z" fill="${c[1]}"/>`;
  }
  // ---- the bugs ----
  const COAT = [['#d98d4e', '#b56a33', '#f7dcb4'], ['#6fae9a', '#4c8674', '#dff2e6'], ['#c9788f', '#a3546d', '#fadfe6'], ['#8f8fd0', '#6a69a8', '#e6e6fa'], ['#a9b35a', '#7f8a3a', '#f1f3cf'], ['#5fa3c4', '#3f7e9d', '#dcf0f8']];
  // Bugs from the same fraction family wear the same coat
  const coat = b => { const ds = [...new Set(R.p.bugs.map(x => split(x.t) ? x.t.split('/')[1] : x.t.slice(-1) === '%' ? '%' : '.'))]; return COAT[ds.indexOf(split(b.t) ? b.t.split('/')[1] : b.t.slice(-1) === '%' ? '%' : '.') % 6]; };
  function ball(i, c = coat(R.p.bugs[i])) {
    const t = R.p.bugs[i].t;
    return `<circle class="halo" r="50" fill="transparent" stroke="transparent" stroke-width="4"/><g class="snore" style="animation-delay:-${i * .7}s"><circle r="42" fill="${c[1]}"/>${[0, 1, 2, 3, 4, 5, 6].map(k => { const a = (k * 45 - 150) * Math.PI / 180; return `<circle cx="${(31 * Math.cos(a)).toFixed(1)}" cy="${(31 * Math.sin(a)).toFixed(1)}" r="15" fill="${c[k % 2]}"/>`; }).join('')}
      <path d="M30 18q2 -16 12 -17M36 22q8 -10 16 -6" fill="none" stroke="${c[1]}" stroke-width="3.5" stroke-linecap="round"/><circle cx="29" cy="30" r="18" fill="${c[1]}"/><circle cx="29" cy="30" r="15.5" fill="${c[0]}"/><path d="M19 30q4 4 8 0M31 30q4 4 8 0" fill="none" stroke="#1c1a2c" stroke-width="2.5" stroke-linecap="round"/>
      <circle r="27" cx="-3" cy="-3" fill="${c[2]}"/></g>${numSVG(t, -3, -3, 25, '#1c1a2c')}`;
  }
  // Unrolled to k of its length, from its tail at 0,0 to its nose. One body plate for each part of the fraction.
  function long(i, k) {
    const b = R.p.bugs[i], c = coat(b), full = len(i), l = Math.max(8, full * k), part = L.unit / b.d, n = Math.max(1, Math.round(b.n / (R.p.D / b.d))), small = b.d === 100 && b.n % 10 ? L.unit / 10 : part;
    let s = ''; const H = 28, plates = Math.ceil(full / small - 1e-6);
    for (let j = 0; j < plates; j++) { const a = j * small, z = Math.min(a + small, full); if (a * k >= l) break; s += `<path d="M${(a + z) / 2 * k - 5} 6l-4 12M${(a + z) / 2 * k + 5} 6l4 12" stroke="${c[1]}" stroke-width="4" stroke-linecap="round"/><rect x="${a * k + .8}" y="-${H / 2 + 2}" width="${Math.max(1, (z - a) * k - 1.6)}" height="${H}" rx="${Math.min(9, (z - a) * k / 3)}" fill="${j % 2 ? c[1] : c[0]}"/>`; }
    s += `<path d="M${l - 9} -14q2 -12 -5 -16M${l - 4} -14q8 -9 4 -17" fill="none" stroke="${c[1]}" stroke-width="3" stroke-linecap="round"/><circle cx="${l - 12}" cy="-7" r="4.5" fill="#fff"/><circle cx="${l - 11}" cy="-7" r="2.2" fill="#1c1a2c"/>`;
    return s + (k === 1 ? `<g transform="translate(${full / 2} -44)"><rect x="-26" y="-23" width="52" height="46" rx="10" fill="${c[2]}"/>${numSVG(b.t, 0, 0, 21, '#1c1a2c')}</g>` : '');
  }
  const perch = k => ({ x: Math.min(L.w - 50, 60 + k * 94 + (R.ids.length > 3 ? -k * 8 : 0)), y: perchY() });
  const perchY = () => Math.max(74, L.y - 215);
  function bugs() {
    const f = document.activeElement?.dataset?.bug;
    $('#bugs').innerHTML = R.p.bugs.map((b, i) => {
      const k = R.ids.indexOf(i), at = drag?.i === i && drag.moved ? drag.at : k >= 0 ? perch(k) : L.home[i];
      return `<g class="bug" data-bug="${i}" tabindex="0" role="button" aria-pressed="${k >= 0}" aria-label="Curlipede ${b.t}" transform="translate(${at.x.toFixed(1)} ${at.y.toFixed(1)}) scale(${k >= 0 ? .9 : 1})">${k >= 0 && !(drag?.i === i && drag.moved) ? `<path d="M0 -40V${-perchY() - 20}" stroke="#dce8ec" stroke-width="3" opacity=".7"/>` : ''}${ball(i)}</g>`;
    }).join('');
    if (f != null) $(`[data-bug="${f}"]`)?.focus({ preventScroll: true });
    $('#plus').innerHTML = R.ids.slice(1).map((_, k) => `<text x="${(perch(k).x + perch(k + 1).x) / 2}" y="${perchY() + 10}" text-anchor="middle" font-size="30" fill="#dce8ec">+</text>`).join('');
  }
  const DW = 112;
  function hero(x, mood = 'calm', hop = 0) {
    if (hero.mood !== mood || !$('#hero').firstChild) { hero.mood = mood; $('#hero').innerHTML = `${K.place(K.dragon(app, { mood }), -DW / 2, -DW + 4, DW, DW)}${K.egg(app, -78, -40, 44)}`; }
    $('#hero').setAttribute('transform', `translate(${x} ${L.y - hop})`);
  }
  function draw() {
    if (!R?.p || !box.w) return;
    L = layout();
    $('#cave > svg').innerHTML = `${scenery()}<g id="bridge"></g><g id="hero"></g><g id="plus"></g><g id="bugs"></g>`;
    hero(66, R.won ? 'happy' : 'calm'); bugs(); hud(); tools();
  }
  function hud() { $('#hud').innerHTML = `<h1>The Curlipede Caves</h1>${R?.p ? `<span>Cave <b>${R.i + 1}</b> of ${R.plan.length}</span>` : ''}<span>Paintings <b>${S.found.length}</b> of ${PAINT.length}</span>${K.soundButton()}`; }
  const say = t => { $('#say').innerHTML = t; };
  function tools() {
    const d = b => b ? 'disabled' : '';
    $('#tools').innerHTML = `${R.tries > 1 ? `<button class="btn quiet" data-act="show" ${d(busy)}>Show me</button>` : `<button class="btn quiet" data-act="hint" ${d(busy)}>Hint</button>`}<button class="btn" data-act="wake" ${d(busy || !R.ids.length)}>Wake ${R.ids.length > 1 ? 'them' : 'it'}</button>`;
  }
  function brief() {
    const p = R.p, first = !S.trips && R.i === 0;
    if (p.label === null) return `${first ? 'These are curlipedes. Curled up they all look the same, but each unrolls to the length on its shell. ' : ''}From 0 to 1 is one whole span. Which curlipede is as long as this gap?`;
    if (first) return `Curlipedes look the same size asleep, but each unrolls to the length on its shell. Tap the ones that fill a gap of ${num(p.label)} exactly.`;
    return K.pick([`This gap is ${num(p.label)}. Who should you wake?`, `Fill a gap of ${num(p.label)} exactly. Not everybody is needed.`, `${num(p.label)} to cross. Choose your bridge.`]);
  }

  // ---- choosing ----
  let drag = null;
  const at = e => { const b = $('#cave').getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
  function toggle(i) {
    if (busy) return; const k = R.ids.indexOf(i); if (k >= 0) R.ids.splice(k, 1); else if (R.p.label === null) R.ids = [i]; else R.ids.push(i);
    K.sound.tap(); bugs(); tools(); save();
  }
  function down(e) { const b = e.target.closest?.('[data-bug]'); if (!b || busy || drag) return; drag = { id: e.pointerId, i: +b.dataset.bug, from: at(e), at: at(e), moved: false }; try { $('#cave > svg').setPointerCapture(e.pointerId); } catch {} e.preventDefault(); }
  function move(e) {
    if (!drag || e.pointerId !== drag.id) return; drag.at = at(e);
    if (!drag.moved && Math.hypot(drag.at.x - drag.from.x, drag.at.y - drag.from.y) < 12) return;
    if (!drag.moved) { drag.moved = true; bugs(); }
    $(`[data-bug="${drag.i}"]`).setAttribute('transform', `translate(${drag.at.x} ${drag.at.y})`);
  }
  function up(e) {
    if (!drag || e.pointerId !== drag.id) return; const d = drag, on = R.ids.includes(d.i); drag = null;
    if (e.type === 'pointercancel') return bugs();
    if (!d.moved || (d.at.y < L.floor - 10) !== on) toggle(d.i); else bugs();
  }

  // ---- waking them ----
  async function wake() {
    if (busy || !R.ids.length) return;
    busy = true; tools(); const p = R.p, ids = [...R.ids], got = C.sum(p, ids), ok = got === p.target, c = R.plan[R.i].c;
    if (!R.tries) { app.answer({ concept: c, correct: ok, hint: !!R.hint, ...C.report(p, ids) }); R.log.push({ c, ok }); K.learn(S.skill, c, ok && !R.hint); }
    R.tries++; if (ok) R.won = true; save();
    say(ids.length > 1 ? 'Up you get, everybody.' : 'Up you get.'); $('#plus').innerHTML = ''; $('#bridge').innerHTML = '';
    $('#sign').setAttribute('opacity', 0);
    let x = L.x0, last = null; const by = L.y + 4;
    for (let j = 0; j < ids.length; j++) {
      const i = ids[j], from = perch(j), el = $(`[data-bug="${i}"]`), l = len(i), over = x + l - L.x1, g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), x2 = x;
      if (x >= L.x1 + 2) { // no gap left for this one: it just lands on the far side
        await K.tween(420, k => el.setAttribute('transform', `translate(${from.x + (Math.min(x + 40, L.w - 60) - from.x) * k} ${from.y + (by - 40 - from.y) * k * k}) scale(.9)`)); x += l; continue;
      }
      await K.tween(420, k => el.setAttribute('transform', `translate(${from.x + (x2 + 20 - from.x) * k} ${from.y + (by - from.y) * k * k}) scale(${.9 - .45 * k}) rotate(${k * 360})`));
      el.style.display = 'none'; $('#bridge').append(g); K.sound.step(j);
      // Too long: it meets the far edge and has to tilt up over it
      const tilt = over > 1.5 ? -Math.min(32, 8 + over / l * 34) : 0;
      await K.tween(Math.min(900, 300 + l), k => { g.innerHTML = long(i, k); g.setAttribute('transform', `translate(${x2} ${by}) rotate(${tilt * Math.max(0, k * l - (L.x1 - x2)) / Math.max(1, l - (L.x1 - x2))})`); });
      last = g; x += l; await K.wait(160);
    }
    if (ok) return cross();
    K.sound.bad(); marks(got);
    const edge = Math.min(x, L.x1) - 34;
    if (got < p.target) { await walk(66, Math.max(70, edge)); hero(Math.max(70, edge), 'oops'); }
    else { hero(66, 'oops'); await K.tween(500, k => hero(66, 'oops', Math.sin(k * Math.PI) * 26)); }
    const d = C.amount(p, Math.abs(got - p.target));
    say(`${ids.length > 1 ? 'Together they are' : 'That one is'} ${num(C.amount(p, got))}. ${p.label === null ? 'That' : `The gap is ${num(p.label)}, so that`} is ${num(d)} too ${got < p.target ? 'short' : 'long'}. ${got < p.target ? `${nameH} would rather not jump.` : 'It will not lie flat.'}`);
    $('#tools').innerHTML = '<button class="btn" data-act="retry">Back to sleep, everyone</button>'; $('#tools .btn').focus({ preventScroll: true });
  }
  // Marks that show both lengths in the same size pieces
  function marks(got) {
    const p = R.p, g = [p.target, got, ...R.ids.map(i => p.bugs[i].n)].reduce(C.gcd, p.D), n = p.D / g; if (n > 40) return;
    let s = ''; for (let k = 1; k < n * L.span; k++) { const x = L.x0 + L.unit * k / n; if (k % n) s += `<path d="M${x} ${L.y + 19}V${L.y + 33}" stroke="#f6b93b" stroke-width="3" stroke-linecap="round"/>`; }
    $('#grid').innerHTML = s;
  }
  const walk = (a, b, mood = 'calm') => K.tween(Math.abs(b - a) * 3.4, k => hero(a + (b - a) * k, mood, Math.abs(Math.sin(k * Math.abs(b - a) / 24)) * 9));
  async function cross() {
    marks(R.p.target); K.sound.good(); $('#bugs').querySelectorAll('.bug').forEach(b => { if (!R.ids.includes(+b.dataset.bug)) b.style.opacity = .35; });
    await walk(66, L.w - 44, 'happy');
    const art = $('#art'); K.tween(700, k => art.setAttribute('opacity', .07 + .93 * k)); await K.wait(900); prize();
  }

  // ---- cards over the cave ----
  const over = h => { $('#over').innerHTML = h; $('#over .btn, #over .door')?.focus({ preventScroll: true }); };
  function prize() {
    busy = true; const w = PAINT[R.wall], isNew = !S.found.includes(R.wall), end = R.i + 1 >= R.plan.length;
    if (isNew) S.found.push(R.wall); if (!R.got.includes(R.wall)) R.got.push(R.wall);
    if (!R.doors) R.doors = nextWalls(); save(); hud(); say(`${R.ids.map(i => num(R.p.bugs[i].t)).join(' + ')} ${R.p.label === null ? 'fits the gap' : 'makes ' + num(R.p.label)}, right to the last toe.`); $('#tools').innerHTML = '';
    over(`<div class="card"><div><h2>${isNew ? 'A painting on the wall' : 'You know this one'}</h2><p>${w.text}</p></div><svg class="paint" viewBox="0 0 200 120" aria-hidden="true">${w.art}</svg>
      <div class="wide">${end ? '<button class="btn" data-act="next">Climb out into the air</button>' : `<p>The cave splits. Which way?</p><div class="doors">${R.doors.map(i => `<button class="door" data-act="next" data-v="${i}">${PAINT[i].door}</button>`).join('')}</div>`}</div></div>`);
  }
  function next(v) {
    S.trips++; R.i++; over(''); busy = false;
    if (R.i < R.plan.length) { R.wall = +v; R.hue++; puzzle(); draw(); say(brief()); return; }
    const m = app.task?.mode, ok = R.log.filter(x => x.ok).length, got = R.got;
    app.finish({ summary: `Crossed ${R.log.length} caves, ${ok} on the first bridge.`, ...(m === 'check' || m === 'recheck' ? { results: K.results(R.log) } : {}) });
    S.run = R = null; save(); home(got);
  }
  function home(got = null) {
    homeDone = got; busy = true; hud(); say(''); $('#tools').innerHTML = '';
    if (!$('#cave > svg').innerHTML) $('#cave > svg').innerHTML = `<rect width="100%" height="100%" fill="#2a2745"/>`;
    const wall = `<div class="wall">${PAINT.map((p, i) => S.found.includes(i) ? `<svg viewBox="0 0 200 120" role="img" aria-label="${K.esc(p.text)}">${p.art}</svg>` : '<svg class="no" viewBox="0 0 200 120" aria-hidden="true"></svg>').join('')}</div>`;
    over(`<div class="card"><div><h2>${got ? 'Daylight' : 'Mind the gaps'}</h2>${got ? `<p>${nameH} blinks in the sun. ${S.found.length < PAINT.length ? `There are ${PAINT.length - S.found.length} more paintings down there somewhere.` : 'You have found every painting in the caves. The curlipedes are very proud.'}</p>`
      : `<p>The bridges down here are alive, and asleep. Curlipedes will happily hold hands across a gap, if you wake the right ones.</p><p>There are old paintings on the walls, and each fork leads somewhere else.${K.isEgg(app) ? ` Toggle will carry ${K.esc(app.dragon.name || 'your egg')}.` : ''}</p>`}</div>${K.dragon(app, { mood: 'happy' })}
      <div class="wide">${S.found.length ? wall : ''}<div class="row" style="margin-top:12px"><button class="btn" data-act="start">${got ? 'Go back down' : 'Into the caves'}</button>${got ? '<button class="btn quiet" data-act="exit">Back to the map</button>' : ''}</div></div></div>`);
  }

  const ACT = {
    start: () => { over(''); busy = false; newRun(); draw(); say(brief()); }, exit: () => app.exit(), next, wake,
    retry: () => { busy = false; const keep = brief(); R.ids = []; draw(); say(keep); save(); },
    hint: () => {
      const p = R.p; R.hint = true; hintLevel++; save();
      if (p.label === null) return say(hintLevel === 1 ? 'Count the equal parts between 0 and 1. That is the bottom number.' : `There are ${p.ticks} equal parts in one whole, and the gap covers ${p.target / (p.D / p.ticks)} of them.`);
      if (hintLevel > 1) { const b = p.bugs[p.way[0]]; return say(`Try waking ${num(b.t)}. That leaves ${num(C.amount(p, p.target - b.n))} to fill.`); }
      const kinds = new Set(p.bugs.map(b => split(b.t) ? 'f' : b.t.slice(-1) === '%' ? '%' : '.'));
      say(kinds.size > 1 ? 'Turn them all into the same sort of number first. One half is 50%, and it is also 0.5.' : kinds.has('.') ? 'Line up the tenths. 0.4 is the same as 0.40.' : new Set(p.bugs.map(b => b.t.split('/')[1])).size > 1 ? 'Cut them all into the same size pieces first. Then you can count the pieces.' : 'The pieces are all the same size, so just count the top numbers.');
    },
    show: () => { R.hint = true; R.ids = [...R.p.way]; bugs(); tools(); say(`Here is one way: ${R.ids.map(i => num(R.p.bugs[i].t)).join(' + ')}. Wake ${R.ids.length > 1 ? 'them' : 'it'} and watch.`); save(); },
    sound: () => { S.sound = !S.sound; K.sound.set(S.sound); hud(); save(); }
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && !b.disabled) ACT[b.dataset.act](b.dataset.v); });
  document.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const t = e.target.closest?.('[data-bug]'); if (t) { e.preventDefault(); toggle(+t.dataset.bug); } });
  $('#cave').innerHTML = '<svg aria-label="A cave with a gap in the floor"></svg><div id="over"></div>';
  const svg = $('#cave > svg');
  svg.addEventListener('pointerdown', down); svg.addEventListener('pointermove', move); svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  const measure = () => { const b = $('#cave').getBoundingClientRect(), ch = Math.abs(b.width - box.w) > 1 || Math.abs(b.height - box.h) > 1; box = { w: b.width, h: b.height }; return ch; };
  hud(); measure();
  if (R?.p) { draw(); measure(); draw(); say(brief()); if (R.won) prize(); else if (R.tries) R.ids = [], bugs(), tools(); } else home();
  let later = 0;
  const reshape = () => {
    if (busy && R?.p && !$('#over').innerHTML && !$('[data-act=retry]')) { later = setTimeout(reshape, 400); return; } // let the crossing finish first
    if (!measure()) return;
    if (!R?.p) return;
    const open = $('#over').innerHTML; if ($('[data-act=retry]')) return ACT.retry();
    draw(); if (open) $('#tools').innerHTML = '';
  };
  addEventListener('resize', () => { clearTimeout(later); later = setTimeout(reshape, 120); });
  if (location.hash === '#test') window.CV = { S, get R() { return R; }, get busy() { return busy; }, solve() { R.ids = [...R.p.way]; bugs(); return wake(); } };
})();
