// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "The Missing Number",
 "hosts": [
  "marguerite",
  "toggle",
  "dot"
 ],
 "story": {},
 "examples": [
  {
   "t": "Equals means the same on both sides",
   "ask": "Is 40 + 5 = 50 − 5 true?",
   "steps": [
    "The = sign is a balance. Both sides must weigh the same.",
    "Left side: 40 + 5 = 45.",
    "Right side: 50 − 5 = 45.",
    "They match, so it is true."
   ],
   "say": "Same on both sides, or it tips.",
   "fig": "<svg viewBox=\"0 0 420 184\" style=\"max-width:420px\" role=\"img\" aria-label=\"Scales with 40 + 5 on the left and 50 − 5 on the right\"><path d=\"M210 30V168\" stroke=\"#14283c\" stroke-width=\"8\"/><path d=\"M160 174h100\" stroke=\"#14283c\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M70 44L350 44\" stroke=\"#14283c\" stroke-width=\"7\" stroke-linecap=\"round\"/><circle cx=\"210\" cy=\"44\" r=\"10\" fill=\"#f6b93b\"/><path d=\"M70 44L24 100M70 44L116 100\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M10 100h120q-10 38 -60 38t-60 -38z\" fill=\"#1f8a8a\"/><text x=\"70\" y=\"123\" font-size=\"22\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">40 + 5</text><path d=\"M350 44L304 100M350 44L396 100\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M290 100h120q-10 38 -60 38t-60 -38z\" fill=\"#1f8a8a\"/><text x=\"350\" y=\"123\" font-size=\"22\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">50 − 5</text></svg>"
  },
  {
   "t": "Undo it to find the gap",
   "ask": "⬜ − 30 = 50",
   "steps": [
    "Something had 30 taken off, and 50 was left.",
    "Undo it. Put the 30 back: 50 + 30 = 80.",
    "Check: 80 − 30 = 50. True."
   ],
   "say": "Do the opposite. Everything undoes, if you are patient.",
   "fig": "<svg viewBox=\"0 0 480 116\" style=\"max-width:480px\" role=\"img\" aria-label=\"A jump of 30 from 50 to 80\"><path d=\"M20 78H460\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M40.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"40\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">50</text><path d=\"M440.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"440\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">80</text><path d=\"M44.0 68Q240.0 22 436.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"240\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >put back 30</text></svg>"
  }
 ],
 "alt": {
  "t": "Another way: draw a bar",
  "ask": "18 + ⬜ = 30",
  "steps": [
   "Draw a long bar for the total: 30.",
   "Underneath, draw a part for 18. The rest is the gap.",
   "30 − 18 = 12, so the gap is 12."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 500 104\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar of 30 above parts of 18 and a gap\"><rect x=\"4\" y=\"6\" width=\"489.0\" height=\"42\" rx=\"6\" fill=\"#f6b93b\"/><text x=\"249\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">30</text><rect x=\"4\" y=\"54\" width=\"292.2\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"150.6\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">18</text><rect x=\"299.2\" y=\"54\" width=\"193.8\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"396.6\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">?</text></svg>"
 },
 "practice": [
  {
   "k": "cmp",
   "text": "Which is bigger?",
   "opts": [
    "6",
    "9"
   ],
   "ans": 1,
   "hint": "Count up from 6.",
   "sol": [
    "9 comes after 6, so it is bigger."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "⬜ + 2 = 5. What is missing?",
   "ans": 3,
   "hint": "What goes with 2 to make 5?",
   "sol": [
    "3 + 2 = 5."
   ],
   "rep": "? + 2 = 5",
   "id": "u2",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "6 + 7 = 13. True or false?",
   "opts": [
    "true",
    "false"
   ],
   "ans": 0,
   "hint": "Work out 6 + 7.",
   "sol": [
    "6 + 7 is 13, so it is true."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "id": "p1",
   "concept": "algebra.y4.number-sentences"
  },
  {
   "k": "cmp",
   "text": "Which sign fits? 30 + 5 ⬜ 40",
   "opts": [
    ">",
    "<",
    "="
   ],
   "ans": 1,
   "hint": "Work out the left side first.",
   "sol": [
    "35 is less than 40, so it is <."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "rep": "Which sign fits? 30 + 5 ? 40",
   "why": {
    "0": [
     "30 + 5 is 35.",
     "picked the sign the wrong way round"
    ],
    "2": [
     "30 + 5 is 35."
    ]
   },
   "id": "p2",
   "concept": "algebra.y4.number-sentences"
  },
  {
   "k": "cmp",
   "text": "11 × 7 = 78. True or false?",
   "opts": [
    "true",
    "false"
   ],
   "ans": 1,
   "hint": "10 sevens and 1 more seven.",
   "sol": [
    "70 + 7 = 77, not 78. So it is false."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "Work out 10 × 7, then add 7.",
     "did not check the sum"
    ]
   },
   "id": "p3",
   "concept": "algebra.y4.number-sentences"
  },
  {
   "k": "num",
   "text": "25 + ⬜ = 40",
   "ans": 15,
   "hint": "Count up from 25 to 40.",
   "sol": [
    "40 − 25 = 15."
   ],
   "rep": "25 + ? = 40",
   "why": {
    "65": [
     "40 is the total, not a part.",
     "added instead of undoing"
    ]
   },
   "id": "p4",
   "concept": "algebra.y4.number-sentences"
  },
  {
   "k": "num",
   "text": "⬜ ÷ 10 = 12",
   "ans": 120,
   "hint": "Undo the dividing.",
   "sol": [
    "12 × 10 = 120."
   ],
   "rep": "? ÷ 10 = 12",
   "why": {
    "1.2": [
     "You started with more than 12.",
     "divided instead of undoing"
    ],
    "22": [
     "Undo ÷ with ×.",
     "added instead of multiplying"
    ]
   },
   "dec": 1,
   "id": "p5",
   "concept": "algebra.y4.number-sentences"
  },
  {
   "k": "num",
   "text": "4,200 − ⬜ = 4,001",
   "ans": 199,
   "hint": "How far is it from 4,001 to 4,200?",
   "sol": [
    "4,200 − 4,001 = 199."
   ],
   "rep": "4,200 − ? = 4,001",
   "why": {
    "201": [
     "4,001 + 201 is 4,202.",
     "slipped when counting up"
    ],
    "8201": [
     "How much was taken off?",
     "added instead of subtracting"
    ]
   },
   "id": "p6",
   "concept": "algebra.y4.number-sentences"
  }
 ],
 "check": [
  {
   "k": "cmp",
   "text": "8 × 6 = 50 − 2. True or false?",
   "opts": [
    "true",
    "false"
   ],
   "ans": 0,
   "hint": "",
   "sol": [
    "8 × 6 is 48 and 50 − 2 is 48. True."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "1": [
     "Work out both sides.",
     "did not work out both sides"
    ]
   },
   "skill": "Checking a number sentence",
   "id": "c1",
   "concept": "algebra.y4.number-sentences"
  },
  {
   "k": "num",
   "text": "⬜ − 40 = 35",
   "ans": 75,
   "hint": "",
   "sol": [
    "35 + 40 = 75."
   ],
   "rep": "? − 40 = 35",
   "why": {
    "5": [
     "Something had 40 taken off. You started with more.",
     "subtracted instead of undoing"
    ]
   },
   "skill": "Finding a missing number",
   "id": "c2",
   "concept": "algebra.y4.number-sentences"
  },
  {
   "k": "num",
   "text": "⬜ × 5 = 45",
   "ans": 9,
   "hint": "",
   "sol": [
    "45 ÷ 5 = 9."
   ],
   "rep": "? × 5 = 45",
   "why": {
    "40": [
     "Undo × with ÷.",
     "subtracted instead of dividing"
    ],
    "225": [
     "Undo × with ÷.",
     "multiplied instead of undoing"
    ]
   },
   "skill": "Missing numbers in times",
   "id": "c3",
   "concept": "algebra.y4.number-sentences"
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
   "t": "True or false?",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Fill the gap",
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
