// Rules and maths for The Driftmarket Run. No page code, so it can be tested alone.
// Each day: read the three sea routes, choose a raft, load the boat, sail, trade, do the books.
// Money is whole sparks and weight is whole grams. A game is plain JSON, so it can be saved mid-question.
const TRADE = ((W) => {
  const DAYS = 5, START = 6000, LIMIT = 30000;
  const CONCEPTS = {
    multiply: 'Multiplying to find costs and takings',
    money: 'Adding and subtracting money',
    percent: 'Percentages and discounts',
    fraction: 'Fractions of an amount',
    chance: 'Chance',
    average: 'Averages and range',
    divide: 'Division and remainders',
    decimals: 'Decimals in measuring'
  };
  // Every idea has its own level: 1 groundwork, 2 Year 6, 3 Year 7. It moves up after right first tries and
  // back after misses. The player is never shown a level. Prices follow the 'multiply' level:
  // whole glims and one hold at 1, tens of sparks and two holds at 2, any five sparks at 3.
  const GRID = [0, 100, 10, 5];
  // cost: lowest and highest price at home; g: weight of one in grams
  const GOODS = { jam: { cost: [180, 240], g: 500 }, rope: { cost: [280, 420], g: 800 }, lantern: { cost: [480, 640], g: 1500 }, glass: { cost: [780, 950], g: 2500 } };
  // Rafts further out pay more and buy fewer, over rougher water. sea = chance of [calm, choppy, squall]
  const MARKETS = {
    near: { pay: [1.3, 1.6],  wants: [16, 30], sea: [[80, 15, 5], [75, 20, 5], [90, 10, 0]] },
    mid:  { pay: [1.4, 1.85], wants: [10, 22], sea: [[60, 30, 10], [50, 30, 20], [65, 25, 10]] },
    far:  { pay: [1.55, 2.15], wants: [5, 14],  sea: [[40, 30, 30], [30, 30, 40], [50, 25, 25]] }
  };
  const LOSE = { calm: 0, choppy: 10, squall: 4 }; // lose 1 in this many
  const DEALS = [2, 4], ORDER = ['hold', 'tarp', 'bell']; // days Fennimore has something to sell, and what
  const GOALS = [7500, 15000, 25000, 40000];
  // Ids from curriculum/concepts.json for each kind of question: [level 1, level 2, level 3]. The y5 ids are in curriculum/foundations.json
  const same = id => [id, id, id], N = 'number.', Y5 = 'number.y5.';
  const LABEL = {
    cost: [Y5 + 'multiply', N + 'multiply', N + 'decimals.multiply'], takings: [Y5 + 'multiply', N + 'multiply', N + 'decimals.multiply'],
    profit: [Y5 + 'add-subtract', N + 'decimals.add-subtract', N + 'decimals.add-subtract'], loss: [Y5 + 'add-subtract', N + 'decimals.add-subtract', N + 'integers.add-subtract'],
    changeFrom: same(Y5 + 'decimals'), change: [Y5 + 'decimals', N + 'decimals.add-subtract', N + 'percentages.discounts'],
    deal: [Y5 + 'parts-of-amounts', N + 'percentages.of-amount', N + 'percentages.discounts'],
    percentOf: [Y5 + 'parts-of-amounts', N + 'percentages.of-amount', N + 'percentages.of-amount'], percentWhole: same(N + 'percentages.of-amount'),
    fractionOf: [Y5 + 'parts-of-amounts', N + 'fractions.of-amount', N + 'fractions.of-amount'], fractionWhole: same(N + 'fractions.of-amount'),
    chanceNot: same('probability.chance'), chanceSum: same('probability.chance'), complement: same('probability.calculate'), experimental: same('probability.experiments'),
    mean: ['statistics.mean-range', 'statistics.mean-range', 'statistics.averages'], median: same('statistics.averages'), range: ['statistics.mean-range', 'statistics.mean-range', 'statistics.averages'],
    share: same(Y5 + 'times-tables'), roundUp: same(N + 'divide'), roundDown: same(N + 'divide'),
    addDecimal: [Y5 + 'decimals', N + 'decimals.add-subtract', N + 'decimals.add-subtract'], subDecimal: [Y5 + 'decimals', N + 'decimals.add-subtract', N + 'decimals.add-subtract'], mulDecimal: same(N + 'decimals.multiply')
  };
  // The kind of question that stands for each idea when reading the app's mastery scores
  const FAMILY = { multiply: LABEL.cost, money: LABEL.change, percent: LABEL.percentOf, fraction: LABEL.fractionOf, chance: ['probability.chance', 'probability.chance', 'probability.calculate'],
    average: LABEL.mean, divide: [Y5 + 'times-tables', N + 'divide', N + 'divide'], decimals: [Y5 + 'decimals', N + 'decimals.add-subtract', N + 'decimals.multiply'] };

  // Where each event idea can practise a concept, so a week can lean towards one: { concept id: [[idea, level]] }
  const EVENT_KINDS = { money: ['changeFrom', 'change', 'change'], percent: ['percentOf', 'percentOf', 'percentWhole'], fraction: ['fractionOf', 'fractionOf', 'fractionWhole'],
    chance: ['chanceNot', 'chanceSum', 'complement experimental'], average: ['mean', 'mean', 'mean'], divide: ['share', 'roundUp', 'roundUp'], decimals: ['addDecimal', 'addDecimal', 'mulDecimal'] };
  const PLACES = {};
  for (const k in EVENT_KINDS) EVENT_KINDS[k].forEach((kinds, i) => kinds.split(' ').forEach(kind => (PLACES[LABEL[kind][i]] ||= []).push([k, i + 1])));
  const TRADING = Object.fromEntries(LABEL.cost.map((id, i) => [id, i + 1])); // practised by the buying and selling itself
  const PROFIT = { [LABEL.profit[0]]: 1, [LABEL.profit[1]]: 2 };             // practised by the daily profit sum
  const covers = id => !!(PLACES[id] || TRADING[id] || PROFIT[id]);

  // skills[idea] = { n, right, lv, run }. A new idea starts at groundwork unless the app already knows better.
  function skill(skills, k, mastery = {}) {
    if (!skills[k]) {
      const f = FAMILY[k], ok = id => mastery[id] >= .7;
      skills[k] = { n: 0, right: 0, run: 0, lv: ok(f[1]) ? 3 : ok(f[0]) ? 2 : 1 };
    }
    return skills[k];
  }
  // Returns 1 if the idea just got harder, -1 if it eased off, 0 otherwise.
  function learn(skills, k, right) {
    const s = skill(skills, k); s.n++; if (right) s.right++;
    s.run = right ? Math.max(0, s.run) + 1 : Math.min(0, s.run) - 1;
    if (s.run >= (k === 'multiply' ? 3 : 2) && s.lv < 3) { s.lv++; s.run = 0; return 1; }
    if (s.run <= -2 && s.lv > 1) { s.lv--; s.run = 0; return -1; }
    return 0;
  }

  const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const pick = (r, a) => a[Math.floor(r() * a.length)];
  const near = (a, b) => Math.abs(a - b) < 1e-6;
  const tidy = n => Math.round(n * 1000) / 1000;
  const kg = g => tidy(g / 1000) + ' kg';
  const num = c => { const a = Math.abs(c); return (c < 0 ? '\u2212' : '') + (a % 100 ? (a / 100).toFixed(2) : a / 100); };
  const fmt = c => `${num(c)} ${W.coin.big}`;
  const things = (id, n) => `${n} ${n === 1 ? W.goods[id].name : W.goods[id].plural}`;
  const each = (g, c) => g.grid === 2 ? `${c} ${W.coin.small}` : fmt(c);

  function newGame(skills = {}, mastery = {}, own = [], focus = '', r = Math.random) {
    return morning({ day: 1, cash: START, gifts: 0, invested: 0, rival: 0, holds: 0, focus: covers(focus) ? focus : '', own: [...own], log: [] }, skills, mastery, r);
  }
  function morning(g, skills = {}, mastery = {}, r = Math.random) {
    g.grid = TRADING[g.focus] || PROFIT[g.focus] || skill(skills, 'multiply', mastery).lv;
    const step = GRID[g.grid], snap = x => Math.round(x / step) * step, had = g.holds;
    g.holds = g.grid > 1 ? 2 : 1;
    g.newHold = !!had && g.holds > had;
    const ids = Object.keys(GOODS); ids.splice(g.grid === 1 ? 3 : int(r, 0, 3), 1);
    g.stock = ids.map(id => ({ id, cost: snap(int(r, ...GOODS[id].cost)) }));
    const isles = Object.keys(W.islands);
    g.markets = Object.keys(MARKETS).map(id => {
      const [island] = isles.splice(int(r, 0, isles.length - 1), 1);
      const m = MARKETS[id], offers = {};
      for (const s of g.stock) offers[s.id] = { pay: Math.max(s.cost + step, snap(s.cost * (m.pay[0] + r() * (m.pay[1] - m.pay[0])))), wants: int(r, ...m.wants) + (g.own.includes('bell') ? 5 : 0) };
      return { id, island, sea: pick(r, m.sea), offers };
    });
    g.gift = 0;
    if (g.cash < 3000) { g.gift = 3000; g.cash += 3000; g.gifts += 3000; }
    g.load = {}; g.to = 'near'; g.phase = 'plan'; g.q = null; g.trip = null; g.queue = [];
    return g;
  }
  // A sensible day's trading, which sets how well Fennimore does.
  function goodDay(g) {
    let best = 0;
    for (const m of g.markets) {
      const keep = m.sea[0] / 100 + m.sea[1] / 100 * .9 + m.sea[2] / 100 * .75;
      const gain = s => m.offers[s.id].pay * keep - s.cost;
      let cash = g.cash, room = limit(g), sum = 0;
      for (const s of [...g.stock].sort((a, b) => gain(b) / b.cost - gain(a) / a.cost).slice(0, g.holds)) {
        const n = Math.max(0, Math.min(m.offers[s.id].wants, Math.floor(cash / s.cost), Math.floor(room / GOODS[s.id].g)));
        if (gain(s) > 0) { sum += n * gain(s); cash -= n * s.cost; room -= n * GOODS[s.id].g; }
      }
      best = Math.max(best, sum);
    }
    return best;
  }
  const limit = g => LIMIT + (g.own.includes('hold') ? 10000 : 0);
  const forSale = g => DEALS.includes(g.day) ? ORDER.find(k => !g.own.includes(k)) || '' : '';
  const lines = g => g.stock.filter(s => g.load[s.id] > 0).map(s => ({ ...s, n: g.load[s.id] }));
  const cost = g => lines(g).reduce((t, l) => t + l.n * l.cost, 0);
  const weight = g => lines(g).reduce((t, l) => t + l.n * GOODS[l.id].g, 0);
  // Says what is wrong with a plan without working out the sum for the player.
  function problem(g) {
    const l = lines(g);
    if (!l.length) return 'The hold is empty. Load something to sell.';
    if (l.some(x => !Number.isInteger(x.n))) return 'Load whole things only.';
    if (l.length > g.holds) return g.holds === 1 ? 'The boat has one hold, so choose one kind of cargo.' : 'The boat has two holds, so choose up to two kinds of cargo.';
    if (weight(g) > limit(g)) return `That load is heavier than ${kg(limit(g))}. Take something out.`;
    if (cost(g) > g.cash) return `That load costs more than the ${fmt(g.cash)} you have. Take something out.`;
    return '';
  }

  function sail(g, r = Math.random) {
    g.was = { me: saved(g), rival: g.rival }; // the scores to show until the day is done
    const market = g.markets.find(m => m.id === g.to), roll = r() * 100, [c, u] = market.sea;
    const sea = roll < c ? 'calm' : roll < c + u ? 'choppy' : 'squall';
    let one = LOSE[sea]; if (sea === 'squall' && g.own.includes('tarp')) one *= 2;
    const cargo = lines(g).map(l => {
      const lost = one ? Math.floor(l.n / one) : 0, o = market.offers[l.id];
      return { id: l.id, n: l.n, cost: l.cost, lost, sold: Math.min(l.n - lost, o.wants), pay: o.pay, wants: o.wants };
    });
    const takings = cargo.reduce((t, x) => t + x.sold * x.pay, 0), spent = cost(g);
    g.trip = { to: g.to, island: market.island, sea, one, cargo, spent, takings, profit: takings - spent, weight: weight(g) };
    g.rival += Math.round(goodDay(g) * (.45 + r() * .4) / 50) * 50;
    g.queue = forSale(g) ? ['cost', ...(g.focus ? ['event'] : []), 'books', 'deal'] : ['cost', 'event', 'books'];
    return g;
  }

  // A trap is a wrong answer we recognise: [value, what to say, does not use up a try, the slip for the report].
  function Q(concept, kind, text, ans, unit, hint, steps, traps = []) {
    ans = tidy(ans);
    const all = [...traps];
    if (unit === W.coin.big) all.push([ans * 100, `That looks like ${W.coin.small}. How many ${W.coin.big} is it?`, true]);
    all.push([ans * 10, 'Right digits, but check the place value. Your answer is ten times too big.', false, 'made the answer ten times too big'],
             [ans / 10, 'Right digits, but check the place value. Your answer is ten times too small.', false, 'made the answer ten times too small']);
    return { concept, kind, label: '', text, ans, unit, hint, steps, tries: 0, done: false,
             traps: all.filter(t => !near(t[0], ans) && !near(t[0], 0)).map(t => [tidy(t[0]), t[1], !!t[2], t[3] || '']) };
  }
  // 14 × 6 as 10 × 6 and 4 × 6
  function split(n, p) {
    const t = Math.floor(n / 10) * 10, o = n - t;
    return [...(t && o && p > 1 ? [`${t} × ${p} = ${t * p}`, `${o} × ${p} = ${o * p}`] : []), `${n} × ${p} = ${n * p} ${W.coin.big}`];
  }
  // One or two "n lots of p" sums added together.
  function total(g, kind, parts, start, ask) {
    const sums = parts.map(p => p.n * p.at), all = sums.reduce((a, b) => a + b, 0), two = parts.length > 1;
    return Q('multiply', kind, `${start} ${parts.map(p => `${things(p.id, p.n)} at ${each(g, p.at)} each`).join(' and ')}. ${ask}`, all / 100, W.coin.big,
      two ? 'Work out each kind of cargo first, then add the two amounts.' : 'Split the bigger number into tens and ones, multiply each part, then add.',
      [...parts.flatMap((p, i) => g.grid > 1 ? [`${p.n} × ${p.at} ${W.coin.small} = ${sums[i]} ${W.coin.small}, which is ${fmt(sums[i])}`] : split(p.n, p.at / 100)), ...(two ? [`${fmt(sums[0])} + ${fmt(sums[1])} = ${fmt(all)}`] : [])],
      two ? sums.map((s, i) => [s / 100, `That is only the ${W.goods[parts[i].id].plural}. Now add the other cargo.`, false, 'left out the second cost']) : []);
  }
  const costQ = g => total(g, 'cost', lines(g).map(l => ({ id: l.id, n: l.n, at: l.cost })), 'You are buying', 'How much do you pay altogether?');
  function booksQ(g) {
    const t = g.trip, sold = t.cargo.filter(c => c.sold);
    if (sold.length && (TRADING[g.focus] || (g.day % 2 && !PROFIT[g.focus]))) return total(g, 'takings', sold.map(c => ({ id: c.id, n: c.sold, at: c.pay })), `The raft at ${W.islands[t.island].name} buys`, 'How much do you take altogether?');
    const loss = t.profit < 0, gold = W.coin.big;
    if (loss && g.grid < 3) return Q('money', 'loss', `You took ${fmt(t.takings)} but spent ${fmt(t.spent)}. How much did you lose on this trip?`, -t.profit / 100, gold,
      'Take the smaller amount away from the bigger one.', [`${num(t.spent)} − ${num(t.takings)} = ${fmt(-t.profit)}`], [[(t.spent + t.takings) / 100, 'You added them. A loss is the difference between them.', false, 'added instead of subtracting']]);
    return Q('money', 'profit', `You took ${fmt(t.takings)} and spent ${fmt(t.spent)}. What was your profit on this trip?${g.grid === 3 ? ' If you made a loss, write it as a negative number.' : ''}`, t.profit / 100, gold,
      'Profit is the money you took minus the money you spent.', [`${num(t.takings)} − ${num(t.spent)} = ${fmt(t.profit)}`],
      [[(t.spent + t.takings) / 100, 'You added them. Profit is what is left after you take away what you spent.', false, 'added instead of subtracting'], ...(loss ? [[-t.profit / 100, 'You spent more than you took. What sign does the number need?', false, 'left off the minus sign']] : [])]);
  }
  function dealQ(g, lv, r) {
    const key = forSale(g);
    const [base, off] = pick(r, [[[20, 50], [30, 10], [40, 50], [20, 10], [30, 50], [20, 25]], [[40, 25], [60, 25], [60, 50], [40, 10], [50, 10], [36, 25]], [[45, 20], [60, 15], [60, 30], [40, 35], [55, 20], [60, 45]]][lv - 1]);
    const save = base * off / 100, gold = W.coin.big;
    const q = Q('percent', 'deal', `Fennimore is selling ${W.upgrades[key].name} for ${base} ${gold}. Tonight it is ${off}% off. What is the sale price?`, base - save, gold,
      off === 25 ? 'Halve it, then halve again to find 25%. Then take that off the price.' : off === 50 ? '50% is half.' : 'Find 10% first by dividing by 10. Use that to build the discount, then take it off the price.',
      [`${off}% of ${base} = ${num(save * 100)}`, `${base} − ${num(save * 100)} = ${fmt((base - save) * 100)}`],
      [[save, 'That is how much you save. What is left to pay?', false, 'gave the discount instead of the sale price'], [base - off, `${off}% is not the same as ${off} ${gold}. Find ${off}% of ${base} first.`, false, 'took the percentage off as if it were an amount']]);
    q.upgrade = key; q.price = Math.round((base - save) * 100);
    return q;
  }

  const EVENTS = {
    money(lv, r, g) {
      if (lv === 1) {
        const t = int(r, 11, 95) * 10, coin = t < 500 ? 500 : 1000;
        if (t % 100 === 0) return EVENTS.money(lv, r, g);
        const up = Math.ceil(t / 100) * 100;
        return Q('money', 'changeFrom', `A passing boat buys some cargo. The bill is ${fmt(t)}, and the skipper pays with a ${coin / 100} glim coin. How much change should they get?`, (coin - t) / 100, W.coin.big,
          'Count up from the bill to the next whole glim. Then count up to the coin.', [`${num(t)} up to ${num(up)} is ${num(up - t)}`, ...(coin > up ? [`${num(up)} up to ${num(coin)} is ${num(coin - up)}`] : []), `Change: ${fmt(coin - t)}`],
          [[(coin - t + 100) / 100, 'Close. You are one glim over. Try counting up from the bill.', false, 'went one whole too many when counting up change'], [(t + coin) / 100, 'You added them. Change is what is left from the coin.', false, 'added instead of subtracting']]);
      }
      const s = pick(r, g.trip.cargo), n = int(r, 2, 4), at = s.pay + pick(r, lv === 2 ? [20, 50, 80] : [15, 35, 45, 65]), t = n * at, coin = [500, 1000, 2000, 5000, 10000].find(x => x > t), gold = W.coin.big;
      return Q('money', 'change', `A passing boat wants ${n} ${W.goods[s.id].plural} with ribbon on, at ${fmt(at)} each. The skipper holds out a ${coin / 100} glim coin. How much change should they get?`, (coin - t) / 100, gold,
        'Work out what they owe, then count up from that to the coin.', [`${n} × ${num(at)} = ${fmt(t)}`, `${coin / 100} − ${num(t)} = ${fmt(coin - t)}`],
        [[t / 100, 'That is what they owe. How much do you hand back?', false, 'gave the total instead of the change'], [(coin - at) / 100, `That is the change for one. They want ${n}.`, false, 'worked out the change for only one item']]);
    },
    percent(lv, r) {
      if (lv < 3) {
        const p = pick(r, lv === 1 ? [10, 50, 25] : [10, 20, 25, 50, 75]), n = pick(r, lv === 1 ? [20, 40, 60, 80] : [20, 40, 60, 80, 120]), a = n * p / 100;
        return Q('percent', 'percentOf', `${n} dragons are waiting on the jetty, and ${p}% of them are asleep. How many dragons is that?`, a, 'dragons',
          p === 75 ? 'Find 25% first, then multiply by 3.' : p === 25 ? 'Halve it, then halve again.' : p === 50 ? '50% is half.' : 'Find 10% first by dividing by 10.',
          [p === 10 ? `10% of ${n} = ${n} ÷ 10 = ${a}` : p === 20 ? `10% of ${n} = ${n / 10}, so 20% = 2 × ${n / 10} = ${a}` : p === 50 ? `Half of ${n} = ${a}` : `25% of ${n} = ${n} ÷ 4 = ${n / 4}` + (p === 75 ? `, so 75% = 3 × ${n / 4} = ${a}` : '')],
          [[n - a, 'That is how many are awake.', false, 'gave the rest instead of the part asked for'], [p, `That is the percentage. Find ${p}% of ${n} dragons.`, false, 'gave the percentage as the amount']]);
      }
      const p = pick(r, [5, 10, 20, 25, 30, 40, 75]), w = pick(r, [40, 60, 80, 120, 200]), a = w * p / 100, by = p === 75 ? 25 : p === 30 || p === 40 ? 10 : p, part = a * by / p;
      return Q('percent', 'percentWhole', `${a} dragons on this raft are Lanternlings. That is ${p}% of everyone aboard. How many dragons are aboard?`, w, 'dragons',
        by === p ? `How many lots of ${p}% make 100%?` : `Use ${p}% to find ${by}% first. Then build up to 100%.`, [...(by === p ? [] : [`${p}% is ${a}, so ${by}% is ${a} ÷ ${p / by} = ${part}`]), `100% is ${100 / by} lots of ${by}%, so ${100 / by} × ${part} = ${w}`],
        [[tidy(a * p / 100), `You found ${p}% of ${a}. But ${a} is already the ${p}%. What is 100%?`, false, 'found the percentage of the part instead of the whole'], [w - a, 'That is everyone who is not a Lanternling. How many altogether?', false, 'gave the rest instead of the whole']]);
    },
    fraction(lv, r) {
      const [a, b] = pick(r, lv === 1 ? [[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [3, 4]] : [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8]]), one = int(r, lv === 1 ? 2 : lv === 2 ? 4 : 6, lv === 1 ? 6 : lv === 2 ? 12 : 15), w = one * b, part = one * a;
      if (lv < 3) return Q('fraction', 'fractionOf', `${w} gulls follow the boat, and ${a}/${b} of them are after Toggle's lunch. How many gulls is that?`, part, 'gulls',
        `Find 1/${b} first by dividing by ${b}.`, [`1/${b} of ${w} = ${w} ÷ ${b} = ${one}`, ...(a === 1 ? [] : [`${a}/${b} of ${w} = ${one} × ${a} = ${part}`])],
        [[one, `That is 1/${b}. You need ${a}/${b}.`, false, 'found one part and stopped'], [w - part, 'Those are the polite gulls. How many are after the lunch?', false, 'gave the rest instead of the part asked for']]);
      return Q('fraction', 'fractionWhole', `You have sailed ${part} km, which is ${a}/${b} of the way. How long is the whole trip?`, w, 'km',
        `${part} km is ${a} equal parts. How big is one part?`, [`1/${b} is ${part} ÷ ${a} = ${one} km`, `The whole trip is ${one} × ${b} = ${w} km`],
        [[one, `That is 1/${b} of the trip. How long are all ${b} parts?`, false, 'found one part and stopped'], [w - part, 'That is how far is left. How long is the whole trip?', false, 'gave the rest instead of the whole'], [tidy(part * a / b), `You found ${a}/${b} of ${part}. But ${part} is already ${a}/${b} of the trip.`, false, 'found the fraction of the part instead of the whole']]);
    },
    chance(lv, r) {
      if (lv === 1) {
        const p = int(r, 1, 9) * 10;
        return Q('chance', 'chanceNot', `Dot says the chance of finding a gold shell on this beach is ${p}%. What is the chance of not finding one?`, 100 - p, '%', 'You either find one or you do not. The two chances make 100%.',
          [`100% − ${p}% = ${100 - p}%`], [[p, 'That is the chance of finding one.', false, 'gave the chance that it happens instead of the chance that it does not']]);
      }
      if (lv === 2) {
        const h = pick(r, [30, 40, 45, 55, 60]), c = pick(r, [15, 20, 25, 30]), a = 100 - h - c;
        return Q('chance', 'chanceSum', `Dot gives tomorrow a ${h}% chance of calm sea and a ${c}% chance of choppy sea. Otherwise there will be a squall. What is the chance of a squall?`, a, '%',
          'All the chances together must make 100%.', [`${h}% + ${c}% = ${h + c}%`, `100% − ${h + c}% = ${a}%`], [[h + c, 'That is the chance there is no squall.', false, 'added the chances but did not take them from 100%'], [a / 100, 'That is the decimal. Write it as a percentage.', true]]);
      }
      if (r() < .5) {
        const p = pick(r, [15, 25, 35, 45, 65, 85, 8]);
        return Q('chance', 'complement', `Quillan says the chance of getting lost on this route is ${p / 100}. What is the chance of not getting lost? Write it as a decimal.`, (100 - p) / 100, '',
          'The two chances add up to 1.', [`1 − ${p / 100} = ${(100 - p) / 100}`], [[p / 100, 'That is the chance of getting lost.', false, 'gave the chance that it happens instead of the chance that it does not'], [100 - p, 'That is the percentage. Write it as a decimal.', true]]);
      }
      const n = pick(r, [20, 25, 40, 50]), k = Math.round(n * pick(r, [.2, .4, .6, .8])) + (n === 20 || n === 50 ? 1 : 0), a = k * 100 / n;
      return Q('chance', 'experimental', `Fennimore made ${n} trips and sold everything on ${k} of them. Going by those results, what is the chance of selling everything? Write it as a percentage.`, a, '%',
        `Write ${k} out of ${n} as a fraction, then make the bottom number 100.`, [`${k}/${n} = ${a}/100 = ${a}%`], [[100 - a, 'That is the chance of not selling everything.', false, 'gave the chance that it does not happen instead of the chance that it does'], [k, `That is the number of trips. What percentage of ${n} trips is it?`, false, 'gave the count as the percentage'], [a / 100, 'That is the decimal. Write it as a percentage.', true]]);
    },
    average(lv, r) {
      const n = lv === 1 ? 3 : lv === 2 ? 4 : 5, m = int(r, ...(lv === 1 ? [6, 12] : [15, 40])), big = lv === 1 ? 4 : 7, d = [];
      for (let i = 0; i < n - 1; i++) d.push(int(r, -big, big));
      const last = -d.reduce((a, b) => a + b, 0);
      if (Math.abs(last) > big + (lv > 1 ? 5 : 0) || d.every(x => x === 0)) return EVENTS.average(lv, r);
      const v = [...d, last].map(x => m + x), sum = m * n, sorted = [...v].sort((a, b) => a - b), range = sorted[n - 1] - sorted[0];
      const kind = pick(r, lv === 1 ? ['mean', 'range'] : lv === 2 ? ['mean', 'mean', 'range'] : ['mean', 'median', 'median', 'range']);
      const start = `Captain Sprocket sailed these distances in km over ${n} days: ${v.join(', ')}. `;
      if (kind === 'mean') return Q('average', 'mean', start + 'What is the mean distance?', m, 'km', 'Add them all up, then share the total equally between the days.',
        [`${v.join(' + ')} = ${sum}`, `${sum} ÷ ${n} = ${m}`], [[sum, `That is the total. Now share it between ${n} days.`, false, 'added the numbers but did not divide'], ...(n % 2 ? [[sorted[(n - 1) / 2], 'That is the median, the middle number. The mean uses the total.', false, 'found the median instead of the mean']] : []), [range, 'That is the range. The mean uses the total.', false, 'found the range instead of the mean']]);
      if (kind === 'median') return Q('average', 'median', start + 'What is the median distance?', sorted[2], 'km', 'Put the numbers in order first, then find the middle one.',
        [`In order: ${sorted.join(', ')}`, `The middle number is ${sorted[2]}`], [[v[2], 'That is the middle of the list as written. Put the numbers in order first.', false, 'did not put the numbers in order first'], [m, 'That is the mean. The median is the middle number.', false, 'found the mean instead of the median']]);
      return Q('average', 'range', start + 'What is the range?', range, 'km', 'The range is the difference between the biggest and the smallest.', [`${sorted[n - 1]} − ${sorted[0]} = ${range}`], [[m, 'That is the mean. The range is the biggest minus the smallest.', false, 'found the mean instead of the range']]);
    },
    divide(lv, r) {
      if (lv === 1) {
        const d = int(r, 3, 9), k = int(r, 3, 10);
        return Q('divide', 'share', `${d * k} buns are shared equally between ${d} hungry dragons. How many buns does each dragon get?`, k, 'buns', `Think: ${d} times what makes ${d * k}?`, [`${d} × ${k} = ${d * k}, so ${d * k} ÷ ${d} = ${k}`]);
      }
      const y6 = lv === 2, d = y6 ? int(r, 4, 9) : pick(r, [12, 15, 18, 24]), k = int(r, y6 ? 14 : 11, y6 ? 35 : 24), rem = int(r, 1, d - 1), n = d * k + rem, sum = `${n} ÷ ${d} = ${k} remainder ${rem}`;
      const hint = 'Divide, then think about what the remainder means here.';
      return r() < .5 ? Q('divide', 'roundUp', `${n} buns must go to the bakers' picnic. A tin holds ${d} buns. How many tins are needed to carry them all?`, k + 1, 'tins', hint,
          [sum, `${k} tins is not enough, so you need ${k + 1}`], [[k, `${k} tins hold ${d * k} buns. Is that all of them?`, false, 'ignored the remainder when one more was needed']])
        : Q('divide', 'roundDown', `You find ${n} drops of lamp oil in the bilge. A small lantern needs ${d} drops. How many lanterns can you fill completely?`, k, 'lanterns', hint,
          [sum, `The ${rem} left over ${rem === 1 ? 'is' : 'are'} not enough for another, so ${k} lanterns`], [[k + 1, `${k + 1} lanterns would need ${d * (k + 1)} drops. Do you have that many?`, false, 'rounded up when the remainder was not enough']]);
    },
    decimals(lv, r, g) {
      if (lv < 3) {
        const dp = lv === 1 ? 1 : 3, a = int(r, 21, 58) / 10, b = lv === 1 ? int(r, 3, 19) / 10 : pick(r, [.25, .375, .75, .625, 1.25, 1.75]), add = r() < .5, v = tidy(add ? a + b : a - b);
        return Q('decimals', add ? 'addDecimal' : 'subDecimal', add ? `The boat has ${a} L of water in the bottom. Another ${b} L leaks in. How many litres are in there now?` : `The boat has ${a} L of water in the bottom. Toggle bails out ${b} L. How many litres are left?`, v, 'L',
          'Line up the decimal points. ' + (lv === 1 ? 'Start with the tenths.' : 'Write in extra zeros so both numbers are the same length.'), [`${a.toFixed(dp)} ${add ? '+' : '−'} ${b.toFixed(dp)} = ${v}`]);
      }
      const many = g.trip.cargo.filter(x => x.n > 1), s = pick(r, many.length ? many : g.trip.cargo), one = GOODS[s.id].g, all = one * s.n;
      return Q('decimals', 'mulDecimal', `You are carrying ${things(s.id, s.n)}. One weighs ${kg(one)}. How many kilograms is that altogether?`, all / 1000, 'kg',
        'Ignore the decimal point, multiply, then put it back. Or work in grams.', [`${kg(one)} is ${one} g`, `${one} × ${s.n} = ${all} g, which is ${kg(all)}`], [[all, 'That is grams. How many kilograms?', true]]);
    }
  };
  // Ideas she is finding hard come up more often, but never the same one soon after. mastery: the app's scores.
  function chooseEvent(skills, mastery, r) {
    const recent = skills.recent ||= [];
    const best = Object.keys(EVENTS).filter(k => !recent.includes(k)).map(k => {
      const s = skill(skills, k, mastery), m = mastery[FAMILY[k][s.lv - 1]];
      const need = [...(s.n ? [1 - s.right / s.n] : []), ...(typeof m === 'number' ? [1 - m] : [])];
      return [k, (need.length ? need.reduce((a, b) => a + b) / need.length : .6) + r() * .35];
    }).sort((a, b) => b[1] - a[1])[0][0];
    recent.push(best); if (recent.length > 3) recent.shift();
    return best;
  }
  function nextQuestion(g, skills = {}, mastery = {}, r = Math.random) {
    const step = g.queue.shift();
    if (!step) { g.phase = 'result'; g.q = null; return g; }
    let lv = g.grid;
    if (step === 'event' && PLACES[g.focus]) {
      const [k, at] = pick(r, PLACES[g.focus]); lv = at;
      do g.q = EVENTS[k](lv, r, g); while (LABEL[g.q.kind][lv - 1] !== g.focus);
    } else if (step === 'event') { const k = chooseEvent(skills, mastery, r); lv = skill(skills, k, mastery).lv; g.q = EVENTS[k](lv, r, g); }
    else if (step === 'deal') { lv = skill(skills, 'percent', mastery).lv; g.q = dealQ(g, lv, r); }
    else g.q = step === 'cost' ? costQ(g) : booksQ(g);
    g.q.label = LABEL[g.q.kind === 'profit' && g.q.ans < 0 ? 'loss' : g.q.kind][lv - 1];
    g.step = step; g.phase = 'ask';
    return g;
  }
  function parse(s) {
    const t = String(s).replace(/[\u2212\u2013]/g, '-').replace(/(\d)[,\s](?=\d{3}(\D|$))/g, '$1').replace(/\s*(%|[a-z]+)\s*$/i, '').trim().replace(/^-\s+/, '-');
    return /^-?(\d+\.?\d*|\.\d+)$/.test(t) ? Number(t) : null;
  }
  // 'blank' and 'nudge' use up no try. 'shown' means two tries are gone and the working is shown.
  // q.first is set on the first real try: that is the one to report.
  function mark(q, raw) {
    const v = parse(raw);
    if (v === null) return { is: 'blank', say: 'Type your answer as a number.' };
    const right = near(v, q.ans), trap = q.traps.find(t => near(t[0], v));
    if (!right && trap && trap[2]) return { is: 'nudge', say: trap[1] };
    if (!q.tries) q.first = right;
    q.tries++;
    if (right) { q.done = true; return { is: 'right' }; }
    if (q.tries >= 2) { q.done = q.shown = true; return { is: 'shown' }; }
    return { is: 'again', say: trap ? trap[1] : 'Not quite. ' + q.hint };
  }
  // What the app's report needs about a first try. The slip is left out if the answer fits two different ones.
  function report(q, raw) {
    const v = parse(raw), sum = q.unit === W.coin.big, slips = new Set(q.traps.filter(t => t[3] && near(t[0], v)).map(t => t[3]));
    const show = n => (sum && near(n * 100, Math.round(n * 100)) ? num(Math.round(n * 100)) : String(n).replace('-', '\u2212')) + (q.unit === '%' ? '%' : q.unit ? ' ' + q.unit : '');
    const out = { question: q.text, given: show(v), expected: show(q.ans) };
    if (!q.first && slips.size === 1) out.slip = [...slips][0];
    return out;
  }
  // Money moves only when a question is finished, so the purse never gives an answer away.
  function settle(g) {
    const q = g.q, t = g.trip;
    if (g.step === 'cost') g.cash -= t.spent;
    if (g.step === 'books') {
      g.cash += t.takings;
      g.log.push({ day: g.day, island: t.island, sea: t.sea, spent: t.spent, takings: t.takings, profit: t.profit });
    }
    if (!q.shown) { q.tip = q.first ? 100 : 50; g.cash += q.tip; }
    return g;
  }
  function buy(g) {
    const { upgrade, price } = g.q;
    if (g.cash < price || g.own.includes(upgrade)) return false;
    g.cash -= price; g.invested += price; g.own.push(upgrade);
    return true;
  }
  // What she has made. Things bought for the boat still count, so buying never costs her the race.
  const saved = g => g.cash - START - g.gifts + g.invested;
  function nextDay(g, skills, mastery, r = Math.random) {
    if (g.day >= DAYS) { g.phase = 'end'; return g; }
    g.day++; return morning(g, skills, mastery, r);
  }
  return { DAYS, START, CONCEPTS, GOODS, LOSE, GOALS, LABEL, FAMILY, skill, learn, covers, goodDay, num, fmt, kg, things, newGame, lines, limit, cost, weight, problem, sail, nextQuestion, parse, mark, report, settle, buy, saved, nextDay };
})(typeof module !== 'undefined' ? require('./world.js') : TRADE_WORLD);
if (typeof module !== 'undefined') module.exports = TRADE;
