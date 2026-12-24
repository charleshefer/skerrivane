{
const root = document.getElementById("app");
const byId = Object.fromEntries([...CONCEPTS, ...FOUNDATIONS].map((c) => [c.id, c]));
const listFor = (y) => CONCEPTS.filter((c) => c.y === y);
const IDK = -1;
let app, state = { v: 2, year: null, runs: {}, seen: [], task: null };

// ---- text helpers. All text comes from questions.js, so it is trusted markup-free text.
const fmt = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;")
  .replace(/(\d+)\/(\d+)/g, '<span class="fr"><b>$1</b><s>/</s><b>$2</b></span>');
const lantern = (kind) => { // lit | flicker | out | seen | now | todo
  const glass = { lit: "#f6b93b", flicker: "#8a7440", out: "#1b3550", seen: "#a9c0cb", now: "#dce8ec", todo: "#1b3550" }[kind];
  return `<svg viewBox="0 0 26 38" aria-hidden="true"><path d="M12 0h2v7h-2zM6 7h14l2 5H4zM5 31h16v4H5z" fill="${kind === "now" ? "#f6b93b" : "#5d7f99"}"/><path d="M5 12h16v19H5z" fill="${glass}"/>${
    kind === "lit" ? '<path d="M13 15c4 5 4 7 4 8a4 4 0 0 1-8 0c0-2 2-3 4-8z" fill="#fff3d0"/>' : kind === "flicker" ? '<path d="M13 21c2 2 2 3 2 4a2 2 0 0 1-4 0c0-1 1-2 2-4z" fill="#f6b93b"/>' : ""}</svg>`;
};
// same shuffle for a question every time, so a saved check looks the same when she comes back
function order(id) {
  let h = 2166136261; for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const a = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; const j = Math.floor(h / 4294967296 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// ---- which question comes next
// Two questions per topic, and a third when those two disagree. "Not sure" on the first one is enough to
// know it is new. When a Year 6 topic is missed, the Year 5 groundwork under it is asked straight away.
const LOWER = ["Y6-N1","Y6-A2","Y6-N2","Y6-G2","Y6-N4","Y6-S1","Y6-N5","Y6-M2","Y6-A1","Y6-P1","Y6-N3","Y6-M1","Y6-G1"].map((i) => byId[i]);
const FIRST = ["times-tables","place-value","fractions","add-subtract","decimals","divide","multiply","parts-of-amounts"].map((i) => byId["number.y5." + i]);
const topics = (y) => (y === 5 ? FIRST : y === 6 ? LOWER : listFor(7));
const key = (c, i) => c.id + "." + (c.y === 5 ? i : (i + run().attempt) % 3); // a repeat starts from a different question
const qAt = (c, i) => run().made?.[key(c, i)] || c.q[+key(c, i).split(".").pop()]; // made: picture questions swapped in for this run
const noteOf = (c, k) => c.m[k] || k || ""; // hand-written questions store a tag, made ones store the note itself
function tally(c) {
  const { ans } = run(); let asked = 0, good = 0, first; const tags = {};
  for (let i = 0; i < 3; i++) { const p = ans[key(c, i)]; if (p === undefined) break; if (!i) first = p; asked++; if (p === 0) good++; else if (p > 0) { const t = qAt(c, i).o[p][1]; if (t) tags[t] = (tags[t] || 0) + 1; } }
  const isNew = first === IDK && asked === 1, max = isNew ? 1 : c.y < 6 || good !== 1 || asked < 2 ? 2 : 3;
  const level = asked < max ? null : good === asked && good > 1 ? "secure" : good === 2 || (c.y < 6 && good === 1) ? "again" : "attention";
  return { c, asked, good, tags, isNew, level };
}
function walk(y) { // topics in the order they come up, ending with the first unfinished one
  const out = [], see = (c) => { if (out.some((t) => t.c === c)) return true; const t = tally(c); out.push(t); if (!t.level) return false;
    const below = c.y === 6 && t.level === "attention" ? STEP_BACK[c.id] || [] : c.y < 6 && t.level !== "secure" ? c.needs : [];
    return below.every((id) => see(byId[id])); };
  for (const c of topics(y)) if (!see(c)) break;
  return out;
}
const save = () => app.save(state);
const run = () => state.runs[state.year] ||= { ans: {}, done: false, attempt: 0 };
// Year 7 opens once Year 6 is mostly there. Adding #all to the address opens it for a grown-up.
function upperOpen() {
  if (location.hash === "#all" || state.runs[7]) return true; if (!state.runs[6]?.done) return false;
  const y = state.year; state.year = 6; const w = walk(6); state.year = y;
  return w.filter((t) => t.level === "attention").length <= 2 && !w.some((t) => t.c.y < 6 && t.level === "attention");
}

// ---- start
function start() {
  const label = (y) => { const r = state.runs[y]; return !r ? "Start here" : r.done ? "See what we found" : "Carry on where you stopped"; }, open = upperOpen();
  root.innerHTML = `<div class="start"><div class="art">${OTTO.svg("lantern")}</div><div>
    <h1>The Lantern Inspection</h1>
    <p>“I am Keeper Ottoline. I look after the Long Lamp. The fog has got into some of the lanterns, and I need a Lamplighter to help me find out which.”</p>
    <p>Have paper and a pencil ready, and leave the calculator behind. If something is new to you, say so. That helps me more than a guess.</p>
    <div class="years"><button class="year" id="year-5" data-y="5"><b>First lanterns</b>${label(5)}</button><button class="year" id="year-6" data-y="6"><b>Middle lanterns</b>${label(6).replace("Start here", "When the first ones are done")}</button><button class="year" id="year-7" data-y="7" ${open ? "" : "disabled"}><b>Upper lanterns</b>${open ? label(7).replace("Start here", "Ready when you are") : "These open later"}</button></div>
    <p class="small">One round is about 7 questions. There is no timer, and your place is saved.</p></div></div>`;
  root.querySelectorAll(".year").forEach((b) => b.onclick = () => { state.year = +b.dataset.y; const r = run(); if (r.told === Object.keys(r.ans).length && !r.done) nextRound(); save(); go(); });
}
// ---- a question
const picOf = (q) => (q.f ? `<div class="figure">${FIG[q.f[0]](...q.f.slice(1))}</div>` : "");
// What the screen needs: the question, its id, a strip of lanterns, the count line, Ottoline's pose and line, and what to do with an answer.
function show({ q, id, strip, count, line, pose, picked }) {
  root.innerHTML = `<div class="rope" role="img" aria-label="${count}">${strip.map((k) => `<i>${lantern(k)}</i>`).join("")}</div>
  <div class="ask"><div class="host">${OTTO.svg(pose)}<p>${line || OTTO.says(pose)}</p></div>
  <form class="panel fog q${q.f ? " fig" : ""}">
    <div class="text"><h1 id="qt" tabindex="-1">${fmt(q.t)}</h1>${q.e ? `<p class="e">${fmt(q.e)}</p>` : ""}</div>
    ${picOf(q)}
    <fieldset><legend>Choose one answer</legend>${order(id).map((k, j) => `<label class="opt"><input type="radio" name="pick" id="opt-${j + 1}" value="${k}"><span>${fmt(k ? q.o[k][0] : q.o[0])}</span></label>`).join("")}
      <label class="opt idk"><input type="radio" name="pick" id="opt-5" value="${IDK}"><span>Not sure, or it’s new to me</span></label></fieldset>
    <div class="foot"><span>${count}</span><button class="btn" id="next" disabled>Next</button></div>
  </form></div>`;
  const form = root.querySelector("form"), next = root.querySelector("#next"); let sent = false;
  form.onchange = () => { next.disabled = false; };
  form.onsubmit = (e) => { e.preventDefault(); const p = form.querySelector(":checked"); if (!p || sent) return; sent = true; picked(+p.value); };
  root.querySelector("#qt").focus({ preventScroll: true }); scrollTo(0, 0);
}
function tell(q, p, note) {
  const a = { concept: q.c, correct: p === 0, hint: false, question: REPORT.question(q), given: p === IDK ? "Not sure, or new to me" : p ? q.o[p][0] : q.o[0], expected: q.o[0] };
  const slip = p > 0 && REPORT.slip(note); if (slip) a.slip = slip; app.answer(a);
}
function ask(c, i) {
  const { ans } = run(); swapIn(c, i); const q = qAt(c, i), id = key(c, i), n = Object.keys(ans).length, cs = topics(state.year), w = walk(state.year), back = c.y < state.year;
  const settled = (x) => w.some((t) => t.c === x && t.level), at = back ? w.filter((t) => t.c.y >= state.year).pop().c : c, done = cs.filter((x) => x !== at && settled(x)).length;
  show({ q, id, strip: cs.map((x) => (x === at ? "now" : settled(x) ? "seen" : "todo")), count: `Lantern ${done + 1} of ${cs.length}`, pose: OTTO.at(n + 4 * run().attempt),
    line: back && !i ? "“Let us look underneath this one for a moment.”" : "",
    picked(p) { ans[id] = p; saw(q); save(); tell(q, p, p > 0 ? noteOf(c, q.o[p][1]) : ""); go(); } });
}
addEventListener("keydown", (e) => { if (e.metaKey || e.ctrlKey || e.altKey || !/^[1-5]$/.test(e.key)) return; const o = document.getElementById("opt-" + e.key); if (o) { o.checked = true; o.focus(); o.dispatchEvent(new Event("change", { bubbles: true })); } });

// ---- a short check the app asked for: app.task says which concepts and how many questions
const hash = (t) => { let h = 5381; for (const ch of t) h = (Math.imul(h, 33) ^ ch.charCodeAt(0)) >>> 0; return h.toString(36); };
const saw = (q) => { const h = hash(BANK.sig(q)); if (!state.seen.includes(h)) state.seen.push(h); };
const YEAR = {}; for (const id of BANK.ids) YEAR[id] = id.includes(".y5.") ? 5 : 7; for (const c of CONCEPTS) c.q.forEach((q) => { YEAR[q.c] = Math.min(YEAR[q.c], c.y); });
// Hand-written questions for a concept, at the level the concept starts at (a Year 6 concept gets no Year 7 question).
const written = (id) => [...CONCEPTS, ...FOUNDATIONS].flatMap((c) => c.q.filter((q) => q.c === id && c.y === YEAR[id]).map((q) => ({ ...q, o: [q.o[0], ...q.o.slice(1).map(([t, k]) => [t, c.m[k] || ""])] })));
// A picture question for a concept that she hasn't seen, not the same kind of picture as last time if that can be helped.
function picture(id, last, from = BANK.pics) {
  const seen = { has: (s) => state.seen.includes(hash(s)) }; let q = null;
  for (let i = 0; i < 6; i++) { q = BANK.make(id, seen, undefined, from) || q; if (!q || q.f?.[0] !== last) break; }
  return q;
}
// In the full inspection, about two questions in three have a picture. A question she has already answered never changes.
function swapIn(c, i) {
  const r = run(), id = key(c, i), n = Object.keys(r.ans).length, q = c.q[+id.split(".").pop()];
  if (r.ans[id] !== undefined || r.made?.[id] || q.f || n % 3 === 1) return;
  const p = (c.y === 5 && !i && picture(q.c, r.pic, BANK.easy)) || picture(q.c, r.pic); if (!p) return; (r.made ||= {})[id] = { t: p.t, f: p.f, o: p.o, w: p.w, c: q.c }; r.pic = p.f?.[0]; save();
}
// level: "easy" | "core" | "stretch". Without a hand-made easy question, take the mildest (or, for stretch, the longest-working) of a handful.
const toll = (q) => (q.t + (q.e || "") + q.o[0] + q.w).replace(/[^\d.⁰-⁹²³]/g, "").length;
function graded(id, level, wantPicture, last) {
  const seen = { has: (s) => state.seen.includes(hash(s)) };
  if (level === "easy" && BANK.easy[id]) return picture(id, last, BANK.easy);
  const from = wantPicture && BANK.pics[id] ? BANK.pics : BANK.makers, some = Array.from({ length: 8 }, () => BANK.make(id, seen, undefined, from)).filter(Boolean).sort((a, b) => toll(a) - toll(b));
  return level === "easy" ? some[0] : some.at(-1);
}
const softer = { stretch: "core", core: "easy" };
function newQuestion(id, mode, k, wantPicture, last, level = "core") {
  if (level === "easy" || level === "stretch") { const x = graded(id, level, wantPicture, last); if (x) { saw(x); return x; } }
  const pic = wantPicture && picture(id, last); if (pic) { saw(pic); return pic; }
  const seen = { has: (s) => state.seen.includes(hash(s)) }, fresh = written(id).filter((q) => !seen.has(BANK.sig(q)));
  const q = (mode === "check" && fresh[0]) || BANK.make(id, seen, k) || fresh[0] || BANK.make(id, new Set(), k); // the last one repeats only when a concept has run dry
  if (q) saw(q); return q;
}
const keep = (q, id) => ({ t: q.t, e: q.e, f: q.f, o: q.o, w: q.w, c: id });
// task.levels has one entry per concept, or one per question when a single concept is rechecked. Without it, the first question is an easy one.
const levelAt = (task, ids, i, n) => (task.levels ? task.levels[ids.length === 1 ? n : task.concepts.indexOf(ids[i])] : n ? "core" : "easy") || "core";
// After a miss, the next question is swapped for a gentler one on the same concept.
function soften(T, i) {
  const x = T.qs[i], l = x && x.l !== "easy" && (T.qs[i - 2] && T.qs[i - 2].p !== 0 ? "easy" : softer[x.l || "core"]); if (!l) return;
  const q = newQuestion(x.q.c, T.mode, state.seen.length, i % 3 !== 1, T.qs[i - 1].q.f?.[0], l); if (q) T.qs[i] = { q: keep(q, x.q.c), p: null, l };
}
function taskStart(task) {
  if (state.task?.id !== task.id) {
    const ids = task.concepts.filter((id) => BANK.makers[id]), n = Math.max(ids.length, task.questions || ids.length), qs = [];
    ids.forEach((id, i) => { const many = Math.floor(n / ids.length) + (i < n % ids.length ? 1 : 0), k = state.seen.length; for (let j = 0; j < many; j++) { const l = levelAt(task, ids, i, qs.length), q = newQuestion(id, task.mode, k + j, qs.length % 3 !== 1, qs.at(-1)?.q.f?.[0], l); if (q) qs.push({ q: keep(q, id), p: null, l }); } });
    state.task = { id: task.id, mode: task.mode, qs, told: false }; save();
  }
  taskGo();
}
function taskGo() {
  const T = state.task, i = T.qs.findIndex((x) => x.p === null); if (i < 0) return taskEnd();
  const { q } = T.qs[i];
  show({ q, id: BANK.sig(q), strip: T.qs.map((_, j) => (j < i ? "seen" : j === i ? "now" : "todo")), count: `Question ${i + 1} of ${T.qs.length}`, pose: OTTO.at(parseInt(hash(T.id), 36) % 97 + i),
    line: T.mode === "recheck" && !i ? "“Toggle tells me you have been practising. Show me.”" : "",
    picked(p) { T.qs[i].p = p; if (p !== 0) soften(T, i + 1); save(); tell(q, p, p > 0 ? q.o[p][1] : ""); taskGo(); } });
}
function taskEnd() {
  const T = state.task, by = {}; for (const { q, p } of T.qs) { const s = by[q.c] ||= [0, 0]; s[1]++; if (p === 0) s[0]++; }
  const good = T.qs.filter((x) => x.p === 0).length, n = T.qs.length, miss = T.qs.filter((x) => x.p !== 0), re = T.mode === "recheck", lit = re && good / n >= .66;
  if (!T.told) { T.told = true; save(); app.finish({ summary: `${re ? "Recheck" : "Check"}: ${good} of ${n} right.`, results: Object.fromEntries(Object.entries(by).map(([k, [g, m]]) => [k, g / m])),
    details: T.qs.map(({ q, p }) => ({ concept: q.c, question: REPORT.question(q), correct: p === 0, chose: p === IDK ? "Not sure" : p === 0 ? q.o[0] : q.o[p][0], answer: q.o[0], note: p > 0 ? q.o[p][1] : "" })) }); }
  root.innerHTML = `<div class="start"><div class="art">${OTTO.svg("party")}</div><div><h1 id="qt" tabindex="-1">${lit ? "That lantern is lit" : re ? "The fog is thinner already" : "That will do nicely"}</h1>
    <p>${lit ? "“Look at that. I can see right across the harbour.”" : re ? "“We will come at this one from another side. That is how most lanterns get lit.”" : `“${good ? `${good} of those ${good > 1 ? "were" : "was"} already glowing. ` : ""}Now I know where to send you next.”`}</p>
    ${miss.length ? `<details><summary>See how ${miss.length > 1 ? "these" : "this one"} worked</summary><div class="rev">${miss.map(({ q }) => `<div><p><b>${fmt(q.t)}</b> ${q.e ? fmt(q.e) : ""}</p>${picOf(q)}<p>The answer is <b>${fmt(q.o[0])}</b>.</p><p class="small">${fmt(q.w)}</p></div>`).join("")}</div></details>` : ""}
    <div class="acts"><button class="btn" id="exit">${app.live ? "Carry on" : "Done"}</button></div></div></div>`;
  document.getElementById("exit").onclick = () => { if (app.live) app.exit(); else start(); };
  document.getElementById("qt").focus({ preventScroll: true }); scrollTo(0, 0);
}

// ---- results
// 0..1 per concept id. Pulled towards 0.5 because one or two questions are weak evidence.
function each(f) { const y = state.year; for (const k in state.runs) { state.year = +k; walk(+k).filter((t) => t.level).forEach(f); } state.year = y; }
function scores() {
  const t = {}; each(({ c, asked }) => { for (let i = 0; i < asked; i++) { const s = t[qAt(c, i).c] ||= [0, 0]; s[1]++; if (run().ans[key(c, i)] === 0) s[0]++; } });
  return Object.fromEntries(Object.entries(t).map(([k, [g, n]]) => [k, Math.round((g + .5) / (n + 1) * 100) / 100]));
}
function ranked(ts) { // weakest first, but anything it builds on comes before it
  const bad = { attention: 0, again: 1 }, weak = ts.filter((t) => t.level !== "secure").sort((a, b) => bad[a.level] - bad[b.level] || a.c.y - b.c.y || a.good / a.asked - b.good / b.asked);
  const out = [], add = (t) => { if (out.includes(t)) return; [...(STEP_BACK[t.c.id] || []), ...t.c.pre].forEach((p) => { const w = weak.find((x) => x.c.id === p && (x.c.y < 6 || x.level === "attention")); if (w) add(w); }); if (!out.includes(t)) out.push(t); };
  weak.forEach(add); return out;
}
function pattern({ c, tags, isNew }) {
  if (isNew) return "You told me this one is new. Good, now I know where to begin.";
  const [tag, n] = Object.entries(tags).sort((a, b) => b[1] - a[1])[0] || []; if (!tag) return "";
  return n > 1 ? `Some of your answers fit with ${noteOf(c, tag)}.` : `One answer fits with ${noteOf(c, tag)}. It might just be a slip.`;
}
// ts: the topics to show. final: the whole inspection is finished, otherwise this is the end of a round.
function results(ts, final) {
  const { ans } = run(), cs = topics(state.year), first = ranked(ts).slice(0, final ? 3 : 2), g = (l) => ts.filter((t) => t.level === l), lit = g("secure").filter((t) => t.c.y >= state.year).length;
  const col = (l, kind, title, sub, none) => `<section><h2>${title}</h2><p class="small">${sub}</p>${g(l).length ? `<ul>${g(l).map((t) => `<li>${lantern(kind)}<span>${t.c.t}</span></li>`).join("")}</ul>` : `<p>${none}</p>`}</section>`;
  root.innerHTML = `<div class="res-top"><div>${OTTO.svg("party")}</div><div><h1 id="qt" tabindex="-1">${!final ? (g("secure").length === ts.length ? "All of those are burning bright" : "That round is done") : lit * 2 >= cs.length ? `${lit} of ${cs.length} lanterns are burning bright` : "Now we know where to begin"}</h1>
    <p>${final ? "“Good, careful work, Lamplighter. I only asked a few questions for each lantern, so this is a first look and not the last word.”" : "“Thank you, Lamplighter. That is enough questions for one go. I am off to rest my eyes.”"}</p></div></div>
  ${first.length ? `<h2>Light ${first.length > 1 ? "these" : "this"} first</h2><div class="big">${first.map((t) => `<article class="panel fog"><h3>${t.c.t}</h3>${pattern(t) ? `<p>${pattern(t)}</p>` : ""}<p><b>Try this:</b> ${fmt(t.c.tip)}</p></article>`).join("")}</div>` : ""}
  <div class="groups">${col("secure", "lit", "Burning bright", "These look secure", "Your first one is waiting.")}${col("again", "flicker", "Flickering", "Nearly there", "None just now.")}${col("attention", "out", "Ready to light", "Good ones to practise next", "None just now.")}</div>
  <details><summary>Look back at every question</summary><div class="rev">${ts.flatMap((t) => [...Array(t.asked).keys()].map((i) => [t.c, i])).map(([c, i]) => { const q = qAt(c, i), p = ans[key(c, i)];
    return `<div><p><b>${fmt(q.t)}</b> ${q.e ? fmt(q.e) : ""}</p>${picOf(q)}<p>${p === 0 ? `You chose ${fmt(q.o[0])}, which is right.` : `${p === IDK ? "You said this was new, or you weren’t sure." : `You chose ${fmt(q.o[p][0])}.`} The answer is <b>${fmt(q.o[0])}</b>.`}</p><p class="small">${fmt(q.w)}</p></div>`; }).join("")}</div></details>
  <div class="acts">${final ? "" : `<button class="btn" id="stop">${first.length ? "Go and practise" : "Stop for now"}</button><button class="btn quiet" id="on">Another round</button>`}${final && app.live ? '<button class="btn" id="exit">Go to the map</button>' : ""}${final ? '<button class="btn quiet" id="years">Back to the lanterns</button><button class="btn quiet" id="again">Inspect these again</button>' : ""}<span id="sure" hidden>This replaces these results. <button class="btn quiet" id="yes">Start a new inspection</button></span></div>`;
  const on = (id, f) => { const b = document.getElementById(id); if (b) b.onclick = f; };
  on("exit", () => app.exit()); on("stop", () => { if (app.live) app.exit(); else start(); }); on("on", () => { nextRound(); go(); }); on("years", () => { start(); scrollTo(0, 0); });
  on("again", (e) => { e.target.hidden = true; document.getElementById("sure").hidden = false; });
  on("yes", () => { state.runs[state.year] = { ans: {}, done: false, attempt: run().attempt + 1 }; save(); go(); });
  document.getElementById("qt").focus({ preventScroll: true }); scrollTo(0, 0);
}

const ROUND = 6; // a round ends at the first finished topic after this many questions
const nextRound = () => { const r = run(); r.from = Object.keys(r.ans).length; r.seen = walk(state.year).filter((t) => t.level).length; save(); };
function report(w) {
  const k = ranked(w), main = w.filter((t) => t.c.y >= state.year);
  app.finish({ summary: `Year ${state.year} check: ${main.filter((t) => t.level === "secure").length} of ${main.length} topics checked so far look secure.` + (k.length ? ` Work on first: ${k.slice(0, 3).map((t) => t.c.t).join("; ")}.` : ""), results: scores(),
    details: w.map((t) => ({ topic: t.c.t, strand: t.c.s, year: t.c.y, asked: t.asked, right: t.good, level: t.level, note: pattern(t) })), first: k.slice(0, 3).map((t) => t.c.t), complete: run().done });
}
function go() {
  const r = run(), w = walk(state.year), last = w[w.length - 1], n = Object.keys(r.ans).length, ready = w.filter((t) => t.level);
  if (last.level) { if (!r.done) { r.done = true; save(); report(w); } return results(w, true); }
  if (n - (r.from || 0) >= ROUND && !last.asked) { if (r.told !== n) { r.told = n; save(); report(ready); } return results(ready.slice(r.seen || 0), false); }
  ask(last.c, last.asked);
}
(async () => { app = await Skerrivane.ready(); const s = await app.load(); if (s && s.v === 2 && s.runs) state = { seen: [], task: null, ...s };
  if (app.task && ["check", "recheck"].includes(app.task.mode) && app.task.concepts?.some((id) => BANK.makers[id])) taskStart(app.task); else start(); })();
}
