// Diagrams for the questions. Each entry of FIG returns an HTML string for q.f = [name, ...args].
const FIG = (() => {
  const K = "#14283c", T = "#1f8a8a", P = "#a8cdd6";
  const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" font-family="Andika,Verdana,sans-serif" font-size="17" fill="${K}">${body}</svg>`;
  const line = (a, b, c, d, w = 3, col = K) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  const text = (x, y, t, a = "middle", more = "") => `<text x="${x}" y="${y}" text-anchor="${a}" ${more}>${t}</text>`;
  const neg = (n) => String(n).replace("-", "−");
  const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
  const wedge = (cx, cy, r, a, b) => { const [x1, y1] = polar(cx, cy, r, a), [x2, y2] = polar(cx, cy, r, b);
    return `<path d="M${cx} ${cy}L${x1} ${y1}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 0 ${x2} ${y2}Z" fill="${P}"/>`; };
  return {
    sticks() { let s = ""; for (let n = 1, x = 14; n <= 3; x += n * 42 + 34, n++) { for (let i = 0; i <= n; i++) s += line(x + i * 42, 22, x + i * 42, 60, 5, "#7d5ba6"); for (let i = 0; i < n; i++) s += line(x + i * 42 + 4, 20, x + i * 42 + 38, 20, 5, "#7d5ba6") + line(x + i * 42 + 4, 62, x + i * 42 + 38, 62, 5, "#7d5ba6"); s += text(x + n * 21, 90, n); } return svg(370, 100, "Rows of 1, 2 and 3 joined squares made from sticks", s); },
    table(a, xs, b, ys) { return `<table><tr><th scope="row">${a}</th>${xs.map((v) => `<td>${v}</td>`).join("")}</tr><tr><th scope="row">${b}</th>${ys.map((v) => `<td>${v}</td>`).join("")}</tr></table>`; },
    rtri(b, h) { return svg(300, 190, `Right-angled triangle, base ${b}, height ${h}`, `<path d="M70 20V150H278Z" fill="${P}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M70 134H86V150" fill="none" stroke="${K}" stroke-width="2"/>` + text(60, 92, h, "end") + text(174, 176, b)); },
    prism(l, w, h) { return svg(320, 210, `Box ${l} long, ${w} wide and ${h} high`, `<g stroke="${K}" stroke-width="3" stroke-linejoin="round"><path d="M50 90H210V170H50Z" fill="${P}"/><path d="M50 90L110 40H270L210 90Z" fill="#cfe4e9"/><path d="M210 90L270 40V120L210 170Z" fill="#7fb0bd"/></g>` + text(130, 196, l) + text(42, 136, h, "end") + text(252, 164, w, "start")); },
    // rays at the given directions (degrees); labels[i] sits between ray i and the next one
    rays(dirs, labels) { const flat = Math.max(...dirs) <= 180, cx = 170, cy = flat ? 150 : 120, R = flat ? 135 : 112; let s = "";
      labels.forEach((t, i) => { if (t) s += wedge(cx, cy, 34, dirs[i], i + 1 < dirs.length ? dirs[i + 1] : dirs[0] + 360); });
      dirs.forEach((d) => { const [x, y] = polar(cx, cy, R, d); s += line(cx, cy, x, y); });
      labels.forEach((t, i) => { if (!t) return; const e = i + 1 < dirs.length ? dirs[i + 1] : dirs[0] + 360, [x, y] = polar(cx, cy, 62, (dirs[i] + e) / 2); s += text(x, y + 6, t, "middle", 'font-weight="700"'); });
      return svg(340, flat ? 172 : 240, "Angle diagram: " + labels.filter(Boolean).join(", "), s); },
    par(deg, top, bot) { const y1 = 60, y2 = 160, x2 = 150, x1 = x2 + 100 / Math.tan(deg * Math.PI / 180), e = 46, dx = e / Math.tan(deg * Math.PI / 180), arrow = (y) => `<path d="M62 ${y - 7}L72 ${y}L62 ${y + 7}" fill="none" stroke="${K}" stroke-width="3"/>`;
      const [a, b] = polar(x1, y1, 48, -(180 - deg) / 2), [c, d] = polar(x2, y2, 50, deg / 2);
      return svg(340, 220, `Two parallel lines crossed by a third line. Angles ${top} and ${bot} are between the parallel lines on the right`, wedge(x1, y1, 26, -(180 - deg), 0) + wedge(x2, y2, 28, 0, deg) + line(20, y1, 320, y1) + line(20, y2, 320, y2) + arrow(y1) + arrow(y2) + line(x2 - dx, y2 + e, x1 + dx, y1 - e) + text(a + 6, b + 8, top, "middle", 'font-weight="700"') + text(c + 4, d + 4, bot, "middle", 'font-weight="700"')); },
    rect() { return svg(300, 150, "A rectangle that is longer than it is wide", `<rect x="55" y="30" width="190" height="90" fill="${P}" stroke="${K}" stroke-width="3"/>`); },
    flip() { const p = "M0 0H56V20H20V40H44V60H20V100H0Z"; return svg(330, 170, "Shape A is a letter F. Shape B is the same shape facing the other way, across a dashed line", `<g fill="${T}"><path transform="translate(60 20)" d="${p}"/><path transform="translate(270 20) scale(-1 1)" d="${p}"/></g><line x1="165" y1="8" x2="165" y2="132" stroke="${K}" stroke-width="2" stroke-dasharray="7 7"/>` + text(86, 154, "A") + text(244, 154, "B")); },
    graph(xs, ys) { const X = (v) => 56 + v * 32, Y = (v) => 196 - v * 17; let s = ""; for (let v = 0; v <= 10; v += 2) s += line(56, Y(v), 318, Y(v), 1, "#9fb6c1") + text(46, Y(v) + 6, v, "end"); xs.forEach((v) => { s += text(X(v), 217, v); });
      s += `<polyline points="${xs.map((v, i) => X(v) + "," + Y(ys[i])).join(" ")}" fill="none" stroke="${T}" stroke-width="4"/>` + xs.map((v, i) => `<circle cx="${X(v)}" cy="${Y(ys[i])}" r="6"/>`).join("");
      return svg(340, 250, "Line graph of plant height in centimetres. " + xs.map((v, i) => `Day ${v}: ${ys[i]}`).join(", "), s + text(186, 242, "Day") + text(56, 14, "Height (cm)", "start")); },
    spin(cs) { const col = { r: "#d9633b", b: "#4f8fd0", y: "#f6b93b" }; let s = ""; [...cs].forEach((c, i) => { const a = i * 360 / cs.length, [x1, y1] = polar(110, 110, 98, a), [x2, y2] = polar(110, 110, 98, a + 360 / cs.length), [tx, ty] = polar(110, 110, 66, a + 180 / cs.length); s += `<path d="M110 110L${x1} ${y1}A98 98 0 0 0 ${x2} ${y2}Z" fill="${col[c]}" stroke="#dce8ec" stroke-width="3"/>` + text(tx, ty + 6, c.toUpperCase(), "middle", 'font-weight="700"'); });
      return svg(220, 220, "Spinner with 3 red, 4 blue and 1 yellow section", s + `<path d="M110 110L104 104L142 52L116 116Z"/><circle cx="110" cy="110" r="8"/>`); },
    grid(pts) { const S = 22, c = 132, X = (v) => c + v * S, Y = (v) => c - v * S; let s = ""; for (let v = -5; v <= 5; v++) { s += line(X(v), Y(-5), X(v), Y(5), 1, "#9fb6c1") + line(X(-5), Y(v), X(5), Y(v), 1, "#9fb6c1"); }
      s += line(X(-5), Y(0), X(5), Y(0)) + line(X(0), Y(-5), X(0), Y(5)); for (let v = -5; v <= 5; v++) if (v) s += text(X(v), Y(0) + 15, neg(v), "middle", 'font-size="12"') + text(X(0) - 6, Y(v) + 4, neg(v), "end", 'font-size="12"');
      s += text(X(5) + 14, Y(0) + 5, "x") + text(X(0), 14, "y"); pts.forEach(([x, y, n]) => { s += `<circle cx="${X(x)}" cy="${Y(y)}" r="7" fill="#c2410c"/>` + text(X(x) + 12, Y(y) - 8, n, "start", 'font-weight="700"'); });
      return svg(270, 256, "Coordinate grid from −5 to 5 with " + pts.map(([x, y, n]) => `point ${n} at ${x < 0 ? "left" : "right"} ${Math.abs(x)}, up ${y}`).join(", "), s); }
  };
})();
