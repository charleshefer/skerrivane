// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Minding Fennimore’s Till",
 "hosts": [
  "fennimore",
  "toggle",
  "sprocket"
 ],
 "story": {},
 "examples": [
  {
   "t": "Dollars, then cents",
   "ask": "A bun is $2.40 and a drink is $3.50. How much altogether?",
   "steps": [
    "The point keeps dollars and cents apart.",
    "Dollars: 2 + 3 = 5.",
    "Cents: 40 + 50 = 90.",
    "That is $5.90."
   ],
   "say": "Every cent. I’ll know.",
   "fig": "<svg viewBox=\"0 0 210 104\" style=\"max-width:210px\" role=\"img\" aria-label=\"2.40 + 3.50 set out in columns\"><text x=\"86\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >2</text><text x=\"110\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >.</text><text x=\"134\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >4</text><text x=\"158\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >0</text><text x=\"86\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >3</text><text x=\"110\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >.</text><text x=\"134\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >5</text><text x=\"158\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >0</text><text x=\"24\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >+</text><path d=\"M12 92H190\" stroke=\"#14283c\" stroke-width=\"3\"/></svg>"
  },
  {
   "t": "Count up to find the change",
   "ask": "Something costs $6.30. You pay with $10. How much change?",
   "steps": [
    "Start at $6.30 and count up to $10.",
    "70 cents gets you to $7.",
    "$3 more gets you to $10.",
    "The change is $3.70."
   ],
   "say": "Count up. It’s how shopkeepers do it.",
   "fig": "<svg viewBox=\"0 0 480 116\" style=\"max-width:480px\" role=\"img\" aria-label=\"Jumps from $6.30 to $7 to $10\"><path d=\"M20 78H460\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M40.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"40\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">$6.30</text><path d=\"M240.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"240\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">$7</text><path d=\"M440.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"440\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">$10</text><path d=\"M44.0 68Q140.0 22 236.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"140\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >70c</text><path d=\"M244.0 68Q340.0 22 436.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"340\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >$3</text></svg>"
  }
 ],
 "alt": {
  "t": "Another way: use coins",
  "ask": "What change do you get from $5 for a $3.20 pie?",
  "steps": [
   "Put down coins until you reach $5.",
   "50c gets you to $3.70. 20c gets you to $3.90. 10c gets you to $4.",
   "$1 more gets you to $5.",
   "That is $1.80."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 234 74\" style=\"max-width:234px\" role=\"img\" aria-label=\"Money: 50c, 20c, 10c, $1\"><circle cx=\"31\" cy=\"37\" r=\"24\" fill=\"#cfd6da\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"31\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >50c</text><circle cx=\"87\" cy=\"37\" r=\"24\" fill=\"#cfd6da\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"87\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >20c</text><circle cx=\"143\" cy=\"37\" r=\"24\" fill=\"#c98a5e\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"143\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >10c</text><circle cx=\"199\" cy=\"37\" r=\"24\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"199\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >$1</text></svg>"
 },
 "practice": [
  {
   "k": "num",
   "text": "How much money is this?",
   "ans": 7,
   "hint": "Add the note and the coin.",
   "sol": [
    "$5 and $2 is $7."
   ],
   "fig": "<svg viewBox=\"0 0 166 74\" style=\"max-width:166px\" role=\"img\" aria-label=\"Money: $5, $2\"><rect x=\"6\" y=\"12\" width=\"92\" height=\"50\" rx=\"6\" fill=\"#e8a05c\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"52\" y=\"45\" font-size=\"22\" text-anchor=\"middle\" >$5</text><circle cx=\"131\" cy=\"37\" r=\"24\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"131\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >$2</text></svg>",
   "pre": "$",
   "rep": "A $5 note and a $2 coin. How much is that?",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "How many cents are in $1?",
   "ans": 100,
   "hint": "It is a round number.",
   "sol": [
    "$1 is 100 cents."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "Which one is 3 dollars and 5 cents?",
   "opts": [
    "$3.50",
    "$35",
    "$3.05"
   ],
   "ans": 2,
   "hint": "Cents need two digits.",
   "sol": [
    "5 cents is written 05, so it is $3.05."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "That is 3 dollars and 50 cents.",
     "mixed up tenths and hundredths of a dollar"
    ],
    "1": [
     "That is thirty-five dollars."
    ]
   },
   "id": "p1",
   "concept": "number.y5.money"
  },
  {
   "k": "num",
   "text": "$1.20 + $2.50 = ?",
   "ans": 3.7,
   "hint": "Dollars, then cents.",
   "sol": [
    "$1 + $2 = $3. 20c + 50c = 70c. That is $3.70."
   ],
   "fig": "<svg viewBox=\"0 0 210 104\" style=\"max-width:210px\" role=\"img\" aria-label=\"1.20 + 2.50 set out in columns\"><text x=\"86\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >1</text><text x=\"110\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >.</text><text x=\"134\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >2</text><text x=\"158\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >0</text><text x=\"86\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >2</text><text x=\"110\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >.</text><text x=\"134\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >5</text><text x=\"158\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >0</text><text x=\"24\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >+</text><path d=\"M12 92H190\" stroke=\"#14283c\" stroke-width=\"3\"/></svg>",
   "pre": "$",
   "rep": "$1.20 + $2.50 = ?",
   "dec": 1,
   "id": "p2",
   "concept": "number.y5.money"
  },
  {
   "k": "num",
   "text": "A pie is $4.80 and a bun is $2.40. How much altogether?",
   "ans": 7.2,
   "hint": "80 cents and 40 cents is more than a dollar.",
   "sol": [
    "$4 + $2 = $6. 80c + 40c = $1.20. That is $7.20."
   ],
   "pre": "$",
   "why": {
    "6.2": [
     "100 cents make another dollar.",
     "forgot to carry"
    ],
    "6.12": [
     "80c and 40c is 120 cents, which is $1.20.",
     "did not swap 100 cents for a dollar"
    ]
   },
   "dec": 1,
   "id": "p3",
   "concept": "number.y5.money"
  },
  {
   "k": "num",
   "text": "A hat costs $8. You pay with $10. How much change?",
   "ans": 2,
   "hint": "Count up from 8.",
   "sol": [
    "8, 9, 10. That is $2."
   ],
   "pre": "$",
   "id": "p4",
   "concept": "number.y5.money"
  },
  {
   "k": "num",
   "text": "A lamp costs $7.60. You pay with $10. How much change?",
   "ans": 2.4,
   "hint": "Count up to $8 first.",
   "sol": [
    "40 cents gets you to $8, then $2 more. That is $2.40."
   ],
   "pre": "$",
   "fig": "<svg viewBox=\"0 0 480 116\" style=\"max-width:480px\" role=\"img\" aria-label=\"Jumps from $7.60 to $8 to $10\"><path d=\"M20 78H460\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M40.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"40\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">$7.60</text><path d=\"M240.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"240\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">$8</text><path d=\"M440.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"440\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">$10</text><path d=\"M44.0 68Q140.0 22 236.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"140\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >?</text><path d=\"M244.0 68Q340.0 22 436.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"340\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >?</text></svg>",
   "why": {
    "3.4": [
     "40 cents gets you to $8, not $7.",
     "was a dollar out"
    ],
    "2.6": [
     "60 cents and how many more make a dollar?",
     "slipped in the cents"
    ]
   },
   "dec": 1,
   "id": "p5",
   "concept": "number.y5.money"
  },
  {
   "k": "num",
   "text": "Three things cost $3.95, $5.10 and $1.90. Round each one to the nearest dollar. About how much altogether?",
   "ans": 11,
   "hint": "$3.95 is nearly $4.",
   "sol": [
    "$4 + $5 + $2 = $11."
   ],
   "pre": "$",
   "why": {
    "9": [
     "$3.95 is much closer to $4 than to $3.",
     "rounded the wrong way"
    ],
    "10": [
     "Check $1.90. Is it closer to $1 or $2?",
     "rounded the wrong way"
    ]
   },
   "id": "p6",
   "concept": "number.y5.money"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "$3.60 + $1.70 = ?",
   "ans": 5.3,
   "hint": "",
   "sol": [
    "$3 + $1 = $4. 60c + 70c = $1.30. That is $5.30."
   ],
   "pre": "$",
   "why": {
    "4.3": [
     "100 cents make another dollar.",
     "forgot to carry"
    ],
    "4.13": [
     "60c and 70c is 130 cents, which is $1.30.",
     "did not swap 100 cents for a dollar"
    ]
   },
   "dec": 1,
   "skill": "Adding prices",
   "id": "c1",
   "concept": "number.y5.money"
  },
  {
   "k": "num",
   "text": "A map costs $13.50. You pay with $20. How much change?",
   "ans": 6.5,
   "hint": "",
   "sol": [
    "50c gets you to $14, then $6 more. That is $6.50."
   ],
   "pre": "$",
   "why": {
    "7.5": [
     "50c gets you to $14, not $13.",
     "was a dollar out"
    ]
   },
   "dec": 1,
   "skill": "Giving change",
   "id": "c2",
   "concept": "number.y5.money"
  },
  {
   "k": "num",
   "text": "Round $8.65 to the nearest dollar.",
   "ans": 9,
   "hint": "",
   "sol": [
    "65 cents is past halfway, so it is $9."
   ],
   "pre": "$",
   "why": {
    "8": [
     "Halfway is $8.50.",
     "rounded the wrong way"
    ]
   },
   "skill": "Rounding prices",
   "id": "c3",
   "concept": "number.y5.money"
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
   "t": "Adding it up",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Change and rounding",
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
