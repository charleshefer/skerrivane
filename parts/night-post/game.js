// The Night Post. She draws a route through the wind-rings, then the dragon flies it.
(async () => {
  const P = POST, K = KIT, $ = s => document.querySelector(s), N = 5;
  const app = await Skerrivane.ready(), old = await app.load();
  const S = { v: 1, run: null, skill: {}, letter: 0, moths: 0, trail: 'sparks', sound: true, trips: 0, ...(old?.v === 1 ? old : {}) };
  K.sound.set(S.sound);
  const save = () => app.save(S), name = K.dragonName(app), nameH = K.esc(name);
  const RING = 36, HIT = 32, NEAR = 58;
  const TRAILS = [
    { id: 'sparks', name: 'Sparks', at: 0, c: ['#f6b93b', '#ffe09a'], d: 'M0 -7l2 5l5 2l-5 2l-2 5l-2 -5l-5 -2l5 -2z' },
    { id: 'bubbles', name: 'Bubbles', at: 25, c: ['#8fd6dc', '#d5f3f2'], d: 'M-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0' },
    { id: 'petals', name: 'Petals', at: 60, c: ['#e58fa8', '#f7c9d6'], d: 'M0 -7q8 7 0 14q-8 -7 0 -14z' },
    { id: 'notes', name: 'Music', at: 110, c: ['#b99be0', '#e3d4f5'], d: 'M1 -8h2v11a4 3 0 1 1 -2 -3zM3 -8q6 2 4 7q-1 -3 -4 -3z' },
    { id: 'buns', name: 'Buns', at: 170, c: ['#d98d4e', '#f3c48a'], d: 'M-8 4q0 -10 8 -10t8 10q0 2 -2 2h-12q-2 0 -2 -2z' }
  ];

  // ---- the run ----
  const fits = S.run && S.run.i < S.run.plan.length && (S.run.task || '') === (app.task?.id || '');
  if (!fits) S.run = null;
  let R = S.run, path = null, L = null, busy = false, hintLevel = 0, box = { w: 0, h: 0 };
  function newRun() {
    const plan = K.plan(P.LADDER, app.task, app.mastery, N);
    S.run = R = { task: app.task?.id || '', plan, i: 0, log: [], p: null, caught: 0 };
    puzzle();
  }
  function puzzle() {
    const x = R.plan[R.i];
    R.p = P.make(x.c, x.tier ?? K.tierOf(S.skill, x.c)); R.tries = 0; R.hint = false; R.seed = Math.random(); R.moths = null; hintLevel = 0; save();
  }

  // ---- where things go. Positions are 0..1 so that turning the iPad keeps the same sky ----
  function rng(seed) { let a = Math.floor(seed * 4294967296); return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function layout() {
    const w = box.w, h = box.h, q = rng(R.seed), sea = h - Math.min(70, h * .13);
    const A = { x: 92, y: sea - 96 }, B = { x: w - 92, y: Math.max(150, h * (.24 + .3 * q())) };
    const x0 = 190, x1 = w - 210, y0 = 58, y1 = sea - 62, far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const rings = [];
    for (let i = 0; i < R.p.rings.length; i++) {
      let best = null, top = -1;
      for (let k = 0; k < 160; k++) {
        const c = { x: x0 + q() * (x1 - x0), y: y0 + q() * (y1 - y0) }, d = Math.min(...rings.map(o => far(o, c)), far(A, c) * .9, far(B, c) * .85, 300);
        if (d > top) { top = d; best = c; }
      }
      rings.push(best);
    }
    const moths = [];
    for (let k = 0; k < 400 && moths.length < 7; k++) {
      const c = { x: 60 + q() * (w - 120), y: 36 + q() * (y1 - 20) };
      if (Math.min(...rings.map(o => far(o, c))) > 62 && far(A, c) > 90 && far(B, c) > 110 && moths.every(m => far(m, c) > 80)) moths.push(c);
    }
    R.moths ||= moths.map(() => 1);
    return { w, h, sea, A, B, rings, moths, stars: Array.from({ length: 46 }, () => [q() * w, q() * sea * .8, .8 + q() * 1.7]), hills: q() };
  }

  // ---- pictures ----
  // The heading font has no times or divide sign, so those come from Andika
  const sums = (t, tag = 'tspan') => t.replace(/[×÷]/, m => `<${tag} style="font-family:Andika;font-weight:700">${m}</${tag}>`);
  const lit = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  function scenery() {
    const { w, h, sea, stars, hills } = L, m = w * (.3 + hills * .3);
    return `<rect width="${w}" height="${h}" fill="#12243a"/>${stars.map(s => `<circle cx="${s[0].toFixed()}" cy="${s[1].toFixed()}" r="${s[2].toFixed(1)}" fill="#a9c0cb" opacity=".55"/>`).join('')}
      <circle cx="84" cy="72" r="30" fill="#dce8ec" opacity=".9"/><circle cx="97" cy="65" r="26" fill="#12243a"/>
      ${lit(`M0 ${sea}V${sea - 60}Q${w * .12} ${sea - 120} ${w * .24} ${sea - 46}T${w * .42} ${sea}z`, '#1a3049')}${lit(`M${m} ${sea}q${w * .11} -${h * .16} ${w * .22} -${h * .05}t${w * .2} ${h * .05}z`, '#182c45')}
      ${lit(`M0 ${sea}Q${w * .12} ${sea - 9} ${w * .25} ${sea}T${w * .5} ${sea}T${w * .75} ${sea}T${w} ${sea}V${h}H0z`, '#1d4a63')}${lit(`M0 ${sea + 24}Q${w * .1} ${sea + 14} ${w * .2} ${sea + 24}T${w * .4} ${sea + 24}T${w * .6} ${sea + 24}T${w * .8} ${sea + 24}T${w} ${sea + 24}V${h}H0z`, '#173d54')}
      ${lit(`M0 ${sea + 12}V${L.A.y + 42}q60 -14 116 0q24 8 32 ${sea - L.A.y - 24}z`, '#2b4c6b')}`;
  }
  function house() {
    const { x, y } = L.B, t = P.fmt(R.p, R.p.target), wide = Math.max(74, t.length * 15 + 22);
    return `<g id="house" data-house tabindex="0" role="button" aria-label="The window, ${t}">
      ${lit(`M${x - 34} ${y + 44}L${x - 46} ${L.sea + 6}H${x + 60}L${x + 40} ${y + 44}z`, '#3b5a75')}${lit(`M${x - 58} ${y + 58}q58 -22 116 0l-12 16q-46 -12 -92 0z`, '#2b4c6b')}
      <rect x="${x - wide / 2 - 12}" y="${y - 38}" width="${wide + 24}" height="86" rx="8" fill="#7a4d3a"/>${lit(`M${x - wide / 2 - 26} ${y - 32}L${x} ${y - 88}L${x + wide / 2 + 26} ${y - 32}z`, '#4a2a26')}
      <rect class="goal" x="${x - wide / 2 - 9}" y="${y - 33}" width="${wide + 18}" height="70" rx="14" fill="#f6b93b"/>
      <rect x="${x - wide / 2}" y="${y - 25}" width="${wide}" height="54" rx="8" fill="#f6b93b"/><text x="${x}" y="${y + 12}" text-anchor="middle" font-size="32" fill="#2a1c00">${t}</text></g>`;
  }
  function ringSVG(i) {
    const c = L.rings[i], t = P.label(R.p, R.p.rings[i]), n = path ? path.hits.filter(x => x.i === i).length : 0, size = t.length > 7 ? 17 : t.length > 5 ? 20 : t.length > 3 ? 25 : 31;
    return `<g class="ring" data-ring="${i}" tabindex="0" role="button" aria-label="Wind-ring ${t}" transform="translate(${c.x.toFixed(1)} ${c.y.toFixed(1)})">
      <circle class="halo" r="${RING + 9}" fill="transparent" stroke="transparent" stroke-width="3"/><circle r="${RING}" fill="${n ? '#f6b93b' : '#dce8ec'}"/>
      <g class="swirl"><path d="M-${RING + 7} 0A${RING + 7} ${RING + 7} 0 0 1 -6 -${RING + 7}M${RING + 7} 0A${RING + 7} ${RING + 7} 0 0 1 6 ${RING + 7}" fill="none" stroke="${n ? '#f6b93b' : '#8fb3c4'}" stroke-width="5" stroke-linecap="round"/></g>
      <text text-anchor="middle" y="${size * .34}" font-size="${size}" fill="${n ? '#2a1c00' : '#14283c'}">${sums(t)}</text>${n > 1 ? `<circle cx="28" cy="-28" r="13" fill="#e8794f"/><text x="28" y="-22" text-anchor="middle" font-size="17" fill="#1c0d06">${n}</text>` : ''}</g>`;
  }
  const mothSVG = (m, i) => R.moths[i] ? `<g data-moth="${i}" transform="translate(${m.x.toFixed()} ${m.y.toFixed()})"><g class="moth" style="animation-delay:-${i * .4}s"><circle r="13" fill="#f6b93b" opacity=".16"/><path d="M0 0q-11 -11 -12 -1q1 7 12 3q11 4 12 -3q-1 -10 -12 1z" fill="#ffe09a"/><path d="M0 -4v9" stroke="#a5721a" stroke-width="3" stroke-linecap="round"/></g></g>` : '';
  const flyer = wing => K.dragon(app, { pose: 'fly', wing, mood: 'happy' });
  function draw() {
    if (!R?.p || !box.w) return;
    L = layout(); path = { pts: [{ ...L.A }], hits: [], inside: null, done: false };
    $('#sky > svg').innerHTML = `${scenery()}<rect id="deep" width="${L.w}" height="${L.h}" fill="#0c5470" opacity="0"/>${house()}<path id="ghost" fill="none" stroke="#a9c0cb" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" opacity=".6"/><g id="line"></g><g id="moths">${L.moths.map(mothSVG).join('')}</g><g id="end"></g><g id="rings"></g><g id="tags"></g><g id="trail"></g><g id="me"></g>`;
    $('#me').innerHTML = `<g id="flap">${K.place(flyer('up'), -62, -46, 124, 88, 'data-w="up"')}${K.place(flyer('down'), -62, -46, 124, 88, 'data-w="down" style="display:none"')}${K.egg(app, -34, -50, 34)}</g><g id="tag"></g>`;
    pose(L.A.x, L.A.y, 0, 1); tag(R.p.start); refresh();
  }
  function tag(v) {
    const t = typeof v === 'string' ? v : P.fmt(R.p, v), w = t.length * 14 + 24;
    $('#tag').innerHTML = `<rect x="${-w / 2}" y="34" width="${w}" height="36" rx="10" fill="#dce8ec"/><text y="61" text-anchor="middle" font-size="28" fill="#14283c">${t}</text>`;
  }
  function pose(x, y, turn, up) {
    $('#me').setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    $('#flap').setAttribute('transform', `rotate(${turn.toFixed(1)}) scale(1 ${up.toFixed(2)})`);
  }
  const dOf = pts => pts.length < 2 ? '' : 'M' + pts.map(p => p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join('L');
  function refresh() {
    const d = dOf(path.pts), e = path.pts[path.pts.length - 1];
    $('#line').innerHTML = d ? `<path d="${d}" fill="none" stroke="#f6b93b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>` : '';
    const f = document.activeElement?.dataset?.ring;
    $('#rings').innerHTML = R.p.rings.map((_, i) => ringSVG(i)).join('');
    if (f != null) $(`[data-ring="${f}"]`)?.focus({ preventScroll: true });
    $('#end').innerHTML = busy || path.done || path.pts.length < 2 ? '' : `<circle cx="${e.x}" cy="${e.y}" r="20" fill="#f6b93b" opacity=".3"/><circle cx="${e.x}" cy="${e.y}" r="11" fill="#f6b93b"/>`;
    hud(); tools();
  }
  function hud() {
    const left = R?.p ? R.p.beats - (path?.hits.length || 0) : 0;
    $('#hud').innerHTML = `<h1>The Night Post</h1>${R?.p ? `<span>Letter <b>${Math.min(R.i + 1, R.plan.length)}</b> of ${R.plan.length}</span><span class="beats">Rings left ${Array.from({ length: R.p.beats }, (_, i) => `<i class="${i < left ? 'on' : ''}"></i>`).join('')}</span>` : ''}<span>Moths <b>${S.moths}</b></span>${K.soundButton()}`;
  }
  const say = html => { $('#say').innerHTML = `<span>${html}</span>`; };
  function tools() {
    const none = path.pts.length < 2, dis = b => b ? 'disabled' : '';
    $('#tools').innerHTML = `<div id="route" aria-label="Your route"><span class="n">${P.fmt(R.p, R.p.start)}</span>${path.hits.map(h => `<span>${sums(P.label(R.p, R.p.rings[h.i]), 'i')}</span>`).join('')}${path.done ? `<span class="n" style="background:var(--lamp)">${P.fmt(R.p, R.p.target)}?</span>` : ''}</div>
      ${R.tries > 1 ? `<button class="btn quiet" data-act="show" ${dis(busy)}>Show me</button>` : `<button class="btn quiet" data-act="hint" ${dis(busy)}>Hint</button>`}<button class="btn quiet" data-act="undo" ${dis(busy || none)}>Undo</button><button class="btn" data-act="fly" ${dis(busy || !path.done)}>Fly!</button>`;
  }
  function brief() {
    const p = R.p, w = P.fmt(p, p.target);
    if (!S.trips && R.i === 0) return `Start at ${nameH} and draw a path to the window. Go through wind-rings on the way. Each one changes your number, and you need <b>${w}</b> when you arrive.`;
    if (!S.trips && R.i === 1) return `Now make <b>${w}</b>. You can loop back through a ring to use it twice, and you never have to use them all.`;
    if (p.cold) return `Make <b>${w}</b>. Below zero is under the sea, but dragons can hold their breath.`;
    return K.pick([`Turn <b>${P.fmt(p, p.start)}</b> into <b>${w}</b> on the way to the window.`, `The window says <b>${w}</b>. Which rings get you there from <b>${P.fmt(p, p.start)}</b>?`, `Next letter. You have <b>${P.fmt(p, p.start)}</b> and the window wants <b>${w}</b>.`]);
  }

  // ---- drawing the route ----
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), end = () => path.pts[path.pts.length - 1];
  const inPage = (x, y) => ({ x: Math.max(14, Math.min(L.w - 14, x)), y: Math.max(14, Math.min(L.h - 14, y)) });
  // Adds a straight piece in small steps, noticing rings. Returns false when it has to stop.
  function extend(to) {
    const from = end(), n = Math.max(1, Math.ceil(dist(from, to) / 6));
    for (let k = 1; k <= n; k++) {
      const p = { x: from.x + (to.x - from.x) * k / n, y: from.y + (to.y - from.y) * k / n };
      if (path.inside != null && dist(p, L.rings[path.inside]) > HIT + 6) path.inside = null;
      const i = L.rings.findIndex((c, j) => j !== path.inside && dist(p, c) <= HIT);
      if (i >= 0) {
        if (path.hits.length >= R.p.beats) { say('That is every ring this trip allows. Steer round the others, or tap Undo.'); return false; }
        path.hits.push({ i, cut: path.pts.length }); path.inside = i; K.sound.step(path.hits.length - 1);
      }
      path.pts.push(p);
      if (dist(p, L.B) < NEAR) { path.done = true; path.pts.push({ x: L.B.x - 30, y: L.B.y }); say('Happy with that route? Tap <b>Fly!</b>'); return false; }
    }
    return true;
  }
  // A curve to a ring or the window that keeps clear of the other rings
  function routeTo(goal, self) {
    const a = end(), b = goal, dx = b.x - a.x, dy = b.y - a.y; let best = null, low = 1e9;
    for (const bend of [0, .25, -.25, .5, -.5, .8, -.8, 1.2, -1.2, 1.7, -1.7]) for (const lean of [.5, .25, .75]) {
      const m = { x: a.x + dx * lean - dy * bend, y: a.y + dy * lean + dx * bend }, pts = []; let cost = Math.abs(bend);
      for (let k = 1; k <= 48; k++) {
        const t = k / 48, u = 1 - t, p = { x: u * u * a.x + 2 * u * t * m.x + t * t * b.x, y: u * u * a.y + 2 * u * t * m.y + t * t * b.y };
        if (p.x < 14 || p.y < 14 || p.x > L.w - 14 || p.y > L.h - 14) cost += 5;
        L.rings.forEach((c, j) => { if (j !== self && !(j === path.inside && t < .5) && dist(p, c) < HIT + 7) cost += 50; });
        if (self != null && t < .9 && dist(p, L.B) < NEAR + 6) cost += 50;
        pts.push(p);
      }
      if (cost < low) { low = cost; best = pts; }
    }
    return best;
  }
  function loop(i) {
    const c = L.rings[i]; let best = null, low = 1e9;
    for (let a = 0; a < 16; a++) {
      const th = a / 16 * 2 * Math.PI, ux = Math.cos(th), uy = Math.sin(th), pts = []; let cost = 0;
      for (let k = 1; k <= 40; k++) {
        const t = k / 40 * 2 * Math.PI, out = 88 * Math.sin(t / 2), side = 30 * Math.sin(t), p = { x: c.x + ux * out - uy * side, y: c.y + uy * out + ux * side };
        if (p.x < 14 || p.y < 14 || p.x > L.w - 14 || p.y > L.h - 14) cost += 5;
        L.rings.forEach((o, j) => { if (j !== i && dist(p, o) < HIT + 7) cost += 50; });
        if (dist(p, L.B) < NEAR + 6) cost += 50;
        pts.push(p);
      }
      if (cost < low) { low = cost; best = pts; }
    }
    return best;
  }
  const along = pts => { for (const p of pts) if (!extend(p)) break; };
  function toRing(i) {
    if (path.done || busy) return;
    if (path.hits.length >= R.p.beats) { say('That is every ring this trip allows. Tap the window to finish, or Undo.'); return; }
    along(path.inside === i ? loop(i) : routeTo(L.rings[i], i)); refresh();
  }
  function toHouse() { if (path.done || busy) return; along(routeTo({ x: L.B.x - 20, y: L.B.y }, null)); refresh(); }
  let drag = null;
  const at = e => { const b = $('#sky').getBoundingClientRect(); return inPage(e.clientX - b.left, e.clientY - b.top); };
  function down(e) {
    if (busy || !R?.p || path.done || e.button > 0 || drag) return;
    const p = at(e), ring = L.rings.findIndex(c => dist(c, p) < RING + 12), near = dist(p, end()) < (path.pts.length < 2 ? 80 : 46);
    drag = { id: e.pointerId, from: p, ring, near, moved: false, house: dist(p, L.B) < 80 };
    try { $('#sky > svg').setPointerCapture(e.pointerId); } catch {}
    e.preventDefault();
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const p = at(e);
    if (!drag.moved && dist(p, drag.from) < 10) return;
    if (!drag.moved) { drag.moved = true; if (!drag.near) { say(path.pts.length < 2 ? `Start drawing from ${nameH}, or just tap the rings in order.` : 'Carry on from the gold dot, or just tap the next ring.'); drag.dead = true; } }
    if (drag.dead || dist(p, end()) < 5) return;
    if (!extend(p)) drag.dead = true;
    refresh();
  }
  function up(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    if (d.moved || e.type === 'pointercancel') return;
    if (d.ring >= 0) toRing(d.ring); else if (d.house) toHouse();
  }

  // ---- the flight ----
  async function fly() {
    if (busy || !path.done) return;
    busy = true; refresh(); say(`${nameH} is off.`); $('#tags').innerHTML = ''; $('#ghost').setAttribute('d', '');
    const route = path.hits.map(h => h.i), f = P.follow(R.p, route), ok = f.end === R.p.target, first = !R.tries, c = R.plan[R.i].c;
    if (first) {
      app.answer({ concept: c, correct: ok, hint: !!R.hint, ...P.report(R.p, route) });
      R.log.push({ c, ok }); K.learn(S.skill, c, ok && !R.hint);
    }
    R.tries++; R.ok = ok; save();
    const pts = path.pts, len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + dist(pts[i], pts[i - 1]));
    const T = TRAILS.find(t => t.id === S.trail) || TRAILS[0];
    let hit = 0, turn = 0, roll = 1, wing = 0, dropped = 0, bad = null, pos = 0;
    const show = v => { if (R.p.cold) $('#deep').setAttribute('opacity', v < 0 ? .5 : 0); };
    $('#deep').style.transition = 'opacity .5s'; show(R.p.start);
    const spot = s => { let i = len.findIndex(x => x >= s); if (i < 1) i = Math.min(1, pts.length - 1); const k = (s - len[i - 1]) / ((len[i] - len[i - 1]) || 1); return { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * k, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * k }; };
    const total = len[len.length - 1];
    const stretch = (from, to) => K.tween((to - from) / .42, k => {
      pos = from + (to - from) * k;
      const a = spot(pos), b = spot(Math.min(total, pos + 14)), c0 = spot(Math.max(0, pos - 4));
      const want = Math.atan2(b.y - c0.y, b.x - c0.x) * 180 / Math.PI; let d = (want - turn) % 360; if (d > 180) d -= 360; if (d < -180) d += 360;
      turn += d * .22; roll += ((Math.cos(turn * Math.PI / 180) >= 0 ? 1 : -1) - roll) * .16;
      pose(a.x, a.y, turn, Math.abs(roll) < .15 ? .15 * Math.sign(roll || 1) : roll);
      flap(++wing);
      if (pos - dropped > 26) { dropped = pos; puff(a.x, a.y, T); }
      L.moths.forEach((m, i) => { if (R.moths[i] && dist(m, a) < 44) { R.moths[i] = 0; S.moths++; R.caught++; $(`[data-moth="${i}"]`)?.remove(); K.sound.tap(); hud(); } });
    });
    const flap = n => { const up = Math.floor(n / 9) % 2 === 0; for (const s of document.querySelectorAll('#flap > svg')) s.style.display = (s.dataset.w === 'up') === up ? '' : 'none'; };
    let from = 0;
    for (; hit < path.hits.length; hit++) {
      const to = len[Math.min(path.hits[hit].cut + 5, len.length - 1)]; await stretch(from, Math.max(from, to)); from = Math.max(from, to);
      const v = f.totals[hit], c1 = L.rings[route[hit]];
      if (v === null) { bad = f.why; tag('?'); K.sound.bad(); await K.tween(420, k => { const s = spot(from), q = Math.sin(k * Math.PI) * -34; pose(s.x + q, s.y - q * .4, turn, roll); }); break; }
      K.sound.step(hit); tag(v); show(v); burst(c1.x, c1.y); await K.wait(330);
    }
    if (!bad) { await stretch(from, total); }
    if (ok) return arrive();
    // Not the number on the window
    const s = spot(pos);
    if (!bad) {
      const over = f.end > R.p.target; K.sound.bad();
      await K.tween(1000, k => over ? pose(s.x + k * 40, s.y - k * (s.y + 90), -60 * k, 1) : pose(s.x - k * 20, s.y + (L.sea - s.y + 20) * k * k, 50 * k, 1));
      if (!over) for (let i = 0; i < 7; i++) puff(s.x - 60 + i * 14, L.sea - 6, TRAILS[1]);
    }
    await K.wait(250);
    totals(route, f); $('#ghost').setAttribute('d', dOf(pts));
    $('#deep').setAttribute('opacity', 0);
    path = { pts: [{ ...L.A }], hits: [], inside: null, done: false };
    pose(L.A.x, L.A.y, 0, 1); tag(R.p.start); busy = false; refresh(); say(why(f, bad, route)); save();
  }
  function why(f, bad, route) {
    const p = R.p, w = P.fmt(p, p.target), F = x => P.fmt(p, x);
    if (bad === 'share') { const k = f.totals.length - 1, v = k ? f.totals[k - 1] : p.start; return `<b>${F(v)}</b> will not share evenly into ${p.rings[route[k]].n}, so that ring spat ${nameH} straight back out. Try another way.`; }
    if (bad === 'low') return `That ring takes away more than you had, and ${nameH} ran out of sky. Try another way.`;
    if (!route.length) return `You have to go through at least one ring. ${nameH} arrived with ${F(p.start)}, and the window wants ${w}.`;
    const d = Math.abs(f.end - p.target);
    return `${nameH} arrived with <b>${F(f.end)}</b>, which is ${F(d)} too ${f.end > p.target ? 'high, and sailed over the roof' : 'low, and landed in the sea'}. The labels show your number after each ring.`;
  }
  function totals(route, f) {
    const seen = {};
    $('#tags').innerHTML = f.totals.map((v, k) => { const c = L.rings[route[k]], n = seen[route[k]] = (seen[route[k]] || 0) + 1, t = v === null ? '?' : P.fmt(R.p, v), w = t.length * 11 + 18, y = c.y + 44 + (n - 1) * 30;
      return `<rect x="${c.x - w / 2}" y="${y}" width="${w}" height="27" rx="8" fill="#e8794f"/><text x="${c.x}" y="${y + 21}" text-anchor="middle" font-size="21" fill="#1c0d06">${t}</text>`; }).join('');
  }
  function puff(x, y, T) {
    if (K.still) return;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'path'); g.setAttribute('d', T.d); g.setAttribute('fill', K.pick(T.c)); $('#trail').append(g);
    const dx = K.r(-14, 14), dy = K.r(4, 30), z = .8 + Math.random() * .8;
    K.tween(1300, k => { g.setAttribute('transform', `translate(${x + dx * k} ${y + dy * k}) scale(${z * (1 - k * .7)}) rotate(${k * 160})`); g.setAttribute('opacity', 1 - k); }).then(() => g.remove());
  }
  function burst(x, y) {
    if (K.still) return;
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); g.setAttribute('cx', x); g.setAttribute('cy', y); g.setAttribute('fill', 'none'); g.setAttribute('stroke', '#f6b93b'); $('#trail').append(g);
    K.tween(500, k => { g.setAttribute('r', RING + 50 * k); g.setAttribute('stroke-width', 9 * (1 - k)); }).then(() => g.remove());
  }
  async function arrive() {
    K.sound.good(); for (let i = 0; i < 12; i++) puff(L.B.x + K.r(-50, 50), L.B.y + K.r(-60, 20), TRAILS[0]);
    await K.wait(750); R.won = true; save(); letter();
  }

  // ---- cards over the sky ----
  const over = html => { $('#over').innerHTML = html; $('#over .btn')?.focus({ preventScroll: true }); };
  function letter() {
    busy = true;
    const l = LETTERS[S.letter % LETTERS.length], p = R.p, last = R.i + 1 >= R.plan.length;
    const spare = R.tries === 1 && p.ways > 2 ? ' There was more than one way to do it.' : '';
    over(`<div class="card"><div><h2>For ${l.to}</h2><p class="letter">${l.text}</p></div>${dragonSVG(l.who, { mood: 'happy', flip: true })}<div class="wide"><p>${P.fmt(p, p.target)} on the dot.${spare}</p><button class="btn" data-act="next">${last ? 'Fly home' : 'Next letter'}</button></div></div>`);
  }
  function next() {
    S.letter++; R.i++; R.won = false; S.trips++; over(''); busy = false;
    if (R.i < R.plan.length) { puzzle(); draw(); say(brief()); return; }
    const task = app.task?.mode, got = R.log.filter(x => x.ok).length;
    app.finish({ summary: `Delivered ${R.log.length} letters, ${got} on the first flight.`, ...(task === 'check' || task === 'recheck' ? { results: K.results(R.log) } : {}) });
    const caught = R.caught; S.run = R = null; save(); home(caught);
  }
  function trails() {
    return `<div class="row" role="group" aria-label="Your trail">${TRAILS.map(t => { const own = S.moths >= t.at; return `<button class="trail" data-act="trail" data-v="${t.id}" aria-pressed="${S.trail === t.id}" ${own ? '' : 'disabled'}><svg viewBox="-10 -10 20 20" aria-hidden="true"><path d="${t.d}" fill="${own ? t.c[0] : '#8a9da6'}" stroke="#14283c" stroke-width=".6"/></svg>${own ? t.name : t.at + ' moths'}</button>`; }).join('')}</div>`;
  }
  let homeCaught = null;
  function home(caught = null) {
    homeCaught = caught; busy = true; hud(); $('#say').innerHTML = ''; $('#tools').innerHTML = '';
    const done = caught !== null;
    if (!$('#sky > svg').innerHTML) { L = { w: box.w, h: box.h, sea: box.h - 70, A: { y: box.h - 166 }, stars: Array.from({ length: 46 }, () => [Math.random() * box.w, Math.random() * box.h * .7, 1 + Math.random()]), hills: .5 }; $('#sky > svg').innerHTML = scenery(); }
    over(`<div class="card"><div><h2>${done ? 'The postbag is empty' : 'The post must fly'}</h2>${done ? `<p>Every letter is home. ${caught ? `${nameH} caught ${caught} glow-moths on the way, and let them ride along.` : 'The glow-moths got away this time. Fly close to catch them.'}</p>`
      : `<p>Quillan drew the post map, so nobody knows where anything is. You plan the route and ${nameH} will fly it${K.isEgg(app) ? `, with ${K.esc(app.dragon.name || 'your egg')} tucked in the postbag` : ''}.</p><p>Each wind-ring changes your number. Reach the window with the number it shows.</p>`}</div>${done ? K.dragon(app, { mood: 'happy' }) : dragonSVG('quillan', { mood: 'oops', flip: true })}
      <div class="wide"><p>Glow-moths unlock new trails for ${nameH} to leave across the sky:</p>${trails()}<div class="row" style="margin-top:14px"><button class="btn" data-act="start">${done ? 'Fly another round' : 'Load the postbag'}</button>${done ? '<button class="btn quiet" data-act="exit">Back to the map</button>' : ''}</div></div></div>`);
  }

  const ACT = {
    start: () => { over(''); busy = false; newRun(); draw(); say(brief()); },
    exit: () => app.exit(), next, fly,
    undo: () => {
      if (path.done && path.hits.length === 0 || !path.hits.length) path.pts.length = 1;
      else path.pts.length = Math.max(1, path.hits.pop().cut);
      path.done = false; path.inside = null; refresh();
    },
    hint: () => {
      const p = R.p, way = p.way, lastRing = p.rings[way[way.length - 1]]; R.hint = true; hintLevel++; save();
      say(hintLevel === 1 ? `Work backwards from the window. If the last ring is <b>${P.label(p, lastRing)}</b>, what number would you need just before it?` : `Try starting with <b>${P.label(p, p.rings[way[0]])}</b>. That makes ${P.fmt(p, P.follow(p, way.slice(0, 1)).end)}. Then what?`);
    },
    show: () => {
      R.hint = true; path = { pts: [{ ...L.A }], hits: [], inside: null, done: false }; $('#tags').innerHTML = ''; $('#ghost').setAttribute('d', '');
      for (const i of R.p.way) toRing(i); toHouse();
      if (path.hits.map(h => h.i).join() !== R.p.way.join()) { path.hits = R.p.way.map((i, k) => ({ i, cut: path.hits[k]?.cut ?? path.pts.length - 1 })); refresh(); }
      const f = P.follow(R.p, R.p.way); say(`Here is one way: ${P.fmt(R.p, R.p.start)}, ${R.p.way.map((i, k) => `then ${P.label(R.p, R.p.rings[i])} makes ${P.fmt(R.p, f.totals[k])}`).join(', ')}. Tap <b>Fly!</b>`);
    },
    sound: () => { S.sound = !S.sound; K.sound.set(S.sound); hud(); save(); },
    trail: v => { S.trail = v; save(); home(homeCaught); }
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && !b.disabled) ACT[b.dataset.act](b.dataset.v); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const t = e.target.closest?.('[data-ring],[data-house]'); if (!t) return;
    e.preventDefault(); t.dataset.ring != null ? toRing(+t.dataset.ring) : toHouse();
  });
  $('#sky').innerHTML = '<svg aria-label="The night sky"></svg><div id="over"></div>';
  const sky = $('#sky > svg');
  sky.addEventListener('pointerdown', down); sky.addEventListener('pointermove', move); sky.addEventListener('pointerup', up); sky.addEventListener('pointercancel', up);
  const measure = () => { const b = $('#sky').getBoundingClientRect(), ch = Math.abs(b.width - box.w) > 1 || Math.abs(b.height - box.h) > 1; box = { w: b.width, h: b.height }; return ch; };
  $('#say').innerHTML = '<span></span>'; hud(); measure();
  if (R?.p) { $('#tools').innerHTML = '<span style="height:48px"></span>'; measure(); draw(); say(brief()); if (R.won) letter(); }
  else home();
  // The route bar can grow by a line, so only a real change of shape redraws the sky
  let later = 0;
  const reshape = () => {
    if (busy && R?.p && !R.won) { later = setTimeout(reshape, 400); return; } // let the flight land first
    if (!measure()) return;
    if (R?.p) draw(); else { sky.innerHTML = ''; home(homeCaught); }
  };
  addEventListener('resize', () => { clearTimeout(later); later = setTimeout(reshape, 120); });
  if (location.hash === '#test') window.NP = { S, get R() { return R; }, get L() { return L; }, get path() { return path; }, get busy() { return busy; } };
})();
