// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Eight in the Morning or Eight at Night?",
 "hosts": [
  "sprocket",
  "fennimore",
  "quillan"
 ],
 "story": {},
 "examples": [
  {
   "t": "The 24-hour clock",
   "ask": "What is 3:00 pm on a 24-hour clock?",
   "steps": [
    "A 24-hour clock doesn’t start again at midday. It keeps going: 12, 13, 14…",
    "For pm times after 12, add 12 to the hour: 3 + 12 = 15.",
    "So 3:00 pm is 15:00.",
    "Morning times stay the same: 3:00 am is 03:00."
   ],
   "say": "After twelve comes thirteen. Quite sensible, really.",
   "fig": "<svg viewBox=\"0 0 190 74\" style=\"max-width:150px\" role=\"img\" aria-label=\"A digital clock showing 15:00\"><rect x=\"4\" y=\"4\" width=\"182\" height=\"66\" rx=\"10\" fill=\"#14283c\"/><text x=\"95\" y=\"50\" font-size=\"38\" text-anchor=\"middle\" style=\"fill:#f6b93b\" font-weight=\"700\">15:00</text></svg>"
  },
  {
   "t": "Hop to the hour",
   "ask": "How long is it from 9:40 am to 11:10 am?",
   "steps": [
    "Hop to the next hour: 9:40 to 10:00 is 20 minutes.",
    "10:00 to 11:00 is 1 hour.",
    "11:00 to 11:10 is 10 minutes.",
    "That is 1 hour and 30 minutes."
   ],
   "say": "Small hop, big hop, small hop.",
   "fig": "<svg viewBox=\"0 0 480 116\" style=\"max-width:480px\" role=\"img\" aria-label=\"Hops from 9:40 to 10:00 to 11:00 to 11:10\"><path d=\"M20 78H460\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M40.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"40\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">9:40</text><path d=\"M173.33333333333334 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"173.333\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">10:00</text><path d=\"M306.6666666666667 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"306.667\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">11:00</text><path d=\"M440.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"440\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">11:10</text><path d=\"M44.0 68Q106.66666666666667 22 169.33333333333334 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"106.667\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >20 min</text><path d=\"M177.33333333333334 68Q240.0 22 302.6666666666667 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"240\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >1 h</text><path d=\"M310.6666666666667 68Q373.33333333333337 22 436.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"373.333\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >10 min</text></svg>"
  }
 ],
 "alt": {
  "t": "Another way: use 24-hour time to subtract",
  "ask": "How long is it from 10:00 am to 3:00 pm?",
  "steps": [
   "Write both on a 24-hour clock: 10:00 and 15:00.",
   "Now you can take away: 15 − 10 = 5.",
   "It is 5 hours."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 480 116\" style=\"max-width:480px\" role=\"img\" aria-label=\"Hops from 10:00 to 12:00 to 15:00\"><path d=\"M20 78H460\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M40.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"40\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">10:00</text><path d=\"M240.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"240\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">12:00</text><path d=\"M440.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"440\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">15:00</text><path d=\"M44.0 68Q140.0 22 236.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"140\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >2 h</text><path d=\"M244.0 68Q340.0 22 436.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"340\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >3 h</text></svg>"
 },
 "practice": [
  {
   "k": "cmp",
   "text": "When do you eat breakfast?",
   "opts": [
    "7:00 am",
    "7:00 pm"
   ],
   "ans": 0,
   "hint": "am is morning. pm is after midday.",
   "sol": [
    "7:00 am is in the morning."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "How many minutes is it from 2:00 to 2:30?",
   "ans": 30,
   "hint": "Both are after 2 o’clock.",
   "sol": [
    "30 minutes."
   ],
   "unit": "min",
   "id": "u2",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "The clock says twenty to five. Which digital time is that?",
   "opts": [
    "5:20",
    "4:40",
    "5:40"
   ],
   "ans": 1,
   "hint": "20 minutes before 5:00.",
   "sol": [
    "40 minutes past 4 is 20 minutes to 5."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 170 170\" style=\"max-width:170px\" role=\"img\" aria-label=\"A clock with the short hand before 5 and the long hand on 8\"><circle cx=\"85.0\" cy=\"85.0\" r=\"79.0\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"5\"/><path d=\"M85.0 10.0L85.0 20.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M92.8 10.4L92.3 15.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M100.6 11.6L99.6 16.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M108.2 13.7L106.6 18.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M115.5 16.5L113.5 21.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M122.5 20.0L117.5 28.7\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M129.1 24.3L126.1 28.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M135.2 29.3L131.8 33.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M140.7 34.8L137.0 38.2\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M145.7 40.9L141.6 43.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M150.0 47.5L141.3 52.5\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M153.5 54.5L148.9 56.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M156.3 61.8L151.6 63.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M158.4 69.4L153.5 70.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M159.6 77.2L154.6 77.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M160.0 85.0L150.0 85.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M159.6 92.8L154.6 92.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M158.4 100.6L153.5 99.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M156.3 108.2L151.6 106.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M153.5 115.5L148.9 113.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M150.0 122.5L141.3 117.5\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M145.7 129.1L141.6 126.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M140.7 135.2L137.0 131.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M135.2 140.7L131.8 137.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M129.1 145.7L126.1 141.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M122.5 150.0L117.5 141.3\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M115.5 153.5L113.5 148.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M108.2 156.3L106.6 151.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M100.6 158.4L99.6 153.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M92.8 159.6L92.3 154.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M85.0 160.0L85.0 150.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M77.2 159.6L77.7 154.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M69.4 158.4L70.4 153.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M61.8 156.3L63.4 151.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M54.5 153.5L56.5 148.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M47.5 150.0L52.5 141.3\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M40.9 145.7L43.9 141.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M34.8 140.7L38.2 137.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M29.3 135.2L33.0 131.8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M24.3 129.1L28.4 126.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M20.0 122.5L28.7 117.5\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M16.5 115.5L21.1 113.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M13.7 108.2L18.4 106.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M11.6 100.6L16.5 99.6\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M10.4 92.8L15.4 92.3\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M10.0 85.0L20.0 85.0\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M10.4 77.2L15.4 77.7\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M11.6 69.4L16.5 70.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M13.7 61.8L18.4 63.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M16.5 54.5L21.1 56.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M20.0 47.5L28.7 52.5\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M24.3 40.9L28.4 43.9\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M29.3 34.8L33.0 38.2\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M34.8 29.3L38.2 33.0\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M40.9 24.3L43.9 28.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M47.5 20.0L52.5 28.7\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M54.5 16.5L56.5 21.1\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M61.8 13.7L63.4 18.4\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M69.4 11.6L70.4 16.5\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M77.2 10.4L77.7 15.4\" stroke=\"#14283c\" stroke-width=\"1\"/><text x=\"111.5\" y=\"45.1007\" font-size=\"16\" text-anchor=\"middle\" >1</text><text x=\"130.899\" y=\"64.5\" font-size=\"16\" text-anchor=\"middle\" >2</text><text x=\"138\" y=\"91\" font-size=\"16\" text-anchor=\"middle\" >3</text><text x=\"130.899\" y=\"117.5\" font-size=\"16\" text-anchor=\"middle\" >4</text><text x=\"111.5\" y=\"136.899\" font-size=\"16\" text-anchor=\"middle\" >5</text><text x=\"85\" y=\"144\" font-size=\"16\" text-anchor=\"middle\" >6</text><text x=\"58.5\" y=\"136.899\" font-size=\"16\" text-anchor=\"middle\" >7</text><text x=\"39.1007\" y=\"117.5\" font-size=\"16\" text-anchor=\"middle\" >8</text><text x=\"32\" y=\"91\" font-size=\"16\" text-anchor=\"middle\" >9</text><text x=\"39.1007\" y=\"64.5\" font-size=\"16\" text-anchor=\"middle\" >10</text><text x=\"58.5\" y=\"45.1007\" font-size=\"16\" text-anchor=\"middle\" >11</text><text x=\"85\" y=\"38\" font-size=\"16\" text-anchor=\"middle\" >12</text><path d=\"M85.0 85.0L109.4 114.0\" stroke=\"#14283c\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M85.0 85.0L37.1 112.7\" stroke=\"#d9633b\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"85.0\" cy=\"85.0\" r=\"6\" fill=\"#14283c\"/></svg>",
   "rep": "Which digital time is twenty to five?",
   "why": {
    "0": [
     "“To five” means before 5 o’clock.",
     "mixed up “past” and “to”"
    ],
    "2": [
     "It isn’t 5 yet.",
     "read the hour one too many"
    ]
   },
   "id": "p1",
   "concept": "measurement.y5.time"
  },
  {
   "k": "cmp",
   "text": "What is 6:00 pm on a 24-hour clock?",
   "opts": [
    "16:00",
    "06:00",
    "18:00"
   ],
   "ans": 2,
   "hint": "Add 12 to the hour.",
   "sol": [
    "6 + 12 = 18, so 18:00."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "6 + 12 = 18.",
     "added 10 instead of 12"
    ],
    "1": [
     "That is 6:00 in the morning.",
     "did not change pm to 24-hour time"
    ]
   },
   "id": "p2",
   "concept": "measurement.y5.time"
  },
  {
   "k": "cmp",
   "text": "The clock says 21:30. What time is that?",
   "opts": [
    "9:30 pm",
    "11:30 pm",
    "9:30 am"
   ],
   "ans": 0,
   "hint": "Take 12 off the hour.",
   "sol": [
    "21 − 12 = 9, and it is after midday."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 190 74\" style=\"max-width:150px\" role=\"img\" aria-label=\"A digital clock showing 21:30\"><rect x=\"4\" y=\"4\" width=\"182\" height=\"66\" rx=\"10\" fill=\"#14283c\"/><text x=\"95\" y=\"50\" font-size=\"38\" text-anchor=\"middle\" style=\"fill:#f6b93b\" font-weight=\"700\">21:30</text></svg>",
   "why": {
    "1": [
     "21 − 12 = 9.",
     "took away 10 instead of 12"
    ],
    "2": [
     "21 is after midday.",
     "mixed up am and pm"
    ]
   },
   "id": "p3",
   "concept": "measurement.y5.time"
  },
  {
   "k": "num",
   "text": "How many minutes is it from 3:15 to 3:50?",
   "ans": 35,
   "hint": "Both are after 3 o’clock.",
   "sol": [
    "50 − 15 = 35."
   ],
   "unit": "min",
   "why": {
    "65": [
     "Count from 15 to 50.",
     "added instead of subtracting"
    ]
   },
   "id": "p4",
   "concept": "measurement.y5.time"
  },
  {
   "k": "num",
   "text": "How many minutes is it from 10:45 to 11:20?",
   "ans": 35,
   "hint": "Hop to 11:00 first.",
   "sol": [
    "15 minutes to 11:00, then 20 more: 35."
   ],
   "unit": "min",
   "fig": "<svg viewBox=\"0 0 480 116\" style=\"max-width:480px\" role=\"img\" aria-label=\"Hops from 10:45 to 11:00 to 11:20\"><path d=\"M20 78H460\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M40.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"40\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">10:45</text><path d=\"M240.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"240\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">11:00</text><path d=\"M440.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"440\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">11:20</text><path d=\"M44.0 68Q140.0 22 236.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"140\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >?</text><path d=\"M244.0 68Q340.0 22 436.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"340\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >?</text></svg>",
   "why": {
    "75": [
     "An hour is 60 minutes, not 100.",
     "used 100 minutes in an hour"
    ],
    "25": [
     "45 to 60 is 15.",
     "slipped when counting to the hour"
    ]
   },
   "id": "p5",
   "concept": "measurement.y5.time"
  },
  {
   "k": "pair",
   "text": "A ferry leaves at 11:00 am and lands at 2:20 pm. How long is the trip?",
   "ans": [
    3,
    20
   ],
   "lab": [
    "hours",
    "min"
   ],
   "hint": "Hop to midday first.",
   "sol": [
    "11:00 to 12:00 is 1 hour. 12:00 to 2:00 is 2 hours. Then 20 minutes.",
    "That is 3 hours and 20 minutes."
   ],
   "why": {
    "9,20": [
     "It goes past midday. Count on from 11.",
     "took the smaller hour from the bigger one across midday"
    ],
    "2,20": [
     "Count the hour from 11 to 12 as well.",
     "was one hour out"
    ]
   },
   "id": "p6",
   "concept": "measurement.y5.time"
  }
 ],
 "check": [
  {
   "k": "cmp",
   "text": "What is 10:15 pm on a 24-hour clock?",
   "opts": [
    "20:15",
    "22:15",
    "10:15"
   ],
   "ans": 1,
   "hint": "",
   "sol": [
    "10 + 12 = 22, so 22:15."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "10 + 12 = 22.",
     "added 10 instead of 12"
    ],
    "2": [
     "That is in the morning.",
     "did not change pm to 24-hour time"
    ]
   },
   "skill": "Using 24-hour time",
   "id": "c1",
   "concept": "measurement.y5.time"
  },
  {
   "k": "num",
   "text": "A bun goes in the oven at 4:50 and comes out at 5:15. How many minutes is that?",
   "ans": 25,
   "hint": "",
   "sol": [
    "10 minutes to 5:00, then 15 more: 25."
   ],
   "unit": "min",
   "why": {
    "65": [
     "An hour is 60 minutes, not 100.",
     "used 100 minutes in an hour"
    ],
    "35": [
     "50 to 60 is 10.",
     "slipped when counting to the hour"
    ]
   },
   "skill": "Working out how long",
   "id": "c2",
   "concept": "measurement.y5.time"
  },
  {
   "k": "num",
   "text": "A shop opens at 9:00 am and shuts at 4:00 pm. How many hours is it open?",
   "ans": 7,
   "hint": "",
   "sol": [
    "3 hours to midday, then 4 more: 7."
   ],
   "why": {
    "5": [
     "It goes past midday. Count on from 9.",
     "took the smaller hour from the bigger one across midday"
    ]
   },
   "skill": "Going past midday",
   "id": "c3",
   "concept": "measurement.y5.time"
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
   "t": "Morning, night, 24 hours",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "How long did it take?",
   "steps": [
    "e1",
    "p4",
    "p5",
    "p6"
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
