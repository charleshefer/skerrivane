// One letter per delivery. who: the dragon it is for.
const LETTERS = [
  { who: 'sprocket', to: 'Captain Sprocket', text: 'Dear Captain, I have sunk again. It is quite nice down here. Please bring a bucket. Yours, your boat.' },
  { who: 'ottoline', to: 'Keeper Ottoline', text: 'Dear Keeper, you asked me to remind you about something important. I have forgotten what it was. So have you. Shall we call it even?' },
  { who: 'marguerite', to: 'Marguerite Twine', text: 'Dear Marguerite, you were right. The clouds do go sheep, sheep, teapot, sheep, sheep, teapot. I cannot stop seeing it now.' },
  { who: 'dot', to: 'Dot', text: 'Dear Dot, I bet you one bun that this letter would arrive. You owe me a bun. Send it by the same dragon.' },
  { who: 'fennimore', to: 'Fennimore Gilt', text: 'Dear Mr Gilt, the "antique" teapot I bought from you says MADE TUESDAY on the bottom. Please explain. I am not cross. I am curious.' },
  { who: 'quillan', to: 'Quillan', text: 'Dear Quillan, thank you for the map to your birthday party. We had a lovely evening in a swamp. Where were you?' },
  { who: 'mossback', to: 'The Tallygarden', text: 'Dear gardeners, please stop counting my turnips at night. There are nineteen. There were always nineteen. Thank you.' },
  { who: 'toggle', to: 'Toggle', text: 'Dear Toggle, your order of forty cheese scones is ready. You wrote "for a friend". We believe you.' },
  { who: 'knotter', to: 'Loomhaven', text: 'To the rope weavers: the rope is excellent. It is so excellent that we cannot undo the knot. The goat now lives on the roof.' },
  { who: 'lanternling', to: 'Maybe Rock', text: 'To whoever left a dice under my pillow: I rolled it and got a six. I have never been so awake.' },
  { who: 'tidewright', to: 'Plumbline Quay', text: 'Dear boatbuilders, the new ferry has two fronts and no back. It is very keen to leave, but it cannot decide which way.' },
  { who: 'hearthkin', to: 'Ovenmoor Bakery', text: 'Dear bakers, I ordered one loaf the size of my head. I should have said I am a very large dragon. Please send eleven more.' },
  { who: 'sprocket', to: 'Captain Sprocket', text: 'Captain, I measured the gangplank as you asked. It is one plank long. I hope this helps. Your loyal crew.' },
  { who: 'marguerite', to: 'Marguerite Twine', text: 'Dear Marguerite, my jumper has three sleeves. Before I complain, did you know something I do not?' },
  { who: 'ottoline', to: 'Keeper Ottoline', text: 'Dear Keeper, someone has been leaving tiny wet footprints on the lighthouse stairs. They only go up. Please advise.' },
  { who: 'dot', to: 'Dot', text: 'Dear Dot, I flipped the coin you sent. It landed on its edge and rolled out of the door. I followed it. I live here now.' },
  { who: 'kitefolk', to: 'Highcorner', text: 'To the mapmakers: you have labelled my house "small hill". I was asleep outside it at the time. I am the hill.' },
  { who: 'fennimore', to: 'Fennimore Gilt', text: 'Dear Fennimore, the invisible paint works very well. We have now lost the shed. Please send some visible paint. Hurry.' },
  { who: 'mossback', to: 'The Tallygarden', text: 'My dear pumpkins, I am on holiday but I think of you often. Grow well. Do not listen to the marrows.' },
  { who: 'toggle', to: 'Toggle', text: 'Dear Toggle, thank you for lighting my birthday candles by accident from the next room. It was very impressive. The curtains are fine.' }
];
