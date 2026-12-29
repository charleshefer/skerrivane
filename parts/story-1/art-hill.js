/* Pictures for chapters 2 and 3: the island, Wick, and Umberlow. Adds to ART.S. */
(() => {
  const { S, P, R, C, L, G, light, fog, wave, sky, who, pet, put, clock, craft, thing, GOLD, GREEN, FOG, NIGHT } = ART;
  const MOSS = '#4f7a4a', MOSS2 = '#3a5f3c', DEEP = '#27452f', BONE = '#e9e4d0';
  const text = (x, y, s, size, c, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="Londrina Solid" font-size="${size}" fill="${c}">${s}</text>`;
  const wick = (mood, x, y, h, flip) => put(dragonSVG('wick', { mood, flip, look: { kind: 'lanternling', young: 1, over: { c: '#dfe9e4', d: '#9dbbb0', l: '#f6faf5', a: '#5fd6b4' } } }), x, y, h);
  const pilot = (o, mood, x, y, h, flip) => who(o.with === 'balloon' ? 'quillan' : 'sprocket', mood, x, y, h, flip);
  const tree = (x, y, k, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${R(-5, -40, 10, 46, '#5b3a18')}${P('M0 -150L38 -60H-38z', DEEP)}${P('M0 -112L46 -24H-46z', MOSS2)}</g>`;
  const tower = (x, y, k, on = 'glow') => G(x, y, P('M-34 0l12 -190h44l12 190z', '#c9d3cf') + P('M-29 -70h58l3 34h-64z', '#5d8f80') + R(-28, -232, 56, 44, '#2a4a44', 3) + light(0, -210, 17, GREEN, on) + P('M-36 -232h72l-36 -38z', '#5d8f80'), k);
  const small = (o, x, y, k) => G(x, y, craft({ ...o, lamp: true }, 236, 120), k); // the boat or balloon, tiny
  const dots = (n, x, y, c, w = 4) => Array.from({ length: n }, (_, i) => C(x + (i % w) * 26, y + Math.floor(i / w) * 26, 9, c)).join('');
  const bun = (x, y) => P(`M${x - 13} ${y}q0 -18 13 -18t13 18z`, '#e0a75e'), biscuit = (x, y) => C(x, y - 8, 10, '#6fa07a') + C(x - 3, y - 11, 2, DEEP) + C(x + 4, y - 6, 2, DEEP);

  Object.assign(S, {
    // The island out of the fog. Look twice at its outline.
    arrive(o) {
      return sky() + fog(480, 200, .1, 1.4) + G(690, 420, P('M-250 0q-20 -70 60 -84q50 -8 80 14q60 -100 190 -104q150 0 200 100q60 40 130 74z', MOSS2) + P('M-250 0q-20 -70 60 -84q50 -8 80 14q-40 30 -30 70z', MOSS) + C(-168, -52, 7, DEEP) + [[-20, -92, .4], [30, -108, .5], [180, -110, .5], [235, -78, .42], [290, -50, .34]].map(([x, y, k]) => tree(x, y, k)).join('') + tower(105, -100, .8)) +
        wave(430, 9, 230, '#17364f', 30) + small(o, o.with === 'balloon' ? 200 : 190, o.with === 'balloon' ? 300 : 380, o.with === 'balloon' ? .6 : .66) + wave(570, 11, 210, '#1d4260', 70) + fog(420, 560, .2, 1.7) + fog(820, 470, .16, 1.2);
    },
    // Four tall white rocks and three gaps, drawn to scale: 90 units to a metre. o: { tap, jam }
    rocks(o) {
      const GAPS = [[2, '2 m'], [2.6, '2 m 60 cm'], [1.9, '1 m 90 cm']]; let x = 190, out = '';
      const claw = (x) => P(`M${x - 6} 520q-10 -210 60 -330q-14 150 14 330z`, BONE) + P(`M${x + 30} 520q0 -180 24 -330q-14 150 14 330z`, '#c9c2a6');
      out += claw(x); x += 64;
      GAPS.forEach(([m, t], i) => { const w = m * 90; out += L(`M${x + 8} 300H${x + w - 14}M${x + 20} 290l-12 10l12 10M${x + w - 26} 290l12 10l-12 10`, FOG, 4) + text(x + w / 2, 284, t, 34, FOG) + (o.tap ? `<rect data-tap="${i}" role="button" tabindex="0" aria-label="Gap of ${t}" x="${x}" y="180" width="${w}" height="400" fill="#fff" fill-opacity="0"/>` : ''); if (o.jam === i) out += ''; x += w; out += claw(x); x += 64; });
      const at = o.at == null ? 1 : o.at, cx = [344, 615, 890][at];
      return sky() + G(560, 330, P('M-700 220q200 -330 640 -330t720 330z', DEEP)) + wave(470, 8, 240, '#17364f') + out + (o.at == null ? '' : G(cx - 104, 420, craft({ ...o, lamp: true }, 236, 30), .44)) + wave(530, 9, 220, '#1d4260', 40) + (o.at == null ? G(500, 520, craft({ ...o, lamp: true }, 236, 30), .5) : '') + wave(640, 9, 220, '#24526f', 90);
    },
    // A cliff with eight ledges. o: { n: the balloon's height in ledges, cave }
    cliff(o) {
      const Y = (n) => 585 - n * 54, n = o.n || 0;
      return sky() + P('M640 1500V150q60 -34 160 -30q200 -10 520 40V1500z', MOSS2) + P('M640 1500V150q40 -22 90 -28q-30 500 -10 1400z', MOSS) + Array.from({ length: 9 }, (_, i) => R(i === 0 || i === 8 ? 590 : 610, Y(i) - 4, i === 0 || i === 8 ? 260 : 170, 8, BONE)).join('') + text(935, Y(8) + 12, 'TOP', 32, BONE) + text(950, Y(0) + 4, 'BOTTOM', 32, BONE) +
        (o.cave ? `<ellipse cx="760" cy="${Y(6) - 10}" rx="100" ry="46" fill="#14241c"/><ellipse cx="775" cy="${Y(6) - 4}" rx="66" ry="28" fill="#0a140f"/>` : fog(640, Y(7.2), .8, 1.3) + fog(690, Y(5), .75, 1.2) + fog(630, Y(3), .7, 1.2)) + tree(1010, 160, .6) + tree(850, 126, .5) +
        wave(600, 9, 220, '#1d4260', 40) + L(`M430 ${Y(n)}H600`, GOLD, 4) + `<g transform="translate(300 ${Y(n) - 98}) scale(.36)">${ART.balloon(0, 0, o)}</g>`;
    },
    // Top of the hill. o: { wick, mood, pilotMood, plates: {n, each, bun}, lean, pond: 'still'|'ring', night }
    hill(o) {
      const a = o.lean || 0, pl = o.plates, xs = pl ? Array.from({ length: pl.n }, (_, i) => 600 + (i - (pl.n - 1) / 2) * (pl.n > 4 ? 170 : 200)) : [];
      return sky(o.night || NIGHT) + tree(180, 400, 1, a) + tree(290, 385, .75, a) + tree(840, 380, .8, a) + tree(1040, 420, 1.05, a) + tower(560, 400, 1.1) + P('M-100 1500V430q300 -76 700 -60t700 80V1500z', MOSS) + P('M-100 1500V520q500 -60 1400 10V1500z', MOSS2) +
        `<ellipse cx="800" cy="440" rx="130" ry="26" fill="#2c6b58"/><ellipse cx="800" cy="438" rx="104" ry="18" fill="${GREEN}" opacity="${o.pond === 'ring' ? .8 : .45}"/>` + (o.pond === 'ring' ? `<ellipse cx="800" cy="438" rx="60" ry="10" fill="#2c6b58"/><ellipse cx="800" cy="438" rx="30" ry="5" fill="${GREEN}"/>` : '') +
        pilot(o, o.pilotMood || 'calm', 200, 372, 190) + who('toggle', o.mood || 'calm', 375, 402, 165) + pet(o.dragon, 'calm', 520, 440, 125) + wick(o.wick || 'calm', 830, 392, 185, true) +
        (pl ? xs.map((x) => `<ellipse cx="${x}" cy="596" rx="${pl.n > 4 ? 78 : 92}" ry="16" fill="${FOG}"/><ellipse cx="${x}" cy="592" rx="60" ry="9" fill="#a9c0cb"/>` + Array.from({ length: Math.min(pl.each, 12) }, (_, i) => (pl.bun ? bun : biscuit)(x - 45 + (i % 4) * 30, 594 - Math.floor(i / 4) * 18)).join('')).join('') : '');
    },
    // The green lamp and its tank. o: { litres, wick, mood, low }
    lamp(o) {
      const h = Math.min(40, o.litres || 0) * 6;
      return R(-100, -600, 1400, 1300, '#1c332f') + R(-100, 570, 1400, 1000, '#3b4a3a') + [-40, 230, 960, 1130].map((x) => R(x, -600, 130, 1040, NIGHT)).join('') + light(580, 240, o.r || 46, GREEN, 'glow') + R(500, 330, 160, 18, '#5d8f80') + P('M530 346h100l24 226h-148z', '#5d8f80') + R(502, 118, 156, 16, '#5d8f80') +
        R(730, 300, 130, 256, '#0f211e', 10) + R(738, 548 - h, 114, h, '#d08a3a', 4) + [0, 1, 2, 3, 4].map((i) => R(730 - (i % 4 ? 16 : 28), 546 - i * 60, i % 4 ? 16 : 28, 5, FOG)).join('') + text(694, 556, '0', 30, FOG, 'end') + text(796, 288, '40 L', 32, FOG) +
        who('toggle', o.mood || 'calm', 215, 400, 190) + pet(o.dragon, 'calm', 385, 448, 125) + (o.wick === false ? '' : wick(o.wick || 'calm', 858, 392, 185, true));
    },
    // The pond opens. o: { open: 0..1 }
    eye(o) {
      const k = o.open == null ? 1 : o.open, h = 190 * k + 14;
      return R(-100, -600, 1400, 2200, MOSS2) + P('M-100 180q600 -230 1400 0V-600H-100z', MOSS) + tree(230, 150, .7, -12) + tree(330, 120, .55, -8) + tree(900, 120, .6, 9) + tree(1010, 150, .75, 13) + P(`M200 340Q600 ${340 - h * 1.7} 1000 340Q600 ${340 + h * 1.7} 200 340z`, DEEP) +
        `<clipPath id="lid"><path d="M230 340Q600 ${340 - h * 1.5} 970 340Q600 ${340 + h * 1.5} 230 340z"/></clipPath><g clip-path="url(#lid)">${R(0, 0, 1200, 700, '#d8f5e6')}${C(600, 340, 150, GREEN)}${C(600, 340, 112, '#4fbf9d')}<ellipse cx="600" cy="340" rx="30" ry="104" fill="${NIGHT}"/>${C(642, 290, 22, '#fff')}</g>` +
        G(0, 0, who('toggle', 'oops', 250, 490, 100) + pet(o.dragon, 'oops', 372, 508, 76) + wick('oops', 700, 488, 100, true) + pilot(o, 'oops', 810, 474, 116, true));
    },
    // Umberlow's head, up out of the water, with the crew on a paw. o: { eye: 'open'|'half'|'happy', mood, wick }
    face(o) {
      const e = o.eye || 'open';
      return sky(o.night) + G(0, 30, P('M1500 1500V210q-120 -90 -250 -60q-160 -110 -330 -20q-120 60 -170 150q-160 10 -230 80q-60 70 10 120q200 60 380 20q40 60 30 140V1500z', MOSS) + P('M520 440q-20 40 10 60q200 60 380 20q60 -10 120 -60q-240 60 -510 -20z', MOSS2) + `<ellipse cx="588" cy="376" rx="20" ry="12" fill="${DEEP}"/>` +
        (e === 'happy' ? L('M790 250q50 -56 104 0', DEEP, 12) : C(842, 250, 58, DEEP) + C(842, 250, 48, GREEN) + `<ellipse cx="830" cy="250" rx="11" ry="34" fill="${NIGHT}"/>` + C(850, 230, 9, '#fff') + (e === 'half' ? P('M780 250a62 62 0 0 1 124 0q-62 -14 -124 0z', MOSS2) : '')) +
        tree(960, 130, .7, -6) + tree(1040, 118, .9) + tree(1130, 140, .8, 5) + tree(900, 150, .45, -10)) + wave(560, 9, 220, '#17364f') + P('M120 1500V560q180 -70 420 0V1500z', MOSS2) + [190, 300, 410].map((x) => P(`M${x} 600q30 -40 60 0l-10 60h-40z`, BONE)).join('') +
        who('toggle', o.mood || 'calm', 300, 408, 145) + pilot(o, o.pilotMood || 'calm', 170, 392, 160) + pet(o.dragon, o.petMood || 'calm', 420, 446, 100) + (o.wick === false ? '' : wick(o.wick || 'calm', 505, 420, 135, false)) + wave(640, 9, 220, '#1d4260', 40);
    },
    // The knots: 6 across, 7 rows. o: { cut: how many are gone, mood }
    knots(o) {
      const cut = o.cut || 0, rope = '#c98a3a';
      return sky() + P('M-100 1500V430q240 -170 520 -150q420 20 780 190V1500z', MOSS2) + P('M330 1500q-60 -900 260 -1240q90 40 60 120q360 260 240 1120z', MOSS) + Array.from({ length: 42 }, (_, i) => { const x = 485 + (i % 6) * 58, y = 190 + Math.floor(i / 6) * 56; return i < cut ? '' : L(`M${x - 29} ${y}H${x + 29}M${x} ${y - 28}V${y + 28}`, '#94602a', 7) + C(x, y, 14, rope) + C(x - 3, y - 3, 6, '#e3ae63'); }).join('') +
        who('toggle', o.mood || 'calm', 190, 400, 190) + pet(o.dragon, 'happy', 340, 480, 110) + pilot(o, 'calm', 860, 390, 190, true) + wave(620, 9, 220, '#1d4260', 40);
    },
    // Swimming home. o: { h, m, clock, dawn: 0|1|2, eye }
    swim(o) {
      const d = o.dawn || 0, up = d ? P('M-100 420V230q700 -60 1400 0V420z', d > 1 ? '#c96a5f' : '#5a4468', 'opacity=".8"') : '';
      return sky(['#0c1a2c', '#1d2745', '#3a3558'][d]) + up + (o.near ? G(960, 420, P('M-130 0q40 -60 130 -56t140 56z', '#1b3550') + P('M-20 -50l7 -120h26l7 120z', '#a9c0cb') + light(0, -184, 11, GOLD, 'glow')) : '') + wave(410, 7, 230, '#1b3b57') +
        G(520, 440, P('M-330 60q-20 -60 60 -66q60 0 90 30q130 -110 330 -70q130 30 220 106z', MOSS) + (o.eye === 'half' ? L('M-284 22q14 8 28 0', DEEP, 6) : C(-268, 22, 12, GREEN) + `<ellipse cx="-270" cy="22" rx="3" ry="9" fill="${NIGHT}"/>`) + [[-60, -20, .45], [140, -36, .5], [200, -14, .42]].map(([x, y, k]) => tree(x, y, k)).join('') + tower(60, -40, .7), 1).replace('translate(520 440)', 'translate(520 440) scale(-1 1)') +
        who('toggle', o.mood || 'calm', 545, 336, 82) + pet(o.dragon, 'happy', 490, 362, 56) + pilot(o, 'calm', 600, 326, 88) + wave(480, 9, 220, '#1d4260', 40) + wave(570, 10, 230, '#24526f', 90) + (o.clock ? clock(270, 270, 92, o.h, o.m) : '');
    },
    // The Long Lamp seen from the sea. o: { blinks, sent, on }
    home(o) {
      return sky('#1d2745') + P('M-100 430V300q700 -50 1400 0V430z', '#5a4468', 'opacity=".7"') + G(850, 470, P('M-300 0q80 -110 260 -110t340 110z', '#1b3550') + P('M-40 -90l14 -210h52l14 210z', '#a9c0cb') + R(-34, -350, 68, 52, '#5d7683', 3) + light(0, -325, 22, GOLD, o.on ? 'blink' : '') + P('M-44 -350h88l-44 -44z', '#7f98a5')) + wave(450, 8, 230, '#1b3b57') +
        (o.blinks || []).map((n, i) => dots(n, 200 + i * 124, 170, GOLD)).join('') + (o.sent ? dots(o.sent, 200 + (o.blinks || []).length * 124, 170, GREEN) : '') +
        P('M-100 1500V560q300 -60 620 -10q160 20 300 90V1500z', MOSS) + who('toggle', o.mood || 'calm', 210, 402, 165) + pet(o.dragon, 'happy', 370, 440, 120) + wick(o.wick || 'calm', 500, 424, 150) + wave(630, 9, 220, '#24526f', 40);
    },
    // Dawn at the harbour. o: { otto }
    jetty(o) {
      const hat = P('M118 42q60 -34 128 6q-60 14 -128 -6z', '#7a2440') + P('M144 34q-4 -56 36 -58q40 2 40 60q-38 8 -76 -2z', '#9c3556') + C(206, 26, 9, GOLD);
      return sky('#3a3558') + P('M-100 420V240q700 -70 1400 0V420z', '#c96a5f', 'opacity=".85"') + P('M-100 420V330q700 -40 1400 0V420z', '#e9a77c') + wave(410, 7, 230, '#35506e') + P('M-100 1500V320q170 -50 290 10q130 40 180 150l40 60V1500z', MOSS) + C(260, 400, 30, DEEP) + C(260, 400, 24, GREEN) + `<ellipse cx="266" cy="400" rx="6" ry="18" fill="${NIGHT}"/>` + tree(20, 330, .6, -5) + tree(190, 326, .5) + wave(560, 9, 220, '#2f4d6c', 40) +
        R(540, 540, 700, 24, '#9a6438') + [570, 720, 880, 1040, 1180].map((x) => R(x, 560, 18, 900, '#5b3a18')).join('') + put(dragonSVG('ottoline', { mood: o.otto || 'calm', flip: true, wear: { head: hat } }), 740, 240, 310) + R(600, 450, 130, 92, '#7a4d2c', 8) + R(600, 484, 130, 12, '#5b3a18') + L('M642 450v-18h46v18', '#5b3a18', 8) + R(658, 482, 14, 18, GOLD, 2);
    }
  });
})();
