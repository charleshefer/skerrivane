/* Chapter 3. Kept: job (tail|lamp), jobFirst (first answer), late, awake (sing|story), reply (first answer). */
const C1 = { blinks: 12, secret: 'whistle', with: 'boat', load: ['oil', 'rope', 'buns', 'blanket'] };
STORY.start({
  n: 3, title: 'How to Talk to a Hill', last: 'The suitcase was already packed.',
  cover: (st) => ['eye', { open: .5, with: st.c1?.with }],
  other: (k) => `You ${k.job === 'tail' ? 'untangled the tail' : 'filled the lamp'}, and Wick did the other job. More of the story is still being written.`,

  async tell(s) {
    const c = { ...C1, ...s.story.c1 }, c2 = { wake: 'knock', ...s.story.c2 }, D = s.dragon?.name, kept = {}, has = (i) => c.load.includes(i);
    const pilot = c.with === 'balloon' ? 'quillan' : 'sprocket', PILOT = c.with === 'balloon' ? 'Quillan' : 'Sprocket', base = { with: c.with, load: c.load };

    /* ---------- hello ---------- */
    s.art('eye', { ...base, open: .45 });
    await s.page('The eye is as wide as a house. It looks at each of you in turn. It takes its time.', ['toggle', 'Nobody move. Maybe it only sees things that move.'], ['hill', 'I CAN SEE YOU, SMALL ORANGE ONE.']);
    s.art('eye', base);
    await s.page(['hill', c2.wake === 'whistle' ? 'SOMEBODY BLEW MY WHISTLE. I GAVE THAT WHISTLE TO A FRIEND.' : c2.wake === 'page' ? 'SOMEBODY HAS MY PICTURE. I KEPT VERY STILL FOR THAT PICTURE.' : 'SOMEBODY KNOCKED. NOBODY EVER KNOCKS. THEY JUST PUT UP LIGHTHOUSES.'],
      ['toggle', 'We’re very sorry about the stamping.'], ['hill', 'THAT WAS STAMPING? I THOUGHT IT WAS RAIN.'], s.hatched ? `${D} waves. The eye blinks back, very gently, and everyone’s hair blows sideways.` : s.egg ? `The eye finds ${D}, bundled up in your arms. “OH,” it says, much more quietly. “GOOD EGG.”` : null);
    s.art('face', { ...base, mood: 'oops', wick: 'oops' });
    await s.page('The whole beach lifts. Water pours off it. There are paws underneath, with claws like tall white rocks, and one of them politely helps you down.', ['hill', 'I AM UMBERLOW.'], ['wick', 'I’ve been sweeping you. For two years. I’ve been sweeping your BACK.'], ['umberlow', 'IT WAS LOVELY. A BIT TO THE LEFT, NEXT TIME.']);
    s.art('face', { ...base, eye: 'half' });
    await s.page(['umberlow', 'I BUILT TWO LAMPS. ONE FOR MY BACK. ONE TO SHOW ME THE WAY HOME. THEN I SWIM ROUND THE WORLD. IT TAKES SIXTY YEARS.'], ['toggle', 'YOU built the Long Lamp?'], ['umberlow', 'THIS TIME I LOOKED FOR IT, AND IT WAS TOO DIM. I WENT ROUND AND ROUND. I WAS LOST.']);
    s.art('face', { ...base, eye: 'happy', mood: 'happy', wick: 'happy' });
    await s.page(['umberlow', c.blinks === 12 ? 'THEN SOMEBODY BLINKED TWELVE.' : `THEN SOMEBODY BLINKED ${c.blinks}. I THOUGHT, THAT IS WRONG. BUT IT IS SOMEBODY.`], 'Nobody has ever been so pleased with you in such a loud voice.');
    s.art('face', { ...base });
    await s.page(['umberlow', 'TAKE ME HOME, LAMPLIGHTER. BUT WE MUST BE THERE BEFORE THE SUN. WHEN THE SUN COMES UP, I FALL ASLEEP, WHEREVER I AM.'], [pilot, 'If that’s in front of the harbour, nobody gets out for sixty years.'], 'So there is no time to lose, and two things to fix.');
    kept.job = await s.choose([['umberlow', 'SOMETHING HAS MY TAIL. ALSO, MY LAMP IS NEARLY OUT.'], ['wick', 'I’ll do one if you do the other!']], [['tail', 'Free Umberlow’s tail'], ['lamp', 'Fill the green lamp']]);

    /* ---------- the job ---------- */
    if (kept.job === 'tail') {
      s.art('knots', base);
      await s.page('It is an old fishing net, pulled tight, with 42 knots. No wonder the poor thing was humming.', ['toggle', 'Stand back. This is a job for hiccups.'], 'Toggle’s sparks can burn through 6 knots with every hiccup. But a hiccup needs a run-up, and a big gulp of seawater for each one.');
      const n = await s.puzzle(async (k) => k.done(await STORY.stepper(k, { text: [['toggle', 'Seawater is disgusting. Pour me exactly enough gulps, and not one more.'], '42 knots, and 6 go with every hiccup.'], ask: 'How many gulps does Toggle need?', value: 1, step: 1, min: 1, max: 12, fmt: (v) => `${v} gulp${v === 1 ? '' : 's'}`, ok: 'Hiccup!' })));
      kept.jobFirst = n;
      s.answer({ concept: 'number.y4.times-tables', correct: n === 7, question: 'There are 42 knots. Each hiccup burns 6. How many hiccups are needed?', given: String(n), expected: '7' });
      s.art('knots', { ...base, cut: Math.min(42, n * 6), mood: n > 7 ? 'oops' : 'happy' });
      if (n === 7) await s.page('HIC. HIC. HIC. Seven hiccups, seven rows of six, and the last knot goes ping.', ['toggle', 'Forty-two! Did you see that? I am a WEAPON.']);
      else if (n < 7) { await s.page(`HIC! ${n === 1 ? 'One hiccup gets' : `${n} hiccups get`} rid of ${n * 6} knots. Then Toggle runs dry, with ${42 - n * 6} still holding on.`, ['toggle', 'More seawater. I hate this job.']); s.art('knots', { ...base, cut: 42 }); await s.page(`${7 - n === 1 ? 'One more does' : `${7 - n} more do`} it. Seven sixes are 42.`, ['toggle', 'Seven. I will remember seven for the rest of my life.']); }
      else await s.page('Seven hiccups clear the lot, because seven sixes are 42.', `But Toggle has already swallowed ${n} gulps and cannot stop. A palm tree is no longer with us.`, ['umberlow', 'I NEVER LIKED THAT ONE.']);
      s.art('face', { ...base, eye: 'happy', wick: 'happy', mood: 'happy' });
      await s.page('Far behind you, something as long as a street swishes for joy, and every seagull for miles takes off.', ['wick', c2.oil ? 'And I’ve filled the lamp with your oil! Look at it GO!' : 'And I’ve found an old can of oil under the stairs! Look at it GO!']);
    } else {
      s.art('lamp', { ...base, litres: 0, wick: false, r: 14 });
      await s.page(has('oil') ? 'You haul the oil up all the stairs. There are a lot of stairs.' : 'You find one old, dusty can of oil under the stairs. It will have to be enough.', 'There is a card stuck to the tank, in very old writing: FOR LONG JOURNEYS, FILL ONE QUARTER FULL. NO MORE. I MEAN IT.', [pilot, 'It holds 40 litres when it’s full.']);
      const n = await s.puzzle(async (k) => k.done(await STORY.stepper(k, { text: ['The tank holds 40 litres when it is full. The card says one quarter.'], ask: 'How many litres do you pour in?', value: 2, step: 2, min: 2, max: 40, fmt: (v) => `${v} L`, ok: 'Light it', art: (v) => ({ litres: v }) })));
      kept.jobFirst = n;
      s.answer({ concept: 'number.y4.parts-of-amounts', correct: n === 10, question: 'A tank holds 40 litres. How many litres is one quarter?', given: `${n} litres`, expected: '10 litres', slip: n === 4 ? 'used the 4 in quarter as the answer' : n === 20 ? 'found half instead of a quarter' : undefined });
      s.art('lamp', { ...base, litres: n, r: n < 10 ? 20 : n > 10 ? 110 : 62, wick: false, mood: n === 10 ? 'happy' : 'oops' });
      const why = '40 shared into four quarters is 10 litres in each.';
      if (n === 10) await s.page('Ten litres. You light it, and green light pours out over the sea, clear and steady.', ['toggle', 'Oh, that’s lovely. It’s like being inside a grape.']);
      else { await s.page(n < 10 ? 'You light it. It gives a small, sad glow, like a glow-worm with a cold.' : 'You light it. WHOOMPH. For a moment you can see everybody’s bones.', n > 10 ? ['toggle', 'Do I still have eyebrows? Did I HAVE eyebrows?'] : ['toggle', 'I’ve seen brighter jam.'], why); s.art('lamp', { ...base, litres: 10, r: 62, wick: false, mood: 'happy' }); await s.page(`You ${n < 10 ? 'top it up' : 'drain some out'} until it says 10, and the light settles down, clear and steady and green.`); }
      s.art('face', { ...base, eye: 'happy', wick: 'happy', mood: 'happy' });
      await s.page('Wick comes back soaking wet and very proud, with a whole fishing net over one shoulder.', ['wick', 'Forty-two knots! I did every one with my TEETH!']);
    }

    /* ---------- the race ---------- */
    s.art('swim', { ...base, clock: true, h: 3, m: 0 });
    await s.page('Umberlow swims. It is like riding on weather.', [pilot, 'It’s three in the morning. Home is 40 kilometres away. Umberlow swims 10 kilometres every hour.'], ['umberlow', 'THE SUN COMES UP AT HALF PAST SIX. I CAN FEEL IT IN MY MOSS.']);
    const T = (v) => `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`;
    const t = await s.puzzle(async (k) => k.done(await STORY.stepper(k, { text: ['It is 3 o’clock now. There are 40 kilometres to go, at 10 kilometres every hour.'], ask: 'What time will you get home?', value: 210, step: 30, min: 180, max: 600, fmt: T, ok: 'Tell the others', art: (v) => ({ h: Math.floor(v / 60), m: v % 60 }) })));
    s.answer({ concept: 'measurement.y4.time', correct: t === 420, question: 'It is 3:00. There are 40 km to go at 10 km every hour. What time will they arrive?', given: T(t), expected: '7:00', slip: t === 240 ? 'gave the number of hours, not the time' : undefined });
    kept.late = t !== 420;
    if (t === 420) {
      s.art('swim', { ...base, mood: 'oops' });
      await s.page('Four hours. Three o’clock and four more is seven.', ['toggle', 'But the sun’s up at half past SIX!'], 'You are going to be half an hour too late. But you have worked it out now, while there is still time to do something.', ['umberlow', 'THEN I SHALL HURRY. HOLD ON TO A TREE.']);
    } else {
      s.art('swim', { ...base, dawn: 1, mood: 'oops', eye: 'half' });
      await s.page(`You tell everyone ${T(t)}. They nod. ${t < 390 ? 'Plenty of time! Toggle has a nap.' : 'That sounds bad, and it is.'}`, [pilot, 'Hang on. 40 kilometres is four hours. Three o’clock and four more is SEVEN. The sun’s up at half past six!'], ['umberlow', 'THEN I SHALL HURRY. HOLD ON TO A TREE.']);
    }
    s.art('swim', { ...base, dawn: 1, eye: 'half', mood: 'oops', near: true });
    kept.awake = await s.choose(['The islands come into sight. So does a thin pink line along the bottom of the sky. Umberlow yawns, and three clouds go in.', ['wick', 'Don’t go to sleep! Somebody do something!']], [['sing', 'Sing as loudly as you can'], ['story', 'Tell Umberlow a really exciting story']]);
    s.art('swim', { ...base, dawn: 1, mood: 'happy', near: true });
    if (kept.awake === 'sing') await s.page('Only Toggle knows all the words to anything, and it is “Ninety-Nine Buns in the Oven”.', 'By the eightieth bun Umberlow is joining in. Windows rattle on all six islands.', s.hatched ? `${D} does the high bits.` : null);
    else await s.page('You tell the one about a Lamplighter who counted seven lights, when there should only have been six.', ['umberlow', 'AND THEN WHAT?'], 'You tell it very slowly, and stop at all the best bits.', ['umberlow', 'AND THEN WHAT?!']);

    /* ---------- the Long Lamp answers ---------- */
    s.art('home', { on: true });
    await s.page('There it is. The Long Lamp, dim and small and home.', 'And it is blinking.', ['toggle', 'WE’RE all here. So who’s up there pulling the shutter?']);
    const back = (text, ask) => s.puzzle(async (k) => k.done(await STORY.flash(k, { text, ask, max: 24, art: (n) => ({ sent: n }) })));
    s.art('home', { blinks: [4, 8, 12] });
    const one = await back(['Four blinks. Eight blinks. Twelve blinks. Then it waits.', ['wick', 'Quick! It’s your turn! Use my lamp!']], 'What do you send back?');
    kept.reply = one;
    s.answer({ concept: 'algebra.y4.patterns', correct: one === 16, question: 'A lamp blinks 4, 8, 12. How many blinks come next?', given: String(one), expected: '16', slip: one === 13 ? 'added one instead of four' : one === 15 ? 'added three instead of four' : one === 12 ? 'repeated the last number' : undefined });
    if (one !== 16) {
      s.art('home', { blinks: [4, 8, 12], mood: 'oops' });
      await s.page(`You send ${one}. The Long Lamp waits, very patiently, like somebody tapping a foot.`, ['wick', 'It goes up in fours. Twelve, and then four more.']);
      const two = await back([['wick', 'Twelve and four more. You can do this. I believe in you, and I’ve only known you one night.']], 'What do you send back?');
      if (two !== 16) { s.art('home', { blinks: [4, 8, 12], sent: 16, wick: 'happy', mood: 'happy' }); await s.page('Wick joins in on the last few. Thirteen, fourteen, fifteen, SIXTEEN.'); }
    }
    s.art('home', { on: true, wick: 'happy', mood: 'happy' });
    await s.page('Sixteen green blinks go out across the water.', 'For the first time in sixty years, the Long Lamp and its twin are talking to each other. Somebody up there is waving the light about like a flag.');

    /* ---------- home ---------- */
    s.art('swim', { ...base, dawn: 2, eye: 'half', near: true, mood: 'happy' });
    await s.page('Umberlow slides in beside the harbour as the first bit of sun comes up, puts one enormous chin on the sand, and sighs.', ['toggle', 'We DID it. I want breakfast. I want four breakfasts.']);
    s.art('jetty', {});
    await s.page('Then you see who is standing on the jetty. Keeper Ottoline is wide awake, in a very good hat.', ['ottoline', 'You came back for me.'], 'Ottoline is not talking to you.');
    await s.page(['umberlow', 'I SAID I WOULD. YOU SAID YOU WOULD BE READY.'], ['ottoline', 'I was late. I was sixty years late. I am ready now.'], ['toggle', 'Ready for WHAT?'], 'You look down. Next to Ottoline’s feet, there is something you had not noticed.');
    return kept;
  }
});
