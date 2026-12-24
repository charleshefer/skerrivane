// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Which Way Does It Tip?",
 "hosts": [
  "marguerite",
  "fennimore",
  "toggle"
 ],
 "story": {},
 "examples": [
  {
   "t": "Look before you work it out",
   "ask": "Which sign fits? 256 + 98 ⬜ 256 + 75",
   "steps": [
    "Both sides have 256. That part is the same.",
    "So only look at 98 and 75.",
    "98 is bigger, so the left side is bigger: >.",
    "You didn’t have to add anything."
   ],
   "say": "Lazy? No. Clever.",
   "fig": "<svg viewBox=\"0 0 420 184\" style=\"max-width:420px\" role=\"img\" aria-label=\"Scales with 256 + 98 on the left and 256 + 75 on the right\"><path d=\"M210 30V168\" stroke=\"#14283c\" stroke-width=\"8\"/><path d=\"M160 174h100\" stroke=\"#14283c\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M70 58L350 30\" stroke=\"#14283c\" stroke-width=\"7\" stroke-linecap=\"round\"/><circle cx=\"210\" cy=\"44\" r=\"10\" fill=\"#f6b93b\"/><path d=\"M70 58L24 114M70 58L116 114\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M10 114h120q-10 38 -60 38t-60 -38z\" fill=\"#1f8a8a\"/><text x=\"70\" y=\"137\" font-size=\"22\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">256 + 98</text><path d=\"M350 30L304 86M350 30L396 86\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M290 86h120q-10 38 -60 38t-60 -38z\" fill=\"#1f8a8a\"/><text x=\"350\" y=\"109\" font-size=\"22\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">256 + 75</text></svg>"
  },
  {
   "t": "Big numbers, small jump",
   "ask": "999,999 − ⬜ = 899,999",
   "steps": [
    "Compare the two numbers one digit at a time.",
    "Only one digit changed: 9 hundred thousands became 8.",
    "So 100,000 was taken away."
   ],
   "say": "Find the thread that moved.",
   "fig": "<table class=\"dt\"><tr><th>before</th><th>after</th></tr><tr><td>999,999</td><td>899,999</td></tr></table>"
  }
 ],
 "alt": {
  "t": "Another way: cover up the same bits",
  "ask": "Which is bigger, 480 + 35 or 480 + 29?",
  "steps": [
   "Put your thumb over the 480 on each side.",
   "What’s left? 35 and 29.",
   "35 is bigger, so 480 + 35 is bigger."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 420 184\" style=\"max-width:420px\" role=\"img\" aria-label=\"Scales with 480 + 35 on the left and 480 + 29 on the right\"><path d=\"M210 30V168\" stroke=\"#14283c\" stroke-width=\"8\"/><path d=\"M160 174h100\" stroke=\"#14283c\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M70 58L350 30\" stroke=\"#14283c\" stroke-width=\"7\" stroke-linecap=\"round\"/><circle cx=\"210\" cy=\"44\" r=\"10\" fill=\"#f6b93b\"/><path d=\"M70 58L24 114M70 58L116 114\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M10 114h120q-10 38 -60 38t-60 -38z\" fill=\"#1f8a8a\"/><text x=\"70\" y=\"137\" font-size=\"22\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">480 + 35</text><path d=\"M350 30L304 86M350 30L396 86\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M290 86h120q-10 38 -60 38t-60 -38z\" fill=\"#1f8a8a\"/><text x=\"350\" y=\"109\" font-size=\"22\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">480 + 29</text></svg>"
 },
 "practice": [
  {
   "k": "cmp",
   "text": "Which sign fits? 8 ⬜ 5",
   "opts": [
    ">",
    "<"
   ],
   "ans": 0,
   "hint": "The open side faces the bigger number.",
   "sol": [
    "8 is bigger, so 8 > 5."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "rep": "Which sign fits? 8 ? 5",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "10 + ⬜ = 14",
   "ans": 4,
   "hint": "How many more than 10?",
   "sol": [
    "10 + 4 = 14."
   ],
   "rep": "10 + ? = 14",
   "id": "u2",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "Which sign fits? 50 + 20 ⬜ 80 − 10",
   "opts": [
    "<",
    ">",
    "="
   ],
   "ans": 2,
   "hint": "Work out each side.",
   "sol": [
    "70 and 70. They are equal."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "rep": "Which sign fits? 50 + 20 ? 80 − 10",
   "why": {
    "0": [
     "Work out both sides.",
     "did not work out both sides"
    ],
    "1": [
     "Work out both sides.",
     "did not work out both sides"
    ]
   },
   "id": "p1",
   "concept": "algebra.y5.number-sentences"
  },
  {
   "k": "cmp",
   "text": "Which sign fits? 345 + 60 ⬜ 345 + 80",
   "opts": [
    "<",
    ">",
    "="
   ],
   "ans": 0,
   "hint": "Both sides have 345.",
   "sol": [
    "60 is less than 80, so it is <."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "rep": "Which sign fits? 345 + 60 ? 345 + 80",
   "why": {
    "1": [
     "Both have 345. Compare what is left.",
     "picked the sign the wrong way round"
    ],
    "2": [
     "60 and 80 are different."
    ]
   },
   "id": "p2",
   "concept": "algebra.y5.number-sentences"
  },
  {
   "k": "cmp",
   "text": "Which sign fits? 12 × 4 ⬜ 6 × 8",
   "opts": [
    ">",
    "=",
    "<"
   ],
   "ans": 1,
   "hint": "Work out both, or look for halves and doubles.",
   "sol": [
    "Both are 48."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "rep": "Which sign fits? 12 × 4 ? 6 × 8",
   "why": {
    "0": [
     "Halve the 12 and double the 4.",
     "did not work out both sides"
    ],
    "2": [
     "6 is half of 12, and 8 is double 4.",
     "did not work out both sides"
    ]
   },
   "id": "p3",
   "concept": "algebra.y5.number-sentences"
  },
  {
   "k": "num",
   "text": "650 + ⬜ = 1,000",
   "ans": 350,
   "hint": "How far is it to 1,000?",
   "sol": [
    "1,000 − 650 = 350."
   ],
   "rep": "650 + ? = 1,000",
   "why": {
    "450": [
     "650 + 450 is 1,100.",
     "slipped when counting up"
    ],
    "1650": [
     "1,000 is the total.",
     "added instead of undoing"
    ]
   },
   "id": "p4",
   "concept": "algebra.y5.number-sentences"
  },
  {
   "k": "num",
   "text": "46,500 − ⬜ = 46,100",
   "ans": 400,
   "hint": "Which digit changed?",
   "sol": [
    "5 hundreds became 1 hundred, so 400 was taken away."
   ],
   "rep": "46,500 − ? = 46,100",
   "why": {
    "4": [
     "It is the hundreds digit.",
     "gave the digit, not what it is worth"
    ],
    "4000": [
     "It is the hundreds digit.",
     "was one place out in place value"
    ]
   },
   "id": "p5",
   "concept": "algebra.y5.number-sentences"
  },
  {
   "k": "cmp",
   "text": "30 × 6 = 60 × 3. True or false?",
   "opts": [
    "true",
    "false"
   ],
   "ans": 0,
   "hint": "Work out both sides.",
   "sol": [
    "Both are 180. One number doubled and the other halved."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "1": [
     "30 × 6 is 180. Now do 60 × 3.",
     "did not work out both sides"
    ]
   },
   "id": "p6",
   "concept": "algebra.y5.number-sentences"
  }
 ],
 "check": [
  {
   "k": "cmp",
   "text": "Which sign fits? 700 − 50 ⬜ 600 + 40",
   "opts": [
    ">",
    "<",
    "="
   ],
   "ans": 0,
   "hint": "",
   "sol": [
    "650 is more than 640, so it is >."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "rep": "Which sign fits? 700 − 50 ? 600 + 40",
   "why": {
    "1": [
     "650 or 640?",
     "picked the sign the wrong way round"
    ],
    "2": [
     "650 and 640 are different."
    ]
   },
   "skill": "Choosing the sign",
   "id": "c1",
   "concept": "algebra.y5.number-sentences"
  },
  {
   "k": "num",
   "text": "⬜ − 250 = 500",
   "ans": 750,
   "hint": "",
   "sol": [
    "500 + 250 = 750."
   ],
   "rep": "? − 250 = 500",
   "why": {
    "250": [
     "Undo it by adding.",
     "subtracted instead of undoing"
    ]
   },
   "skill": "Finding a missing number",
   "id": "c2",
   "concept": "algebra.y5.number-sentences"
  },
  {
   "k": "cmp",
   "text": "200,000 + 30,000 = 203,000. True or false?",
   "opts": [
    "true",
    "false"
   ],
   "ans": 1,
   "hint": "",
   "sol": [
    "200,000 + 30,000 is 230,000. So it is false."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "Which digit should the 3 be?",
     "was one place out in place value"
    ]
   },
   "skill": "Checking a big number sentence",
   "id": "c3",
   "concept": "algebra.y5.number-sentences"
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
   "t": "Greater, less or equal",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Missing numbers",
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
