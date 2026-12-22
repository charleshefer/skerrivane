// Plain-text versions of a question and of a likely mistake, for the grown-up report.
const REPORT = (() => {
  const PAST = Object.fromEntries("thinking thought,mixing mixed,cutting cut,treating treated,multiplying multiplied,losing lost,working worked,joining joined,skipping skipped,adding added,changing changed,finding found,dividing divided,placing placed,turning turned,reading read,adjusting adjusted,choosing chose,making made,mishandling mishandled,describing described,using used,misreading misread,counting counted,forgetting forgot,assuming assumed,stopping stopped,missing missed,giving gave,comparing compared,answering answered,moving moved,ignoring ignored,subtracting subtracted,putting put,writing wrote,taking took,dropping dropped,naming named,flipping flipped,expecting expected,trusting trusted,looking looked,lining lined,landing landed,rounding rounded,leaving left,doubling doubled,squaring squared,halving halved,slipping slipped,being was,getting got,copying copied,collecting collected,sliding slid,swapping swapped,counting counted,misplacing misplaced".split(",").map((p) => p.split(" ")));
  const BASE = { working: "work out", deciding: "decide", lining: "line", carrying: "carry", turning: "turn" };
  function slip(note) {
    if (!note) return undefined;
    let s = note.replace(/^not working out/, "did not work out").replace(/^not (\w+ing)/, (_, g) => "did not " + (BASE[g] || g.replace(/ing$/, "")));
    s = s.replace(/^(only |)(\w+ing)/, (_, o, g) => o + (PAST[g] || g));
    return s.replace(/\b(and|or) (subtracting|multiplying|stopping|losing|misplacing|missing)\b/g, (_, j, g) => `${j} ${PAST[g]}`);
  }
  const n = (v) => String(v).replace("-", "−");
  const figure = (f) => { const [k, ...a] = f; switch (k) {
    case "table": return ` ${a[0]}: ${a[1].join(", ")}. ${a[2]}: ${a[3].join(", ")}.`;
    case "rtri": return ` Base ${a[0]}, height ${a[1]}.`;
    case "rays": { const l = a[1].filter(Boolean); return l.length === 2 && a[0].length === 4 ? ` Opposite angles: ${l.join(" and ")}.` : ` Angles: ${l.join(", ")}.`; }
    case "par": return ` Angles ${a[1]} and ${a[2]} are inside the parallel lines, on the same side.`;
    case "graph": return " " + a[0].map((x, i) => `Day ${x}: ${a[1][i]} cm`).join(", ") + ".";
    case "grid": return " " + a[0].map(([x, y, p]) => `${p} is at (${n(x)}, ${n(y)}).`).join(" ");
    case "spin": return ` ${[["r", "red"], ["b", "blue"], ["y", "yellow"]].map(([c, w]) => `${a[0].split(c).length - 1} ${w}`).join(", ")}.`;
    case "rect": return " The rectangle is longer than it is wide.";
    case "flip": return " B is a mirror image of A.";
    default: { const d = /aria-label="([^"]*)"/.exec(FIG[k](...a)); return d ? ` Picture: ${d[1].replace(/\.$/, "")}.` : ""; } } };
  const text = (o) => (typeof o === "string" ? o : o[0]);
  function question(q) {
    const picks = /^(Which|A bag|Where)|Which /.test(q.t) && !/coordinates|How many|factor of|multiple of|What is/.test(q.t) ? ` Choices: ${q.o.map(text).sort().join("; ")}.` : "";
    return q.t + (q.e ? ` ${q.e}.` : "") + (q.f ? figure(q.f) : "") + picks;
  }
  return { slip, question };
})();
if (typeof module !== "undefined") module.exports = REPORT;
