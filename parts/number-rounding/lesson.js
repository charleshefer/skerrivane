// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Near Enough",
 "hosts": [
  "toggle",
  "dot",
  "fennimore"
 ],
 "story": {},
 "examples": [
  {
   "t": "Which end is closer?",
   "ask": "Round 47,362 to the nearest thousand.",
   "steps": [
    "Find the two thousands it sits between: 47,000 and 48,000.",
    "Halfway is 47,500. The number is before that, so it is closer to 47,000.",
    "The short cut: look at one digit to the right of the place you are rounding to. 5 or more rounds up. Less than 5 rounds down.",
    "Here that digit is 3, so it rounds down to 47,000."
   ],
   "say": "Halfway goes up. I didn’t make the rule.",
   "fig": "<svg viewBox=\"0 0 560 120\" style=\"max-width:560px\" role=\"img\" aria-label=\"A number line from 47,000 to 48,000 with 47,362 marked\"><path d=\"M12 80H548\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M34.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"34\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >47,000</text><path d=\"M83.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M132.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M181.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M230.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M280.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"280\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >47,500</text><path d=\"M329.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M378.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M427.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M476.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M526.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"526\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >48,000</text><circle cx=\"212.1\" cy=\"80\" r=\"8\" fill=\"#d9633b\"/><text x=\"212.104\" y=\"56\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\">47,362</text></svg>"
  },
  {
   "t": "Estimate before you work it out",
   "ask": "About how much is 398 × 21?",
   "steps": [
    "Round each number to something friendly: 398 is close to 400 and 21 is close to 20.",
    "400 × 20 = 8,000, so the answer is somewhere near 8,000.",
    "If your exact answer comes out as 835 or 83,580, you know that something slipped. (It is 8,358.)"
   ],
   "say": "I’m always roughly right."
  }
 ],
 "alt": {
  "t": "Another way: roll down the hill",
  "ask": "Round 7,380 to the nearest thousand.",
  "steps": [
   "Picture a hill between 7,000 and 8,000. The top of the hill is 7,500.",
   "Put a ball at 7,380. It hasn’t reached the top, so it rolls back to 7,000.",
   "A ball at 7,620 would roll on to 8,000. A ball exactly on the top always rolls forward."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 420 130\" style=\"max-width:420px\" role=\"img\" aria-label=\"A hill from 7,000 to 8,000 with a ball at 7,380 on the left slope\"><path d=\"M20 110Q110 110 210 30Q310 110 400 110Z\" fill=\"#1f8a8a\"/><circle cx=\"150\" cy=\"66\" r=\"12\" fill=\"#d9633b\"/><text x=\"40\" y=\"128\" font-size=\"16\" text-anchor=\"middle\" >7,000</text><text x=\"210\" y=\"22\" font-size=\"16\" text-anchor=\"middle\" >7,500</text><text x=\"385\" y=\"128\" font-size=\"16\" text-anchor=\"middle\" >8,000</text><text x=\"132\" y=\"48\" font-size=\"16\" text-anchor=\"middle\" >7,380</text></svg>"
 },
 "practice": [
  {
   "k": "cmp",
   "text": "Is 38 closer to 30 or to 40?",
   "opts": [
    "30",
    "40"
   ],
   "ans": 1,
   "hint": "How far is it to each one?",
   "sol": [
    "38 is only 2 away from 40."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 560 120\" style=\"max-width:560px\" role=\"img\" aria-label=\"A number line from 30 to 40 with 38 marked\"><path d=\"M12 80H548\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M34.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"34\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >30</text><path d=\"M83.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M132.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M181.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M230.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M280.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"280\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >35</text><path d=\"M329.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M378.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M427.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M476.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M526.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"526\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >40</text><circle cx=\"427.6\" cy=\"80\" r=\"8\" fill=\"#d9633b\"/><text x=\"427.6\" y=\"56\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\">38</text></svg>",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "Round 62 to the nearest ten.",
   "ans": 60,
   "hint": "Is it closer to 60 or to 70?",
   "sol": [
    "62 is 2 away from 60 and 8 away from 70."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "Round 6,483 to the nearest hundred.",
   "ans": 6500,
   "hint": "Which two hundreds is it between?",
   "sol": [
    "It is between 6,400 and 6,500. The next digit is 8, so it rounds up to 6,500."
   ],
   "fig": "<svg viewBox=\"0 0 560 120\" style=\"max-width:560px\" role=\"img\" aria-label=\"A number line from 6,400 to 6,500 with 6,483 marked\"><path d=\"M12 80H548\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M34.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"34\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >6,400</text><path d=\"M83.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M132.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M181.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M230.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M280.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"280\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >6,450</text><path d=\"M329.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M378.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M427.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M476.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M526.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"526\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >6,500</text><circle cx=\"442.4\" cy=\"80\" r=\"8\" fill=\"#d9633b\"/><text x=\"442.36\" y=\"56\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\">6,483</text></svg>",
   "why": {
    "6400": [
     "83 is more than halfway to the next hundred.",
     "rounded the wrong way"
    ],
    "6000": [
     "That is the nearest thousand.",
     "rounded to the wrong place"
    ],
    "6480": [
     "That is the nearest ten.",
     "rounded to the wrong place"
    ],
    "500": [
     "Keep the thousands. Round the whole number.",
     "lost part of the number when rounding"
    ]
   },
   "id": "p1",
   "concept": "number.rounding"
  },
  {
   "k": "num",
   "text": "Round 2,749,000 to the nearest hundred thousand.",
   "ans": 2700000,
   "hint": "The hundred thousands digit is 7. Look at the digit after it.",
   "sol": [
    "The digit after the 7 is 4, so it rounds down to 2,700,000."
   ],
   "why": {
    "2800000": [
     "49 thousand is not quite halfway to the next hundred thousand.",
     "rounded the wrong way"
    ],
    "3000000": [
     "That is the nearest million.",
     "rounded to the wrong place"
    ],
    "2750000": [
     "That is the nearest ten thousand.",
     "rounded to the wrong place"
    ]
   },
   "id": "p2",
   "concept": "number.rounding"
  },
  {
   "k": "num",
   "text": "Round 3.47 to the nearest tenth.",
   "ans": 3.5,
   "hint": "It is between 3.4 and 3.5.",
   "sol": [
    "The next digit is 7, so it rounds up to 3.5."
   ],
   "fig": "<svg viewBox=\"0 0 560 120\" style=\"max-width:560px\" role=\"img\" aria-label=\"A number line from 3.4 to 3.5 with 3.47 marked\"><path d=\"M12 80H548\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M34.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"34\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >3.4</text><path d=\"M83.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M132.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M181.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M230.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M280.0 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M329.2 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M378.4 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M427.6 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M476.8 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M526.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"526\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >3.5</text><circle cx=\"378.4\" cy=\"80\" r=\"8\" fill=\"#d9633b\"/><text x=\"378.4\" y=\"56\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\">3.47</text></svg>",
   "why": {
    "3.4": [
     "3.47 is closer to 3.5 than to 3.4.",
     "rounded the wrong way"
    ],
    "3": [
     "That is the nearest whole number.",
     "rounded to the wrong place"
    ]
   },
   "dec": 1,
   "id": "p3",
   "concept": "number.rounding"
  },
  {
   "k": "num",
   "text": "Round 7.96 to the nearest tenth.",
   "ans": 8,
   "hint": "One more tenth after 7.9 is what?",
   "sol": [
    "It is between 7.9 and 8.0. The next digit is 6, so it rounds up to 8.0.",
    "8.0 is the same amount as 8."
   ],
   "why": {
    "7.9": [
     "The next digit is 6, so it rounds up.",
     "rounded the wrong way"
    ],
    "7.1": [
     "One more than 9 tenths makes a new whole.",
     "lost a whole when rounding up"
    ]
   },
   "dec": 1,
   "id": "p4",
   "concept": "number.rounding"
  },
  {
   "k": "cmp",
   "text": "Which is the best estimate for 612 × 29?",
   "opts": [
    "1,800",
    "12,000",
    "18,000",
    "180,000"
   ],
   "ans": 2,
   "hint": "Round to 600 and 30.",
   "sol": [
    "600 × 30 = 18,000."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "600 × 30 is 6 × 3 with three zeros after it.",
     "lost a zero when estimating"
    ],
    "1": [
     "29 is much closer to 30 than to 20.",
     "rounded the wrong way"
    ],
    "3": [
     "600 × 30 is 6 × 3 with three zeros after it.",
     "put in an extra zero when estimating"
    ]
   },
   "id": "p5",
   "concept": "number.rounding"
  },
  {
   "k": "cmp",
   "text": "Toggle says 0.73 + 0.8 + 0.999 = 3.529. How do you know that is wrong?",
   "opts": [
    "The answer should end in 9",
    "Each number is less than 1, so the total is less than 3",
    "0.999 is bigger than 1"
   ],
   "ans": 1,
   "hint": "Is each of those numbers more than 1 or less than 1?",
   "sol": [
    "Three numbers that are each less than 1 can’t reach 3.",
    "The real answer is 2.529."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "It does end in 9. Look at the size instead."
    ],
    "2": [
     "0.999 is a tiny bit less than 1.",
     "misread the size of a decimal"
    ]
   },
   "id": "p6",
   "concept": "number.rounding"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "Round 85,617 to the nearest thousand.",
   "ans": 86000,
   "hint": "",
   "sol": [
    "The next digit is 6, so it rounds up to 86,000."
   ],
   "why": {
    "85000": [
     "617 is more than halfway to the next thousand.",
     "rounded the wrong way"
    ],
    "90000": [
     "That is the nearest ten thousand.",
     "rounded to the wrong place"
    ],
    "85600": [
     "That is the nearest hundred.",
     "rounded to the wrong place"
    ]
   },
   "skill": "Rounding whole numbers",
   "id": "c1",
   "concept": "number.rounding"
  },
  {
   "k": "num",
   "text": "Round 12.83 to the nearest whole number.",
   "ans": 13,
   "hint": "",
   "sol": [
    "The first digit after the point is 8, so it rounds up to 13."
   ],
   "why": {
    "12": [
     "12.83 is closer to 13 than to 12.",
     "rounded the wrong way"
    ],
    "12.8": [
     "That is the nearest tenth.",
     "rounded to the wrong place"
    ]
   },
   "dec": 1,
   "skill": "Rounding decimals",
   "id": "c2",
   "concept": "number.rounding"
  },
  {
   "k": "cmp",
   "text": "Which is the best estimate for 4,917 ÷ 5?",
   "opts": [
    "1,000",
    "100",
    "25,000"
   ],
   "ans": 0,
   "hint": "",
   "sol": [
    "4,917 is close to 5,000, and 5,000 ÷ 5 = 1,000."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "1": [
     "5,000 ÷ 5 is 5 thousands shared by 5.",
     "lost a zero when estimating"
    ],
    "2": [
     "That multiplies. This one is a division.",
     "multiplied instead of dividing"
    ]
   },
   "skill": "Estimating an answer",
   "id": "c3",
   "concept": "number.rounding"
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
   "t": "Rounding",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3",
    "p4"
   ]
  },
  {
   "t": "Estimating",
   "steps": [
    "e1",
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
