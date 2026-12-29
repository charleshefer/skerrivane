// The Night Post: makes the wind-ring puzzles. No page code, so it can be tested alone.
// Values are whole numbers of 1/s, so there is no rounding: with s = 100, 2.5 is held as 250.
const POST = (() => {
  const { r, pick, shuffle } = KIT;
  const LADDER = ['number.y4.add-subtract', 'number.y4.times-tables', 'number.y4.money', 'number.y4.multiply', 'number.y4.divide', 'number.y4.decimals',
    'number.y5.times-tables', 'number.y5.add-subtract', 'number.y5.negatives', 'number.y5.money', 'number.y5.divide', 'number.y5.decimals', 'number.y5.multiply',
    'number.negatives', 'number.add-subtract', 'number.decimals.add-subtract', 'number.divide', 'number.multiply', 'number.integers.add-subtract'];

  const plus = n => ({ t: '+', n }), minus = n => ({ t: '−', n }), times = n => ({ t: '×', n }), over = n => ({ t: '÷', n });
  const either = n => Math.random() < .5 ? plus(n) : minus(n);
  const some = (n, f) => Array.from({ length: n }, f);

  function fmt(p, v) {
    const neg = v < 0, a = Math.abs(v), whole = Math.floor(a / p.s), places = Math.round(Math.log10(p.s));
    let t = whole >= 1000 ? whole.toLocaleString('en-NZ') : String(whole);
    if (places) { let d = String(a % p.s).padStart(places, '0'); if (p.money) d = d === '00' ? '' : d; else d = d.replace(/0+$/, ''); if (d) t += '.' + d; }
    return (neg ? '−' : '') + (p.money ? '$' : '') + t;
  }
  const label = (p, o) => o.t + (o.t === '×' || o.t === '÷' ? o.n : o.n < 0 ? ' ' + fmt(p, o.n) : fmt(p, o.n));

  // One ring. Gives { v } or { v: null, why }.
  function step(p, v, o) {
    let n;
    if (o.t === '÷') { if (v % o.n) return { v: null, why: 'share' }; n = v / o.n; }
    else n = o.t === '+' ? v + o.n : o.t === '−' ? v - o.n : v * o.n;
    return n < (p.min ?? 0) ? { v: null, why: 'low' } : { v: n };
  }
  // Follows a list of ring numbers. totals has one entry per ring passed.
  function follow(p, route) {
    let v = p.start; const totals = [];
    for (const i of route) { const x = step(p, v, p.rings[i]); totals.push(x.v); if (x.v === null) return { end: null, why: x.why, totals }; v = x.v; }
    return { end: v, totals };
  }
  function solve(p) {
    const out = []; let all = 0;
    (function go(v, route) {
      if (route.length) { all++; if (v === p.target) { out.push(route); return; } }
      if (route.length === p.beats) return;
      p.rings.forEach((o, i) => { const x = step(p, v, o); if (x.v === null) all++; else go(x.v, [...route, i]); });
    })(p.start, []);
    return { ways: out.sort((a, b) => a.length - b.length), all };
  }

  // Adding and taking away only. k: how many rings the answer needs, x: how many spare rings
  const walk = ([a, b], [c, d], k, x, more = {}) => {
    const g = more.grid || 1, num = (lo, hi) => g * r(Math.ceil(lo / g), Math.floor(hi / g));
    return { s: 1, start: num(a, b), sol: some(k, () => either(num(c, d))), spare: some(x, () => either(num(c, d))), ...more };
  };
  // One times or divide ring (key) with one adding ring, in either order when that works
  const mixed = (start, key, add, spare) => ({ s: 1, start, sol: key.t === '÷' || Math.random() < .6 ? [key, add] : [add, key], spare, must: key.t === '÷' ? '÷' : '×' });
  const SPEC = {
    'number.y4.add-subtract': t => [walk([20, 60], [5, 30], 2, 1, { grid: 5 }), walk([60, 200], [12, 90], 2, 2), walk([200, 900], [35, 400], 2, 2)][t],
    'number.y4.money': t => [walk([5, 20], [1, 9], 2, 1, { money: 1 }), walk([500, 2000], [50, 900], 2, 2, { s: 100, money: 1, grid: 50 }), walk([800, 4000], [150, 1500], 2, 2, { s: 100, money: 1, grid: 50 })][t],
    'number.y4.times-tables': t => { const f = t ? () => r(3, 9) : () => pick([2, 3, 4, 5, 10]); return mixed(t ? r(3, 9) : r(2, 6), times(f()), either(r(1, t ? 9 : 5)), t ? [times(f()), either(r(2, 9))] : [times(f())]); },
    'number.y4.multiply': t => { const f = () => r(2, t ? 7 : 4); return mixed([r(11, 24), r(13, 48), r(104, 160)][t], times(f()), either(r(3, t ? 25 : 10)), t ? [times(f()), either(r(5, 30))] : [either(r(3, 10))]); },
    'number.y4.divide': t => { const d = t ? r(3, 8) : pick([2, 5, 10, 3]), q = [r(4, 10), r(6, 18), r(20, 45)][t]; return mixed(d * q, over(d), Math.random() < .4 ? times(r(2, 4)) : either(r(2, 9)), [over(pick([2, 3, 4, 5, 6].filter(x => x !== d))), ...(t ? [either(r(2, 12))] : [])]); },
    'number.y4.decimals': t => [walk([5, 30], [1, 9], 2, 1, { s: 10 }), walk([10, 60], [3, 25], 2, 2, { s: 10 }), walk([30, 200], [7, 60], 2, 2, { s: 10 })][t],
    'number.y5.times-tables': t => {
      const f = () => r(3, 12);
      if (!t) return mixed(r(3, 9), times(f()), either(r(1, 9)), [times(f())]);
      const b = r(3, 9), a = r(3, 12), st = b * r(2, t + 5); // start shares by b, then grows by a
      return { s: 1, start: st, sol: Math.random() < .5 ? [over(b), times(a)] : [over(b), times(a), either(r(2, 9))].slice(0, t + 1), spare: [times(f()), t > 1 ? over(r(2, 9)) : either(r(2, 12))], must: '×' };
    },
    'number.y5.add-subtract': t => [walk([200, 900], [50, 400], 2, 1, { grid: 10 }), walk([1200, 6000], [150, 2500], 2, 2, { grid: 10 }), walk([12000, 80000], [1500, 30000], 2, 2, { grid: 100 })][t],
    'number.y5.negatives': t => [walk([1, 6], [3, 9], 2, 1, { min: -25, cold: 1 }), walk([-6, 6], [3, 12], 2, 2, { min: -30, cold: 1 }), walk([-12, 8], [4, 15], 3, 1, { min: -40, cold: 1 })][t],
    'number.y5.money': t => [walk([200, 900], [50, 400], 2, 1, { s: 100, money: 1, grid: 50 }), walk([500, 3000], [120, 900], 2, 2, { s: 100, money: 1, grid: 10 }), walk([1000, 8000], [125, 2500], 2, 2, { s: 100, money: 1, grid: 5 })][t],
    'number.y5.divide': t => { const d = r(3, 9), q = [r(11, 25), r(21, 60), r(101, 240)][t]; return mixed(d * q, over(d), either(r(5, 30)), [over(pick([2, 3, 4, 5, 6, 7, 8].filter(x => x !== d))), ...(t ? [either(r(5, 30))] : [])]); },
    'number.y5.decimals': t => [walk([50, 300], [5, 90], 2, 1, { s: 100, grid: 5 }), walk([100, 700], [12, 260], 2, 2, { s: 100 }), walk([300, 1500], [105, 640], 2, 2, { s: 100 })][t],
    'number.y5.multiply': t => { const f = () => [r(5, 9), r(11, 15), r(12, 24)][t]; return mixed([r(21, 60), r(11, 20), r(16, 35)][t], times(f()), either(r(5, 40)), t ? [times(f()), either(r(5, 40))] : [either(r(5, 40))]); },
    'number.negatives': t => [walk([-9, 9], [4, 15], 2, 1, { min: -40, cold: 1 }), walk([-20, 20], [8, 35], 2, 2, { min: -90, cold: 1 }), walk([-40, 30], [12, 60], 3, 1, { min: -200, cold: 1 })][t],
    'number.add-subtract': t => [walk([1000, 9000], [250, 3000], 2, 1, { grid: 50 }), walk([10000, 60000], [1250, 20000], 2, 2, { grid: 50 }), walk([100000, 700000], [15000, 250000], 2, 2, { grid: 500 })][t],
    'number.decimals.add-subtract': t => t < 2 ? { s: 100, start: 10 * r(5, 60), sol: [either(r(11, 95)), either(10 * r(2, 25))], spare: [either(r(11, 95)), ...(t ? [either(10 * r(2, 25))] : [])] }
      : { s: 1000, start: 100 * r(5, 60), sol: [either(r(105, 950)), either(10 * r(12, 250))], spare: [either(r(105, 950)), either(100 * r(2, 25))] },
    'number.divide': t => { const d = [r(4, 9), r(6, 12), r(11, 15)][t], q = r(21, [60, 90, 60][t]); return mixed(d * q, over(d), either(r(5, 40)), [over(pick([3, 4, 5, 6, 7, 8, 9].filter(x => x !== d))), ...(t ? [either(r(5, 40))] : [])]); },
    'number.multiply': t => { const f = () => [r(11, 15), r(12, 25), r(18, 45)][t]; return mixed([r(12, 25), r(24, 60), r(105, 240)][t], times(f()), either(r(10, 90)), t ? [times(f()), either(r(10, 90))] : [either(r(10, 90))]); },
    'number.integers.add-subtract': t => { const o = () => either((Math.random() < .65 ? -1 : 1) * r(2, [7, 12, 25][t])); return { s: 1, min: -200, cold: 1, signed: 1, start: r(-9, 9), sol: some(2, o), spare: some(t ? 2 : 1, o) }; }
  };

  function make(c, tier) {
    let best = null;
    for (let i = 0; i < 1500; i++) {
      const x = SPEC[c](tier), order = shuffle([...x.sol, ...x.spare].map((o, j) => [o, j]));
      const p = { c, tier, s: x.s, money: x.money, min: x.min, cold: x.cold, start: x.start, rings: order.map(o => o[0]), beats: Math.min(4, x.sol.length + (tier ? 1 : 0)) };
      if (new Set(p.rings.map(o => label(p, o))).size < p.rings.length) continue;
      const end = follow(p, x.sol.map((_, j) => order.findIndex(o => o[1] === j)));
      if (end.end === null || end.end === p.start || (end.end === 0 && !x.cold)) continue;
      p.target = end.end;
      if (x.cold && !x.signed && ![p.start, ...end.totals].some(v => v < 0)) continue;
      if (x.signed && !p.rings.some(o => o.n < 0)) continue;
      const { ways, all } = solve(p);
      if (ways[0].length < x.sol.length) continue;                                         // no short cut round the idea
      if (x.must && ways.some(w => !w.some(j => p.rings[j].t === x.must))) continue;       // every way uses it
      if (ways.length / all > (tier ? .06 : .17)) continue;                                // wandering seldom works
      p.way = ways[0]; p.ways = ways.length; best = p; break;
    }
    return best;
  }

  const say = (p, route) => route.map(i => label(p, p.rings[i])).join(', then ');
  function report(p, route) {
    const f = follow(p, route), d = f.end === null ? 0 : Math.abs(f.end - p.target);
    const slip = f.why === 'share' ? 'chose a divide that does not share evenly' : f.why === 'low' ? 'took away more than there was' : d === 10 * p.s ? 'ended ten out' : d === p.s ? 'ended one out' : undefined;
    return { question: `Start at ${fmt(p, p.start)} and reach ${fmt(p, p.target)}, using up to ${p.beats} of: ${p.rings.map(o => label(p, o)).join(', ')}`,
      given: `${say(p, route) || 'no rings'} (makes ${f.end === null ? 'no answer' : fmt(p, f.end)})`, expected: say(p, p.way), ...(slip && f.end !== p.target ? { slip } : {}) };
  }
  return { LADDER, make, follow, solve, fmt, label, say, report };
})();
if (typeof module !== 'undefined') module.exports = POST;
