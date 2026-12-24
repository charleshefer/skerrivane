// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "A Pile of Coins",
 "hosts": [
  "fennimore",
  "dot",
  "toggle"
 ],
 "story": {},
 "examples": [
  {
   "t": "Two ways to make the same money",
   "ask": "How can you make $5 and 80 cents?",
   "steps": [
    "One way: a $5 note, a 50c coin, a 20c coin and a 10c coin.",
    "Another way: two $2 coins, a $1 coin and four 20c coins.",
    "100 cents make a dollar, so you can always swap."
   ],
   "say": "It all spends the same.",
   "fig": "<svg viewBox=\"0 0 278 74\" style=\"max-width:278px\" role=\"img\" aria-label=\"Money: $5, 50c, 20c, 10c\"><rect x=\"6\" y=\"12\" width=\"92\" height=\"50\" rx=\"6\" fill=\"#e8a05c\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"52\" y=\"45\" font-size=\"22\" text-anchor=\"middle\" >$5</text><circle cx=\"131\" cy=\"37\" r=\"24\" fill=\"#cfd6da\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"131\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >50c</text><circle cx=\"187\" cy=\"37\" r=\"24\" fill=\"#cfd6da\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"187\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >20c</text><circle cx=\"243\" cy=\"37\" r=\"24\" fill=\"#c98a5e\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"243\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >10c</text></svg>"
  },
  {
   "t": "Buy three, get change",
   "ask": "A pie costs $4. You buy 3 and pay with $20. How much change?",
   "steps": [
    "3 pies: 3 × $4 = $12.",
    "Change: $20 − $12 = $8.",
    "Check: $12 + $8 = $20."
   ],
   "say": "Count it twice. Then smile.",
   "fig": "<svg viewBox=\"0 0 480 116\" style=\"max-width:480px\" role=\"img\" aria-label=\"A jump from $12 to $20\"><path d=\"M20 78H460\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M40.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"40\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">$12</text><path d=\"M440.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"440\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">$20</text><path d=\"M44.0 68Q240.0 22 436.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"240\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >$8</text></svg>"
  }
 ],
 "alt": {
  "t": "Another way: count up the change",
  "ask": "A cake costs $13. You pay with $20. How much change?",
  "steps": [
   "Start at $13. Count up.",
   "$2 gets you to $15. $5 gets you to $20.",
   "$2 + $5 = $7 change."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 166 74\" style=\"max-width:166px\" role=\"img\" aria-label=\"Money: $2, $5\"><circle cx=\"31\" cy=\"37\" r=\"24\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"31\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >$2</text><rect x=\"62\" y=\"12\" width=\"92\" height=\"50\" rx=\"6\" fill=\"#e8a05c\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"108\" y=\"45\" font-size=\"22\" text-anchor=\"middle\" >$5</text></svg>"
 },
 "practice": [
  {
   "k": "num",
   "text": "How much is this?",
   "ans": 6,
   "hint": "Count in twos.",
   "sol": [
    "2, 4, 6. That is $6."
   ],
   "fig": "<svg viewBox=\"0 0 178 74\" style=\"max-width:178px\" role=\"img\" aria-label=\"Money: $2, $2, $2\"><circle cx=\"31\" cy=\"37\" r=\"24\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"31\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >$2</text><circle cx=\"87\" cy=\"37\" r=\"24\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"87\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >$2</text><circle cx=\"143\" cy=\"37\" r=\"24\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"143\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >$2</text></svg>",
   "pre": "$",
   "rep": "Three $2 coins. How much is that?",
   "id": "u1",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "Which is more?",
   "opts": [
    "50c",
    "$1"
   ],
   "ans": 1,
   "hint": "How many cents are in $1?",
   "sol": [
    "$1 is 100 cents, which is more than 50 cents."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "How many cents is this?",
   "ans": 80,
   "hint": "50, then…",
   "sol": [
    "50 + 20 + 10 = 80 cents."
   ],
   "fig": "<svg viewBox=\"0 0 178 74\" style=\"max-width:178px\" role=\"img\" aria-label=\"Money: 50c, 20c, 10c\"><circle cx=\"31\" cy=\"37\" r=\"24\" fill=\"#cfd6da\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"31\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >50c</text><circle cx=\"87\" cy=\"37\" r=\"24\" fill=\"#cfd6da\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"87\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >20c</text><circle cx=\"143\" cy=\"37\" r=\"24\" fill=\"#c98a5e\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"143\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >10c</text></svg>",
   "unit": "c",
   "rep": "A 50c coin, a 20c coin and a 10c coin. How many cents?",
   "id": "p1",
   "concept": "number.y4.money"
  },
  {
   "k": "cmp",
   "text": "Which one makes $3?",
   "opts": [
    "<svg viewBox=\"0 0 178 74\" style=\"max-width:178px\" role=\"img\" aria-label=\"Money: $2, 50c, 50c\"><circle cx=\"31\" cy=\"37\" r=\"24\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"31\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >$2</text><circle cx=\"87\" cy=\"37\" r=\"24\" fill=\"#cfd6da\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"87\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >50c</text><circle cx=\"143\" cy=\"37\" r=\"24\" fill=\"#cfd6da\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"143\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >50c</text></svg>",
    "<svg viewBox=\"0 0 178 74\" style=\"max-width:178px\" role=\"img\" aria-label=\"Money: $1, 50c, 50c\"><circle cx=\"31\" cy=\"37\" r=\"24\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"31\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >$1</text><circle cx=\"87\" cy=\"37\" r=\"24\" fill=\"#cfd6da\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"87\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >50c</text><circle cx=\"143\" cy=\"37\" r=\"24\" fill=\"#cfd6da\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"143\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >50c</text></svg>",
    "<svg viewBox=\"0 0 178 74\" style=\"max-width:178px\" role=\"img\" aria-label=\"Money: $2, 20c, 10c\"><circle cx=\"31\" cy=\"37\" r=\"24\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"31\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >$2</text><circle cx=\"87\" cy=\"37\" r=\"24\" fill=\"#cfd6da\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"87\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >20c</text><circle cx=\"143\" cy=\"37\" r=\"24\" fill=\"#c98a5e\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"143\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >10c</text></svg>"
   ],
   "ans": 0,
   "hint": "50 cents and 50 cents make how much?",
   "sol": [
    "$2, and two 50c coins make another $1."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "names": [
    "$2, 50c and 50c",
    "$1, 50c and 50c",
    "$2, 20c and 10c"
   ],
   "rep": "Which set of coins makes $3?",
   "id": "p2",
   "concept": "number.y4.money"
  },
  {
   "k": "num",
   "text": "How many 20 cent coins make $1?",
   "ans": 5,
   "hint": "20, 40, 60…",
   "sol": [
    "20, 40, 60, 80, 100. That is 5 coins."
   ],
   "fig": "<svg viewBox=\"0 0 66 74\" style=\"max-width:66px\" role=\"img\" aria-label=\"Money: 20c\"><circle cx=\"31\" cy=\"37\" r=\"24\" fill=\"#cfd6da\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"31\" y=\"43\" font-size=\"17\" text-anchor=\"middle\" >20c</text></svg>",
   "why": {
    "4": [
     "That is only 80 cents.",
     "stopped one step early"
    ],
    "2": [
     "That is 50 cent coins.",
     "used the wrong coin"
    ]
   },
   "id": "p3",
   "concept": "number.y4.money"
  },
  {
   "k": "num",
   "text": "A hat costs $12 and a scarf costs $9. How much altogether?",
   "ans": 21,
   "hint": "12 + 9.",
   "sol": [
    "$12 + $9 = $21."
   ],
   "pre": "$",
   "why": {
    "11": [
     "2 + 9 is 11. Don’t lose the ten.",
     "forgot to carry"
    ]
   },
   "id": "p4",
   "concept": "number.y4.money"
  },
  {
   "k": "num",
   "text": "One bun costs $3. How much do 5 buns cost?",
   "ans": 15,
   "hint": "5 lots of 3.",
   "sol": [
    "5 × 3 = 15, so $15."
   ],
   "pre": "$",
   "fig": "<svg viewBox=\"0 0 242 58\" style=\"max-width:242px\" role=\"img\" aria-label=\"5 buns\"><g transform=\"translate(6 10) scale(1)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(52 10) scale(1)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(98 10) scale(1)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(144 10) scale(1)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(190 10) scale(1)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g></svg>",
   "why": {
    "8": [
     "That is 5 + 3.",
     "added instead of multiplying"
    ]
   },
   "id": "p5",
   "concept": "number.y4.money"
  },
  {
   "k": "num",
   "text": "You buy 2 lamps for $8 each. You pay with $20. How much change?",
   "ans": 4,
   "hint": "How much do 2 lamps cost?",
   "sol": [
    "2 × $8 = $16, and $20 − $16 = $4."
   ],
   "pre": "$",
   "why": {
    "12": [
     "That is the change for 1 lamp.",
     "stopped one step early"
    ],
    "16": [
     "That is the cost. How much comes back?",
     "stopped one step early"
    ]
   },
   "id": "p6",
   "concept": "number.y4.money"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "How many 50 cent coins make $4?",
   "ans": 8,
   "hint": "",
   "sol": [
    "2 of them make $1, so 4 × 2 = 8."
   ],
   "why": {
    "4": [
     "That is one for each dollar. You need two.",
     "was half of what was needed"
    ]
   },
   "skill": "Making an amount",
   "id": "c1",
   "concept": "number.y4.money"
  },
  {
   "k": "num",
   "text": "A book is $14, a pen is $3 and a bag is $20. How much altogether?",
   "ans": 37,
   "hint": "",
   "sol": [
    "14 + 3 = 17, and 17 + 20 = 37, so $37."
   ],
   "pre": "$",
   "why": {
    "34": [
     "Did you add the pen?",
     "left one number out"
    ]
   },
   "skill": "Finding the total",
   "id": "c2",
   "concept": "number.y4.money"
  },
  {
   "k": "num",
   "text": "You buy 4 tickets for $6 each. You pay with $50. How much change?",
   "ans": 26,
   "hint": "",
   "sol": [
    "4 × $6 = $24, and $50 − $24 = $26."
   ],
   "pre": "$",
   "why": {
    "44": [
     "That is the change for 1 ticket.",
     "stopped one step early"
    ],
    "24": [
     "That is the cost.",
     "stopped one step early"
    ]
   },
   "skill": "Working out change",
   "id": "c3",
   "concept": "number.y4.money"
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
   "t": "Making amounts",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Buying and change",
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
