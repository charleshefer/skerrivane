// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "About That Many",
 "hosts": [
  "dot",
  "quillan",
  "toggle"
 ],
 "story": {},
 "examples": [
  {
   "t": "Which ten is nearest?",
   "ask": "Round 34 to the nearest ten.",
   "steps": [
    "34 is between 30 and 40.",
    "It is 4 steps from 30 and 6 steps from 40.",
    "30 is nearer, so 34 rounds to 30.",
    "If it is right in the middle, like 35, go up to 40."
   ],
   "say": "Walk to the nearest one. Less walking.",
   "fig": "<svg viewBox=\"0 0 560 120\" style=\"max-width:560px\" role=\"img\" aria-label=\"A line from 30 to 40 with 34 marked\"><path d=\"M12 80H548\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M34.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"34\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >30</text><path d=\"M83.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M132.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M181.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M230.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M280.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"280\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >35</text><path d=\"M329.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M378.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M427.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M476.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M526.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"526\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >40</text><circle cx=\"230.8\" cy=\"80\" r=\"8\" fill=\"#d9633b\"/><text x=\"230.8\" y=\"56\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\">34</text></svg>"
  },
  {
   "t": "Same trick, bigger steps",
   "ask": "Round 1,700 to the nearest thousand.",
   "steps": [
    "It is between 1,000 and 2,000.",
    "Halfway is 1,500.",
    "1,700 is past halfway, so it rounds to 2,000."
   ],
   "say": "Bigger steps. Same feet.",
   "fig": "<svg viewBox=\"0 0 560 120\" style=\"max-width:560px\" role=\"img\" aria-label=\"A line from 1,000 to 2,000 with 1,700 marked\"><path d=\"M12 80H548\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M34.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"34\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >1,000</text><path d=\"M83.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M132.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M181.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M230.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M280.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"280\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >1,500</text><path d=\"M329.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M378.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M427.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M476.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M526.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"526\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >2,000</text><circle cx=\"378.4\" cy=\"80\" r=\"8\" fill=\"#d9633b\"/><text x=\"378.4\" y=\"56\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\">1,700</text></svg>"
  }
 ],
 "alt": {
  "t": "Another way: look at one digit",
  "ask": "Round 67 to the nearest ten.",
  "steps": [
   "You are rounding to tens, so look at the ones.",
   "0, 1, 2, 3 or 4: the ten stays. 5, 6, 7, 8 or 9: the ten goes up.",
   "7 goes up, so 6 tens becomes 7 tens: 70."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 156 92\" style=\"max-width:156px\" role=\"img\" aria-label=\"67 in a place value chart\"><rect x=\"2\" y=\"2\" width=\"76\" height=\"46\" fill=\"#b8cad2\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"40\" y=\"31\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"700\">tens</text><rect x=\"2\" y=\"48\" width=\"76\" height=\"42\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"40\" y=\"77\" font-size=\"24\" text-anchor=\"middle\" >6</text><rect x=\"78\" y=\"2\" width=\"76\" height=\"46\" fill=\"#b8cad2\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"116\" y=\"31\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"700\">ones</text><rect x=\"78\" y=\"48\" width=\"76\" height=\"42\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"116\" y=\"77\" font-size=\"24\" text-anchor=\"middle\" >7</text></svg>"
 },
 "practice": [
  {
   "k": "cmp",
   "text": "Is 9 closer to 0 or to 10?",
   "opts": [
    "10",
    "0"
   ],
   "ans": 0,
   "hint": "How many steps each way?",
   "sol": [
    "9 is 1 step from 10."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 560 120\" style=\"max-width:560px\" role=\"img\" aria-label=\"A line from 0 to 10 with 9 marked\"><path d=\"M12 80H548\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M34.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"34\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >0</text><path d=\"M83.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M132.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M181.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M230.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M280.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"280\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >5</text><path d=\"M329.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M378.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M427.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M476.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M526.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"526\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >10</text><circle cx=\"476.8\" cy=\"80\" r=\"8\" fill=\"#d9633b\"/><text x=\"476.8\" y=\"56\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\">9</text></svg>",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "What number is halfway between 20 and 30?",
   "ans": 25,
   "hint": "5 steps from each end.",
   "sol": [
    "25 is 5 from 20 and 5 from 30."
   ],
   "fig": "<svg viewBox=\"0 0 560 120\" style=\"max-width:560px\" role=\"img\" aria-label=\"A line from 20 to 30\"><path d=\"M12 80H548\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M34.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"34\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >20</text><path d=\"M83.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M132.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M181.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M230.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M280.0 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M329.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M378.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M427.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M476.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M526.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"526\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >30</text></svg>",
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "Round 58 to the nearest ten.",
   "ans": 60,
   "hint": "50 or 60?",
   "sol": [
    "58 is 2 away from 60."
   ],
   "fig": "<svg viewBox=\"0 0 560 120\" style=\"max-width:560px\" role=\"img\" aria-label=\"A line from 50 to 60 with 58 marked\"><path d=\"M12 80H548\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M34.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"34\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >50</text><path d=\"M83.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M132.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M181.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M230.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M280.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"280\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >55</text><path d=\"M329.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M378.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M427.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M476.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M526.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"526\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >60</text><circle cx=\"427.6\" cy=\"80\" r=\"8\" fill=\"#d9633b\"/><text x=\"427.6\" y=\"56\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\">58</text></svg>",
   "why": {
    "50": [
     "58 is past halfway.",
     "rounded the wrong way"
    ]
   },
   "id": "p1",
   "concept": "number.y4.rounding"
  },
  {
   "k": "num",
   "text": "Round 71 to the nearest ten.",
   "ans": 70,
   "hint": "70 or 80?",
   "sol": [
    "71 is 1 away from 70."
   ],
   "why": {
    "80": [
     "Halfway is 75.",
     "rounded the wrong way"
    ]
   },
   "id": "p2",
   "concept": "number.y4.rounding"
  },
  {
   "k": "num",
   "text": "Round 45 to the nearest ten.",
   "ans": 50,
   "hint": "It is right in the middle. What is the rule?",
   "sol": [
    "Halfway goes up, so it is 50."
   ],
   "why": {
    "40": [
     "Right in the middle goes up.",
     "rounded a halfway number down"
    ]
   },
   "id": "p3",
   "concept": "number.y4.rounding"
  },
  {
   "k": "num",
   "text": "Round 620 to the nearest hundred.",
   "ans": 600,
   "hint": "600 or 700? Halfway is 650.",
   "sol": [
    "620 is less than 650, so it is 600."
   ],
   "fig": "<svg viewBox=\"0 0 560 120\" style=\"max-width:560px\" role=\"img\" aria-label=\"A line from 600 to 700 with 620 marked\"><path d=\"M12 80H548\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M34.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"34\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >600</text><path d=\"M83.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M132.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M181.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M230.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M280.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"280\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >650</text><path d=\"M329.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M378.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M427.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M476.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M526.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"526\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >700</text><circle cx=\"132.4\" cy=\"80\" r=\"8\" fill=\"#d9633b\"/><text x=\"132.4\" y=\"56\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\">620</text></svg>",
   "why": {
    "700": [
     "620 is not past halfway.",
     "rounded the wrong way"
    ]
   },
   "id": "p4",
   "concept": "number.y4.rounding"
  },
  {
   "k": "num",
   "text": "Round 3,800 to the nearest thousand.",
   "ans": 4000,
   "hint": "3,000 or 4,000?",
   "sol": [
    "3,800 is past halfway, so it is 4,000."
   ],
   "why": {
    "3000": [
     "Halfway is 3,500.",
     "rounded the wrong way"
    ]
   },
   "id": "p5",
   "concept": "number.y4.rounding"
  },
  {
   "k": "num",
   "text": "Round 2.3 to the nearest whole number.",
   "ans": 2,
   "hint": "2 or 3? Halfway is 2.5.",
   "sol": [
    "3 tenths is less than halfway, so it is 2."
   ],
   "fig": "<svg viewBox=\"0 0 560 120\" style=\"max-width:560px\" role=\"img\" aria-label=\"A line from 2 to 3 with 2.3 marked\"><path d=\"M12 80H548\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M34.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"34\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >2</text><path d=\"M83.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M132.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M181.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M230.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M280.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"280\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >2.5</text><path d=\"M329.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M378.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M427.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M476.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M526.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"526\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >3</text><circle cx=\"181.6\" cy=\"80\" r=\"8\" fill=\"#d9633b\"/><text x=\"181.6\" y=\"56\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\">2.3</text></svg>",
   "why": {
    "3": [
     "Halfway is 2.5.",
     "rounded the wrong way"
    ]
   },
   "id": "p6",
   "concept": "number.y4.rounding"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "Round 86 to the nearest ten.",
   "ans": 90,
   "hint": "",
   "sol": [
    "86 is 4 away from 90 and 6 away from 80."
   ],
   "why": {
    "80": [
     "86 is past halfway.",
     "rounded the wrong way"
    ],
    "100": [
     "That is the nearest hundred.",
     "rounded to the wrong place"
    ]
   },
   "skill": "Rounding to the nearest ten",
   "id": "c1",
   "concept": "number.y4.rounding"
  },
  {
   "k": "num",
   "text": "Round 370 to the nearest hundred.",
   "ans": 400,
   "hint": "",
   "sol": [
    "370 is past 350, so it is 400."
   ],
   "why": {
    "300": [
     "370 is past halfway.",
     "rounded the wrong way"
    ]
   },
   "skill": "Rounding to the nearest hundred",
   "id": "c2",
   "concept": "number.y4.rounding"
  },
  {
   "k": "cmp",
   "text": "Which is the best guess for 49 + 32?",
   "opts": [
    "70",
    "80",
    "90"
   ],
   "ans": 1,
   "hint": "",
   "sol": [
    "50 + 30 = 80. The real answer is 81."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "49 is nearly 50, not 40.",
     "rounded the wrong way"
    ],
    "2": [
     "32 is nearly 30, not 40.",
     "rounded the wrong way"
    ]
   },
   "skill": "Making a good guess",
   "id": "c3",
   "concept": "number.y4.rounding"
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
   "t": "Nearest ten",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Hundreds, thousands, tenths",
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
