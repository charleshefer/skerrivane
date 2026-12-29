/* Everything she can win: things to wear, dragon friends, and stickers. All drawn here, all original.
   Wearables share the dragons' own coordinates (viewBox 0 0 290 284), so they fit every dragon. */
(function () {
  const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  const c = (x, y, r, f, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
  const e = (x, y, a, b, f, o = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
  const r = (x, y, w, h, f, q = 0, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${o}/>`;
  const l = (d, s, w) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const star = (x, y, R, f, o = '') => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? R * .46 : R; d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); } return p(d + 'z', f, o); };
  const G = '#f6b93b', D = '#d99a1f', I = '#14283c', W = '#f4f8f9';

  window.RARITY = [
    { id: 'common', name: 'Common', color: '#a9c0cb' }, { id: 'uncommon', name: 'Uncommon', color: '#7fc46a' },
    { id: 'rare', name: 'Rare', color: '#5fa8f0' }, { id: 'epic', name: 'Epic', color: '#c08bf0' }, { id: 'legendary', name: 'Legendary', color: '#f6b93b' }];

  /* ---------- things to wear. slot: head, face, neck, hand. t: 0 common to 4 legendary ---------- */
  window.WEAR = [
    { id: 'party-hat', slot: 'head', t: 0, name: 'Party hat', svg: p('M160 54L196 -14L230 52C208 42 182 42 160 54z', '#e8597a') + p('M170 35L178 20L221 34L226 44z', '#ffd86b') + c(196, -12, 9, W) },
    { id: 'bobble-hat', slot: 'head', t: 0, name: 'Bobble hat', svg: p('M154 58C152 16 236 10 234 56z', '#3f8fc9') + l('M172 36l8 8l8 -8l8 8l8 -8l8 8', W, 5) + r(148, 48, 92, 16, '#2b6b9c', 8) + c(194, 14, 13, W) },
    { id: 'acorn-cap', slot: 'head', t: 0, name: 'Acorn cap', svg: p('M150 56C152 22 234 16 238 54C212 46 176 46 150 56z', '#8a5a33') + l('M168 36l14 10M184 30l16 16M204 28l16 16', '#6b4325', 4) + l('M194 26q2 -14 12 -18', '#6b4325', 7) },
    { id: 'daisy-crown', slot: 'head', t: 0, name: 'Daisy crown', svg: l('M150 60Q194 34 238 58', '#4f8040', 7) + [[156, 56], [176, 47], [196, 44], [216, 47], [234, 55]].map(([x, y]) => [0, 60, 120, 180, 240, 300].map((a) => c(x + 6.5 * Math.cos(a * Math.PI / 180), y + 6.5 * Math.sin(a * Math.PI / 180), 4.6, W)).join('') + c(x, y, 4.4, G)).join('') },
    { id: 'chef-hat', slot: 'head', t: 1, name: 'Baker’s hat', svg: p('M160 46C140 34 148 6 172 12C178 -8 212 -8 218 10C244 4 250 34 230 46z', W) + r(158, 40, 74, 18, '#d5e0e4', 4) },
    { id: 'pirate-hat', slot: 'head', t: 1, name: 'Pirate hat', svg: p('M136 58C150 20 178 6 194 6C212 6 240 20 254 56C222 40 168 42 136 58z', '#22303f') + l('M140 54C170 38 220 37 250 52', G, 4) + c(195, 24, 8, W) + r(190, 29, 10, 6, W, 2) + c(192, 24, 2, '#22303f') + c(198, 24, 2, '#22303f') },
    { id: 'wizard-hat', slot: 'head', t: 2, name: 'Wizard hat', svg: p('M164 50C176 14 178 -8 216 -30C208 -8 222 18 228 48z', '#4b3f9e') + p('M134 60C160 40 232 38 258 58C232 66 160 68 134 60z', '#372e7c') + star(192, 24, 8, G) + star(208, 4, 5, G) + star(212, 34, 5, G) },
    { id: 'antler-lights', slot: 'head', t: 2, name: 'Antlers with lights', svg: l('M168 50C150 34 148 14 134 6M154 28C142 28 136 24 128 22M214 46C222 28 220 12 230 -2M221 22C232 20 238 14 244 8', '#8a5a33', 8) + [[134, 6, '#e8597a'], [128, 22, G], [152, 24, '#5fc7e8'], [230, -2, G], [244, 8, '#e8597a'], [220, 20, '#7fc46a']].map(([x, y, f]) => c(x, y, 10, f, 'opacity=".3"') + c(x, y, 5.5, f)).join('') },
    { id: 'lighthouse-hat', slot: 'head', t: 3, name: 'Lighthouse hat', svg: p('M170 52L178 -4H212L222 50C206 44 186 44 170 52z', W) + p('M173 32L176 14H215L218 31C204 27 188 27 173 32z', '#e8794f') + r(172, -10, 46, 8, I, 3) + p('M178 -26L120 -44V-4z', G, 'opacity=".45"') + p('M212 -26L270 -44V-4z', G, 'opacity=".45"') + r(181, -30, 28, 21, G, 4) + p('M176 -30L195 -46L214 -30z', I) + p('M146 58C170 44 222 42 244 56C222 64 168 66 146 58z', '#6d8796') },
    { id: 'star-crown', slot: 'head', t: 4, name: 'Crown of stars', svg: p('M154 56L148 10L172 30L195 -2L218 30L242 10L236 54C210 44 180 44 154 56z', G) + l('M157 49C182 38 210 38 234 48', D, 6) + star(148, 6, 9, W) + star(195, -8, 12, W) + star(242, 6, 9, W) + c(195, 28, 6, '#e8597a') + c(172, 36, 4, '#5fa8f0') + c(218, 36, 4, '#5fa8f0') },
    { id: 'round-specs', slot: 'face', t: 0, name: 'Round specs', svg: `<circle cx="198" cy="87" r="24" fill="#cfe9f4" fill-opacity=".25" stroke="#d9633b" stroke-width="6"/>` + l('M174 84L146 78M222 84q7 -6 13 1', '#d9633b', 6) },
    { id: 'eye-patch', slot: 'face', t: 1, name: 'Eye patch', svg: l('M146 70L250 96', '#22303f', 5) + p('M176 74C190 68 210 72 220 82C222 104 208 114 196 112C180 110 172 92 176 74z', '#22303f') + star(198, 92, 8, G) },
    { id: 'star-shades', slot: 'face', t: 1, name: 'Star shades', svg: l('M176 82L146 76M222 86L238 90', '#e8597a', 6) + star(199, 88, 32, '#e8597a') + star(199, 88, 21, '#4a1a33') + l('M190 82l8 -7', W, 3) },
    { id: 'monocle', slot: 'face', t: 2, name: 'Gold monocle', svg: `<circle cx="198" cy="87" r="24" fill="#dff1f8" fill-opacity=".3" stroke="${G}" stroke-width="6"/>` + l('M182 105C174 130 166 146 168 176', D, 3) + l('M188 78q4 -6 10 -6', W, 4) },
    { id: 'stripy-scarf', slot: 'neck', t: 0, name: 'Stripy scarf', svg: p('M142 152C160 164 190 166 210 156L206 178C186 186 162 184 142 174z', '#3f9e8f') + p('M150 174L140 224L158 218L168 228L170 178z', '#2f7d71') + l('M156 160l-2 18M174 164v19M192 162l2 18M147 192l21 3M144 208l23 3', W, 5) },
    { id: 'bow-tie', slot: 'neck', t: 0, name: 'Bow tie', svg: p('M186 166L160 150V184zM186 166L212 150V184z', '#e8597a') + c(186, 166, 8, '#b93a5b') + [[168, 162], [168, 172], [204, 162], [204, 172]].map(([x, y]) => c(x, y, 2.6, W)).join('') },
    { id: 'shell-beads', slot: 'neck', t: 1, name: 'Shell beads', svg: [[148, 156], [159, 165], [172, 170], [187, 170], [200, 164]].map(([x, y], i) => c(x, y, 7.5, ['#f4c6b0', '#fff1e4'][i % 2])).join('') + p('M180 172C166 178 166 196 180 200C194 196 194 178 180 172z', '#f0906e') + l('M180 176v20M174 180l2 16M186 180l-2 16', '#d06a4a', 2) },
    { id: 'gold-medal', slot: 'neck', t: 2, name: 'Gold medal', svg: p('M150 154L178 200L190 196L166 160z', '#3f78c9') + p('M206 154L182 200L172 194L192 160z', '#5b9bdb') + c(180, 208, 19, G) + c(180, 208, 14, D) + star(180, 208, 10, '#fff0c4') },
    { id: 'lantern-collar', slot: 'neck', t: 3, name: 'Lantern collar', svg: l('M143 156C160 172 190 172 209 158', '#5b3f7c', 9) + [[152, 170], [176, 178], [200, 170]].map(([x, y]) => c(x, y + 8, 17, G, 'opacity=".3"') + r(x - 7, y, 14, 18, G, 4) + r(x - 8, y - 3, 16, 5, '#5b3f7c', 2) + r(x - 8, y + 16, 16, 4, '#5b3f7c', 2)).join('') },
    { id: 'balloon', slot: 'hand', t: 0, name: 'Red balloon', svg: l('M218 204C226 180 240 176 250 150', '#a9c0cb', 3) + e(254, 122, 22, 27, '#e8594f') + p('M248 148h12l-6 -8z', '#c03f38') + e(246, 112, 5, 9, '#fff', 'opacity=".5"') },
    { id: 'ice-cream', slot: 'hand', t: 0, name: 'Ice cream', svg: p('M222 184L250 184L234 226z', '#e0a860') + l('M226 192l16 14M246 190l-16 18', '#b97f3a', 2.5) + c(228, 178, 12, '#f7b7c8') + c(245, 178, 12, '#cdeadf') + c(236, 164, 12, '#fff3d0') + c(238, 151, 5, '#d8433f') },
    { id: 'magnifier', slot: 'hand', t: 1, name: 'Magnifying glass', svg: l('M218 212L234 190', '#7a4d2c', 9) + `<circle cx="247" cy="172" r="19" fill="#dff1f8" fill-opacity=".55" stroke="${G}" stroke-width="6"/>` + l('M238 168q4 -9 12 -9', W, 4) },
    { id: 'sparkler', slot: 'hand', t: 1, name: 'Sparkler', svg: l('M216 212L244 168', '#8ea2ad', 4) + c(247, 162, 22, G, 'opacity=".25"') + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => l(`M${(247 + 7 * Math.cos(a / 57.3)).toFixed(1)} ${(162 + 7 * Math.sin(a / 57.3)).toFixed(1)}L${(247 + (a % 90 ? 15 : 22) * Math.cos(a / 57.3)).toFixed(1)} ${(162 + (a % 90 ? 15 : 22) * Math.sin(a / 57.3)).toFixed(1)}`, '#ffe08a', 4)).join('') + c(247, 162, 6, W) },
    { id: 'spyglass', slot: 'hand', t: 2, name: 'Brass spyglass', svg: `<g transform="rotate(-24 232 196)">` + r(208, 187, 26, 18, '#7a4d2c', 3) + r(232, 184, 24, 24, G, 3) + r(254, 180, 14, 32, D, 3) + r(264, 183, 5, 26, '#cfe9f4', 2) + '</g>' },
    { id: 'storm-kite', slot: 'hand', t: 3, name: 'Storm kite', svg: l('M218 204C230 176 240 160 246 134', '#dce8ec', 2.5) + p('M250 62L282 98L246 140L220 96z', '#5b4bb0') + p('M250 62L282 98L248 100z', '#8a78e0') + p('M246 140L220 96L248 100z', '#3f338a') + p('M254 78l-12 24h9l-5 18l17 -25h-10l7 -17z', G) },
    { id: 'golden-whisk', slot: 'hand', t: 4, name: 'The Golden Whisk', svg: c(248, 160, 34, G, 'opacity=".22"') + l('M216 214L234 186', D, 9) + l('M234 186C222 158 236 132 254 132C270 136 266 168 234 186M234 186C232 160 244 140 254 132M234 186C250 172 262 152 254 132', G, 4.5) + star(274, 136, 7, W) + star(224, 142, 5, W) }
  ];

  /* ---------- dragon friends, in the order they arrive. look: see dragons.js ---------- */
  window.FRIENDS = [
    { id: 'toggle', name: 'Toggle', t: 0, who: 'toggle', bio: 'Brave, hungry, hiccups sparks.' },
    { id: 'biscuit', name: 'Biscuit', t: 0, look: { kind: 'hearthkin', young: 1, over: { c: '#e6b87a', d: '#c08f50', l: '#fbecc9', a: '#8a5a33' } }, bio: 'Always warm. Leaves crumbs.' },
    { id: 'dot', name: 'Dot', t: 0, who: 'dot', bio: 'Will bet you she wins. Pays up when she doesn’t.' },
    { id: 'puddle', name: 'Puddle', t: 1, look: { kind: 'tidewright', young: 1, over: { c: '#6fc3e0', d: '#3f94b8', l: '#e2f5fb', a: '#f7b7c8' } }, bio: 'Finds water anywhere. Stands in it.' },
    { id: 'thimble', name: 'Thimble', t: 1, look: { kind: 'knotter', young: 1, over: { c: '#e88aa8', d: '#bd5f80', l: '#fbdde6', a: '#7fd0c0' } }, bio: 'Can untie any knot except her own whiskers.' },
    { id: 'sprocket', name: 'Captain Sprocket', t: 1, who: 'sprocket', bio: 'Her boats nearly float.' },
    { id: 'whiffle', name: 'Whiffle', t: 1, look: { kind: 'kitefolk', young: 1, over: { c: '#8fd6b4', d: '#58a985', l: '#e6f8ee', a: '#f4a261' } }, bio: 'All ears. Blows away in a breeze.' },
    { id: 'quillan', name: 'Quillan', t: 1, who: 'quillan', bio: 'Drew the map. Lost the map.' },
    { id: 'turnip', name: 'Turnip', t: 2, look: { kind: 'mossback', young: 1, over: { c: '#c9a3d6', d: '#9670a8', l: '#f3e6f7', a: '#ffd86b' } }, bio: 'Grows vegetables on purpose, mostly.' },
    { id: 'marguerite', name: 'Marguerite Twine', t: 2, who: 'marguerite', bio: 'Sees patterns. Some of them are there.' },
    { id: 'fennimore', name: 'Fennimore Gilt', t: 2, who: 'fennimore', bio: 'Would sell you your own hat.' },
    { id: 'midnight', name: 'Midnight Snack', t: 3, look: { kind: 'lanternling', young: 1, over: { c: '#2b2f4a', d: '#191c30', l: '#4d5480', a: '#7ff0d8' } }, bio: 'Only awake when the pantry is.' },
    { id: 'ottoline', name: 'Keeper Ottoline', t: 3, who: 'ottoline', bio: 'Nine hundred years old. Asleep for six hundred.' },
    { id: 'marmalade', name: 'Marmalade', t: 3, look: { kind: 'kitefolk', over: { c: '#f08a3c', d: '#c2601c', l: '#ffe2b8', a: '#8a3ff0' } }, bio: 'Loud, orange, and right about most things.' },
    { id: 'opaline', name: 'Opaline', t: 4, look: { kind: 'knotter', over: { c: '#e9eef8', d: '#a9b8e6', l: '#fff6fb', a: '#f3a6d8' } }, bio: 'Shines a different colour for every secret she keeps.' }
  ];
  window.MIZZLE = { id: 'mizzle', name: 'Mizzle', t: 4, who: 'mizzle', bio: 'Number four hundred and twelve.' };

  /* ---------- stickers, 100 by 100. The white edge is the same drawing with a thick white stroke behind it ---------- */
  const S = [
    ['bun', 0, 'Iced bun', p('M14 62C14 30 86 30 86 62C86 80 14 80 14 62z', '#d98f45') + p('M20 54C24 30 76 30 80 54C70 62 64 52 56 58C46 64 38 52 20 54z', '#fbd3df') + c(50, 34, 6, '#d8433f')],
    ['fish', 0, 'Surprised fish', p('M12 50C28 22 62 24 74 46L92 30V70L74 54C62 76 28 78 12 50z', '#f0805e') + p('M40 32q14 18 0 38', '#d9633b') + c(28, 46, 6, W) + c(28, 46, 3, I) + c(17, 54, 3.5, '#7d2436')],
    ['shell', 0, 'Shell', p('M50 84C18 72 10 40 24 22C40 10 60 10 76 22C90 40 82 72 50 84z', '#f4b8a0') + l('M50 80V20M44 78L30 28M56 78L70 28', '#d98468', 4)],
    ['acorn', 0, 'Acorn', p('M26 44C26 74 42 86 50 90C58 86 74 74 74 44z', '#d99a4e') + p('M18 46C18 22 82 22 82 46z', '#8a5a33') + l('M50 26q0 -12 8 -16', '#8a5a33', 6)],
    ['cloud', 0, 'Grumpy cloud', c(34, 56, 20, '#a9c0cb') + c(56, 44, 24, '#a9c0cb') + c(74, 60, 16, '#a9c0cb') + r(30, 56, 46, 20, '#a9c0cb', 10) + l('M44 50l8 4M66 50l-8 4M48 66q7 -6 14 0', I, 3.5)],
    ['boat', 0, 'Little boat', p('M12 62H88C82 82 72 86 50 86S18 82 12 62z', '#b9583a') + r(47, 14, 5, 48, '#7a4d2c') + p('M54 16C80 32 84 48 82 58H54z', '#f4f8f9') + p('M45 24L20 58H45z', '#ffd86b')],
    ['teacup', 0, 'Cup of tea', p('M16 40H74C74 70 64 82 45 82S16 70 16 40z', '#4f8fd0') + l('M74 48c18 -4 16 22 -4 20', '#4f8fd0', 7) + e(45, 41, 29, 6, '#8a5a33') + l('M36 28q-6 -8 0 -16M52 28q-6 -8 0 -16', '#a9c0cb', 4)],
    ['toadstool', 0, 'Toadstool', p('M38 50H62L66 84C58 90 42 90 34 84z', '#f8ecd4') + p('M10 54C12 14 88 14 90 54C70 62 30 62 10 54z', '#d8433f') + c(34, 38, 7, W) + c(56, 28, 6, W) + c(70, 44, 6, W)],
    ['starfish', 0, 'Starfish', star(50, 52, 42, '#f4a261') + c(42, 48, 4, I) + c(58, 48, 4, I) + l('M44 60q6 6 12 0', I, 3.5)],
    ['kite', 0, 'Kite', p('M50 6L80 38L50 72L20 38z', '#4f8fd0') + p('M50 6L80 38H50z', '#f4d35e') + p('M50 72L20 38H50z', '#e8794f') + l('M50 72q14 8 4 20', '#e8597a', 5)],
    ['anchor', 1, 'Anchor', c(50, 20, 10, '#5d7788') + c(50, 20, 4.500, W) + r(45, 28, 10, 54, '#5d7788', 3) + r(30, 36, 40, 9, '#5d7788', 4) + l('M18 60C22 92 78 92 82 60', '#5d7788', 9)],
    ['moon', 1, 'Sleepy moon', p('M62 10C26 14 14 46 30 70C44 90 74 88 86 68C52 76 40 36 62 10z', '#ffd86b') + l('M34 52q6 5 11 0M42 68q5 4 9 0', I, 3.5)],
    ['crab', 1, 'Crab with plans', e(50, 58, 28, 20, '#e8594f') + l('M26 50C10 42 12 26 18 20M74 50C90 42 88 26 82 20M28 72l-12 10M72 72l12 10M36 78l-6 12M64 78l6 12', '#e8594f', 6) + c(18, 20, 9, '#e8594f') + c(82, 20, 9, '#e8594f') + c(42, 38, 6, W) + c(58, 38, 6, W) + c(42, 38, 3, I) + c(58, 38, 3, I) + l('M42 62q8 6 16 0', I, 3.5)],
    ['whale', 1, 'Whale', p('M10 56C10 30 60 26 70 50C76 60 82 54 82 40L72 30C82 28 88 34 88 36C90 30 96 28 98 30C98 44 92 48 90 50C90 76 70 82 46 82C22 82 10 72 10 56z', '#3f8fc9') + p('M14 66C30 74 54 74 68 68C62 80 26 84 14 66z', '#cfe9f4') + c(28, 54, 4, I) + l('M36 26q-2 -10 -10 -10M36 26q2 -10 10 -10', '#5fc7e8', 4)],
    ['lighthouse', 1, 'Lighthouse', p('M36 90L42 34H60L66 90z', W) + p('M38.500 70L40.500 52H61.500L63.500 70z', '#e8794f') + r(38, 28, 26, 7, I, 2) + r(43, 14, 16, 15, G, 3) + p('M40 15L51 4L62 15z', I) + p('M42 20L12 12V32z', G, 'opacity=".6"') + p('M60 20L90 12V32z', G, 'opacity=".6"')],
    ['airship', 1, 'Hot air balloon', p('M50 6C80 6 88 40 62 66H38C12 40 20 6 50 6z', '#e8597a') + p('M50 6C62 22 62 48 55 66H45C38 48 38 22 50 6z', '#ffd86b') + l('M40 66L43 76M60 66L57 76', '#7a4d2c', 3) + r(40, 76, 20, 14, '#9a6438', 3)],
    ['rainbow', 1, 'Rainbow', l('M14 74C14 20 86 20 86 74', '#e8594f', 9) + l('M23 74C23 34 77 34 77 74', '#ffd86b', 9) + l('M32 74C32 46 68 46 68 74', '#4fb7a5', 9) + c(18, 78, 11, W) + c(32, 80, 9, W) + c(82, 78, 11, W) + c(68, 80, 9, W)],
    ['octopus', 2, 'Octopus juggling', p('M24 46C24 10 76 10 76 46V62H24z', '#8b68b8') + l('M28 60C24 76 14 74 12 84M40 62C38 80 30 80 30 90M60 62C62 80 70 80 70 90M72 60C76 76 86 74 88 84', '#8b68b8', 9) + c(40, 42, 7, W) + c(60, 42, 7, W) + c(41, 43, 3.500, I) + c(59, 43, 3.500, I) + l('M44 54q6 5 12 0', I, 3) + c(14, 26, 6, G) + c(86, 26, 6, '#4fb7a5') + c(50, 6, 6, '#e8594f')],
    ['chest', 2, 'Treasure chest', p('M12 46C12 20 88 20 88 46z', '#9a6438') + r(12, 46, 76, 38, '#7a4d2c', 5) + r(12, 42, 76, 9, G) + r(43, 40, 14, 20, G, 3) + c(50, 50, 3.500, I) + c(28, 40, 6, '#ffe08a') + c(40, 37, 6, '#ffe08a') + c(66, 38, 6, '#ffe08a')],
    ['comet', 2, 'Comet', p('M66 34L6 74L24 78L14 92L74 50z', '#5fc7e8') + p('M70 40L20 72L40 74z', '#cfe9f4') + star(68, 34, 26, G) + c(62, 32, 3, I) + c(74, 32, 3, I) + l('M64 40q4 4 8 0', I, 3)],
    ['gem', 2, 'Enormous gem', p('M28 18H72L92 42L50 90L8 42z', '#4fc0d8') + p('M28 18L38 42L50 18L62 42L72 18z', '#a6e6f2') + p('M38 42H62L50 90z', '#7fd6e8') + p('M8 42H38L50 90z', '#2f9cb8')],
    ['owl', 2, 'Owl librarian', p('M22 30L30 14L42 22H58L70 14L78 30V62C78 82 64 90 50 90S22 82 22 62z', '#8a5a33') + e(50, 66, 18, 20, '#e0b577') + c(37, 40, 13, W) + c(63, 40, 13, W) + c(37, 40, 6, I) + c(63, 40, 6, I) + p('M44 50h12l-6 10z', G) + l('M24 40h0M50 40h0', G, 2)],
    ['golden-egg', 3, 'Golden egg', p('M50 8C76 8 84 90 50 90S24 8 50 8z', G) + l('M30 46l10 8l10 -8l10 8l10 -8', '#fff0c4', 5) + l('M29 62l10 8l11 -8l11 8l10 -8', D, 5) + star(84, 20, 8, '#ffe08a') + star(16, 30, 6, '#ffe08a')],
    ['serpent', 3, 'Sea serpent', p('M10 78C10 52 30 52 32 78zM38 78C38 44 62 44 64 78z', '#3f9e8f') + p('M70 78V40C62 22 78 10 90 22C98 30 94 40 84 40V78z', '#3f9e8f') + c(84, 26, 4, W) + c(85, 26, 2, I) + p('M70 22l-8 -8l12 0z', '#f0805e') + l('M4 80q12 -8 23 0t23 0t23 0t23 0', '#5fc7e8', 7)],
    ['sun-moon', 4, 'The sun and the moon having lunch', [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<g transform="rotate(${a} 40 44)">` + p('M34 14L40 2L46 14z', G) + '</g>').join('') + c(40, 44, 26, G) + c(32, 40, 3.500, I) + c(46, 40, 3.500, I) + l('M33 52q7 6 14 0', I, 3.5) + p('M78 34C58 38 54 62 66 76C76 86 92 82 96 72C76 76 66 52 78 34z', '#cfe0f4') + r(28, 78, 52, 8, '#9a6438', 4) + c(52, 73, 6, '#d8433f')]
  ];
  // Portraits of the dragons, cropped to the head.
  const face = (who, mood, bg) => `<circle cx="50" cy="50" r="44" fill="${bg}"/><svg x="8" y="10" width="84" height="80" viewBox="118 8 160 152">${dragonSVG(who, { mood }).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`;
  [['dot-face', 1, 'Dot, winning', 'dot', 'happy', '#2b4c6b'], ['sprocket-face', 1, 'Sprocket, sinking', 'sprocket', 'oops', '#1b3550'], ['ottoline-face', 2, 'Ottoline, thinking', 'ottoline', 'sleepy', '#33566f'], ['toggle-face', 3, 'Toggle, triumphant', 'toggle', 'happy', '#5b3f7c'], ['mizzle-face', 4, 'Who is that?', 'mizzle', 'calm', '#4d6675']].forEach(([id, t, name, who, mood, bg]) => S.push([id, t, name, () => face(who, mood, bg)]));
  window.STICKERS = S.map(([id, t, name, art]) => ({ id, t, name, art }));

  /* ---------- editions, so prizes don't run out: "party-hat~2" is the same hat in another clan's colours ---------- */
  const CLANS = ['Mossback', 'Tidewright', 'Knotter', 'Lanternling'];
  function dye(svg, turn) {
    return svg.replace(/#[0-9a-f]{6}\b/gi, (hex) => {
      const [R, G, B] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), hi = Math.max(R, G, B), lo = Math.min(R, G, B), d = hi - lo; let L = (hi + lo) / 2;
      if (hex === '#22303f') { L = .34; } else if (d < .16) return hex;
      const s0 = hex === '#22303f' ? .5 : d / (1 - Math.abs(2 * L - 1)), h = (((hi === R ? (G - B) / d : hi === G ? 2 + (B - R) / d : 4 + (R - G) / d) * 60 + turn) % 360 + 360) % 360;
      const k = (n) => (n + h / 30) % 12, a = s0 * Math.min(L, 1 - L), q = (n) => Math.round(255 * (L - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)))).toString(16).padStart(2, '0');
      return '#' + q(0) + q(8) + q(4);
    });
  }
  const made = {};
  window.wearable = (id) => {
    if (made[id]) return made[id]; const [base, n] = String(id).split('~'), x = WEAR.find((y) => y.id === base); if (!x) return null;
    return made[id] = !n ? x : { ...x, id, name: `${x.name}, ${CLANS[n - 1]} colours`, svg: dye(x.svg, n * 72) };
  };
  window.stickerOf = (id) => { const [base, gold] = String(id).split('~'), x = STICKERS.find((y) => y.id === base); return !x ? null : gold ? { ...x, id, gold: true, name: `${x.name}, gold edge` } : x; };
  // Every prize there is, plain ones first.
  window.ALL = {
    wear: [...WEAR.map((x) => x.id), ...[1, 2, 3, 4].flatMap((n) => WEAR.map((x) => `${x.id}~${n}`))],
    sticker: [...STICKERS.map((x) => x.id), ...STICKERS.map((x) => `${x.id}~1`)]
  };

  window.stickerSVG = (id, inner) => {
    const s = stickerOf(id); if (!s) return '';
    const round = typeof s.art === 'function', a = round ? s.art() : s.art, rim = s.gold ? '#f6b93b' : '#ffffff';
    const edge = round ? c(50, 50, 49, rim) : `<g fill="${rim}" stroke="${rim}" stroke-width="11" stroke-linejoin="round" stroke-linecap="round">${a.replace(/ (fill|stroke|stroke-width|opacity)="[^"]*"/g, (m, k) => k === 'fill' && m.includes('none') ? m : '')}</g>`;
    const g = edge + a; return inner ? g : `<svg class="sticker" viewBox="-8 -8 116 116" role="img" aria-label="${s.name}">${g}</svg>`;
  };
  window.friend = (id) => id === 'mine' && myself() ? { id, name: myself().name, t: 4, bio: 'Yours. Nobody else has one like it.' } : id === 'mizzle' ? MIZZLE : FRIENDS.find((f) => f.id === id) || FRIENDS[0];
  window.friendSVG = (id, opt = {}) => { const f = friend(id), w = {};  for (const [slot, item] of Object.entries(opt.wear || {})) { const x = wearable(item); if (x) w[slot] = x.svg; } return id === 'mine' ? myDragonSVG(myself(), { ...opt, wear: w }) : dragonSVG(f.who || 'toggle', { ...opt, look: f.look, wear: w }); };
  const BOX = { head: '118 -50 156 124', face: '140 50 112 76', neck: '130 142 96 92', hand: '196 54 94 178' };
  const TIGHT = { 'party-hat': '146 -26 98 92', 'bobble-hat': '140 -4 108 74', 'acorn-cap': '140 0 108 62', 'daisy-crown': '140 26 110 46', 'chef-hat': '142 -8 104 72', 'pirate-hat': '130 0 130 64', 'star-crown': '132 -26 126 90', balloon: '206 88 80 122', 'ice-cream': '202 140 68 92', magnifier: '206 144 72 76', sparkler: '206 134 70 84', spyglass: '196 160 82 72', 'storm-kite': '204 54 92 158', 'golden-whisk': '204 118 86 104' };
  window.wearSVG = (id) => { const x = wearable(id); return x ? `<svg class="wearable" viewBox="${TIGHT[id.split('~')[0]] || BOX[x.slot]}" role="img" aria-label="${x.name}">${x.svg}</svg>` : ''; };

  /* ---------- sticker book pages, 1000 by 640 ---------- */
  const cl = (x, y, k, f = '#fff', o = .9) => `<g fill="${f}" opacity="${o}" transform="translate(${x} ${y}) scale(${k})"><circle cx="0" cy="0" r="34"/><circle cx="40" cy="-16" r="44"/><circle cx="86" cy="0" r="32"/><rect x="-10" y="-4" width="104" height="38" rx="19"/></g>`;
  window.PAGES = [
    { name: 'The harbour', svg: r(0, 0, 1000, 640, '#8fd0e6') + c(850, 110, 54, '#ffe08a') + cl(150, 120, 1) + cl(520, 80, .8) + p('M0 330C120 250 260 260 380 330H0z', '#6a9a3f') + p('M640 340C760 230 920 240 1000 300V340z', '#7fb04f') + p('M860 262L872 120H908L922 262z', '#f4f8f9') + p('M867 190L871 156H910L914 190z', '#e8794f') + r(868, 96, 44, 28, G, 5) + p('M862 98L890 70L918 98z', I) + r(0, 330, 1000, 310, '#3f94b8') + l('M60 390h90M260 430h120M520 380h80M700 440h130M420 500h90', '#a6dcec', 6) + r(0, 520, 1000, 120, '#9a6438') + l('M0 560h1000M0 602h1000M150 520v40M420 520v40M700 520v40M280 562v40M560 562v40M860 562v40', '#7a4d2c', 5) + [90, 480, 900].map((x) => r(x, 480, 30, 60, '#7a4d2c', 6)).join('') },
    { name: 'Above the clouds', svg: r(0, 0, 1000, 640, '#33407a') + r(0, 260, 1000, 380, '#6c5aa8') + r(0, 430, 1000, 210, '#e89a9a') + [[80, 60], [230, 130], [390, 50], [560, 110], [700, 40], [930, 90], [470, 200], [140, 220], [840, 190]].map(([x, y], i) => star(x, y, 6 + i % 3 * 3, '#fff0c4')).join('') + p('M800 60C740 70 730 130 760 160C790 190 840 180 855 150C810 160 780 110 800 60z', '#ffe08a') + p('M150 330H390C370 420 300 470 270 480C230 460 170 420 150 330z', '#5a4470') + e(270, 330, 122, 26, '#6a9a3f') + p('M620 270H860C840 350 780 400 740 410C690 390 640 350 620 270z', '#5a4470') + e(740, 270, 122, 24, '#7fb04f') + cl(60, 560, 2, '#fff', .95) + cl(380, 600, 2.2, '#fff', .95) + cl(720, 560, 2, '#fff', .95) + cl(440, 470, 1, '#fff', .7) },
    { name: 'The Hearthkin kitchen', svg: r(0, 0, 1000, 640, '#f0c890') + [0, 1, 2, 3, 4, 5, 6].map((i) => r(i * 160 - 40, 0, 80, 460, '#ecbd7e')).join('') + r(0, 450, 1000, 190, '#a8653c') + l('M0 510h1000M0 575h1000', '#8a5030', 5) + r(70, 130, 340, 18, '#7a4d2c', 4) + r(70, 250, 340, 18, '#7a4d2c', 4) + r(90, 84, 40, 46, '#4fb7a5', 6) + r(144, 98, 34, 32, '#e8597a', 6) + e(330, 116, 40, 14, '#4f8fd0') + p('M560 460V210C560 90 880 90 880 210V460z', '#b9583a') + p('M620 460V270C620 180 820 180 820 270V460z', '#3a1c14') + p('M720 300C770 360 780 390 760 430C740 450 700 450 680 430C660 390 690 360 720 300z', '#f6b93b') + p('M722 360C748 392 746 420 734 434C722 442 706 436 700 424C696 400 712 384 722 360z', '#fff0c4') + r(540, 450, 360, 22, '#8a3f2a', 4) + r(90, 400, 380, 26, '#7a4d2c', 6) + r(116, 426, 24, 130, '#7a4d2c') + r(420, 426, 24, 130, '#7a4d2c') }
  ];
})();
