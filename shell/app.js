'use strict';
const $ = (s, r = document) => r.querySelector(s);
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const STRANDS = ['number', 'algebra', 'measurement', 'geometry', 'statistics', 'probability'];
const HOST = { number: 'toggle', algebra: 'marguerite', measurement: 'sprocket', geometry: 'quillan', statistics: 'ottoline', probability: 'dot' };
const WHO = { toggle: 'Toggle', ottoline: 'Keeper Ottoline', sprocket: 'Captain Sprocket', quillan: 'Quillan', marguerite: 'Marguerite Twine', dot: 'Dot', fennimore: 'Fennimore Gilt', mizzle: 'Mizzle' };
const ABOUT = {
  number: 'Island of the Hearthkin, who bake, forge, and argue about halves.',
  algebra: 'Island of the Knotters, who weave patterns and can tell you what comes next.',
  measurement: 'Island of the Tidewrights, who build boats. Some of them float.',
  geometry: 'Island of the Kitefolk, who draw maps from very high up.',
  statistics: 'Island of the Mossbacks, who count every bean and draw graphs of them.',
  probability: 'Island of the Lanternlings, who will bet you that they won’t bet you.'
};
const LIT = .8, SECURE = .6, KIND = { check: 'Inspection', lesson: 'Lesson', game: 'Game', story: 'Story' };

/* ---------- saved game ---------- */
const fresh = () => ({ v: 2, name: '', glims: 0, owned: [], chapters: 0, concepts: {}, parts: {}, days: [], daily: {}, log: [], queue: [], loop: { stage: 'check', n: 0 } });
let S = fresh(), CONCEPTS = [], PARTS = [], open = null;
const save = () => STORE.save(S);
// The Mac and the iPad share one saved game. If the other one has moved on, take its copy.
STORE.onChange = (state) => {
  S = Object.assign(fresh(), state);
  if (screen === 'part') { showMap(); toast('Picked up from your other screen'); } else if (screen === 'map' && !$('#layer').innerHTML) showMap();
};

const rec = (id) => S.concepts[id];
const stateOf = (id) => { const r = rec(id); return !r ? 'unseen' : r.m >= LIT ? 'lit' : 'flicker'; };
const inStrand = (k) => CONCEPTS.filter((c) => c.strand === k);
const litShare = () => CONCEPTS.length ? CONCEPTS.filter((c) => stateOf(c.id) === 'lit').length / CONCEPTS.length : 0;
const partsFor = (k) => PARTS.filter((p) => !['check', 'story'].includes(p.kind) && (p.strand === k || (p.concepts || []).some((id) => CONCEPTS.find((c) => c.id === id)?.strand === k)));

function touch(id) {
  if (!CONCEPTS.some((c) => c.id === id)) { console.warn('unknown concept', id); return null; }
  return S.concepts[id] ||= { m: 0, n: 0, ok: 0, last: 0 };
}
function answered({ concept, correct, hint, question, given, expected, slip }) {
  const r = touch(concept); if (!r) return;
  r.n++; if (correct) { r.ok++; S.glims += hint ? 1 : 2; mineAnswer(concept); } r.last = Date.now();
  const t = (v, n) => v == null ? undefined : String(v).slice(0, n);
  S.log.push({ t: r.last, c: concept, p: open?.id, ok: correct ? 1 : 0, h: hint ? 1 : undefined, q: t(question, 400), g: t(given, 80), e: t(expected, 80), s: correct ? undefined : t(slip, 90) });
  if (S.log.length > 1500) S.log.splice(0, S.log.length - 1500);
  const d = today(); d.q++; if (correct) d.ok++; d.ms += Math.min(r.last - (d.at || r.last - 3e4), 18e4); d.at = r.last;
  if (open?.kind === 'check' || task?.mode === 'recheck') { mark(); return save(); } // a check sets understanding once, when it finishes
  const score = correct ? (hint ? .6 : 1) : 0, before = stateOf(concept);
  // Practice moves the estimate, but only a recheck can light a lantern.
  r.m = r.seen ? r.m + (score - r.m) * .25 : score * .5; r.seen = 1;
  if (before !== 'lit') r.m = Math.min(r.m, LIT - .01);
  trace(r);
  const L = S.loop; if (L.stage === 'learn' && L.concept === concept) L.answers = (L.answers || 0) + 1;
  mark(); save();
}
function today() { return S.daily[new Date().toLocaleDateString('en-CA')] ||= { q: 0, ok: 0, ms: 0, did: [] }; }
// One point a day on each concept's line.
function trace(r) { const k = new Date().toLocaleDateString('en-CA'), h = r.hist ||= [], v = Math.round(r.m * 100) / 100; if (h.length > 1 && h.at(-1)[0] === k) h.at(-1)[1] = v; else h.push([k, v]); if (h.length > 60) h.shift(); }
function mark() { const d = new Date().toLocaleDateString('en-CA'); if (!S.days.includes(d)) S.days.push(d); }
let playing = null; // the goal she is playing for
function finished(part, result) {
  const p = S.parts[part.id] ||= {};
  p.done = (p.done || 0) + 1; p.last = Date.now(); p.summary = String(result.summary || '').slice(0, 300);
  if (part.kind === 'check' || (task?.mode === 'recheck' && task.id === S.loop.task?.id)) checked(result.results || {});
  else if (S.loop.stage === 'learn' && part.kind !== 'story' && (part.concepts || []).includes(S.loop.concept)) learned(part);
  const d = today(); if (!d.did.includes(part.title)) d.did.push(part.title);
  S.fun = ['game', 'story'].includes(part.kind) ? 0 : (S.fun || 0) + 1; mineFinish();
  S.glims += 10; award(playing); playing = null; mark(); save();
}

/* ---------- small pieces ---------- */
let screen = 'map';
function render(html, name) { screen = name; $('#screen').innerHTML = html; $('#screen').scrollTop = 0; }
function topbar(title = '', back = true, extra = '') {
  return `<div class="top${back ? '' : ' clear'}">${back ? '<button class="btn quiet" data-go="map">Back to the map</button>' : ''}<h3 style="margin:0">${esc(title)}</h3><span class="grow"></span>${extra}<span class="glims num">${S.glims} glims</span></div>`;
}
function toast(text) {
  document.querySelector('.toast')?.remove();
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status');
  t.innerHTML = lanternSVG('lit') + `<span>${esc(text)}</span>`; document.body.append(t); setTimeout(() => t.remove(), 3600);
}
function partCard(p) {
  const d = S.parts[p.id];
  return `<button class="part" data-part="${esc(p.id)}">${dragonSVG(p.host || 'toggle', { mood: 'happy' })}<div><h3>${esc(p.title)}</h3><span>${esc(p.blurb)}</span><small>${KIND[p.kind] || ''}${p.minutes ? `, about ${p.minutes} minutes` : ''}${d?.done ? ', done before' : d?.state ? ', started' : ''}</small></div></button>`;
}

/* ---------- the learning loop: check, learn, recheck ----------
   S.loop = { stage: 'check' | 'learn' | 'recheck', n, task, concept, kind, tries, cycles, answers } */
const byId = (id) => CONCEPTS.find((c) => c.id === id);
const known = (id) => (rec(id)?.m ?? -1) >= SECURE;
const weak = (id) => !!rec(id)?.seen && rec(id).m < SECURE;
const teaches = (id) => PARTS.filter((p) => !['check', 'story'].includes(p.kind) && (p.concepts || []).includes(id));
// A check part may list the concepts it has questions for; without a list it covers them all.
const askable = (id) => { const q = PARTS.find((p) => p.kind === 'check')?.concepts; return !q?.length || q.includes(id); };
const PASS = 2 / 3 - .01, CYCLES = 3;

/* The working level is a school year, never shown to her. It starts at 5, moves up once most of a year is
   known, and drops back if the current one is mostly missed. S.shift is a grown-up's nudge. */
const askYear = (y) => CONCEPTS.filter((c) => c.year === y && askable(c.id));
// Groundwork she has already shown by succeeding at everything it leads to counts as known.
const shown = (c) => known(c.id) || ((c.leads_to || []).length > 0 && c.leads_to.every(known));
function share(y) { const cs = askYear(y); return cs.length ? cs.filter(shown).length / cs.length : 1; }
function workYear() {
  let y = 5; while (y < 7 && share(y) >= .7) y++;
  const seen5 = askYear(5).filter((c) => rec(c.id)?.seen);
  if (y === 5 && askYear(4).length && share(4) < .7 && seen5.length >= 4 && seen5.filter((c) => known(c.id)).length < seen5.length * .4) y = 4;
  return Math.min(7, Math.max(askYear(4).length ? 4 : 5, y + (S.shift || 0)));
}
// After the level changes, drop a next step that is now above it. What she has earned stays, and so does anything a grown-up picked.
function relevel() {
  const L = S.loop, c = byId(L.concept);
  if (!L.picked && (L.stage === 'check' || L.stage === 'free' || (c && c.year > workYear()))) Object.assign(L, { stage: 'check', task: null, tries: 0, cycles: 0 });
}
// Five questions: two gentle ones first, new ground in the middle, one small reach, and a gentle one to end on.
function checkList(size = 5) {
  const W = workYear(), pick = [], has = (c) => pick.some((p) => p.c === c), add = (c, level) => { if (c && !has(c)) pick.push({ c, level }); };
  const fresh = (y) => { // one strand after another, for variety
    const rows = STRANDS.map((k) => CONCEPTS.filter((c) => c.year === y && c.strand === k && !rec(c.id)?.seen && askable(c.id) && !shown(c) && !(c.needs || []).some(weak))), out = [];
    for (let i = 0; rows.some((x) => x.length > i); i++) for (const x of rows) if (x[i]) out.push(x[i]);
    return out;
  };
  let years = [W]; if (!fresh(W).length && !fresh(W - 1).length) years = [W + 1, W + 2, 7].filter((y) => y <= 7 && fresh(y).length).slice(0, 1);
  const main = years.flatMap(fresh), below = [...fresh(W - 1), ...fresh(W - 2)];
  if (!main.length && !below.length) return [];
  const sure = CONCEPTS.filter((c) => known(c.id) && askable(c.id) && c.year <= W).sort((a, b) => rec(a.id).last - rec(b.id).last);
  const easy = () => below.shift() || sure.shift() || main.shift();
  add(easy(), 'easy'); add(easy(), 'easy');
  while (pick.length < size - 2 && (main.length || below.length)) add(main.shift() || below.shift(), 'core');
  if (years[0] === W && W < 7) add(fresh(W + 1).filter((c) => !(c.needs || []).length)[0], 'easy');
  add(easy(), 'easy');
  return pick;
}
function setCheck(list) { setTask('check', list.map((x) => x.c.id), list.length, list.map((x) => x.level)); }
function setTask(mode, concepts, questions, levels = ['easy', 'core', 'core']) { S.loop.n++; return S.loop.task = { id: 't' + S.loop.n, mode, concepts, questions, levels }; }

function focus(id) { Object.assign(S.loop, { stage: 'learn', concept: id, answers: 0, task: null }); }
function chooseFocus() {
  const L = S.loop, resting = (c) => Date.now() - (rec(c.id).stuck || 0) < 3 * 864e5, // tried several ways: leave it alone for three days
    W = workYear(), score = (c) => rec(c.id).m + c.year;
  const dim = CONCEPTS.filter((c) => c.year <= W && rec(c.id)?.seen && askable(c.id) && stateOf(c.id) !== 'lit' && !resting(c) && (teaches(c.id).length || known(c.id)) && !(c.needs || []).some(weak)).sort((a, b) => score(a) - score(b));
  const any = (L.cycles ? dim.find((c) => c.year === W) : null) || dim[0]; // an easy win first, then one at her own level
  L.tries = 0; L.kind = L.kind || 'game'; L.picked = null;
  if (S.queue.length) return startPicked();
  if (any && (L.cycles || 0) < CYCLES) {
    focus(any.id);
    if (known(any.id)) { L.stage = 'recheck'; setTask('recheck', [any.id], 3); } // she got it right already, so no lesson first: an easy lantern to light
  }
  else { L.cycles = 0; const list = checkList(); if (list.length) { L.stage = 'check'; setCheck(list); } else if (any && teaches(any.id).length) focus(any.id); else { L.stage = 'free'; L.task = null; } }
}
// Concepts picked by a grown-up come first, whatever the loop was about to do.
function startPicked() {
  const L = S.loop, id = S.queue[0]; focus(id); L.tries = 0; L.picked = id;
  if (!teaches(id).length) { L.stage = 'recheck'; setTask('recheck', [id], 3); }
}
function dropPicked() { S.queue = S.queue.filter((x) => x !== S.loop.picked); S.loop.picked = null; }
function learned(part) { const L = S.loop; L.kind = part.kind; L.last = part.id;
  if (!askable(L.concept)) { if (L.picked === L.concept) dropPicked(); else L.cycles = (L.cycles || 0) + 1; return chooseFocus(); }
  L.stage = 'recheck'; setTask('recheck', [L.concept], 3); }
function checked(results) {
  const L = S.loop, re = L.task?.mode === 'recheck', c = L.concept;
  for (const [id, v] of Object.entries(results)) {
    const r = touch(id); if (!r || !Number.isFinite(+v)) continue;
    const s = Math.min(1, Math.max(0, +v)), was = stateOf(id); r.seen = 1; r.last = Date.now();
    // One right answer is a good sign, not proof: it counts as secure but does not light the lantern.
    if (re) r.m = s >= PASS ? Math.max(.85, s) : Math.min(r.m, s, .5);
    else r.m = was === 'lit' ? (s >= .5 ? 1 : .55) : s >= .5 ? .7 : .25;
    trace(r);
    if (was !== 'lit' && stateOf(id) === 'lit') { S.glims += 10; toast(byId(id).label + ' is lit'); }
  }
  if (!re) return chooseFocus();
  if (stateOf(c) === 'lit') { delete rec(c).stuck; if (L.picked === c) dropPicked(); L.cycles = (L.cycles || 0) + 1; return chooseFocus(); }
  L.tries = (L.tries || 0) + 1;
  // Not there yet: step back to something it rests on, or teach it another way, then leave it for a while.
  const under = CONCEPTS.filter((x) => ((byId(c).needs || []).includes(x.id) || (x.leads_to || []).includes(c)) && stateOf(x.id) !== 'lit' && askable(x.id) && teaches(x.id).length).sort((a, b) => (rec(a.id)?.m ?? .4) - (rec(b.id)?.m ?? .4))[0];
  if (under && L.tries < 3) focus(under.id);
  else if (L.tries < 2 && teaches(c).length) focus(c);
  else { rec(L.picked || c).stuck = Date.now(); if (L.picked) dropPicked(); L.cycles = CYCLES; chooseFocus(); }
}
function nextStep() {
  const L = S.loop, check = PARTS.find((p) => p.kind === 'check'), busy = check && L.task && L.stage !== 'learn' && S.parts[check.id]?.task === L.task.id;
  S.queue = S.queue.filter((id) => byId(id) && canRepeat(id));
  if (S.queue.length && L.picked !== S.queue[0] && !busy) { startPicked(); save(); }
  const name = S.name ? `, ${S.name}` : '';
  if (check && L.stage === 'check' && !L.task) { const list = checkList(); if (list.length) setCheck(list); else chooseFocus(); save(); }
  if (!check && L.stage !== 'free' && !teaches(L.concept || '').length) return freePick(name);
  if (L.stage === 'check' && check && L.task) {
    const going = S.parts[check.id]?.task === L.task.id;
    return { part: check, task: L.task, mood: 'happy', button: going ? 'Carry on' : 'Start', text: going ? `We are part way round the lanterns${name}. Carry on where we stopped?` : S.parts[check.id]?.done ? `Time for a new round${name}. ${L.task.questions} quick lanterns to look at.` : `First job${name}: a quick lantern inspection. Just ${L.task.questions} questions, and guessing is allowed.` };
  }
  // A game that can do rechecks lights the lantern instead of a quiz, unless she has just learned it in that same game.
  const game = L.stage === 'recheck' && !busy && PARTS.find((p) => p.kind === 'game' && p.rechecks && p.id !== L.last && (p.concepts || []).includes(L.concept));
  if (game) return { part: game, task: L.task, mood: 'happy', button: 'Play', text: `Play ${game.title} and we can light “${byId(L.concept).label}”.` };
  if (L.stage === 'recheck' && check) return { part: check, task: L.task, mood: 'happy', button: 'Light it', text: `I think we can light “${byId(L.concept).label}” now. Three questions to find out.` };
  if (L.stage === 'learn') {
    const ps = teaches(L.concept).sort((a, b) => (a.id === L.last) - (b.id === L.last) || (a.kind === L.kind) - (b.kind === L.kind) || (S.parts[a.id]?.done || 0) - (S.parts[b.id]?.done || 0));
    if (ps[0]) return { part: ps[0], task: { id: 'l' + L.n, mode: 'learn', concepts: [L.concept], questions: 0 }, mood: 'calm', button: ps[0].kind === 'game' ? 'Play' : 'Go there', text: `Let’s get “${byId(L.concept).label}” glowing. ${ps[0].title} is the place for it.` };
  }
  return freePick(name);
}
function freePick(name) {
  const g = PARTS.find((p) => p.kind === 'game') || PARTS.find((p) => p.kind === 'lesson');
  return g ? { part: g, mood: 'happy', button: g.kind === 'game' ? 'Play' : 'Go there', text: `Good work${name}. Fancy a trip to ${g.title}?` } : { mood: 'calm', text: 'Tap any island to look at its lanterns.' };
}

/* ---------- games and story, offered in between ---------- */
const chapters = () => PARTS.filter((p) => p.kind === 'story').sort((a, b) => a.chapter - b.chapter);
const openChapters = () => chapters().filter((p, i, all) => !i || S.parts[all[i - 1].id]?.done);
function funPart(not) {
  const story = openChapters().find((p) => !S.parts[p.id]?.done), done = (p) => S.parts[p.id]?.last || 0;
  const game = PARTS.filter((p) => p.kind === 'game' && p !== not).sort((a, b) => done(a) - done(b))[0];
  return story && story !== not && (!game || done(game) >= Math.max(0, ...chapters().map(done))) ? story : game;
}
// Up to four concepts from a part that suit her now: ones nearly lit or new at her level first, then ones she is sure of, easiest first.
function playTask(p) {
  const L = S.loop; if (L.stage === 'learn' && p.kind !== 'story' && (p.concepts || []).includes(L.concept)) return { id: 'l' + L.n, mode: 'learn', concepts: [L.concept], questions: 0 };
  const W = workYear(), cs = (p.concepts || []).map(byId).filter(Boolean), rank = (c) => (c.year > W ? 10 * (c.year - W) : 0) + (weak(c.id) ? 3 : stateOf(c.id) === 'lit' ? 2 : known(c.id) ? 0 : 1);
  return { id: `p.${p.id}.${S.parts[p.id]?.done || 0}`, mode: 'play', concepts: cs.sort((a, b) => rank(a) - rank(b) || b.year - a.year).slice(0, 4).sort((a, b) => a.year - b.year).map((c) => c.id), questions: 0 };
}

/* ---------- screens ---------- */
function showStart() {
  render(`<div class="start"><div><h1>Skerrivane</h1><p>Six islands, one enormous lamp, and a fog that makes sums go wrong. The dragons could do with some help.</p>
    <form><label for="nm">What should they call you?</label><input id="nm" type="text" maxlength="24" autocomplete="off"><button class="btn">Begin</button></form>${INSTALL.hint ? '<p class="hint"><b>Before you begin:</b> tap Share, then Add to Home Screen, and open Skerrivane from there while still on Wi-Fi. After that it works anywhere.</p>' : ''}</div>${dragonSVG('toggle', { mood: 'happy' })}</div>`, 'start');
  $('form').onsubmit = (e) => { e.preventDefault(); S.name = $('#nm').value.trim(); save(); showMap(); };
  $('#nm').focus();
}
function showMap() {
  // Leaving a game counts as a lesson once she has had a fair go at the concept.
  if (open && !['check', 'story'].includes(open.kind) && S.loop.stage === 'learn' && (S.loop.answers || 0) >= 5) { learned(open); S.fun = 0; mineFinish(); award(playing); save(); }
  playing = null;

  const stats = {}; for (const k of STRANDS) { const c = inStrand(k); stats[k] = { total: c.length, lit: c.filter((x) => stateOf(x.id) === 'lit').length }; }
  const step = nextStep(), B = bag(), fun = funPart(step.part), busy = step.button === 'Carry on', play = fun && fun !== step.part && { part: fun, fun: true, mood: 'happy', button: fun.kind === 'story' ? 'Read on' : 'Play', text: fun.kind === 'story' ? `The story goes on: “${fun.title}”.` : `Fancy a go at ${fun.title}?` };
  const lead = play && !busy && (S.fun ?? 1) >= 1, n = lead ? play : step, or = lead ? step : play, g = n.part && goalFor(n.part, !n.fun); open = null;
  render(mapSVG(stats, litShare(), innerHeight > innerWidth) + topbar('', false, `${S.mine ? `<button class="btn lair" data-go="den">${esc(S.mine.name)}${snackCount() && S.mine.stage !== 'egg' ? ` <span class="badge">${snackCount()}</span>` : ''}</button>` : ''}<button class="btn quiet" data-go="dragons">Dragons</button><button class="btn quiet" data-go="book">Stickers</button><button class="btn quiet" data-go="story">Story</button><button class="btn quiet" data-go="hoard">Hoard</button><button class="btn quiet" data-go="gate">Grown-ups</button>`)
    + `<div class="guide">${friendSVG(B.buddy, { mood: n.mood, wear: B.worn[B.buddy] })}<p>${esc(n.text)}</p>${g ? `<span class="playfor" title="${esc(prizeInfo(g.main[g.pick]).name)}">${prizeArt(g.main[g.pick])}</span>` : ''}${n.part ? `<button class="btn" data-part="${esc(n.part.id)}" ${n.fun ? '' : 'data-guided'}>${n.button}</button>` : ''}${or?.part ? `<button class="btn quiet or" data-part="${esc(or.part.id)}" ${or.fun ? '' : 'data-guided'}>${or.fun ? (or.part.kind === 'story' ? 'Story' : esc(or.part.title)) : or.part.kind === 'check' ? (S.loop.stage === 'recheck' ? 'Light a lantern' : 'Lantern check') : esc(or.part.title)}</button>` : ''}</div>`, 'map');
  const share = litShare(), due = CHAPTERS.findIndex((c, i) => i >= S.chapters && share >= c.at - 1e-9);
  if (due >= 0 && (due === 0 || CONCEPTS.length)) talk(due, () => { S.chapters = due + 1; save(); if (screen === 'map') showMap(); });
  else if (B.show.length) showPrizes(() => { if (screen === 'map') showMap(); });
  else if (!S.mine) findEgg(() => { denSay = ''; showDen(); });
  else if (S.mine.stage === 'egg' && S.mine.warm >= WARM) hatch(() => { denTab = 'snacks'; denSay = ''; showDen(); });
}
function showIsle(k) {
  // Most useful first: games, then lessons for lanterns that need work and are ready for it, then new ones, then finished ones.
  const rank = (p) => p.kind === 'game' ? -1 : Math.min(...(p.concepts || []).map((id) => { const c = byId(id), s = stateOf(id); return s === 'lit' ? 3 : (c?.needs || []).some(weak) ? 2 : s === 'flicker' ? rec(id).m : 1 + ((c?.year || 6) - 5) / 10 + ((c?.needs || []).some((n) => !known(n)) ? .5 : 0); }), 4);
  const cs = inStrand(k), ps = partsFor(k).map((p) => [rank(p), p]).sort((a, b) => a[0] - b[0]).map((x) => x[1]), words = { lit: 'Lit', flicker: 'Flickering, ready to work on', unseen: 'Not inspected yet' };
  render(topbar() + `<div class="scroll"><div class="wrap"><div class="isle-head">${isleSVG(k)}<div><h1>${ISLE_NAMES[k]}</h1><p>${ABOUT[k]}</p></div>${dragonSVG(HOST[k], { flip: true })}</div>
    <div class="cols"><div><h2>Lanterns</h2><ul class="lanterns">${cs.map((c) => { const s = stateOf(c.id); return `<li>${lanternSVG(s)}<div><b>${esc(c.label)}</b><small>${words[s]}</small></div></li>`; }).join('') || '<li>The fog is too thick to see any.</li>'}</ul></div>
    <div><h2>Things to do here</h2>${ps.slice(0, 4).map(partCard).join('')}${ps.length > 4 ? `<details class="more"><summary>Show ${ps.length - 4} more</summary>${ps.slice(4).map(partCard).join('')}</details>` : ''}${ps.length ? '' : '<p>The boats cannot land here yet. New lessons for this island are on their way.</p>'}</div></div></div></div>`, 'isle');
}
function showStory() {
  const all = chapters(), can = openChapters();
  render(topbar('Story') + `<div class="scroll"><div class="wrap">${all.length ? `<h2>Your story</h2>${can.map(partCard).join('')}${can.length < all.length ? '<p>The next chapter opens when you finish this one.</p>' : ''}<h2>The islands so far</h2>` : ''}${CHAPTERS.map((c, i) => i < S.chapters ? `<button class="part" data-chapter="${i}">${dragonSVG(c.lines[0][0], { mood: c.lines[0][1] })}<div><h3>${i + 1}. ${c.title}</h3><span>Read it again</span></div></button>` : '').join('')}${S.chapters < CHAPTERS.length ? '<p>More of the story appears as the lanterns are lit.</p>' : ''}</div></div>`, 'story');
}
function showHoard() {
  render(topbar('Your hoard') + `<div class="scroll"><div class="wrap"><p>Every proper Lamplighter keeps a hoard. Right answers earn glims, and finishing something earns a few more.</p><div class="shelf">${TREASURES.map((t) => {
    const own = S.owned.includes(t.id), can = S.glims >= t.price;
    return `<div class="${own ? '' : 'no'}">${t.svg}<h3>${t.name}</h3><p>${own ? t.note : can ? `${t.price} glims` : `${t.price} glims, ${t.price - S.glims} more to go`}</p>${own ? '' : `<button class="btn" data-buy="${t.id}" ${can ? '' : 'disabled'}>Buy</button>`}</div>`;
  }).join('')}</div></div></div>`, 'hoard');
}
function showGate() {
  render(topbar('For grown-ups') + `<div class="scroll"><div class="wrap"><h1>A question for a grown-up</h1><form><label for="yr">Which year were you born?</label><input id="yr" type="text" inputmode="numeric" maxlength="4" autocomplete="off"> <button class="btn">Open</button><p id="no" role="status" style="margin-top:14px"></p></form></div></div>`, 'gate');
  $('form').onsubmit = (e) => { e.preventDefault(); const age = new Date().getFullYear() - Number($('#yr').value); if (age >= 18 && age < 120) showGrown(); else $('#no').textContent = 'This part is for grown-ups. The map has the good bits.'; };
  $('#yr').focus();
}
function keepSafe() {
  if (window.desktop) return '<h2>Play on the iPad</h2><div id="share"></div>';
  return `<h2>On this iPad</h2><p>${INSTALL.offline ? 'Ready to use without internet.' : 'Not ready for use without internet yet. Stay on Wi-Fi and open this page again in a minute.'} ${INSTALL.installed ? '' : 'This is open in the browser, not from the Home Screen, and the two keep separate progress. '}Progress is kept only on this iPad, so deleting the app from the Home Screen can delete it. Save a copy now and then.</p><button class="btn quiet" data-copy>Save a copy</button> <button class="btn quiet" data-restore>Bring back a copy</button><input type="file" id="copyfile" hidden accept=".json,application/json"><p id="copymsg" role="status" style="margin-top:12px"></p>`;
}
function saveCopy() { return sendFile(new File([JSON.stringify({ skerrivane: 1, state: S })], `skerrivane-${new Date().toLocaleDateString('en-CA')}.json`, { type: 'application/json' })); }
async function restoreCopy(file) {
  try { const d = JSON.parse(await file.text()); if (d.skerrivane !== 1 || !d.state?.concepts) throw 0; S = Object.assign(fresh(), d.state); save(); await STORE.flush(); showGrown(); $('#copymsg').textContent = 'The copy is back in place.'; }
  catch { $('#copymsg').textContent = 'That file is not a Skerrivane copy, so nothing was changed.'; }
}
function drawShare(i) {
  const box = $('#share'); if (!box) return;
  box.innerHTML = i.on ? `<div class="share">${i.qr}<div><p>Point the iPad’s camera at this square and open the link. Then in Safari choose Share, Add to Home Screen, so it opens like an app.</p><p>Or type: <code>${esc(i.url)}</code>${i.ip ? `<br>If that does not open: <code>${esc(i.ip)}</code>` : ''}</p><p>It works while this app is open on the Mac and both are on the same Wi-Fi. Progress is shared. Anyone on your Wi-Fi with this link can play and see her progress.</p><button class="btn quiet" data-share="off">Turn off</button></div></div>`
    : `<p>${i.error ? esc(i.error) : 'The Mac can send the app to an iPad on the same Wi-Fi, with the same progress on both. Nothing goes over the internet.'}</p><button class="btn quiet" data-share="on">Turn on</button>`;
  box.querySelector('[data-share]').onclick = (e) => window.desktop.share(e.target.dataset.share === 'on').then(drawShare);
}
let task = null;
function showPart(id, guided) {
  const p = PARTS.find((x) => x.id === id); if (!p) return; open = p; task = null; PAD.reset();
  if (guided) { const n = nextStep(); if (n.part === p) task = n.task || null; }
  playing = goalFor(p, guided); const won = playing.main[playing.pick];
  if (!task && ['game', 'story'].includes(p.kind)) task = playTask(p);
  if (task) (S.parts[p.id] ||= {}).task = task.id;
  render(`<div class="top framed"><button class="btn quiet" data-go="map">Back to the map</button><h3>${esc(p.title)}</h3><span class="grow"></span><span class="playfor">Playing for ${prizeArt(won)}</span><button class="btn quiet" data-pad>Scratchpad</button></div><iframe title="${esc(p.title)}" src="../parts/${encodeURIComponent(p.id)}/index.html"></iframe>`, 'part');
  $('iframe').onload = (e) => e.target.contentWindow?.focus();
}

/* ---------- story player ---------- */
function talk(i, done) {
  const ch = CHAPTERS[i] || i; let n = 0; const layer = $('#layer');
  const draw = () => {
    const [who, mood, text] = ch.lines[n];
    layer.innerHTML = `<div class="talk" role="dialog" aria-label="${esc(ch.title)}"><div class="chapter">${esc(ch.title)}</div><div class="stage">${dragonSVG(who, { mood })}</div><div class="box"><div class="in"><h2>${WHO[who]}</h2><p class="line">${esc(text.replace('{name}', S.name || 'Lamplighter'))}</p><div class="row"><button class="btn quiet" data-skip>Skip</button><button class="btn" data-next>${n < ch.lines.length - 1 ? 'Next' : 'Off we go'}</button></div></div></div></div>`;
    $('[data-next]').onclick = () => { if (++n < ch.lines.length) draw(); else end(); };
    $('[data-skip]').onclick = end; $('[data-next]').focus();
  };
  const end = () => { layer.innerHTML = ''; done?.(); };
  draw();
}

/* ---------- messages from parts ---------- */
addEventListener('message', (e) => {
  const m = e.data, f = $('iframe');
  if (!f || e.source !== f.contentWindow || !m || m.sk !== 1 || !open) return;
  const reply = (value) => e.source.postMessage({ sk: 1, id: m.id, value }, '*');
  if (m.type === 'hello') reply({ player: { name: S.name }, task, dragon: dragonForParts() || null, story: S.story || {}, mastery: Object.fromEntries(Object.entries(S.concepts).map(([k, v]) => [k, v.m])) });
  else if (m.type === 'load') reply(S.parts[open.id]?.state ?? null);
  else if (m.type === 'save') { (S.parts[open.id] ||= {}).state = m.state; save(); }
  else if (m.type === 'story' && m.story && JSON.stringify(m.story).length < 2e4) { Object.assign(S.story ||= {}, m.story); save(); }
  else if (m.type === 'answer') answered(m);
  else if (m.type === 'finish') finished(open, m.result || {});
  else if (m.type === 'exit') showMap();
});
const GO = { map: showMap, den: () => showDen(), dragons: () => showDragons(), book: () => showBook(), story: showStory, hoard: showHoard, grown: () => showGrown(), gate: showGate };
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-go],[data-part],[data-isle],[data-buy],[data-chapter],[data-reset],[data-pad],[data-copy],[data-restore],[data-repeat],[data-report],[data-shift]'); if (!b) return;
  const d = b.dataset;
  if (d.repeat) toggleRepeat(d.repeat); else if ('report' in d) sendReport(); else if (d.shift) { S.shift = +d.shift; relevel(); save(); showGrown(true); } else if ('pad' in d) PAD.show(); else if ('copy' in d) saveCopy(); else if ('restore' in d) { $('#copyfile').onchange = (ev) => ev.target.files[0] && restoreCopy(ev.target.files[0]); $('#copyfile').click(); } else if (d.go) GO[d.go](); else if (d.part) showGoal(d.part, 'guided' in d); else if (d.isle) showIsle(d.isle); else if (d.chapter) talk(+d.chapter);
  else if (d.buy) { const t = TREASURES.find((x) => x.id === d.buy); if (S.glims >= t.price && !S.owned.includes(t.id)) { S.glims -= t.price; S.owned.push(t.id); save(); showHoard(); } }
  else if ('reset' in d) { if (d.reset === 'sure') { S = fresh(); save(); showStart(); } else { d.reset = 'sure'; b.textContent = 'Really clear everything? Click again'; } }
});
document.addEventListener('keydown', (e) => {
  const g = e.target.closest?.('[data-isle]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); showIsle(g.dataset.isle); }
  if (e.key === 'Escape' && !$('#layer').innerHTML && !['start', 'map', 'part'].includes(screen)) showMap();
});
let shape = innerHeight > innerWidth;
addEventListener('resize', () => { const t = innerHeight > innerWidth; if (t !== shape) { shape = t; if (screen === 'map' && !$('#layer').innerHTML) showMap(); } });
window.desktop?.onMenu((where) => { if (screen !== 'start') { $('#layer').innerHTML = ''; GO[where]?.(); } });

(async () => {
  await INSTALL.boot();
  const get = async (u, d) => { try { return await (await fetch(u)).json(); } catch { return d; } };
  [PARTS, CONCEPTS] = await Promise.all([get('../parts.json', []), get('../concepts.json', [])]);
  S = Object.assign(fresh(), { v: 1 }, await STORE.load());
  CONCEPTS = CONCEPTS.filter((c) => askable(c.id) || teaches(c.id).length || rec(c.id)); // lanterns appear once there is something behind them
  if (S.v < 2) { if (S.name) relevel(); S.v = 2; if (S.name) save(); } // 24 Dec 2026: the starting level went down
  S.name || S.chapters ? showMap() : showStart();
})();
