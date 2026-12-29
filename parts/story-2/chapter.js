/* Chapter 2. Kept: door (boat: gap index | balloon: ledge), tour (lamp|pond), share, hum, wake (whistle|page|knock), oil (given to Wick). */
const C1 = { blinks: 12, secret: 'whistle', with: 'boat', load: ['oil', 'rope', 'buns', 'blanket'], end: 'blink' };
STORY.start({
  n: 2, title: 'The Island That Moved', last: 'It was not a pond.',
  cover: (st) => ['arrive', { with: st.c1?.with || 'boat' }],
  other: (k) => `${k.wake === 'knock' ? 'You knocked.' : k.wake === 'page' ? 'You showed Wick the page.' : 'You blew the whistle.'} Something was going to wake it sooner or later. It will remember how.`,

  async tell(s) {
    const c = { ...C1, ...s.story.c1 }, D = s.dragon?.name, kept = {}, has = (i) => c.load.includes(i);
    const boat = c.with !== 'balloon', pilot = boat ? 'sprocket' : 'quillan', PILOT = boat ? 'Sprocket' : 'Quillan', base = { with: c.with, load: c.load };

    /* ---------- arriving ---------- */
    s.art('open', { ...base, seven: 4, dark: true, lamp: c.end === 'blink', mood: 'oops', pilotMood: 'oops' });
    await s.page(c.end === 'blink' ? 'The green light has seen your lantern. It stops, high above you, and it does not come any closer.' : 'You sit in the dark and keep still. The green light looks straight at you, as if to say it can see you perfectly well, thank you.', 'The waves settle down. The fog slides off to one side.');
    s.art('arrive', base);
    await s.page('It is an island. It has a beach and trees and a lighthouse on top, with a green lamp.', ['toggle', 'That was not here yesterday.'], [pilot, 'Islands don’t arrive. They’re well known for it.'], 'A warm wind blows out over you. It stops. Then it blows back the other way.');

    /* ---------- the way in ---------- */
    if (boat) {
      s.art('rocks', base);
      await s.page('A row of tall white rocks guards the beach. They are very smooth and a bit curved, and all exactly the same shape.', ['toggle', 'Funny sort of rocks.'], ['sprocket', 'Never mind funny. How wide are the gaps? The Nearly is 240 centimetres across, and she has just been painted.']);
      const g = await s.puzzle(({ show, lines, scene, redraw, done }) => {
        show(lines([['sprocket', 'She’s 240 centimetres wide. Pick me a gap she’ll fit through.']]) + '<p class="ask">Tap the gap to steer for.</p>');
        redraw({ tap: true }); scene.querySelectorAll('[data-tap]').forEach((t) => t.onclick = () => done(+t.dataset.tap));
      });
      kept.door = g;
      s.answer({ concept: 'measurement.y5.units', correct: g === 1, question: 'A boat is 240 cm wide. Which gap will it fit through: 2 m, 2 m 60 cm or 1 m 90 cm?', given: ['2 m', '2 m 60 cm', '1 m 90 cm'][g], expected: '2 m 60 cm', slip: g === 1 ? undefined : 'did not change metres to centimetres' });
      s.art('rocks', { ...base, at: g, mood: g === 1 ? 'happy' : 'oops', pilotMood: g === 1 ? 'happy' : 'oops' });
      if (g === 1) await s.page('Two metres sixty is 260 centimetres. The Nearly slips through with ten to spare on each side.', ['sprocket', 'Not a scratch! I have never said that before.'], 'As you pass, one of the rocks twitches. You decide not to mention it.');
      else {
        await s.page('CRUNCH. The Nearly goes in as far as her middle and stops, like a cork in a bottle.', ['sprocket', `That gap is ${g === 0 ? 200 : 190} centimetres. A metre is 100, so 240 needs more than two of them. The middle one is 260.`]);
        s.art('rocks', { ...base, at: 1, mood: 'oops' });
        await s.page('You wriggle out backwards and go through the middle gap. There is a long stripe of red paint on the white rock.', 'The rock twitches. You decide not to mention it.');
      }
    } else {
      s.art('cliff', { ...base, n: 1 });
      await s.page('A green cliff rises out of the sea. The wind keeps sucking the balloon towards it, then puffing it away again.', ['quillan', 'My map says there is a cave three quarters of the way up. It’s behind that fog somewhere. We can hide from the wind in there.']);
      const n = await s.puzzle(async (k) => k.done(await STORY.stepper(k, { text: [['quillan', 'There are eight ledges from the bottom to the top. Tell me when to stop.']], ask: 'Take the balloon three quarters of the way up.', value: 1, step: 1, min: 0, max: 8, fmt: (v) => v === 1 ? '1 ledge' : `${v} ledges`, ok: 'Go in', art: (v) => ({ n: v }) })));
      kept.door = n;
      s.answer({ concept: 'number.y4.fractions', correct: n === 6, question: 'A cliff has 8 ledges from bottom to top. Which ledge is three quarters of the way up?', given: `ledge ${n}`, expected: 'ledge 6', slip: n === 3 ? 'counted 3 ledges instead of 3 quarters' : n === 4 ? 'went halfway' : undefined });
      const how = ['quillan', 'Eight ledges make four quarters, so each quarter is two ledges. Three quarters is two, four, SIX.'];
      if (n === 6) { s.art('cliff', { ...base, n: 6, cave: true, mood: 'happy', pilotMood: 'happy' }); await s.page('You drift through the fog and straight into a cave. It is dark and warm and a little bit damp.', ['quillan', 'I was right! I was RIGHT! Write down the date!'], 'The wind blows in. The wind blows out. Somewhere behind you, the whole cave sniffs.'); }
      else { s.art('cliff', { ...base, n, cave: true, mood: 'oops', pilotMood: 'oops' }); await s.page(n < 6 ? 'BOFF. The balloon bounces off solid green cliff. It is softer than a cliff ought to be.' : 'You sail in over the cave and get a tree in the face.', how); s.art('cliff', { ...base, n: 6, cave: true }); await s.page('Up at ledge six there is the cave, dark and warm and a little bit damp.', 'The wind blows in. The wind blows out. Somewhere behind you, the whole cave sniffs.'); }
    }

    /* ---------- Wick ---------- */
    s.art('hill', { ...base, wick: 'oops', mood: 'oops' });
    await s.page('You climb to the lighthouse. Someone jumps out from behind it, pointing a broom at you.', ['wick', 'Stop! What comes after nine?'], s.hatched ? `${D} looks at the broom, then sits on the end of it.` : null);
    const said = c.blinks === 12 ? 'Twelve! You’re TWELVE! That was you!' : `You’re ${c.blinks}! You said ${c.blinks}, and THEN you said twelve. I laughed so hard I fell off my stool.`;
    s.art('hill', { ...base, wick: 'happy', mood: 'happy' });
    await s.page(['toggle', 'Is it… twelve?'], ['wick', said], ['wick', 'I’ve blinked three, six, nine every night for two years. Nobody ever answered. I’m Wick. I look after the lamp. I’m supposed to look fierce, but I’ve never had anybody to practise on.']);
    s.art('hill', { ...base, wick: 'calm' });
    await s.page(['wick', 'There are three rules here. No stamping. No digging. No loud noises.'], has('bell') && 'Toggle quietly sits down on the ship’s bell.', ['toggle', 'What happens if you stamp?'], ['wick', 'I don’t know. The last keeper just wrote DON’T, and underlined it so hard the pencil broke.']);
    kept.tour = await s.choose([['wick', 'Do you want to see round? I’ve been dying to show somebody round.']], [['lamp', 'See the green lamp'], ['pond', 'Look at the round pond']]);
    if (kept.tour === 'lamp') {
      s.art('lamp', { ...base, litres: 4, wick: 'calm' });
      await s.page('The lamp is as tall as you are, and it hums. The oil tank beside it is almost empty.', ['wick', 'That’s the last of it. When it runs out, nobody will ever know we’re here.'], has('oil') ? [pilot, 'Well, we did bring 40 kilograms of lamp oil.'] : ['toggle', 'We should have brought oil. Why didn’t we bring oil?']);
      if (has('oil')) { kept.oil = true; s.art('lamp', { ...base, litres: 4, wick: 'happy', mood: 'happy' }); await s.page('Wick does not say anything for a moment, then hugs the oil can. Then hugs Toggle, by mistake, and gets a scorched ear.'); }
      else await s.page(['wick', 'I’ll manage. I always turn it down low at teatime.'], 'You look at the tank again. It does not look like a tank that will manage.');
    } else {
      s.art('hill', { ...base, wick: 'calm', pond: 'ring' });
      await s.page('It is perfectly round and very green. No wind touches it.', 'Toggle picks up a pebble. It skips once, twice, three times.', 'All around you, every tree on the island creaks, as if the hill had flinched.');
      s.art('hill', { ...base, wick: 'oops', mood: 'oops' });
      await s.page(['wick', 'New rule. No skipping stones.'], ['toggle', 'Agreed.']);
    }

    /* ---------- supper ---------- */
    const buns = has('buns'), kids = s.hatched ? 5 : 4, total = kids * 6, food = buns ? 'buns' : 'seaweed biscuits';
    s.art('hill', { ...base, wick: 'happy', plates: { n: kids, each: 0, bun: buns } });
    await s.page(buns ? `Wick has eaten nothing but seaweed biscuits for two years. Toggle opens the box of buns, and Wick has to sit down.` : 'Wick brings out a tin. It says FOR VISITORS on the lid. It has never been opened.', `There are ${total} ${food}. There is you, Toggle, ${PILOT}${s.hatched ? `, ${D}` : ''} and Wick, so that is ${kids} plates.`, s.egg ? `${D} is an egg and says no thank you.` : null);
    const each = await s.puzzle(async (k) => k.done(await STORY.stepper(k, { text: [`${total} ${food}, ${kids} plates. Everybody is watching to see that it is fair.`], ask: `How many go on each plate?`, value: 1, step: 1, min: 1, max: 12, fmt: (v) => `${v} each`, ok: 'Hand them round', art: (v) => ({ plates: { n: kids, each: v, bun: buns } }) })));
    kept.share = each;
    s.answer({ concept: 'number.y4.divide', correct: each === 6, question: `${total} ${food} are shared equally between ${kids}. How many does each one get?`, given: String(each), expected: '6' });
    s.art('hill', { ...base, wick: each > 6 ? 'oops' : 'happy', mood: 'happy', plates: { n: kids, each: 6, bun: buns } });
    if (each === 6) await s.page('Six each, and an empty box. Nobody can complain, although Toggle has a quick look to check.');
    else if (each < 6) await s.page(`${each} each. That leaves ${total - each * kids} in the box.`, ['toggle', 'I’ll look after those.'], `Everybody shouts. You go round again until the box is empty. It comes to six each, because ${kids} sixes are ${total}.`);
    else await s.page(`You go round handing out ${each} at a time. ${Math.floor(total / each) === 1 ? 'There is enough for one plate' : `There is enough for ${Math.floor(total / each)} plates`}, and then there is trouble. Wick’s plate is empty.`, ['wick', 'It’s fine. I’m used to it.'], `It is not fine. You tip them all back and start again. Six each, because ${kids} sixes are ${total}.`);
    await s.page('It is a good supper.', ['wick', 'The old keeper left when I was small. Said, “Back by Tuesday.” I kept Tuesdays free for ages.'], 'Nobody knows what to say to that, so Toggle leans on Wick a bit, and that seems to help.');

    /* ---------- the hum ---------- */
    s.art('hill', { ...base, wick: 'oops', mood: 'oops', night: '#081220' });
    await s.page('Then the ground begins to hum. You feel it in your teeth.', ['wick', 'It does this every night now. It gets longer. On Monday it was 5 seconds. On Tuesday, 10. Then 20. Last night it was 40.'], ['toggle', 'And tonight?']);
    const hum = await s.puzzle(async (k) => k.done(await STORY.numpad(k, { text: [['wick', '5 seconds, 10, 20, 40. I don’t like where this is going.']], ask: 'How many seconds will it hum for tonight?', unit: ' s', ok: 'Start counting' })));
    kept.hum = hum;
    s.answer({ concept: 'algebra.y4.patterns', correct: hum === 80, question: 'The hum lasts 5, 10, 20, then 40 seconds. How long comes next?', given: `${hum} seconds`, expected: '80 seconds', slip: hum === 60 ? 'added the last jump again instead of doubling' : hum === 50 || hum === 45 ? 'added a fixed amount instead of doubling' : undefined });
    s.art('hill', { ...base, wick: 'oops', mood: 'oops', lean: hum === 80 ? 0 : 6, night: '#081220' });
    if (hum === 80) await s.page('You all count out loud. Seventy-eight. Seventy-nine. Eighty.', 'It stops dead.', ['wick', 'You KNEW.'], 'Everything doubles. Tomorrow it would be 160. Nobody wants to be here for 160.');
    else await s.page(hum < 80 ? `You all count out loud. ${hum}. It does not stop. It goes on and on, all the way to 80.` : 'You all count out loud. At 80 it stops dead, long before you expected it to.', ['wick', '5, 10, 20, 40, 80. It doubles. It doubles every single night.'], 'Nobody wants to be here for tomorrow.');

    /* ---------- waking it ---------- */
    const item = c.secret === 'page' ? 'page' : 'whistle';
    await s.page('The warm wind has stopped too. In, out, in, out, all evening. Now there is nothing.', ['toggle', 'It feels like when you’re pretending to be asleep, and somebody comes in to check.'], s.egg ? `${D} rocks from side to side in the blanket.` : null);
    kept.wake = await s.choose([['wick', 'I think it’s waiting for something. What do we do?']], [[item, item === 'page' ? 'Show Wick the page from the logbook' : 'Blow Ottoline’s silent whistle'], ['knock', 'Knock on the ground, politely']]);
    if (kept.wake === 'whistle') { s.art('hill', { ...base, wick: 'oops', mood: 'oops', lean: -14, night: '#081220' }); await s.page('You are standing somewhere you should not be, so you blow it.', 'It makes no sound at all.', 'Every tree on the island turns round to look at you.'); }
    else if (kept.wake === 'page') { s.art('page'); await s.page('You unfold the page. Two lighthouses, with something scribbled out between them.', ['wick', 'That’s mine! That’s this one! But what’s under the scribble?'], 'Wick holds it up to the green lamp. The light shines through the paper, and you can see what somebody tried to hide. It has a tail.'); }
    else { s.art('hill', { ...base, wick: 'oops', mood: 'oops', lean: -5, night: '#081220' }); await s.page('Knock. Knock. Knock.', ['wick', 'That is VERY nearly stamping.'], 'From a long way down, something knocks back.'); }
    s.art('hill', { ...base, wick: 'oops', mood: 'oops', pilotMood: 'oops', pond: 'ring', night: '#081220' });
    await s.page([pilot, boat ? 'White rocks, all curved, all the same. Rocks that twitch. Wind that goes in and out.' : 'A cliff that’s soft. A cave that sniffs. Wind that goes in and out.'], ['toggle', 'Don’t say it.'], [pilot, 'I don’t think we’re standing ON an island.'], 'Behind you there is a wet, slow, heavy sound. You turn round.');
    s.art('eye', { ...base, open: 1 });
    await s.page('The pond is looking at you.');
    return kept;
  }
});
