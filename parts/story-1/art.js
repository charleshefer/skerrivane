/* Cut-paper pictures for the story: flat shapes, no outlines. Lamp gold is only for lit things.
   The seventh light has a colour of its own (GREEN). Keep what matters inside x 170-1030, y 130-570: the edges get cropped. */
const ART = (() => {
  const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`, R = (x, y, w, h, f, r = 0, a = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${a}/>`;
  const C = (x, y, r, f, a = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`, L = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const G = (x, y, s, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
  const GOLD = '#f6b93b', GREEN = '#9ff0d8', FOG = '#dce8ec', NIGHT = '#0c1a2c';
  const put = (svg, x, y, h) => svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${h * 1.02}" height="${h}" overflow="visible" `);
  const who = (n, mood, x, y, h, flip) => put(dragonSVG(n, { mood, flip }), x, y, h);
  function pet(d, mood, x, y, h, flip) { // her own dragon, or nothing
    if (!d || !window.myDragonSVG) return '';
    const egg = d.stage === 'egg', k = egg ? h * .8 : h;
    return put(myDragonSVG(d, { mood, flip }), x, y + h - k, k) + (egg ? P(`M${x + 2} ${y + h - 30}q${k / 2} 34 ${k} 0l-8 38h-${k - 16}z`, '#7d5ba6') : '');
  }
  const stars = [[60, 40], [150, 210], [190, 90], [330, 145], [420, 60], [560, 170], [640, 40], [700, 125], [790, 195], [880, 70], [980, 150], [1090, 60], [1150, 190]].map(([x, y], i) => C(x, y, i % 3 ? 2 : 3.4, FOG, 'opacity=".7"')).join('');
  const sky = (c = NIGHT) => R(-100, -600, 1400, 2200, c) + stars + G(60, -250, stars) + G(-20, -480, stars);
  function wave(y, amp, len, f, shift = 0) { let d = `M${-200 - shift} ${y}`; for (let x = -200 - shift; x < 1500; x += len) d += `q${len / 4} ${-amp} ${len / 2} 0t${len / 2} 0`; return `<g class="drift" style="animation-duration:${7 + len / 40}s">${P(d + 'V1600H-400z', f)}</g>`; }
  const fog = (x, y, o, k = 1) => `<g class="drift">${G(x, y, P('M0 0q10 -34 52 -28q30 -36 78 -10q50 -18 66 22q44 2 40 26h-226q-22 0 -10 -10z', FOG, `opacity="${o}"`), k)}</g>`;
  const light = (x, y, r, c, cls = '') => `<g class="${cls}">${C(x, y, r * 3, c, 'opacity=".16"')}${C(x, y, r * 1.8, c, 'opacity=".25"')}${C(x, y, r, c)}</g>`;
  const ISLES = [[225, '#d9633b'], [345, '#7d5ba6'], [465, '#1f8a8a'], [585, '#4f8fd0'], [705, '#6a9a3f'], [825, '#4a4585']], SEVEN = 965;
  const isle = (x, y, c, i) => P(`M${x - 56} ${y}q14 -${26 + i % 3 * 8} 40 -${28 + i % 2 * 12}q20 -${22 - i % 3 * 5} 44 ${2 + i % 2 * 6}q24 6 30 ${26 + i % 2 * 6}z`, c, 'opacity=".55"');

  /* ---------- things ---------- */
  const THING = {
    oil: R(10, 26, 60, 54, '#a8432a', 8) + R(26, 12, 28, 16, '#7a2f1e', 4) + P('M40 38q16 20 0 30q-16 -10 0 -30z', '#f3b98a'),
    rope: C(40, 50, 30, '#c98a3a') + C(40, 50, 20, '#94602a') + C(40, 50, 12, '#d9a45a') + C(40, 50, 5, '#5b3a18'),
    buns: P('M4 48h72l-10 32h-52z', '#9a6438') + [[18, 44], [40, 38], [62, 44]].map(([x, y]) => C(x, y, 13, '#e0a75e')).join('') + R(4, 46, 72, 8, '#7a4d2c', 3),
    blanket: R(6, 36, 68, 44, '#7d5ba6', 12) + R(6, 48, 68, 7, '#d9c6ea') + R(6, 63, 68, 7, '#d9c6ea'),
    bell: P('M14 70q8 -8 8 -28q0 -22 18 -22t18 22q0 20 8 28z', '#c9a13f') + C(40, 74, 8, '#8a6c22') + C(40, 16, 6, '#8a6c22'),
    heavy: L('M40 22v52M16 54q4 22 24 22t24 -22M26 34h28', '#8aa0ac', 9) + C(40, 14, 8, '#8aa0ac'),
    chest: R(6, 30, 68, 50, '#7a4d2c', 5) + P('M6 38q0 -20 34 -20t34 20z', '#9a6438') + R(34, 40, 12, 14, FOG, 2)
  };
  const thing = (id, x, y, s) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 80 84" overflow="visible">${THING[id]}</svg>`;
  function boat(x, y, o) { // o: { load, mood, pilot, dragon, tilt, lamp }
    const load = (o.load || []).map((id, i) => thing(id, 176 + (i % 3) * 58, i > 2 ? 14 : 68, 62)).join('');
    return `<g transform="translate(${x} ${y}) rotate(${o.tilt || 0} 200 180)"><g class="bob">` + R(196, -170, 11, 300, '#7a4d2c', 3) + P('M212 -160q130 90 140 210h-140z', FOG) + P('M212 -40q96 24 132 58q6 18 8 32h-140z', '#a9c0cb') + P('M192 -150q-96 90 -106 200h106z', '#c3d3da') +
      who('sprocket', o.pilotMood || 'calm', -14, -28, 190) + load + (o.solo ? '' : who('toggle', o.mood || 'calm', 350, -6, 158, true)) + pet(o.dragon, o.petMood || 'calm', 118, 36, 100) +
      P('M-34 142h540q-24 92 -112 104h-300q-92 -10 -128 -104z', '#9a4a2c') + P('M-34 142h540l-8 24h-522z', '#c96a3f') + `<text x="236" y="212" text-anchor="middle" font-family="Londrina Solid" font-size="30" fill="#f3d9b8">THE NEARLY</text>` + (o.lamp === false ? '' : R(486, 70, 7, 74, '#7a4d2c') + light(489, 62, 13, GOLD, 'glow')) + '</g></g>';
  }
  function balloon(x, y, o) {
    const load = (o.load || []).map((id, i) => thing(id, 148 + (i % 3) * 52, i > 2 ? 216 : 262, 56)).join('');
    const patch = (d, c) => P(d, c);
    return `<g transform="translate(${x} ${y}) rotate(${o.tilt || 0} 226 120)"><g class="bob">` + P('M226 -230c-150 0 -214 96 -200 190c12 84 104 140 160 190h80c56 -50 148 -106 160 -190c14 -94 -50 -190 -200 -190z', '#f4ecd6') + patch('M226 -230c-80 20 -108 110 -96 200c10 80 40 130 66 180h30z', '#d5e8f7') + patch('M226 -230c80 20 108 110 96 200c-6 50 -20 90 -36 120q-30 -60 -60 -60z', '#e8d8ae') +
      L('M80 -90q50 -30 90 10t90 -20M300 -100q40 30 80 0M70 -10q60 30 110 0', '#5b9bdb', 5) + `<text x="332" y="6" font-family="Londrina Solid" font-size="30" fill="#c0442c" transform="rotate(-8 332 6)">HERE?</text>` + L('M186 150L96 262M266 150L356 262M226 150V262', '#7a4d2c', 5) +
      who('quillan', o.pilotMood || 'calm', 22, 158, 160) + load + (o.solo ? '' : who('toggle', o.mood || 'calm', 280, 176, 138, true)) + pet(o.dragon, o.petMood || 'calm', 168, 212, 92) +
      P('M52 318h350l-26 104h-298z', '#94602a') + P('M44 306h366v26h-366z', '#c98a3a') + L('M80 352h292M90 384h272', '#c98a3a', 6) + (o.lamp === false ? '' : light(416, 300, 13, GOLD, 'glow')) + '</g></g>';
  }
  const craft = (o, x, y) => o.with === 'balloon' ? balloon(x - 226, y - 110, o) : boat(x - 236, y - 30, o);
  function clock(x, y, r, h, m) {
    const a = (t, l, w, c) => { const q = t * Math.PI / 180; return L(`M${x} ${y}L${x + l * Math.sin(q)} ${y - l * Math.cos(q)}`, c, w); };
    return C(x, y, r * 1.1, '#7a4d2c') + C(x, y, r, '#f4ecd6') + Array.from({ length: 60 }, (_, i) => { const q = i * Math.PI / 30, k = i % 5 ? .95 : .9; return L(`M${x + r * k * Math.sin(q)} ${y - r * k * Math.cos(q)}L${x + r * .98 * Math.sin(q)} ${y - r * .98 * Math.cos(q)}`, '#14283c', i % 5 ? 1.5 : 4); }).join('') +
      Array.from({ length: 12 }, (_, i) => { const q = (i + 1) * Math.PI / 6; return `<text x="${x + r * .74 * Math.sin(q)}" y="${y - r * .74 * Math.cos(q) + r * .08}" text-anchor="middle" font-family="Andika" font-weight="700" font-size="${r * .22}" fill="#14283c">${i + 1}</text>`; }).join('') +
      a((h % 12 + m / 60) * 30, r * .46, r * .09, '#14283c') + a(m * 6, r * .7, r * .055, '#c0442c') + C(x, y, r * .07, '#14283c');
  }

  /* ---------- scenes ---------- */
  const S = {
    // Top of the Long Lamp. o: { seven: ''|'blink'|'mad'|'off', tapped: [ids], tap, mood, blinks: [n..], sent, otto }
    gallery(o) {
      const lights = [...ISLES.map(([x], i) => [x, 292 - (i % 3) * 6, GOLD]), [SEVEN, 268, GREEN]];
      const dots = (n, x, y, c) => Array.from({ length: n }, (_, i) => C(x + (i % 3) * 26, y + Math.floor(i / 3) * 26, 9, c)).join('');
      const said = (o.blinks || []).map((n, i) => dots(n, 420 + i * 130, 150, GREEN)).join('') + (o.sent ? dots(o.sent, 420 + (o.blinks || []).length * 130, 150, GOLD) : '');
      return sky() + C(180, 165, 30, '#e8eef0', 'opacity=".9"') + C(193, 157, 27, NIGHT) + R(-100, 318, 1400, 1200, '#17324a') + ISLES.map(([x, c], i) => isle(x, 322, c, i)).join('') + wave(340, 5, 200, '#1b3b57', 20) +
        lights.map(([x, y, c], i) => i === 6 && o.seven === 'off' ? '' : light(x, y, i === 6 ? 11 : 8, c, i === 6 ? o.seven || 'glow' : '') + ((o.tapped || []).includes(i) ? `<text x="${x}" y="${y - 32}" text-anchor="middle" font-family="Londrina Solid" font-size="44" fill="${FOG}">${o.tapped.indexOf(i) + 1}</text>` : '')).join('') + said +
        wave(400, 8, 260, '#1d4260', 60) + (o.beam ? P('M600 720L-200 180V420z', GOLD, 'opacity=".12"') + P('M600 720L1400 160V400z', GOLD, 'opacity=".12"') : '') +
        R(-50, 574, 1300, 12, '#7f98a5') + Array.from({ length: 24 }, (_, i) => R(-20 + i * 54, 580, 7, 60, '#5d7683')).join('') + R(-50, 632, 1300, 1000, '#2b4c6b') +
        who('toggle', o.mood || 'calm', 330, 410, 208) + pet(o.dragon, o.mood === 'oops' ? 'calm' : 'happy', 560, 470, 150) +
        (o.tap ? lights.map(([x, y], i) => `<circle data-tap="${i}" role="button" tabindex="0" aria-label="Light ${i + 1}" cx="${x}" cy="${y}" r="56" fill="#fff" fill-opacity="0"/>`).join('') : '');
    },
    // Ottoline's room. o: { otto: mood, mood, book, whistle }
    study(o) {
      const shelf = (y) => R(180, y, 330, 12, '#7a4d2c') + Array.from({ length: 11 }, (_, i) => R(190 + i * 28, y - 62 + (i * 7) % 18, 22, 62 - (i * 7) % 18, ['#a8432a', '#527a35', '#3a70ae', '#7d5ba6', '#c98a3a'][(i * 3 + y) % 5], 2)).join('');
      return R(-100, -600, 1400, 1300, '#2a2f3c') + R(-100, 560, 1400, 1000, '#4a3527') + shelf(250) + shelf(350) + R(610, 150, 170, 170, '#7a4d2c', 85) + `<g>${C(695, 235, 72, NIGHT)}${C(670, 215, 2.5, FOG)}${C(715, 200, 2.5, FOG)}${light(722, 256, 8, GREEN, 'glow')}</g>` +
        C(985, 175, 90, GOLD, 'opacity=".12"') + C(985, 175, 50, GOLD, 'opacity=".2"') + R(973, 150, 24, 44, GOLD, 5) + R(966, 140, 38, 12, '#7a4d2c', 3) + R(982, -600, 5, 742, '#7a4d2c') +
        who('ottoline', o.otto || 'calm', 690, 312, 270, true) + who('toggle', o.mood || 'calm', 205, 372, 200) + pet(o.dragon, 'calm', 400, 440, 140) +
        R(520, 468, 200, 16, '#9a6438', 4) + R(540, 482, 14, 90, '#7a4d2c') + R(688, 482, 14, 90, '#7a4d2c') + P('M600 442h34v18q0 8 -8 8h-18q-8 0 -8 -8z', FOG) + L('M636 448q12 2 2 12', FOG, 4) + (o.whistle ? G(545, 440, P('M0 6h36v-6h10v6a14 14 0 1 1 -20 14h-26z', '#c9a13f'), 1) : '');
    },
    // The oldest page of the logbook.
    page() {
      const tower = (x) => P(`M${x - 34} 440l14 -200h40l14 200z`, '#8a7a60') + R(x - 24, 206, 48, 34, '#b39a5a', 3) + P(`M${x - 34} 206h68l-34 -36z`, '#6b5d48');
      return R(-100, -600, 1400, 2200, '#3a2c22') + G(600, 350, `<g transform="rotate(-2)">` + R(-340, -240, 680, 480, '#e9dcbc', 6) + '</g>') + tower(430) + tower(770) + L('M360 442q60 -8 120 0t120 0t120 0t120 0', '#8a7a60', 5) +
        L('M530 400q30 -70 70 -20t-50 20t90 -40t-60 60t70 -90t-90 50t60 -70t-40 90t80 -30', '#6b5d48', 9) + `<text x="600" y="520" text-anchor="middle" font-family="Andika" font-size="32" fill="#5b4c38" font-style="italic">Come back soon.</text>`;
    },
    // Harbour. o: { with, load, level: 0 right, >0 too heavy, <0 too light, choosing }
    harbour(o) {
      const base = sky('#10223a') + P('M-100 420q120 -130 260 -120t200 120z', '#1b3550') + R(248, 200, 26, 130, '#7f98a5') + light(261, 190, 13, GOLD) + P('M900 420q90 -110 220 -100t200 100z', '#1b3550');
      const off = Math.max(-40, Math.min(54, (o.level || 0) * .9)), jetty = R(-100, 520, 300, 22, '#7a4d2c') + [0, 90, 170].map((x) => R(x, 540, 16, 200, '#5b3a18')).join('');
      if (o.choosing) return base + wave(470, 8, 240, '#17324a') + G(205, 390, boat(0, 0, { solo: true }), .78) + G(690, 262, balloon(0, 0, { solo: true, pilotMood: 'happy' }), .72) + wave(570, 9, 220, '#1d4260', 40);
      if (o.with === 'balloon') return base + wave(520, 8, 240, '#17324a') + P('M-100 600h1400v1000h-1400z', '#24435e') + balloon(374, 170 + off * .9, o);
      return base + wave(470, 8, 240, '#17324a') + boat(390, 318 + off, { ...o, tilt: o.level < 0 ? -7 : 0 }) + jetty + wave(530, 9, 220, '#1d4260', 40);
    },
    // The harbour gate and its clock. o: { with, load, h, m, shut }
    gate(o) {
      const stone = '#4d6675', d = '#3a5160';
      return sky('#10223a') + wave(430, 8, 240, '#17324a') + R(700, 200, 90, 460, stone) + R(1030, 200, 120, 460, stone) + P('M690 210h470v-50h-470z', d) + [0, 1, 2, 3].map((i) => R(690 + i * 124, 130, 62, 36, d)).join('') +
        [0, 1, 2, 3, 4].map((i) => R(806 + i * 48, 210, 14, o.shut ? 360 : 70, '#8aa0ac', 4)).join('') + (o.shut ? R(790, 330, 240, 14, '#8aa0ac') : '') + clock(910, 210, 88, o.h, o.m) +
        G(o.with === 'balloon' ? 215 : 190, o.with === 'balloon' ? 235 : 330, o.with === 'balloon' ? balloon(0, 0, o) : boat(0, 0, o), o.with === 'balloon' ? .8 : .86) + wave(560, 9, 220, '#1d4260', 40);
    },
    // Open water at night. o: { with, load, seven: size 1..4, dark, mood }
    open(o) {
      const n = o.seven || 1, r = [0, 12, 24, 46, 84][n];
      return sky(o.dark ? '#081220' : NIGHT) + wave(400, 6, 240, '#132c43') + light(870, 300 - n * 8, r, GREEN, n === 4 ? 'grow' : 'glow') + P(`M${870 - r} 420h${r * 2}l${r} 300h-${r * 4}z`, GREEN, 'opacity=".13"') + fog(560, 330, .12) + wave(470, 9, 230, '#17364f', 30) +
        G(o.with === 'balloon' ? 210 : 200, o.with === 'balloon' ? 240 : 320, o.with === 'balloon' ? balloon(0, 0, o) : boat(0, 0, o), o.with === 'balloon' ? .8 : .88) + wave(560, 11, 210, '#1d4260', 70) + fog(30, 560, .16, 1.4);
    }
  };
  // A tall frame shows more sky and sea instead of cutting off the sides. `ratio` is width / height of the frame.
  const scene = (name, o, ratio = 1.8) => { const tall = ratio < 880 / 700, h = 880 / ratio; return `<svg viewBox="${tall ? `160 ${350 - h * .53} 880 ${h}` : '0 0 1200 700'}" preserveAspectRatio="xMidYMid slice" ${o.tap ? '' : 'aria-hidden="true"'}>${S[name](o)}</svg>`; };
  return { scene, S, P, R, C, L, G, light, fog, wave, sky, who, pet, put, clock, craft, boat, balloon, thing, GOLD, GREEN, FOG, NIGHT };
})();
