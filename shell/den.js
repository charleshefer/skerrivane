/* Her own dragon and its lair. She designs an egg, right answers warm it, it hatches, and she raises it:
   a right answer is a snack, a finished part is a flying lesson, a lit lantern is something for the lair.
   Nothing here ever runs down. The dragon is pleased to see her however long she has been away.
   S.mine = { name, look, stage, warm, snacks, fed, lessons, liked, theme, things, placed } */
const SNACK = { number: 'Hot bun', algebra: 'Knot pretzel', measurement: 'Whole fish', geometry: 'Kite crisp', statistics: 'Bean pie', probability: 'Mystery jelly' };
const WARM = 5, YOUNG = 25, GROWN = 90;
const TRICKS = [[1, 'Hop'], [2, 'Flap'], [3, 'Spin'], [5, 'Glide'], [8, 'Loop'], [12, 'Barrel roll'], [16, 'Star trail'], [21, 'Smoke rings'], [27, 'Real fire'], [34, 'Fog dive']];
(function () {
  const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`, c = (x, y, r, f, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`, e = (x, y, a, b, f, o = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`, r = (x, y, w, h, f, q = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`, l = (d, s, w) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const star = (x, y, R, f) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? R * .46 : R; d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); } return p(d + 'z', f); };
  const G = '#f6b93b', B = '#7a4d2c', W = '#f4f8f9', I = '#14283c';
  const SN = {
    number: p('M12 40C12 14 68 14 68 40C68 56 12 56 12 40z', '#d98f45') + l('M26 28q4 6 0 12M40 25q4 6 0 13M54 28q4 6 0 12', '#f7dcae', 4),
    algebra: l('M22 58C8 40 24 16 40 34C56 16 72 40 58 58M22 58C34 60 40 46 40 34M58 58C46 60 40 46 40 34', '#b56a2c', 9) + [[26, 32], [54, 32], [40, 46], [20, 48], [60, 48]].map(([x, y]) => c(x, y, 2, W)).join(''),
    measurement: p('M8 40C20 20 46 20 56 38L72 24V56L56 42C46 60 20 58 8 40z', '#5fb7cf') + c(22, 37, 4, W) + c(22, 37, 2, I) + l('M34 28q8 12 0 24', '#3b8ea8', 3),
    geometry: p('M40 6L68 36L40 74L12 36z', '#f4d35e') + p('M40 6L68 36H40z', '#e9b43a') + p('M40 74L12 36H40z', '#e9b43a') + c(32, 28, 2, B) + c(48, 48, 2, B) + c(42, 22, 2, B),
    statistics: p('M10 40H70L62 62H18z', '#c98a3a') + p('M8 42C10 22 70 22 72 42z', '#e8b468') + l('M28 34l4 -4M40 31v-5M52 34l-4 -4', '#8a5a26', 3),
    probability: p('M16 62C14 26 24 16 40 16S66 26 64 62z', '#b98ae8') + p('M16 62C15 50 16 42 18 36C34 46 48 30 62 38C64 46 64 54 64 62z', '#9a66d4') + c(30, 28, 4, '#e9d9fb') + e(40, 63, 32, 5, '#dce8ec')
  };
  window.snackSVG = (k) => `<svg class="snack" viewBox="0 0 80 80" aria-hidden="true">${SN[k]}</svg>`;
  /* For the lair, each 120 by 120. */
  const LAIR = window.LAIR = {
    rug: ['Star rug', e(60, 90, 56, 20, '#8b68b8') + e(60, 90, 44, 15, '#c3a2f2') + star(60, 90, 13, G)],
    cushions: ['Heap of cushions', e(40, 92, 32, 18, '#e8597a') + e(82, 94, 30, 16, '#4fb7a5') + e(62, 72, 32, 17, G) + c(62, 72, 4, '#d99a1f') + c(40, 93, 4, '#b93a5b')],
    shelf: ['Bookshelf', r(18, 8, 84, 104, B, 4) + r(25, 15, 70, 26, '#4a2d18') + r(25, 48, 70, 26, '#4a2d18') + r(25, 81, 70, 24, '#4a2d18') + [[28, 20, 9, '#e8597a'], [39, 17, 8, G], [49, 22, 10, '#4f8fd0'], [70, 18, 9, '#6a9a3f'], [30, 52, 11, '#4fb7a5'], [43, 55, 8, '#e8794f'], [62, 51, 9, '#c3a2f2'], [73, 54, 10, '#e8597a'], [28, 86, 10, '#4f8fd0'], [52, 84, 8, G], [62, 87, 11, '#6a9a3f']].map(([x, y, w, f]) => r(x, y, w, (y < 45 ? 41 : y < 78 ? 74 : 105) - y, f, 1)).join('')],
    plant: ['Friendly plant', p('M38 78H82L76 114H44z', '#d9633b') + r(34, 72, 52, 12, '#b9502c', 3) + p('M60 74C40 60 22 60 14 38C40 34 58 50 60 74zM60 74C62 44 74 26 100 24C104 48 84 66 60 74zM58 72C46 48 48 22 60 8C72 22 72 50 62 72z', '#6a9a3f') + l('M59 70V24M56 66L26 44M64 66L92 34', '#47702b', 3)],
    lights: ['String of lanterns', l('M4 14Q60 50 116 14', '#5d7f99', 3) + [[20, 26, '#e8597a'], [46, 35, G], [74, 35, '#5fc7e8'], [100, 26, '#7fc46a']].map(([x, y, f]) => c(x, y + 12, 17, f, 'opacity=".25"') + r(x - 7, y, 14, 20, f, 5) + r(x - 5, y - 3, 10, 4, B)).join('')],
    telescope: ['Telescope', l('M60 62L34 112M60 62L86 112M60 62V112', B, 6) + `<g transform="rotate(-28 60 54)">${r(18, 42, 46, 22, '#3f78c9', 4)}${r(62, 38, 34, 30, '#2f5fa5', 4)}${r(94, 35, 8, 36, G, 3)}${r(10, 46, 10, 14, G, 3)}</g>`],
    tank: ['Tank with a fish', r(10, 26, 100, 76, '#8fd0e6', 8) + r(10, 90, 100, 16, '#e0c088', 5) + l('M28 90q-6 -14 0 -26q6 -10 0 -20M92 90q6 -10 0 -22', '#4fa06a', 5) + p('M44 60C52 48 68 48 76 58L86 50V68L76 62C68 72 52 72 44 60z', '#f0805e') + c(53, 58, 3, I) + c(40, 44, 3, W) + c(36, 34, 4, W) + r(6, 20, 108, 9, '#5d7f99', 4)],
    drum: ['Big drum', p('M18 44V92C18 112 102 112 102 92V44z', '#e8594f') + e(60, 44, 42, 15, '#f7ead0') + l('M18 56L40 104L60 60L80 104L102 56', G, 4) + l('M50 40L88 10M70 42L30 14', B, 5) + c(88, 10, 5, W) + c(30, 14, 5, W)],
    gold: ['Modest pile of gold', p('M8 108C22 74 42 58 60 54C80 58 100 76 112 108z', '#e0a52c') + [[30, 96], [50, 98], [72, 97], [92, 98], [42, 82], [62, 80], [80, 84], [58, 64]].map(([x, y]) => e(x, y, 11, 6, '#ffd86b') + e(x, y, 6, 3, '#e0a52c')).join('') + p('M78 66l10 -12l10 12l-10 12z', '#5fc7e8')],
    portrait: ['Portrait of you-know-who', null],
    clock: ['Clock that is nearly right', r(36, 30, 48, 84, B, 8) + c(60, 34, 30, '#9a6438') + c(60, 34, 23, W) + l('M60 34V20M60 34L70 40', I, 4) + r(46, 70, 28, 36, '#4a2d18', 4) + l('M60 70V92', G, 3) + c(60, 95, 7, G)],
    slide: ['Slide', l('M22 112V34M40 112V34', '#4f8fd0', 6) + l('M22 52H40M22 70H40M22 88H40', '#4f8fd0', 5) + p('M36 26H54C70 50 80 96 116 98V112C70 114 62 66 36 40z', '#e8597a') + l('M22 34V18H50', '#4f8fd0', 6)],
    hammock: ['Hammock', l('M12 112L22 24M108 112L98 24', B, 7) + p('M22 40C36 96 84 96 98 40C88 66 32 66 22 40z', '#4fb7a5') + l('M34 58Q60 92 86 58M42 66Q60 84 78 66', W, 4)],
    stars: ['Hanging stars', l('M24 0V34M60 0V62M96 0V26', '#a9c0cb', 2.500) + star(24, 48, 17, G) + star(60, 78, 20, '#ffe9a8') + star(96, 40, 16, '#f7b7c8')],
    tea: ['Tea for two', e(60, 62, 48, 13, '#9a6438') + l('M60 70V108M40 112H80', B, 8) + p('M40 32H70C72 54 64 60 55 60S38 54 40 32z', W) + l('M70 38q14 0 4 16M40 40l-12 -6', W, 5) + r(46, 26, 18, 6, '#e8597a', 3) + p('M80 48h16c0 12 -16 12 -16 0z', '#e8597a') + p('M16 50h16c0 12 -16 12 -16 0z', '#4f8fd0')],
    window: ['Round window', c(60, 60, 52, B) + c(60, 60, 43, '#33407a') + c(76, 44, 12, '#ffe08a') + star(40, 44, 6, W) + star(52, 82, 5, W) + star(84, 76, 5, W) + l('M60 17V103M17 60H103', B, 6)],
    globe: ['Lava globe', c(60, 52, 40, '#5b2a5e') + p('M36 70C30 50 50 48 52 60C56 76 74 74 72 56C70 36 88 40 90 56C88 78 72 90 58 90C48 90 40 82 36 70z', '#f58b45') + c(52, 34, 8, '#f58b45') + c(72, 28, 5, G) + p('M34 90H86L94 112H26z', B)],
    kitebig: ['Kite for the wall', p('M60 4L100 44L60 94L20 44z', '#4f8fd0') + p('M60 4L100 44H60z', '#f4d35e') + p('M60 94L20 44H60z', '#e8794f') + l('M60 94q14 8 4 22', '#e8597a', 5)]
  };
  window.thingSVG = (id, inner) => { const a = id === 'portrait' ? r(14, 8, 92, 104, G, 6) + r(23, 17, 74, 86, '#33566f', 2) + `<svg x="23" y="24" width="74" height="78" viewBox="110 -6 170 180">${mineSVG({ mood: 'happy', wear: {}, stage: 'young' }).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>` : LAIR[id]?.[1] || ''; return inner ? a : `<svg viewBox="0 0 120 120" role="img" aria-label="${LAIR[id][0]}">${a}</svg>`; };
  // Lairs, 1000 by 640. Floor from about y 450.
  window.THEMES = [
    { id: 'cave', at: 0, name: 'Cosy cave', svg: r(0, 0, 1000, 640, '#4a3b52') + p('M0 0H1000V640H920C960 420 900 170 760 110C600 50 380 60 240 120C90 190 60 430 90 640H0z', '#352a3f') + p('M90 640C70 520 74 480 80 450C300 420 720 420 926 450C936 500 934 560 920 640z', '#7a6272') + c(500, 250, 190, '#5c4a66') + [[180, 300], [830, 330], [300, 170], [700, 160]].map(([x, y]) => p(`M${x} ${y}l12 -34l14 34l-13 12z`, '#7fe0e0', 'opacity=".8"')).join('') + e(300, 560, 60, 10, '#6a5464') + e(740, 590, 80, 11, '#6a5464') },
    { id: 'tree', at: 4, name: 'Treetop', svg: r(0, 0, 1000, 640, '#a6dcf0') + c(820, 110, 50, '#ffe9a8') + c(80, 90, 150, '#6a9a3f') + c(260, 30, 130, '#7fb04f') + c(930, 40, 150, '#6a9a3f') + c(740, -10, 120, '#7fb04f') + r(130, 60, 70, 420, '#8a5a33') + r(810, 90, 70, 390, '#8a5a33') + r(0, 450, 1000, 190, '#c08a50') + l('M0 512h1000M0 574h1000M240 450v62M560 450v62M860 450v62M120 512v62M430 512v62M720 512v62M300 574v66M640 574v66', '#9a6a38', 5) + l('M0 390H1000M60 390V450M340 390V450M500 390V450M660 390V450M960 390V450', '#9a6a38', 12) },
    { id: 'ship', at: 10, name: 'Sunken ship', svg: r(0, 0, 1000, 640, '#1f6e86') + r(0, 0, 1000, 200, '#2a86a0') + p('M200 0L120 450H320L300 0zM700 0L640 450H860L800 0z', '#8fd6e4', 'opacity=".16"') + l('M70 640V120C200 40 800 40 930 120V640M250 640V80M750 640V80', '#6b4a35', 26) + p('M0 460C300 430 700 430 1000 460V640H0z', '#d9bf8a') + l('M130 460q-16 -40 0 -80q14 -40 0 -80M880 460q16 -50 0 -100q-14 -40 0 -70', '#4fa06a', 14) + [[420, 160, 9], [440, 120, 6], [600, 220, 8], [580, 180, 5], [340, 280, 6]].map(([x, y, q]) => c(x, y, q, '#dff4f8', 'opacity=".7"')).join('') + star(240, 580, 20, '#f0805e') + e(760, 590, 26, 14, '#f4c6b0') },
    { id: 'cloud', at: 20, name: 'Cloud castle', svg: r(0, 0, 1000, 640, '#5a4fa0') + r(0, 240, 1000, 400, '#b978b8') + [[90, 70], [250, 150], [420, 60], [610, 120], [780, 50], [920, 170]].map(([x, y]) => star(x, y, 9, '#fff0c4')).join('') + p('M100 460V190H150V160H180V190H220V160H250V190H300V460zM700 460V150H750V120H780V150H820V120H850V150H900V460z', '#e6d9f2') + p('M180 330a20 26 0 0 1 40 0v40h-40zM780 280a20 26 0 0 1 40 0v40h-40z', '#5a4fa0') + r(300, 330, 400, 130, '#d3c2e6') + [0, 1, 2, 3, 4, 5].map((i) => r(300 + i * 72, 306, 40, 30, '#d3c2e6')).join('') + [40, 200, 380, 560, 740, 920].map((x, i) => c(x, 520 + i % 2 * 16, 110, '#fff')).join('') + r(0, 520, 1000, 120, '#fff') }
  ];
})();

/* ---------- what the rest of the app needs ---------- */
const myself = () => S.mine;
const mineSVG = (opt = {}) => { const m = S.mine; return myDragonSVG(m && { ...m, stage: opt.stage || m.stage }, { wear: wornBy('mine'), ...opt }); };
function wornBy(id) { const w = {}; for (const [k, v] of Object.entries(bag().worn[id] || {})) { const x = wearable(v); if (x) w[k] = x.svg; } return w; }
const dragonForParts = () => S.mine && { name: S.mine.name, stage: S.mine.stage, look: S.mine.look, wear: wornBy('mine') };
const snackCount = () => Object.values(S.mine?.snacks || {}).reduce((a, b) => a + b, 0);
function mineAnswer(concept) { const m = S.mine, k = byId(concept)?.strand; if (!m || !k) return; m.snacks[k] = (m.snacks[k] || 0) + 1; if (m.stage === 'egg') m.warm = Math.min(WARM, m.warm + 1); }
function mineFinish() { const m = S.mine; if (!m) return; m.lessons++; if (m.stage === 'egg') m.warm = WARM; }
const nextTrick = () => TRICKS.find((t) => t[0] > S.mine.lessons);
const lairPoints = () => { const m = S.mine; m.lit = Math.max(m.lit || 0, litCount()); return m.lit - Object.values(m.things).reduce((a, b) => a + b, 0); };

/* ---------- finding, designing and hatching the egg ---------- */
const FOUND = { title: 'Something in the oven', lines: [
  ['toggle', 'oops', '{name}! There is an egg in my bread oven. I did not bake it. I would remember.'],
  ['ottoline', 'calm', 'Now that is a wild egg. No clan at all. One turns up every hundred years or so, and it picks its own person.'],
  ['toggle', 'happy', 'It rolled out, down the hill and stopped at a door. YOUR door. I think you have been picked.'],
  ['ottoline', 'calm', 'An egg listens, you know. Tell it what colour it is, and it will be. Then keep it warm. Nothing warms an egg like a right answer.']] };
function findEgg(done) { talk(FOUND, () => designer('egg', done)); }
const HUENAME = { coral: 'Coral', amber: 'Amber', leaf: 'Leaf green', teal: 'Teal', sky: 'Sky blue', violet: 'Violet', rose: 'Rose', night: 'Night blue', snow: 'Snow', cocoa: 'Cocoa', gold: 'Gold', orange: 'Orange', pink: 'Pink', lilac: 'Lilac', aqua: 'Aqua', lime: 'Lime', cream: 'Cream', berry: 'Berry' };
const SETS = { c: ['Main colour', () => Object.keys(MINE.hue)], a: ['Second colour', () => Object.keys(MINE.glow)], shell: ['Shell', () => MINE.shell], horns: ['Horns and ears', () => MINE.horns], tail: ['Tail', () => MINE.tail], marks: ['Markings', () => MINE.marks] };
function choices(look, keys) {
  return keys.map((k) => `<h3>${SETS[k][0]}</h3><div class="swatches" role="group" aria-label="${SETS[k][0]}">${SETS[k][1]().map((v) => { const on = look[k] === v; if (k === 'c' || k === 'a') return `<button class="dotty" data-set="${k}:${v}" aria-pressed="${on}" aria-label="${HUENAME[v]}" style="background:${k === 'c' ? MINE.hue[v][0] : MINE.glow[v]}"></button>`; return `<button data-set="${k}:${v}" aria-pressed="${on}">${v[0].toUpperCase() + v.slice(1)}</button>`; }).join('')}</div>`).join('');
}
// step 'egg': shell, colours and name. step 'hatch': what came out of it.
function designer(step, done) {
  const layer = $('#layer'), egg = step === 'egg', look = egg ? { c: 'teal', a: 'gold', shell: 'dots', horns: 'points', tail: 'leaf', marks: 'spots' } : S.mine.look, name = egg ? '' : S.mine.name;
  const art = () => egg ? eggSVG(look) : mineSVG({ mood: 'happy', wear: {} });
  layer.innerHTML = `<div class="goal design" role="dialog" aria-label="${egg ? 'Your egg' : 'Your dragon'}"><div class="sheet"><div class="look"><div class="pic">${art()}</div></div><div class="pick"><h1>${egg ? 'Your egg' : `Hello, ${esc(name)}`}</h1><div class="sets">${choices(look, egg ? ['c', 'a', 'shell'] : ['horns', 'tail', 'marks'])}</div>
    ${egg ? '<h3><label for="dn">Name your dragon</label></h3><input id="dn" type="text" maxlength="16" autocomplete="off" autocapitalize="words"><p id="dnmsg" role="status"></p>' : '<p>You can change any of this later, in the lair.</p>'}<div class="row"><button class="btn" data-made>${egg ? 'This is my egg' : 'Perfect'}</button></div></div></div></div>`;
  layer.querySelectorAll('[data-set]').forEach((b) => b.onclick = () => { const [k, v] = b.dataset.set.split(':'); look[k] = v; b.parentNode.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); $('.pic').innerHTML = art(); if (!egg) save(); });
  $('[data-made]').onclick = () => {
    if (egg) {
      const n = $('#dn').value.trim(); if (!n) { $('#dnmsg').textContent = 'Every egg needs a name. Anything you like.'; return $('#dn').focus(); }
      S.mine = { name: n, look, stage: 'egg', warm: 0, snacks: {}, fed: 0, lessons: 0, liked: {}, theme: 'cave', things: {}, placed: [], fav: STRANDS[[...n].reduce((a, ch) => a + ch.charCodeAt(0), 0) % STRANDS.length] };
    }
    save(); layer.innerHTML = ''; done?.();
  };
}
function hatch(done) {
  const m = S.mine, layer = $('#layer'); let n = 0;
  const draw = () => { layer.innerHTML = `<div class="goal hatch" role="dialog" aria-label="The egg is hatching"><h1>${['The egg is moving!', 'It cracked!', 'Something is looking out…'][n]}</h1><button class="eggy" data-tap aria-label="Tap the egg">${eggSVG(m.look, n + 1)}</button><p>${['Tap it, gently.', 'Tap it again.', 'Once more!'][n]}</p></div>`;
    $('[data-tap]').onclick = () => { if (++n < 3) return draw(); m.stage = 'hatchling'; bag().buddy = 'mine'; bag().worn.mine ||= {}; save();
      layer.innerHTML = `<div class="goal hatch"><h1>${esc(m.name)}!</h1><div class="eggy born">${mineSVG({ mood: 'happy' })}</div><p>Awake for four seconds and already pleased with you.</p><button class="btn" data-on>Have a proper look</button></div>`; $('[data-on]').onclick = () => designer('hatch', done); $('[data-on]').focus({ preventScroll: true }); };
    $('[data-tap]').focus({ preventScroll: true }); };
  draw();
}

/* ---------- the lair ---------- */
let denTab = 'snacks', denSay = '', holding = null;
const pickOf = (a) => a[Math.floor(Math.random() * a.length)];
function growth() {
  const m = S.mine; if (m.stage === 'egg') return [m.warm, WARM, `Right answers warm the egg. ${WARM - m.warm} more and something happens.`];
  if (m.stage === 'grown') return [1, 1, `Fully grown, and still fits on your lap, according to ${m.name}.`];
  const goal = m.stage === 'hatchling' ? YOUNG : GROWN; return [m.fed, goal, `${goal - m.fed} more ${goal - m.fed === 1 ? 'snack' : 'snacks'} until ${m.name} grows.`];
}
function showDen() {
  const m = S.mine; if (!m) return showMap(); const egg = m.stage === 'egg'; if (egg) denTab = 'shell'; else if (denTab === 'shell') denTab = 'snacks';
  const theme = THEMES.find((t) => t.id === m.theme) || THEMES[0], [got, need, line] = growth(), mates = bag().friends, day = Math.floor(Date.now() / 864e5), mate = mates[day % mates.length], points = lairPoints(); holding = null;
  const tabs = egg ? { shell: 'The egg' } : { snacks: `Snacks${snackCount() ? ` (${snackCount()})` : ''}`, tricks: 'Tricks', lair: `Lair${points ? ` (${points} new)` : ''}`, looks: 'Looks' };
  if (!denSay) denSay = egg ? 'It is warm, and it hums when you come in.' : pickOf([`${m.name} was hoping it was you.`, `${m.name} has been practising looking fierce.`, `${m.name} has something to show you. It is a stick.`]);
  render(topbar(`${m.name}’s lair`, true, egg ? '' : '<button class="btn quiet" data-go="dragons">Dress up</button>') + `<div class="den"><div class="scene"><svg class="room" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${theme.name}"><g>${theme.svg}</g><g id="put">${m.placed.map((s, i) => `<g class="th" data-i="${i}" transform="${T2(s)}">${thingSVG(s.id, true)}</g>`).join('')}</g></svg>
      ${mate && !egg ? `<button class="mate" data-mate="${mate}" aria-label="${esc(friend(mate).name)}">${friendSVG(mate, { mood: 'happy', wear: bag().worn[mate] })}</button>` : ''}<button class="me ${m.stage}" data-pet aria-label="${esc(m.name)}">${egg ? eggSVG(m.look, 0) : mineSVG({ mood: 'happy' })}</button><p class="say" role="status">${esc(denSay)}</p></div>
    <div class="side"><div class="grow-bar"><div class="bar wide"><i style="width:${Math.min(100, got / need * 100)}%"></i></div><p>${esc(line)}</p></div><div class="tabs" role="group" aria-label="What to do">${Object.entries(tabs).map(([k, n]) => `<button data-den="${k}" aria-pressed="${k === denTab}">${n}</button>`).join('')}</div><div class="panel-in">${denPanel()}</div></div></div>`, 'den');
  if (denTab === 'lair') roomDrag();
}
const T2 = (s) => `translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) scale(${s.z}) translate(-60 -60)`;
function denPanel() {
  const m = S.mine;
  if (denTab === 'shell') return `<div class="sets">${choices(m.look, ['c', 'a', 'shell'])}</div>`;
  if (denTab === 'looks') return `<div class="sets">${choices(m.look, ['c', 'a', 'horns', 'tail', 'marks'])}</div>`;
  if (denTab === 'snacks') return `<div class="snacks">${STRANDS.map((k) => { const n = m.snacks[k] || 0; return `<button data-feed="${k}" ${n ? '' : 'disabled'}>${snackSVG(k)}<b>${SNACK[k]}</b><small>${n ? `${n} to give` : `From ${ISLE_NAMES[k]}`}${m.liked[k] ? `, ${m.liked[k]}` : ''}</small></button>`; }).join('')}</div><p class="fine">Every right answer earns a snack. Each island has its own kind.</p>`;
  if (denTab === 'tricks') { const nt = nextTrick(); return `<div class="tricks">${TRICKS.map(([at, n]) => at <= m.lessons ? `<button data-trick="${n}">${n}</button>` : `<div class="no">${n === nt[1] ? `${n}: ${plural(at - m.lessons, 'more lesson')}` : '?'}</div>`).join('')}</div><p class="fine">Everything you finish, from a game to a lantern, is a flying lesson.</p>`; }
  const pts = lairPoints();
  return `<p>${pts > 0 ? `Pick ${pts === 1 ? 'something' : `${pts} things`} for the lair.` : 'Light a lantern to pick something new for the lair.'} ${m.placed.length ? 'Drag things to move them.' : ''}</p><div class="tools"><button class="btn quiet" data-th="big" disabled>Bigger</button><button class="btn quiet" data-th="small" disabled>Smaller</button><button class="btn quiet" data-th="away" disabled>Put away</button></div>
    <div class="things">${Object.keys(LAIR).map((id) => { const own = m.things[id] || 0, spare = own - m.placed.filter((s) => s.id === id).length; return `<button data-thing="${id}" ${spare > 0 || pts > 0 ? '' : 'disabled'}>${thingSVG(id)}<b>${LAIR[id][0]}</b>${spare > 0 ? '<small>In the cupboard</small>' : ''}</button>`; }).join('')}</div>
    <h3>Move house</h3><div class="swatches">${THEMES.map((t) => m.lit >= t.at ? `<button data-theme="${t.id}" aria-pressed="${t.id === m.theme}">${t.name}</button>` : `<button disabled>${t.name}: ${plural(t.at - m.lit, 'more lantern')}</button>`).join('')}</div>`;
}
function roomDrag() {
  const m = S.mine, svg = $('.room'), at = (e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; }; let d = null; $('.scene').classList.add('fix');
  svg.onpointerdown = (e) => { const g = e.target.closest('.th'); if (!g) return hold(null); const s = m.placed[+g.dataset.i], [x, y] = at(e); d = { s, g, dx: s.x - x, dy: s.y - y }; hold(s, g); try { svg.setPointerCapture(e.pointerId); } catch {} };
  svg.onpointermove = (e) => { if (!d) return; const [x, y] = at(e); d.s.x = Math.min(970, Math.max(30, x + d.dx)); d.s.y = Math.min(610, Math.max(30, y + d.dy)); d.g.setAttribute('transform', T2(d.s)); };
  svg.onpointerup = svg.onpointercancel = () => { if (d) save(); d = null; };
}
function hold(s, g) { holding = s ? { s, g } : null; document.querySelectorAll('.th.on').forEach((x) => x.classList.remove('on')); g?.classList.add('on'); document.querySelectorAll('[data-th]').forEach((b) => { b.disabled = !s; }); }
function say(t) { denSay = t; const p = $('.say'); if (p) p.textContent = t; }

function feed(k, from) {
  const m = S.mine; if (!m.snacks[k]) return; m.snacks[k]--; m.fed++;
  const n = m.name, fav = k === m.fav; if (!m.liked[k]) m.liked[k] = fav ? 'the favourite!' : 'liked';
  const up = m.stage === 'hatchling' && m.fed >= YOUNG ? 'young' : m.stage === 'young' && m.fed >= GROWN ? 'grown' : null; if (up) m.stage = up; save();
  const a = from?.querySelector('svg')?.getBoundingClientRect(), b = $('.me').getBoundingClientRect(), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  denSay = up ? '' : fav ? pickOf([`${n} did a little dance. This is the best food there is.`, `${n} asked if there is any more of that. Politely, for a dragon.`]) : pickOf([`${n} ate it in one go.`, `${n} says thank you, with a burp.`, `Crunch. ${n} looks round for the next one.`, `${n} sniffed it, thought about it, and ate the plate.`]);
  const then = () => { if (screen !== 'den') return; showDen(); if (!calm) $('.me').animate([{ transform: 'none' }, { transform: 'scale(1.06, .92)' }, { transform: 'scale(.96, 1.06)' }, { transform: 'none' }], { duration: 420 }); if (up) grew(); };
  if (calm || !a) return then();
  const f = document.createElement('div'); f.className = 'flying-snack'; f.innerHTML = snackSVG(k); f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px`; document.body.append(f); document.querySelectorAll('[data-feed]').forEach((x) => { x.disabled = true; });
  f.animate([{ transform: 'none' }, { transform: `translate(${(b.left + b.width * .74 - a.left - a.width / 2) * .6}px, ${b.top - a.top - 60}px)`, offset: .6 }, { transform: `translate(${b.left + b.width * .74 - a.left - a.width / 2}px, ${b.top + b.height * .4 - a.top - a.height / 2}px) scale(.3)` }], { duration: 520, easing: 'ease-in-out' }).onfinish = () => { f.remove(); then(); };
}
function grew() {
  const m = S.mine, layer = $('#layer');
  layer.innerHTML = `<div class="goal hatch" role="dialog"><h1>${esc(m.name)} grew!</h1><div class="eggy born">${mineSVG({ mood: 'happy' })}</div><p>${m.stage === 'young' ? 'Longer legs, bigger wings, and the same opinion of you.' : 'All grown up. The wings alone need their own cupboard.'}</p><button class="btn" data-on>Hooray</button></div>`;
  $('[data-on]').onclick = () => { layer.innerHTML = ''; }; $('[data-on]').focus({ preventScroll: true });
}
let trickBusy = false;
function trick(name) {
  const me = $('.me'), n = S.mine.name; if (trickBusy) return;
  say({ Hop: `${n} left the ground. Both feet!`, Flap: 'Mind the ornaments.', Spin: `${n} is dizzy and proud.`, Glide: `${n} meant to land there.`, Loop: 'All the way round!', 'Barrel roll': 'Do not try this with a barrel.', 'Star trail': 'Those will need sweeping up.', 'Smoke rings': 'Three perfect rings and one square one.', 'Real fire': 'Toggle is going to be so jealous.', 'Fog dive': `Where did ${n} go?` }[name]);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const air = !['Hop', 'Spin', 'Smoke rings', 'Real fire'].includes(name), w = $('.scene').clientWidth, h = $('.scene').clientHeight; trickBusy = true;
  let up = true; const flap = air && setInterval(() => { up = !up; me.innerHTML = mineSVG({ pose: 'fly', wing: up ? 'up' : 'down', mood: 'happy' }); }, 150); if (air) { me.innerHTML = mineSVG({ pose: 'fly', mood: 'happy' }); me.classList.add('air'); }
  const o = 'translate(0, 0)', f = {
    Hop: [[o, `translate(0, ${-h * .16}px)`, o, `translate(0, ${-h * .24}px) rotate(-6deg)`, o], 1100], Spin: [[`${o} scaleX(1)`, `${o} scaleX(-1)`, `${o} scaleX(1)`, `${o} scaleX(-1)`, `${o} scaleX(1)`], 1000],
    Flap: [[o, `translate(0, ${-h * .28}px)`, `translate(0, ${-h * .24}px)`, `translate(0, ${-h * .3}px)`, o], 1900], Glide: [[o, `translate(${-w * .3}px, ${-h * .4}px)`, `translate(${w * .28}px, ${-h * .2}px) rotate(8deg)`, o], 2400],
    Loop: [[o, `translate(${w * .2}px, ${-h * .2}px) rotate(-60deg)`, `translate(0, ${-h * .46}px) rotate(-180deg)`, `translate(${-w * .2}px, ${-h * .2}px) rotate(-290deg)`, `${o} rotate(-360deg)`], 2000], 'Barrel roll': [[o, `translate(${-w * .26}px, ${-h * .3}px)`, `translate(0, ${-h * .34}px) rotateX(180deg)`, `translate(${w * .26}px, ${-h * .3}px) rotateX(360deg)`, `${o} rotateX(360deg)`], 2200],
    'Star trail': [[o, `translate(${-w * .3}px, ${-h * .3}px)`, `translate(0, ${-h * .45}px)`, `translate(${w * .3}px, ${-h * .25}px)`, o], 2600], 'Smoke rings': [[o, 'scale(1.05, .95)', o, 'scale(1.05, .95)', o], 1800], 'Real fire': [[o, 'rotate(-7deg)', 'rotate(4deg)', 'rotate(4deg)', o], 1800],
    'Fog dive': [[o, `translate(0, ${-h * .45}px)`, `translate(0, ${h * .5}px)`, `translate(${w * .2}px, ${-h * .5}px)`, o], 2600] }[name];
  const puff = (html, x, y, k, ms) => { const e = document.createElement('div'); e.className = 'puff'; e.innerHTML = html; e.style.cssText = `left:${x}px;top:${y}px`; $('.scene')?.append(e); e.animate(k, { duration: ms, easing: 'ease-out' }).onfinish = () => e.remove(); };
  const scene = $('.scene'), spot = (fx, fy) => { const a = me.getBoundingClientRect(), b = scene.getBoundingClientRect(); return [a.left - b.left + a.width * fx, a.top - b.top + a.height * fy]; }; let extra = 0, n2 = 0;
  if (name === 'Star trail') extra = setInterval(() => puff('<svg width="34" viewBox="0 0 24 24"><path d="M12 1l3 7.500 8 .5-6 5 2 8-7-4.500L5 22l2-8-6-5 8-.5z" fill="#ffd35c"/></svg>', ...spot(.1, .5), [{ opacity: 1 }, { opacity: 0, transform: 'translateY(60px) rotate(120deg)' }], 1100), 90);
  if (name === 'Smoke rings') extra = setInterval(() => n2++ < 4 && puff(`<svg width="46" viewBox="0 0 40 40">${n2 === 4 ? '<rect x="7" y="7" width="26" height="26" rx="2" ' : '<circle cx="20" cy="20" r="14" '}fill="none" stroke="#dce8ec" stroke-width="6"/></svg>`, ...spot(.9, .35), [{ opacity: .9, transform: 'scale(.4)' }, { opacity: 0, transform: 'translate(120px, -90px) scale(1.9)' }], 1700), 380);
  if (name === 'Real fire') extra = setInterval(() => puff('<svg width="60" viewBox="0 0 60 40"><path d="M2 20C16 2 40 2 58 20C40 38 16 38 2 20z" fill="#f58b45"/><path d="M4 20C16 10 30 10 42 20C30 30 16 30 4 20z" fill="#ffd35c"/></svg>', ...spot(.88, .38), [{ opacity: 1, transform: 'scale(.4)' }, { opacity: 0, transform: `translate(130px, ${Math.random() * 40 - 10}px) scale(1.5)` }], 520), 70);
  me.animate(f[0].map((transform) => ({ transform })), { duration: f[1], easing: 'ease-in-out' }).onfinish = () => { clearInterval(flap); clearInterval(extra); trickBusy = false; if (screen === 'den' && me.isConnected) { me.classList.remove('air'); me.innerHTML = mineSVG({ mood: 'happy' }); } };
}
document.addEventListener('click', (e) => {
  const x = e.target.closest('[data-den],[data-feed],[data-trick],[data-thing],[data-theme],[data-th],[data-pet],[data-mate],.den [data-set]'); if (!x || !S.mine || screen !== 'den') return; const d = x.dataset, m = S.mine;
  if (d.den) { denTab = d.den; showDen(); } else if (d.feed) feed(d.feed, x); else if (d.trick) trick(d.trick);
  else if (d.theme) { m.theme = d.theme; save(); showDen(); }
  else if (d.set) { const [k, v] = d.set.split(':'); m.look[k] = v; save(); const y = $('.panel-in').scrollTop; showDen(); $('.panel-in').scrollTop = y; }
  else if (d.thing) {
    const y = $('.panel-in').scrollTop, spare = (m.things[d.thing] || 0) - m.placed.filter((s) => s.id === d.thing).length; if (spare < 1) { if (lairPoints() < 1) return; m.things[d.thing] = (m.things[d.thing] || 0) + 1; }
    const high = ['lights', 'stars', 'window', 'portrait', 'kitebig'].includes(d.thing); m.placed.push({ id: d.thing, x: 200 + m.placed.length * 173 % 620, y: high ? 170 : d.thing === 'rug' ? 500 : 420, z: 1.5 }); save(); denSay = pickOf([`${m.name} has already knocked it over once.`, `${m.name} approves.`, 'Very grand.']); showDen(); $('.panel-in').scrollTop = y; hold(m.placed.at(-1), $('#put').lastElementChild);
  }
  else if (d.th && holding) { const { s, g } = holding; if (d.th === 'away') { m.placed.splice(m.placed.indexOf(s), 1); save(); return showDen(); } s.z = d.th === 'big' ? Math.min(3.2, s.z * 1.2) : Math.max(.7, s.z / 1.2); g.setAttribute('transform', T2(s)); save(); }
  else if (d.mate) say(`${friend(d.mate).name} came to visit. ${friend(d.mate).bio}`);
  else if ('pet' in d && !trickBusy) {
    say(m.stage === 'egg' ? pickOf(['It wobbled!', 'Tap. Tap. Something tapped back.', 'The humming got louder.']) : pickOf([`${m.name} leaned on you. Dragons are heavier than they look.`, `That is the good spot, behind the horns.`, `${m.name} is trying to purr. It sounds like a kettle.`, `${m.name} wants you to know that this is a very good day.`]));
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) x.animate([{ transform: 'none' }, { transform: 'rotate(-5deg)' }, { transform: 'rotate(5deg)' }, { transform: 'rotate(-3deg)' }, { transform: 'none' }], { duration: 500 });
  }
});
