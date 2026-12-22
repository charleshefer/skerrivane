/* Story chapters. `at` is the share of lanterns lit that opens the chapter. Lines: [who, mood, text]. {name} is the player. */
window.CHAPTERS = [
  { at: 0, title: 'The dim lamp', lines: [
    ['ottoline', 'calm', 'Ah. You came. I am Keeper Ottoline, and this is the Long Lamp. It used to be a good deal longer. The light, I mean.'],
    ['ottoline', 'calm', 'A fog has settled on our six islands. We call it the Muddle. Wherever it sits, the sums stop working.'],
    ['toggle', 'oops', 'Yesterday I cut a loaf into quarters and got five of them. FIVE. I ate the extra one, but still.'],
    ['ottoline', 'calm', 'Every island has lanterns. Each one is lit by somebody understanding something properly. Not guessing. Understanding.'],
    ['toggle', 'happy', 'So we need a Lamplighter, and that is you, {name}! I am coming too. I cannot breathe fire yet, but I do a very good hiccup.'],
    ['ottoline', 'sleepy', 'Begin with a quick lantern inspection, so we know which ones are out. There is no hurry, and nobody is... keeping... mmf.']] },
  { at: .05, title: 'The boat that nearly floats', lines: [
    ['sprocket', 'happy', 'Lamplighter! The fog has pulled back from the harbour. I can see my boat again.'],
    ['toggle', 'oops', 'Captain, is it meant to be under the water?'],
    ['sprocket', 'calm', 'It is resting. I measured the hull in centimetres and cut it in millimetres. She is very detailed.'],
    ['toggle', 'happy', 'Look, there is something written in the wet sand. Rows of little marks. Somebody has been counting.'],
    ['sprocket', 'oops', 'Not me. I lose track at nine.']] },
  { at: .2, title: 'The map with a hole in it', lines: [
    ['quillan', 'oops', 'Oh good, a face I know. Is this Highcorner? I live at Highcorner. I have been looking for it since Tuesday.'],
    ['toggle', 'happy', 'You are standing on your own roof.'],
    ['quillan', 'calm', 'Then my map is right after all! Except here. Every time I draw the islands, the fog leaves one blank patch, always the same shape.'],
    ['toggle', 'oops', 'That shape has ears.'],
    ['quillan', 'oops', 'Maps do not have ears. I checked.']] },
  { at: .45, title: 'One short', lines: [
    ['marguerite', 'calm', 'I wove the great roll of Skerrivane, a knot for each dragon on the islands. Count along with me, {name}.'],
    ['marguerite', 'oops', 'The roll says four hundred and twelve. The knots say four hundred and eleven. I have checked it six times.'],
    ['dot', 'happy', 'Two glims says somebody got left out!'],
    ['marguerite', 'calm', 'The roll was last counted the very day the Muddle came in.'],
    ['toggle', 'oops', 'I do not like being left out. If nobody counted me I would make a fuss. A big, foggy sort of fuss.']] },
  { at: .75, title: 'Four hundred and twelve', lines: [
    ['toggle', 'oops', '{name}. Do not turn round quickly. The fog is looking at us.'],
    ['mizzle', 'oops', 'I was only small. I was at the end of the row. They stopped at four hundred and eleven and all went in for tea.'],
    ['toggle', 'calm', 'That is awful. Was it a good tea?'],
    ['mizzle', 'calm', 'I do not know. I was outside. So I made everybody else’s numbers go wrong too. Then I did not know how to stop.'],
    ['ottoline', 'calm', 'It was my count, child. I fell asleep at the last row. The mistake was mine, and I am sorry for it.'],
    ['mizzle', 'happy', 'I am called Mizzle. Could somebody write that down?']] },
  { at: 1, title: 'The Long Lamp', lines: [
    ['ottoline', 'happy', 'Every lantern lit. Would you do the honours, {name}? Four hundred and twelve, and one Lamplighter.'],
    ['mizzle', 'happy', 'I can make the fog go anywhere now. I thought it could go round the edge, so that the beam shows up better.'],
    ['toggle', 'happy', 'I think I feel a... hic... oh! OH! Did you SEE that? That was FIRE!'],
    ['ottoline', 'sleepy', 'Very good. Now, lanterns do need trimming from time to time, so do come... back... mmf.']] }
];
