/* Original cut-paper dragons for Skerrivane. dragonSVG(who, {mood, flip}) returns an <svg> string. */
(function () {
  // c body, d shade (far limbs, wing), l belly, a accent
  const KIND = {
    hearthkin:   { c: '#d9633b', d: '#a8432a', l: '#f3b98a', a: '#4a2a26' },
    knotter:     { c: '#8b68b8', d: '#644689', l: '#d9c6ea', a: '#f0a35e' },
    tidewright:  { c: '#239696', d: '#166a70', l: '#b5e2d6', a: '#f0805e' },
    kitefolk:    { c: '#5b9bdb', d: '#3a70ae', l: '#d5e8f7', a: '#f4d35e' },
    mossback:    { c: '#77a648', d: '#527a35', l: '#dbe6ae', a: '#e58fa8' },
    lanternling: { c: '#5a549c', d: '#3b3670', l: '#8d86c9', a: '#ffd86b' },
    fog:         { c: '#c3d3da', d: '#9bb2bd', l: '#e8f0f2', a: '#7f98a5' }
  };
  const WHO = {
    toggle:     { kind: 'hearthkin', young: 1, prop: 'scarf' },
    ottoline:   { kind: 'mossback', old: 1, prop: 'specs', over: { c: '#6d9354', d: '#4b6b3c' } },
    sprocket:   { kind: 'tidewright', prop: 'cap' },
    quillan:    { kind: 'kitefolk', prop: 'satchel' },
    marguerite: { kind: 'knotter', prop: 'beads' },
    dot:        { kind: 'lanternling', young: 1, prop: 'die' },
    fennimore:  { kind: 'hearthkin', prop: 'waistcoat', over: { c: '#c98a3a', d: '#94602a', l: '#f2dcae' } },
    mizzle:     { kind: 'fog', young: 1 }
  };
  const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  const line = (d, s, w, x = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const dot = (x, y, r, f, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;

  function eye(mood, old, k) {
    const ink = '#14202e';
    const lid = old ? p('M178 82a19 19 0 0 1 38 0q-19 -7 -38 0z', k.d) : '';
    if (mood === 'happy') return line('M182 91q15 -19 30 0', ink, 6);
    if (mood === 'sleepy') return line('M182 88q15 12 30 0', ink, 6);
    const brow = mood === 'oops' ? line('M184 60q14 -9 26 3', k.d, 6) : '';
    const r = mood === 'oops' ? 8 : 11;
    return `<ellipse cx="197" cy="87" rx="18" ry="20" fill="#fff"/>` + dot(201, 89, r, ink) + dot(205, 84, 3.6, '#fff') + lid + brow;
  }
  function mouth(mood) {
    const ink = '#14202e';
    if (mood === 'happy') return p('M204 127q24 9 46 -7q-4 26 -24 25q-17 -1 -22 -18z', '#7d2436') + p('M213 138q12 -8 24 -2q-6 9 -14 9q-6 0 -10 -7z', '#ef8d8d');
    if (mood === 'oops') return `<ellipse cx="236" cy="131" rx="7" ry="9" fill="#7d2436"/>`;
    if (mood === 'sleepy') return line('M216 130q12 5 24 0', ink, 4.5);
    return line('M208 127q22 13 42 -4', ink, 4.5);
  }

  // opt.look replaces who: { kind, young, over }. opt.wear: { head, face, neck, hand } as SVG drawn in these coordinates.
  const PROP_SLOT = { scarf: 'neck', beads: 'neck', waistcoat: 'neck', specs: 'face', cap: 'head', die: 'hand' };
  function dragonSVG(who, opt = {}) {
    const wear = opt.wear || {}, w = opt.look || WHO[who] || { kind: KIND[who] ? who : 'hearthkin' };
    const k = { ...KIND[w.kind], ...(w.over || {}) }, kind = w.kind, mood = opt.mood || 'calm';
    let s = '';
    // tail
    s += line('M112 262C60 284 22 262 30 218C34 196 52 190 60 202', k.c, 24);
    if (kind === 'tidewright') s += p('M60 212C36 200 34 166 58 146C84 162 88 194 60 212z', k.a) + line('M60 204V164M50 192L46 172M70 192L76 172', k.d, 3);
    else if (kind === 'lanternling') s += dot(62, 194, 26, k.a, 'opacity=".28"') + dot(62, 194, 15, k.a);
    else if (kind === 'knotter') s += dot(60, 200, 15, k.a) + line('M50 194q10 10 20 2M52 206q8 -10 17 -10', k.d, 3.5) + line('M56 186q-6 -14 2 -22M66 187q8 -10 4 -22', k.a, 5);
    else if (kind === 'fog') s += dot(58, 196, 17, k.c) + dot(44, 184, 12, k.l) + dot(72, 182, 13, k.l);
    else s += p('M40 208L52 168L84 200L62 218z', k.d);
    // far wing
    const big = kind === 'kitefolk';
    s += p('M142 168C146 120 118 92 84 82C92 100 88 110 78 118C90 124 90 136 82 146C98 148 106 160 108 178z', k.d, 'opacity=".75"');
    // back garden / spines, behind the body
    if (kind !== 'fog' && kind !== 'mossback') {
      s += p('M92 186L70 176L84 202L62 200L82 222L60 226L86 240z', kind === 'hearthkin' ? k.a : k.d);
    }
    // far leg, body, belly
    s += p('M168 236h38c14 0 22 10 22 24v8q0 6 -6 6h-54z', k.d);
    s += p('M150 142C108 150 82 196 86 240C88 266 104 276 128 276H186C206 276 214 256 208 228C202 200 200 180 198 150z', k.c);
    s += p('M178 152C162 180 158 214 170 262C190 268 208 254 207 230C202 200 200 180 198 150z', k.l);
    s += line('M168 194q18 6 33 0M167 214q20 6 37 0M169 234q20 6 37 0', k.c, 3, 'opacity=".45"');
    // near leg and foot
    s += p('M104 230C108 206 146 204 154 232C158 246 156 254 160 258H176c8 0 12 6 12 12q0 6 -6 6H120C104 276 100 252 104 230z', k.c) + line('M112 236c6 -18 32 -18 38 2', k.d, 4);
    s += [166, 176, 186].map(x => p(`M${x - 5} 276l5 -9l5 9z`, k.l)).join('');
    // arm
    s += line('M176 188C186 204 196 208 212 204', k.d, 15) + [[214, 197], [218, 204], [214, 211]].map(([x, y]) => dot(x, y, 5, k.d)).join('');
    // near wing
    s += p('M150 178C140 128 100 108 52 112C68 126 68 138 58 150C76 152 80 164 74 178C92 176 102 186 104 200C120 190 138 190 150 178z', big ? k.a : k.d);
    s += line('M146 174C122 146 92 128 62 116M146 174C120 160 96 152 68 150M146 174C126 172 108 174 82 176', k.c, 3.5, 'opacity=".7"');
    if (kind === 'mossback') {
      const leaf = '#3f6b38', flower = (x, y) => [0, 72, 144, 216, 288].map(a => dot((x + 8 * Math.cos(a * Math.PI / 180)).toFixed(1), (y + 8 * Math.sin(a * Math.PI / 180)).toFixed(1), 6.5, k.a)).join('') + dot(x, y, 5, '#fbe08a');
      s += [[96, 216, 15], [112, 200, 17], [132, 188, 15], [46, 222, 14], [62, 204, 13]].map(([x, y, r]) => dot(x, y, r, leaf)).join('');
      s += line('M112 200v-24M94 214l-8 -20M132 188l6 -18M50 214l-8 -22', leaf, 4) + flower(112, 172) + flower(84, 192) + flower(40, 188) + dot(138, 168, 6, '#fbe08a');
    }
    // whiskers, ears, horns behind head
    const horn = kind === 'fog' ? k.l : (kind === 'hearthkin' || kind === 'knotter' ? k.a : k.l);
    if (kind === 'kitefolk') s += p('M168 62C140 10 98 4 70 18C100 26 92 44 84 56C108 52 112 68 112 82C132 74 150 84 166 98z', k.c) + p('M162 68C142 32 116 22 94 24C112 34 106 48 104 54C122 52 126 64 126 72C140 70 150 76 160 86z', k.a);
    else if (kind === 'tidewright') s += p('M160 74L118 58L132 82L108 88L132 102L116 120L150 118z', k.a);
    else if (kind === 'hearthkin') s += p('M158 58C146 48 142 34 148 22C160 28 172 36 178 50z', horn) + p('M184 48C180 36 184 24 194 16C202 26 204 38 202 50z', horn);
    else if (kind === 'fog') s += dot(152, 62, 18, k.l) + dot(172, 44, 20, k.l) + dot(196, 42, 16, k.l) + dot(140, 88, 16, k.l);
    else if (kind === 'mossback') s += line('M164 60C150 44 146 30 132 24M152 44C142 46 136 44 128 42M190 48C190 32 196 24 192 10M192 30C200 26 204 22 208 16', '#7a5a3c', 8);
    else s += p('M162 60C140 52 122 38 116 14C142 18 168 32 180 50z', horn) + p('M184 50C174 38 172 24 178 8C194 18 204 34 204 50z', horn);
    if (kind === 'knotter') s += p('M156 78L126 70L140 92L122 102L152 106z', k.d);
    if (kind === 'lanternling') s += p('M156 70C132 62 118 72 112 90C130 86 142 96 154 104z', k.c) + p('M150 76C136 72 126 78 122 84C134 84 142 90 150 96z', k.a);
    // neck and head
    s += p('M146 108C144 136 142 150 148 176L200 176C204 156 204 144 214 128z', k.c);
    s += p('M196 42C164 38 144 62 144 92C144 126 168 148 204 150C244 152 268 136 266 112C265 96 250 92 236 86C232 58 218 45 196 42z', k.c);
    s += p('M170 128C196 128 232 132 266 108C270 134 246 152 204 150C188 149 176 142 170 128z', k.l);
    s += dot(253, 103, 3.6, k.d) + dot(240, 100, 3.2, k.d);
    s += dot(174, 114, 9, kind === 'lanternling' ? k.a : '#ef8d8d', 'opacity=".45"');
    if (kind === 'hearthkin') s += [[166, 74], [160, 84], [171, 62], [222, 80]].map(([x, y]) => dot(x, y, 3, k.a, 'opacity=".6"')).join('');
    if (kind === 'lanternling') s += [[166, 70, 4], [158, 84, 3], [176, 58, 3], [108, 226, 5], [122, 206, 4], [132, 224, 3], [156, 206, 4], [100, 246, 3]].map(([x, y, r]) => dot(x, y, r, k.a)).join('');
    if (kind === 'tidewright') s += [[110, 220], [124, 208], [118, 234]].map(([x, y]) => line(`M${x} ${y}q6 7 12 0`, k.d, 3)).join('');
    if (kind === 'fog') s += dot(96, 250, 18, k.l) + dot(118, 266, 14, k.l) + dot(78, 264, 14, k.c) + dot(202, 268, 13, k.l);
    s += eye(mood, w.old, k) + mouth(mood);
    if (kind === 'knotter') s += line('M262 122C278 138 266 152 274 166C280 178 268 188 274 198M254 134C262 150 250 164 256 176C262 188 250 196 254 208', k.a, 5) + [[270, 152], [274, 180], [255, 164], [256, 190]].map(([x, y]) => dot(x, y, 5.5, k.d)).join('');
    // props
    switch (wear[PROP_SLOT[w.prop]] ? '' : w.prop) {
      case 'scarf': s += p('M142 152C160 164 190 166 210 156L206 176C186 184 162 182 142 172z', '#f6b93b') + p('M150 172L140 214L156 208L166 218L168 176z', '#dd9a1f'); break;
      case 'specs': s += `<circle cx="198" cy="87" r="24" fill="none" stroke="#f6d58a" stroke-width="5"/>` + line('M174 84L148 78M222 84q6 -5 12 1', '#f6d58a', 5) + p('M206 148C204 168 212 182 224 192C228 176 228 160 222 146z', '#eef3e6'); break;
      case 'cap': s += p('M152 58C158 30 186 22 210 34C222 40 226 50 224 58C200 48 174 50 152 58z', '#17324a') + p('M196 50C216 48 236 54 246 64C228 64 210 62 196 60z', '#0f2436') + dot(196, 42, 6, '#f6b93b'); break;
      case 'satchel': s += line('M150 152C172 186 156 214 136 226', '#7a4d2c', 7) + p('M104 216h44q6 0 6 6v28q0 6 -6 6h-44q-6 0 -6 -6v-28q0 -6 6 -6z', '#9a6438') + p('M98 222h56l-28 20z', '#7a4d2c') + p('M112 216l-6 -24l12 -4l8 28z', '#f4ecd6'); break;
      case 'beads': s += [[150, 158], [161, 166], [174, 170], [187, 169], [199, 162]].map(([x, y], i) => dot(x, y, 7.5, i % 2 ? '#f0a35e' : '#7fd0c0')).join(''); break;
      case 'die': s += `<g transform="rotate(14 232 200)"><rect x="217" y="184" width="32" height="32" rx="7" fill="#fff"/>` + [[225, 192], [241, 192], [233, 200], [225, 208], [241, 208]].map(([x, y]) => dot(x, y, 3.2, '#3b3670')).join('') + '</g>'; break;
      case 'waistcoat': s += p('M152 166C124 190 120 230 130 262L168 266C160 226 164 190 180 166z', '#7a2440') + dot(156, 216, 4, '#f6b93b') + dot(156, 236, 4, '#f6b93b') + p('M188 160l-14 -9v20zM188 160l14 -9v20z', '#f6b93b'); break;
    }
    s += (wear.neck || '') + (wear.face || '') + (wear.head || '') + (wear.hand || '');
    if (mood === 'sleepy') s += `<text x="238" y="52" font-family="Londrina Solid, sans-serif" font-size="28" fill="#dce8ec">z</text><text x="258" y="34" font-family="Londrina Solid, sans-serif" font-size="38" fill="#dce8ec">z</text>`;
    const name = opt.label ? `role="img" aria-label="${opt.label}"` : 'aria-hidden="true"';
    const t = [opt.flip ? 'translate(290 0) scale(-1 1)' : '', w.young ? 'translate(26 50) scale(.82)' : ''].join(' ').trim();
    return `<svg class="dragon" viewBox="${wear.head ? '0 -50 290 334' : '0 0 290 284'}" ${name} xmlns="http://www.w3.org/2000/svg"><g ${t ? `transform="${t}"` : ''}>${s}</g></svg>`;
  }
  window.dragonSVG = dragonSVG;
  window.dragonNames = Object.keys(WHO);
})();
