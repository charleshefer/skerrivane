// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Twelve Dozen Crates",
 "hosts": [
  "toggle",
  "fennimore",
  "sprocket"
 ],
 "story": {},
 "examples": [
  {
   "t": "Cut it into four easy parts",
   "ask": "34 × 26 = ?",
   "steps": [
    "Split both numbers into tens and ones: 30 and 4, 20 and 6.",
    "Work out each box: 30 × 20 = 600, 30 × 6 = 180, 4 × 20 = 80, 4 × 6 = 24.",
    "Add them up: 600 + 180 + 80 + 24 = 884.",
    "All four boxes count. Leaving out two of them is the most common slip."
   ],
   "say": "Four small sums in a big coat.",
   "fig": "<svg viewBox=\"0 0 430 152\" style=\"max-width:430px\" role=\"img\" aria-label=\"A rectangle split into 30 × 20, 30 × 6, 4 × 20 and 4 × 6\"><rect x=\"62\" y=\"30\" width=\"250\" height=\"70\" fill=\"#1f8a8a\" fill-opacity=\".6\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"187\" y=\"72\" font-size=\"18\" text-anchor=\"middle\" >30 × 20</text><rect x=\"62\" y=\"100\" width=\"250\" height=\"46\" fill=\"#f6b93b\" fill-opacity=\".6\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"187\" y=\"130\" font-size=\"18\" text-anchor=\"middle\" >30 × 6</text><text x=\"187\" y=\"22\" font-size=\"18\" text-anchor=\"middle\" >30</text><rect x=\"312\" y=\"30\" width=\"110\" height=\"70\" fill=\"#f6b93b\" fill-opacity=\".6\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"367\" y=\"72\" font-size=\"18\" text-anchor=\"middle\" >4 × 20</text><rect x=\"312\" y=\"100\" width=\"110\" height=\"46\" fill=\"#d9633b\" fill-opacity=\".6\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"367\" y=\"130\" font-size=\"18\" text-anchor=\"middle\" >4 × 6</text><text x=\"367\" y=\"22\" font-size=\"18\" text-anchor=\"middle\" >4</text><text x=\"38\" y=\"72\" font-size=\"18\" text-anchor=\"middle\" >20</text><text x=\"38\" y=\"130\" font-size=\"18\" text-anchor=\"middle\" >6</text></svg>"
  },
  {
   "t": "Two rows, then add",
   "ask": "542 × 12 = ?",
   "steps": [
    "Times by the ones first: 542 × 2 = 1,084.",
    "Then times by the ten: 542 × 10 = 5,420.",
    "Add the two rows: 1,084 + 5,420 = 6,504.",
    "Check with an estimate: 500 × 12 = 6,000. That is close, so 6,504 makes sense."
   ],
   "say": "The second row ends in a zero. Every time.",
   "fig": "<table class=\"dt\"><tr><th>part</th><th>answer</th></tr><tr><td>542 × 2</td><td>1,084</td></tr><tr><td>542 × 10</td><td>5,420</td></tr><tr><td>total</td><td>6,504</td></tr></table>"
  }
 ],
 "alt": {
  "t": "Another way: go to a friendly number",
  "ask": "48 × 19 = ?",
  "steps": [
   "19 is nearly 20, so do 48 × 20 = 960.",
   "That is one 48 too many. Take it off: 960 − 48 = 912.",
   "It works for 21 as well. Do 20 lots, then add one more."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 560 120\" style=\"max-width:560px\" role=\"img\" aria-label=\"A number line with a small hop back from 960 to 912\"><path d=\"M12 80H548\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M34.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"34\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >900</text><path d=\"M118.3 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"118.343\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >912</text><path d=\"M455.7 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"455.714\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >960</text><path d=\"M526.0 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M455.7 70Q287.0 18 118.3 70\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><path d=\"M124.3 58L118.3 70l10 0\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"287.029\" y=\"34\" font-size=\"17\" text-anchor=\"middle\" >− 48</text><circle cx=\"455.7\" cy=\"80\" r=\"8\" fill=\"#1f8a8a\"/><text x=\"455.714\" y=\"56\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\"></text><circle cx=\"118.3\" cy=\"80\" r=\"8\" fill=\"#d9633b\"/><text x=\"118.343\" y=\"56\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\"></text></svg>"
 },
 "practice": [
  {
   "k": "num",
   "text": "10 × 12 = ?",
   "ans": 120,
   "hint": "12 tens.",
   "sol": [
    "12 tens is 120."
   ],
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "30 × 2 = ?",
   "ans": 60,
   "hint": "3 tens, twice.",
   "sol": [
    "3 × 2 = 6, so 30 × 2 = 60."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "23 × 14 = ?",
   "ans": 322,
   "hint": "Four boxes: 20 × 10, 20 × 4, 3 × 10 and 3 × 4.",
   "sol": [
    "200 + 80 + 30 + 12 = 322."
   ],
   "mul": [
    23,
    14
   ],
   "fig": "<svg viewBox=\"0 0 430 152\" style=\"max-width:430px\" role=\"img\" aria-label=\"A rectangle split into 20 × 10, 20 × 4, 3 × 10 and 3 × 4\"><rect x=\"62\" y=\"30\" width=\"250\" height=\"70\" fill=\"#1f8a8a\" fill-opacity=\".6\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"187\" y=\"72\" font-size=\"18\" text-anchor=\"middle\" >20 × 10</text><rect x=\"62\" y=\"100\" width=\"250\" height=\"46\" fill=\"#f6b93b\" fill-opacity=\".6\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"187\" y=\"130\" font-size=\"18\" text-anchor=\"middle\" >20 × 4</text><text x=\"187\" y=\"22\" font-size=\"18\" text-anchor=\"middle\" >20</text><rect x=\"312\" y=\"30\" width=\"110\" height=\"70\" fill=\"#f6b93b\" fill-opacity=\".6\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"367\" y=\"72\" font-size=\"18\" text-anchor=\"middle\" >3 × 10</text><rect x=\"312\" y=\"100\" width=\"110\" height=\"46\" fill=\"#d9633b\" fill-opacity=\".6\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"367\" y=\"130\" font-size=\"18\" text-anchor=\"middle\" >3 × 4</text><text x=\"367\" y=\"22\" font-size=\"18\" text-anchor=\"middle\" >3</text><text x=\"38\" y=\"72\" font-size=\"18\" text-anchor=\"middle\" >10</text><text x=\"38\" y=\"130\" font-size=\"18\" text-anchor=\"middle\" >4</text></svg>",
   "rep": "23 × 14 = ?",
   "id": "p1",
   "concept": "number.multiply"
  },
  {
   "k": "num",
   "text": "45 × 32 = ?",
   "ans": 1440,
   "hint": "45 × 30 and 45 × 2.",
   "sol": [
    "45 × 30 = 1,350 and 45 × 2 = 90. Together that is 1,440."
   ],
   "mul": [
    45,
    32
   ],
   "why": {
    "225": [
     "That uses 45 × 3 instead of 45 × 30.",
     "forgot the zero when multiplying by tens"
    ]
   },
   "id": "p2",
   "concept": "number.multiply"
  },
  {
   "k": "cmp",
   "text": "Which one is closest to 398 × 52?",
   "opts": [
    "2,000",
    "20,000",
    "200,000"
   ],
   "ans": 1,
   "hint": "Round to 400 and 50.",
   "sol": [
    "400 × 50 = 20,000."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "400 × 50 is 4 × 5 with three zeros after it.",
     "lost a zero when estimating"
    ],
    "2": [
     "400 × 50 is 4 × 5 with three zeros after it.",
     "put in an extra zero when estimating"
    ]
   },
   "id": "p3",
   "concept": "number.multiply"
  },
  {
   "k": "num",
   "text": "316 × 24 = ?",
   "ans": 7584,
   "hint": "316 × 4, then 316 × 20.",
   "sol": [
    "316 × 4 = 1,264 and 316 × 20 = 6,320.",
    "1,264 + 6,320 = 7,584."
   ],
   "mul": [
    316,
    24
   ],
   "why": {
    "1896": [
     "The 2 in 24 is worth 20, so the second row is 6,320.",
     "forgot the zero when multiplying by tens"
    ]
   },
   "id": "p4",
   "concept": "number.multiply"
  },
  {
   "k": "num",
   "text": "Each crate holds 144 buns. How many buns are in 35 crates?",
   "ans": 5040,
   "hint": "144 × 5, then 144 × 30.",
   "sol": [
    "144 × 5 = 720 and 144 × 30 = 4,320.",
    "720 + 4,320 = 5,040."
   ],
   "mul": [
    144,
    35
   ],
   "why": {
    "1152": [
     "The 3 in 35 is worth 30, so the second row is 4,320.",
     "forgot the zero when multiplying by tens"
    ]
   },
   "id": "p5",
   "concept": "number.multiply"
  },
  {
   "k": "num",
   "text": "2,051 × 18 = ?",
   "ans": 36918,
   "hint": "Keep a place for the 0 in 2,051.",
   "sol": [
    "2,051 × 8 = 16,408 and 2,051 × 10 = 20,510.",
    "16,408 + 20,510 = 36,918."
   ],
   "mul": [
    2051,
    18
   ],
   "why": {
    "18459": [
     "The 1 in 18 is worth 10, so the second row is 20,510.",
     "forgot the zero when multiplying by tens"
    ]
   },
   "id": "p6",
   "concept": "number.multiply"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "37 × 25 = ?",
   "ans": 925,
   "hint": "",
   "sol": [
    "37 × 20 = 740 and 37 × 5 = 185. Together that is 925."
   ],
   "mul": [
    37,
    25
   ],
   "why": {
    "259": [
     "The 2 in 25 is worth 20.",
     "forgot the zero when multiplying by tens"
    ]
   },
   "skill": "Multiplying two-digit numbers",
   "id": "c1",
   "concept": "number.multiply"
  },
  {
   "k": "num",
   "text": "208 × 43 = ?",
   "ans": 8944,
   "hint": "",
   "sol": [
    "208 × 3 = 624 and 208 × 40 = 8,320. Together that is 8,944."
   ],
   "mul": [
    208,
    43
   ],
   "why": {
    "1456": [
     "The 4 in 43 is worth 40.",
     "forgot the zero when multiplying by tens"
    ]
   },
   "skill": "Multiplying by a two-digit number",
   "id": "c2",
   "concept": "number.multiply"
  },
  {
   "k": "num",
   "text": "A boat makes 26 trips and carries 175 passengers each time. How many passengers is that?",
   "ans": 4550,
   "hint": "",
   "sol": [
    "175 × 6 = 1,050 and 175 × 20 = 3,500. Together that is 4,550."
   ],
   "why": {
    "1400": [
     "The 2 in 26 is worth 20.",
     "forgot the zero when multiplying by tens"
    ],
    "201": [
     "Every trip carries 175, so multiply.",
     "added instead of multiplying"
    ]
   },
   "skill": "Multiplying in a story",
   "id": "c3",
   "concept": "number.multiply"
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
   "t": "Split it up",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Set it out",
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
