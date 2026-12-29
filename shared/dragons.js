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
    const k = { ...KIND[w.kind], ...(w.over || {}) }, kind = w.kind, mood = opt.mood || 'calm', tail = w.tail || kind, horns = w.horns || kind;
    let s = '';
    // tail
    s += line('M112 262C60 284 22 262 30 218C34 196 52 190 60 202', k.c, 24);
    if (tail === 'flame') s += p('M58 212C30 200 34 172 48 160C48 170 54 172 56 166C54 150 62 140 74 132C72 148 90 160 88 184C86 202 74 212 58 212z', k.a) + p('M62 206C48 198 52 184 62 174C72 184 76 200 62 206z', k.l);
    else if (tail === 'tidewright') s += p('M60 212C36 200 34 166 58 146C84 162 88 194 60 212z', k.a) + line('M60 204V164M50 192L46 172M70 192L76 172', k.d, 3);
    else if (tail === 'lanternling') s += dot(62, 194, 26, k.a, 'opacity=".28"') + dot(62, 194, 15, k.a);
    else if (tail === 'knotter') s += dot(60, 200, 15, k.a) + line('M50 194q10 10 20 2M52 206q8 -10 17 -10', k.d, 3.5) + line('M56 186q-6 -14 2 -22M66 187q8 -10 4 -22', k.a, 5);
    else if (tail === 'fog') s += dot(58, 196, 17, k.c) + dot(44, 184, 12, k.l) + dot(72, 182, 13, k.l);
    else s += p('M40 208L52 168L84 200L62 218z', k.d);
    // far wing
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
    s += p('M150 178C140 128 100 108 52 112C68 126 68 138 58 150C76 152 80 164 74 178C92 176 102 186 104 200C120 190 138 190 150 178z', kind === 'kitefolk' || w.marks ? k.a : k.d);
    s += line('M146 174C122 146 92 128 62 116M146 174C120 160 96 152 68 150M146 174C126 172 108 174 82 176', k.c, 3.5, 'opacity=".7"');
    if (kind === 'mossback') {
      const leaf = '#3f6b38', flower = (x, y) => [0, 72, 144, 216, 288].map(a => dot((x + 8 * Math.cos(a * Math.PI / 180)).toFixed(1), (y + 8 * Math.sin(a * Math.PI / 180)).toFixed(1), 6.5, k.a)).join('') + dot(x, y, 5, '#fbe08a');
      s += [[96, 216, 15], [112, 200, 17], [132, 188, 15], [46, 222, 14], [62, 204, 13]].map(([x, y, r]) => dot(x, y, r, leaf)).join('');
      s += line('M112 200v-24M94 214l-8 -20M132 188l6 -18M50 214l-8 -22', leaf, 4) + flower(112, 172) + flower(84, 192) + flower(40, 188) + dot(138, 168, 6, '#fbe08a');
    }
    s += w.marks ? marks(w.marks, k) : '';
    const body = s; s = '';
    // whiskers, ears, horns behind head
    const horn = w.horns ? k.a : kind === 'fog' ? k.l : (kind === 'hearthkin' || kind === 'knotter' ? k.a : k.l);
    if (horns === 'bobbles') s += line('M168 56C160 40 158 30 146 22M190 46C190 34 196 26 206 18', k.d, 6) + dot(144, 21, 11, k.a) + dot(208, 17, 11, k.a);
    else if (horns === 'kitefolk') s += p('M168 62C140 10 98 4 70 18C100 26 92 44 84 56C108 52 112 68 112 82C132 74 150 84 166 98z', k.c) + p('M162 68C142 32 116 22 94 24C112 34 106 48 104 54C122 52 126 64 126 72C140 70 150 76 160 86z', k.a);
    else if (horns === 'tidewright') s += p('M160 74L118 58L132 82L108 88L132 102L116 120L150 118z', k.a);
    else if (horns === 'hearthkin') s += p('M158 58C146 48 142 34 148 22C160 28 172 36 178 50z', horn) + p('M184 48C180 36 184 24 194 16C202 26 204 38 202 50z', horn);
    else if (horns === 'fog') s += dot(152, 62, 18, k.l) + dot(172, 44, 20, k.l) + dot(196, 42, 16, k.l) + dot(140, 88, 16, k.l);
    else if (horns === 'mossback') s += line('M164 60C150 44 146 30 132 24M152 44C142 46 136 44 128 42M190 48C190 32 196 24 192 10M192 30C200 26 204 22 208 16', '#7a5a3c', 8);
    else s += p('M162 60C140 52 122 38 116 14C142 18 168 32 180 50z', horn) + p('M184 50C174 38 172 24 178 8C194 18 204 34 204 50z', horn);
    if (kind === 'knotter') s += p('M156 78L126 70L140 92L122 102L152 106z', k.d);
    if (kind === 'lanternling') s += p('M156 70C132 62 118 72 112 90C130 86 142 96 154 104z', k.c) + p('M150 76C136 72 126 78 122 84C134 84 142 90 150 96z', k.a);
    // neck and head
    s += p('M146 108C144 136 142 150 148 176L200 176C204 156 204 144 214 128z', k.c);
    s += p('M196 42C164 38 144 62 144 92C144 126 168 148 204 150C244 152 268 136 266 112C265 96 250 92 236 86C232 58 218 45 196 42z', k.c);
    s += p('M170 128C196 128 232 132 266 108C270 134 246 152 204 150C188 149 176 142 170 128z', k.l);
    s += dot(253, 103, 3.6, k.d) + dot(240, 100, 3.2, k.d);
    s += dot(174, 114, 9, kind === 'lanternling' ? k.a : '#ef8d8d', 'opacity=".45"');
    if (kind === 'hearthkin' && !w.marks) s += [[166, 74], [160, 84], [171, 62], [222, 80]].map(([x, y]) => dot(x, y, 3, k.a, 'opacity=".6"')).join('');
    if (kind === 'lanternling') s += [[166, 70, 4], [158, 84, 3], [176, 58, 3], [108, 226, 5], [122, 206, 4], [132, 224, 3], [156, 206, 4], [100, 246, 3]].map(([x, y, r]) => dot(x, y, r, k.a)).join('');
    if (kind === 'tidewright') s += [[110, 220], [124, 208], [118, 234]].map(([x, y]) => line(`M${x} ${y}q6 7 12 0`, k.d, 3)).join('');
    if (kind === 'fog') s += dot(96, 250, 18, k.l) + dot(118, 266, 14, k.l) + dot(78, 264, 14, k.c) + dot(202, 268, 13, k.l);
    s += eye(mood, w.old, k) + mouth(mood);
    if (kind === 'knotter') s += line('M262 122C278 138 266 152 274 166C280 178 268 188 274 198M254 134C262 150 250 164 256 176C262 188 250 196 254 208', k.a, 5) + [[270, 152], [274, 180], [255, 164], [256, 190]].map(([x, y]) => dot(x, y, 5.5, k.d)).join('');
    if (w.marks) s += faceMarks(w.marks, k);
    s += (wear.face || '') + (wear.head || '');
    const head = s; s = '';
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
    s += (wear.neck || '') + (wear.hand || '');
    if (opt.pose === 'fly') return flying(head, k, w, wear, opt);
    const big = w.stage === 'hatchling' ? 1.34 : w.stage === 'young' ? 1.12 : 1;
    s = body + (big > 1 ? `<g transform="translate(180 172) scale(${big}) translate(-180 -172)">${head}</g>` : head) + s;
    if (mood === 'sleepy') s += `<text x="238" y="52" font-family="Londrina Solid, sans-serif" font-size="28" fill="#dce8ec">z</text><text x="258" y="34" font-family="Londrina Solid, sans-serif" font-size="38" fill="#dce8ec">z</text>`;
    const name = opt.label ? `role="img" aria-label="${opt.label}"` : 'aria-hidden="true"';
    const t = [opt.flip ? 'translate(290 0) scale(-1 1)' : '', w.stage === 'hatchling' ? 'translate(44 97) scale(.65)' : w.young ? 'translate(26 50) scale(.82)' : ''].join(' ').trim();
    return `<svg class="dragon" viewBox="${wear.head ? '0 -50 290 334' : '0 0 290 284'}" ${name} xmlns="http://www.w3.org/2000/svg"><g ${t ? `transform="${t}"` : ''}>${s}</g></svg>`;
  }

  /* ---------- her own dragon: every part can be mixed with every other ---------- */
  const star = (x, y, R, f) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? R * .46 : R; d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); } return p(d + 'z', f); };
  const heart = (x, y, z, f) => p(`M${x} ${y + z}C${x - z * 1.6} ${y - z * .2} ${x - z * .7} ${y - z * 1.2} ${x} ${y - z * .3}C${x + z * .7} ${y - z * 1.2} ${x + z * 1.6} ${y - z * .2} ${x} ${y + z}z`, f);
  const SPOTS = [[100, 226, 8], [118, 206, 6], [128, 252, 5], [150, 160, 6], [134, 222, 5], [104, 250, 6]];
  const one = { spots: (x, y, r, k) => dot(x, y, r, k.a), stars: (x, y, r, k) => star(x, y, r * 1.35, k.a), hearts: (x, y, r, k) => heart(x, y, r * 1.1, k.a) };
  function marks(m, k, at = SPOTS) {
    if (m === 'stripes') return at !== SPOTS ? line('M116 144q10 8 10 22M136 134q10 10 8 28M112 166q8 4 10 12', k.a, 6) : line('M92 216q14 0 22 10M88 240q12 -2 20 6M112 184q12 6 16 18', k.a, 7);
    return one[m] ? at.map(([x, y, r]) => one[m](x, y, r, k)).join('') : '';
  }
  function faceMarks(m, k) {
    if (m === 'stripes') return line('M160 62q8 2 12 9M152 80q8 0 13 6M178 50q6 4 7 10', k.a, 6);
    return one[m] ? [[164, 68, 5], [155, 86, 4], [178, 56, 4]].map(([x, y, r]) => one[m](x, y, r, k)).join('') : '';
  }
  // Side view, facing right, 340 by 240.
  function flying(head, k, w, wear, opt) {
    const up = opt.wing !== 'down', t = w.tail || w.kind, small = w.stage === 'hatchling', z = small ? .76 : .62, tone = w.marks ? k.a : k.d;
    const wing = (f, o = '') => up ? p('M206 140C214 92 188 38 136 14C142 34 134 46 122 48C132 60 128 74 116 80C130 86 132 98 126 108C142 108 152 118 156 136z', f, o) : p('M208 138C200 176 172 214 122 228C130 212 124 200 112 196C124 188 124 176 114 168C128 166 134 156 132 146C146 148 156 144 162 134z', f, o);
    const ribs = up ? 'M196 134C184 96 164 56 140 22M190 134C172 108 150 90 122 82M182 136C168 124 150 114 130 110' : 'M198 142C182 178 158 206 128 222M190 142C170 164 146 178 118 192M180 142C164 152 148 160 122 168';
    let s = `<g transform="translate(20 -8)" opacity=".75">${wing(k.d)}</g>`;
    s += line('M112 158C78 178 58 150 34 156', k.c, 20);
    const tip = { flame: p('M40 170C16 172 2 158 4 138C12 146 18 144 16 134C28 136 48 144 50 158z', k.a), tidewright: p('M44 158C34 178 14 184 2 178C10 166 10 150 2 138C16 134 36 140 44 158z', k.a), lanternling: dot(28, 156, 24, k.a, 'opacity=".28"') + dot(28, 156, 14, k.a), knotter: dot(30, 156, 14, k.a) + line('M22 150q8 10 18 2', k.d, 3), fog: dot(30, 158, 15, k.l) + dot(18, 150, 11, k.l) + dot(20, 166, 10, k.l) }[t] || p('M44 144L4 138L18 158L8 178L46 168z', k.a);
    s += tip + line('M132 176C116 192 104 192 92 188M160 182C146 198 134 200 122 196', k.d, 14);
    s += p('M100 156C104 126 150 114 196 118C232 120 256 132 252 154C246 186 206 196 168 194C128 194 98 182 100 156z', k.c) + p('M118 176C150 188 214 184 250 146C252 178 210 197 168 194C146 194 128 188 118 176z', k.l);
    s += marks(w.marks, k, [[122, 154, 7], [142, 138, 5], [146, 162, 5]]) + line('M222 170C232 184 244 184 254 180', k.d, 11);
    s += `<g transform="translate(${small ? 114 : 138} ${small ? 12 : 26}) scale(${z})">${head}${wear.neck || ''}</g>`;
    s += `<g class="wing">${wing(tone)}${line(ribs, k.c, 3.5, 'opacity=".7"')}</g>`;
    const name = opt.label ? `role="img" aria-label="${opt.label}"` : 'aria-hidden="true"';
    return `<svg class="dragon fly" viewBox="0 ${wear.head ? -24 : 0} 340 ${wear.head ? 264 : 240}" ${name} xmlns="http://www.w3.org/2000/svg"><g ${opt.flip ? 'transform="translate(340 0) scale(-1 1)"' : ''}>${s}</g></svg>`;
  }

  const HUE = { coral: ['#e8694f', '#b0452f', '#fbd3bd'], amber: ['#eba13a', '#b9731b', '#fdebc0'], leaf: ['#7cb350', '#527f33', '#e2efb9'], teal: ['#2aa39b', '#187570', '#c1eae0'], sky: ['#62a9e8', '#3c78b6', '#dbeefb'], violet: ['#9170cc', '#674b9c', '#e2d5f4'], rose: ['#ec86ac', '#bb587f', '#fde0ea'], night: ['#454a80', '#2b2f58', '#8f95cf'], snow: ['#e6edf4', '#a8bbcd', '#ffffff'], cocoa: ['#a06f4d', '#734a2f', '#ecd3b8'] };
  const GLOW = { gold: '#ffd35c', orange: '#f58b45', pink: '#f59ac0', lilac: '#c3a2f2', aqua: '#7fe0e0', lime: '#c4e268', cream: '#fff3d6', berry: '#d63a5f' };
  const HORNS = { points: 'hearthkin', curls: 'knotter', fans: 'kitefolk', fins: 'tidewright', antlers: 'mossback', bobbles: 'bobbles' };
  const TAIL = { leaf: 'hearthkin', fan: 'tidewright', flame: 'flame', lamp: 'lanternling', knot: 'knotter', cloud: 'fog' };
  window.MINE = { hue: HUE, glow: GLOW, horns: Object.keys(HORNS), tail: Object.keys(TAIL), marks: ['none', 'spots', 'stripes', 'stars', 'hearts'], shell: ['plain', 'dots', 'bands', 'zigzag', 'stars', 'swirls'] };

  // cracks: 0 to 3
  function eggSVG(look, cracks = 0, label) {
    const [c, d, l] = HUE[look?.c] || HUE.teal, a = GLOW[look?.a] || GLOW.gold, id = 'egg' + Math.random().toString(36).slice(2, 8);
    const on = { dots: [[110, 110, 13], [160, 92, 10], [184, 150, 14], [130, 160, 11], [98, 196, 12], [152, 212, 15], [192, 208, 9], [140, 62, 8]].map(([x, y, r]) => dot(x, y, r, a)).join(''),
      bands: line('M60 110q85 34 170 0M60 158q85 34 170 0M60 206q85 34 170 0', a, 15), zigzag: line('M64 116l22 22l22 -22l22 22l22 -22l22 22l22 -22l22 22M58 176l22 22l22 -22l22 22l22 -22l22 22l22 -22l22 22', a, 11),
      stars: [[118, 104, 17], [172, 122, 14], [110, 176, 15], [160, 194, 20], [144, 62, 10], [200, 180, 11]].map((x) => star(...x, a)).join(''), swirls: line('M118 120c0 -20 28 -20 28 0c0 14 -18 14 -18 2M166 170c0 -24 34 -24 34 0c0 16 -22 16 -22 2M100 196c0 -18 26 -18 26 0c0 12 -16 12 -16 2M160 84c0 -14 20 -14 20 0', a, 8) }[look?.shell] || '';
    const shape = 'M145 24C196 24 224 118 224 172C224 228 190 262 145 262S66 228 66 172C66 118 94 24 145 24z';
    const crack = ['', 'M140 24l10 26l-16 18l14 20', 'M140 24l10 26l-16 18l14 20M148 88l-22 16l12 18M148 88l22 14l-8 20', 'M140 24l10 26l-16 18l14 20M66 140l24 -14l20 20l22 -22l22 22l20 -20l22 18l28 -16'][cracks] || '';
    return `<svg class="dragon egg" viewBox="0 0 290 284" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} xmlns="http://www.w3.org/2000/svg"><ellipse cx="145" cy="264" rx="74" ry="11" fill="#0c1a2a" opacity=".25"/><clipPath id="${id}"><path d="${shape}"/></clipPath><g class="shell">${p(shape, c)}<g clip-path="url(#${id})">${on}${p('M190 40C240 110 236 230 150 268L240 268V40z', d, 'opacity=".35"')}</g><ellipse cx="112" cy="86" rx="13" ry="27" fill="${l}" opacity=".65" transform="rotate(20 112 86)"/>${crack ? line(crack, '#28355a', 5) : ''}</g></svg>`;
  }
  // d: app.dragon, { name, stage, look, wear }. Falls back to Toggle when she has no dragon yet.
  function myDragonSVG(d, opt = {}) {
    if (!d?.look) return dragonSVG('toggle', opt);
    if (d.stage === 'egg') return eggSVG(d.look, opt.cracks, opt.label);
    const L = d.look, [c, dk, l] = HUE[L.c] || HUE.teal;
    return dragonSVG('mine', { ...opt, wear: opt.wear || d.wear || {}, look: { kind: 'hearthkin', stage: d.stage, young: d.stage !== 'grown', horns: HORNS[L.horns] || 'hearthkin', tail: TAIL[L.tail] || 'hearthkin', marks: L.marks || 'none', over: { c, d: dk, l, a: GLOW[L.a] || GLOW.gold } } });
  }
  window.dragonSVG = dragonSVG; window.eggSVG = eggSVG; window.myDragonSVG = myDragonSVG;
  window.dragonNames = Object.keys(WHO);
})();
