// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Tiny Numbers, Many Times",
 "hosts": [
  "toggle",
  "sprocket",
  "marguerite"
 ],
 "story": {},
 "examples": [
  {
   "t": "Slide the digits",
   "ask": "0.36 × 1000 = ?",
   "steps": [
    "Multiplying by 10 moves each digit one place left. By 100, two places. By 1000, three.",
    "0.36 becomes 3.6, then 36, then 360.",
    "Dividing goes right: 4.5 ÷ 100 = 0.045."
   ],
   "say": "The digits keep their order. They only change seats.",
   "fig": "<table class=\"dt\"><tr><th>step</th><th>number</th></tr><tr><td>start</td><td>0.36</td></tr><tr><td>× 10</td><td>3.6</td></tr><tr><td>× 100</td><td>36</td></tr><tr><td>× 1000</td><td>360</td></tr></table>"
  },
  {
   "t": "Start with whole numbers",
   "ask": "0.7 × 50 = ?",
   "steps": [
    "You know 7 × 5 = 35.",
    "0.7 is ten times smaller than 7. So 0.7 × 5 = 3.5.",
    "50 is ten times bigger than 5. So 0.7 × 50 = 35.",
    "Check with an estimate: 0.7 is a bit less than 1, so the answer should be a bit less than 50."
   ],
   "say": "Get the digits first. Worry about the point second.",
   "fig": "<table class=\"dt\"><tr><th>fact</th><th>answer</th></tr><tr><td>7 × 5</td><td>35</td></tr><tr><td>0.7 × 5</td><td>3.5</td></tr><tr><td>0.7 × 50</td><td>35</td></tr></table>"
  }
 ],
 "alt": {
  "t": "Another way: use cents",
  "ask": "1.35 × 4 = ?",
  "steps": [
   "Pretend it is $1.35, which is 135 cents.",
   "4 lots of 135 cents is 540 cents.",
   "540 cents is $5.40. So 1.35 × 4 = 5.4."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 500 104\" style=\"max-width:500px\" role=\"img\" aria-label=\"Four lots of $1.35 make $5.40\"><rect x=\"4\" y=\"6\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"64.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">$1.35</text><rect x=\"127.0\" y=\"6\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"187.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">$1.35</text><rect x=\"250.0\" y=\"6\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"310.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">$1.35</text><rect x=\"373.0\" y=\"6\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"433.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">$1.35</text><rect x=\"4\" y=\"54\" width=\"489.0\" height=\"42\" rx=\"6\" fill=\"#f6b93b\"/><text x=\"249\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">$5.40</text></svg>"
 },
 "practice": [
  {
   "k": "num",
   "text": "7 × 10 = ?",
   "ans": 70,
   "hint": "7 tens.",
   "sol": [
    "7 tens is 70."
   ],
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "0.5 + 0.5 = ?",
   "ans": 1,
   "hint": "Two halves.",
   "sol": [
    "Two halves make 1 whole."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "0.08 × 100 = ?",
   "ans": 8,
   "hint": "Move each digit two places left.",
   "sol": [
    "0.08 × 10 = 0.8, and × 10 again is 8."
   ],
   "why": {
    "0.8": [
     "That is × 10. Move one more place.",
     "moved the digits one place too few"
    ],
    "80": [
     "That is × 1000.",
     "moved the digits one place too many"
    ]
   },
   "dec": 1,
   "id": "p1",
   "concept": "number.decimals.multiply"
  },
  {
   "k": "num",
   "text": "6.2 ÷ 1000 = ?",
   "ans": 0.0062,
   "hint": "Move each digit three places right.",
   "sol": [
    "6.2 ÷ 10 = 0.62, then 0.062, then 0.0062."
   ],
   "why": {
    "0.062": [
     "That is ÷ 100. Move one more place.",
     "moved the digits one place too few"
    ],
    "6200": [
     "That multiplies.",
     "moved the digits the wrong way"
    ],
    "0.62": [
     "That is ÷ 10. Move two more places.",
     "moved the digits too few places"
    ]
   },
   "dec": 1,
   "id": "p2",
   "concept": "number.decimals.multiply"
  },
  {
   "k": "cmp",
   "text": "? ÷ 10 = 0.45. What is the missing number?",
   "opts": [
    "0.045",
    "4.5",
    "45"
   ],
   "ans": 1,
   "hint": "Undo it. What is the opposite of dividing by 10?",
   "sol": [
    "0.45 × 10 = 4.5."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "Dividing by 10 makes it smaller, so you started with more.",
     "moved the digits the wrong way"
    ],
    "2": [
     "45 ÷ 10 = 4.5.",
     "moved the digits one place too many"
    ]
   },
   "id": "p3",
   "concept": "number.decimals.multiply"
  },
  {
   "k": "num",
   "text": "0.6 × 8 = ?",
   "ans": 4.8,
   "hint": "6 × 8, then make it ten times smaller.",
   "sol": [
    "6 × 8 = 48, so 0.6 × 8 = 4.8."
   ],
   "fig": "<svg viewBox=\"0 0 330 112\" style=\"max-width:330px\" role=\"img\" aria-label=\"8 bars, each with 6 of 10 parts filled\"><rect x=\"6\" y=\"6\" width=\"32\" height=\"100\" fill=\"#fff\"/><rect x=\"6\" y=\"46\" width=\"32\" height=\"60\" fill=\"#1f8a8a\"/><path d=\"M6 6h32v100h-32zM6 16h32M6 26h32M6 36h32M6 46h32M6 56h32M6 66h32M6 76h32M6 86h32M6 96h32\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"1.2\"/><rect x=\"46\" y=\"6\" width=\"32\" height=\"100\" fill=\"#fff\"/><rect x=\"46\" y=\"46\" width=\"32\" height=\"60\" fill=\"#1f8a8a\"/><path d=\"M46 6h32v100h-32zM46 16h32M46 26h32M46 36h32M46 46h32M46 56h32M46 66h32M46 76h32M46 86h32M46 96h32\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"1.2\"/><rect x=\"86\" y=\"6\" width=\"32\" height=\"100\" fill=\"#fff\"/><rect x=\"86\" y=\"46\" width=\"32\" height=\"60\" fill=\"#1f8a8a\"/><path d=\"M86 6h32v100h-32zM86 16h32M86 26h32M86 36h32M86 46h32M86 56h32M86 66h32M86 76h32M86 86h32M86 96h32\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"1.2\"/><rect x=\"126\" y=\"6\" width=\"32\" height=\"100\" fill=\"#fff\"/><rect x=\"126\" y=\"46\" width=\"32\" height=\"60\" fill=\"#1f8a8a\"/><path d=\"M126 6h32v100h-32zM126 16h32M126 26h32M126 36h32M126 46h32M126 56h32M126 66h32M126 76h32M126 86h32M126 96h32\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"1.2\"/><rect x=\"166\" y=\"6\" width=\"32\" height=\"100\" fill=\"#fff\"/><rect x=\"166\" y=\"46\" width=\"32\" height=\"60\" fill=\"#1f8a8a\"/><path d=\"M166 6h32v100h-32zM166 16h32M166 26h32M166 36h32M166 46h32M166 56h32M166 66h32M166 76h32M166 86h32M166 96h32\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"1.2\"/><rect x=\"206\" y=\"6\" width=\"32\" height=\"100\" fill=\"#fff\"/><rect x=\"206\" y=\"46\" width=\"32\" height=\"60\" fill=\"#1f8a8a\"/><path d=\"M206 6h32v100h-32zM206 16h32M206 26h32M206 36h32M206 46h32M206 56h32M206 66h32M206 76h32M206 86h32M206 96h32\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"1.2\"/><rect x=\"246\" y=\"6\" width=\"32\" height=\"100\" fill=\"#fff\"/><rect x=\"246\" y=\"46\" width=\"32\" height=\"60\" fill=\"#1f8a8a\"/><path d=\"M246 6h32v100h-32zM246 16h32M246 26h32M246 36h32M246 46h32M246 56h32M246 66h32M246 76h32M246 86h32M246 96h32\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"1.2\"/><rect x=\"286\" y=\"6\" width=\"32\" height=\"100\" fill=\"#fff\"/><rect x=\"286\" y=\"46\" width=\"32\" height=\"60\" fill=\"#1f8a8a\"/><path d=\"M286 6h32v100h-32zM286 16h32M286 26h32M286 36h32M286 46h32M286 56h32M286 66h32M286 76h32M286 86h32M286 96h32\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"1.2\"/></svg>",
   "why": {
    "48": [
     "That is 6 × 8. 0.6 is ten times smaller.",
     "put the decimal point in the wrong place"
    ],
    "0.48": [
     "That is one place too small. 0.6 is more than half, so the answer is more than 4.",
     "put the decimal point in the wrong place"
    ],
    "8.6": [
     "You added. This one needs multiplying.",
     "added instead of multiplying"
    ]
   },
   "dec": 1,
   "id": "p4",
   "concept": "number.decimals.multiply"
  },
  {
   "k": "num",
   "text": "1.35 × 4 = ?",
   "ans": 5.4,
   "hint": "1 × 4, then 0.35 × 4.",
   "sol": [
    "1 × 4 = 4, and 0.35 × 4 = 1.4. Together that is 5.4."
   ],
   "why": {
    "4.14": [
     "35 hundredths times 4 is 140 hundredths, which is 1.4.",
     "put the decimal point in the wrong place"
    ],
    "540": [
     "That is 135 × 4. 1.35 is a hundred times smaller.",
     "put the decimal point in the wrong place"
    ],
    "54": [
     "1.35 is close to 1, so the answer is close to 4.",
     "put the decimal point in the wrong place"
    ]
   },
   "dec": 1,
   "id": "p5",
   "concept": "number.decimals.multiply"
  },
  {
   "k": "num",
   "text": "A screw weighs 0.09 kg. How much do 30 of them weigh?",
   "ans": 2.7,
   "hint": "9 × 3 is 27. Now think about the size.",
   "sol": [
    "0.09 × 3 = 0.27, and ten times that is 2.7 kg."
   ],
   "unit": "kg",
   "why": {
    "27": [
     "0.09 is less than a tenth, so 30 of them weigh less than 3.",
     "put the decimal point in the wrong place"
    ],
    "0.27": [
     "That is 3 of them. You have 30.",
     "put the decimal point in the wrong place"
    ]
   },
   "dec": 1,
   "id": "p6",
   "concept": "number.decimals.multiply"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "3.07 × 1000 = ?",
   "ans": 3070,
   "hint": "",
   "sol": [
    "3.07 × 10 = 30.7, then 307, then 3070."
   ],
   "why": {
    "307": [
     "That is × 100. Move one more place.",
     "moved the digits one place too few"
    ],
    "3.07": [
     "Adding zeros on the end doesn’t change a decimal.",
     "added zeros to a decimal instead of moving the digits"
    ],
    "3700": [
     "Keep the 0 between the 3 and the 7.",
     "left out a zero"
    ]
   },
   "dec": 1,
   "skill": "Multiplying and dividing by powers of ten",
   "id": "c1",
   "concept": "number.decimals.multiply"
  },
  {
   "k": "num",
   "text": "0.4 × 9 = ?",
   "ans": 3.6,
   "hint": "",
   "sol": [
    "4 × 9 = 36, so 0.4 × 9 = 3.6."
   ],
   "why": {
    "36": [
     "0.4 is ten times smaller than 4.",
     "put the decimal point in the wrong place"
    ],
    "0.36": [
     "0.4 is nearly half, so the answer is nearly half of 9.",
     "put the decimal point in the wrong place"
    ]
   },
   "dec": 1,
   "skill": "Multiplying a decimal by a whole number",
   "id": "c2",
   "concept": "number.decimals.multiply"
  },
  {
   "k": "num",
   "text": "0.06 × 70 = ?",
   "ans": 4.2,
   "hint": "",
   "sol": [
    "6 × 7 = 42, so 0.06 × 7 = 0.42.",
    "70 is ten times bigger, so 0.06 × 70 = 4.2."
   ],
   "why": {
    "0.42": [
     "That is 0.06 × 7. 70 is ten times bigger.",
     "put the decimal point in the wrong place"
    ],
    "42": [
     "0.06 is less than a tenth, so the answer is less than 7.",
     "put the decimal point in the wrong place"
    ]
   },
   "dec": 1,
   "skill": "Using a fact to go bigger",
   "id": "c3",
   "concept": "number.decimals.multiply"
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
   "t": "Powers of ten",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Using a fact you know",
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
