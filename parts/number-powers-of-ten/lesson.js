// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Ten, Ten, Ten Again",
 "hosts": [
  "toggle",
  "marguerite",
  "quillan"
 ],
 "story": {},
 "examples": [
  {
   "t": "The small number counts the tens",
   "ask": "What is 10⁴?",
   "steps": [
    "10⁴ means 10 × 10 × 10 × 10. The small 4 is called the exponent. It says how many tens to multiply.",
    "10 × 10 = 100, then 1,000, then 10,000.",
    "So 10⁴ = 10,000. For powers of ten, the exponent is also the number of zeros.",
    "It works for other numbers too: 2³ = 2 × 2 × 2 = 8."
   ],
   "say": "I counted the zeros. Then I counted them again. Zeros all look the same.",
   "fig": "<table class=\"dt\"><tr><th>power</th><th>number</th></tr><tr><td>10<sup>1</sup></td><td>10</td></tr><tr><td>10<sup>2</sup></td><td>100</td></tr><tr><td>10<sup>3</sup></td><td>1,000</td></tr><tr><td>10<sup>4</sup></td><td>10,000</td></tr><tr><td>10<sup>5</sup></td><td>100,000</td></tr></table>"
  },
  {
   "t": "Take a number to pieces",
   "ask": "How do you write 34,506 with powers of 10?",
   "steps": [
    "34,506 is 30,000 + 4,000 + 500 + 6.",
    "30,000 is 3 × 10,000, which is 3 × 10⁴. 4,000 is 4 × 10³. 500 is 5 × 10².",
    "There are no tens, so skip them.",
    "34,506 = 3 × 10⁴ + 4 × 10³ + 5 × 10² + 6"
   ],
   "say": "Every number comes apart. So do most of my sandwiches.",
   "fig": "<svg viewBox=\"0 0 384 92\" style=\"max-width:384px\" role=\"img\" aria-label=\"34,506 in a chart with powers of ten\"><rect x=\"2\" y=\"2\" width=\"76\" height=\"46\" fill=\"#b8cad2\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"40\" y=\"31\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"700\">10<tspan dy=\"-6\" font-size=\"11\">4</tspan></text><rect x=\"2\" y=\"48\" width=\"76\" height=\"42\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"40\" y=\"77\" font-size=\"24\" text-anchor=\"middle\" >3</text><rect x=\"78\" y=\"2\" width=\"76\" height=\"46\" fill=\"#b8cad2\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"116\" y=\"31\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"700\">10<tspan dy=\"-6\" font-size=\"11\">3</tspan></text><rect x=\"78\" y=\"48\" width=\"76\" height=\"42\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"116\" y=\"77\" font-size=\"24\" text-anchor=\"middle\" >4</text><rect x=\"154\" y=\"2\" width=\"76\" height=\"46\" fill=\"#b8cad2\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"192\" y=\"31\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"700\">10<tspan dy=\"-6\" font-size=\"11\">2</tspan></text><rect x=\"154\" y=\"48\" width=\"76\" height=\"42\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"192\" y=\"77\" font-size=\"24\" text-anchor=\"middle\" >5</text><rect x=\"230\" y=\"2\" width=\"76\" height=\"46\" fill=\"#b8cad2\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"268\" y=\"31\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"700\">10<tspan dy=\"-6\" font-size=\"11\">1</tspan></text><rect x=\"230\" y=\"48\" width=\"76\" height=\"42\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"268\" y=\"77\" font-size=\"24\" text-anchor=\"middle\" >0</text><rect x=\"306\" y=\"2\" width=\"76\" height=\"46\" fill=\"#b8cad2\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"344\" y=\"31\" font-size=\"14\" text-anchor=\"middle\" font-weight=\"700\">ones</text><rect x=\"306\" y=\"48\" width=\"76\" height=\"42\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"344\" y=\"77\" font-size=\"24\" text-anchor=\"middle\" >6</text></svg>"
  }
 ],
 "alt": {
  "t": "Another way: write it the long way",
  "ask": "What is 5 × 10³?",
  "steps": [
   "Write out every ten: 5 × 10 × 10 × 10.",
   "Go one step at a time: 50, 500, 5,000.",
   "Count the tens as you go. There were 3 of them, and that is what the small 3 told you."
  ],
  "say": null,
  "fig": "<table class=\"dt\"><tr><th>step</th><th>so far</th></tr><tr><td>start</td><td>5</td></tr><tr><td>× 10</td><td>50</td></tr><tr><td>× 10</td><td>500</td></tr><tr><td>× 10</td><td>5,000</td></tr></table>"
 },
 "practice": [
  {
   "k": "num",
   "text": "10 × 10 = ?",
   "ans": 100,
   "hint": "Ten tens.",
   "sol": [
    "Ten tens are 100."
   ],
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "6 × 100 = ?",
   "ans": 600,
   "hint": "6 hundreds.",
   "sol": [
    "6 hundreds is 600."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "What is 10⁵ as an ordinary number?",
   "ans": 100000,
   "hint": "How many zeros?",
   "sol": [
    "10⁵ is 1 followed by 5 zeros: 100,000."
   ],
   "why": {
    "50": [
     "10⁵ means five tens multiplied together, not 10 × 5.",
     "multiplied by the exponent"
    ],
    "10000": [
     "That is 10⁴. One more zero.",
     "was one zero out in a power of ten"
    ],
    "1000000": [
     "That is 10⁶. One zero too many.",
     "was one zero out in a power of ten"
    ]
   },
   "id": "p1",
   "concept": "number.powers-of-ten"
  },
  {
   "k": "cmp",
   "text": "Which one is the same as 1,000,000?",
   "opts": [
    "10⁷",
    "6¹⁰",
    "10⁶",
    "10⁵"
   ],
   "ans": 2,
   "hint": "Count the zeros.",
   "sol": [
    "One million has 6 zeros, so it is 10⁶."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "That has seven zeros.",
     "was one zero out in a power of ten"
    ],
    "1": [
     "That is ten sixes multiplied together.",
     "swapped the base and the exponent"
    ],
    "3": [
     "That has five zeros.",
     "was one zero out in a power of ten"
    ]
   },
   "id": "p2",
   "concept": "number.powers-of-ten"
  },
  {
   "k": "num",
   "text": "2⁴ = ?",
   "ans": 16,
   "hint": "Write 2 down four times and multiply.",
   "sol": [
    "2 × 2 = 4, then 4 × 2 = 8, then 8 × 2 = 16."
   ],
   "why": {
    "8": [
     "2⁴ means 2 × 2 × 2 × 2, not 2 × 4.",
     "multiplied by the exponent"
    ],
    "24": [
     "The small 4 is not a digit.",
     "misread the small number"
    ],
    "6": [
     "2⁴ means 2 × 2 × 2 × 2.",
     "added the exponent"
    ]
   },
   "id": "p3",
   "concept": "number.powers-of-ten"
  },
  {
   "k": "num",
   "text": "What is 6 × 10³?",
   "ans": 6000,
   "hint": "What is 10³?",
   "sol": [
    "10³ = 1,000, and 6 × 1,000 = 6,000."
   ],
   "why": {
    "180": [
     "10³ is 10 × 10 × 10, not 10 × 3.",
     "multiplied by the exponent"
    ],
    "600": [
     "That is 6 × 10².",
     "was one zero out in a power of ten"
    ],
    "60000": [
     "That is 6 × 10⁴.",
     "was one zero out in a power of ten"
    ]
   },
   "id": "p4",
   "concept": "number.powers-of-ten"
  },
  {
   "k": "num",
   "text": "Write this as an ordinary number: 7 × 10⁴ + 2 × 10² + 5",
   "ans": 70205,
   "hint": "There are no thousands and no tens.",
   "sol": [
    "7 × 10⁴ is 70,000. 2 × 10² is 200. Then add 5.",
    "70,000 + 200 + 5 = 70,205."
   ],
   "why": {
    "725": [
     "Every empty column needs a 0.",
     "left out a zero"
    ],
    "7205": [
     "10⁴ is ten thousand, so 7 × 10⁴ is 70,000.",
     "was one zero out in a power of ten"
    ],
    "70025": [
     "10² is 100, so 2 × 10² is 200.",
     "was one zero out in a power of ten"
    ]
   },
   "id": "p5",
   "concept": "number.powers-of-ten"
  },
  {
   "k": "cmp",
   "text": "Which one is the biggest?",
   "opts": [
    "3 × 10⁵",
    "98,000",
    "9 × 10⁴"
   ],
   "ans": 0,
   "hint": "Write them all as ordinary numbers.",
   "sol": [
    "300,000, 98,000 and 90,000. The first is the biggest."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "1": [
     "3 × 10⁵ is 300,000.",
     "compared the digits without looking at the size"
    ],
    "2": [
     "9 × 10⁴ is 90,000 and 3 × 10⁵ is 300,000.",
     "compared the digits without looking at the size"
    ]
   },
   "id": "p6",
   "concept": "number.powers-of-ten"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "What is 10³ as an ordinary number?",
   "ans": 1000,
   "hint": "",
   "sol": [
    "10 × 10 × 10 = 1,000."
   ],
   "why": {
    "30": [
     "10³ is 10 × 10 × 10, not 10 × 3.",
     "multiplied by the exponent"
    ],
    "100": [
     "That is 10².",
     "was one zero out in a power of ten"
    ],
    "10000": [
     "That is 10⁴.",
     "was one zero out in a power of ten"
    ]
   },
   "skill": "Reading a power of ten",
   "id": "c1",
   "concept": "number.powers-of-ten"
  },
  {
   "k": "num",
   "text": "3⁴ = ?",
   "ans": 81,
   "hint": "",
   "sol": [
    "3 × 3 = 9, then 9 × 3 = 27, then 27 × 3 = 81."
   ],
   "why": {
    "12": [
     "3⁴ means 3 × 3 × 3 × 3, not 3 × 4.",
     "multiplied by the exponent"
    ],
    "27": [
     "That is 3³. Multiply by 3 once more.",
     "stopped one step early"
    ]
   },
   "skill": "Working out other powers",
   "id": "c2",
   "concept": "number.powers-of-ten"
  },
  {
   "k": "num",
   "text": "Write this as an ordinary number: 4 × 10⁵ + 3 × 10³ + 9 × 10",
   "ans": 403090,
   "hint": "",
   "sol": [
    "400,000 + 3,000 + 90 = 403,090."
   ],
   "why": {
    "439": [
     "Every empty column needs a 0.",
     "left out a zero"
    ],
    "43090": [
     "4 × 10⁵ is 400,000.",
     "was one zero out in a power of ten"
    ],
    "403009": [
     "9 × 10 is 90.",
     "was one zero out in a power of ten"
    ]
   },
   "skill": "Reading expanded form",
   "id": "c3",
   "concept": "number.powers-of-ten"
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
   "t": "Powers",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Expanded form",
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
