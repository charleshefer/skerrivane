// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Sorting It Into Groups",
 "hosts": [
  "ottoline",
  "sprocket",
  "marguerite"
 ],
 "story": {},
 "examples": [
  {
   "t": "Put measurements in groups",
   "ask": "Tails of 1.2 m, 0.7 m, 1.9 m and 2.4 m. How do you sort them?",
   "steps": [
    "Measurements are hardly ever the same, so put them in groups.",
    "The groups are 0 to 0.99, 1 to 1.99, and 2 to 2.99.",
    "1.2 and 1.9 both go in the 1 to 1.99 group.",
    "Every number has exactly one group. None overlap."
   ],
   "say": "Boxes. With labels. Bliss.",
   "fig": "<table class=\"dt\"><tr><th>tail (m)</th><th>how many</th></tr><tr><td>0–0.99</td><td>1</td></tr><tr><td>1–1.99</td><td>2</td></tr><tr><td>2–2.99</td><td>1</td></tr></table>"
  },
  {
   "t": "Two bars side by side",
   "ask": "Who does what at lunch?",
   "steps": [
    "We asked each dragon two things: their kind, and what they do.",
    "The things they do go along the bottom.",
    "The colours show the kind of dragon. The key tells you which is which.",
    "3 sea dragons swim and 6 sky dragons swim."
   ],
   "say": "Two colours, two kinds. Read the key first.",
   "fig": "<svg viewBox=\"0 0 452 178\" style=\"max-width:452px\" role=\"img\" aria-label=\"Bar graph with two bars for each group: What dragons do at lunch. read: sea dragons 5, sky dragons 2, swim: sea dragons 3, sky dragons 6, nap: sea dragons 2, sky dragons 4\"><rect x=\"60\" y=\"28\" width=\"380\" height=\"88\" fill=\"#fff\"/><path d=\"M60 116.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"121\" font-size=\"15\" text-anchor=\"end\" >0</text><path d=\"M60 94.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"99\" font-size=\"15\" text-anchor=\"end\" >2</text><path d=\"M60 72.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"77\" font-size=\"15\" text-anchor=\"end\" >4</text><path d=\"M60 50.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"55\" font-size=\"15\" text-anchor=\"end\" >6</text><path d=\"M60 28.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"33\" font-size=\"15\" text-anchor=\"end\" >8</text><path d=\"M60 28V116H440\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><g transform=\"translate(18 72.0) rotate(-90)\"><text x=\"0\" y=\"0\" font-size=\"15\" text-anchor=\"middle\" >dragons</text></g><text x=\"250\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">What dragons do at lunch</text><rect x=\"77.7\" y=\"61.0\" width=\"45.6\" height=\"55.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"123.3\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"123.333\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >read</text><rect x=\"204.4\" y=\"83.0\" width=\"45.6\" height=\"33.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"250.0\" y=\"50.0\" width=\"45.6\" height=\"66.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"250\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >swim</text><rect x=\"331.1\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"376.7\" y=\"72.0\" width=\"45.6\" height=\"44.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"376.667\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >nap</text><rect x=\"80\" y=\"152\" width=\"18\" height=\"18\" fill=\"#1f8a8a\" stroke=\"#14283c\"/><text x=\"104\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sea dragons</text><rect x=\"230\" y=\"152\" width=\"18\" height=\"18\" fill=\"#f6b93b\" stroke=\"#14283c\"/><text x=\"254\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sky dragons</text></svg>"
  }
 ],
 "alt": {
  "t": "Another way: real boxes",
  "ask": "Sort 1.4, 2.7, 1.9 and 2.1",
  "steps": [
   "Get two boxes. Label them “starts with 1” and “starts with 2”.",
   "Drop each number in: 1.4 and 1.9, then 2.7 and 2.1.",
   "2 in each box. That is your table."
  ],
  "say": null,
  "fig": "<table class=\"dt\"><tr><th>group</th><th>how many</th></tr><tr><td>1–1.99</td><td>2</td></tr><tr><td>2–2.99</td><td>2</td></tr></table>"
 },
 "practice": [
  {
   "k": "num",
   "text": "How many dragons chose swim?",
   "ans": 6,
   "hint": "How tall is the bar?",
   "sol": [
    "The bar goes up to 6."
   ],
   "fig": "<svg viewBox=\"0 0 432 155\" style=\"max-width:432px\" role=\"img\" aria-label=\"Bar graph: Lunchtime. read 2, swim 6, nap 4\"><rect x=\"60\" y=\"28\" width=\"360\" height=\"95\" fill=\"#fff\"/><path d=\"M60 123.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"128\" font-size=\"15\" text-anchor=\"end\" >0</text><path d=\"M60 99.2h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"104.25\" font-size=\"15\" text-anchor=\"end\" >2</text><path d=\"M60 75.5h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"80.5\" font-size=\"15\" text-anchor=\"end\" >4</text><path d=\"M60 51.8h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"56.75\" font-size=\"15\" text-anchor=\"end\" >6</text><path d=\"M60 28.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"33\" font-size=\"15\" text-anchor=\"end\" >8</text><path d=\"M60 28V123H420\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><g transform=\"translate(18 75.5) rotate(-90)\"><text x=\"0\" y=\"0\" font-size=\"15\" text-anchor=\"middle\" >dragons</text></g><text x=\"240\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">Lunchtime</text><rect x=\"81.6\" y=\"99.2\" width=\"76.8\" height=\"23.8\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"120\" y=\"144\" font-size=\"15\" text-anchor=\"middle\" >read</text><rect x=\"201.6\" y=\"51.8\" width=\"76.8\" height=\"71.2\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"240\" y=\"144\" font-size=\"15\" text-anchor=\"middle\" >swim</text><rect x=\"321.6\" y=\"75.5\" width=\"76.8\" height=\"47.5\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"360\" y=\"144\" font-size=\"15\" text-anchor=\"middle\" >nap</text></svg>",
   "rep": "The bar for swim goes up to 6. How many chose it?",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "Round 6.8 to the nearest whole number.",
   "ans": 7,
   "hint": "6 or 7?",
   "sol": [
    "8 tenths is past halfway."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "Round 4.63 m to the nearest metre.",
   "ans": 5,
   "hint": "4 or 5?",
   "sol": [
    "4.63 is past halfway, so it is 5 m."
   ],
   "unit": "m",
   "why": {
    "4": [
     "Halfway is 4.5.",
     "rounded the wrong way"
    ],
    "4.6": [
     "That is the nearest tenth.",
     "rounded to the wrong place"
    ]
   },
   "dec": 1,
   "id": "p1",
   "concept": "statistics.y5.data"
  },
  {
   "k": "cmp",
   "text": "Which group does 1.95 go in?",
   "opts": [
    "2–2.99",
    "1–1.99",
    "0–0.99"
   ],
   "ans": 1,
   "hint": "Is it more than 2 yet?",
   "sol": [
    "1.95 is between 1 and 1.99."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "1.95 is less than 2.",
     "rounded before sorting"
    ],
    "2": [
     "1.95 is more than 1."
    ]
   },
   "id": "p2",
   "concept": "statistics.y5.data"
  },
  {
   "k": "num",
   "text": "Tails: 0.4, 1.1, 1.6, 2.3, 1.8, 0.9. How many go in the 1 to 1.99 group?",
   "ans": 3,
   "hint": "Look for the ones that start with 1.",
   "sol": [
    "1.1, 1.6 and 1.8: 3 tails."
   ],
   "why": {
    "2": [
     "Check each one again.",
     "left some out"
    ]
   },
   "id": "p3",
   "concept": "statistics.y5.data"
  },
  {
   "k": "cmp",
   "text": "In the graph, what do the colours show?",
   "opts": [
    "what they do at lunch",
    "how many there are",
    "the kind of dragon"
   ],
   "ans": 2,
   "hint": "Look at the key.",
   "sol": [
    "The key says which colour is which kind."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 452 178\" style=\"max-width:452px\" role=\"img\" aria-label=\"Bar graph with two bars for each group: What dragons do at lunch. read: sea dragons 5, sky dragons 2, swim: sea dragons 3, sky dragons 6, nap: sea dragons 2, sky dragons 4\"><rect x=\"60\" y=\"28\" width=\"380\" height=\"88\" fill=\"#fff\"/><path d=\"M60 116.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"121\" font-size=\"15\" text-anchor=\"end\" >0</text><path d=\"M60 94.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"99\" font-size=\"15\" text-anchor=\"end\" >2</text><path d=\"M60 72.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"77\" font-size=\"15\" text-anchor=\"end\" >4</text><path d=\"M60 50.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"55\" font-size=\"15\" text-anchor=\"end\" >6</text><path d=\"M60 28.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"33\" font-size=\"15\" text-anchor=\"end\" >8</text><path d=\"M60 28V116H440\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><g transform=\"translate(18 72.0) rotate(-90)\"><text x=\"0\" y=\"0\" font-size=\"15\" text-anchor=\"middle\" >dragons</text></g><text x=\"250\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">What dragons do at lunch</text><rect x=\"77.7\" y=\"61.0\" width=\"45.6\" height=\"55.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"123.3\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"123.333\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >read</text><rect x=\"204.4\" y=\"83.0\" width=\"45.6\" height=\"33.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"250.0\" y=\"50.0\" width=\"45.6\" height=\"66.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"250\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >swim</text><rect x=\"331.1\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"376.7\" y=\"72.0\" width=\"45.6\" height=\"44.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"376.667\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >nap</text><rect x=\"80\" y=\"152\" width=\"18\" height=\"18\" fill=\"#1f8a8a\" stroke=\"#14283c\"/><text x=\"104\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sea dragons</text><rect x=\"230\" y=\"152\" width=\"18\" height=\"18\" fill=\"#f6b93b\" stroke=\"#14283c\"/><text x=\"254\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sky dragons</text></svg>",
   "rep": "In a graph with two colours of bars and a key, what do the colours show?",
   "why": {
    "0": [
     "That is along the bottom.",
     "mixed up the two variables"
    ],
    "1": [
     "That is up the side.",
     "misread the parts of the graph"
    ]
   },
   "id": "p4",
   "concept": "statistics.y5.data"
  },
  {
   "k": "num",
   "text": "How many sea dragons read?",
   "ans": 5,
   "hint": "Find “read”. Then find the right colour.",
   "sol": [
    "The sea dragon bar for read goes up to 5."
   ],
   "fig": "<svg viewBox=\"0 0 452 178\" style=\"max-width:452px\" role=\"img\" aria-label=\"Bar graph with two bars for each group: What dragons do at lunch. read: sea dragons 5, sky dragons 2, swim: sea dragons 3, sky dragons 6, nap: sea dragons 2, sky dragons 4\"><rect x=\"60\" y=\"28\" width=\"380\" height=\"88\" fill=\"#fff\"/><path d=\"M60 116.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"121\" font-size=\"15\" text-anchor=\"end\" >0</text><path d=\"M60 94.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"99\" font-size=\"15\" text-anchor=\"end\" >2</text><path d=\"M60 72.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"77\" font-size=\"15\" text-anchor=\"end\" >4</text><path d=\"M60 50.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"55\" font-size=\"15\" text-anchor=\"end\" >6</text><path d=\"M60 28.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"33\" font-size=\"15\" text-anchor=\"end\" >8</text><path d=\"M60 28V116H440\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><g transform=\"translate(18 72.0) rotate(-90)\"><text x=\"0\" y=\"0\" font-size=\"15\" text-anchor=\"middle\" >dragons</text></g><text x=\"250\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">What dragons do at lunch</text><rect x=\"77.7\" y=\"61.0\" width=\"45.6\" height=\"55.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"123.3\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"123.333\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >read</text><rect x=\"204.4\" y=\"83.0\" width=\"45.6\" height=\"33.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"250.0\" y=\"50.0\" width=\"45.6\" height=\"66.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"250\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >swim</text><rect x=\"331.1\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"376.7\" y=\"72.0\" width=\"45.6\" height=\"44.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"376.667\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >nap</text><rect x=\"80\" y=\"152\" width=\"18\" height=\"18\" fill=\"#1f8a8a\" stroke=\"#14283c\"/><text x=\"104\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sea dragons</text><rect x=\"230\" y=\"152\" width=\"18\" height=\"18\" fill=\"#f6b93b\" stroke=\"#14283c\"/><text x=\"254\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sky dragons</text></svg>",
   "rep": "In a graph, 5 sea dragons and 2 sky dragons read. How many sea dragons read?",
   "why": {
    "2": [
     "That is the sky dragons. Check the key.",
     "read the wrong bar"
    ]
   },
   "id": "p5",
   "concept": "statistics.y5.data"
  },
  {
   "k": "cmp",
   "text": "A table shows ages 0–9, 10–20 and 20–29. What is wrong?",
   "opts": [
    "20 fits in two groups",
    "nothing",
    "there are too few groups"
   ],
   "ans": 0,
   "hint": "Try to place 20.",
   "sol": [
    "20 is in both 10–20 and 20–29. The middle group should be 10–19."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "1": [
     "Where would you put 20?",
     "did not notice overlapping groups"
    ],
    "2": [
     "Three is fine."
    ]
   },
   "id": "p6",
   "concept": "statistics.y5.data"
  }
 ],
 "check": [
  {
   "k": "cmp",
   "text": "Which group does 3.0 go in?",
   "opts": [
    "3–3.99",
    "2–2.99",
    "4–4.99"
   ],
   "ans": 0,
   "hint": "",
   "sol": [
    "3.0 is the start of the 3 to 3.99 group."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "1": [
     "3.0 is more than 2.99.",
     "put it in the wrong group"
    ],
    "2": [
     "3.0 is less than 4.",
     "put it in the wrong group"
    ]
   },
   "skill": "Sorting into groups",
   "id": "c1",
   "concept": "statistics.y5.data"
  },
  {
   "k": "num",
   "text": "Round 12.4 cm to the nearest centimetre.",
   "ans": 12,
   "hint": "",
   "sol": [
    "4 tenths is less than halfway, so it is 12 cm."
   ],
   "unit": "cm",
   "why": {
    "13": [
     "Halfway is 12.5.",
     "rounded the wrong way"
    ]
   },
   "skill": "Rounding a measurement",
   "id": "c2",
   "concept": "statistics.y5.data"
  },
  {
   "k": "num",
   "text": "How many sky dragons nap?",
   "ans": 4,
   "hint": "",
   "sol": [
    "The sky dragon bar for nap goes up to 4."
   ],
   "fig": "<svg viewBox=\"0 0 452 178\" style=\"max-width:452px\" role=\"img\" aria-label=\"Bar graph with two bars for each group: What dragons do at lunch. read: sea dragons 5, sky dragons 2, swim: sea dragons 3, sky dragons 6, nap: sea dragons 2, sky dragons 4\"><rect x=\"60\" y=\"28\" width=\"380\" height=\"88\" fill=\"#fff\"/><path d=\"M60 116.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"121\" font-size=\"15\" text-anchor=\"end\" >0</text><path d=\"M60 94.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"99\" font-size=\"15\" text-anchor=\"end\" >2</text><path d=\"M60 72.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"77\" font-size=\"15\" text-anchor=\"end\" >4</text><path d=\"M60 50.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"55\" font-size=\"15\" text-anchor=\"end\" >6</text><path d=\"M60 28.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"33\" font-size=\"15\" text-anchor=\"end\" >8</text><path d=\"M60 28V116H440\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><g transform=\"translate(18 72.0) rotate(-90)\"><text x=\"0\" y=\"0\" font-size=\"15\" text-anchor=\"middle\" >dragons</text></g><text x=\"250\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">What dragons do at lunch</text><rect x=\"77.7\" y=\"61.0\" width=\"45.6\" height=\"55.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"123.3\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"123.333\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >read</text><rect x=\"204.4\" y=\"83.0\" width=\"45.6\" height=\"33.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"250.0\" y=\"50.0\" width=\"45.6\" height=\"66.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"250\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >swim</text><rect x=\"331.1\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"376.7\" y=\"72.0\" width=\"45.6\" height=\"44.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"376.667\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >nap</text><rect x=\"80\" y=\"152\" width=\"18\" height=\"18\" fill=\"#1f8a8a\" stroke=\"#14283c\"/><text x=\"104\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sea dragons</text><rect x=\"230\" y=\"152\" width=\"18\" height=\"18\" fill=\"#f6b93b\" stroke=\"#14283c\"/><text x=\"254\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sky dragons</text></svg>",
   "rep": "In a graph, 2 sea dragons and 4 sky dragons nap. How many sky dragons nap?",
   "why": {
    "2": [
     "That is the sea dragons. Check the key.",
     "read the wrong bar"
    ]
   },
   "skill": "Reading a graph with two bars",
   "id": "c3",
   "concept": "statistics.y5.data"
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
   "t": "Measuring and grouping",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Two questions at once",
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
