// Story words and questions. JSON after the equals sign.
window.LESSON = {
 "title": "The Bun Tray Trick",
 "story": {},
 "examples": [
  {
   "t": "Build a hard one from easy ones",
   "ask": "What is 7 × 8?",
   "steps": [
    "7 rows of 8 buns is a hard one to remember. Split every row into 5 and 3.",
    "7 × 5 = 35 and 7 × 3 = 21.",
    "Put them back together: 35 + 21 = 56. So 7 × 8 = 56."
   ],
   "say": "I never remember this one, so I cheat. It’s allowed.",
   "vis": {
    "t": "arr",
    "r": 7,
    "a": 5,
    "b": 3
   }
  },
  {
   "t": "Turn it round to divide",
   "ask": "What is 56 ÷ 8?",
   "steps": [
    "Dividing asks a times-table question backwards: how many 8s make 56?",
    "7 × 8 = 56, so 56 ÷ 8 = 7.",
    "One fact gives you four: 7 × 8 = 56, 8 × 7 = 56, 56 ÷ 8 = 7 and 56 ÷ 7 = 8."
   ],
   "say": "Learn one, get three free. Fennimore hates that deal."
  }
 ],
 "alt": {
  "t": "Another way: doubling",
  "ask": "What is 8 × 7?",
  "steps": [
   "Start with something small: 2 × 7 = 14.",
   "Double it: 4 × 7 = 28.",
   "Double it again: 8 × 7 = 56.",
   "Doubling gets you every 4 and 8. For a 6, double a 3: 3 × 7 = 21, so 6 × 7 = 42."
  ],
  "say": null
 },
 "practice": [
  {
   "k": "num",
   "text": "Toggle fills 6 trays with 7 buns each. How many buns is that?",
   "ans": 42,
   "hint": "Split each row of 7 into 5 and 2.",
   "sol": [
    "6 × 5 = 30 and 6 × 2 = 12.",
    "30 + 12 = 42, so 6 × 7 = 42."
   ],
   "mul": [
    6,
    7
   ],
   "vis": {
    "t": "arr",
    "r": 6,
    "a": 5,
    "b": 2
   },
   "id": "p1",
   "concept": "number.y5.times-tables"
  },
  {
   "k": "num",
   "text": "8 × 9 = ?",
   "ans": 72,
   "hint": "Work out 8 × 10 first. Then take one 8 away.",
   "sol": [
    "8 × 10 = 80.",
    "9 is one less than 10, so take away one 8: 80 − 8 = 72."
   ],
   "mul": [
    8,
    9
   ],
   "id": "p2",
   "concept": "number.y5.times-tables"
  },
  {
   "k": "num",
   "text": "12 × 6 = ?",
   "ans": 72,
   "hint": "Split the 12 into 10 and 2.",
   "sol": [
    "10 × 6 = 60 and 2 × 6 = 12.",
    "60 + 12 = 72, so 12 × 6 = 72."
   ],
   "mul": [
    12,
    6
   ],
   "id": "p3",
   "concept": "number.y5.times-tables"
  },
  {
   "k": "num",
   "text": "63 ÷ 9 = ?",
   "ans": 7,
   "hint": "How many 9s make 63? Try 5 × 9, then keep adding 9.",
   "sol": [
    "7 × 9 = 63, so 63 ÷ 9 = 7."
   ],
   "why": {
    "6": "6 × 9 is 54. You need one more 9.",
    "8": "8 × 9 is 72. That is one 9 too many."
   },
   "id": "p4",
   "concept": "number.y5.times-tables"
  },
  {
   "k": "cmp",
   "text": "Which pair of numbers multiplies to make 36?",
   "opts": [
    "6 × 7",
    "4 × 9",
    "5 × 8"
   ],
   "ans": 1,
   "no": "Work each one out. Only one of them makes 36.",
   "hint": "Try each pair in turn. What is 4 × 9?",
   "sol": [
    "6 × 7 = 42 and 5 × 8 = 40.",
    "4 × 9 = 36, so 4 and 9 are a factor pair of 36."
   ],
   "id": "p5",
   "concept": "number.y5.times-tables"
  },
  {
   "k": "num",
   "text": "7 shelves hold 84 jars, with the same number on each. How many jars are on one shelf?",
   "ans": 12,
   "hint": "7 × 10 = 70. How many more jars are there, and how many 7s is that?",
   "sol": [
    "7 × 10 = 70, which leaves 84 − 70 = 14.",
    "14 is two more 7s, so 7 × 12 = 84. There are 12 jars on a shelf."
   ],
   "why": {
    "11": "7 × 11 is 77. You need one more on each shelf.",
    "13": "7 × 13 is 91. That is one too many on each shelf."
   },
   "id": "p6",
   "concept": "number.y5.times-tables"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "9 × 6 = ?",
   "ans": 54,
   "hint": "",
   "sol": [
    "10 × 6 = 60, and 60 − 6 = 54."
   ],
   "mul": [
    9,
    6
   ],
   "skill": "Building a times-table fact",
   "id": "c1",
   "concept": "number.y5.times-tables"
  },
  {
   "k": "num",
   "text": "96 ÷ 8 = ?",
   "ans": 12,
   "hint": "",
   "sol": [
    "8 × 12 = 96, so 96 ÷ 8 = 12."
   ],
   "skill": "Turning a times table into division",
   "id": "c2",
   "concept": "number.y5.times-tables"
  },
  {
   "k": "cmp",
   "text": "Which pair of numbers multiplies to make 48?",
   "opts": [
    "7 × 7",
    "5 × 9",
    "6 × 8"
   ],
   "ans": 2,
   "no": "Work each pair out. Only one makes 48.",
   "hint": "",
   "sol": [
    "7 × 7 = 49 and 5 × 9 = 45. 6 × 8 = 48."
   ],
   "skill": "Finding factor pairs",
   "id": "c3",
   "concept": "number.y5.times-tables"
  }
 ],
 "stretch": [],
 "chapters": [
  {
   "t": "Build it",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Turn it round",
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
