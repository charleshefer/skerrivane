// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Fair Shares, Mostly",
 "story": {},
 "examples": [
  {
   "t": "Share the tens, then the ones",
   "ask": "What is 94 ÷ 4?",
   "steps": [
    "Start with the 9 tens. Each share gets 2 tens, because 2 × 4 = 8. That leaves 1 ten.",
    "Swap that ten for 10 ones. With the 4 ones already there, you have 14.",
    "Each share gets 3 ones, because 3 × 4 = 12. That leaves 2.",
    "So each share is 23, with a remainder of 2."
   ],
   "say": "I’m happy to look after the remainder."
  },
  {
   "t": "When a place gets nothing",
   "ask": "What is 536 ÷ 5?",
   "steps": [
    "5 hundreds shared by 5 is 1 hundred each.",
    "3 tens can’t be shared by 5, so write 0 in the tens place. Swap the 3 tens for 30 ones, which makes 36 ones.",
    "36 ones: 7 × 5 = 35, so 7 each with 1 left.",
    "The answer is 107 remainder 1. Forget the 0 and you would get 17, which is far too small."
   ],
   "say": "Zeros again. They’re very quiet, and they matter."
  }
 ],
 "alt": {
  "t": "Another way: take out big lots",
  "ask": "What is 94 ÷ 4?",
  "steps": [
   "How many 4s are in 94? Take them out in big handfuls.",
   "20 lots is 20 × 4 = 80. That leaves 94 − 80 = 14.",
   "3 more lots is 3 × 4 = 12. That leaves 14 − 12 = 2.",
   "20 + 3 = 23 lots came out, with 2 left over.",
   "To check any division, go backwards: 23 × 4 + 2 = 94."
  ],
  "say": null
 },
 "practice": [
  {
   "k": "num",
   "text": "Share 6 buns between 2 dragons. How many does each get?",
   "ans": 3,
   "hint": "One for you, one for me.",
   "sol": [
    "6 ÷ 2 = 3."
   ],
   "fig": "<svg viewBox=\"0 0 288 58\" style=\"max-width:288px\" role=\"img\" aria-label=\"6 buns\"><g transform=\"translate(6 10) scale(1)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(52 10) scale(1)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(98 10) scale(1)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(144 10) scale(1)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(190 10) scale(1)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(236 10) scale(1)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g></svg>",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "10 ÷ 5 = ?",
   "ans": 2,
   "hint": "How many fives make 10?",
   "sol": [
    "2 × 5 = 10, so 10 ÷ 5 = 2."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "84 ÷ 3 = ?",
   "ans": 28,
   "hint": "Share the 8 tens first. How many tens does each get, and how many are left to swap?",
   "sol": [
    "8 tens shared by 3 is 2 tens each, with 2 tens left.",
    "Swap them: 24 ones. 24 ÷ 3 = 8.",
    "So 84 ÷ 3 = 28."
   ],
   "why": {
    "22": "Two tens were left over. Swap them for 20 ones and share those too."
   },
   "id": "p1",
   "concept": "number.y5.divide"
  },
  {
   "k": "div",
   "text": "75 buns are shared between 6 dragons. How many does each get, and how many are left over?",
   "div": [
    75,
    6
   ],
   "ans": [
    12,
    3
   ],
   "hint": "1 ten each uses 6 tens. Swap the ten that is left.",
   "sol": [
    "7 tens shared by 6 is 1 ten each, with 1 ten left.",
    "That makes 15 ones. 2 × 6 = 12, so 2 each with 3 left.",
    "Each dragon gets 12, and 3 are left over."
   ],
   "lab": [
    "each",
    "left over"
   ],
   "id": "p2",
   "concept": "number.y5.divide"
  },
  {
   "k": "div",
   "text": "437 ÷ 4 = ?",
   "div": [
    437,
    4
   ],
   "ans": [
    109,
    1
   ],
   "hint": "3 tens can’t be shared by 4. What do you write in the tens place?",
   "sol": [
    "4 hundreds shared by 4 is 1 hundred each.",
    "3 tens can’t be shared by 4, so write 0 and swap. That makes 37 ones.",
    "9 × 4 = 36, so 9 each with 1 left. The answer is 109 remainder 1."
   ],
   "why": {
    "19": "That is far too small. The tens place got nothing, so it needs a 0."
   },
   "id": "p3",
   "concept": "number.y5.divide"
  },
  {
   "k": "div",
   "text": "1,562 ÷ 6 = ?",
   "div": [
    1562,
    6
   ],
   "ans": [
    260,
    2
   ],
   "hint": "1 thousand can’t be shared by 6, so start with 15 hundreds.",
   "sol": [
    "15 hundreds shared by 6 is 2 hundreds each, with 3 hundreds left.",
    "36 tens shared by 6 is 6 tens each, with none left.",
    "2 ones can’t be shared by 6, so write 0. The answer is 260 remainder 2."
   ],
   "why": {
    "26": "Nearly. The ones place got nothing, so it needs a 0 to hold it."
   },
   "id": "p4",
   "concept": "number.y5.divide"
  },
  {
   "k": "div",
   "text": "Toggle packs 250 buns into boxes of 8. How many full boxes, and how many buns are left over?",
   "div": [
    250,
    8
   ],
   "ans": [
    31,
    2
   ],
   "hint": "2 hundreds can’t be shared by 8, so start with 25 tens.",
   "sol": [
    "25 tens shared by 8 is 3 tens each, with 1 ten left.",
    "That makes 10 ones. 1 × 8 = 8, so 1 each with 2 left.",
    "There are 31 full boxes and 2 buns left over. Toggle ate the 2 buns."
   ],
   "lab": [
    "full boxes",
    "left over"
   ],
   "id": "p5",
   "concept": "number.y5.divide"
  }
 ],
 "check": [
  {
   "k": "div",
   "text": "96 ÷ 7 = ?",
   "div": [
    96,
    7
   ],
   "ans": [
    13,
    5
   ],
   "hint": "",
   "sol": [
    "9 tens shared by 7 is 1 ten each, with 2 tens left.",
    "26 ones: 3 × 7 = 21, with 5 left. The answer is 13 remainder 5."
   ],
   "skill": "Dividing with a remainder",
   "id": "c1",
   "concept": "number.y5.divide"
  },
  {
   "k": "num",
   "text": "642 ÷ 6 = ?",
   "ans": 107,
   "hint": "",
   "sol": [
    "6 hundreds shared by 6 is 1 hundred each.",
    "4 tens can’t be shared, so write 0. 42 ones: 42 ÷ 6 = 7. The answer is 107."
   ],
   "why": {
    "17": "The tens place got nothing, so it needs a 0."
   },
   "skill": "Keeping the zero in a division",
   "id": "c2",
   "concept": "number.y5.divide"
  },
  {
   "k": "div",
   "text": "1,349 loaves are shared between 5 ships. How many does each ship get, and how many are left over?",
   "div": [
    1349,
    5
   ],
   "ans": [
    269,
    4
   ],
   "hint": "",
   "sol": [
    "13 hundreds shared by 5 is 2 hundreds each, with 3 left. 34 tens is 6 tens each, with 4 left.",
    "49 ones: 9 × 5 = 45, with 4 left. Each ship gets 269, and 4 are left over."
   ],
   "lab": [
    "each",
    "left over"
   ],
   "skill": "Dividing a bigger number",
   "id": "c3",
   "concept": "number.y5.divide"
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
   "t": "Sharing",
   "steps": [
    "e0",
    "p1",
    "p2"
   ]
  },
  {
   "t": "Mind the zero",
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
