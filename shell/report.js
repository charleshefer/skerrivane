/* The grown-up view: a report to read or send, and concepts to repeat. Uses app.js's state. */
const pct = (r) => r?.seen ? Math.round(r.m * 100) + '%' : '';
const fmt = (t, o = { day: 'numeric', month: 'short' }) => new Date(t).toLocaleDateString('en-NZ', o);
const canRepeat = (id) => askable(id) || teaches(id).length > 0;
function statusOf(c) {
  const r = rec(c.id); if (!r?.seen) return 'Not checked yet';
  const s = stateOf(c.id) === 'lit' ? 'Secure' : r.m >= SECURE ? 'Looks good, not confirmed' : 'Needs work';
  return r.stuck ? 'Stuck: tried several ways' : s;
}
function spark(r) {
  const h = r?.hist || []; if (h.length < 2) return '';
  const p = h.slice(-12).map((x, i, a) => `${(4 + i * 112 / (a.length - 1)).toFixed(1)},${(26 - x[1] * 22).toFixed(1)}`);
  return `<svg class="sparkline" viewBox="0 0 120 30" role="img" aria-label="From ${Math.round(h[Math.max(0, h.length - 12)][1] * 100)}% to ${Math.round(h.at(-1)[1] * 100)}%"><polyline points="${p.join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${p.at(-1).split(',')[0]}" cy="${p.at(-1).split(',')[1]}" r="3.5" fill="currentColor"/></svg>`;
}
const blank = (a) => !a.g || a.g === 'left blank' || a.g.startsWith('Not sure');
const skipped = (id) => S.log.filter((a) => a.c === id && !a.ok && a.q && blank(a)).length;
const wrongs = (id, n = 4) => S.log.filter((a) => a.c === id && !a.ok && a.q && !blank(a)).slice(-n).reverse();
function slipList(id) {
  const m = {}; for (const a of S.log) if (a.c === id && !a.ok && a.s) m[a.s] = (m[a.s] || 0) + 1;
  return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([s, n]) => `${esc(s)} (${n} ${n === 1 ? 'time' : 'times'})`).join('; ');
}
function mistakes(id) {
  const w = wrongs(id); if (!w.length) return '';
  return `<table class="wrong"><tr><th>Question</th><th>Her answer</th><th>Right answer</th></tr>${w.map((a) => `<tr><td>${esc(a.q)}</td><td>${esc(a.g)}</td><td>${esc(a.e || '')}</td></tr>`).join('')}</table>`;
}
function week() {
  const rows = []; for (let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = d.toLocaleDateString('en-CA'), x = S.daily[k]; if (x) rows.push(`<tr><td>${fmt(d, { weekday: 'short', day: 'numeric', month: 'short' })}</td><td>${Math.max(1, Math.round(x.ms / 6e4))} min</td><td>${x.q}</td><td>${x.ok}</td><td>${(x.did || []).map(esc).join(', ')}</td></tr>`); }
  return rows.length ? `<table><tr><th>Day</th><th>About</th><th>Questions</th><th>Right first time</th><th>Finished</th></tr>${rows.reverse().join('')}</table>` : '<p>Nothing in the last two weeks.</p>';
}
function reportBody(forFile) {
  const seen = CONCEPTS.filter((c) => rec(c.id)?.seen), lit = seen.filter((c) => stateOf(c.id) === 'lit');
  const need = seen.filter((c) => stateOf(c.id) !== 'lit').sort((a, b) => !!rec(b.id).stuck - !!rec(a.id).stuck || rec(a.id).m - rec(b.id).m);
  const block = (c) => { const r = rec(c.id), slips = slipList(c.id); return `<section class="concept"><h3>${esc(c.label)}</h3><p>${statusOf(c)}. ${r.n ? `${r.ok} of ${r.n} right first time, last seen ${fmt(r.last)}.${skipped(c.id) ? ` ${skipped(c.id)} left unanswered.` : ''}` : ''} ${spark(r)}</p>${slips ? `<p><b>What keeps going wrong:</b> ${slips}.</p>` : ''}${mistakes(c.id)}${HELP[c.id] ? `<p><b>How you can help:</b> ${HELP[c.id]}</p>` : ''}${forFile || !canRepeat(c.id) ? '' : repeatButton(c.id)}</section>`; };
  return `<p>${seen.length} of ${CONCEPTS.length} concepts checked. ${lit.length} secure, ${need.length} still to work on. Used on ${S.days.length} ${S.days.length === 1 ? 'day' : 'days'}.</p>
    <h2>Where to help first</h2>${need.length ? need.slice(0, forFile ? 12 : 5).map(block).join('') : '<p>Nothing is showing as weak yet.</p>'}
    <h2>The last two weeks</h2>${week()}<p class="fine">Times are estimated from the gaps between answers.</p>`;
}
function repeatButton(id) {
  const i = S.queue.indexOf(id);
  return `<button class="btn quiet" data-repeat="${esc(id)}">${i >= 0 ? 'On the list. Remove' : 'Repeat this'}</button>`;
}
function showGrown(keep) {
  const y = keep ? $('.grown')?.scrollTop : 0;
  const row = (c) => { const r = rec(c.id); return `<tr><td>${esc(c.label)}</td><td>Year ${esc(c.year)}</td><td>${statusOf(c)}</td><td class="num">${pct(r)}</td><td class="num">${r?.n ? `${r.ok} of ${r.n}` : ''}</td><td>${canRepeat(c.id) ? repeatButton(c.id) : ''}</td></tr>`; };
  const table = (cs) => `<table><tr><th>Concept</th><th>Level</th><th>Status</th><th>Estimate</th><th>Right first time</th><th></th></tr>${cs.map(row).join('')}</table>`;
  render(topbar('For grown-ups') + `<div class="scroll grown"><div class="wrap"><h1>${esc(S.name ? S.name + '’s report' : 'Report')}</h1><p><button class="btn" data-report>Send or save this report</button></p>
    <h2>How hard it is</h2><p>The app picks a level from her answers. If it still feels wrong, nudge it. Nothing she has earned changes.</p><p class="level" role="group" aria-label="How hard">${[[-1, 'Easier'], [0, 'Let the app decide'], [1, 'Harder']].map(([v, t]) => `<button class="btn${(S.shift || 0) === v ? '' : ' quiet'}" data-shift="${v}" aria-pressed="${(S.shift || 0) === v}">${t}</button>`).join(' ')}</p>
    <h2>Your list to repeat</h2>${S.queue.length ? `<p>These come next, ahead of the app’s own choices. Each stays here until a recheck goes well. If it still isn’t clear after a few tries, the app gives it a rest and marks it “Stuck” so that you can help.</p><ol>${S.queue.map((id) => `<li>${esc(byId(id)?.label || id)}${teaches(id).length ? '' : ' (no lesson yet, so this will be a recheck only)'}</li>`).join('')}</ol>` : '<p>Nothing picked. Tap “Repeat this” beside any concept and it will come next.</p>'}
    ${reportBody(false)}
    <h2>Every concept</h2><p>A concept is secure when she gets at least two of three new questions right in a recheck. Estimates come from few answers, so treat them as rough.</p>
    ${STRANDS.filter((k) => inStrand(k).length).map((k) => `<h3>${k[0].toUpperCase() + k.slice(1)}</h3>${table(inStrand(k))}`).join('')}
    ${keepSafe()}
    <h2>Start again</h2><p>This clears the name, lanterns, glims, hoard, dragons, stickers and report on this iPad.</p><button class="btn quiet" data-reset>Clear all progress</button></div></div>`, 'grown');
  if (keep) $('.grown').scrollTop = y;
  window.desktop?.share().then(drawShare);
}
function toggleRepeat(id) { const i = S.queue.indexOf(id); if (i >= 0) { S.queue.splice(i, 1); if (S.loop.picked === id) S.loop.picked = null; } else { S.queue.push(id); if (rec(id)) delete rec(id).stuck; } save(); showGrown(true); }
async function sendFile(file) {
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function sendReport() {
  const day = new Date().toLocaleDateString('en-CA'), title = `${S.name ? S.name + '’s maths report' : 'Maths report'}, ${fmt(Date.now(), { day: 'numeric', month: 'long', year: 'numeric' })}`;
  const css = 'body{font:16px/1.5 -apple-system,"Segoe UI",sans-serif;color:#14283c;max-width:760px;margin:32px auto;padding:0 20px}h1{font-size:28px;line-height:1.2}h2{margin-top:36px;font-size:21px}h3{margin:0 0 4px;font-size:17px}.concept{border-top:1px solid #c3d0d8;padding:16px 0}table{border-collapse:collapse;width:100%;font-size:15px;margin:8px 0}td,th{text-align:left;vertical-align:top;padding:6px 12px 6px 0;border-bottom:1px solid #dde6ea}th{font-weight:400;color:#46606f}.sparkline{width:110px;vertical-align:middle;color:#1f6f8a}.fine{color:#46606f;font-size:14px}';
  sendFile(new File([`<!doctype html><html lang="en-NZ"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><style>${css}</style><h1>${esc(title)}</h1>${reportBody(true)}</html>`], `maths-report-${day}.html`, { type: 'text/html' }));
}
