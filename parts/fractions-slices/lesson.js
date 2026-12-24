// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Slicing for Beginners",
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
  "ask": "Think of a fraction as a place between 0 and 1.",
  "lines": [
   [
    2,
    1
   ],
   [
    6,
    3
   ]
  ],
  "steps": [
   "The bottom number says how many equal jumps get you from 0 to 1.",
   "The top number says how many jumps you have made.",
   "One jump of [1/2] and three jumps of [1/6] land in the same place. So [1/2] = [3/6]."
  ]
 },
 "practice": [
  {
   "k": "cmp",
   "text": "Which bar shows one half?",
   "opts": [
    "<svg viewBox=\"0 0 500 56\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar in 2 equal parts with 1 coloured\"><rect x=\"4\" y=\"6\" width=\"243.0\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"126\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"250.0\" y=\"6\" width=\"243.0\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"372\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\"></text></svg>",
    "<svg viewBox=\"0 0 500 56\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar in 4 equal parts with 1 coloured\"><rect x=\"4\" y=\"6\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"64.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"127.0\" y=\"6\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"187.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\"></text><rect x=\"250.0\" y=\"6\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"310.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\"></text><rect x=\"373.0\" y=\"6\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"433.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\"></text></svg>",
    "<svg viewBox=\"0 0 500 56\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar in 3 equal parts with 2 coloured\"><rect x=\"4\" y=\"6\" width=\"161.0\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"85\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"168.0\" y=\"6\" width=\"161.0\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"249\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"332.0\" y=\"6\" width=\"161.0\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"413\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\"></text></svg>"
   ],
   "ans": 0,
   "hint": "Half means 1 of 2 equal parts.",
   "sol": [
    "One of 2 equal parts is coloured, so it is one half."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "names": [
    "1 of 2 equal parts",
    "1 of 4 equal parts",
    "2 of 3 equal parts"
   ],
   "rep": "Which bar shows one half?",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "A pie is cut into 4 equal slices. Toggle eats 1. How many are left?",
   "ans": 3,
   "hint": "Take 1 away from 4.",
   "sol": [
    "4 − 1 = 3 slices."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "id": "w1",
   "k": "name",
   "shade": [
    3,
    5
   ],
   "text": "What fraction of this loaf is coloured?",
   "ans": [
    3,
    5
   ],
   "hint": "Count all the slices for the bottom number. Then count the coloured ones for the top.",
   "bars": [],
   "sol": [
    "There are 5 equal slices altogether, so the bottom number is 5.",
    "3 of them are coloured, so it is [3/5]."
   ],
   "concept": "number.y5.fractions"
  },
  {
   "id": "w2",
   "k": "cmp",
   "x": [
    1,
    3
   ],
   "y": [
    1,
    5
   ],
   "text": "Would you get more bread from [1/3] of a loaf or [1/5] of the same loaf?",
   "ans": 0,
   "no": "5 is a bigger number than 3, but think about the slices. Cutting a loaf into 5 makes smaller slices than cutting it into 3.",
   "hint": "Picture sharing the loaf. Do you get more if 3 dragons share it, or if 5 do?",
   "bars": [
    [
     1,
     3,
     "a"
    ],
    [
     1,
     5,
     "b"
    ]
   ],
   "sol": [
    "Thirds come from cutting the loaf into 3. Fifths come from cutting it into 5.",
    "Fewer slices means bigger slices, so [1/3] is more."
   ],
   "concept": "number.y5.fractions"
  },
  {
   "id": "w3",
   "k": "op",
   "x": [
    2,
    7
   ],
   "o": "+",
   "y": [
    3,
    7
   ],
   "text": "Toggle eats [2/7] of a pie, then another [3/7] of it. How much has gone?",
   "ans": [
    5,
    7
   ],
   "hint": "The slices are all the same size, so just count them. 2 slices and 3 more slices.",
   "bars": [
    [
     2,
     7,
     "a"
    ],
    [
     3,
     7,
     "b"
    ]
   ],
   "sol": [
    "Both fractions are sevenths, so the slices are the same size.",
    "Count the slices: [2/7] + [3/7] = [5/7]. The bottom number stays the same."
   ],
   "concept": "number.y5.fractions"
  },
  {
   "id": "w4",
   "k": "miss",
   "x": [
    1,
    2
   ],
   "y": [
    null,
    8
   ],
   "ans": 4,
   "concept": "number.y5.fractions",
   "hint": "The loaf is cut into 8 slices. How many slices make half of it?",
   "bars": [
    [
     1,
     2,
     "a"
    ],
    [
     0,
     8,
     "a"
    ]
   ],
   "sol": [
    "2 × 4 = 8, so multiply the top by 4 as well.",
    "1 × 4 = 4, so [1/2] = [4/8]."
   ]
  }
 ],
 "check": [
  {
   "k": "cmp",
   "x": [
    1,
    6
   ],
   "y": [
    1,
    4
   ],
   "ans": 1,
   "skill": "Knowing what the bottom number means",
   "concept": "number.y5.fractions",
   "sol": [
    "Fewer pieces means bigger pieces, so [1/4] is bigger than [1/6]."
   ],
   "text": "Which is bigger?",
   "no": "Cutting something into 6 makes smaller pieces than cutting it into 4.",
   "id": "c1"
  },
  {
   "k": "miss",
   "x": [
    1,
    2
   ],
   "y": [
    null,
    6
   ],
   "ans": 3,
   "skill": "Finding another name for a half",
   "concept": "number.y5.fractions",
   "sol": [
    "2 × 3 = 6 and 1 × 3 = 3, so [1/2] = [3/6]."
   ],
   "id": "c2"
  },
  {
   "k": "op",
   "x": [
    3,
    8
   ],
   "y": [
    2,
    8
   ],
   "ans": [
    5,
    8
   ],
   "skill": "Counting slices of the same size",
   "concept": "number.y5.fractions",
   "sol": [
    "Both are eighths, so count them: [3/8] + [2/8] = [5/8]."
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
   "t": "Slices",
   "steps": [
    "e4",
    "w1",
    "w2"
   ]
  },
  {
   "t": "Counting",
   "steps": [
    "w3",
    "w4"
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
