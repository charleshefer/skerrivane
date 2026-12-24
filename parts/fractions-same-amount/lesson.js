// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Same Bread, New Name",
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
  "t": "Another way: a ruler",
  "ask": "Equal fractions land on the same spot.",
  "lines": [
   [
    4,
    3
   ],
   [
    8,
    6
   ]
  ],
  "steps": [
   "The top line is cut into quarters. Three jumps gets you to [3/4].",
   "The next line has twice as many jumps, each half as long. You need twice as many of them: 6.",
   "Same spot, two names: [3/4] = [6/8]. To compare two fractions, put them on lines with the same size jumps and see which goes further."
  ]
 },
 "practice": [
  {
   "k": "num",
   "text": "How many quarters make one half?",
   "ans": 2,
   "hint": "Look at the two bars.",
   "sol": [
    "2 quarters are the same as 1 half."
   ],
   "fig": "<svg viewBox=\"0 0 500 104\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar in halves above a bar in quarters\"><rect x=\"4\" y=\"6\" width=\"243.0\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"126\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/2</text><rect x=\"250.0\" y=\"6\" width=\"243.0\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"372\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">1/2</text><rect x=\"4\" y=\"54\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"64.5\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/4</text><rect x=\"127.0\" y=\"54\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"187.5\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/4</text><rect x=\"250.0\" y=\"54\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"310.5\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">1/4</text><rect x=\"373.0\" y=\"54\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"433.5\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">1/4</text></svg>",
   "id": "u1",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "Two dragons share a pie equally. How much does each get?",
   "opts": [
    "a quarter",
    "half",
    "all of it"
   ],
   "ans": 1,
   "hint": "How many equal parts are there?",
   "sol": [
    "2 equal parts, so each gets one half."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "id": "u2",
   "concept": null
  },
  {
   "id": "p1",
   "k": "miss",
   "x": [
    2,
    3
   ],
   "y": [
    null,
    12
   ],
   "ans": 8,
   "hint": "3 × 4 = 12. Whatever you do to the bottom, do to the top.",
   "bars": [
    [
     2,
     3,
     "a"
    ],
    [
     0,
     12,
     "a"
    ]
   ],
   "sol": [
    "3 × 4 = 12, so multiply the top by 4 as well.",
    "2 × 4 = 8, so [2/3] = [8/12]."
   ],
   "concept": "number.fractions.equivalent"
  },
  {
   "id": "p2",
   "k": "miss",
   "x": [
    3,
    4
   ],
   "y": [
    15,
    null
   ],
   "ans": 20,
   "hint": "What do you multiply 3 by to get 15? Do the same to the bottom.",
   "bars": [],
   "sol": [
    "3 × 5 = 15, so multiply the bottom by 5 as well.",
    "4 × 5 = 20, so [3/4] = [15/20]."
   ],
   "concept": "number.fractions.equivalent"
  },
  {
   "id": "p3",
   "k": "simp",
   "x": [
    12,
    18
   ],
   "ans": [
    2,
    3
   ],
   "hint": "What is the biggest number that divides into both 12 and 18?",
   "bars": [
    [
     12,
     18,
     "a"
    ]
   ],
   "sol": [
    "6 divides into both numbers.",
    "12 ÷ 6 = 2 and 18 ÷ 6 = 3, so [12/18] = [2/3]."
   ],
   "concept": "number.fractions.equivalent"
  },
  {
   "id": "p4",
   "k": "cmp",
   "x": [
    3,
    4
   ],
   "y": [
    5,
    8
   ],
   "text": "Toggle has swept [3/4] of the bakery floor. Fennimore has swept [5/8] of a floor the same size. Which is more?",
   "ans": 0,
   "hint": "Cut the quarters into eighths. How many eighths make [3/4]?",
   "bars": [
    [
     3,
     4,
     "a"
    ],
    [
     5,
     8,
     "b"
    ]
   ],
   "sol": [
    "[3/4] = [6/8].",
    "6 eighths is more than 5 eighths, so [3/4] is more."
   ],
   "concept": "number.fractions.equivalent"
  }
 ],
 "check": [
  {
   "id": "c1",
   "k": "miss",
   "x": [
    3,
    5
   ],
   "y": [
    null,
    20
   ],
   "ans": 12,
   "skill": "Finding equivalent fractions",
   "sol": [
    "5 × 4 = 20 and 3 × 4 = 12, so [3/5] = [12/20]."
   ],
   "concept": "number.fractions.equivalent"
  },
  {
   "id": "c2",
   "k": "simp",
   "x": [
    18,
    24
   ],
   "ans": [
    3,
    4
   ],
   "skill": "Simplifying",
   "sol": [
    "Divide both by 6: [18/24] = [3/4]."
   ],
   "concept": "number.fractions.equivalent"
  },
  {
   "id": "c3",
   "k": "cmp",
   "x": [
    5,
    9
   ],
   "y": [
    11,
    18
   ],
   "text": "Which is bigger?",
   "ans": 1,
   "skill": "Comparing",
   "sol": [
    "[5/9] = [10/18], and 11 eighteenths is more than 10 eighteenths, so [11/18] is bigger."
   ],
   "concept": "number.fractions.equivalent"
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
   "t": "New names",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Which is more?",
   "steps": [
    "e1",
    "p4"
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
