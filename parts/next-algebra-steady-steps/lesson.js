// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Steady Steps",
 "hosts": [
  "marguerite",
  "sprocket",
  "dot"
 ],
 "story": {},
 "examples": [
  {
   "t": "Steps with a point in them",
   "ask": "3, 4.5, 6, 7.5, ? What comes next?",
   "steps": [
    "From 3 to 4.5 is 1.5. From 4.5 to 6 is 1.5.",
    "The step stays the same: add 1.5.",
    "7.5 + 1.5 = 9."
   ],
   "say": "The step has a half in it. That’s allowed.",
   "fig": "<svg viewBox=\"0 0 480 116\" style=\"max-width:480px\" role=\"img\" aria-label=\"Jumps of 1.5 from 3\"><path d=\"M20 78H460\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M40.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"40\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">3</text><path d=\"M140.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"140\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">4.5</text><path d=\"M240.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"240\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">6</text><path d=\"M340.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"340\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">7.5</text><path d=\"M440.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"440\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">?</text><path d=\"M44.0 68Q90.0 22 136.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"90\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >+1.5</text><path d=\"M144.0 68Q190.0 22 236.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"190\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >+1.5</text><path d=\"M244.0 68Q290.0 22 336.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"290\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >+1.5</text><path d=\"M344.0 68Q390.0 22 436.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"390\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >+1.5</text></svg>"
  },
  {
   "t": "Jump ahead",
   "ask": "A pattern starts at 4 and goes up by 5. What is the 4th number?",
   "steps": [
    "1st: 4. 2nd: 9. 3rd: 14. 4th: 19.",
    "To get to the 4th number you make 3 jumps, not 4.",
    "4 + 3 × 5 = 19."
   ],
   "say": "Count the gaps. Not the posts.",
   "fig": "<table class=\"dt\"><tr><th>place</th><th>1st</th><th>2nd</th><th>3rd</th><th>4th</th></tr><tr><td>number</td><td>4</td><td>9</td><td>14</td><td>19</td></tr></table>"
  }
 ],
 "alt": {
  "t": "Another way: a table",
  "ask": "A pattern goes 6, 8.5, 11, 13.5. What is next?",
  "steps": [
   "Put it in a table: place on top, number underneath.",
   "The number goes up by 2.5 in every box.",
   "13.5 + 2.5 = 16."
  ],
  "say": null,
  "fig": "<table class=\"dt\"><tr><th>1st</th><th>2nd</th><th>3rd</th><th>4th</th><th>5th</th></tr><tr><td>6</td><td>8.5</td><td>11</td><td>13.5</td><td>?</td></tr></table>"
 },
 "practice": [
  {
   "k": "num",
   "text": "10, 20, 30, ?",
   "ans": 40,
   "hint": "Count in tens.",
   "sol": [
    "30 + 10 = 40."
   ],
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "What is half of 1, plus another half?",
   "ans": 1,
   "hint": "Two halves…",
   "sol": [
    "0.5 + 0.5 = 1."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "1, 1.5, 2, 2.5, ?",
   "ans": 3,
   "hint": "Each step is a half.",
   "sol": [
    "2.5 + 0.5 = 3."
   ],
   "fig": "<svg viewBox=\"0 0 480 116\" style=\"max-width:480px\" role=\"img\" aria-label=\"Jumps of a half from 1\"><path d=\"M20 78H460\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M40.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"40\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">1</text><path d=\"M140.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"140\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">1.5</text><path d=\"M240.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"240\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">2</text><path d=\"M340.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"340\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">2.5</text><path d=\"M440.0 70v16\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"440\" y=\"108\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">?</text><path d=\"M44.0 68Q90.0 22 136.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"90\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >+0.5</text><path d=\"M144.0 68Q190.0 22 236.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"190\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >+0.5</text><path d=\"M244.0 68Q290.0 22 336.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"290\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >+0.5</text><path d=\"M344.0 68Q390.0 22 436.0 68\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"390\" y=\"30\" font-size=\"17\" text-anchor=\"middle\" >?</text></svg>",
   "why": {
    "2.6": [
     "The step is 0.5, not 0.1.",
     "used the wrong jump"
    ],
    "3.5": [
     "That is two steps.",
     "went one step too far"
    ]
   },
   "dec": 1,
   "id": "p1",
   "concept": "algebra.y5.patterns"
  },
  {
   "k": "num",
   "text": "0.2, 0.4, 0.6, 0.8, ?",
   "ans": 1,
   "hint": "8 tenths and 2 tenths.",
   "sol": [
    "0.8 + 0.2 = 1."
   ],
   "why": {
    "0.1": [
     "10 tenths is 1 whole.",
     "wrote ten tenths as 0.10"
    ]
   },
   "dec": 1,
   "id": "p2",
   "concept": "algebra.y5.patterns"
  },
  {
   "k": "num",
   "text": "12, 10.5, 9, 7.5, ?",
   "ans": 6,
   "hint": "It is going down.",
   "sol": [
    "It goes down by 1.5. 7.5 − 1.5 = 6."
   ],
   "why": {
    "9": [
     "It is going down.",
     "went the wrong way"
    ]
   },
   "id": "p3",
   "concept": "algebra.y5.patterns"
  },
  {
   "k": "cmp",
   "text": "What is the rule? 2, 4.5, 7, 9.5",
   "opts": [
    "add 2",
    "add 2.5",
    "times 2"
   ],
   "ans": 1,
   "hint": "How far is it from 2 to 4.5?",
   "sol": [
    "Each step is 2.5."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "2 + 2 is 4, not 4.5.",
     "used the wrong jump"
    ],
    "2": [
     "4.5 × 2 is 9, not 7."
    ]
   },
   "id": "p4",
   "concept": "algebra.y5.patterns"
  },
  {
   "k": "num",
   "text": "A pattern starts at 3 and goes up by 4. What is the 5th number?",
   "ans": 19,
   "hint": "3, 7, 11…",
   "sol": [
    "3, 7, 11, 15, 19."
   ],
   "why": {
    "23": [
     "The 1st number is 3. That takes 4 jumps, not 5.",
     "made one jump too many"
    ],
    "15": [
     "That is the 4th number.",
     "stopped one step early"
    ]
   },
   "id": "p5",
   "concept": "algebra.y5.patterns"
  },
  {
   "k": "num",
   "text": "Sprocket’s ladder has a rung every 0.25 m. The first is at 0.25 m. How high is the 4th?",
   "ans": 1,
   "hint": "0.25, 0.5…",
   "sol": [
    "0.25, 0.5, 0.75, 1. It is 1 m high."
   ],
   "unit": "m",
   "why": {
    "0.75": [
     "That is the 3rd rung.",
     "stopped one step early"
    ]
   },
   "dec": 1,
   "id": "p6",
   "concept": "algebra.y5.patterns"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "5, 5.5, 6, 6.5, ?",
   "ans": 7,
   "hint": "",
   "sol": [
    "6.5 + 0.5 = 7."
   ],
   "why": {
    "6.6": [
     "The step is 0.5.",
     "used the wrong jump"
    ]
   },
   "dec": 1,
   "skill": "Carrying on a pattern with decimals",
   "id": "c1",
   "concept": "algebra.y5.patterns"
  },
  {
   "k": "cmp",
   "text": "What is the rule? 20, 17, 14, 11",
   "opts": [
    "add 3",
    "take away 6",
    "take away 3"
   ],
   "ans": 2,
   "hint": "",
   "sol": [
    "Each number is 3 less."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "The numbers are going down.",
     "went the wrong way"
    ],
    "1": [
     "20 − 17 is 3."
    ]
   },
   "skill": "Finding the rule",
   "id": "c2",
   "concept": "algebra.y5.patterns"
  },
  {
   "k": "num",
   "text": "A pattern starts at 10 and goes up by 6. What is the 4th number?",
   "ans": 28,
   "hint": "",
   "sol": [
    "10, 16, 22, 28."
   ],
   "why": {
    "34": [
     "That takes 3 jumps, not 4.",
     "made one jump too many"
    ],
    "22": [
     "That is the 3rd number.",
     "stopped one step early"
    ]
   },
   "skill": "Finding a later number",
   "id": "c3",
   "concept": "algebra.y5.patterns"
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
   "t": "Steps that aren’t whole",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Say it with a rule",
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
