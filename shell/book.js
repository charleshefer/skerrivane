/* Two places to use the prizes: dressing up the dragons, and the sticker book. */
let slot = 'head', page = 0, chosen = null;
const SLOTS = { head: 'Hats', face: 'Faces', neck: 'Necks', hand: 'To hold' };
function showDragons() {
  const b = bag(), f = friend(b.buddy), worn = b.worn[b.buddy] ||= {}, list = [...(S.mine && S.mine.stage !== 'egg' ? [friend('mine')] : []), ...FRIENDS, ...(b.friends.includes('mizzle') ? [MIZZLE] : [])];
  const mine = b.wear.map(wearable).filter((x) => x && x.slot === slot), toGet = WEAR.filter((x) => x.slot === slot && !b.wear.includes(x.id));
  const at = $('.friends')?.scrollLeft || 0;
  render(topbar('Your dragons') + `<div class="scroll"><div class="wrap dress">
    <div class="friends">${list.map((x) => { const own = x.id === 'mine' || b.friends.includes(x.id), left = TRAIL[FRIENDS.indexOf(x)] - b.quests; return own ? `<button data-friend="${x.id}" aria-pressed="${x.id === b.buddy}">${friendSVG(x.id, { mood: 'happy', wear: b.worn[x.id] })}<b>${esc(x.name)}</b></button>` : `<div class="no">${friendSVG(x.id, { mood: 'calm' })}<b>${plural(Math.max(1, left), 'more goal')}</b></div>`; }).join('')}</div>
    <div class="model">${friendSVG(b.buddy, { mood: 'happy', wear: { head: null, ...worn } })}<h1>${esc(f.name)}</h1><p>${esc(f.bio)}</p></div>
    <div class="rail"><div class="tabs" role="group" aria-label="What to change">${Object.entries(SLOTS).map(([k, n]) => `<button data-slot="${k}" aria-pressed="${k === slot}">${n}</button>`).join('')}</div>
    <div class="closet">${mine.map((x) => `<button data-wear="${x.id}" aria-pressed="${worn[slot] === x.id}">${wearSVG(x.id)}<b>${esc(x.name)}</b>${rareTag(x.t)}</button>`).join('')}${toGet.map((x) => `<div class="no">${wearSVG(x.id)}<b>Still to win</b>${rareTag(x.t)}</div>`).join('')}</div></div>
    <p class="fine">Whoever you pick here comes along with you on the map.</p></div></div>`, 'dragons');
  $('.friends').scrollLeft = at;
}

const T = (s) => `translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${s.r}) scale(${s.z}) translate(-50 -50)`;
function addSticker(id, to = page) { const pg = bag().pages[to], n = pg.length; if (n >= 40) return false; pg.push({ id, x: 220 + n * 137 % 560, y: 170 + n * 89 % 300, z: 1.5, r: 0 }); save(); return true; }
function showBook() {
  const b = bag(), at = $('.tray')?.scrollLeft || 0; chosen = null;
  render(topbar('Your sticker book') + `<div class="bookwrap"><div class="tabs" role="group" aria-label="Page">${PAGES.map((p, i) => `<button data-page="${i}" aria-pressed="${i === page}">${p.name}</button>`).join('')}</div>
    <svg class="page" viewBox="0 0 1000 640" role="img" aria-label="${PAGES[page].name}"><clipPath id="edge"><rect width="1000" height="640" rx="18"/></clipPath><g clip-path="url(#edge)"><g>${PAGES[page].svg}</g><g id="stuck">${b.pages[page].map((s, i) => `<g class="st" data-i="${i}" transform="${T(s)}">${stickerSVG(s.id, true)}</g>`).join('')}</g></g></svg>
    <div class="tools"><span id="tip">${b.stickers.length ? 'Tap a sticker below to add it, then drag it anywhere.' : 'Finish a goal to win your first sticker.'}</span><button class="btn quiet" data-st="big" disabled>Bigger</button><button class="btn quiet" data-st="small" disabled>Smaller</button><button class="btn quiet" data-st="turn" disabled>Turn</button><button class="btn quiet" data-st="off" disabled>Take off</button></div>
    <div class="tray">${b.stickers.map((id) => `<button data-stick="${id}">${stickerSVG(id)}</button>`).join('')}${STICKERS.filter((x) => !b.stickers.includes(x.id)).map((x) => `<div class="no" title="Still to win">${stickerSVG(x.id)}</div>`).join('')}</div></div>`, 'book');
  $('.tray').scrollLeft = at;
  const svg = $('.page'), where = (e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };
  let drag = null;
  svg.onpointerdown = (e) => {
    const g = e.target.closest('.st'); if (!g) return choose(null);
    const s = b.pages[page][+g.dataset.i], [x, y] = where(e); drag = { s, g, dx: s.x - x, dy: s.y - y }; g.parentNode.append(g); choose(s, g); try { svg.setPointerCapture(e.pointerId); } catch {}
  };
  svg.onpointermove = (e) => { if (!drag) return; const [x, y] = where(e); drag.s.x = Math.min(980, Math.max(20, x + drag.dx)); drag.s.y = Math.min(620, Math.max(20, y + drag.dy)); drag.g.setAttribute('transform', T(drag.s)); };
  // The one she touched last stays on top.
  svg.onpointerup = svg.onpointercancel = () => { if (!drag) return; const pg = b.pages[page], i = pg.indexOf(drag.s); pg.push(...pg.splice(i, 1)); svg.querySelectorAll('.st').forEach((g, j) => { g.dataset.i = j; }); drag = null; save(); };
}
function choose(s, g) {
  chosen = s ? { s, g } : null; document.querySelectorAll('.st.on').forEach((x) => x.classList.remove('on')); g?.classList.add('on');
  document.querySelectorAll('[data-st]').forEach((b) => { b.disabled = !s; });
}
function stickerTool(what) {
  if (!chosen) return; const { s, g } = chosen, pg = bag().pages[page];
  if (what === 'off') { pg.splice(pg.indexOf(s), 1); save(); return showBook(); }
  if (what === 'big') s.z = Math.min(4, s.z * 1.2); if (what === 'small') s.z = Math.max(.6, s.z / 1.2); if (what === 'turn') s.r = (s.r + 15) % 360;
  g.setAttribute('transform', T(s)); save();
}
document.addEventListener('click', (e) => {
  const x = e.target.closest('[data-slot],[data-wear],[data-friend],[data-page],[data-stick],[data-st]'); if (!x) return; const d = x.dataset, b = bag();
  if (d.slot) { slot = d.slot; showDragons(); }
  else if (d.wear) { const w = b.worn[b.buddy] ||= {}, s = wearable(d.wear).slot; if (w[s] === d.wear) delete w[s]; else w[s] = d.wear; save(); showDragons(); }
  else if (d.friend) { b.buddy = d.friend; save(); showDragons(); }
  else if (d.page) { page = +d.page; showBook(); }
  else if (d.stick) { const ok = addSticker(d.stick); showBook(); if (ok) { const g = $('#stuck').lastElementChild; choose(b.pages[page].at(-1), g); } else $('#tip').textContent = 'This page is full. Take one off, or try another page.'; }
  else if (d.st) stickerTool(d.st);
});
