// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Stack, Then Swap",
 "hosts": [
  "toggle",
  "fennimore",
  "sprocket"
 ],
 "story": {},
 "examples": [
  {
   "t": "Ten of anything makes a swap",
   "ask": "247 + 135 = ?",
   "steps": [
    "Ones: 7 + 5 = 12. Write the 2. Swap 10 ones for 1 ten.",
    "Tens: 4 + 3 = 7, and the extra ten makes 8.",
    "Hundreds: 2 + 1 = 3.",
    "247 + 135 = 382"
   ],
   "say": "Ten little ones for one big one. Good trade.",
   "fig": "<svg viewBox=\"0 0 162 104\" style=\"max-width:162px\" role=\"img\" aria-label=\"247 + 135 set out in columns\"><text x=\"70\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >2</text><text x=\"94\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >4</text><text x=\"118\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >7</text><text x=\"70\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >1</text><text x=\"94\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >3</text><text x=\"118\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >5</text><text x=\"30\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >+</text><path d=\"M16 92H142\" stroke=\"#14283c\" stroke-width=\"3\"/></svg>"
  },
  {
   "t": "Not enough? Borrow a ten",
   "ask": "352 − 128 = ?",
   "steps": [
    "Ones: you can’t take 8 from 2.",
    "Swap 1 ten for 10 ones. Now there are 4 tens and 12 ones.",
    "12 − 8 = 4. Tens: 4 − 2 = 2. Hundreds: 3 − 1 = 2.",
    "352 − 128 = 224"
   ],
   "say": "Knock next door. They always have a ten.",
   "fig": "<svg viewBox=\"0 0 162 104\" style=\"max-width:162px\" role=\"img\" aria-label=\"352 − 128 set out in columns\"><text x=\"70\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >3</text><text x=\"94\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >5</text><text x=\"118\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >2</text><text x=\"70\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >1</text><text x=\"94\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >2</text><text x=\"118\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >8</text><text x=\"30\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >−</text><path d=\"M16 92H142\" stroke=\"#14283c\" stroke-width=\"3\"/></svg>"
  }
 ],
 "alt": {
  "t": "Another way: count up",
  "ask": "203 − 188 = ?",
  "steps": [
   "The numbers are close, so count up from 188.",
   "2 gets you to 190. 10 gets you to 200. 3 gets you to 203.",
   "2 + 10 + 3 = 15, so 203 − 188 = 15."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 480 116\" style=\"max-width:480px\" role=\"img\" aria-label=\"Jumps from 188 to 190 to 200 to 203\"><path d=\"M20 78H460\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M40.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"40\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">188</text><path d=\"M173.33333333333334 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"173.333\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">190</text><path d=\"M306.6666666666667 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"306.667\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">200</text><path d=\"M440.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"440\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">203</text><path d=\"M44.0 68Q106.66666666666667 22 169.33333333333334 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"106.667\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >2</text><path d=\"M177.33333333333334 68Q240.0 22 302.6666666666667 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"240\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >10</text><path d=\"M310.6666666666667 68Q373.33333333333337 22 436.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"373.333\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >3</text></svg>"
 },
 "practice": [
  {
   "k": "num",
   "text": "30 + 20 = ?",
   "ans": 50,
   "hint": "3 tens and 2 tens.",
   "sol": [
    "5 tens is 50."
   ],
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "17 − 5 = ?",
   "ans": 12,
   "hint": "Take 5 off the 7.",
   "sol": [
    "7 − 5 = 2, so it is 12."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "43 + 25 = ?",
   "ans": 68,
   "hint": "Tens with tens, ones with ones.",
   "sol": [
    "40 + 20 = 60 and 3 + 5 = 8. That is 68."
   ],
   "fig": "<svg viewBox=\"0 0 138 104\" style=\"max-width:138px\" role=\"img\" aria-label=\"43 + 25 set out in columns\"><text x=\"70\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >4</text><text x=\"94\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >3</text><text x=\"70\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >2</text><text x=\"94\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >5</text><text x=\"30\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >+</text><path d=\"M16 92H118\" stroke=\"#14283c\" stroke-width=\"3\"/></svg>",
   "rep": "43 + 25 = ?",
   "id": "p1",
   "concept": "number.y4.add-subtract"
  },
  {
   "k": "num",
   "text": "126 + 48 = ?",
   "ans": 174,
   "hint": "6 + 8 is more than 10.",
   "sol": [
    "6 + 8 = 14: write 4, carry 1 ten. 2 + 4 + 1 = 7. That is 174."
   ],
   "fig": "<svg viewBox=\"0 0 162 104\" style=\"max-width:162px\" role=\"img\" aria-label=\"126 + 48 set out in columns\"><text x=\"70\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >1</text><text x=\"94\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >2</text><text x=\"118\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >6</text><text x=\"94\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >4</text><text x=\"118\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >8</text><text x=\"30\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >+</text><path d=\"M16 92H142\" stroke=\"#14283c\" stroke-width=\"3\"/></svg>",
   "rep": "126 + 48 = ?",
   "why": {
    "164": [
     "Don’t forget the ten you carried.",
     "forgot to carry"
    ]
   },
   "id": "p2",
   "concept": "number.y4.add-subtract"
  },
  {
   "k": "num",
   "text": "Toggle bakes 365 buns and 270 pies. How many things is that?",
   "ans": 635,
   "hint": "6 tens and 7 tens is 13 tens.",
   "sol": [
    "365 + 270 = 635."
   ],
   "why": {
    "535": [
     "13 tens is 1 hundred and 3 tens.",
     "forgot to carry"
    ]
   },
   "id": "p3",
   "concept": "number.y4.add-subtract"
  },
  {
   "k": "num",
   "text": "78 − 35 = ?",
   "ans": 43,
   "hint": "Ones, then tens.",
   "sol": [
    "8 − 5 = 3 and 7 − 3 = 4. That is 43."
   ],
   "fig": "<svg viewBox=\"0 0 138 104\" style=\"max-width:138px\" role=\"img\" aria-label=\"78 − 35 set out in columns\"><text x=\"70\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >7</text><text x=\"94\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >8</text><text x=\"70\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >3</text><text x=\"94\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >5</text><text x=\"30\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >−</text><path d=\"M16 92H118\" stroke=\"#14283c\" stroke-width=\"3\"/></svg>",
   "rep": "78 − 35 = ?",
   "id": "p4",
   "concept": "number.y4.add-subtract"
  },
  {
   "k": "num",
   "text": "274 − 138 = ?",
   "ans": 136,
   "hint": "You can’t take 8 from 4. Swap a ten.",
   "sol": [
    "14 − 8 = 6, 6 − 3 = 3, 2 − 1 = 1. That is 136."
   ],
   "fig": "<svg viewBox=\"0 0 162 104\" style=\"max-width:162px\" role=\"img\" aria-label=\"274 − 138 set out in columns\"><text x=\"70\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >2</text><text x=\"94\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >7</text><text x=\"118\" y=\"36\" font-size=\"30\" text-anchor=\"middle\" >4</text><text x=\"70\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >1</text><text x=\"94\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >3</text><text x=\"118\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >8</text><text x=\"30\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >−</text><path d=\"M16 92H142\" stroke=\"#14283c\" stroke-width=\"3\"/></svg>",
   "rep": "274 − 138 = ?",
   "why": {
    "144": [
     "You can’t swap the 4 and the 8 around. Swap a ten instead.",
     "took the smaller digit from the bigger one instead of swapping"
    ],
    "146": [
     "A ten was swapped away. Take 1 off the tens.",
     "did not finish swapping"
    ]
   },
   "id": "p5",
   "concept": "number.y4.add-subtract"
  },
  {
   "k": "num",
   "text": "A ship has 1,500 sacks. 650 are taken off. How many are left?",
   "ans": 850,
   "hint": "Take off 500, then 150 more.",
   "sol": [
    "1,500 − 500 = 1,000, and 1,000 − 150 = 850."
   ],
   "why": {
    "950": [
     "One hundred too many are left.",
     "did not finish swapping"
    ],
    "1150": [
     "You can’t take 6 hundreds from 5 hundreds without a swap.",
     "took the smaller digit from the bigger one instead of swapping"
    ],
    "2150": [
     "They were taken off.",
     "added instead of subtracting"
    ]
   },
   "id": "p6",
   "concept": "number.y4.add-subtract"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "458 + 327 = ?",
   "ans": 785,
   "hint": "",
   "sol": [
    "8 + 7 = 15, 5 + 2 + 1 = 8, 4 + 3 = 7. That is 785."
   ],
   "why": {
    "775": [
     "Don’t forget the ten you carried.",
     "forgot to carry"
    ]
   },
   "skill": "Adding with a swap",
   "id": "c1",
   "concept": "number.y4.add-subtract"
  },
  {
   "k": "num",
   "text": "563 − 247 = ?",
   "ans": 316,
   "hint": "",
   "sol": [
    "13 − 7 = 6, 5 − 4 = 1, 5 − 2 = 3. That is 316."
   ],
   "why": {
    "324": [
     "Swap a ten instead of swapping the digits.",
     "took the smaller digit from the bigger one instead of swapping"
    ],
    "326": [
     "A ten was swapped away.",
     "did not finish swapping"
    ]
   },
   "skill": "Taking away with a swap",
   "id": "c2",
   "concept": "number.y4.add-subtract"
  },
  {
   "k": "num",
   "text": "2,340 + 1,280 = ?",
   "ans": 3620,
   "hint": "",
   "sol": [
    "4 tens and 8 tens is 12 tens. That is 3,620."
   ],
   "why": {
    "3520": [
     "12 tens is 1 hundred and 2 tens.",
     "forgot to carry"
    ]
   },
   "skill": "Using bigger numbers",
   "id": "c3",
   "concept": "number.y4.add-subtract"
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
   "t": "Adding",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Taking away",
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
