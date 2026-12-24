// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "The Staircase of Spools",
 "hosts": [
  "marguerite",
  "quillan",
  "sprocket"
 ],
 "story": {},
 "examples": [
  {
   "t": "Turn a pattern into an equation",
   "ask": "What is the rule for 5, 8, 11, 14?",
   "steps": [
    "The pattern goes up by 3 every time. That is the number in front of n: 3n.",
    "n is the position. When n is 1, 3n is 3, but the first number is 5. So add 2.",
    "The rule is t = 3n + 2. Check the fourth: 3 × 4 + 2 = 14."
   ],
   "say": "Same step, every time. Very restful.",
   "fig": "<table class=\"dt\"><tr><th>n</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>t</td><td>5</td><td>8</td><td>11</td><td>14</td></tr></table>"
  },
  {
   "t": "Draw it",
   "ask": "What does t = 3n + 2 look like?",
   "steps": [
    "Plot n along and t up: (1, 5), (2, 8) and (3, 11).",
    "The points make a straight line, because each step is the same size.",
    "A pattern that goes down makes a line that slopes down. Its rule takes away: 9, 7, 5, 3 is t = 11 − 2n."
   ],
   "say": "Straight lines are my favourite kind of map.",
   "fig": "<svg viewBox=\"0 0 180 420\" style=\"max-width:180px\" role=\"img\" aria-label=\"A grid with numbered axes\"><rect x=\"30\" y=\"30\" width=\"120\" height=\"360\" fill=\"#fff\"/><path d=\"M30 30V390\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M60 30V390\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M90 30V390\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M120 30V390\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M150 30V390\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 390H150\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M30 360H150\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 330H150\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 300H150\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 270H150\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 240H150\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 210H150\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 180H150\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 150H150\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 120H150\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 90H150\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 60H150\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 30H150\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"60\" y=\"408\" font-size=\"14\" text-anchor=\"middle\" >1</text><text x=\"90\" y=\"408\" font-size=\"14\" text-anchor=\"middle\" >2</text><text x=\"120\" y=\"408\" font-size=\"14\" text-anchor=\"middle\" >3</text><text x=\"150\" y=\"408\" font-size=\"14\" text-anchor=\"middle\" >4</text><text x=\"23\" y=\"365\" font-size=\"14\" text-anchor=\"end\" >1</text><text x=\"23\" y=\"335\" font-size=\"14\" text-anchor=\"end\" >2</text><text x=\"23\" y=\"305\" font-size=\"14\" text-anchor=\"end\" >3</text><text x=\"23\" y=\"275\" font-size=\"14\" text-anchor=\"end\" >4</text><text x=\"23\" y=\"245\" font-size=\"14\" text-anchor=\"end\" >5</text><text x=\"23\" y=\"215\" font-size=\"14\" text-anchor=\"end\" >6</text><text x=\"23\" y=\"185\" font-size=\"14\" text-anchor=\"end\" >7</text><text x=\"23\" y=\"155\" font-size=\"14\" text-anchor=\"end\" >8</text><text x=\"23\" y=\"125\" font-size=\"14\" text-anchor=\"end\" >9</text><text x=\"23\" y=\"95\" font-size=\"14\" text-anchor=\"end\" >10</text><text x=\"23\" y=\"65\" font-size=\"14\" text-anchor=\"end\" >11</text><text x=\"23\" y=\"35\" font-size=\"14\" text-anchor=\"end\" >12</text><text x=\"23\" y=\"407\" font-size=\"14\" text-anchor=\"end\" >0</text><text x=\"168\" y=\"395\" font-size=\"18\" text-anchor=\"middle\" >x</text><text x=\"30\" y=\"20\" font-size=\"18\" text-anchor=\"middle\" >y</text><path d=\"M30 330L129.0 32.999999999999986\" fill=\"none\" stroke=\"#1f8a8a\" stroke-width=\"4\" stroke-linejoin=\"round\"/><circle cx=\"60\" cy=\"240\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"90\" cy=\"150\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"120\" cy=\"60\" r=\"8\" fill=\"#d9633b\"/></svg>"
  }
 ],
 "alt": {
  "t": "Another way: go back to step zero",
  "ask": "What is the rule for 5, 8, 11, 14?",
  "steps": [
   "Go backwards one step from the first number: 5 − 3 = 2. That is where the pattern was before it started.",
   "Start at 2 and climb 3 every time. After n steps you have 2 + 3n.",
   "That is the same as t = 3n + 2. The starting point is what you add, and the step goes with n."
  ],
  "say": null,
  "fig": "<table class=\"dt\"><tr><th>n</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>t</td><td>2</td><td>5</td><td>8</td><td>11</td><td>14</td></tr></table>"
 },
 "practice": [
  {
   "k": "num",
   "text": "5, 10, 15, 20, ?",
   "ans": 25,
   "hint": "Count in fives.",
   "sol": [
    "20 + 5 = 25."
   ],
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "3, 6, 9, 12. How much does it go up each time?",
   "ans": 3,
   "hint": "How far is it from 3 to 6?",
   "sol": [
    "6 − 3 = 3, so it goes up by 3."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "What is the step each time in 7, 11, 15, 19?",
   "ans": 4,
   "hint": "Take each number from the next one.",
   "sol": [
    "11 − 7 = 4 and 15 − 11 = 4, so the step is 4."
   ],
   "id": "p1",
   "concept": "algebra.linear-patterns"
  },
  {
   "k": "cmp",
   "text": "What is the rule for 7, 11, 15, 19?",
   "opts": [
    "t = 3n + 4",
    "t = 4n + 3",
    "t = 4n + 7"
   ],
   "ans": 1,
   "hint": "The step is 4, so start with 4n. What do you add to 4 to get 7?",
   "sol": [
    "The step is 4, so 4n. When n is 1, 4 + 3 = 7.",
    "The rule is t = 4n + 3."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<table class=\"dt\"><tr><th>n</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>t</td><td>7</td><td>11</td><td>15</td><td>19</td></tr></table>",
   "why": {
    "0": [
     "The step is 4, so 4 goes in front of the n.",
     "swapped the jump and the starting amount"
    ],
    "2": [
     "Test n = 1. That gives 11, but the first number is 7.",
     "used the first number as the starting amount"
    ]
   },
   "id": "p2",
   "concept": "algebra.linear-patterns"
  },
  {
   "k": "num",
   "text": "Use t = 4n + 3 to find the 20th number.",
   "ans": 83,
   "hint": "Put 20 in place of n.",
   "sol": [
    "4 × 20 + 3 = 83."
   ],
   "why": {
    "92": [
     "Multiply first, then add 3.",
     "did the steps in the wrong order"
    ]
   },
   "id": "p3",
   "concept": "algebra.linear-patterns"
  },
  {
   "k": "cmp",
   "hot": 1,
   "text": "A rule is t = 2n + 1. Tap the point for n = 3.",
   "fig": "<svg viewBox=\"0 0 300 420\" style=\"max-width:300px\" role=\"group\" aria-label=\"A grid with numbered axes\"><rect x=\"30\" y=\"30\" width=\"240\" height=\"360\" fill=\"#fff\"/><path d=\"M30 30V390\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M70 30V390\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M110 30V390\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M150 30V390\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M190 30V390\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M230 30V390\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M270 30V390\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 390H270\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M30 350H270\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 310H270\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 270H270\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 230H270\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 190H270\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 150H270\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 110H270\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 70H270\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><path d=\"M30 30H270\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"70\" y=\"408\" font-size=\"14\" text-anchor=\"middle\" >1</text><text x=\"110\" y=\"408\" font-size=\"14\" text-anchor=\"middle\" >2</text><text x=\"150\" y=\"408\" font-size=\"14\" text-anchor=\"middle\" >3</text><text x=\"190\" y=\"408\" font-size=\"14\" text-anchor=\"middle\" >4</text><text x=\"230\" y=\"408\" font-size=\"14\" text-anchor=\"middle\" >5</text><text x=\"270\" y=\"408\" font-size=\"14\" text-anchor=\"middle\" >6</text><text x=\"23\" y=\"355\" font-size=\"14\" text-anchor=\"end\" >1</text><text x=\"23\" y=\"315\" font-size=\"14\" text-anchor=\"end\" >2</text><text x=\"23\" y=\"275\" font-size=\"14\" text-anchor=\"end\" >3</text><text x=\"23\" y=\"235\" font-size=\"14\" text-anchor=\"end\" >4</text><text x=\"23\" y=\"195\" font-size=\"14\" text-anchor=\"end\" >5</text><text x=\"23\" y=\"155\" font-size=\"14\" text-anchor=\"end\" >6</text><text x=\"23\" y=\"115\" font-size=\"14\" text-anchor=\"end\" >7</text><text x=\"23\" y=\"75\" font-size=\"14\" text-anchor=\"end\" >8</text><text x=\"23\" y=\"35\" font-size=\"14\" text-anchor=\"end\" >9</text><text x=\"23\" y=\"407\" font-size=\"14\" text-anchor=\"end\" >0</text><text x=\"288\" y=\"395\" font-size=\"18\" text-anchor=\"middle\" >x</text><text x=\"30\" y=\"20\" font-size=\"18\" text-anchor=\"middle\" >y</text><g data-c=\"0\" role=\"button\" tabindex=\"0\" aria-label=\"(0, 9)\"><rect x=\"10.0\" y=\"10.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"30\" cy=\"30\" r=\"13\"/></g><g data-c=\"1\" role=\"button\" tabindex=\"0\" aria-label=\"(1, 9)\"><rect x=\"50.0\" y=\"10.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"70\" cy=\"30\" r=\"13\"/></g><g data-c=\"2\" role=\"button\" tabindex=\"0\" aria-label=\"(2, 9)\"><rect x=\"90.0\" y=\"10.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"110\" cy=\"30\" r=\"13\"/></g><g data-c=\"3\" role=\"button\" tabindex=\"0\" aria-label=\"(3, 9)\"><rect x=\"130.0\" y=\"10.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"150\" cy=\"30\" r=\"13\"/></g><g data-c=\"4\" role=\"button\" tabindex=\"0\" aria-label=\"(4, 9)\"><rect x=\"170.0\" y=\"10.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"190\" cy=\"30\" r=\"13\"/></g><g data-c=\"5\" role=\"button\" tabindex=\"0\" aria-label=\"(5, 9)\"><rect x=\"210.0\" y=\"10.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"230\" cy=\"30\" r=\"13\"/></g><g data-c=\"6\" role=\"button\" tabindex=\"0\" aria-label=\"(6, 9)\"><rect x=\"250.0\" y=\"10.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"270\" cy=\"30\" r=\"13\"/></g><g data-c=\"7\" role=\"button\" tabindex=\"0\" aria-label=\"(0, 8)\"><rect x=\"10.0\" y=\"50.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"30\" cy=\"70\" r=\"13\"/></g><g data-c=\"8\" role=\"button\" tabindex=\"0\" aria-label=\"(1, 8)\"><rect x=\"50.0\" y=\"50.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"70\" cy=\"70\" r=\"13\"/></g><g data-c=\"9\" role=\"button\" tabindex=\"0\" aria-label=\"(2, 8)\"><rect x=\"90.0\" y=\"50.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"110\" cy=\"70\" r=\"13\"/></g><g data-c=\"10\" role=\"button\" tabindex=\"0\" aria-label=\"(3, 8)\"><rect x=\"130.0\" y=\"50.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"150\" cy=\"70\" r=\"13\"/></g><g data-c=\"11\" role=\"button\" tabindex=\"0\" aria-label=\"(4, 8)\"><rect x=\"170.0\" y=\"50.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"190\" cy=\"70\" r=\"13\"/></g><g data-c=\"12\" role=\"button\" tabindex=\"0\" aria-label=\"(5, 8)\"><rect x=\"210.0\" y=\"50.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"230\" cy=\"70\" r=\"13\"/></g><g data-c=\"13\" role=\"button\" tabindex=\"0\" aria-label=\"(6, 8)\"><rect x=\"250.0\" y=\"50.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"270\" cy=\"70\" r=\"13\"/></g><g data-c=\"14\" role=\"button\" tabindex=\"0\" aria-label=\"(0, 7)\"><rect x=\"10.0\" y=\"90.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"30\" cy=\"110\" r=\"13\"/></g><g data-c=\"15\" role=\"button\" tabindex=\"0\" aria-label=\"(1, 7)\"><rect x=\"50.0\" y=\"90.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"70\" cy=\"110\" r=\"13\"/></g><g data-c=\"16\" role=\"button\" tabindex=\"0\" aria-label=\"(2, 7)\"><rect x=\"90.0\" y=\"90.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"110\" cy=\"110\" r=\"13\"/></g><g data-c=\"17\" role=\"button\" tabindex=\"0\" aria-label=\"(3, 7)\"><rect x=\"130.0\" y=\"90.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"150\" cy=\"110\" r=\"13\"/></g><g data-c=\"18\" role=\"button\" tabindex=\"0\" aria-label=\"(4, 7)\"><rect x=\"170.0\" y=\"90.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"190\" cy=\"110\" r=\"13\"/></g><g data-c=\"19\" role=\"button\" tabindex=\"0\" aria-label=\"(5, 7)\"><rect x=\"210.0\" y=\"90.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"230\" cy=\"110\" r=\"13\"/></g><g data-c=\"20\" role=\"button\" tabindex=\"0\" aria-label=\"(6, 7)\"><rect x=\"250.0\" y=\"90.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"270\" cy=\"110\" r=\"13\"/></g><g data-c=\"21\" role=\"button\" tabindex=\"0\" aria-label=\"(0, 6)\"><rect x=\"10.0\" y=\"130.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"30\" cy=\"150\" r=\"13\"/></g><g data-c=\"22\" role=\"button\" tabindex=\"0\" aria-label=\"(1, 6)\"><rect x=\"50.0\" y=\"130.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"70\" cy=\"150\" r=\"13\"/></g><g data-c=\"23\" role=\"button\" tabindex=\"0\" aria-label=\"(2, 6)\"><rect x=\"90.0\" y=\"130.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"110\" cy=\"150\" r=\"13\"/></g><g data-c=\"24\" role=\"button\" tabindex=\"0\" aria-label=\"(3, 6)\"><rect x=\"130.0\" y=\"130.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"150\" cy=\"150\" r=\"13\"/></g><g data-c=\"25\" role=\"button\" tabindex=\"0\" aria-label=\"(4, 6)\"><rect x=\"170.0\" y=\"130.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"190\" cy=\"150\" r=\"13\"/></g><g data-c=\"26\" role=\"button\" tabindex=\"0\" aria-label=\"(5, 6)\"><rect x=\"210.0\" y=\"130.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"230\" cy=\"150\" r=\"13\"/></g><g data-c=\"27\" role=\"button\" tabindex=\"0\" aria-label=\"(6, 6)\"><rect x=\"250.0\" y=\"130.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"270\" cy=\"150\" r=\"13\"/></g><g data-c=\"28\" role=\"button\" tabindex=\"0\" aria-label=\"(0, 5)\"><rect x=\"10.0\" y=\"170.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"30\" cy=\"190\" r=\"13\"/></g><g data-c=\"29\" role=\"button\" tabindex=\"0\" aria-label=\"(1, 5)\"><rect x=\"50.0\" y=\"170.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"70\" cy=\"190\" r=\"13\"/></g><g data-c=\"30\" role=\"button\" tabindex=\"0\" aria-label=\"(2, 5)\"><rect x=\"90.0\" y=\"170.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"110\" cy=\"190\" r=\"13\"/></g><g data-c=\"31\" role=\"button\" tabindex=\"0\" aria-label=\"(3, 5)\"><rect x=\"130.0\" y=\"170.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"150\" cy=\"190\" r=\"13\"/></g><g data-c=\"32\" role=\"button\" tabindex=\"0\" aria-label=\"(4, 5)\"><rect x=\"170.0\" y=\"170.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"190\" cy=\"190\" r=\"13\"/></g><g data-c=\"33\" role=\"button\" tabindex=\"0\" aria-label=\"(5, 5)\"><rect x=\"210.0\" y=\"170.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"230\" cy=\"190\" r=\"13\"/></g><g data-c=\"34\" role=\"button\" tabindex=\"0\" aria-label=\"(6, 5)\"><rect x=\"250.0\" y=\"170.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"270\" cy=\"190\" r=\"13\"/></g><g data-c=\"35\" role=\"button\" tabindex=\"0\" aria-label=\"(0, 4)\"><rect x=\"10.0\" y=\"210.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"30\" cy=\"230\" r=\"13\"/></g><g data-c=\"36\" role=\"button\" tabindex=\"0\" aria-label=\"(1, 4)\"><rect x=\"50.0\" y=\"210.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"70\" cy=\"230\" r=\"13\"/></g><g data-c=\"37\" role=\"button\" tabindex=\"0\" aria-label=\"(2, 4)\"><rect x=\"90.0\" y=\"210.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"110\" cy=\"230\" r=\"13\"/></g><g data-c=\"38\" role=\"button\" tabindex=\"0\" aria-label=\"(3, 4)\"><rect x=\"130.0\" y=\"210.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"150\" cy=\"230\" r=\"13\"/></g><g data-c=\"39\" role=\"button\" tabindex=\"0\" aria-label=\"(4, 4)\"><rect x=\"170.0\" y=\"210.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"190\" cy=\"230\" r=\"13\"/></g><g data-c=\"40\" role=\"button\" tabindex=\"0\" aria-label=\"(5, 4)\"><rect x=\"210.0\" y=\"210.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"230\" cy=\"230\" r=\"13\"/></g><g data-c=\"41\" role=\"button\" tabindex=\"0\" aria-label=\"(6, 4)\"><rect x=\"250.0\" y=\"210.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"270\" cy=\"230\" r=\"13\"/></g><g data-c=\"42\" role=\"button\" tabindex=\"0\" aria-label=\"(0, 3)\"><rect x=\"10.0\" y=\"250.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"30\" cy=\"270\" r=\"13\"/></g><g data-c=\"43\" role=\"button\" tabindex=\"0\" aria-label=\"(1, 3)\"><rect x=\"50.0\" y=\"250.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"70\" cy=\"270\" r=\"13\"/></g><g data-c=\"44\" role=\"button\" tabindex=\"0\" aria-label=\"(2, 3)\"><rect x=\"90.0\" y=\"250.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"110\" cy=\"270\" r=\"13\"/></g><g data-c=\"45\" role=\"button\" tabindex=\"0\" aria-label=\"(3, 3)\"><rect x=\"130.0\" y=\"250.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"150\" cy=\"270\" r=\"13\"/></g><g data-c=\"46\" role=\"button\" tabindex=\"0\" aria-label=\"(4, 3)\"><rect x=\"170.0\" y=\"250.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"190\" cy=\"270\" r=\"13\"/></g><g data-c=\"47\" role=\"button\" tabindex=\"0\" aria-label=\"(5, 3)\"><rect x=\"210.0\" y=\"250.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"230\" cy=\"270\" r=\"13\"/></g><g data-c=\"48\" role=\"button\" tabindex=\"0\" aria-label=\"(6, 3)\"><rect x=\"250.0\" y=\"250.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"270\" cy=\"270\" r=\"13\"/></g><g data-c=\"49\" role=\"button\" tabindex=\"0\" aria-label=\"(0, 2)\"><rect x=\"10.0\" y=\"290.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"30\" cy=\"310\" r=\"13\"/></g><g data-c=\"50\" role=\"button\" tabindex=\"0\" aria-label=\"(1, 2)\"><rect x=\"50.0\" y=\"290.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"70\" cy=\"310\" r=\"13\"/></g><g data-c=\"51\" role=\"button\" tabindex=\"0\" aria-label=\"(2, 2)\"><rect x=\"90.0\" y=\"290.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"110\" cy=\"310\" r=\"13\"/></g><g data-c=\"52\" role=\"button\" tabindex=\"0\" aria-label=\"(3, 2)\"><rect x=\"130.0\" y=\"290.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"150\" cy=\"310\" r=\"13\"/></g><g data-c=\"53\" role=\"button\" tabindex=\"0\" aria-label=\"(4, 2)\"><rect x=\"170.0\" y=\"290.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"190\" cy=\"310\" r=\"13\"/></g><g data-c=\"54\" role=\"button\" tabindex=\"0\" aria-label=\"(5, 2)\"><rect x=\"210.0\" y=\"290.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"230\" cy=\"310\" r=\"13\"/></g><g data-c=\"55\" role=\"button\" tabindex=\"0\" aria-label=\"(6, 2)\"><rect x=\"250.0\" y=\"290.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"270\" cy=\"310\" r=\"13\"/></g><g data-c=\"56\" role=\"button\" tabindex=\"0\" aria-label=\"(0, 1)\"><rect x=\"10.0\" y=\"330.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"30\" cy=\"350\" r=\"13\"/></g><g data-c=\"57\" role=\"button\" tabindex=\"0\" aria-label=\"(1, 1)\"><rect x=\"50.0\" y=\"330.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"70\" cy=\"350\" r=\"13\"/></g><g data-c=\"58\" role=\"button\" tabindex=\"0\" aria-label=\"(2, 1)\"><rect x=\"90.0\" y=\"330.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"110\" cy=\"350\" r=\"13\"/></g><g data-c=\"59\" role=\"button\" tabindex=\"0\" aria-label=\"(3, 1)\"><rect x=\"130.0\" y=\"330.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"150\" cy=\"350\" r=\"13\"/></g><g data-c=\"60\" role=\"button\" tabindex=\"0\" aria-label=\"(4, 1)\"><rect x=\"170.0\" y=\"330.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"190\" cy=\"350\" r=\"13\"/></g><g data-c=\"61\" role=\"button\" tabindex=\"0\" aria-label=\"(5, 1)\"><rect x=\"210.0\" y=\"330.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"230\" cy=\"350\" r=\"13\"/></g><g data-c=\"62\" role=\"button\" tabindex=\"0\" aria-label=\"(6, 1)\"><rect x=\"250.0\" y=\"330.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"270\" cy=\"350\" r=\"13\"/></g><g data-c=\"63\" role=\"button\" tabindex=\"0\" aria-label=\"(0, 0)\"><rect x=\"10.0\" y=\"370.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"30\" cy=\"390\" r=\"13\"/></g><g data-c=\"64\" role=\"button\" tabindex=\"0\" aria-label=\"(1, 0)\"><rect x=\"50.0\" y=\"370.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"70\" cy=\"390\" r=\"13\"/></g><g data-c=\"65\" role=\"button\" tabindex=\"0\" aria-label=\"(2, 0)\"><rect x=\"90.0\" y=\"370.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"110\" cy=\"390\" r=\"13\"/></g><g data-c=\"66\" role=\"button\" tabindex=\"0\" aria-label=\"(3, 0)\"><rect x=\"130.0\" y=\"370.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"150\" cy=\"390\" r=\"13\"/></g><g data-c=\"67\" role=\"button\" tabindex=\"0\" aria-label=\"(4, 0)\"><rect x=\"170.0\" y=\"370.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"190\" cy=\"390\" r=\"13\"/></g><g data-c=\"68\" role=\"button\" tabindex=\"0\" aria-label=\"(5, 0)\"><rect x=\"210.0\" y=\"370.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"230\" cy=\"390\" r=\"13\"/></g><g data-c=\"69\" role=\"button\" tabindex=\"0\" aria-label=\"(6, 0)\"><rect x=\"250.0\" y=\"370.0\" width=\"40\" height=\"40\" fill=\"transparent\"/><circle class=\"hit\" cx=\"270\" cy=\"390\" r=\"13\"/></g></svg>",
   "names": [
    "(0, 9)",
    "(1, 9)",
    "(2, 9)",
    "(3, 9)",
    "(4, 9)",
    "(5, 9)",
    "(6, 9)",
    "(0, 8)",
    "(1, 8)",
    "(2, 8)",
    "(3, 8)",
    "(4, 8)",
    "(5, 8)",
    "(6, 8)",
    "(0, 7)",
    "(1, 7)",
    "(2, 7)",
    "(3, 7)",
    "(4, 7)",
    "(5, 7)",
    "(6, 7)",
    "(0, 6)",
    "(1, 6)",
    "(2, 6)",
    "(3, 6)",
    "(4, 6)",
    "(5, 6)",
    "(6, 6)",
    "(0, 5)",
    "(1, 5)",
    "(2, 5)",
    "(3, 5)",
    "(4, 5)",
    "(5, 5)",
    "(6, 5)",
    "(0, 4)",
    "(1, 4)",
    "(2, 4)",
    "(3, 4)",
    "(4, 4)",
    "(5, 4)",
    "(6, 4)",
    "(0, 3)",
    "(1, 3)",
    "(2, 3)",
    "(3, 3)",
    "(4, 3)",
    "(5, 3)",
    "(6, 3)",
    "(0, 2)",
    "(1, 2)",
    "(2, 2)",
    "(3, 2)",
    "(4, 2)",
    "(5, 2)",
    "(6, 2)",
    "(0, 1)",
    "(1, 1)",
    "(2, 1)",
    "(3, 1)",
    "(4, 1)",
    "(5, 1)",
    "(6, 1)",
    "(0, 0)",
    "(1, 0)",
    "(2, 0)",
    "(3, 0)",
    "(4, 0)",
    "(5, 0)",
    "(6, 0)"
   ],
   "ans": 17,
   "hint": "Work out t first: 2 × 3 + 1. Then go along 3 and up that many.",
   "sol": [
    "t = 2 × 3 + 1 = 7.",
    "Go along 3 and up 7: the point is (3, 7)."
   ],
   "no": "Not there. Have another look at the picture.",
   "xy": 1,
   "rep": "For t = 2n + 1, tap the point where n = 3",
   "why": {
    "24": [
     "Nearly. That is 2n. Now add the 1.",
     "left out the starting amount"
    ]
   },
   "id": "p4",
   "concept": "algebra.linear-patterns"
  },
  {
   "k": "cmp",
   "text": "The oil in a lamp goes 20, 18, 16, 14. What is the rule?",
   "opts": [
    "t = 22 − 2n",
    "t = 2n + 18",
    "t = 20 − 2n"
   ],
   "ans": 0,
   "hint": "It goes down by 2, so the rule takes away 2n. Test n = 1.",
   "sol": [
    "It drops by 2 each time, so take away 2n.",
    "When n is 1, 22 − 2 = 20, so the rule is t = 22 − 2n."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 196 58\" style=\"max-width:196px\" role=\"img\" aria-label=\"4 lamps\"><g transform=\"translate(6 10) scale(1)\"><path d=\"M12 8a8 6 0 0 1 16 0\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M9 9h22v5H9zM8 32h24v5H8z\" fill=\"#14283c\"/><path d=\"M11 14h18v18H11z\" fill=\"#f6b93b\"/></g><g transform=\"translate(52 10) scale(1)\"><path d=\"M12 8a8 6 0 0 1 16 0\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M9 9h22v5H9zM8 32h24v5H8z\" fill=\"#14283c\"/><path d=\"M11 14h18v18H11z\" fill=\"#f6b93b\"/></g><g transform=\"translate(98 10) scale(1)\"><path d=\"M12 8a8 6 0 0 1 16 0\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M9 9h22v5H9zM8 32h24v5H8z\" fill=\"#14283c\"/><path d=\"M11 14h18v18H11z\" fill=\"#f6b93b\"/></g><g transform=\"translate(144 10) scale(1)\"><path d=\"M12 8a8 6 0 0 1 16 0\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M9 9h22v5H9zM8 32h24v5H8z\" fill=\"#14283c\"/><path d=\"M11 14h18v18H11z\" fill=\"#f6b93b\"/></g></svg><table class=\"dt\"><tr><th>n</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>t</td><td>20</td><td>18</td><td>16</td><td>14</td></tr></table>",
   "why": {
    "1": [
     "That one goes up. The oil is going down.",
     "missed that the pattern goes down"
    ],
    "2": [
     "Test n = 1. That gives 18, but the first number is 20.",
     "used the first number as the starting amount"
    ]
   },
   "id": "p5",
   "concept": "algebra.linear-patterns"
  }
 ],
 "check": [
  {
   "k": "cmp",
   "text": "What is the rule for 6, 11, 16, 21?",
   "opts": [
    "t = n + 5",
    "t = 5n + 6",
    "t = 5n + 1"
   ],
   "ans": 2,
   "hint": "",
   "sol": [
    "The step is 5, so 5n. When n is 1, 5 + 1 = 6."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "The step is 5, so 5 goes in front of the n.",
     "used the jump as an add-on"
    ],
    "1": [
     "Test n = 1. That gives 11, not 6.",
     "used the first number as the starting amount"
    ]
   },
   "skill": "Writing the rule as an equation",
   "id": "c1",
   "concept": "algebra.linear-patterns"
  },
  {
   "k": "num",
   "text": "A rule is t = 3n + 4. What is the 15th number?",
   "ans": 49,
   "hint": "",
   "sol": [
    "3 × 15 + 4 = 49."
   ],
   "pre": "t =",
   "why": {
    "57": [
     "Multiply first, then add 4.",
     "did the steps in the wrong order"
    ]
   },
   "skill": "Using the rule to look ahead",
   "id": "c2",
   "concept": "algebra.linear-patterns"
  },
  {
   "k": "num",
   "text": "A rule is t = 4n + 1. Which position gives 41?",
   "ans": 10,
   "hint": "",
   "sol": [
    "4n + 1 = 41, so 4n = 40 and n = 10."
   ],
   "pre": "n =",
   "why": {
    "40": [
     "That is 4n. Now divide by 4.",
     "stopped one step early"
    ],
    "165": "41 is t, the number in the pattern. You need n, its position."
   },
   "skill": "Working backwards from a number",
   "id": "c3",
   "concept": "algebra.linear-patterns"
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
   "t": "The rule",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Up and down",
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
