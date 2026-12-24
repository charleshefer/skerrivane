// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "The Market Ledger",
 "hosts": [
  "toggle",
  "fennimore",
  "dot"
 ],
 "story": {},
 "examples": [
  {
   "t": "Look before you line up",
   "ask": "3,999 + 2,750 = ?",
   "steps": [
    "Look at the numbers first. 3,999 is nearly 4,000.",
    "Add 4,000 instead: 4,000 + 2,750 = 6,750.",
    "You added 1 too many, so take it off: 6,749.",
    "Subtracting has a trick too. When the numbers are close, count up: from 5,996 to 6,003 is 7."
   ],
   "say": "If it’s one off a nice number, use the nice number.",
   "fig": "<svg viewBox=\"0 0 560 120\" style=\"max-width:560px\" role=\"img\" aria-label=\"A hop of 4,000 from 2,750 to 6,750\"><path d=\"M12 80H548\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M34.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"34\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >2,750</text><path d=\"M526.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"526\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >6,750</text><path d=\"M34.0 70Q280.0 18 526.0 70\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><path d=\"M520.0 58L526.0 70l-10 0\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"280\" y=\"34\" font-size=\"17\" text-anchor=\"middle\" >+ 4,000</text></svg>"
  },
  {
   "t": "Swap across the zeros",
   "ask": "50,000 − 17,362 = ?",
   "steps": [
    "Line up the ones, tens, hundreds and so on.",
    "There is nothing to take 2 from, and nothing next door either. Swap 1 ten thousand all the way along.",
    "50,000 becomes 4 ten thousands, 9 thousands, 9 hundreds, 9 tens and 10 ones.",
    "Now subtract each column: 32,638. Check it by adding back: 32,638 + 17,362 = 50,000."
   ],
   "say": "Borrowing from a long way off. I know the feeling.",
   "fig": "<table class=\"dt\"><tr><th>ten thousands</th><th>thousands</th><th>hundreds</th><th>tens</th><th>ones</th></tr><tr><td>4</td><td>9</td><td>9</td><td>9</td><td>10</td></tr><tr><td>1</td><td>7</td><td>3</td><td>6</td><td>2</td></tr><tr><td>3</td><td>2</td><td>6</td><td>3</td><td>8</td></tr></table>"
  }
 ],
 "alt": {
  "t": "Another way: slide both numbers down",
  "ask": "50,000 − 17,362 = ?",
  "steps": [
   "The gap between two numbers stays the same if you slide both down by 1.",
   "So 50,000 − 17,362 is the same as 49,999 − 17,361.",
   "Now there is nothing to swap: 9 − 1 = 8, 9 − 6 = 3, 9 − 3 = 6, 9 − 7 = 2, 4 − 1 = 3.",
   "The answer is 32,638."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 300 120\" style=\"max-width:300px\" role=\"img\" aria-label=\"49,999 − 17,361 set out in columns\"><g style=\"letter-spacing:4px\"><text x=\"280\" y=\"36\" font-size=\"30\" text-anchor=\"end\" >49,999</text><text x=\"280\" y=\"76\" font-size=\"30\" text-anchor=\"end\" >17,361</text><text x=\"34\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >−</text></g><path d=\"M20 92H284\" stroke=\"#14283c\" stroke-width=\"3\"/></svg>"
 },
 "practice": [
  {
   "k": "num",
   "text": "300 + 200 = ?",
   "ans": 500,
   "hint": "3 hundreds and 2 hundreds.",
   "sol": [
    "3 + 2 = 5, so it is 500."
   ],
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "99 + 5 = ?",
   "ans": 104,
   "hint": "100 + 5, then take 1 off.",
   "sol": [
    "100 + 5 = 105, and 105 − 1 = 104."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "4,998 + 3,460 = ?",
   "ans": 8458,
   "hint": "4,998 is 2 short of a nice number.",
   "sol": [
    "5,000 + 3,460 = 8,460. Take off the extra 2: 8,458."
   ],
   "why": {
    "8462": [
     "You added 2 too many, so take them off instead of adding more.",
     "adjusted the wrong way"
    ],
    "8460": [
     "That uses 5,000. Now take off the extra 2.",
     "stopped one step early"
    ]
   },
   "id": "p1",
   "concept": "number.add-subtract"
  },
  {
   "k": "num",
   "text": "7,004 − 6,995 = ?",
   "ans": 9,
   "hint": "They are very close. Count up from 6,995.",
   "sol": [
    "6,995 to 7,000 is 5, and 4 more makes 9."
   ],
   "why": {
    "11": [
     "Count up: 5 gets you to 7,000, then 4 more.",
     "slipped when counting up"
    ],
    "1009": [
     "Count up from 6,995. How far is it to 7,000?",
     "swapped wrongly when subtracting"
    ]
   },
   "id": "p2",
   "concept": "number.add-subtract"
  },
  {
   "k": "cmp",
   "text": "Which one would be quickest to do in your head?",
   "opts": [
    "6,472 − 2,785",
    "6,000 − 2,999",
    "8,316 + 5,897"
   ],
   "ans": 1,
   "hint": "Look for a number that is nearly a nice round one.",
   "sol": [
    "2,999 is nearly 3,000. 6,000 − 3,000 = 3,000, and 1 more is 3,001."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "That needs swapping in almost every column."
    ],
    "2": [
     "That carries in every column."
    ]
   },
   "id": "p3",
   "concept": "number.add-subtract"
  },
  {
   "k": "num",
   "text": "48,625 + 7,948 = ?",
   "ans": 56573,
   "hint": "Start with the ones: 5 + 8. What do you carry?",
   "sol": [
    "Ones: 13, write 3 and carry 1. Tens: 2 + 4 + 1 = 7.",
    "Hundreds: 6 + 9 = 15, write 5 and carry 1. Thousands: 8 + 7 + 1 = 16, write 6 and carry 1.",
    "Ten thousands: 4 + 1 = 5. The answer is 56,573."
   ],
   "col": [
    48625,
    "+",
    7948
   ],
   "fig": "<svg viewBox=\"0 0 300 120\" style=\"max-width:300px\" role=\"img\" aria-label=\"48,625 + 7,948 set out in columns\"><g style=\"letter-spacing:4px\"><text x=\"280\" y=\"36\" font-size=\"30\" text-anchor=\"end\" >48,625</text><text x=\"280\" y=\"76\" font-size=\"30\" text-anchor=\"end\" >7,948</text><text x=\"34\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >+</text></g><path d=\"M20 92H284\" stroke=\"#14283c\" stroke-width=\"3\"/></svg>",
   "rep": "48,625 + 7,948 = ?",
   "why": {
    "128105": [
     "Line up the ones with the ones, not the left ends.",
     "lined up the wrong columns"
    ]
   },
   "id": "p4",
   "concept": "number.add-subtract"
  },
  {
   "k": "num",
   "text": "60,300 − 24,875 = ?",
   "ans": 35425,
   "hint": "You need a swap for the ones. Where can it come from?",
   "sol": [
    "Swap 1 hundred for 9 tens and 10 ones. 10 − 5 = 5, and 9 − 7 = 2.",
    "2 hundreds take away 8 needs a swap from the 6 ten thousands: 12 − 8 = 4.",
    "9 − 4 = 5, and 5 − 2 = 3. The answer is 35,425."
   ],
   "col": [
    60300,
    "−",
    24875
   ],
   "fig": "<svg viewBox=\"0 0 300 120\" style=\"max-width:300px\" role=\"img\" aria-label=\"60,300 − 24,875 set out in columns\"><g style=\"letter-spacing:4px\"><text x=\"280\" y=\"36\" font-size=\"30\" text-anchor=\"end\" >60,300</text><text x=\"280\" y=\"76\" font-size=\"30\" text-anchor=\"end\" >24,875</text><text x=\"34\" y=\"76\" font-size=\"30\" text-anchor=\"middle\" >−</text></g><path d=\"M20 92H284\" stroke=\"#14283c\" stroke-width=\"3\"/></svg>",
   "rep": "60,300 − 24,875 = ?",
   "id": "p5",
   "concept": "number.add-subtract"
  },
  {
   "k": "num",
   "text": "The market sold 12,460 buns in spring and 9,785 in summer. How many more is that in spring?",
   "ans": 2675,
   "hint": "“How many more” asks for the difference.",
   "sol": [
    "12,460 − 9,785 = 2,675.",
    "Check: 9,785 + 2,675 = 12,460."
   ],
   "col": [
    12460,
    "−",
    9785
   ],
   "why": {
    "22245": [
     "That is the total. “How many more” means subtract.",
     "added instead of subtracting"
    ]
   },
   "id": "p6",
   "concept": "number.add-subtract"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "5,999 + 1,234 = ?",
   "ans": 7233,
   "hint": "",
   "sol": [
    "6,000 + 1,234 = 7,234. Take off the extra 1: 7,233."
   ],
   "col": [
    5999,
    "+",
    1234
   ],
   "why": {
    "7235": [
     "You added 1 too many, so take it off.",
     "adjusted the wrong way"
    ],
    "7234": [
     "That uses 6,000. Now take off the extra 1.",
     "stopped one step early"
    ]
   },
   "skill": "Adding in your head",
   "id": "c1",
   "concept": "number.add-subtract"
  },
  {
   "k": "num",
   "text": "36,587 + 25,846 = ?",
   "ans": 62433,
   "hint": "",
   "sol": [
    "Ones: 13. Tens: 8 + 4 + 1 = 13. Hundreds: 5 + 8 + 1 = 14.",
    "Thousands: 6 + 5 + 1 = 12. Ten thousands: 3 + 2 + 1 = 6. The answer is 62,433."
   ],
   "col": [
    36587,
    "+",
    25846
   ],
   "skill": "Adding in columns",
   "id": "c2",
   "concept": "number.add-subtract"
  },
  {
   "k": "num",
   "text": "40,002 − 15,638 = ?",
   "ans": 24364,
   "hint": "",
   "sol": [
    "Swap 1 ten thousand all the way along: 3, 9, 9, 9 and 12.",
    "12 − 8 = 4, 9 − 3 = 6, 9 − 6 = 3, 9 − 5 = 4, 3 − 1 = 2. The answer is 24,364."
   ],
   "col": [
    40002,
    "−",
    15638
   ],
   "skill": "Subtracting across zeros",
   "id": "c3",
   "concept": "number.add-subtract"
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
   "t": "In your head",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "In columns",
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
