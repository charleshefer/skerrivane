// Cut-paper pictures: flat shapes, no gradients, no outlines. Lamp gold only on things that are lit.
const ART = (() => {
  const W = TRADE_WORLD, path = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  const rect = (x, y, w, h, f, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
  const circ = (x, y, r, f, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}"/>`;
  const GOOD = {
    jam: rect(7, 12, 26, 24, '#c2456b', 6) + rect(9, 5, 22, 7, '#dce8ec', 2) + path('M22 15l-8 10h6l-3 9 9-12h-6l4-7z', '#f7d9e2'),
    rope: circ(20, 20, 16, '#8b68b8') + circ(20, 20, 11, '#644689') + circ(20, 20, 7.5, '#b59ad6') + circ(20, 20, 3.5, '#1b3550') + rect(29, 27, 10, 6, '#8b68b8', 3),
    lantern: path('M13 10q7 -11 14 0h-3q-4 -6 -8 0z', '#a9c0cb') + rect(9, 9, 22, 5, '#a9c0cb', 2) + rect(11, 14, 18, 19, '#f6b93b', 2) + path('M20 17q6 8 0 13q-6 -5 0 -13z', '#fff3cf') + rect(9, 33, 22, 4, '#a9c0cb', 2),
    glass: path('M20 3c9 12 13 17 13 23a13 12 0 0 1 -26 0c0 -6 4 -11 13 -23z', '#a8d0f0') + path('M7.5 24h25a13 12 0 0 1 -25 0z', '#3a70ae') + rect(12, 36, 16, 3, '#9a6438', 1)
  };
  const good = id => `<svg viewBox="0 0 40 40" aria-hidden="true">${GOOD[id]}</svg>`;
  const goodAt = (id, x, y, s) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 40 40">${GOOD[id]}</svg>`;
  const dragon = (who, mood, x, y, h, flip) => dragonSVG(who, { mood, flip }).replace('<svg ', `<svg x="${x}" y="${y}" width="${h * 290 / 284}" height="${h}" `);
  function wave(y, amp, len, fill, shift = 0) {
    let d = `M${-200 - shift} ${y}`;
    for (let x = -200 - shift; x < 1800; x += len) d += `q${len / 4} ${-amp} ${len / 2} 0t${len / 2} 0`;
    return `<g class="drift" style="animation-duration:${7 + len / 40}s">${path(d + 'V500H-400z', fill)}</g>`;
  }
  const stars = [[60, 40], [190, 90], [330, 35], [420, 110], [560, 50], [700, 25], [790, 95], [980, 40], [1090, 105], [1330, 60], [1450, 120], [1240, 25]].map(([x, y], i) => circ(x, y, i % 3 ? 2 : 3.2, '#dce8ec', .7)).join('');
  const lamp = (x, y) => path(`M${x} ${y - 118}L${x - 420} ${y - 175}V${y - 62}z`, '#f6b93b', 'opacity=".13"') + path(`M${x - 20} ${y}l8 -105h24l8 105z`, '#a9c0cb') + rect(x - 16, y - 70, 32, 16, '#7f98a5') + rect(x - 13, y - 128, 26, 24, '#f6b93b', 2) + path(`M${x - 20} ${y - 128}h40l-20 -20z`, '#7f98a5') + path(`M${x - 90} ${y + 20}q40 -40 90 -32q60 4 90 32z`, '#0a1526');
  const isle = c => path('M900 260q40 -90 120 -84q30 -58 110 -48q70 6 104 66q90 6 130 66z', c) + path('M900 260q60 -48 160 -34q110 -40 304 34z', '#0a1526', 'opacity=".35"');
  const fog = (x, y, o) => `<g class="drift">${path(`M${x} ${y}q10 -34 52 -28q30 -36 78 -10q50 -18 66 22q44 2 40 26h-226q-22 0 -10 -10z`, '#dce8ec', `opacity="${o}"`)}</g>`;
  function boat(x, y, cargo, mood, own) {
    const load = cargo.slice(0, 2).map((id, i) => goodAt(id, 134 + i * 46, 62, 46)).join('');
    return `<g transform="translate(${x} ${y})"><g class="bob">` +
      rect(112, -58, 9, 160, '#7a4d2c', 3) + path('M124 -52q86 40 92 118h-92z', '#dce8ec') + path('M124 -2q58 12 84 32q6 18 8 36h-92z', '#a9c0cb') + path('M108 -46q-52 50 -60 112h60z', '#c3d3da') + path('M121 -58l34 9l-34 10z', '#e8794f') +
      (own.includes('bell') ? path('M100 66q0 -16 9 -16t9 16l4 5h-26z', '#f6b93b') : '') +
      dragon('toggle', mood, 6, -6, 124) + load + (own.includes('tarp') ? path('M126 112q8 -34 56 -34q48 0 54 34z', '#1f8a8a') : '') +
      path('M-22 104h290q-14 58 -62 66h-170q-46 -10 -58 -66z', '#9a4a2c') + path('M-22 104h290l-5 16h-280z', '#c96a3f') + rect(56, 132, 34, 22, '#6f331f', 3) + rect(150, 128, 30, 24, '#c98a3a', 2) + '</g></g>';
  }
  function raft(x, y, goods, mood) {
    const stripe = i => path(`M${x + 20 + i * 36} ${y - 96}h36v26q-18 14 -36 0z`, i % 2 ? '#dce8ec' : '#7a2440');
    return `<g class="bob" style="animation-duration:5s">` + rect(x + 26, y - 80, 8, 84, '#7a4d2c') + rect(x + 262, y - 80, 8, 84, '#7a4d2c') + path(`M${x + 20} ${y - 96}l16 -26h220l16 26z`, '#5d1a31') + [0, 1, 2, 3, 4, 5, 6].map(stripe).join('') +
      dragon('fennimore', mood, x + 96, y - 128, 128, true) + rect(x + 24, y - 24, 100, 28, '#9a6438', 3) + goods.map((id, i) => goodAt(id, x + 28 + i * 46, y - 62, 42)).join('') +
      circ(x + 48, y - 58, 0, '#000') + circ(x + 240, y - 56, 24, '#f6b93b', .2) + circ(x + 240, y - 56, 9, '#f6b93b') + rect(x - 10, y, 330, 16, '#c98a3a', 4) + rect(x + 6, y + 14, 298, 12, '#6f4a22', 6) + '</g>';
  }
  // o: { at: 'home' | 'sea' | 'raft', sea, island, cargo, mood, own, rival }
  function scene(o) {
    const sea = o.sea || 'calm', amp = { calm: 7, choppy: 17, squall: 32 }[sea], len = { calm: 220, choppy: 170, squall: 230 }[sea], at = o.at;
    const c = o.island ? W.islands[o.island].colour : W.home || '#d9633b';
    const rain = sea === 'squall' ? Array.from({ length: 34 }, (_, i) => `<path d="M${(i * 97) % 1500} ${(i * 53) % 210}l-9 26" stroke="#a9c0cb" stroke-width="3" opacity=".5" stroke-linecap="round"/>`).join('') : '';
    const cloud = sea !== 'calm' ? fog(250, 80, sea === 'squall' ? .32 : .2) + fog(830, 62, sea === 'squall' ? .36 : .22) : '';
    return `<svg class="${sea}" viewBox="0 0 1500 330" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${rect(-400, -1600, 2400, 2200, sea === 'squall' ? '#101a28' : '#0c1a2c')}${stars}${[1, 2, 3, 4].map(i => `<g transform="translate(${i % 2 ? 1500 : 60} ${-150 * i}) scale(${i % 2 ? -1 : 1} 1)">${stars}</g>`).join('')}${cloud}` +
      (at === 'sea' ? lamp(1120, 236) : `<g transform="translate(${at === 'home' ? -60 : 40} ${at === 'home' ? -8 : 0})">${isle(c)}</g>` + (at === 'home' ? lamp(330, 236) : '')) +
      fog(90, 214, .14) + wave(232, amp * .7, len * .8, '#17324a', 40) + (at === 'raft' ? raft(850, 238, o.stock || [], o.rival || 'calm') : '') + wave(258, amp, len, '#1d4260', 10) +
      boat(at === 'raft' ? 480 : at === 'sea' ? 590 : 640, 118, o.cargo || [], o.mood || 'calm', o.own || []) + wave(284, amp * .8, len * 1.1, '#24526f', 70) + rain + `</svg>`;
  }
  return { good, scene };
})();
