// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "The Fence That Wouldn’t Stop",
 "hosts": [
  "marguerite",
  "toggle",
  "dot"
 ],
 "story": {},
 "examples": [
  {
   "t": "See what grows",
   "ask": "How many sticks for 10 squares?",
   "steps": [
    "Every new square adds 3 orange sticks.",
    "The green stick at the start is only there once.",
    "So the rule is: number of squares × 3, then add 1.",
    "For 10 squares: 10 × 3 + 1 = 31 sticks."
   ],
   "say": "I only meant to make three.",
   "fig": "<svg viewBox=\"0 0 386 116\" style=\"max-width:386px\" role=\"img\" aria-label=\"Patterns made of sticks: 1, 2, 3 shapes in a row\"><path d=\"M16 24L16 68\" stroke=\"#1f8a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M21 20L55 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M21 72L55 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M60 24L60 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><text x=\"38\" y=\"106\" font-size=\"18\" text-anchor=\"middle\" >1</text><path d=\"M104 24L104 68\" stroke=\"#1f8a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M109 20L143 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M109 72L143 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M148 24L148 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M153 20L187 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M153 72L187 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M192 24L192 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><text x=\"148\" y=\"106\" font-size=\"18\" text-anchor=\"middle\" >2</text><path d=\"M236 24L236 68\" stroke=\"#1f8a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M241 20L275 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M241 72L275 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M280 24L280 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M285 20L319 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M285 72L319 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M324 24L324 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M329 20L363 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M329 72L363 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M368 24L368 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><text x=\"302\" y=\"106\" font-size=\"18\" text-anchor=\"middle\" >3</text></svg>"
  },
  {
   "t": "Find the rule in a table",
   "ask": "What is the rule for 5, 9, 13, 17?",
   "steps": [
    "Look at the jump each time: 5 to 9 is 4, and 9 to 13 is 4. So start with “position × 4”.",
    "Test it: 1 × 4 = 4, but the first number is 5. It needs 1 more.",
    "The rule is position × 4, then add 1. Check with the third number: 3 × 4 + 1 = 13."
   ],
   "say": "The jump tells you what to multiply by.",
   "fig": "<table class=\"dt\"><tr><th>Position</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>Number</td><td>5</td><td>9</td><td>13</td><td>17</td></tr></table>"
  }
 ],
 "alt": {
  "t": "Another way: undo the start",
  "ask": "How many sticks for 10 squares?",
  "steps": [
   "Take the green starting stick off every picture. What is left?",
   "1 square leaves 3, 2 squares leave 6 and 3 squares leave 9. That is just the 3 times table.",
   "So 10 squares leave 10 × 3 = 30. Put the green stick back: 30 + 1 = 31."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 386 116\" style=\"max-width:386px\" role=\"img\" aria-label=\"Patterns made of sticks: 1, 2, 3 shapes in a row\"><path d=\"M16 24L16 68\" stroke=\"#1f8a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M21 20L55 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M21 72L55 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M60 24L60 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><text x=\"38\" y=\"106\" font-size=\"18\" text-anchor=\"middle\" >1</text><path d=\"M104 24L104 68\" stroke=\"#1f8a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M109 20L143 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M109 72L143 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M148 24L148 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M153 20L187 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M153 72L187 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M192 24L192 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><text x=\"148\" y=\"106\" font-size=\"18\" text-anchor=\"middle\" >2</text><path d=\"M236 24L236 68\" stroke=\"#1f8a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M241 20L275 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M241 72L275 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M280 24L280 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M285 20L319 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M285 72L319 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M324 24L324 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M329 20L363 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M329 72L363 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M368 24L368 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><text x=\"302\" y=\"106\" font-size=\"18\" text-anchor=\"middle\" >3</text></svg>"
 },
 "practice": [
  {
   "k": "cmp",
   "text": "What comes next?",
   "opts": [
    "fish",
    "boat",
    "leaf"
   ],
   "ans": 0,
   "hint": "Say the pattern out loud.",
   "sol": [
    "It goes fish, boat, fish, boat. After a boat comes a fish."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 206 56\" style=\"max-width:206px\" role=\"img\" aria-label=\"A repeating row of pictures: fish, boat, fish, boat\"><g transform=\"translate(4 8) scale(1)\"><path d=\"M4 20Q18 4 30 20Q18 36 4 20z\" fill=\"#1f8a8a\"/><path d=\"M28 20l10 -9v18z\" fill=\"#1f8a8a\"/><circle cx=\"12\" cy=\"18\" r=\"2.5\" fill=\"#fff\"/></g><g transform=\"translate(48 8) scale(1)\"><path d=\"M3 26h34l-6 11H9z\" fill=\"#a8622a\"/><path d=\"M19 3v21H6z\" fill=\"#fff\"/><path d=\"M22 8v16h11z\" fill=\"#d9633b\"/></g><g transform=\"translate(92 8) scale(1)\"><path d=\"M4 20Q18 4 30 20Q18 36 4 20z\" fill=\"#1f8a8a\"/><path d=\"M28 20l10 -9v18z\" fill=\"#1f8a8a\"/><circle cx=\"12\" cy=\"18\" r=\"2.5\" fill=\"#fff\"/></g><g transform=\"translate(136 8) scale(1)\"><path d=\"M3 26h34l-6 11H9z\" fill=\"#a8622a\"/><path d=\"M19 3v21H6z\" fill=\"#fff\"/><path d=\"M22 8v16h11z\" fill=\"#d9633b\"/></g><text x=\"192\" y=\"40\" font-size=\"30\" text-anchor=\"middle\" >?</text></svg>",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "2, 4, 6, 8, ?",
   "ans": 10,
   "hint": "It goes up by the same amount each time.",
   "sol": [
    "It goes up in 2s. 8 + 2 = 10."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "Look at the squares. How many sticks would 4 squares need?",
   "ans": 13,
   "hint": "Each new square adds 3 sticks. Start from the 10 sticks in the last picture.",
   "sol": [
    "3 squares need 10 sticks.",
    "One more square adds 3, so 4 squares need 10 + 3 = 13."
   ],
   "fig": "<svg viewBox=\"0 0 386 116\" style=\"max-width:386px\" role=\"img\" aria-label=\"Patterns made of sticks: 1, 2, 3 shapes in a row\"><path d=\"M16 24L16 68\" stroke=\"#1f8a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M21 20L55 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M21 72L55 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M60 24L60 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><text x=\"38\" y=\"106\" font-size=\"18\" text-anchor=\"middle\" >1</text><path d=\"M104 24L104 68\" stroke=\"#1f8a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M109 20L143 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M109 72L143 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M148 24L148 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M153 20L187 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M153 72L187 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M192 24L192 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><text x=\"148\" y=\"106\" font-size=\"18\" text-anchor=\"middle\" >2</text><path d=\"M236 24L236 68\" stroke=\"#1f8a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M241 20L275 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M241 72L275 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M280 24L280 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M285 20L319 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M285 72L319 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M324 24L324 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M329 20L363 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M329 72L363 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M368 24L368 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><text x=\"302\" y=\"106\" font-size=\"18\" text-anchor=\"middle\" >3</text></svg>",
   "rep": "Stick squares in a row: 4, 7, 10 sticks. How many sticks for 4 squares?",
   "why": {
    "16": [
     "Squares side by side share a stick, so each new one only needs 3 more.",
     "forgot that shapes share a side"
    ],
    "14": "Each new square adds 3, not 4. One side is already there."
   },
   "id": "p1",
   "concept": "algebra.patterns"
  },
  {
   "k": "num",
   "text": "This fence is made of triangles. How many sticks would 10 triangles need?",
   "ans": 21,
   "hint": "Each new triangle adds 2 sticks. One extra stick starts the row.",
   "sol": [
    "Each triangle adds 2 orange sticks, and there is 1 green stick at the start.",
    "10 × 2 + 1 = 21."
   ],
   "fig": "<svg viewBox=\"0 0 502 116\" style=\"max-width:502px\" role=\"img\" aria-label=\"Patterns made of sticks: 1, 2, 3, 4 shapes in a row\"><path d=\"M19 66L35 26\" stroke=\"#1f8a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M45 26L61 66\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M24 70L56 70\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><text x=\"40\" y=\"106\" font-size=\"18\" text-anchor=\"middle\" >1</text><path d=\"M111 66L127 26\" stroke=\"#1f8a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M137 26L153 66\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M116 70L148 70\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M137 20L172 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M177 26L161 66\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><text x=\"144\" y=\"106\" font-size=\"18\" text-anchor=\"middle\" >2</text><path d=\"M227 66L243 26\" stroke=\"#1f8a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M253 26L269 66\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M232 70L264 70\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M253 20L288 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M293 26L277 66\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M301 26L317 66\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M280 70L312 70\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><text x=\"272\" y=\"106\" font-size=\"18\" text-anchor=\"middle\" >3</text><path d=\"M367 66L383 26\" stroke=\"#1f8a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M393 26L409 66\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M372 70L404 70\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M393 20L428 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M433 26L417 66\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M441 26L457 66\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M420 70L452 70\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M441 20L476 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M481 26L465 66\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><text x=\"424\" y=\"106\" font-size=\"18\" text-anchor=\"middle\" >4</text></svg>",
   "rep": "Stick triangles in a row: 3, 5, 7, 9 sticks. How many sticks for 10 triangles?",
   "why": {
    "30": [
     "Triangles side by side share a stick. Only the first one needs all 3.",
     "forgot that shapes share a side"
    ],
    "20": [
     "Don’t forget the green stick at the start.",
     "left out the starting amount"
    ]
   },
   "id": "p2",
   "concept": "algebra.patterns"
  },
  {
   "k": "num",
   "text": "One table seats 4 dragons. Two tables pushed together seat 6, and three seat 8. How many can sit at 12 tables?",
   "ans": 26,
   "hint": "Each new table adds 2 seats. The 2 dragons at the ends are always there.",
   "sol": [
    "Each table gives 2 seats along its sides, and there are always 2 at the ends.",
    "12 × 2 + 2 = 26."
   ],
   "fig": "<table class=\"dt\"><tr><th>Tables</th><th>1</th><th>2</th><th>3</th></tr><tr><td>Seats</td><td>4</td><td>6</td><td>8</td></tr></table>",
   "why": {
    "48": [
     "That would work if the tables were apart. Pushed together, they lose the seats in between.",
     "multiplied the first number instead of finding the rule"
    ],
    "24": [
     "You have the seats along the sides. Now add the two at the ends.",
     "left out the starting amount"
    ]
   },
   "id": "p3",
   "concept": "algebra.patterns"
  },
  {
   "k": "cmp",
   "text": "What is the rule for this pattern?",
   "opts": [
    "position × 6",
    "position × 5, then add 1",
    "position + 5"
   ],
   "ans": 1,
   "hint": "The jump is 5 each time, so start with position × 5.",
   "sol": [
    "The jump is 5, so start with position × 5.",
    "1 × 5 = 5, but the first number is 6, so add 1."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<table class=\"dt\"><tr><th>Position</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>Number</td><td>6</td><td>11</td><td>16</td><td>21</td></tr></table>",
   "rep": "What is the rule for 6, 11, 16, 21?",
   "why": {
    "0": [
     "That works for the first number only. Test it on the second one.",
     "tested the rule on the first number only"
    ],
    "2": [
     "The numbers go up by 5 each time, so you need to multiply by 5, not add it once.",
     "used the jump as an add-on"
    ]
   },
   "id": "p4",
   "concept": "algebra.patterns"
  },
  {
   "k": "num",
   "text": "A pattern’s rule is: position × 7, then subtract 2. What is the 9th number?",
   "ans": 61,
   "hint": "Put 9 in place of the position.",
   "sol": [
    "9 × 7 = 63.",
    "63 − 2 = 61."
   ],
   "why": {
    "65": [
     "The rule says subtract 2 at the end.",
     "added instead of subtracting"
    ],
    "49": [
     "Multiply first, then subtract the 2.",
     "did the steps in the wrong order"
    ]
   },
   "id": "p5",
   "concept": "algebra.patterns"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "A pattern goes 3, 7, 11, 15. What is the 10th number?",
   "ans": 39,
   "hint": "",
   "sol": [
    "The jump is 4, so start with position × 4. 1 × 4 = 4, which is 1 too many.",
    "The rule is position × 4, then subtract 1: 10 × 4 − 1 = 39."
   ],
   "why": {
    "40": [
     "The jump is right, but test your rule on the first number.",
     "left out the starting amount"
    ],
    "30": [
     "3 is only the first number. Use the jump between the numbers.",
     "multiplied the first number instead of finding the rule"
    ]
   },
   "skill": "Using a pattern to look ahead",
   "id": "c1",
   "concept": "algebra.patterns"
  },
  {
   "k": "cmp",
   "text": "What is the rule for 8, 11, 14, 17?",
   "opts": [
    "position × 8",
    "position × 5, then add 3",
    "position × 3, then add 5"
   ],
   "ans": 2,
   "hint": "",
   "sol": [
    "The jump is 3. 1 × 3 = 3, and 3 + 5 = 8.",
    "So it is position × 3, then add 5."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "That works for the first number only.",
     "tested the rule on the first number only"
    ],
    "1": [
     "The jump is 3, so 3 is what you multiply by.",
     "swapped the jump and the starting amount"
    ]
   },
   "skill": "Finding a rule",
   "id": "c2",
   "concept": "algebra.patterns"
  },
  {
   "k": "num",
   "text": "A row of stick squares uses 25 sticks. How many squares are in it?",
   "ans": 8,
   "hint": "",
   "sol": [
    "Take away the starting stick: 25 − 1 = 24.",
    "Each square uses 3 more: 24 ÷ 3 = 8."
   ],
   "fig": "<svg viewBox=\"0 0 386 116\" style=\"max-width:386px\" role=\"img\" aria-label=\"Patterns made of sticks: 1, 2, 3 shapes in a row\"><path d=\"M16 24L16 68\" stroke=\"#1f8a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M21 20L55 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M21 72L55 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M60 24L60 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><text x=\"38\" y=\"106\" font-size=\"18\" text-anchor=\"middle\" >1</text><path d=\"M104 24L104 68\" stroke=\"#1f8a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M109 20L143 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M109 72L143 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M148 24L148 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M153 20L187 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M153 72L187 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M192 24L192 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><text x=\"148\" y=\"106\" font-size=\"18\" text-anchor=\"middle\" >2</text><path d=\"M236 24L236 68\" stroke=\"#1f8a8a\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M241 20L275 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M241 72L275 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M280 24L280 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M285 20L319 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M285 72L319 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M324 24L324 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M329 20L363 20\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M329 72L363 72\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M368 24L368 68\" stroke=\"#d9633b\" stroke-width=\"7\" stroke-linecap=\"round\"/><text x=\"302\" y=\"106\" font-size=\"18\" text-anchor=\"middle\" >3</text></svg>",
   "rep": "Stick squares in a row: 4, 7, 10 sticks. How many squares use 25 sticks?",
   "why": {
    "6": [
     "The squares share sides, so each one only uses 3 new sticks.",
     "forgot that shapes share a side"
    ]
   },
   "skill": "Working a pattern backwards",
   "id": "c3",
   "concept": "algebra.patterns"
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
   "t": "Growing",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Finding the rule",
   "steps": [
    "e1",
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
