/* Goals and prizes. Every prize is chosen beforehand and shown before she starts: nothing is left to chance,
   a wrong answer never costs anything, and a prize she misses is kept for her next go at that lantern.
   S.bag = { wear, stickers, friends, buddy, worn, quests, big, bigPrize, goal, free, kept, show, pages } */
const TRAIL = [0, 1, 3, 6, 9, 12, 16, 20, 24, 28, 33, 38, 43, 49, 55]; // quests finished when each friend arrives
const BIG = 8; // a legendary prize for every eighth lantern
const litCount = () => CONCEPTS.filter((c) => stateOf(c.id) === 'lit').length;
const doneCount = () => Object.values(S.parts).reduce((n, p) => n + (p.done || 0), 0);

function bag() {
  if (S.bag) return S.bag;
  const b = S.bag = { wear: [], stickers: [], friends: ['toggle'], buddy: 'toggle', worn: {}, quests: 0, big: Math.floor(litCount() / BIG) * BIG, kept: {}, show: [], pages: [[], [], []] };
  // She was playing before there were prizes, so she gets some for what she has already done.
  const done = doneCount(), lit = litCount();
  if (done || lit) {
    b.quests = Math.min(Math.max(done, 1), 6);
    for (let i = 1; TRAIL[i] <= b.quests; i++) give({ k: 'friend', id: FRIENDS[i].id });
    for (let i = 0; i < Math.min(2 + lit, 6); i++) give(pickPrize(i > 2 ? 1 : 0, i % 2 ? 'sticker' : 'wear'));
    b.gift = true; save();
  }
  return b;
}

const has = (p) => p.k === 'wear' ? bag().wear.includes(p.id) : p.k === 'sticker' ? bag().stickers.includes(p.id) : p.k === 'friend' ? bag().friends.includes(p.id) : false;
const prizeInfo = (p) => p.k === 'glims' ? { name: `${p.n} glims`, t: 0 } : p.k === 'wear' ? wearable(p.id) : p.k === 'sticker' ? stickerOf(p.id) : friend(p.id);
const prizeArt = (p, wear) => p.k === 'glims' ? '<svg class="glimpic" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="24" fill="#f6b93b"/><circle cx="30" cy="30" r="15" fill="#d99a1f"/></svg>' : p.k === 'wear' ? wearSVG(p.id) : p.k === 'sticker' ? stickerSVG(p.id) : friendSVG(p.id, { mood: 'happy', wear });
const rareTag = (t) => `<span class="rare" style="background:${RARITY[t].color}">${RARITY[t].name}</span>`;
// The next prize of a rarity that she does not have and that is not already promised. If one rarity has run out, try its neighbours.
function pickPrize(t, k, avoid = []) {
  const b = bag(), held = new Set([...avoid, ...Object.values(b.kept || {}).flatMap((g) => g.main), ...(b.goal?.main || []), b.goal?.first, b.bigPrize].filter(Boolean).map((p) => p.k + p.id));
  const free = ALL[k].filter((id) => !has({ k, id }) && !held.has(k + id));
  for (const q of [t, t - 1, t + 1, t - 2, t + 2, t - 3, t + 3, t - 4, t + 4]) {
    const all = free.filter((id) => (k === 'wear' ? wearable(id) : stickerOf(id)).t === q), plain = all.filter((id) => !id.includes('~')), from = plain.length ? plain : all;
    if (from.length) return { k, id: from[(b.quests * 5 + b.wear.length) % from.length] };
  }
  return { k: 'glims', n: 25 };
}
function give(p) {
  const b = bag();
  if (p.k === 'glims') S.glims += p.n;
  else { if (has(p)) return p.k !== 'friend' && give(pickPrize(prizeInfo(p).t, p.k)); b[p.k === 'wear' ? 'wear' : p.k === 'sticker' ? 'stickers' : 'friends'].push(p.id); }
  b.show.push(p);
}
function bigPrize() { const b = bag(); if (!b.bigPrize || has(b.bigPrize)) b.bigPrize = pickPrize(4, b.big / BIG % 2 ? 'sticker' : 'wear'); return b.bigPrize; }
const nextFriend = () => { const b = bag(), i = TRAIL.findIndex((n, j) => j && !b.friends.includes(FRIENDS[j].id)); return i < 0 ? null : { id: FRIENDS[i].id, left: Math.max(1, TRAIL[i] - b.quests) }; };

/* ---------- the goal for a step ----------
   main: two prizes of the same rarity to choose between. first: a prize just for finishing. Rarity follows how hard the
   topic is for her now: below her level, at it, or above it, with one more for the hardest topics. Lighting a lantern beats a lesson. */
function goalFor(part, guided) {
  const b = bag(), L = S.loop, n = guided ? nextStep() : null, onTrack = L.stage === 'learn' && !['check', 'story'].includes(part.kind) && (part.concepts || []).includes(L.concept);
  const type = guided && n.part === part && n.task ? n.task.mode : onTrack ? 'learn' : 'free';
  if (type === 'free') {
    const key = 'f' + part.id; if (b.free?.key === key) return b.free;
    return b.free = { key, type, part: part.id, main: [S.parts[part.id]?.done ? { k: 'glims', n: 10 } : pickPrize(0, 'sticker')], pick: 0 };
  }
  const key = type === 'learn' ? `l${L.n}.${L.concept}` : L.task.id; if (b.goal?.key === key) return b.goal;
  const c = type === 'check' ? null : byId(L.concept), rel = c ? Math.sign(c.year - workYear()) : -1; b.goal = null;
  const two = (t) => { const a = pickPrize(t, 'wear'); return [a, pickPrize(t, 'sticker', [a])]; };
  const g = { key, type, concept: c?.id, part: part.id, pick: 0 };
  if (type === 'recheck') {
    const kept = b.kept[c.id], t = Math.min(3, rel + 1 + (c.year > 6)); g.t = t; delete b.kept[c.id];
    if (kept) Object.assign(g, { main: kept.main.map((p) => has(p) ? pickPrize(t, p.k === 'sticker' ? 'sticker' : 'wear') : p), pick: kept.pick, again: true }); else g.main = two(t);
    g.first = pickPrize(0, 'sticker', g.main);
  } else g.main = two(Math.max(0, rel));
  b.goal = g; save(); return g;
}
// The harder version: only for a recheck that has not begun, once a few lanterns are lit.
const canBrave = (g) => g.type === 'recheck' && !g.again && g.t < 3 && litCount() >= 3 && S.parts[g.part]?.task !== S.loop.task?.id;
function setBrave(g, on) {
  if (!!g.brave === on) return; const t = g.t + (on ? 1 : 0); g.brave = on; g.spare ||= {}; g.spare[on ? 0 : 1] = g.main;
  if (!g.spare[on ? 1 : 0]) { const a = pickPrize(t, 'wear', g.main); g.spare[on ? 1 : 0] = [a, pickPrize(t, 'sticker', [a, ...g.main])]; }
  g.main = g.spare[on ? 1 : 0]; S.loop.task.levels = on ? ['core', 'core', 'stretch'] : ['easy', 'core', 'core']; save();
}
// Called once when the step ends. The prizes are saved before they are shown.
// Everything counts towards the next friend, except doing the same lesson again.
const counts = (g) => g.type !== 'free' || g.main[0].k !== 'glims' || ['game', 'story'].includes(PARTS.find((p) => p.id === g.part)?.kind);
function award(g) {
  const b = bag(); if (!g || g.paid) return; g.paid = true;
  const won = g.type !== 'recheck' || stateOf(g.concept) === 'lit';
  if (g.first) give(g.first);
  if (won) give(g.main[g.pick] || g.main[0]); else { b.kept[g.concept] = { main: g.main, pick: g.pick }; b.show.push({ k: 'kept', p: g.main[g.pick] }); }
  if (b.goal === g) b.goal = null; if (b.free === g) b.free = null;
  if (counts(g)) b.quests++;
  for (let i = 1; i < TRAIL.length; i++) if (TRAIL[i] <= b.quests && !b.friends.includes(FRIENDS[i].id)) give({ k: 'friend', id: FRIENDS[i].id });
  while (litCount() >= b.big + BIG) { const p = bigPrize(); b.big += BIG; b.bigPrize = null; give(p); }
  if (S.chapters >= 5 && !b.friends.includes('mizzle')) give({ k: 'friend', id: 'mizzle' });
  save();
}

/* ---------- the goal, before each level ---------- */
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
function aim(part, g) {
  const L = S.loop, label = g.concept ? byId(g.concept).label : '';
  if (g.type === 'check') return [`Answer ${plural(L.task.questions, 'question')}`, 'Right or wrong, you get the prize for finishing.'];
  if (g.type === 'recheck' && part.kind === 'game') return [`Light “${label}”`, `Play ${part.title}. Three goes, and two good ones light it.${g.again ? ' Your prize is still here.' : ''}`];
  if (g.type === 'recheck') return [`Light “${label}”`, g.again ? 'Three new questions. Get two right and it lights. Your prize is still here.' : 'Three questions. Get two right and it lights.'];
  if (g.type === 'learn') return part.kind === 'game' ? [`Play ${part.title}`, `Finish a game, or answer five questions about “${label}”.`] : [`Finish ${part.title}`, `It is all about “${label}”.`];
  if (part.kind === 'story') return [part.title, 'Get to the end of the chapter and the prize is yours.'];
  return [part.kind === 'game' ? `Play ${part.title}` : `Finish ${part.title}`, 'Get to the end and the prize is yours.'];
}
function showGoal(id, guided) {
  const part = PARTS.find((p) => p.id === id); if (!part) return;
  const g = goalFor(part, guided), layer = $('#layer'), b = bag(), [title, sub] = aim(part, g), nf = nextFriend(), big = bigPrize(), toBig = b.big + BIG - litCount();
  const opt = (p, i) => { const x = prizeInfo(p); return `<button class="prize" data-pick="${i}" aria-pressed="${i === g.pick}">${prizeArt(p)}<b>${esc(x.name)}</b>${p.k === 'glims' ? '' : rareTag(x.t)}</button>`; };
  const draw = () => {
    layer.innerHTML = `<div class="goal" role="dialog" aria-label="Your goal"><div class="sheet"><div class="aim">${friendSVG(b.buddy, { mood: 'happy', wear: b.worn[b.buddy] })}<div><h1>${esc(title)}</h1><p>${esc(sub)}</p></div></div>
      ${canBrave(g) || g.brave ? `<div class="brave" role="group" aria-label="How hard"><button data-brave="0" aria-pressed="${!g.brave}">Usual questions</button><button data-brave="1" aria-pressed="${!!g.brave}">Trickier questions, rarer prize</button></div>` : ''}
      <h2>${g.type === 'recheck' ? 'When it lights, you get' : 'You get'}${g.main.length > 1 ? ' one of these. Pick!' : ''}</h2><div class="prizes">${g.main.map(opt).join('')}</div>
      ${g.first ? `<p class="also">${prizeArt(g.first)}<span>${esc(prizeInfo(g.first).name)}, just for finishing.</span></p>` : ''}
      ${S.mine ? `<p class="also">${S.mine.stage === 'egg' ? eggSVG(S.mine.look) : mineSVG({ mood: 'happy' })}<span>${esc(S.mine.stage === 'egg' ? `Every right answer warms ${S.mine.name}’s egg.` : `Every right answer is a snack for ${S.mine.name}, and finishing is a flying lesson.${nextTrick() ? ` ${nextTrick()[0] - S.mine.lessons === 1 ? 'This one teaches' : `${nextTrick()[0] - S.mine.lessons} more teach`} ${nextTrick()[1]}.` : ''}`)}</span></p>` : ''}
      <div class="ahead">${nf && counts(g) ? `<p>${friendSVG(nf.id, { mood: 'calm' })}<span>${nf.left === 1 ? `<b>${esc(friend(nf.id).name)}</b> moves in after this one` : `${nf.left} goals until <b>${esc(friend(nf.id).name)}</b> moves in`}</span></p>` : ''}${big.k !== 'glims' ? `<p>${prizeArt(big)}<span>${plural(toBig, 'more lantern')} to light for <b>${esc(prizeInfo(big).name)}</b> ${rareTag(4)}</span></p>` : ''}</div>
      <div class="row"><button class="btn quiet" data-no>Not now</button><button class="btn" data-start>Let’s go</button></div></div></div>`;
    layer.querySelectorAll('[data-pick]').forEach((x) => x.onclick = () => { g.pick = +x.dataset.pick; save(); draw(); });
    layer.querySelectorAll('[data-brave]').forEach((x) => x.onclick = () => { setBrave(g, x.dataset.brave === '1'); draw(); });
    $('[data-no]').onclick = () => { layer.innerHTML = ''; }; $('[data-start]').onclick = () => { layer.innerHTML = ''; showPart(id, guided); };
  };
  draw(); $('[data-start]').focus({ preventScroll: true });
}

/* ---------- the prizes, afterwards ---------- */
function showPrizes(done) {
  const b = bag(), layer = $('#layer'), gift = b.gift, total = b.show.length; let n = 0;
  const next = () => { b.show.shift(); if (!b.show.length) delete b.gift; save(); if (b.show.length) { n++; draw(); } else { layer.innerHTML = ''; done?.(); } };
  const draw = () => {
    const p = b.show[0], last = b.show.length === 1; let head, art, sub = '', act = '';
    if (p.k === 'kept') { const x = prizeInfo(p.p); head = 'Safe on the shelf'; art = prizeArt(p.p); sub = `${x.name} is being kept for you. That lantern gets another go soon.`; }
    else {
      const x = prizeInfo(p); head = x.name; art = prizeArt(p, b.worn[p.id]);
      if (p.k === 'friend') { sub = x.bio; act = `<button class="btn quiet" data-act="buddy">Take ${esc(x.name.split(' ')[0] === 'Captain' || x.name.split(' ')[0] === 'Keeper' ? x.name : x.name.split(' ')[0])} along</button>`; }
      if (p.k === 'wear') act = '<button class="btn quiet" data-act="wear">Put it on</button>';
      if (p.k === 'sticker') act = '<button class="btn quiet" data-act="stick">Stick it in the book</button>';
    }
    layer.innerHTML = `<div class="goal won" role="dialog" aria-label="Your prize"><div class="sheet">${gift && !n ? '<p class="why">Prizes have come to Skerrivane, and these are for the lanterns you have looked after already.</p>' : ''}<div class="big ${p.k}">${art}</div><h1>${esc(head)}</h1>${p.k === 'kept' || p.k === 'glims' ? '' : p.k === 'friend' ? '<span class="rare" style="background:#7fc46a">New friend</span>' : rareTag(prizeInfo(p).t)}${sub ? `<p>${esc(sub)}</p>` : ''}
      <div class="row">${act}<button class="btn" data-next>${last ? 'Back to the map' : `Next (${n + 1} of ${total})`}</button></div></div></div>`;
    $('[data-next]').onclick = next; $('[data-next]').focus({ preventScroll: true });
    const a = $('[data-act]'); if (a) a.onclick = () => {
      if (a.dataset.act === 'buddy') { b.buddy = p.id; save(); next(); }
      else if (a.dataset.act === 'wear') { const x = wearable(p.id); (b.worn[b.buddy] ||= {})[x.slot] = p.id; save(); $('.big').className = 'big friend'; $('.big').innerHTML = friendSVG(b.buddy, { mood: 'happy', wear: b.worn[b.buddy] }); a.remove(); }
      else { addSticker(p.id); a.textContent = 'It’s in the book'; a.disabled = true; }
    };
  };
  draw();
}
