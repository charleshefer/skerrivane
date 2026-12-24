// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "The Honey Problem",
 "story": {
  "mistake": "That is the split loaf mistake: adding the tops and adding the bottoms. Make the pieces the same size first."
 },
 "examples": [
  {
   "t": "Give a fraction a simpler name",
   "ask": "Simplify [8/12].",
   "bars": [
    [
     8,
     12,
     "a"
    ],
    [
     2,
     3,
     "a"
    ]
   ],
   "steps": [
    "Find a number that divides into both 8 and 12. The biggest one is 4.",
    "Divide the top and the bottom by it: 8 ÷ 4 = 2 and 12 ÷ 4 = 3.",
    "So [8/12] = [2/3]. The pieces are bigger and there are fewer of them, but it is the same amount."
   ]
  },
  {
   "t": "Compare two fractions",
   "ask": "Which is bigger, [7/12] or [2/3]?",
   "bars": [
    [
     7,
     12,
     "a"
    ],
    [
     8,
     12,
     "b"
    ]
   ],
   "steps": [
    "Twelfths and thirds are different sizes. Thirds can be cut into twelfths, because 3 × 4 = 12.",
    "Multiply the top and the bottom by 4: [2/3] = [8/12].",
    "Now compare the tops. 8 pieces beats 7 pieces, so [2/3] is bigger."
   ]
  },
  {
   "t": "Add when the pieces are different",
   "ask": "What is [1/2] + [1/3]?",
   "bars": [
    [
     3,
     6,
     "a"
    ],
    [
     2,
     6,
     "b"
    ]
   ],
   "steps": [
    "Find a number that 2 and 3 both go into. 6 works.",
    "Rename both: [1/2] = [3/6] and [1/3] = [2/6].",
    "Add the tops and keep the bottom: [3/6] + [2/6] = [5/6]. The bottom only tells you the size of the pieces."
   ]
  },
  {
   "t": "Subtract with mixed numbers",
   "ask": "What is [3 1/4] − [1 2/3]?",
   "bars": [],
   "steps": [
    "Turn both into improper fractions: [3 1/4] = [13/4] and [1 2/3] = [5/3].",
    "4 and 3 both go into 12: [13/4] = [39/12] and [5/3] = [20/12].",
    "Subtract the tops: [39/12] − [20/12] = [19/12].",
    "12 goes into 19 once with 7 left over, so [19/12] = [1 7/12]."
   ]
  },
  {
   "t": "What the two numbers mean",
   "ask": "What does [3/4] of a loaf look like?",
   "bars": [
    [
     3,
     4,
     "a"
    ]
   ],
   "steps": [
    "The bottom number says how many equal slices the whole loaf was cut into. Here it is 4.",
    "The top number says how many of those slices you have. Here it is 3.",
    "Cutting a loaf into more slices makes each slice smaller. So [1/8] of a loaf is less than [1/4] of it."
   ]
  },
  {
   "t": "Rename one fraction, then add",
   "ask": "What is [1/3] + [1/6]?",
   "bars": [
    [
     2,
     6,
     "a"
    ],
    [
     1,
     6,
     "b"
    ]
   ],
   "steps": [
    "Thirds are bigger slices than sixths. Cut each third in two and you get sixths.",
    "Rename the thirds: [1/3] = [2/6]. The [1/6] is fine as it is.",
    "Now count the slices: [2/6] + [1/6] = [3/6].",
    "3 goes into both numbers, so [3/6] = [1/2]."
   ]
  }
 ],
 "alt": {
  "t": "Another way: a clock",
  "ask": "Add [1 1/2] + [3/4] using hours.",
  "lines": [],
  "steps": [
   "[1 1/2] hours is 90 minutes. [3/4] of an hour is 45 minutes.",
   "Add the minutes: 90 + 45 = 135 minutes.",
   "Take out the whole hours: 135 − 120 = 15, so that is 2 hours and 15 minutes.",
   "15 minutes is [1/4] of an hour. So [1 1/2] + [3/4] = [2 1/4]."
  ]
 },
 "practice": [
  {
   "k": "num",
   "text": "How many halves make 1 whole pie?",
   "ans": 2,
   "hint": "Cut a pie in half. How many pieces?",
   "sol": [
    "2 halves make 1 whole."
   ],
   "fig": "<svg viewBox=\"0 0 500 56\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar in 2 halves\"><rect x=\"4\" y=\"6\" width=\"243.0\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"126\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/2</text><rect x=\"250.0\" y=\"6\" width=\"243.0\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"372\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/2</text></svg>",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "How many halves make 2 whole pies?",
   "ans": 4,
   "hint": "There are 2 halves in each pie.",
   "sol": [
    "2 × 2 = 4 halves."
   ],
   "fig": "<svg viewBox=\"0 0 104 58\" style=\"max-width:104px\" role=\"img\" aria-label=\"2 pies\"><g transform=\"translate(6 10) scale(1)\"><path d=\"M2 20h36l-5 16H7z\" fill=\"#a8622a\"/><path d=\"M0 20C4 8 36 8 40 20z\" fill=\"#e0a04e\"/><path d=\"M14 15l3 3M24 15l-3 3\" stroke=\"#8a4a1e\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(52 10) scale(1)\"><path d=\"M2 20h36l-5 16H7z\" fill=\"#a8622a\"/><path d=\"M0 20C4 8 36 8 40 20z\" fill=\"#e0a04e\"/><path d=\"M14 15l3 3M24 15l-3 3\" stroke=\"#8a4a1e\" stroke-width=\"3\" stroke-linecap=\"round\"/></g></svg>",
   "id": "u2",
   "concept": null
  },
  {
   "id": "p10",
   "k": "op",
   "x": [
    2,
    3
   ],
   "o": "+",
   "y": [
    3,
    4
   ],
   "ans": [
    17,
    12
   ],
   "hint": "Use twelfths. Your answer will be more than one whole.",
   "bars": [
    [
     8,
     12,
     "a"
    ],
    [
     9,
     12,
     "b"
    ]
   ],
   "sol": [
    "[2/3] = [8/12] and [3/4] = [9/12].",
    "[8/12] + [9/12] = [17/12].",
    "[17/12] = [1 5/12]."
   ],
   "text": "The buns need [2/3] of a jar of honey. Toggle needs [3/4] of a jar, for reasons. How many jars is that altogether?",
   "concept": "number.fractions.add-any"
  },
  {
   "id": "p11",
   "k": "op",
   "x": [
    5,
    2
   ],
   "o": "+",
   "y": [
    5,
    3
   ],
   "text": "[2 1/2] + [1 2/3]",
   "ans": [
    25,
    6
   ],
   "hint": "Add the whole numbers, then add the fractions. The fractions make more than one whole.",
   "bars": [],
   "sol": [
    "Add the whole numbers: 2 + 1 = 3.",
    "Add the fractions: [1/2] + [2/3] = [3/6] + [4/6] = [7/6] = [1 1/6].",
    "Put them together: 3 + [1 1/6] = [4 1/6]."
   ],
   "concept": "number.fractions.add-any"
  },
  {
   "id": "p12",
   "k": "op",
   "x": [
    5,
    4
   ],
   "o": "−",
   "y": [
    5,
    6
   ],
   "text": "A jug holds [1 1/4] litres of milk. Toggle drinks [5/6] of a litre. How many litres are left?",
   "ans": [
    5,
    12
   ],
   "hint": "Turn [1 1/4] into an improper fraction first. How many quarters is it?",
   "bars": [
    [
     10,
     12,
     "b"
    ]
   ],
   "sol": [
    "[1 1/4] = [5/4] = [15/12], and [5/6] = [10/12].",
    "[15/12] − [10/12] = [5/12] of a litre."
   ],
   "concept": "number.fractions.add-any"
  }
 ],
 "check": [
  {
   "id": "c1",
   "k": "op",
   "x": [
    7,
    4
   ],
   "o": "+",
   "y": [
    12,
    5
   ],
   "text": "[1 3/4] + [2 2/5]",
   "ans": [
    83,
    20
   ],
   "skill": "Adding mixed numbers",
   "sol": [
    "[3/4] + [2/5] = [15/20] + [8/20] = [23/20] = [1 3/20].",
    "Add the whole numbers: 1 + 2 = 3, and 3 + [1 3/20] = [4 3/20]."
   ],
   "concept": "number.fractions.add-any"
  },
  {
   "k": "op",
   "x": [
    5,
    6
   ],
   "y": [
    1,
    2
   ],
   "ans": [
    4,
    3
   ],
   "skill": "Adding past one whole",
   "concept": "number.fractions.add-any",
   "sol": [
    "[1/2] = [3/6], and [5/6] + [3/6] = [8/6].",
    "[8/6] = [4/3] = [1 1/3]."
   ],
   "o": "+",
   "id": "c2"
  },
  {
   "k": "op",
   "x": [
    5,
    2
   ],
   "y": [
    4,
    3
   ],
   "ans": [
    7,
    6
   ],
   "skill": "Subtracting mixed numbers",
   "concept": "number.fractions.add-any",
   "sol": [
    "[2 1/2] = [5/2] = [15/6] and [1 1/3] = [4/3] = [8/6].",
    "[15/6] − [8/6] = [7/6] = [1 1/6]."
   ],
   "o": "−",
   "text": "[2 1/2] − [1 1/3]",
   "id": "c3"
  }
 ],
 "stretch": [
  {
   "id": "s1",
   "k": "free",
   "rule": "between",
   "text": "Find a fraction that is bigger than [1/2] but smaller than [2/3].",
   "hint": "[1/2] = [6/12] and [2/3] = [8/12]. What sits between them?",
   "sol": [
    "[1/2] = [6/12] and [2/3] = [8/12], so [7/12] fits. There are endless others, such as [3/5] and [5/8]."
   ],
   "concept": "number.fractions.equivalent"
  },
  {
   "id": "s2",
   "k": "free",
   "rule": "small",
   "text": "Four flour sacks are labelled 1, 2, 3 and 4. Use each number once to make two fractions. What is the smallest total you can get when you add them?",
   "hint": "To keep a fraction small, put small digits on top and big digits on the bottom. There are two ways to pair them. Test both.",
   "ans": [
    5,
    6
   ],
   "sol": [
    "Put 1 and 2 on top, and 3 and 4 on the bottom. That leaves two totals to compare.",
    "[1/4] + [2/3] = [3/12] + [8/12] = [11/12].",
    "[1/3] + [2/4] = [4/12] + [6/12] = [10/12] = [5/6], which is smaller."
   ],
   "concept": "number.fractions.add-any"
  },
  {
   "id": "s3",
   "k": "free",
   "rule": "tank",
   "text": "The water barrel is [2/3] full. Toggle hiccups a spark into the flour. Putting it out takes 150 litres and leaves the barrel [1/4] full. What fraction of the barrel was used? (Bonus: how many litres does a full barrel hold?)",
   "hint": "The part they used is the difference between [2/3] and [1/4].",
   "ans": [
    5,
    12
   ],
   "sol": [
    "[2/3] − [1/4] = [8/12] − [3/12] = [5/12].",
    "Bonus: 5 twelfths is 150 litres, so one twelfth is 150 ÷ 5 = 30 litres. A full barrel is 30 × 12 = 360 litres."
   ],
   "concept": "number.fractions.add-any"
  }
 ],
 "chapters": [
  {
   "t": "Warm up",
   "steps": [
    "u1",
    "u2"
   ]
  },
  {
   "t": "Past one whole",
   "steps": [
    "e3",
    "p10",
    "p11",
    "p12"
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
  },
  {
   "t": "Dares",
   "steps": [
    "s1",
    "s2",
    "s3",
    "end"
   ]
  }
 ]
};
