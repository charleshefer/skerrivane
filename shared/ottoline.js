// Keeper Ottoline in many poses, in the same cut-paper style as shared/dragons.js.
// ottolineSVG(pose), ottolinePoses: the maths check owns this file. OTTO.svg(pose) returns an <svg> string. OTTO_POSES lists the ones used between questions, with what she says.
const OTTO = (() => {
  const c = "#6d9354", d = "#4b6b3c", l = "#dbe6ae", leaf = "#3f6b38", ink = "#14202e", gold = "#f6b93b", wood = "#7a5a3c", pale = "#eef3e6", rim = "#f6d58a";
  const p = (a, f, x = "") => `<path d="${a}" fill="${f}" ${x}/>`, line = (a, s, w, x = "") => `<path d="${a}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`, dot = (x, y, r, f, o = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
  const flower = (x, y, a = "#e58fa8") => [0, 72, 144, 216, 288].map((t) => dot((x + 8 * Math.cos(t * Math.PI / 180)).toFixed(1), (y + 8 * Math.sin(t * Math.PI / 180)).toFixed(1), 6.5, a)).join("") + dot(x, y, 5, "#fbe08a");
  const claw = (x, y) => dot(x - 1, y - 7, 5, d) + dot(x + 3, y, 5, d) + dot(x - 1, y + 7, 5, d);
  const arm = (path, x, y) => line(path, d, 15) + claw(x, y);
  const nearArm = (path, x, y) => line(path, c, 16) + dot(x, y - 7, 5, c) + dot(x + 5, y, 5, c) + dot(x, y + 7, 5, c);
  const DOWN = arm("M176 188C186 204 196 208 212 204", 215, 204);
  const eyes = { open: `<ellipse cx="197" cy="87" rx="18" ry="20" fill="#fff"/>` + dot(201, 89, 11, ink) + dot(205, 84, 3.6, "#fff") + p("M178 82a19 19 0 0 1 38 0q-19 -7 -38 0z", d),
    down: `<ellipse cx="197" cy="87" rx="18" ry="20" fill="#fff"/>` + dot(203, 96, 10, ink) + dot(206, 92, 3.2, "#fff") + p("M178 88a19 21 0 0 1 38 0q-19 -5 -38 0z", d),
    up: `<ellipse cx="197" cy="87" rx="18" ry="20" fill="#fff"/>` + dot(203, 80, 11, ink) + dot(207, 75, 3.6, "#fff"),
    happy: line("M182 91q15 -19 30 0", ink, 6), shut: line("M182 88q15 12 30 0", ink, 6) };
  const mouths = { calm: line("M208 127q22 13 42 -4", ink, 4.5), happy: p("M204 127q24 9 46 -7q-4 26 -24 25q-17 -1 -22 -18z", "#7d2436") + p("M213 138q12 -8 24 -2q-6 9 -14 9q-6 0 -10 -7z", "#ef8d8d"), o: `<ellipse cx="236" cy="131" rx="7" ry="9" fill="#7d2436"/>`, flat: line("M216 130q12 5 24 0", ink, 4.5) };
  const WING = p("M150 178C140 128 100 108 52 112C68 126 68 138 58 150C76 152 80 164 74 178C92 176 102 186 104 200C120 190 138 190 150 178z", d) + line("M146 174C122 146 92 128 62 116M146 174C120 160 96 152 68 150M146 174C126 172 108 174 82 176", c, 3.5, 'opacity=".7"');
  const FAR = p("M142 168C146 120 118 92 84 82C92 100 88 110 78 118C90 124 90 136 82 146C98 148 106 160 108 178z", d, 'opacity=".75"');
  const garden = (extra) => [[96, 216, 15], [112, 200, 17], [132, 188, 15], [46, 222, 14], [62, 204, 13]].map(([x, y, r]) => dot(x, y, r, leaf)).join("") + line("M112 200v-24M94 214l-8 -20M132 188l6 -18M50 214l-8 -22", leaf, 4) + flower(112, 172) + flower(84, 192) + flower(40, 188) + dot(138, 168, 6, "#fbe08a") + (extra ? line("M70 206l-4 -40M124 192v-44", leaf, 4) + flower(66, 160, gold) + flower(124, 142, "#fff") : "");
  // o: { eye, mouth, tilt, arm, under (drawn behind her), over (drawn last), wingUp, extra, hat }
  function draw(o) {
    let s = (o.under || "") + line("M112 262C60 284 22 262 30 218C34 196 52 190 60 202", c, 24) + p("M40 208L52 168L84 200L62 218z", d);
    s += o.wingUp ? p("M150 176C160 110 140 50 92 14C94 40 82 50 66 50C78 66 70 82 54 88C74 98 74 114 62 126C90 128 104 150 112 176z", d, 'opacity=".75"') : FAR;
    s += p("M168 236h38c14 0 22 10 22 24v8q0 6 -6 6h-54z", d) + p("M150 142C108 150 82 196 86 240C88 266 104 276 128 276H186C206 276 214 256 208 228C202 200 200 180 198 150z", c) + p("M178 152C162 180 158 214 170 262C190 268 208 254 207 230C202 200 200 180 198 150z", l) + line("M168 194q18 6 33 0M167 214q20 6 37 0M169 234q20 6 37 0", c, 3, 'opacity=".45"');
    s += p("M104 230C108 206 146 204 154 232C158 246 156 254 160 258H176c8 0 12 6 12 12q0 6 -6 6H120C104 276 100 252 104 230z", c) + line("M112 236c6 -18 32 -18 38 2", d, 4) + [166, 176, 186].map((x) => p(`M${x - 5} 276l5 -9l5 9z`, l)).join("");
    s += (o.wingUp ? "" : "") + (o.arm ?? DOWN);
    s += o.wingUp ? p("M152 180C150 120 112 70 44 58C58 78 54 92 38 100C56 108 58 124 46 138C70 138 78 152 74 170C96 166 106 178 110 196C124 186 140 184 152 180z", d) + line("M148 176C124 130 88 88 54 66M148 176C116 144 82 120 48 104M148 176C120 162 92 150 58 142", c, 3.5, 'opacity=".7"') : WING;
    s += garden(o.extra);
    const horns = line("M164 60C150 44 146 30 132 24M152 44C142 46 136 44 128 42M190 48C190 32 196 24 192 10M192 30C200 26 204 22 208 16", wood, 8);
    const head = horns + p("M196 42C164 38 144 62 144 92C144 126 168 148 204 150C244 152 268 136 266 112C265 96 250 92 236 86C232 58 218 45 196 42z", c) + p("M170 128C196 128 232 132 266 108C270 134 246 152 204 150C188 149 176 142 170 128z", l) + dot(253, 103, 3.6, d) + dot(240, 100, 3.2, d) + dot(174, 114, 9, "#ef8d8d", 'opacity=".45"')
      + (eyes[o.eye || "open"]) + (mouths[o.mouth || "calm"]) + `<circle cx="198" cy="87" r="24" fill="none" stroke="${rim}" stroke-width="5"/>` + line("M174 84L148 78M222 84q6 -5 12 1", rim, 5) + p("M206 148C204 168 212 182 224 192C228 176 228 160 222 146z", pale) + (o.hat || "");
    s += p("M146 108C144 136 142 150 148 176L200 176C204 156 204 144 214 128z", c) + `<g transform="rotate(${o.tilt || 0} 176 130)">${head}</g>` + (o.over || "");
    return `<svg class="dragon" viewBox="0 0 290 284" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><svg width="290" height="284" viewBox="${o.box || "0 0 312 284"}" preserveAspectRatio="xMidYMax meet">${s}</svg></svg>`;
  }
  const lamp = (x, y) => line(`M${x - 12} ${y}q12 -22 24 0`, "#5d7f99", 4) + dot(x, y + 28, 44, gold, 'opacity=".22"') + p(`M${x - 16} ${y}h32l4 8h-40z`, "#5d7f99") + p(`M${x - 16} ${y + 8}h32v38h-32z`, gold) + p(`M${x} ${y + 14}c9 11 9 15 9 18a9 9 0 0 1 -18 0c0 -4 4 -8 9 -18z`, "#fff3d0") + p(`M${x - 20} ${y + 46}h40v8h-40z`, "#5d7f99");
  const steam = (x, y) => line(`M${x} ${y}q-7 -9 0 -17t0 -17M${x + 14} ${y}q-7 -9 0 -17t0 -17`, "#dce8ec", 4, 'opacity=".7"');
  const zz = `<text x="248" y="52" font-family="Londrina Solid,sans-serif" font-size="30" fill="#dce8ec">z</text><text x="268" y="32" font-family="Londrina Solid,sans-serif" font-size="42" fill="#dce8ec">z</text>`;
  const toggle = () => (window.dragonSVG ? dragonSVG("toggle", { mood: "happy" }).replace("<svg ", '<svg x="34" y="66" width="118" height="116" ') : "");
  const POSES = {
    lantern: { eye: "up", arm: arm("M176 188C200 196 226 186 246 158", 250, 152), over: lamp(262, 166), },
    book: { eye: "down", tilt: 6, over: p("M176 200L226 212L226 262L176 250z", "#7a2440") + p("M276 200L226 212L226 262L276 250z", "#9c3353") + p("M181 197q24 -2 45 12v46q-20 -13 -45 -12z", "#fff8e6") + p("M271 197q-24 -2 -45 12v46q20 -13 45 -12z", "#f1e6c8") + line("M189 210q16 0 28 7M189 222q16 0 28 7M189 234q16 0 28 7M263 210q-16 0 -28 7M263 222q-16 0 -28 7M263 234q-16 0 -28 7", "#a9946a", 2.5) + claw(180, 236) },
    tea: { eye: "happy", arm: arm("M176 188C190 210 212 214 232 206", 234, 206), over: steam(250, 172) + p("M236 180h42v30q0 14 -14 14h-14q-14 0 -14 -14z", "#e8794f") + line("M278 188q18 0 14 14q-3 10 -16 9", "#e8794f", 6) + p("M236 188h42v7h-42z", "#fff3d0") },
    board: { mouth: "happy", eye: "open", box: "0 0 400 284", under: line("M306 270L322 60M392 270L376 60", wood, 7), arm: arm("M176 188C200 200 226 196 246 184", 250, 182), over: `<rect x="286" y="46" width="112" height="122" rx="6" fill="${wood}"/><rect x="294" y="54" width="96" height="106" fill="#17324a"/>` + p("M304 118q26 -32 56 -4l18 -16q-5 20 0 40l-18 -16q-30 28 -56 -4z", "#dce8ec") + dot(322, 114, 4, "#17324a") + dot(312, 78, 5, "#a9c0cb") + dot(326, 68, 4, "#a9c0cb") + line("M250 184L300 126", rim, 5) },
    glass: { eye: "open", mouth: "o", tilt: -3, arm: arm("M176 188C204 196 232 178 240 156", 240, 150), over: line("M236 156L222 124", wood, 9) + dot(205, 88, 40, rim) + dot(205, 88, 33, "#eaf5f7") + dot(209, 90, 21, ink) + dot(217, 80, 7, "#fff") },
    watering: { eye: "happy", mouth: "happy", extra: 1, box: "0 0 326 284", arm: arm("M176 188C196 204 214 208 232 200", 234, 200), over: p("M232 186h44l5 48h-54z", "#5b9bdb") + line("M236 190q20 -34 40 0", "#3a70ae", 6) + line("M278 220L302 190", "#5b9bdb", 9) + p("M294 180l18 14l-6 8l-20 -14z", "#3a70ae") + [[306, 212], [298, 226], [308, 240], [300, 254]].map(([x, y]) => dot(x, y, 3.5, "#a9d5ee")).join("") + line("M302 280v-14", leaf, 4) + flower(302, 264, gold) },
    knitting: { eye: "down", arm: arm("M176 188C190 206 206 208 222 200", 224, 200), over: p("M196 206h58v30q-10 10 0 22t-4 22h-46q-10 -12 -2 -22t-6 -22z", "#e8794f") + line("M198 220h56M200 238h52M200 256h54M202 270h48", "#f6b93b", 5) + line("M186 214L262 196M192 194L264 214", rim, 5) + dot(284, 260, 18, "#e8794f") + line("M270 254q14 -10 28 4M270 266q14 -10 28 2", "#b9542f", 3) + line("M252 208q34 10 30 36", "#e8794f", 3.5) },
    umbrella: { eye: "up", box: "0 -40 310 324", arm: arm("M176 188C204 200 232 186 240 166", 244, 164), under: [[24, 40], [58, 96], [18, 130], [292, 90], [300, 160], [286, 220], [36, 70]].map(([x, y]) => line(`M${x} ${y}l-5 16`, "#7fb0d8", 4)).join(""), over: line("M246 184V-12", wood, 6) + p("M116 26C130 -40 330 -52 306 40Q286 22 262 36Q236 18 210 34Q184 16 160 34Q138 18 116 26z", "#8b68b8") + p("M210 34Q184 16 160 34Q176 -20 222 -26Q236 -4 210 34z", "#a98bd0") },
    flying: { wingUp: 1, eye: "happy", mouth: "happy", box: "0 0 310 316", under: `<ellipse cx="150" cy="306" rx="82" ry="8" fill="#0a1726"/>` + p("M210 262q2 -20 22 -18q8 -18 28 -10q18 -8 24 10q20 0 18 18z", "#2b4c6b") + p("M4 236q2 -14 16 -12q6 -14 20 -8q14 -4 18 8q12 0 12 12z", "#2b4c6b"), arm: arm("M176 188C200 190 218 176 232 158", 236, 154) },
    asleep: { eye: "shut", mouth: "flat", tilt: 10, hat: p("M150 66C156 28 206 22 234 58C206 50 176 52 150 66z", "#8b68b8") + p("M152 56C130 40 112 56 104 92C122 78 140 74 160 60z", "#8b68b8") + dot(104, 96, 9, pale) + line("M150 66C176 50 206 50 236 60", pale, 9), over: zz + dot(276, 128, 13, "#bfe3ee", 'opacity=".75"') + dot(272, 123, 3.5, "#fff") },
    toggle: { eye: "open", mouth: "happy", toggle: 1 },
    party: { eye: "happy", mouth: "happy", wingUp: 1, arm: arm("M176 188C202 184 224 164 234 138", 236, 132), hat: p("M168 48L196 -4L222 44Q194 34 168 48z", "#e8794f") + line("M176 34L210 26M186 16L204 12", gold, 5) + dot(196, -4, 8, gold), box: "0 -20 310 304", under: [[24, 30, gold], [250, 24, "#e58fa8"], [282, 70, gold], [16, 160, "#8b68b8"], [290, 150, "#5b9bdb"], [262, 200, "#e8794f"], [120, 8, "#5b9bdb"], [294, 230, "#e58fa8"]].map(([x, y, f], i) => `<rect x="${x}" y="${y}" width="11" height="11" rx="2" fill="${f}" transform="rotate(${i * 37} ${x} ${y})"/>`).join("") }
  };
  function svg(name) { const o = POSES[name] || POSES.lantern; return draw(o.toggle ? { ...o, over: toggle() } : o); }
  const SAYS = {
    lantern: "“Hold still, little flame. Now then, this one.”", book: "“I have read this book nine times. I still like the pictures best.”", tea: "“Rough working is good working. So is tea.”", board: "“Draw it if you can. A picture does half the thinking.”",
    glass: "“Look closely. Then look again. I often miss things.”", watering: "“Things grow if you keep at them. Even sunflowers. Even sums.”", knitting: "“Take your time. This scarf has taken me two hundred years.”", umbrella: "“If it is new to you, tell me. New is allowed.”",
    flying: "“Oof. I have not done this since the last lighthouse.”", asleep: "“Hmm. Yes. Carry on… I was only resting my eyes.”", toggle: "“Toggle, please stop hiccuping on the lanterns.”"
  };
  const names = Object.keys(SAYS); // the quiet poses for question time; "party" is for the end of a check
  // A shuffled run through every pose before any comes back, the same each time for a given count.
  const order = [0, 3, 8, 1, 10, 5, 4, 9, 2, 7, 6];
  const at = (n) => names[order[n % order.length]];
  window.ottolineSVG = svg; window.ottolinePoses = names;
  return { svg, says: (k) => SAYS[k], at, names: Object.keys(POSES) };
})();
