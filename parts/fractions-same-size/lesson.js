// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Toggle and the Split Loaf",
 "story": {
  "title": "Toggle and the Split Loaf",
  "intro": [
   "The Muddle has settled on Ovenmoor, and nobody in the bakery can tell how much of anything is left.",
   "Toggle ate [1/2] of the long loaf before breakfast and [1/3] of it after breakfast. “I added the tops and I added the bottoms,” says Toggle. “So I’ve only eaten [2/5] of it.”"
  ],
  "ask": "How much do you think Toggle ate? Pick one and watch the loaf.",
  "guesses": [
   "That is Toggle’s answer. Look at the loaf: this is less than half gone. But [1/2] had gone before breakfast even started, so [2/5] can’t be right.",
   "Yes! There is one small piece left. Next, find out why it is exactly [5/6].",
   "That is much less than the [1/2] eaten before breakfast. Eating more can’t make the total smaller."
  ],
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
  "ask": "Add [1/2] + [1/4] by jumping.",
  "lines": [
   [
    4,
    2
   ],
   [
    4,
    3
   ]
  ],
  "steps": [
   "Use one size of jump for everything. Quarters work for both.",
   "[1/2] is the same as 2 quarter jumps. That is where the top line stops.",
   "Now jump [1/4] more: [2/4] + [1/4] = [3/4]. You counted jumps, and the size of the jump never changed."
  ]
 },
 "practice": [
  {
   "k": "cmp",
   "text": "[1/4] + [1/4] = ?",
   "opts": [
    "[2/8]",
    "[1/8]",
    "[2/4]"
   ],
   "ans": 2,
   "hint": "You have two quarters.",
   "sol": [
    "One quarter and another quarter is two quarters."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 500 56\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar in 4 parts with 2 coloured\"><rect x=\"4\" y=\"6\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"64.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"127.0\" y=\"6\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"187.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"250.0\" y=\"6\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"310.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\"></text><rect x=\"373.0\" y=\"6\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"433.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\"></text></svg>",
   "id": "u1",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "Which is bigger?",
   "opts": [
    "[1/2]",
    "[1/4]"
   ],
   "ans": 0,
   "hint": "More slices means smaller slices.",
   "sol": [
    "Halves are bigger than quarters."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 500 104\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar in halves above a bar in quarters\"><rect x=\"4\" y=\"6\" width=\"243.0\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"126\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/2</text><rect x=\"250.0\" y=\"6\" width=\"243.0\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"372\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">1/2</text><rect x=\"4\" y=\"54\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"64.5\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/4</text><rect x=\"127.0\" y=\"54\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"187.5\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">1/4</text><rect x=\"250.0\" y=\"54\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"310.5\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">1/4</text><rect x=\"373.0\" y=\"54\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"433.5\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">1/4</text></svg>",
   "id": "u2",
   "concept": null
  },
  {
   "id": "p13",
   "k": "op",
   "x": [
    1,
    2
   ],
   "o": "+",
   "y": [
    1,
    8
   ],
   "ans": [
    5,
    8
   ],
   "concept": "number.fractions.add-subtract",
   "hint": "Rename [1/2] as eighths. You worked that one out earlier.",
   "bars": [
    [
     4,
     8,
     "a"
    ],
    [
     1,
     8,
     "b"
    ]
   ],
   "sol": [
    "[1/2] = [4/8].",
    "[4/8] + [1/8] = [5/8]."
   ]
  },
  {
   "id": "p5",
   "k": "op",
   "x": [
    1,
    4
   ],
   "o": "+",
   "y": [
    3,
    8
   ],
   "ans": [
    5,
    8
   ],
   "hint": "Leave the eighths alone. Rename [1/4] as eighths.",
   "bars": [
    [
     2,
     8,
     "a"
    ],
    [
     3,
     8,
     "b"
    ]
   ],
   "sol": [
    "[1/4] = [2/8].",
    "[2/8] + [3/8] = [5/8]."
   ],
   "concept": "number.fractions.add-subtract"
  },
  {
   "id": "p6",
   "k": "op",
   "x": [
    5,
    6
   ],
   "o": "−",
   "y": [
    1,
    3
   ],
   "ans": [
    1,
    2
   ],
   "hint": "Rename [1/3] as sixths, subtract, then see if you can simplify.",
   "bars": [
    [
     5,
     6,
     "a"
    ],
    [
     2,
     6,
     "b"
    ]
   ],
   "sol": [
    "[1/3] = [2/6].",
    "[5/6] − [2/6] = [3/6].",
    "Simplify: [3/6] = [1/2]."
   ],
   "concept": "number.fractions.add-subtract"
  }
 ],
 "check": [
  {
   "id": "c1",
   "k": "op",
   "x": [
    3,
    10
   ],
   "o": "+",
   "y": [
    2,
    5
   ],
   "ans": [
    7,
    10
   ],
   "skill": "Adding when one bottom number fits into the other",
   "sol": [
    "[2/5] = [4/10], and [3/10] + [4/10] = [7/10]."
   ],
   "concept": "number.fractions.add-subtract"
  },
  {
   "k": "op",
   "x": [
    7,
    8
   ],
   "y": [
    1,
    4
   ],
   "ans": [
    5,
    8
   ],
   "skill": "Subtracting when one fraction needs renaming",
   "concept": "number.fractions.add-subtract",
   "sol": [
    "[1/4] = [2/8], and [7/8] − [2/8] = [5/8]."
   ],
   "o": "−",
   "id": "c2"
  },
  {
   "k": "op",
   "x": [
    2,
    3
   ],
   "y": [
    2,
    9
   ],
   "ans": [
    8,
    9
   ],
   "skill": "Adding when one fraction needs renaming",
   "concept": "number.fractions.add-subtract",
   "sol": [
    "[2/3] = [6/9], and [6/9] + [2/9] = [8/9]."
   ],
   "o": "+",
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
   "t": "The loaf",
   "steps": [
    "hook",
    "slice"
   ]
  },
  {
   "t": "Rename one",
   "steps": [
    "e5",
    "p13",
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
