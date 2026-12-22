/* Cut-paper map of the islands and the treasures in the hoard. */
(function () {
  const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  const r = (x, y, w, h, f, q = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
  const c = (x, y, q, f, o = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${o}/>`;
  const l = (d, s, w) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const G = '#f6b93b';
  const base = (top, low) => p('M-118 34C-96 8 -40 0 6 0S104 10 120 34C110 62 60 70 0 70S-108 62 -118 34z', low) + p('M-118 30C-96 4 -40 -6 6 -6S104 6 120 30C100 50 50 52 0 52S-100 50 -118 30z', top);
  // each island is drawn around 0,0 with its ground at about y 10
  const ISLE = {
    number: base('#b9583a', '#7c3526') + p('M-80 14C-80 -40 -10 -40 -10 14z', '#e58a5c') + p('M-58 14C-58 -14 -32 -14 -32 14z', '#4a2320') + p('M-52 14q7 -22 14 0z', G) + r(-32, -56, 16, 32, '#8f4230') + p('M10 18C10 -62 90 -62 90 18z', '#d9704a') + p('M34 18C34 -20 66 -20 66 18z', '#4a2320') + p('M42 18q8 -30 16 0z', G) + r(66, -70, 18, 38, '#8f4230') + c(-22, -70, 9, '#a9c0cb', 'opacity=".5"') + c(78, -86, 11, '#a9c0cb', 'opacity=".5"') + c(90, -104, 8, '#a9c0cb', 'opacity=".4"'),
    algebra: base('#7b5b9f', '#4d3568') + r(-72, -78, 12, 96, '#c79a63', 3) + r(52, -78, 12, 96, '#c79a63', 3) + r(-82, -84, 156, 12, '#e0b577', 4) + [-46, -30, -14, 2, 18, 34].map((x, i) => r(x, -72, 8, 74, ['#f0a35e', '#d9c6ea', '#7fd0c0'][i % 3])).join('') + [-56, -40, -24].map((y, i) => r(-60, y, 112, 7, ['#5b3f7c', '#8f6bbb', '#5b3f7c'][i])).join('') + r(-60, 0, 112, 8, '#c79a63', 3) + c(88, 10, 13, '#f0a35e') + l('M79 6q9 10 18 1', '#b56a30', 3),
    measurement: base('#2b8f8c', '#14565c') + r(-96, 6, 90, 9, '#c79a63') + [-88, -62, -36, -14].map(x => r(x, 10, 7, 32, '#94693c')).join('') + p('M4 12H100C92 36 80 40 60 40H40C20 40 10 32 4 12z', '#f0805e') + r(48, -78, 7, 90, '#e0b577') + p('M58 -74C92 -50 94 -20 90 0H58z', '#dce8ec') + p('M45 -62L14 0H45z', '#b9cfd8') + r(-80, -46, 40, 52, '#1b6a70') + p('M-88 -46L-60 -74L-32 -46z', '#f0805e') + r(-68, -26, 16, 18, G),
    geometry: base('#4b86c4', '#2a5488') + p('M-94 16L-44 -84L4 16z', '#78aee4') + p('M-44 -84L4 16H-40z', '#5b93cf') + p('M-20 18L36 -112L96 18z', '#9cc6ef') + p('M36 -112L96 18H40z', '#6ea5dd') + r(34, -136, 4, 28, '#e0b577') + p('M38 -136L66 -127L38 -118z', G) + p('M62 -60l22 -14l10 22l-22 14z', '#f4d35e') + l('M72 -42q-4 20 6 34', '#f4d35e', 2),
    statistics: base('#6f9d45', '#3f6330') + [[-84, -14, 28], [-50, -32, 46], [-16, -56, 70], [18, -40, 54], [52, -72, 86]].map(([x, y, h], i) => r(x, y, 28, h, ['#8dbb57', '#a6cc6a'][i % 2], 4) + c(x + 14, y - 4, 12, '#4f8040') + c(x + 7, y - 12, 6, ['#e58fa8', '#fbe08a', '#e58fa8'][i % 3]) + c(x + 21, y - 14, 6, ['#fbe08a', '#e58fa8', '#fff3d0'][i % 3])).join(''),
    probability: base('#4c4688', '#2b2756') + `<g transform="rotate(-8)">` + p('M-46 -66L8 -86L62 -64L8 -42z', '#a59fdc') + p('M-46 -66L8 -42V20L-46 -6z', '#6f68b3') + p('M62 -64L8 -42V20L62 -6z', '#5a549c') + [[-33, -44], [-19, -22], [-5, 0]].map(([x, y]) => c(x, y, 5.5, G)).join('') + [[24, -34], [46, -44], [24, -4], [46, -14], [35, -24]].map(([x, y]) => c(x, y, 5, G)).join('') + `<ellipse cx="8" cy="-64" rx="8" ry="4" fill="${G}"/></g>` + c(-78, 4, 6, G) + c(84, 6, 5, G) + c(-92, -26, 3, G) + c(90, -40, 3, G)
  };
  const POS = { number: [250, 250], algebra: [600, 140], measurement: [958, 250], geometry: [985, 512], statistics: [600, 610], probability: [222, 520] };
  const TALL = { number: [205, 270], algebra: [610, 270], measurement: [205, 560], geometry: [612, 560], statistics: [205, 820], probability: [612, 820] };
  const NAMES = { number: 'Ovenmoor', algebra: 'Loomhaven', measurement: 'Plumbline Quay', geometry: 'Highcorner', statistics: 'Tallygarden', probability: 'Maybe Rock' };
  const puff = (o) => o <= .02 ? '' : `<g class="puffs" opacity="${o}">` + [[-104, 6, 38], [-62, -18, 44], [-8, -30, 50], [48, -22, 46], [96, 2, 40], [-40, 24, 42], [30, 28, 44]].map(([x, y, q], i) => c(x, y, q, i % 2 ? '#8ea9b6' : '#a9c0cb')).join('') + '</g>';

  function lamp(share, at) {
    const len = 900;
    return `<g transform="translate(${at})">` + (share > 0 ? `<g class="beam" opacity="${.12 + .28 * share}">` + p(`M0 -108L${len} ${-108 - len * (.05 + .12 * share)}V${-108 + len * (.05 + .12 * share)}z`, G) + p(`M0 -108L${-len} ${-108 - len * (.05 + .12 * share)}V${-108 + len * (.05 + .12 * share)}z`, G) + '</g>' : '')
      + p('M-86 44C-60 14 60 10 88 44C70 70 -66 72 -86 44z', '#33566f') + p('M-28 34L-18 -82H18L28 34z', '#dce8ec') + p('M-24.500 -6L-21.500 -40H21.500L24.500 -6z', '#e8794f') + r(-28, -90, 56, 10, '#1b3550', 3) + r(-17, -124, 34, 36, share > 0 ? G : '#5d7788', 4) + p('M-26 -124L0 -148L26 -124z', '#1b3550') + p('M-8 34V14a8 8 0 0 1 16 0V34z', '#1b3550') + '</g>';
  }
  window.mapSVG = (stats, share, tall) => {
    const pos = tall ? TALL : POS;
    const wave = (y, f, a, k) => { let d = `M-1200 ${y}`; for (let x = -1200; x < 2400; x += 120) d += `q30 ${-a} 60 0t60 0`; return p(d + 'V1800H-1200z', f, `class="wave w${k}"`); };
    const stars = [[90, 60], [180, 110], [330, 50], [430, 92], [770, 52], [860, 104], [1010, 60], [1120, 110], [40, 150], [1170, 40], [-120, 90], [-240, 40], [1330, 80], [1420, 150]].map(([x, y], i) => c(x, y, i % 3 ? 2 : 3.2, '#dce8ec', 'opacity=".7"')).join('');
    let s = stars + wave(190, '#183c55', 12, 1) + wave(330, '#1a465f', 14, 2) + wave(470, '#1d5069', 15, 3) + wave(620, '#205b73', 16, 4) + wave(780, '#22617a', 16, 4) + lamp(share, tall ? '408 400' : '600 424');
    for (const k of ['algebra', 'number', 'measurement', 'probability', 'geometry', 'statistics']) {
      const [x, y] = pos[k], t = stats[k] || { lit: 0, total: 0 }, f = t.total ? t.lit / t.total : 0;
      const label = t.total ? `${t.lit} of ${t.total} lanterns lit` : 'fogbound';
      s += `<g class="isle" data-isle="${k}" role="button" tabindex="0" aria-label="${NAMES[k]}, ${label}" transform="translate(${x} ${y})"><g class="lift">${ISLE[k]}${puff(.74 * (1 - f))}</g>`
        + `<text y="92" class="iname">${NAMES[k]}</text><text y="114" class="icount">${label}</text></g>`;
    }
    return `<svg class="map" viewBox="${tall ? '0 60 820 890' : '0 0 1200 740'}" preserveAspectRatio="xMidYMid meet">${s}</svg>`;
  };
  window.ISLE_NAMES = NAMES;
  window.isleSVG = (k) => `<svg viewBox="-125 -145 250 220" aria-hidden="true">${ISLE[k]}</svg>`;
  window.lanternSVG = (state) => {
    const f = state === 'lit' ? G : state === 'flicker' ? '#a8752a' : '#34536b';
    return `<svg viewBox="0 0 48 64" aria-hidden="true">${state === 'lit' ? c(24, 36, 24, G, 'opacity=".22"') : ''}${l('M16 14a8 9 0 0 1 16 0', '#a9c0cb', 3)}${r(11, 14, 26, 7, '#a9c0cb', 3)}${r(13, 21, 22, 28, f, 5)}${r(10, 49, 28, 7, '#a9c0cb', 3)}${state === 'unseen' ? '' : p('M24 27c6 7 7 10 7 13a7 7 0 0 1 -14 0c0 -3 1 -6 7 -13z', state === 'lit' ? '#fff6dc' : '#e8794f')}</svg>`;
  };
  const T = (body) => `<svg viewBox="0 0 100 100" aria-hidden="true">${body}</svg>`;
  window.TREASURES = [
    { id: 'button', name: 'Admiral’s button', price: 15, note: 'Fell off an admiral. He has not noticed.', svg: T(c(50, 52, 34, G) + c(50, 52, 25, '#d99a1f') + [[42, 44], [58, 44], [42, 60], [58, 60]].map(([x, y]) => c(x, y, 5, '#5b3a00')).join('')) },
    { id: 'glass', name: 'Sea glass', price: 25, note: 'Makes everything look like Tuesday.', svg: T(p('M22 58L38 22L70 26L84 56L62 82L34 78z', '#4fb7a5') + p('M38 22L70 26L54 50z', '#8edccb') + p('M54 50L84 56L62 82z', '#2f8c80')) },
    { id: 'bell', name: 'Harbour bell', price: 40, note: 'Rings twice. Nobody knows why twice.', svg: T(r(45, 12, 10, 12, '#94693c', 3) + p('M50 20C28 20 30 52 18 70H82C70 52 72 20 50 20z', '#e0a63a') + r(14, 68, 72, 9, '#b97f1f', 4) + c(50, 84, 8, '#7a4d2c')) },
    { id: 'teapot', name: 'Teapot with opinions', price: 60, note: 'Whistles when you are wrong. Also when you are right.', svg: T(p('M20 54C4 40 14 34 26 44z', '#d9633b') + l('M78 44c18 -4 16 24 -2 24', '#a8432a', 7) + p('M22 50C22 24 80 24 80 52C80 84 22 84 22 50z', '#d9633b') + r(38, 24, 26, 8, '#a8432a', 4) + c(51, 20, 6, G) + c(42, 52, 4, '#2a1c00') + c(60, 52, 4, '#2a1c00')) },
    { id: 'compass', name: 'Quillan’s spare compass', price: 85, note: 'Points at Quillan.', svg: T(c(50, 52, 36, '#c79a63') + c(50, 52, 28, '#f1f6f7') + p('M50 28L58 52L50 76L42 52z', '#a9c0cb') + p('M50 28L58 52H42z', '#e8794f') + c(50, 52, 4, '#14283c')) },
    { id: 'jar', name: 'Jar of small storms', price: 120, note: 'Do not shake before breakfast.', svg: T(r(26, 26, 48, 60, '#5b9bdb', 12) + r(30, 16, 40, 12, '#c79a63', 4) + c(42, 46, 10, '#dce8ec') + c(55, 42, 12, '#dce8ec') + c(62, 50, 8, '#dce8ec') + p('M50 54L42 70H50L46 82L60 64H51L56 54z', G)) },
    { id: 'kite', name: 'Kitefolk kite', price: 160, note: 'Comes with its own wind.', svg: T(p('M50 8L78 40L50 78L22 40z', '#4f8fd0') + p('M50 8L78 40H50z', '#f4d35e') + p('M50 78L22 40H50z', '#e8794f') + l('M50 78q12 8 2 16', '#dce8ec', 3)) },
    { id: 'crown', name: 'A crown, slightly bent', price: 220, note: 'Toggle sat on it. It is better now.', svg: T(p('M16 76L12 32L34 52L50 20L66 50L90 28L84 76z', G) + r(16, 70, 68, 12, '#d99a1f', 3) + c(50, 60, 6, '#d9633b') + c(30, 64, 4, '#4f8fd0') + c(70, 63, 4, '#6a9a3f')) }
  ];
})();
