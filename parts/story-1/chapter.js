/* Chapter 1. Choices kept for later: secret (whistle|page), with (boat|balloon), load [ids], blinks (first answer), gate (ok|early|late), end (blink|hide). */
STORY.start({
  n: 1, title: 'One Light Too Many', last: 'It is coming to you.',
  cover: ['gallery', { seven: 'blink' }],
  other: (k) => `You took the ${k.with} and Ottoline’s ${k.secret === 'page' ? 'secret page' : 'silent whistle'}. It all matters later. There was another way to go, too.`,

  async tell(s) {
    const D = s.dragon?.name, kept = {};

    /* ---------- the count ---------- */
    s.art('gallery', { seven: 'glow' });
    await s.page('Every night, somebody climbs to the top of the Long Lamp and counts the lights on the islands.', 'It is the most boring job in Skerrivane. Tonight it is yours.',
      ['toggle', 'It’s always six. Six islands, six lights. I once did it with my eyes shut and still got it right.']);
    if (D) await s.page(s.egg ? `You have brought ${D} along, wrapped in a blanket. Even an egg should get out now and then.` : `${D} has come along to help. So far, helping means sitting on the logbook.`);
    await s.puzzle(({ show, lines, scene, redraw, done }) => {
      const hit = [];
      show(lines(['Better get on with it.']) + '<p class="ask">Tap each light to count it.</p>');
      const wire = () => scene.querySelectorAll('[data-tap]').forEach((t) => t.onclick = () => {
        const i = +t.dataset.tap; if (hit.includes(i)) return; hit.push(i); redraw({ tap: true, tapped: hit, mood: hit.length > 6 ? 'oops' : 'calm' }); wire();
        if (hit.length === 7) setTimeout(() => done(7), 1100);
      });
      redraw({ tap: true, tapped: hit }); wire();
    });
    s.art('gallery', { seven: 'glow', tapped: [0, 1, 2, 3, 4, 5, 6], mood: 'oops' });
    await s.page('Seven.', ['toggle', 'Do it again.'], 'You do it again. Then you do it backwards. Seven.',
      ['toggle', 'There ISN’T a seven. I would know. I keep biscuits on all of them.']);
    s.art('gallery', { seven: 'blink', mood: 'oops' });
    await s.page('The seventh light is green. It is out past the last island, in the part of the map that only says SEA.', 'It goes dark. It comes back. It goes dark again.', ['toggle', 'Lights don’t do that by themselves. Somebody is doing that.']);

    /* ---------- answer the light ---------- */
    s.art('gallery', { seven: 'off', blinks: [3, 6, 9], mood: 'calm' });
    await s.page('You watch closely. Three blinks, then dark. Six blinks, then dark. Nine blinks.', 'Then nothing. A long, long nothing.', ['toggle', 'It’s stopped. No, it’s waiting. Is it waiting for US?']);
    const flash = (text, ask) => s.puzzle(({ show, lines, panel, redraw, done }) => {
      let n = 0;
      show(lines(text) + `<p class="ask">${ask}</p><div class="row"><button class="btn quiet pull">Pull the shutter</button><output>0 blinks</output><button class="btn quiet zero">Start again</button><button class="btn end" disabled>Send it</button></div>`);
      const put = () => { panel.querySelector('output').textContent = `${n} blink${n === 1 ? '' : 's'}`; panel.querySelector('.end').disabled = !n; redraw({ sent: n, beam: n % 2 === 1 }); };
      panel.querySelector('.pull').onclick = () => { if (n < 18) n++; put(); };
      panel.querySelector('.zero').onclick = () => { n = 0; put(); };
      panel.querySelector('.end').onclick = () => done(n);
    });
    const one = await flash(['The great lamp behind you has a shutter. One pull, and the whole Long Lamp blinks.'], 'What should come next? Pull that many times.');
    kept.blinks = one;
    s.answer({ concept: 'algebra.y4.patterns', correct: one === 12, question: 'A light blinks 3, 6, 9. How many blinks come next?', given: String(one), expected: '12', slip: one === 10 ? 'added one instead of three' : one === 9 ? 'repeated the last number' : undefined });
    if (one !== 12) {
      s.art('gallery', { seven: 'blink', blinks: [3, 6, 9], mood: 'oops' });
      await s.page(`${one === 1 ? 'One blink rolls' : `${one} blinks roll`} away across the water.`, 'The green light thinks about that. Then it sends back a single small blink. It looks a lot like “pardon?”',
        ['toggle', 'It’s showing us again, slower. Look, there are three more every time.']);
      s.art('gallery', { seven: 'off', blinks: [3, 6, 9], mood: 'calm' });
      const two = await flash([['toggle', 'Nine blinks last time. And three more than nine is…']], 'What should come next?');
      if (two !== 12) { s.art('gallery', { seven: 'off', blinks: [3, 6, 9], sent: 12, beam: true, mood: 'happy' }); await s.page(['toggle', 'Budge up, I’ve got it. Nine… ten, eleven, TWELVE!'], 'Toggle hangs off the shutter with both feet and gives it twelve good pulls.'); }
    }
    s.art('gallery', { seven: 'mad', blinks: [3, 6, 9, 12], mood: 'happy' });
    await s.page('Twelve. The sea goes black and still.', 'Then the green light goes completely wild.', ['toggle', 'It’s happy! I think it’s happy. Or it’s on fire.']);
    s.art('gallery', { seven: 'blink', mood: 'oops' });
    await s.page('When it settles, it sends one word in long, slow blinks. It sends the word again. It keeps on sending it.', ['toggle', 'That’s lamp code. That says COME. Or SOUP. I only went to one lesson.'], 'It does not say soup.');

    /* ---------- Ottoline ---------- */
    s.art('study', { otto: 'calm' });
    await s.page('Downstairs, Keeper Ottoline is awake, which is unusual.', ['ottoline', 'Kettle is on. All six?'], ['toggle', 'Seven!'], ['ottoline', 'Six, dear.'], ['toggle', 'Seven. One’s green.']);
    s.art('study', { otto: 'oops', mood: 'oops' });
    await s.page('The old dragon’s cup stops halfway up.', ['ottoline', 'Green. I see. Then listen to me, both of you. Whatever you do, do not answer it.'], ['toggle', 'And if somebody had ALREADY answered it, how much trouble would somebody be in?'], 'Ottoline puts the cup down very carefully and misses the table.');
    s.art('study', { otto: 'sleepy', mood: 'oops' });
    kept.secret = await s.choose(['Then Ottoline falls asleep. It is very quick, even for Ottoline. One eye is not quite shut.'], [['whistle', 'Ask Ottoline straight out what is going on'], ['page', 'Tiptoe past and look in the oldest logbook']]);
    if (kept.secret === 'whistle') {
      s.art('study', { otto: 'calm', whistle: true });
      await s.page('You ask. The eye opens.', ['ottoline', 'I was about your size. I made a promise to that light, and I did not keep it. That is all you are getting tonight.'], 'But Ottoline digs under a cushion and slides something across the table. A brass whistle.');
      await s.page(['ottoline', 'It makes no sound. Blow it anyway, if you find yourself standing somewhere you should not be.'], ['toggle', 'That is the least helpful thing anyone has ever given us.'], 'You put it in your pocket.');
    } else {
      s.art('page');
      await s.page('Page after page after page of sixes. Six. Six. Six. You turn back to the very first one.', 'It is not a number. It is a drawing. Two lighthouses stand side by side, and between them is something enormous that somebody has scribbled out.');
      await s.page('Underneath, in small, careful writing: Come back soon.', ['toggle', 'TWO Long Lamps? We’ve only got one. I would have noticed another one.'], 'The page is loose. It goes in your pocket.');
    }

    /* ---------- how to go ---------- */
    s.art('harbour', { choosing: true });
    kept.with = await s.choose(['The light said come, so you are going. Two friends at the harbour are awake. Both think they have the better idea.', ['sprocket', 'Take my boat! She is called the Nearly. She has hardly sunk at all.'], ['quillan', 'Take my balloon! It is made of old maps, so it always knows where it is.']], [['boat', 'Sail with Captain Sprocket'], ['balloon', 'Fly with Quillan']]);
    const boat = kept.with === 'boat', pilot = boat ? 'sprocket' : 'quillan', PILOT = boat ? 'Sprocket' : 'Quillan', craft = boat ? 'boat' : 'balloon';
    const ITEMS = [['oil', 'Lamp oil', 40], ['rope', 'Long rope', 25], ['buns', 'Box of buns', 20], ['blanket', 'Big blanket', 15], ['bell', 'Ship’s bell', 35], boat ? ['heavy', 'Spare anchor', 60] : ['chest', 'Chest of maps', 60]];
    const kg = (ids) => ids.reduce((t, id) => t + ITEMS.find((i) => i[0] === id)[2], 0);

    /* ---------- the load ---------- */
    const pack = (text, start, tell) => s.puzzle(({ show, lines, panel, redraw, done }) => {
      let load = [...start];
      show(lines(text) + `<div class="items">${ITEMS.map(([id, n, w]) => `<button class="item" data-i="${id}"><span>${n}</span><b>${w} kg</b></button>`).join('')}</div><div class="row"><p class="sum"></p><button class="btn end">Set off</button></div>`);
      const put = () => {
        panel.querySelectorAll('.item').forEach((b) => b.setAttribute('aria-pressed', load.includes(b.dataset.i)));
        panel.querySelector('.sum').textContent = load.length ? `On board: ${load.map((id) => kg([id])).join(' + ')}${tell && load.length > 1 ? ` = ${kg(load)} kg` : ''}` : 'Nothing on board yet';
        panel.querySelector('.end').disabled = !load.length; redraw({ load });
      };
      panel.querySelectorAll('.item').forEach((b) => b.onclick = () => { const i = b.dataset.i; load = load.includes(i) ? load.filter((x) => x !== i) : [...load, i]; put(); });
      panel.querySelector('.end').onclick = () => done(load); put();
    });
    s.art('harbour', { with: kept.with, load: [] });
    let load = await pack([[pilot, boat ? 'The Nearly likes to carry exactly 100 kilograms. Any more and she is a bath. Any less and she is a cork.' : 'We need exactly 100 kilograms in the basket. Any more and we stay here. Any less and we visit the moon.'], 'You can’t take everything. Choose what might be useful.'], []);
    s.answer({ concept: 'number.y4.add-subtract', correct: kg(load) === 100, question: 'Pick things that weigh exactly 100 kg altogether, from 40, 25, 20, 15, 35 and 60 kg.', given: load.length > 1 ? `${load.map((i) => kg([i])).join(' + ')} = ${kg(load)}` : String(kg(load)), expected: 'any set that makes 100 kg' });
    if (kg(load) !== 100) {
      const over = kg(load) > 100; kept.wobble = over ? 'heavy' : 'light';
      s.art('harbour', { with: kept.with, load, level: kg(load) - 100, mood: 'oops', pilotMood: 'oops' });
      await s.page(boat ? (over ? 'The Nearly sighs. Water slides politely over the side and into Toggle’s lap.' : 'The Nearly bounces, tips right over on one side, and stays there, looking pleased.') : (over ? 'The balloon strains. It goes red in the face. It does not leave the ground.' : 'The balloon shoots up so fast that Toggle’s stomach stays behind. Quillan lets out some air, and down you come.'),
        [pilot, `That was ${kg(load)} kilograms. We want 100, so that is ${Math.abs(kg(load) - 100)} too ${over ? 'many' : 'few'}.`]);
      s.art('harbour', { with: kept.with, load });
      load = await pack(['You swap things about.', [pilot, 'I’ll keep the total for you this time.']], load, true);
      if (kg(load) !== 100) { load = ['oil', 'rope', 'buns', 'blanket']; s.art('harbour', { with: kept.with, load, mood: 'happy' }); await s.page([pilot, 'Close enough to fix. Out with that, in with this. 40 and 25 is 65. Add 20 is 85. Add 15 is 100. Lovely.']); }
    }
    kept.load = load; const has = (i) => load.includes(i);
    s.art('harbour', { with: kept.with, load, mood: has('buns') ? 'happy' : 'oops', pilotMood: 'happy' });
    await s.page(boat ? 'The Nearly settles into the water, perfectly level. Sprocket looks as surprised as anybody.' : 'The basket lifts off the ground, gently, and hangs there. Quillan looks as surprised as anybody.',
      ['toggle', has('buns') ? 'We have buns. Nothing bad can happen now.' : 'No buns. I see. So it is going to be THAT kind of trip.'], has('bell') && [pilot, 'And a bell! For sneaking up on things loudly.'],
      s.egg ? `You tuck ${D} in where it is warm.` : D ? `${D} takes the best seat without asking.` : null);

    /* ---------- the gate ---------- */
    const base = { with: kept.with, load };
    s.art('gate', { ...base, h: 7, m: 40 });
    await s.page('One problem. Every night the harbour gate comes down, and it does not stop for anybody.', [pilot, 'It’s twenty to eight now. The gate drops at quarter past eight. I’ll set my egg timer, so we know how long we’ve got.']);
    const mins = await s.puzzle(async (k) => k.done(await STORY.stepper(k, { text: ['The clock says twenty to eight. The gate drops at quarter past eight.'], ask: 'How many minutes should the timer be set for?', value: 10, step: 5, min: 5, max: 75, fmt: (v) => `${v} min`, ok: 'Set the timer' })));
    kept.gate = mins === 35 ? 'ok' : mins < 35 ? 'early' : 'late';
    s.answer({ concept: 'measurement.y4.time', correct: mins === 35, question: 'It is 7:40. The gate shuts at 8:15. How many minutes is that?', given: `${mins} minutes`, expected: '35 minutes', slip: mins === 75 ? 'counted from 7:00 instead of 7:40' : mins === 15 || mins === 20 ? 'counted only one side of the hour' : undefined });
    const why = [pilot, 'Twenty minutes to get to eight o’clock, then fifteen more. Thirty-five. I’ll write that on my arm.'];
    if (kept.gate === 'ok') {
      s.art('gate', { ...base, h: 8, m: 15, mood: 'happy' });
      await s.page('Thirty-five minutes. You slide under the gate just as the timer goes ping.', 'Behind you it comes down with a crash. The spikes are so close that Toggle could reach out and touch one.', 'Toggle does reach out and touch one.');
    } else if (kept.gate === 'early') {
      const left = 35 - mins; s.art('gate', { ...base, h: 7, m: 40 + mins < 60 ? 40 + mins : 0, mood: 'oops' });
      if (mins >= 20) s.art('gate', { ...base, h: 8, m: mins - 20, mood: 'oops' });
      await s.page(`PING! goes the timer. Everybody panics. You go ${boat ? 'rowing' : 'flapping'} through the gate as fast as you can, screaming.`, `The gate does not move. It has another ${left} minutes to go.`, why);
    } else {
      s.art('gate', { ...base, h: 8, m: 15, shut: true, mood: 'oops', pilotMood: 'oops' });
      await s.page(`You are all enjoying the view when the gate comes down. The timer still has ${mins - 35} minutes to go.`, `There is a gap at one side. You squeeze through it. The ${craft}’s flag does not.`, why);
    }

    /* ---------- out there ---------- */
    s.art('open', { ...base, seven: 1 });
    await s.page('Then it is just you and the dark, and the green light far ahead.', has('buns') ? 'Toggle shares out one bun each, and eats three.' : 'Toggle talks about buns for quite a long time.', 'The islands get small behind you. Nobody says so, but nobody has ever been this far out.');
    s.art('open', { ...base, seven: 2 });
    await s.page('The green light gets bigger. It gets bigger again.', ['toggle', 'We’re making brilliant time.']);
    s.art('open', { ...base, seven: 3, mood: 'oops', pilotMood: 'oops' });
    await s.page(`${PILOT} has gone very quiet.`, [pilot, 'We’re not making any time. We stopped ten minutes ago.'], ['toggle', 'Then why is it still getting bigger?'], s.hatched ? `${D} moves a little closer to you.` : s.egg ? `Inside the blanket, ${D} gives a small wobble.` : null);
    kept.end = await s.choose(['Something huge is pushing the water ahead of it. You can hear it now.', ['toggle', 'What do we do? What do we DO?']], [['blink', 'Hold up your lantern and blink back'], ['hide', 'Put your lantern out and keep still']]);
    s.art('open', { ...base, seven: 4, dark: true, lamp: kept.end === 'blink', mood: 'oops', pilotMood: 'oops' });
    await s.page(kept.end === 'blink' ? 'You lift your lantern as high as you can. One. Two. Three.' : 'You pinch out the flame. Nobody breathes.', kept.end === 'blink' ? 'Far above you, much too high up, something blinks three times back.' : 'It makes no difference at all. The green light swings round, slowly, and finds you.', 'You were never going to the seventh light.');
    return kept;
  }
});
