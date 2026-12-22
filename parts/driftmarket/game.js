// The screens. State lives in S and is saved through the app bridge after every change.
(async () => {
  const T = TRADE, W = TRADE_WORLD, $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const app = await Skerrivane.ready();
  const old = await app.load();
  let S = old && old.v === 1 ? old : { v: 1, g: null, skills: {}, own: [], runs: 0, best: null };
  // The app may ask for a week that leans towards one concept. A run already under way is kept and leans too.
  const focus = app.task?.mode === 'learn' && T.covers(app.task.concepts?.[0]) ? app.task.concepts[0] : '';
  if (S.g) { if (S.g.phase === 'end') S.g = null; else S.g.focus = focus; }
  let note = '', quietUntil = 0;
  const save = () => app.save(S);
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const pickLine = (a, n) => a[n % a.length];
  const MORNING = [
    'Toggle has packed three lunches. The trip takes an hour.',
    'Captain Sprocket says the leak is "mostly decorative".',
    'Fennimore waves from a much nicer boat.',
    'Toggle has named the leak Gerald.',
    'Quillan has drawn you a chart. It is of a different sea.',
    'Dot will bet you two buns on the weather. Dot will pay up.',
    'Toggle hiccuped a spark and singed the sail. Only a bit.',
    'Fennimore has polished the waistcoat buttons. This means business.',
    'Gerald the leak is having a quiet day.',
    'Toggle has packed four lunches. One is for Fennimore, probably.'
  ];

  function hud() {
    const g = S.g, now = g && (g.phase === 'ask' ? g.was : { me: T.saved(g), rival: g.rival });
    document.body.className = g ? g.phase : 'start';
    $('#hud').innerHTML = '<h1>The Driftmarket Run</h1>' + (g ? `<span>Day <b>${g.day}</b> of ${T.DAYS}</span><span>Purse <b class="num" id="purse">${T.fmt(g.cash)}</b></span><span>You’ve made <b class="num">${T.num(now.me)}</b></span><span>Fennimore <b class="num">${T.num(now.rival)}</b></span>` : '');
  }
  function scene(o) {
    const g = S.g;
    $('#scene').innerHTML = ART.scene({ own: g ? g.own : [], ...o });
    fit(o.at);
  }
  // Frames the picture so the boat (and the raft) stay in view in any shape of window.
  let framed = '';
  function fit(at = framed) {
    framed = at;
    const box = $('#scene'), a = box.clientWidth / box.clientHeight, w = Math.min(1500, Math.max(at === 'raft' ? 800 : 620, 330 * a)), h = w / a;
    const x = Math.max(0, Math.min(1500 - w, (at === 'raft' ? 820 : 765) - w / 2));
    $('#scene > svg').setAttribute('viewBox', `${x} ${330 - h} ${w} ${h}`);
  }
  addEventListener('resize', () => fit());

  function start() {
    scene({ at: 'home', mood: 'happy', cargo: ['jam', 'glass'] });
    $('#board').innerHTML = `<div class="panel"><h2>Out-trade Fennimore Gilt</h2>
      <p>Every night the Driftmarket ties up at three islands. Buy cargo at home, choose a raft, and sail there before the fog does. You have five days to make more than Fennimore does.</p>
      <p>Read the prices before you load. A raft that pays well is no use at the bottom of the sea.${S.best ? ` Your best run so far made <b>${T.fmt(S.best)}</b>.` : ''}</p>
      <p><small>Market money stays at the market. Your hoard is safe at home.</small></p><button class="btn" data-act="new">Push off</button></div>`;
  }

  function plan() {
    const g = S.g;
    scene({ at: 'home', cargo: T.lines(g).map(l => l.id), mood: 'calm' });
    const raft = m => `<th scope="col"><button class="raft" data-act="to" data-v="${m.id}" aria-pressed="${g.to === m.id}"><strong>${W.islands[m.island].name}</strong>
      ${['calm', 'choppy', 'squall'].map((k, i) => `<span>${W.sea[k]} <b>${m.sea[i]}%</b></span>`).join('')}<i>${m.sea.map(x => `<u style="width:${x}%"></u>`).join('')}</i></button></th>`;
    $('#board').innerHTML = `<table><thead><tr><th scope="col">Cargo</th><th scope="col">Costs<br>here</th>${g.markets.map(raft).join('')}<th scope="col" style="text-align:right">Load</th></tr></thead><tbody>` +
      g.stock.map(s => `<tr><th scope="row">${ART.good(s.id)}${W.goods[s.id].short}</th><td class="num"><b>${T.num(s.cost)}</b><br><small>${T.kg(T.GOODS[s.id].g)}</small></td>` +
        g.markets.map(m => `<td class="num${m.id === g.to ? ' on' : ''}">pays <b>${T.num(m.offers[s.id].pay)}</b><br><small>up to ${m.offers[s.id].wants}</small></td>`).join('') +
        `<td><div class="step"><button data-act="less" data-v="${s.id}" aria-label="One less">−</button><input type="text" inputmode="none" maxlength="3" id="n-${s.id}" value="${g.load[s.id] || 0}" aria-label="How many: ${W.goods[s.id].short}"><button data-act="more" data-v="${s.id}" aria-label="One more">+</button></div></td></tr>`).join('') +
      `</tbody></table><div class="row"><p id="msg">${g.gift ? `Keeper Ottoline lends you ${T.fmt(g.gift)} so you can keep trading. ` : ''}${g.newHold ? 'Captain Sprocket has fitted a second hold. It mostly does not leak. ' : ''}${pickLine(MORNING, (S.runs || 0) * T.DAYS + g.day - 1)}<br><small>Prices are in glims. The hold takes ${T.kg(T.limit(g))} and ${g.holds === 1 ? 'one kind' : 'two kinds'} of cargo. Choppy water loses 1 thing in 10. A squall loses 1 in ${g.own.includes('tarp') ? 8 : 4}.</small></p><button class="btn" data-act="sail">Load and pay</button></div>`;
  }

  function seaNews(t) {
    const lost = t.cargo.filter(c => c.lost).map(c => T.things(c.id, c.lost)).join(' and ');
    if (t.sea === 'calm') return 'Calm sea all the way.';
    return (t.sea === 'squall' ? 'A squall hits. ' : 'Choppy water. ') + (lost ? `You lose ${lost} over the side.` : 'You hang on to everything.');
  }
  const PAD = `<div id="pad">${['7', '8', '9', '4', '5', '6', '1', '2', '3', '.', '0', '⌫'].map(k => `<button type="button" data-act="key" data-v="${k}" aria-label="${k === '⌫' ? 'Delete' : k === '.' ? 'Point' : k}">${k}</button>`).join('')}<button type="button" data-act="key" data-v="−" class="neg">− below zero</button></div>`;
  function ask() {
    const g = S.g, q = g.q, t = g.trip, ids = t.cargo.map(c => c.id);
    const where = { cost: { at: 'home' }, event: { at: 'sea', sea: t.sea }, books: { at: 'raft', sea: t.sea, island: t.island, stock: ['jam', 'rope'] }, deal: { at: 'raft', island: t.island, stock: ['glass', 'lantern'] } }[g.step];
    scene({ ...where, cargo: g.step === 'deal' ? [] : ids, mood: q.done ? (q.shown ? 'oops' : 'happy') : q.tries ? 'oops' : 'calm', rival: g.step === 'deal' ? 'happy' : 'calm' });
    const lead = { cost: '', event: seaNews(t), books: g.queue.length ? seaNews(t) : `You tie up at ${W.islands[t.island].name}.`, deal: 'The lamps are lit and the rafts are packing up.' }[g.step];
    let back = '';
    if (q.done) {
      const deal = g.step === 'deal', canBuy = deal && g.cash >= q.price;
      back = (q.shown ? '<p>A tricky one. Toggle works it out on the slate with you:</p>' : `<p><span class="good">Right.</span>${q.first ? 'One glim for the tip jar.' : 'Fifty sparks for the tip jar.'}</p>`) +
        (q.shown || !q.first || q.hinted ? `<ol class="num">${q.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : '') +
        (q.up ? '<p>That is three good ones. Expect Fennimore to try something trickier.</p>'.replace('three', q.up === 3 ? 'three' : 'two') : '') +
        (deal ? `<p>${W.upgrades[q.upgrade].does}${canBuy ? ' It stays on the boat for good.' : ` It costs ${T.fmt(q.price)} and you have ${T.fmt(g.cash)}, so it will have to wait.`}</p>` : '') +
        (canBuy ? `<button class="btn" id="go" data-act="buy">Buy it for ${T.fmt(q.price)}</button> <button class="btn quiet" data-act="next">Not tonight</button>` : `<button class="btn" id="go" data-act="next">Carry on</button>`);
    } else back = `<p>${esc(note)}</p>`;
    $('#board').innerHTML = `<div class="panel${q.done ? '' : ' work'}"><div>${lead ? `<p class="say">${lead}</p>` : ''}<p class="ask">${esc(q.text)}</p>` +
      (q.done ? '' : `<form id="form" autocomplete="off"><input type="text" inputmode="none" id="answer" aria-label="Your answer"><label for="answer">${esc(q.unit)}</label><button class="btn">Check</button><button class="btn quiet" type="button" data-act="hint">Hint</button></form>`) + `<div id="back">${back}</div></div>${q.done ? '' : PAD}</div>`;
    const f = $('#go') || $('#answer');
    if (f) f.focus({ preventScroll: true });
  }

  function advice(g) {
    const t = g.trip, m = g.markets.find(x => x.id === t.to), left = t.cargo.filter(c => c.n - c.lost > c.sold), short = t.cargo.filter(c => c.sold === c.wants);
    if (left.length) return `This raft only buys so many. ${cap(left.map(c => T.things(c.id, c.n - c.lost - c.sold)).join(' and '))} went to the gulls. Check "up to" before you load.`;
    if (t.sea === 'squall') return `There was a ${m.sea[2]}% chance of a squall on that route. Was the price worth it?`;
    if (short.length) return 'You sold every last thing the raft would take. Fennimore pretends not to notice.';
    return 'Everything sold, and the raft wanted more. Is there room in the hold, or money in the purse, for a bigger load?';
  }
  function race(g) {
    const me = T.saved(g), top = Math.max(me, g.rival, 1), bar = (n, v, c) => `<span>${n}</span><u class="${c}" style="width:${Math.max(0, v) / top * 100}%"></u><b class="num">${T.fmt(v)}</b>`;
    return `<div class="race">${bar('You', me, 'me')}${bar('Fennimore', g.rival, '')}</div>`;
  }
  function result() {
    const g = S.g, t = g.trip;
    scene({ at: 'raft', island: t.island, sea: 'calm', cargo: [], stock: t.cargo.map(c => c.id), mood: t.profit > 0 ? 'happy' : 'oops', rival: t.profit > 3000 ? 'oops' : 'calm' });
    $('#board').innerHTML = `<div class="panel"><h2>Day ${g.day} at ${W.islands[t.island].name}</h2><dl class="sums num"><div><dt>You took</dt><dd>${T.fmt(t.takings)}</dd></div><div><dt>You spent</dt><dd>${T.fmt(t.spent)}</dd></div><div><dt>${t.profit < 0 ? 'Loss' : 'Profit'}</dt><dd>${T.fmt(Math.abs(t.profit))}</dd></div><div><dt>In your purse</dt><dd>${T.fmt(g.cash)}</dd></div></dl>
      <p>${advice(g)}</p>${race(g)}<button class="btn" id="go" data-act="day">${g.day < T.DAYS ? 'Sleep, then sail again' : 'Count the final purse'}</button></div>`;
    $('#go').focus({ preventScroll: true });
  }
  function end() {
    const g = S.g, me = T.saved(g), n = T.GOALS.filter(x => me >= x).length, won = me > g.rival;
    scene({ at: 'raft', island: g.trip.island, cargo: [], stock: ['lantern', 'glass'], mood: won ? 'happy' : 'calm', rival: won ? 'oops' : 'happy' });
    const weak = Object.entries(S.skills).filter(([k, s]) => T.CONCEPTS[k] && s.n >= 3 && s.right / s.n < .6).sort((a, b) => a[1].right / a[1].n - b[1].right / b[1].n)[0];
    $('#board').innerHTML = `<div class="panel"><h2>${won ? 'You out-traded Fennimore Gilt' : me === g.rival ? 'A dead heat' : 'Fennimore wins this one'}</h2>${race(g)}
      <p>${n ? `Your profit buys the Long Lamp ${W.goals[n - 1]}.` : 'Not enough for the Long Lamp yet, but Keeper Ottoline says the first wick is always the hardest.'} ${n < W.goals.length ? `Make ${T.fmt(T.GOALS[n])} and it gets ${W.goals[n]}.` : 'Keeper Ottoline stays awake for an entire sentence to thank you.'}</p>
      <p>${won ? 'Fennimore shakes your claw and asks, very casually, how you did it.' : 'Fennimore offers you a bun and a rematch.'}${weak ? ` The one to practise next: <b>${T.CONCEPTS[weak[0]].toLowerCase()}</b>.` : ''}</p>
      <button class="btn" id="go" data-act="again">Sail again</button></div>`;
    $('#go').focus({ preventScroll: true });
  }
  function draw() {
    hud();
    const g = S.g;
    !g ? start() : ({ plan, ask, result, end })[g.phase]();
    fit();
    document.scrollingElement.scrollTop = 0;
  }

  // Reads typed amounts into the load without redrawing, so the cursor stays put.
  function readLoad() {
    for (const s of S.g.stock) {
      const v = $('#n-' + s.id).value.trim();
      S.g.load[s.id] = v === '' ? 0 : /^\d{1,3}$/.test(v) ? Number(v) : NaN;
    }
  }
  function tell(text) { const m = $('#msg'); m.textContent = text; m.className = 'warn'; }

  const ACT = {
    new: () => { S.g = T.newGame(S.skills, app.mastery, S.own, focus); },
    to: v => { readLoad(); S.g.to = v; },
    key: v => {
      const a = $('#answer');
      a.value = v === '⌫' ? a.value.slice(0, -1) : v === '−' ? (a.value.startsWith('−') ? a.value.slice(1) : '−' + a.value) : a.value.length < 9 ? a.value + v : a.value;
      return 'stay';
    },
    less: v => { readLoad(); S.g.load[v] = Math.max(0, (S.g.load[v] || 0) - 1); $('#n-' + v).value = S.g.load[v]; return 'stay'; },
    more: v => { readLoad(); if (S.g.holds === 1) for (const s of S.g.stock) if (s.id !== v) { S.g.load[s.id] = 0; $('#n-' + s.id).value = 0; } S.g.load[v] = Math.min(999, (S.g.load[v] || 0) + 1); $('#n-' + v).value = S.g.load[v]; return 'stay'; },
    sail: () => {
      readLoad();
      if (S.g.stock.some(s => Number.isNaN(S.g.load[s.id]))) { tell('Type whole numbers for your load.'); return 'stay'; }
      const p = T.problem(S.g);
      if (p) { tell(p); return 'stay'; }
      T.sail(S.g); T.nextQuestion(S.g, S.skills, app.mastery); note = '';
    },
    hint: () => { S.g.q.hinted = true; note = S.g.q.hint; $('#back').innerHTML = `<p>${esc(note)}</p>`; $('#answer').focus(); save(); return 'stay'; },
    next: () => { T.nextQuestion(S.g, S.skills, app.mastery); note = ''; },
    buy: () => { T.buy(S.g); T.nextQuestion(S.g, S.skills, app.mastery); note = ''; },
    day: () => {
      T.nextDay(S.g, S.skills, app.mastery);
      if (S.g.phase !== 'end') return;
      const me = T.saved(S.g);
      S.best = Math.max(S.best || 0, me); S.own = S.g.own; S.runs = (S.runs || 0) + 1;
      app.finish({ summary: `Made ${T.fmt(me)} in five days. Fennimore made ${T.fmt(S.g.rival)}.` });
    },
    again: () => { S.g = null; }
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b || Date.now() < quietUntil) return;
    if (ACT[b.dataset.act](b.dataset.v) !== 'stay') draw();
    save();
    if (b.dataset.act === 'to') $(`[data-act=to][data-v=${b.dataset.v}]`).focus({ preventScroll: true });
  });
  // Holding + or − keeps counting
  let held = 0;
  const letGo = () => { clearInterval(held); clearTimeout(held); held = 0; };
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest('[data-act=more], [data-act=less]');
    if (b) held = setTimeout(() => { held = setInterval(() => ACT[b.dataset.act](b.dataset.v), 90); }, 450);
  });
  for (const x of ['pointerup', 'pointercancel', 'blur']) addEventListener(x, letGo);
  document.addEventListener('contextmenu', e => { if (e.target.closest('.step')) e.preventDefault(); });
  document.addEventListener('focusin', e => { if (/^n-/.test(e.target.id)) e.target.select(); });
  document.addEventListener('submit', e => {
    e.preventDefault();
    const g = S.g, q = g.q, before = q.tries, typed = $('#answer').value, r = T.mark(q, typed);
    if (!before && q.tries) { // the first real try is the one that counts
      app.answer({ concept: q.label, correct: q.first, hint: !!q.hinted, ...T.report(q, typed) });
      if (T.learn(S.skills, q.concept, q.first && !q.hinted) > 0) q.up = q.concept === 'multiply' ? 3 : 2;
    }
    note = r.say || '';
    if (q.done) { T.settle(g); quietUntil = Date.now() + 350; } // so a held Enter key does not skip the feedback
    save(); draw();
    if (!q.done) { const a = $('#answer'); a.value = typed; a.select(); }
  });
  draw();
})();
