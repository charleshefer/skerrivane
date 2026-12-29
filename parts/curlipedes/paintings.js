// Cave paintings by dragons of long ago. Drawn in a 200 x 120 box. door: what you notice from the tunnel mouth.
const PAINT = (() => {
  const a = '#e2a15a', b = '#c65f3c', w = '#f0dcc0';
  const s = (d, c = a, n = 6) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"/>`, f = (d, c = a) => `<path d="${d}" fill="${c}"/>`, o = (x, y, r, c = a) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  // a stick dragon, facing right
  const d = (x, y, z = 1, c = a) => `<g transform="translate(${x} ${y}) scale(${z})">${s('M-30 6Q-20 -8 0 0T22 -12L32 -10M-14 2L-18 16M8 2L10 16M-4 -2L-14 -24L8 -4', c)}</g>`;
  return [
    { art: d(60, 60) + d(130, 74, 1.1, b) + o(168, 30, 11, w), door: 'A draught, and a faint smell of toast.', text: 'Two dragons and a bun. It is the oldest known picture of an argument.' },
    { art: s('M20 90Q60 40 100 90T180 90') + s('M100 20V70', b) + o(100, 18, 9, w) + d(50, 50, .7), door: 'Something is dripping in time, like a very slow song.', text: 'The Long Lamp, before the stairs were invented. Everyone had to jump.' },
    { art: [30, 58, 86, 114, 142].map(x => d(x + 6, 74, .5)).join('') + o(178, 78, 13, w) + o(170, 70, 8, w) + o(187, 70, 8, w), door: 'It is oddly foggy down there.', text: 'Five dragons in a line, all counted. There is a pale smudge at the end that nobody wrote down.' },
    { art: s('M30 84H170L150 104H50z', b) + s('M100 84V24L144 70H100') + s('M10 110Q30 100 50 110T90 110T130 110T170 110T195 108', w, 4), door: 'You can hear the sea, but upside down.', text: 'A boat by one of the first Tidewrights. The arrow says "hole goes here".' },
    { art: [0, 1, 2, 3].map(i => s(`M${30 + i * 40} 30v60`, i % 2 ? b : a)).join('') + s('M16 78L168 42', w), door: 'Someone has scratched marks on the wall.', text: 'Tally marks. Four strokes and a slash make five. Or it is a gate.' },
    { art: s('M60 96Q30 50 70 26Q120 6 142 50Q152 100 100 100Q60 96 78 62Q96 42 110 66', b), door: 'The tunnel bends, then bends again.', text: 'A spiral. It took the artist four days and one very long nap.' },
    { art: d(90, 60, 1.6) + s('M146 40l14 -6M148 48l16 2M144 34l8 -12', b), door: 'There are scorch marks on the ceiling.', text: 'The first dragon ever to breathe fire. The second picture shows the first dragon ever to say sorry.' },
    { art: [40, 80, 120, 160].map((x, i) => s(`M${x} 100V${80 - i * 16}`, i % 2 ? b : a, 14)).join('') + s('M20 104H186', w, 4), door: 'It smells of turnips.', text: 'A graph of turnips. The Mossbacks have never changed.' },
    { art: s('M100 60m-40 0a40 40 0 1 0 80 0a40 40 0 1 0 -80 0M100 20V100M60 60H140M72 32L128 88M128 32L72 88', a, 5), door: 'Something round rolled past just now.', text: 'A pie cut into eight fair slices. This is how they settled the argument about the bun.' },
    { art: s('M20 70q10 -16 20 0t20 0t20 0t20 0t20 0t20 0', b, 12) + s('M30 82v12M50 82v12M70 82v12M90 82v12M110 82v12M130 82v12', b, 4) + o(154, 64, 14, b) + o(158, 60, 3, w), door: 'A great many tiny feet, tiptoeing.', text: 'The Great Curlipede. It once bridged the whole harbour, and then sneezed.' },
    { art: d(56, 46, .8) + d(140, 46, .8, b) + s('M84 84Q100 100 116 84', w) + s('M96 30l8 -8l8 8l-8 8z', w, 4), door: 'You can hear echoes of somebody laughing.', text: 'Two friends sharing a joke. Experts have studied it for years. They think it was about a goat.' },
    { art: s('M100 14l10 24h26l-20 16l8 26l-24 -16l-24 16l8 -26l-20 -16h26z', w, 5) + s('M30 106Q100 84 170 106'), door: 'There is a tiny gold light at the end.', text: 'A star, or a very surprised starfish.' },
    { art: s('M30 100L70 40L96 76L126 26L174 100z') + o(126, 26, 6, b) + d(70, 26, .5, w), door: 'The air is thin and smells of maps.', text: 'The six islands seen from above. The artist had not been above. It shows three.' },
    { art: s('M50 30H150V90H50zM50 60H150M100 30V90', a, 5) + o(75, 45, 8, b) + o(125, 75, 8, b), door: 'A neat little tunnel. Suspiciously neat.', text: 'A game board. The rules are lost, but the scores are not. Dot’s great-grandmother is winning.' },
    { art: o(64, 66, 20, w) + o(48, 58, 13, w) + o(82, 56, 14, w) + o(58, 62, 3, '#4b3a45') + o(72, 62, 3, '#4b3a45') + d(142, 66, .9), door: 'Somebody small has been here recently.', text: 'A dragon waving at a cloud. This paint is still wet.' }
  ];
})();
