// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "A Very Large Order",
 "story": {},
 "examples": [
  {
   "t": "Break the big number up",
   "ask": "What is 236 × 4?",
   "steps": [
    "236 is 200 + 30 + 6 in disguise. Multiply each piece by 4.",
    "200 × 4 = 800, 30 × 4 = 120 and 6 × 4 = 24.",
    "Add the pieces: 800 + 120 + 24 = 944. So 236 × 4 = 944."
   ],
   "say": "Big numbers are small numbers in a big coat.",
   "vis": {
    "t": "box",
    "a": [
     4
    ],
    "b": [
     200,
     30,
     6
    ],
    "show": true
   }
  },
  {
   "t": "Two digits times two digits",
   "ask": "What is 24 × 13?",
   "steps": [
    "Split both numbers: 24 = 20 + 4 and 13 = 10 + 3. That makes four boxes.",
    "20 × 10 = 200, 20 × 3 = 60, 4 × 10 = 40 and 4 × 3 = 12.",
    "Add all four: 200 + 60 + 40 + 12 = 312. So 24 × 13 = 312."
   ],
   "say": "Four boxes. I always forgot two of them.",
   "vis": {
    "t": "box",
    "a": [
     20,
     4
    ],
    "b": [
     10,
     3
    ],
    "show": true
   }
  }
 ],
 "alt": {
  "t": "Another way: tens, then ones",
  "ask": "What is 24 × 13?",
  "steps": [
   "Keep the 24 whole. Only split the 13.",
   "First take 10 lots of 24: 24 × 10 = 240.",
   "Then 3 more lots: 24 × 3 = 72.",
   "Together that is 13 lots: 240 + 72 = 312."
  ],
  "say": null
 },
 "practice": [
  {
   "k": "num",
   "text": "10 × 4 = ?",
   "ans": 40,
   "hint": "4 tens.",
   "sol": [
    "4 tens is 40."
   ],
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "20 × 3 = ?",
   "ans": 60,
   "hint": "2 × 3, but tens.",
   "sol": [
    "2 × 3 = 6, so 20 × 3 = 60."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "143 × 3 = ?",
   "ans": 429,
   "hint": "Split it into 100, 40 and 3.",
   "sol": [
    "100 × 3 = 300, 40 × 3 = 120 and 3 × 3 = 9.",
    "300 + 120 + 9 = 429."
   ],
   "mul": [
    143,
    3
   ],
   "vis": {
    "t": "box",
    "a": [
     3
    ],
    "b": [
     100,
     40,
     3
    ],
    "show": false
   },
   "id": "p1",
   "concept": "number.y5.multiply"
  },
  {
   "k": "num",
   "text": "Each oven bakes 1,206 rolls a week. How many do 5 ovens bake?",
   "ans": 6030,
   "hint": "Split it into 1,000, 200 and 6. There are no tens.",
   "sol": [
    "1,000 × 5 = 5,000, 200 × 5 = 1,000 and 6 × 5 = 30.",
    "5,000 + 1,000 + 30 = 6,030."
   ],
   "mul": [
    1206,
    5
   ],
   "vis": {
    "t": "box",
    "a": [
     5
    ],
    "b": [
     1000,
     200,
     6
    ],
    "show": false
   },
   "why": {
    "630": "You worked out 126 × 5. The 0 in 1,206 holds the tens place, so don’t skip it."
   },
   "id": "p2",
   "concept": "number.y5.multiply"
  },
  {
   "k": "num",
   "text": "15 × 12 = ?",
   "ans": 180,
   "hint": "Fill in the four boxes, then add them.",
   "sol": [
    "10 × 10 = 100, 10 × 2 = 20, 5 × 10 = 50 and 5 × 2 = 10.",
    "100 + 20 + 50 + 10 = 180."
   ],
   "mul": [
    15,
    12
   ],
   "vis": {
    "t": "box",
    "a": [
     10,
     5
    ],
    "b": [
     10,
     2
    ],
    "show": false
   },
   "id": "p3",
   "concept": "number.y5.multiply"
  },
  {
   "k": "num",
   "text": "32 × 24 = ?",
   "ans": 768,
   "hint": "Fill in the four boxes, then add them.",
   "sol": [
    "30 × 20 = 600, 30 × 4 = 120, 2 × 20 = 40 and 2 × 4 = 8.",
    "600 + 120 + 40 + 8 = 768."
   ],
   "mul": [
    32,
    24
   ],
   "vis": {
    "t": "box",
    "a": [
     30,
     2
    ],
    "b": [
     20,
     4
    ],
    "show": false
   },
   "id": "p4",
   "concept": "number.y5.multiply"
  },
  {
   "k": "num",
   "text": "Toggle stacks 46 trays with 35 buns on each. How many buns is that?",
   "ans": 1610,
   "hint": "Split 46 into 40 and 6, and 35 into 30 and 5.",
   "sol": [
    "40 × 30 = 1,200, 40 × 5 = 200, 6 × 30 = 180 and 6 × 5 = 30.",
    "1,200 + 200 + 180 + 30 = 1,610."
   ],
   "mul": [
    46,
    35
   ],
   "vis": {
    "t": "box",
    "a": [
     40,
     6
    ],
    "b": [
     30,
     5
    ],
    "show": false
   },
   "id": "p5",
   "concept": "number.y5.multiply"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "327 × 6 = ?",
   "ans": 1962,
   "hint": "",
   "sol": [
    "300 × 6 = 1,800, 20 × 6 = 120 and 7 × 6 = 42.",
    "1,800 + 120 + 42 = 1,962."
   ],
   "mul": [
    327,
    6
   ],
   "skill": "Multiplying by one digit",
   "id": "c1",
   "concept": "number.y5.multiply"
  },
  {
   "k": "num",
   "text": "23 × 14 = ?",
   "ans": 322,
   "hint": "",
   "sol": [
    "20 × 10 = 200, 20 × 4 = 80, 3 × 10 = 30 and 3 × 4 = 12.",
    "200 + 80 + 30 + 12 = 322."
   ],
   "mul": [
    23,
    14
   ],
   "skill": "Multiplying two two-digit numbers",
   "id": "c2",
   "concept": "number.y5.multiply"
  },
  {
   "k": "num",
   "text": "A boat carries 52 crates with 36 pies in each. How many pies is that?",
   "ans": 1872,
   "hint": "",
   "sol": [
    "50 × 30 = 1,500, 50 × 6 = 300, 2 × 30 = 60 and 2 × 6 = 12.",
    "1,500 + 300 + 60 + 12 = 1,872."
   ],
   "mul": [
    52,
    36
   ],
   "skill": "Multiplying in a story",
   "id": "c3",
   "concept": "number.y5.multiply"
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
   "t": "One digit",
   "steps": [
    "e0",
    "p1",
    "p2"
   ]
  },
  {
   "t": "Two digits",
   "steps": [
    "e1",
    "p3",
    "p4",
    "p5"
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
