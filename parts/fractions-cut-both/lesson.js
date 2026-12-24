// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Neither One Fits",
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
  "ask": "Add [1/3] + [1/4] using an hour.",
  "lines": [],
  "steps": [
   "An hour has 60 minutes. [1/3] of an hour is 20 minutes and [1/4] of an hour is 15 minutes.",
   "Minutes are all the same size, so add them: 20 + 15 = 35 minutes.",
   "Every 5 minutes is [1/12] of an hour, and 35 ÷ 5 = 7. So [1/3] + [1/4] = [7/12]."
  ]
 },
 "practice": [
  {
   "k": "cmp",
   "text": "[1/5] + [2/5] = ?",
   "opts": [
    "[3/5]",
    "[3/10]",
    "[2/5]"
   ],
   "ans": 0,
   "hint": "Count the fifths.",
   "sol": [
    "1 fifth and 2 fifths make 3 fifths."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 500 56\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar in 5 parts with 3 coloured\"><rect x=\"4\" y=\"6\" width=\"95.4\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"52.2\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"102.4\" y=\"6\" width=\"95.4\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"150.6\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"200.8\" y=\"6\" width=\"95.4\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"249\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"299.20000000000005\" y=\"6\" width=\"95.4\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"347.4\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\"></text><rect x=\"397.6\" y=\"6\" width=\"95.4\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"445.8\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\"></text></svg>",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "What is the first number in both the 2 times table and the 3 times table?",
   "ans": 6,
   "hint": "2, 4, 6… and 3, 6, 9…",
   "sol": [
    "2, 4, 6 and 3, 6. The first one in both is 6."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "id": "p7",
   "k": "op",
   "x": [
    1,
    4
   ],
   "o": "+",
   "y": [
    2,
    3
   ],
   "ans": [
    11,
    12
   ],
   "hint": "Count in fours: 4, 8, 12. Which of those does 3 go into?",
   "bars": [
    [
     3,
     12,
     "a"
    ],
    [
     8,
     12,
     "b"
    ]
   ],
   "sol": [
    "4 and 3 both go into 12.",
    "[1/4] = [3/12] and [2/3] = [8/12].",
    "[3/12] + [8/12] = [11/12]."
   ],
   "concept": "number.fractions.add-any"
  },
  {
   "id": "p8",
   "k": "op",
   "x": [
    3,
    4
   ],
   "o": "−",
   "y": [
    1,
    6
   ],
   "ans": [
    7,
    12
   ],
   "hint": "24 would work, but there is a smaller number that 4 and 6 both go into.",
   "bars": [
    [
     9,
     12,
     "a"
    ],
    [
     2,
     12,
     "b"
    ]
   ],
   "sol": [
    "4 and 6 both go into 12.",
    "[3/4] = [9/12] and [1/6] = [2/12].",
    "[9/12] − [2/12] = [7/12]."
   ],
   "concept": "number.fractions.add-any"
  },
  {
   "id": "p9",
   "k": "op",
   "x": [
    2,
    5
   ],
   "o": "+",
   "y": [
    1,
    2
   ],
   "text": "A sack of flour is [2/5] oat and [1/2] rye. The rest is pepper, which explains the sneezing. What fraction is oat and rye together?",
   "ans": [
    9,
    10
   ],
   "hint": "Which number do 5 and 2 both go into?",
   "bars": [
    [
     4,
     10,
     "a"
    ],
    [
     5,
     10,
     "b"
    ]
   ],
   "sol": [
    "5 and 2 both go into 10.",
    "[2/5] = [4/10] and [1/2] = [5/10].",
    "[4/10] + [5/10] = [9/10]. Only [1/10] is pepper."
   ],
   "concept": "number.fractions.add-any"
  }
 ],
 "check": [
  {
   "k": "op",
   "x": [
    1,
    5
   ],
   "y": [
    2,
    3
   ],
   "ans": [
    13,
    15
   ],
   "skill": "Adding when both fractions need renaming",
   "concept": "number.fractions.add-any",
   "sol": [
    "[1/5] = [3/15] and [2/3] = [10/15].",
    "[3/15] + [10/15] = [13/15]."
   ],
   "o": "+",
   "id": "c1"
  },
  {
   "id": "c2",
   "k": "op",
   "x": [
    5,
    6
   ],
   "o": "−",
   "y": [
    3,
    8
   ],
   "ans": [
    11,
    24
   ],
   "skill": "Subtracting when both fractions need renaming",
   "sol": [
    "[5/6] = [20/24] and [3/8] = [9/24].",
    "[20/24] − [9/24] = [11/24]."
   ],
   "concept": "number.fractions.add-any"
  },
  {
   "k": "op",
   "x": [
    1,
    2
   ],
   "y": [
    2,
    5
   ],
   "ans": [
    1,
    10
   ],
   "skill": "Subtracting when both fractions need renaming",
   "concept": "number.fractions.add-any",
   "sol": [
    "[1/2] = [5/10] and [2/5] = [4/10].",
    "[5/10] − [4/10] = [1/10]."
   ],
   "o": "−",
   "id": "c3"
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
   "t": "Cut both",
   "steps": [
    "e2",
    "p7",
    "p8",
    "p9"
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
