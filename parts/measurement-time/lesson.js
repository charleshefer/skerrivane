// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "The Boat Leaves at 14:20",
 "hosts": [
  "sprocket",
  "fennimore",
  "dot"
 ],
 "story": {},
 "examples": [
  {
   "t": "Jump to the next hour",
   "ask": "How long is it from 2:53 pm to 3:28 pm?",
   "steps": [
    "Don’t subtract it like an ordinary number. An hour has 60 minutes, not 100.",
    "Jump from 2:53 to 3:00. That is 7 minutes.",
    "Jump from 3:00 to 3:28. That is 28 minutes.",
    "7 + 28 = 35 minutes."
   ],
   "say": "Hop to the hour, then hop again.",
   "fig": "<svg viewBox=\"0 0 480 116\" style=\"max-width:480px\" role=\"img\" aria-label=\"A line with jumps from 2:53 to 3:00 and from 3:00 to 3:28\"><path d=\"M20 78H460\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M40.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"40\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">2:53</text><path d=\"M240.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"240\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">3:00</text><path d=\"M440.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"440\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">3:28</text><path d=\"M44.0 68Q140.0 22 236.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"140\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >7 min</text><path d=\"M244.0 68Q340.0 22 436.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"340\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >28 min</text></svg>"
  },
  {
   "t": "24-hour time and changing units",
   "ask": "What is 14:20 on an ordinary clock?",
   "steps": [
    "24-hour time keeps counting after 12. For 13:00 or later, take away 12 hours: 14 − 12 = 2, so 14:20 is 2:20 pm.",
    "There are 60 seconds in a minute and 60 minutes in an hour.",
    "So 3 minutes 15 seconds is 3 × 60 + 15 = 195 seconds.",
    "In a timetable, read down one column. Each column is one boat."
   ],
   "say": "Fourteen o’clock. I’d like a clock that big.",
   "fig": "<svg viewBox=\"0 0 170 170\" style=\"max-width:170px\" role=\"img\" aria-label=\"A clock showing twenty past two\"><circle cx=\"85.0\" cy=\"85.0\" r=\"79.0\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"5\"/><path d=\"M85.0 10.0L85.0 20.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M92.8 10.4L92.3 15.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M100.6 11.6L99.6 16.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M108.2 13.7L106.6 18.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M115.5 16.5L113.5 21.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M122.5 20.0L117.5 28.7\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M129.1 24.3L126.1 28.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M135.2 29.3L131.8 33.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M140.7 34.8L137.0 38.2\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M145.7 40.9L141.6 43.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M150.0 47.5L141.3 52.5\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M153.5 54.5L148.9 56.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M156.3 61.8L151.6 63.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M158.4 69.4L153.5 70.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M159.6 77.2L154.6 77.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M160.0 85.0L150.0 85.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M159.6 92.8L154.6 92.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M158.4 100.6L153.5 99.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M156.3 108.2L151.6 106.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M153.5 115.5L148.9 113.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M150.0 122.5L141.3 117.5\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M145.7 129.1L141.6 126.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M140.7 135.2L137.0 131.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M135.2 140.7L131.8 137.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M129.1 145.7L126.1 141.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M122.5 150.0L117.5 141.3\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M115.5 153.5L113.5 148.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M108.2 156.3L106.6 151.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M100.6 158.4L99.6 153.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M92.8 159.6L92.3 154.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M85.0 160.0L85.0 150.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M77.2 159.6L77.7 154.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M69.4 158.4L70.4 153.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M61.8 156.3L63.4 151.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M54.5 153.5L56.5 148.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M47.5 150.0L52.5 141.3\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M40.9 145.7L43.9 141.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M34.8 140.7L38.2 137.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M29.3 135.2L33.0 131.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M24.3 129.1L28.4 126.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M20.0 122.5L28.7 117.5\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M16.5 115.5L21.1 113.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M13.7 108.2L18.4 106.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M11.6 100.6L16.5 99.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M10.4 92.8L15.4 92.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M10.0 85.0L20.0 85.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M10.4 77.2L15.4 77.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M11.6 69.4L16.5 70.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M13.7 61.8L18.4 63.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M16.5 54.5L21.1 56.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M20.0 47.5L28.7 52.5\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M24.3 40.9L28.4 43.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M29.3 34.8L33.0 38.2\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M34.8 29.3L38.2 33.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M40.9 24.3L43.9 28.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M47.5 20.0L52.5 28.7\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M54.5 16.5L56.5 21.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M61.8 13.7L63.4 18.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M69.4 11.6L70.4 16.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M77.2 10.4L77.7 15.4\" stroke=\"#14283c\" stroke-width=\"1\"/><text x=\"111.5\" y=\"45.1007\" font-size=\"16\" text-anchor=\"middle\" >1</text><text x=\"130.899\" y=\"64.5\" font-size=\"16\" text-anchor=\"middle\" >2</text><text x=\"138\" y=\"91\" font-size=\"16\" text-anchor=\"middle\" >3</text><text x=\"130.899\" y=\"117.5\" font-size=\"16\" text-anchor=\"middle\" >4</text><text x=\"111.5\" y=\"136.899\" font-size=\"16\" text-anchor=\"middle\" >5</text><text x=\"85\" y=\"144\" font-size=\"16\" text-anchor=\"middle\" >6</text><text x=\"58.5\" y=\"136.899\" font-size=\"16\" text-anchor=\"middle\" >7</text><text x=\"39.1007\" y=\"117.5\" font-size=\"16\" text-anchor=\"middle\" >8</text><text x=\"32\" y=\"91\" font-size=\"16\" text-anchor=\"middle\" >9</text><text x=\"39.1007\" y=\"64.5\" font-size=\"16\" text-anchor=\"middle\" >10</text><text x=\"58.5\" y=\"45.1007\" font-size=\"16\" text-anchor=\"middle\" >11</text><text x=\"85\" y=\"38\" font-size=\"16\" text-anchor=\"middle\" >12</text><path d=\"M85.0 85.0L120.6 72.0\" stroke=\"#14283c\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M85.0 85.0L132.9 112.6\" stroke=\"#d9633b\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"85.0\" cy=\"85.0\" r=\"6\" fill=\"#14283c\"/></svg>"
  }
 ],
 "alt": {
  "t": "Another way: go over, then come back",
  "ask": "How long is it from 2:53 pm to 3:28 pm?",
  "steps": [
   "Add a whole hour first. 2:53 plus 1 hour is 3:53.",
   "That is too far. From 3:28 to 3:53 is 25 minutes.",
   "Take it off: 60 − 25 = 35 minutes. It is the same answer as jumping to the hour."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 480 116\" style=\"max-width:480px\" role=\"img\" aria-label=\"A line from 2:53 to 3:28 to 3:53\"><path d=\"M20 78H460\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M40.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"40\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">2:53</text><path d=\"M240.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"240\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">3:28</text><path d=\"M440.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"440\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">3:53</text><path d=\"M44.0 68Q140.0 22 236.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"140\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >35 min</text><path d=\"M244.0 68Q340.0 22 436.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"340\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >25 min</text></svg>"
 },
 "practice": [
  {
   "k": "cmp",
   "text": "What time is it?",
   "opts": [
    "12 o’clock",
    "6 o’clock",
    "3 o’clock"
   ],
   "ans": 2,
   "hint": "The short hand shows the hour.",
   "sol": [
    "The short hand points to 3 and the long hand to 12, so it is 3 o’clock."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 170 170\" style=\"max-width:170px\" role=\"img\" aria-label=\"A clock face\"><circle cx=\"85.0\" cy=\"85.0\" r=\"79.0\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"5\"/><path d=\"M85.0 10.0L85.0 20.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M92.8 10.4L92.3 15.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M100.6 11.6L99.6 16.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M108.2 13.7L106.6 18.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M115.5 16.5L113.5 21.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M122.5 20.0L117.5 28.7\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M129.1 24.3L126.1 28.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M135.2 29.3L131.8 33.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M140.7 34.8L137.0 38.2\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M145.7 40.9L141.6 43.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M150.0 47.5L141.3 52.5\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M153.5 54.5L148.9 56.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M156.3 61.8L151.6 63.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M158.4 69.4L153.5 70.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M159.6 77.2L154.6 77.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M160.0 85.0L150.0 85.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M159.6 92.8L154.6 92.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M158.4 100.6L153.5 99.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M156.3 108.2L151.6 106.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M153.5 115.5L148.9 113.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M150.0 122.5L141.3 117.5\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M145.7 129.1L141.6 126.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M140.7 135.2L137.0 131.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M135.2 140.7L131.8 137.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M129.1 145.7L126.1 141.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M122.5 150.0L117.5 141.3\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M115.5 153.5L113.5 148.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M108.2 156.3L106.6 151.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M100.6 158.4L99.6 153.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M92.8 159.6L92.3 154.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M85.0 160.0L85.0 150.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M77.2 159.6L77.7 154.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M69.4 158.4L70.4 153.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M61.8 156.3L63.4 151.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M54.5 153.5L56.5 148.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M47.5 150.0L52.5 141.3\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M40.9 145.7L43.9 141.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M34.8 140.7L38.2 137.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M29.3 135.2L33.0 131.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M24.3 129.1L28.4 126.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M20.0 122.5L28.7 117.5\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M16.5 115.5L21.1 113.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M13.7 108.2L18.4 106.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M11.6 100.6L16.5 99.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M10.4 92.8L15.4 92.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M10.0 85.0L20.0 85.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M10.4 77.2L15.4 77.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M11.6 69.4L16.5 70.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M13.7 61.8L18.4 63.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M16.5 54.5L21.1 56.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M20.0 47.5L28.7 52.5\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M24.3 40.9L28.4 43.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M29.3 34.8L33.0 38.2\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M34.8 29.3L38.2 33.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M40.9 24.3L43.9 28.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M47.5 20.0L52.5 28.7\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M54.5 16.5L56.5 21.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M61.8 13.7L63.4 18.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M69.4 11.6L70.4 16.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M77.2 10.4L77.7 15.4\" stroke=\"#14283c\" stroke-width=\"1\"/><text x=\"111.5\" y=\"45.1007\" font-size=\"16\" text-anchor=\"middle\" >1</text><text x=\"130.899\" y=\"64.5\" font-size=\"16\" text-anchor=\"middle\" >2</text><text x=\"138\" y=\"91\" font-size=\"16\" text-anchor=\"middle\" >3</text><text x=\"130.899\" y=\"117.5\" font-size=\"16\" text-anchor=\"middle\" >4</text><text x=\"111.5\" y=\"136.899\" font-size=\"16\" text-anchor=\"middle\" >5</text><text x=\"85\" y=\"144\" font-size=\"16\" text-anchor=\"middle\" >6</text><text x=\"58.5\" y=\"136.899\" font-size=\"16\" text-anchor=\"middle\" >7</text><text x=\"39.1007\" y=\"117.5\" font-size=\"16\" text-anchor=\"middle\" >8</text><text x=\"32\" y=\"91\" font-size=\"16\" text-anchor=\"middle\" >9</text><text x=\"39.1007\" y=\"64.5\" font-size=\"16\" text-anchor=\"middle\" >10</text><text x=\"58.5\" y=\"45.1007\" font-size=\"16\" text-anchor=\"middle\" >11</text><text x=\"85\" y=\"38\" font-size=\"16\" text-anchor=\"middle\" >12</text><path d=\"M85.0 85.0L122.9 85.0\" stroke=\"#14283c\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M85.0 85.0L85.0 29.7\" stroke=\"#d9633b\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"85.0\" cy=\"85.0\" r=\"6\" fill=\"#14283c\"/></svg>",
   "rep": "A clock has the short hand on 3 and the long hand on 12. What time is it?",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "How many minutes is it from 4:00 to 4:20?",
   "ans": 20,
   "hint": "Both times are after 4 o’clock.",
   "sol": [
    "From 0 minutes to 20 minutes is 20 minutes."
   ],
   "unit": "min",
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "How many minutes is it from 10:47 to 11:15?",
   "ans": 28,
   "hint": "How long until 11:00? Then how much more?",
   "sol": [
    "10:47 to 11:00 is 13 minutes. 11:00 to 11:15 is 15 minutes.",
    "13 + 15 = 28 minutes."
   ],
   "fig": "<svg viewBox=\"0 0 480 116\" style=\"max-width:480px\" role=\"img\" aria-label=\"A line with jumps from 10:47 to 11:00 and from 11:00 to 11:15\"><path d=\"M20 78H460\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M40.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"40\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">10:47</text><path d=\"M240.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"240\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">11:00</text><path d=\"M440.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"440\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">11:15</text><path d=\"M44.0 68Q140.0 22 236.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"140\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >?</text><path d=\"M244.0 68Q340.0 22 436.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"340\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >?</text></svg>",
   "unit": "min",
   "why": {
    "68": [
     "An hour has 60 minutes, not 100.",
     "treated an hour as 100 minutes"
    ],
    "32": [
     "Jump to 11:00 first. That is 13 minutes.",
     "subtracted the smaller minutes from the bigger"
    ],
    "15": [
     "That is from 11:00. Add the bit before 11:00 too.",
     "stopped one step early"
    ]
   },
   "id": "p1",
   "concept": "measurement.time"
  },
  {
   "k": "cmp",
   "text": "Which clock shows 16:35?",
   "opts": [
    "<svg viewBox=\"0 0 120 120\" style=\"max-width:120px\" role=\"img\" aria-label=\"A clock face\"><circle cx=\"60.0\" cy=\"60.0\" r=\"54.0\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"5\"/><path d=\"M60.0 10.0L60.0 20.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M65.2 10.3L64.7 15.2\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M70.4 11.1L69.4 16.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M75.5 12.4L73.9 17.2\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M80.3 14.3L78.3 18.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M85.0 16.7L80.0 25.4\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M89.4 19.5L86.5 23.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M93.5 22.8L90.1 26.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M97.2 26.5L93.4 29.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M100.5 30.6L96.4 33.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M103.3 35.0L94.6 40.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M105.7 39.7L101.1 41.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M107.6 44.5L102.8 46.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M108.9 49.6L104.0 50.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M109.7 54.8L104.8 55.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M110.0 60.0L100.0 60.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M109.7 65.2L104.8 64.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M108.9 70.4L104.0 69.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M107.6 75.5L102.8 73.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M105.7 80.3L101.1 78.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M103.3 85.0L94.6 80.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M100.5 89.4L96.4 86.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M97.2 93.5L93.4 90.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M93.5 97.2L90.1 93.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M89.4 100.5L86.5 96.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M85.0 103.3L80.0 94.6\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M80.3 105.7L78.3 101.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M75.5 107.6L73.9 102.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M70.4 108.9L69.4 104.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M65.2 109.7L64.7 104.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M60.0 110.0L60.0 100.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M54.8 109.7L55.3 104.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M49.6 108.9L50.6 104.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M44.5 107.6L46.1 102.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M39.7 105.7L41.7 101.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M35.0 103.3L40.0 94.6\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M30.6 100.5L33.5 96.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M26.5 97.2L29.9 93.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M22.8 93.5L26.6 90.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M19.5 89.4L23.6 86.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M16.7 85.0L25.4 80.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M14.3 80.3L18.9 78.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M12.4 75.5L17.2 73.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M11.1 70.4L16.0 69.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M10.3 65.2L15.2 64.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M10.0 60.0L20.0 60.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M10.3 54.8L15.2 55.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M11.1 49.6L16.0 50.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M12.4 44.5L17.2 46.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M14.3 39.7L18.9 41.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M16.7 35.0L25.4 40.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M19.5 30.6L23.6 33.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M22.8 26.5L26.6 29.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M26.5 22.8L29.9 26.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M30.6 19.5L33.5 23.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M35.0 16.7L40.0 25.4\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M39.7 14.3L41.7 18.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M44.5 12.4L46.1 17.2\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M49.6 11.1L50.6 16.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M54.8 10.3L55.3 15.2\" stroke=\"#14283c\" stroke-width=\"1\"/><text x=\"88\" y=\"66\" font-size=\"16\" text-anchor=\"middle\" >3</text><text x=\"60\" y=\"94\" font-size=\"16\" text-anchor=\"middle\" >6</text><text x=\"32\" y=\"66\" font-size=\"16\" text-anchor=\"middle\" >9</text><text x=\"60\" y=\"38\" font-size=\"16\" text-anchor=\"middle\" >12</text><path d=\"M60.0 60.0L52.2 84.7\" stroke=\"#14283c\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M60.0 60.0L41.1 92.7\" stroke=\"#d9633b\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"60.0\" cy=\"60.0\" r=\"6\" fill=\"#14283c\"/></svg>",
    "<svg viewBox=\"0 0 120 120\" style=\"max-width:120px\" role=\"img\" aria-label=\"A clock face\"><circle cx=\"60.0\" cy=\"60.0\" r=\"54.0\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"5\"/><path d=\"M60.0 10.0L60.0 20.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M65.2 10.3L64.7 15.2\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M70.4 11.1L69.4 16.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M75.5 12.4L73.9 17.2\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M80.3 14.3L78.3 18.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M85.0 16.7L80.0 25.4\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M89.4 19.5L86.5 23.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M93.5 22.8L90.1 26.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M97.2 26.5L93.4 29.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M100.5 30.6L96.4 33.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M103.3 35.0L94.6 40.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M105.7 39.7L101.1 41.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M107.6 44.5L102.8 46.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M108.9 49.6L104.0 50.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M109.7 54.8L104.8 55.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M110.0 60.0L100.0 60.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M109.7 65.2L104.8 64.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M108.9 70.4L104.0 69.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M107.6 75.5L102.8 73.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M105.7 80.3L101.1 78.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M103.3 85.0L94.6 80.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M100.5 89.4L96.4 86.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M97.2 93.5L93.4 90.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M93.5 97.2L90.1 93.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M89.4 100.5L86.5 96.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M85.0 103.3L80.0 94.6\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M80.3 105.7L78.3 101.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M75.5 107.6L73.9 102.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M70.4 108.9L69.4 104.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M65.2 109.7L64.7 104.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M60.0 110.0L60.0 100.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M54.8 109.7L55.3 104.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M49.6 108.9L50.6 104.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M44.5 107.6L46.1 102.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M39.7 105.7L41.7 101.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M35.0 103.3L40.0 94.6\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M30.6 100.5L33.5 96.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M26.5 97.2L29.9 93.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M22.8 93.5L26.6 90.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M19.5 89.4L23.6 86.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M16.7 85.0L25.4 80.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M14.3 80.3L18.9 78.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M12.4 75.5L17.2 73.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M11.1 70.4L16.0 69.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M10.3 65.2L15.2 64.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M10.0 60.0L20.0 60.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M10.3 54.8L15.2 55.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M11.1 49.6L16.0 50.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M12.4 44.5L17.2 46.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M14.3 39.7L18.9 41.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M16.7 35.0L25.4 40.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M19.5 30.6L23.6 33.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M22.8 26.5L26.6 29.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M26.5 22.8L29.9 26.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M30.6 19.5L33.5 23.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M35.0 16.7L40.0 25.4\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M39.7 14.3L41.7 18.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M44.5 12.4L46.1 17.2\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M49.6 11.1L50.6 16.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M54.8 10.3L55.3 15.2\" stroke=\"#14283c\" stroke-width=\"1\"/><text x=\"88\" y=\"66\" font-size=\"16\" text-anchor=\"middle\" >3</text><text x=\"60\" y=\"94\" font-size=\"16\" text-anchor=\"middle\" >6</text><text x=\"32\" y=\"66\" font-size=\"16\" text-anchor=\"middle\" >9</text><text x=\"60\" y=\"38\" font-size=\"16\" text-anchor=\"middle\" >12</text><path d=\"M60.0 60.0L77.5 79.1\" stroke=\"#14283c\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M60.0 60.0L41.1 92.7\" stroke=\"#d9633b\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"60.0\" cy=\"60.0\" r=\"6\" fill=\"#14283c\"/></svg>",
    "<svg viewBox=\"0 0 120 120\" style=\"max-width:120px\" role=\"img\" aria-label=\"A clock face\"><circle cx=\"60.0\" cy=\"60.0\" r=\"54.0\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"5\"/><path d=\"M60.0 10.0L60.0 20.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M65.2 10.3L64.7 15.2\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M70.4 11.1L69.4 16.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M75.5 12.4L73.9 17.2\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M80.3 14.3L78.3 18.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M85.0 16.7L80.0 25.4\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M89.4 19.5L86.5 23.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M93.5 22.8L90.1 26.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M97.2 26.5L93.4 29.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M100.5 30.6L96.4 33.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M103.3 35.0L94.6 40.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M105.7 39.7L101.1 41.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M107.6 44.5L102.8 46.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M108.9 49.6L104.0 50.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M109.7 54.8L104.8 55.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M110.0 60.0L100.0 60.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M109.7 65.2L104.8 64.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M108.9 70.4L104.0 69.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M107.6 75.5L102.8 73.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M105.7 80.3L101.1 78.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M103.3 85.0L94.6 80.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M100.5 89.4L96.4 86.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M97.2 93.5L93.4 90.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M93.5 97.2L90.1 93.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M89.4 100.5L86.5 96.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M85.0 103.3L80.0 94.6\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M80.3 105.7L78.3 101.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M75.5 107.6L73.9 102.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M70.4 108.9L69.4 104.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M65.2 109.7L64.7 104.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M60.0 110.0L60.0 100.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M54.8 109.7L55.3 104.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M49.6 108.9L50.6 104.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M44.5 107.6L46.1 102.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M39.7 105.7L41.7 101.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M35.0 103.3L40.0 94.6\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M30.6 100.5L33.5 96.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M26.5 97.2L29.9 93.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M22.8 93.5L26.6 90.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M19.5 89.4L23.6 86.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M16.7 85.0L25.4 80.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M14.3 80.3L18.9 78.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M12.4 75.5L17.2 73.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M11.1 70.4L16.0 69.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M10.3 65.2L15.2 64.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M10.0 60.0L20.0 60.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M10.3 54.8L15.2 55.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M11.1 49.6L16.0 50.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M12.4 44.5L17.2 46.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M14.3 39.7L18.9 41.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M16.7 35.0L25.4 40.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M19.5 30.6L23.6 33.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M22.8 26.5L26.6 29.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M26.5 22.8L29.9 26.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M30.6 19.5L33.5 23.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M35.0 16.7L40.0 25.4\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M39.7 14.3L41.7 18.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M44.5 12.4L46.1 17.2\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M49.6 11.1L50.6 16.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M54.8 10.3L55.3 15.2\" stroke=\"#14283c\" stroke-width=\"1\"/><text x=\"88\" y=\"66\" font-size=\"16\" text-anchor=\"middle\" >3</text><text x=\"60\" y=\"94\" font-size=\"16\" text-anchor=\"middle\" >6</text><text x=\"32\" y=\"66\" font-size=\"16\" text-anchor=\"middle\" >9</text><text x=\"60\" y=\"38\" font-size=\"16\" text-anchor=\"middle\" >12</text><path d=\"M60.0 60.0L43.3 79.9\" stroke=\"#14283c\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M60.0 60.0L92.7 78.9\" stroke=\"#d9633b\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"60.0\" cy=\"60.0\" r=\"6\" fill=\"#14283c\"/></svg>"
   ],
   "ans": 1,
   "hint": "Take away 12 from the hours first.",
   "sol": [
    "16 − 12 = 4, so 16:35 is 4:35 pm.",
    "The short hand is past 4 and the long hand points to 7."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "names": [
    "a clock showing 6:35",
    "a clock showing 4:35",
    "a clock showing 7:20"
   ],
   "rep": "Which clock shows 16:35?",
   "why": {
    "0": [
     "16 − 12 = 4, so it is after 4 o’clock.",
     "took 10 away instead of 12"
    ],
    "2": [
     "The long hand shows the minutes. It should point to the 7.",
     "mixed up the hour and minute hands"
    ]
   },
   "id": "p2",
   "concept": "measurement.time"
  },
  {
   "k": "pair",
   "text": "The market opens at 9:30 am and shuts at 2:15 pm. How long is it open?",
   "ans": [
    4,
    45
   ],
   "lab": [
    "hours",
    "minutes"
   ],
   "hint": "Jump to 2:00 pm in hours and half hours first.",
   "sol": [
    "9:30 am to 1:30 pm is 4 hours. 1:30 pm to 2:15 pm is 45 minutes."
   ],
   "why": {
    "5,45": [
     "9:30 plus 5 hours is 2:30, which is too late.",
     "counted an hour too many"
    ],
    "5,15": [
     "That goes past 2:15. Count on from 9:30 again.",
     "subtracted the smaller minutes from the bigger"
    ]
   },
   "id": "p3",
   "concept": "measurement.time"
  },
  {
   "k": "cmp",
   "text": "A film starts at 18:50 and runs for 95 minutes. When does it end?",
   "opts": [
    "19:45",
    "19:85",
    "20:15",
    "20:25"
   ],
   "ans": 3,
   "hint": "How many hours and minutes is 95 minutes?",
   "sol": [
    "95 minutes is 1 hour 35 minutes.",
    "18:50 to 19:50 is 1 hour. 19:50 to 20:25 is 35 minutes."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "That adds 55 minutes. 95 minutes is 1 hour and 35 minutes.",
     "changed minutes to hours wrongly"
    ],
    "1": [
     "A clock never shows 85 minutes. 60 minutes make a new hour.",
     "treated an hour as 100 minutes"
    ],
    "2": [
     "Close. 18:50 plus 1 hour is 19:50. Then add 35 minutes."
    ]
   },
   "id": "p4",
   "concept": "measurement.time"
  },
  {
   "k": "num",
   "text": "How many seconds are in 4 minutes 20 seconds?",
   "ans": 260,
   "hint": "Each minute is 60 seconds.",
   "sol": [
    "4 × 60 = 240, and 240 + 20 = 260 seconds."
   ],
   "unit": "seconds",
   "why": {
    "420": [
     "A minute has 60 seconds, not 100.",
     "treated a minute as 100 seconds"
    ],
    "240": [
     "Now add the extra 20 seconds.",
     "stopped one step early"
    ]
   },
   "id": "p5",
   "concept": "measurement.time"
  },
  {
   "k": "num",
   "text": "How many minutes are in 2 and a quarter hours?",
   "ans": 135,
   "hint": "How many minutes are in a quarter of an hour?",
   "sol": [
    "2 hours is 120 minutes. A quarter of an hour is 15 minutes.",
    "120 + 15 = 135 minutes."
   ],
   "unit": "min",
   "why": {
    "225": [
     "An hour has 60 minutes, not 100.",
     "treated an hour as 100 minutes"
    ],
    "145": [
     "A quarter of 60 is 15, not 25.",
     "used 25 minutes for a quarter of an hour"
    ]
   },
   "id": "p6",
   "concept": "measurement.time"
  },
  {
   "k": "num",
   "text": "How long does Boat 2 take from Lantern Quay to Highcorner?",
   "ans": 75,
   "hint": "Look only at the Boat 2 column.",
   "sol": [
    "Boat 2 leaves at 10:15 and arrives at 11:30.",
    "10:15 to 11:15 is 60 minutes, and 15 more makes 75 minutes."
   ],
   "fig": "<table class=\"dt\"><tr><th>Stop</th><th>Boat 1</th><th>Boat 2</th><th>Boat 3</th></tr><tr><td>Lantern Quay</td><td>8:40</td><td>10:15</td><td>13:05</td></tr><tr><td>Maybe Rock</td><td>9:12</td><td>10:47</td><td>13:37</td></tr><tr><td>Highcorner</td><td>9:55</td><td>11:30</td><td>14:20</td></tr></table>",
   "unit": "min",
   "rep": "Boat 2 leaves Lantern Quay at 10:15 and reaches Highcorner at 11:30. How long does it take?",
   "why": {
    "115": [
     "An hour has 60 minutes, not 100.",
     "treated an hour as 100 minutes"
    ],
    "32": [
     "That is only as far as Maybe Rock.",
     "read the wrong row of the timetable"
    ],
    "43": [
     "That is only from Maybe Rock.",
     "read the wrong row of the timetable"
    ]
   },
   "id": "p7",
   "concept": "measurement.time"
  },
  {
   "k": "cmp",
   "text": "You need to be at Highcorner by 2 pm. What is the latest boat you can catch?",
   "opts": [
    "Boat 1",
    "Boat 2",
    "Boat 3"
   ],
   "ans": 1,
   "hint": "2 pm is 14:00. Look along the Highcorner row.",
   "sol": [
    "The boats reach Highcorner at 9:55, 11:30 and 14:20. 2 pm is 14:00, so Boat 3 is too late.",
    "Boat 2 is the latest that works."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<table class=\"dt\"><tr><th>Stop</th><th>Boat 1</th><th>Boat 2</th><th>Boat 3</th></tr><tr><td>Lantern Quay</td><td>8:40</td><td>10:15</td><td>13:05</td></tr><tr><td>Maybe Rock</td><td>9:12</td><td>10:47</td><td>13:37</td></tr><tr><td>Highcorner</td><td>9:55</td><td>11:30</td><td>14:20</td></tr></table>",
   "rep": "Boats reach Highcorner at 9:55, 11:30 and 14:20. Which is the latest that arrives by 2 pm?",
   "why": {
    "0": [
     "That gets you there on time, but a later one would too.",
     "did not check for a later time"
    ],
    "2": [
     "14:20 is 2:20 pm. That is too late.",
     "read 24-hour time wrongly"
    ]
   },
   "id": "p8",
   "concept": "measurement.time"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "How many minutes is it from 1:38 pm to 2:24 pm?",
   "ans": 46,
   "hint": "",
   "sol": [
    "1:38 to 2:00 is 22 minutes. 2:00 to 2:24 is 24 minutes.",
    "22 + 24 = 46 minutes."
   ],
   "unit": "min",
   "why": {
    "86": [
     "An hour has 60 minutes, not 100.",
     "treated an hour as 100 minutes"
    ],
    "14": [
     "Jump to 2:00 first.",
     "subtracted the smaller minutes from the bigger"
    ]
   },
   "skill": "Time across an hour",
   "id": "c1",
   "concept": "measurement.time"
  },
  {
   "k": "pair",
   "text": "A boat leaves at 11:20 and arrives at 15:05. How long does it take?",
   "ans": [
    3,
    45
   ],
   "lab": [
    "hours",
    "minutes"
   ],
   "hint": "",
   "sol": [
    "11:20 to 14:20 is 3 hours. 14:20 to 15:05 is 45 minutes."
   ],
   "why": {
    "4,45": [
     "11:20 plus 4 hours is 15:20, which is too late.",
     "counted an hour too many"
    ],
    "4,15": [
     "Count on from 11:20 again.",
     "subtracted the smaller minutes from the bigger"
    ]
   },
   "skill": "24-hour time",
   "id": "c2",
   "concept": "measurement.time"
  },
  {
   "k": "num",
   "text": "How long does Boat 3 take from Maybe Rock to Highcorner?",
   "ans": 43,
   "hint": "",
   "sol": [
    "Boat 3 leaves Maybe Rock at 13:37 and arrives at 14:20.",
    "13:37 to 14:00 is 23 minutes, and 20 more makes 43 minutes."
   ],
   "fig": "<table class=\"dt\"><tr><th>Stop</th><th>Boat 1</th><th>Boat 2</th><th>Boat 3</th></tr><tr><td>Lantern Quay</td><td>8:40</td><td>10:15</td><td>13:05</td></tr><tr><td>Maybe Rock</td><td>9:12</td><td>10:47</td><td>13:37</td></tr><tr><td>Highcorner</td><td>9:55</td><td>11:30</td><td>14:20</td></tr></table>",
   "unit": "min",
   "rep": "Boat 3 leaves Maybe Rock at 13:37 and reaches Highcorner at 14:20. How long does it take?",
   "why": {
    "83": [
     "An hour has 60 minutes, not 100.",
     "treated an hour as 100 minutes"
    ],
    "75": [
     "That is from Lantern Quay. Start at Maybe Rock.",
     "read the wrong row of the timetable"
    ]
   },
   "skill": "Reading a timetable",
   "id": "c3",
   "concept": "measurement.time"
  }
 ],
 "stretch": [],
 "chapters": [
  {
   "t": "Warm up",
   "steps": [
    "u1",
    "u2"
   ]
  },
  {
   "t": "How long?",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3",
    "p4"
   ]
  },
  {
   "t": "Units and timetables",
   "steps": [
    "e1",
    "p5",
    "p6",
    "p7",
    "p8"
   ]
  },
  {
   "t": "Quick check",
   "steps": [
    "check",
    "c1",
    "c2",
    "c3",
    "result"
   ]
  }
 ]
};
