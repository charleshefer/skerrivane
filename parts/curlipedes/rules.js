// The Curlipede Caves: makes the bridge puzzles. No page code, so it can be tested alone.
// Lengths are whole numbers of 1/D of a span. A bug is { n: length, t: label, d: how its body is divided }.
// Labels: "3/4", "1 1/2" (whole and fraction), "0.25", "25%".
const CAVE = (() => {
  const { r, pick, shuffle } = KIT;
  const LADDER = ['number.y4.fractions', 'number.y4.fractions-add', 'number.y4.decimals', 'number.y5.fractions', 'number.y5.decimals', 'number.y5.percentages',
    'number.fractions.equivalent', 'number.fractions.add-subtract', 'number.fractions-decimals-percentages', 'number.fractions.add-any'];
  const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a * b / gcd(a, b);
  const frac = (n, d, mixed) => n % d === 0 ? String(n / d) : mixed && n > d ? `${Math.floor(n / d)} ${n % d}/${d}` : `${n}/${d}`;
  const simple = (n, D, mixed = true) => { const g = gcd(n, D) || 1; return frac(n / g, D / g, mixed); };
  const dec = (n, D) => String(n / D);

  const F = (D, n, d, mixed) => ({ n: n * D / d, t: frac(n, d, mixed), d });
  const T = (D, n) => ({ n, t: dec(n, D), d: n % (D / 10) ? D : 10 });
  const PC = n => ({ n, t: n + '%', d: n % 10 ? 100 : 10 });

  // pool: bugs that may appear. k: how many the answer needs. show: how to write the gap.
  const SPEC = {
    // One bug, and a gap with marks but no number: reading a number line
    'number.y4.fractions': t => {
      const d = pick([[2, 3, 4], [4, 5, 6, 8], [4, 5, 6, 8]][t]), top = t === 2 ? 2 * d - 1 : d - 1, other = [2, 3, 4, 5, 6, 8].filter(x => x !== d), e = pick(other), D = lcm(d, e);
      const n = t === 2 ? r(d + 1, top) : r(1, top), mix = t === 2;
      const pool = []; for (let i = 1; i <= top; i++) pool.push(F(D, i, d, mix)); for (let i = 1; i <= (mix ? 2 * e - 1 : e - 1); i++) pool.push(F(D, i, e, mix));
      return { D, k: 1, x: t ? 4 : 3, target: n * D / d, pool, ticks: d, show: () => null };
    },
    'number.y4.fractions-add': t => {
      const d = pick([[4, 5, 6], [5, 6, 8, 10], [5, 6, 8, 10]][t]), pool = []; for (let i = 1; i < d; i++) pool.push(F(d, i, d));
      return { D: d, k: t === 2 ? 3 : 2, x: t ? 3 : 2, lo: 2, hi: t ? 2 * d - 1 : d, pool, ticks: d, show: n => frac(n, d, true) };
    },
    'number.y4.decimals': t => { const pool = []; for (let i = 1; i < 10; i++) pool.push(T(10, i)); return { D: 10, k: t === 2 ? 3 : 2, x: t ? 3 : 2, lo: 4, hi: t ? 18 : 10, pool, ticks: 10, show: n => dec(n, 10) }; },
    'number.y5.fractions': t => {
      const [a, b] = pick([[[2, 4], [4, 8], [2, 6], [5, 10]], [[4, 8], [3, 6], [5, 10], [3, 9], [2, 8]], [[4, 12], [3, 12], [2, 10], [4, 8], [6, 12]]][t]), pool = [];
      for (let i = 1; i < a; i++) pool.push(F(b, i, a)); for (let i = 1; i < b; i++) if (i % (b / a)) pool.push(F(b, i, b));
      return { D: b, k: 2, x: t ? 3 : 2, lo: 2, hi: t === 2 ? 2 * b - 1 : b, pool, ticks: b, both: true, show: n => simple(n, b) };
    },
    'number.y5.decimals': t => {
      const pool = []; for (let i = 5; i < 100; i += t === 2 ? 1 : 5) pool.push(T(100, i)); for (let i = 10; i < 100; i += 10) pool.push(T(100, i), T(100, i));
      return { D: 100, k: 2, x: t ? 3 : 2, lo: 20, hi: t ? 180 : 100, pool, ticks: 10, both: true, show: n => dec(n, 100) };
    },
    'number.y5.percentages': t => {
      const H = 100, pool = [PC(10), PC(25), PC(50), F(H, 1, 2), F(H, 1, 4), F(H, 1, 10), T(H, 50), T(H, 25), T(H, 10), ...(t ? [F(H, 3, 4), T(H, 75), PC(20), PC(40), F(H, 3, 10)] : []), ...(t > 1 ? [F(H, 7, 10), PC(5), T(H, 15), F(H, 9, 100)] : [])];
      return { D: H, k: 2, x: t ? 3 : 2, lo: 35, hi: t === 2 ? 150 : 100, pool, ticks: 10, both: true, show: n => pick([simple(n, H), n + '%', dec(n, H)]) };
    },
    'number.fractions.equivalent': t => {
      const D = pick([12, 24, 20]), dens = [2, 3, 4, 5, 6, 8, 10, 12].filter(d => D % d === 0), pool = [];
      for (const d of dens) for (let i = 1; i < d; i++) if (gcd(i, d) > 1 || t) pool.push(F(D, i, d)); else pool.push(F(D, i, d));
      return { D, k: 2, x: t ? 3 : 2, lo: D / 3, hi: D, pool, ticks: 0, both: true, show: n => simple(n, D), nice: n => dens.slice(0, 5).includes(D / gcd(n, D)) || n === D };
    },
    'number.fractions.add-subtract': t => {
      const [a, b] = pick([[2, 4], [4, 8], [3, 6], [5, 10], [3, 12], [4, 12], [2, 10], [3, 9]]), pool = [];
      for (let i = 1; i < a; i++) pool.push(F(b, i, a)); for (let i = 1; i < b; i++) if (i % (b / a)) pool.push(F(b, i, b));
      return { D: b, k: t ? 3 : 2, x: t === 2 ? 3 : 2, lo: Math.ceil(b * .6), hi: t ? 2 * b : b * 1.5, pool, ticks: b, both: true, show: n => simple(n, b) };
    },
    'number.fractions-decimals-percentages': t => {
      const H = 100, pool = []; for (const n of [10, 20, 25, 30, 40, 50, 60, 70, 75, 80, ...(t ? [5, 15, 35, 45, 65] : [])]) { pool.push(PC(n), T(H, n)); const g = gcd(n, H); pool.push(F(H, n / g, H / g)); }
      return { D: H, k: t === 2 ? 3 : 2, x: 3, lo: 40, hi: t ? 180 : 100, pool, ticks: 10, both: true, show: n => pick([simple(n, H), n + '%', dec(n, H)]) };
    },
    'number.fractions.add-any': t => {
      const [a, b] = pick([[[2, 3], [2, 5], [3, 4]], [[3, 4], [2, 5], [3, 5], [4, 6]], [[4, 5], [3, 8], [5, 6], [3, 7]]][t]), D = lcm(a, b), pool = [];
      for (let i = 1; i < a; i++) pool.push(F(D, i, a)); for (let i = 1; i < b; i++) if (gcd(i, b) === 1) pool.push(F(D, i, b));
      return { D, k: 2, x: t ? 3 : 2, lo: D / 3, hi: t ? 2 * D - 1 : D * 1.5, pool, ticks: 0, both: true, show: n => simple(n, D) };
    }
  };

  const sum = (p, ids) => ids.reduce((a, i) => a + p.bugs[i].n, 0);
  function solve(p) { // every set of bugs that fits exactly
    const out = []; for (let m = 1; m < 1 << p.bugs.length; m++) { const ids = p.bugs.map((_, i) => i).filter(i => m >> i & 1); if (sum(p, ids) === p.target) out.push(ids); }
    return out.sort((a, b) => a.length - b.length);
  }
  function make(c, tier) {
    for (let i = 0; i < 4000; i++) {
      const s = SPEC[c](tier), all = shuffle(s.pool).filter((b, j, a) => a.findIndex(x => x.t === b.t) === j);
      let sol, target = s.target;
      if (s.k === 1) { sol = all.filter(b => b.n === target && (tier || b.d === s.ticks)).slice(0, 1); if (!sol.length) continue; }
      else { sol = all.slice(0, s.k); target = sol.reduce((a, b) => a + b.n, 0); }
      if (target < (s.lo ?? 0) || target > (s.hi ?? 1e9) || target > 2 * s.D) continue;
      if (s.nice && !s.nice(target)) continue;
      // Pieces from two families (halves with quarters, percentages with decimals) unless the idea is one family
      if (s.both && new Set(sol.map(b => c.includes('percentages') ? b.t.replace(/[\d ]/g, '') : b.d)).size < 2) continue;
      const rest = all.filter(b => !sol.includes(b) && b.n !== target && (s.k > 1 || b.n !== target)).slice(0, s.x);
      if (rest.length < s.x) continue;
      const p = { c, tier, D: s.D, target, bugs: shuffle([...sol, ...rest]), label: s.show(target), ticks: s.ticks };
      if (s.k > 1 && p.bugs.some(b => b.n >= target)&& tier === 0 && Math.random() < .7) continue;
      const ways = solve(p);
      if (ways[0].length < s.k || ways.length > 2) continue;
      if (p.label === '1') p.label = pick(['1', '1 whole span']);
      p.way = ways[0]; p.ways = ways.length; return p;
    }
    return null;
  }

  const list = (p, ids) => ids.map(i => p.bugs[i].t).join(' + ');
  // The amount in the same sort of number as the puzzle uses
  const amount = (p, n) => p.D === 10 || (p.D === 100 && p.c.includes('decimals') && !p.c.includes('percent')) ? dec(n, p.D) : p.D === 100 && p.label?.includes('%') ? n + '%' : p.D === 100 && p.label?.includes('.') ? dec(n, 100) : simple(n, p.D);
  function report(p, ids) {
    const got = sum(p, ids), bugs = ids.map(i => p.bugs[i]); let slip;
    // Adding tops and bottoms separately gives a wrong total that matches the gap
    const f = bugs.map(b => b.t.match(/^(\d+)\/(\d+)$/));
    if (got !== p.target && f.length > 1 && f.every(Boolean)) {
      const top = f.reduce((a, m) => a + +m[1], 0), low = f.reduce((a, m) => a + +m[2], 0);
      if (top * p.D === p.target * low) slip = 'added the bottom numbers';
    }
    if (got !== p.target && !slip && p.ticks && p.label === null && bugs.length === 1 && f[0] && +f[0][1] === p.target / (p.D / p.ticks) && +f[0][2] !== p.ticks) slip = 'counted the marks but not how many make a whole';
    return { question: `${p.label === null ? `The gap reaches mark ${p.target / (p.D / p.ticks)}, with ${p.ticks} marks to a whole` : `Fill a gap of ${p.label}`}. Choose from: ${p.bugs.map(b => b.t).join(', ')}`,
      given: `${list(p, ids)}${ids.length > 1 ? ` (makes ${amount(p, got)})` : ''}`, expected: list(p, p.way), ...(slip ? { slip } : {}) };
  }
  return { LADDER, make, solve, sum, report, amount, simple, gcd };
})();
if (typeof module !== 'undefined') module.exports = CAVE;
