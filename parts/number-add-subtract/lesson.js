// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "The Scorched Ledger",
 "story": {},
 "examples": [
  {
   "t": "Add in columns",
   "ask": "What is 4,768 + 2,575?",
   "steps": [
    "Line up the ones under the ones. Start on the right: 8 + 5 = 13. Write 3 and carry 1 ten.",
    "Tens: 6 + 7 + 1 = 14. Write 4 and carry 1 hundred.",
    "Hundreds: 7 + 5 + 1 = 13. Write 3 and carry 1 thousand.",
    "Thousands: 4 + 2 + 1 = 7. So 4,768 + 2,575 = 7,343."
   ],
   "say": "Carrying is just tidying up when a column gets too full.",
   "vis": {
    "t": "col",
    "rows": [
     " 4768",
     "+2575"
    ],
    "sum": false
   }
  },
  {
   "t": "Take away in columns",
   "ask": "What is 6,243 − 2,718?",
   "steps": [
    "Ones: 3 is too small to take 8 from. Swap 1 ten for 10 ones: 13 − 8 = 5.",
    "Tens: one of the 4 has gone, so 3 − 1 = 2.",
    "Hundreds: 2 is too small to take 7 from. Swap 1 thousand for 10 hundreds: 12 − 7 = 5.",
    "Thousands: one of the 6 has gone, so 5 − 2 = 3. The answer is 3,525."
   ],
   "say": "If you haven’t got enough, ask next door.",
   "vis": {
    "t": "col",
    "rows": [
     " 6243",
     "−2718"
    ],
    "sum": false
   }
  }
 ],
 "alt": {
  "t": "Another way: count up",
  "ask": "What is 503 − 268?",
  "steps": [
   "Taking away finds the gap between two numbers. So walk from 268 up to 503.",
   "From 268 to 300 is 32.",
   "From 300 to 503 is 203.",
   "Add the steps: 32 + 203 = 235. So 503 − 268 = 235.",
   "To check any take-away, add back: 235 + 268 = 503."
  ],
  "say": null
 },
 "practice": [
  {
   "k": "num",
   "text": "25 + 10 = ?",
   "ans": 35,
   "hint": "Add one ten.",
   "sol": [
    "2 tens and 1 ten is 3 tens: 35."
   ],
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "40 + 30 = ?",
   "ans": 70,
   "hint": "4 tens and 3 tens.",
   "sol": [
    "4 + 3 = 7, so 40 + 30 = 70."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "3,456 + 1,278 = ?",
   "ans": 4734,
   "hint": "Start with the ones: 6 + 8. That is more than 9, so carry.",
   "sol": [
    "Ones: 6 + 8 = 14. Write 4, carry 1.",
    "Tens: 5 + 7 + 1 = 13. Write 3, carry 1.",
    "Hundreds: 4 + 2 + 1 = 7. Thousands: 3 + 1 = 4.",
    "So 3,456 + 1,278 = 4,734."
   ],
   "col": [
    3456,
    "+",
    1278
   ],
   "vis": {
    "t": "col",
    "rows": [
     " 3456",
     "+1278"
    ],
    "sum": false
   },
   "id": "p1",
   "concept": "number.y5.add-subtract"
  },
  {
   "k": "num",
   "text": "The bakery sold 26,385 buns in spring and 8,947 in summer. How many altogether?",
   "ans": 35332,
   "hint": "The numbers have different lengths, so line up the ones, not the front.",
   "sol": [
    "Ones: 5 + 7 = 12. Write 2, carry 1.",
    "Tens: 8 + 4 + 1 = 13. Write 3, carry 1.",
    "Hundreds: 3 + 9 + 1 = 13. Write 3, carry 1.",
    "Thousands: 6 + 8 + 1 = 15. Write 5, carry 1. Then 2 + 1 = 3.",
    "So 26,385 + 8,947 = 35,332."
   ],
   "col": [
    26385,
    "+",
    8947
   ],
   "vis": {
    "t": "col",
    "rows": [
     " 26385",
     "+ 8947"
    ],
    "sum": false
   },
   "why": {
    "115855": "The 8 went under the 2. Line the numbers up from the ones on the right."
   },
   "id": "p2",
   "concept": "number.y5.add-subtract"
  },
  {
   "k": "num",
   "text": "5,362 − 1,847 = ?",
   "ans": 3515,
   "hint": "In the ones, 2 is too small to take 7 from. Swap a ten.",
   "sol": [
    "Ones: swap a ten, 12 − 7 = 5.",
    "Tens: 5 are left, 5 − 4 = 1.",
    "Hundreds: swap a thousand, 13 − 8 = 5.",
    "Thousands: 4 are left, 4 − 1 = 3. The answer is 3,515."
   ],
   "col": [
    5362,
    "−",
    1847
   ],
   "vis": {
    "t": "col",
    "rows": [
     " 5362",
     "−1847"
    ],
    "sum": false
   },
   "id": "p3",
   "concept": "number.y5.add-subtract"
  },
  {
   "k": "num",
   "text": "8,003 − 2,456 = ?",
   "ans": 5547,
   "hint": "There are no tens or hundreds to swap. Go to the thousands and pass it along.",
   "sol": [
    "Swap 1 thousand for 10 hundreds, then 1 hundred for 10 tens, then 1 ten for 10 ones.",
    "That leaves 7 thousands, 9 hundreds, 9 tens and 13 ones.",
    "13 − 6 = 7, 9 − 5 = 4, 9 − 4 = 5 and 7 − 2 = 5. The answer is 5,547."
   ],
   "col": [
    8003,
    "−",
    2456
   ],
   "vis": {
    "t": "col",
    "rows": [
     " 8003",
     "−2456"
    ],
    "sum": false
   },
   "id": "p4",
   "concept": "number.y5.add-subtract"
  },
  {
   "k": "num",
   "text": "There were 24,500 sacks in the store. Then 9,750 went mouldy in the fog. How many are left?",
   "ans": 14750,
   "hint": "Are there going to be more sacks or fewer? Set it out in columns.",
   "sol": [
    "The sacks have gone, so take away.",
    "24,500 − 9,750 = 14,750."
   ],
   "col": [
    24500,
    "−",
    9750
   ],
   "vis": {
    "t": "col",
    "rows": [
     " 24500",
     "− 9750"
    ],
    "sum": false
   },
   "id": "p5",
   "concept": "number.y5.add-subtract"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "47,586 + 6,847 = ?",
   "ans": 54433,
   "hint": "",
   "sol": [
    "47,586 + 6,847 = 54,433. Every column except the last one carries."
   ],
   "col": [
    47586,
    "+",
    6847
   ],
   "vis": null,
   "skill": "Adding with carrying",
   "id": "c1",
   "concept": "number.y5.add-subtract"
  },
  {
   "k": "num",
   "text": "7,204 − 3,568 = ?",
   "ans": 3636,
   "hint": "",
   "sol": [
    "There are no tens, so swap 1 hundred for 10 tens, then 1 ten for 10 ones.",
    "14 − 8 = 6, 9 − 6 = 3, 11 − 5 = 6 and 6 − 3 = 3. The answer is 3,636."
   ],
   "col": [
    7204,
    "−",
    3568
   ],
   "skill": "Taking away with swapping",
   "id": "c2",
   "concept": "number.y5.add-subtract"
  },
  {
   "k": "num",
   "text": "Ovenmoor has 12,640 loaves and bakes 8,795 more. How many loaves is that?",
   "ans": 21435,
   "hint": "",
   "sol": [
    "12,640 + 8,795 = 21,435."
   ],
   "col": [
    12640,
    "+",
    8795
   ],
   "skill": "Choosing the right sum for a story",
   "id": "c3",
   "concept": "number.y5.add-subtract"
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
   "t": "Adding",
   "steps": [
    "e0",
    "p1",
    "p2"
   ]
  },
  {
   "t": "Taking away",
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
