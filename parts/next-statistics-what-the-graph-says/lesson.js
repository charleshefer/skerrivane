// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Asking the Graph Questions",
 "hosts": [
  "ottoline",
  "dot",
  "fennimore"
 ],
 "story": {},
 "examples": [
  {
   "t": "Read a table with groups",
   "ask": "How many fish weigh less than 2 kg?",
   "steps": [
    "The groups below 2 kg are 0 to 0.99 and 1 to 1.99.",
    "Add them: 2 + 5 = 7 fish.",
    "The biggest group is 2 to 2.99, with 8 fish. That is the most common weight."
   ],
   "say": "Less than two. So add the first two rows.",
   "fig": "<table class=\"dt\"><tr><th>weight (kg)</th><th>fish</th></tr><tr><td>0–0.99</td><td>2</td></tr><tr><td>1–1.99</td><td>5</td></tr><tr><td>2–2.99</td><td>8</td></tr><tr><td>3–3.99</td><td>3</td></tr></table>"
  },
  {
   "t": "Compare the bars",
   "ask": "Do more sky dragons swim or nap?",
   "steps": [
    "Find their colour in the key.",
    "Look only at those bars. Swim is 6 and nap is 4.",
    "So more sky dragons swim.",
    "Always say what you are counting: dragons."
   ],
   "say": "Pick one colour. Ignore the other. Sorry, sea dragons.",
   "fig": "<svg viewBox=\"0 0 452 178\" style=\"max-width:452px\" role=\"img\" aria-label=\"Bar graph with two bars for each group: What dragons do at lunch. read: sea dragons 5, sky dragons 2, swim: sea dragons 3, sky dragons 6, nap: sea dragons 2, sky dragons 4\"><rect x=\"60\" y=\"28\" width=\"380\" height=\"88\" fill=\"#fff\"/><path d=\"M60 116.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"121\" font-size=\"15\" text-anchor=\"end\" >0</text><path d=\"M60 94.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"99\" font-size=\"15\" text-anchor=\"end\" >2</text><path d=\"M60 72.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"77\" font-size=\"15\" text-anchor=\"end\" >4</text><path d=\"M60 50.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"55\" font-size=\"15\" text-anchor=\"end\" >6</text><path d=\"M60 28.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"33\" font-size=\"15\" text-anchor=\"end\" >8</text><path d=\"M60 28V116H440\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><g transform=\"translate(18 72.0) rotate(-90)\"><text x=\"0\" y=\"0\" font-size=\"15\" text-anchor=\"middle\" >dragons</text></g><text x=\"250\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">What dragons do at lunch</text><rect x=\"77.7\" y=\"61.0\" width=\"45.6\" height=\"55.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"123.3\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"123.333\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >read</text><rect x=\"204.4\" y=\"83.0\" width=\"45.6\" height=\"33.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"250.0\" y=\"50.0\" width=\"45.6\" height=\"66.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"250\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >swim</text><rect x=\"331.1\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"376.7\" y=\"72.0\" width=\"45.6\" height=\"44.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"376.667\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >nap</text><rect x=\"80\" y=\"152\" width=\"18\" height=\"18\" fill=\"#1f8a8a\" stroke=\"#14283c\"/><text x=\"104\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sea dragons</text><rect x=\"230\" y=\"152\" width=\"18\" height=\"18\" fill=\"#f6b93b\" stroke=\"#14283c\"/><text x=\"254\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sky dragons</text></svg>"
  }
 ],
 "alt": {
  "t": "Another way: draw the table",
  "ask": "What does the table look like as bars?",
  "steps": [
   "Give each row a bar.",
   "The tallest bar shows the biggest group.",
   "It is tall in the middle and short at the ends. That is its shape."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 432 207\" style=\"max-width:432px\" role=\"img\" aria-label=\"Bar graph: Fish weights. 0–0.99 2, 1–1.99 5, 2–2.99 8, 3–3.99 3\"><rect x=\"60\" y=\"28\" width=\"360\" height=\"125\" fill=\"#fff\"/><path d=\"M60 153.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"158\" font-size=\"15\" text-anchor=\"end\" >0</text><path d=\"M60 128.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"133\" font-size=\"15\" text-anchor=\"end\" >2</text><path d=\"M60 103.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"108\" font-size=\"15\" text-anchor=\"end\" >4</text><path d=\"M60 78.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"83\" font-size=\"15\" text-anchor=\"end\" >6</text><path d=\"M60 53.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"58\" font-size=\"15\" text-anchor=\"end\" >8</text><path d=\"M60 28.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"33\" font-size=\"15\" text-anchor=\"end\" >10</text><path d=\"M60 28V153H420\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"240\" y=\"197\" font-size=\"15\" text-anchor=\"middle\" >kg</text><g transform=\"translate(18 90.5) rotate(-90)\"><text x=\"0\" y=\"0\" font-size=\"15\" text-anchor=\"middle\" >fish</text></g><text x=\"240\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">Fish weights</text><rect x=\"76.2\" y=\"128.0\" width=\"57.6\" height=\"25.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"105\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >0–0.99</text><rect x=\"166.2\" y=\"90.5\" width=\"57.6\" height=\"62.5\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"195\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >1–1.99</text><rect x=\"256.2\" y=\"53.0\" width=\"57.6\" height=\"100.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"285\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >2–2.99</text><rect x=\"346.2\" y=\"115.5\" width=\"57.6\" height=\"37.5\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"375\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >3–3.99</text></svg>"
 },
 "practice": [
  {
   "k": "num",
   "text": "How many dragons have a red hat?",
   "ans": 3,
   "hint": "Find red in the table.",
   "sol": [
    "The table says 3."
   ],
   "fig": "<table class=\"dt\"><tr><th>hat</th><th>dragons</th></tr><tr><td>red</td><td>3</td></tr><tr><td>blue</td><td>5</td></tr></table>",
   "rep": "A table says 3 dragons have a red hat. How many is that?",
   "id": "u1",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "Which was chosen most?",
   "opts": [
    "boat",
    "fish",
    "leaf"
   ],
   "ans": 0,
   "hint": "Which row is longest?",
   "sol": [
    "The boat row is the longest."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 230 140\" style=\"max-width:230px\" role=\"img\" aria-label=\"2 fish, 5 boats and 3 leaves\"><g transform=\"translate(8 4) scale(1)\"><path d=\"M4 20Q18 4 30 20Q18 36 4 20z\" fill=\"#1f8a8a\"/><path d=\"M28 20l10 -9v18z\" fill=\"#1f8a8a\"/><circle cx=\"12\" cy=\"18\" r=\"2.5\" fill=\"#fff\"/></g><g transform=\"translate(50 4) scale(1)\"><path d=\"M4 20Q18 4 30 20Q18 36 4 20z\" fill=\"#1f8a8a\"/><path d=\"M28 20l10 -9v18z\" fill=\"#1f8a8a\"/><circle cx=\"12\" cy=\"18\" r=\"2.5\" fill=\"#fff\"/></g><g transform=\"translate(8 50) scale(1)\"><path d=\"M3 26h34l-6 11H9z\" fill=\"#a8622a\"/><path d=\"M19 3v21H6z\" fill=\"#fff\"/><path d=\"M22 8v16h11z\" fill=\"#d9633b\"/></g><g transform=\"translate(50 50) scale(1)\"><path d=\"M3 26h34l-6 11H9z\" fill=\"#a8622a\"/><path d=\"M19 3v21H6z\" fill=\"#fff\"/><path d=\"M22 8v16h11z\" fill=\"#d9633b\"/></g><g transform=\"translate(92 50) scale(1)\"><path d=\"M3 26h34l-6 11H9z\" fill=\"#a8622a\"/><path d=\"M19 3v21H6z\" fill=\"#fff\"/><path d=\"M22 8v16h11z\" fill=\"#d9633b\"/></g><g transform=\"translate(134 50) scale(1)\"><path d=\"M3 26h34l-6 11H9z\" fill=\"#a8622a\"/><path d=\"M19 3v21H6z\" fill=\"#fff\"/><path d=\"M22 8v16h11z\" fill=\"#d9633b\"/></g><g transform=\"translate(176 50) scale(1)\"><path d=\"M3 26h34l-6 11H9z\" fill=\"#a8622a\"/><path d=\"M19 3v21H6z\" fill=\"#fff\"/><path d=\"M22 8v16h11z\" fill=\"#d9633b\"/></g><g transform=\"translate(8 96) scale(1)\"><path d=\"M6 34C2 14 18 4 36 4C38 24 26 38 6 34z\" fill=\"#6a9a3f\"/><path d=\"M8 33L28 12\" stroke=\"#3f6b38\" stroke-width=\"2.5\"/></g><g transform=\"translate(50 96) scale(1)\"><path d=\"M6 34C2 14 18 4 36 4C38 24 26 38 6 34z\" fill=\"#6a9a3f\"/><path d=\"M8 33L28 12\" stroke=\"#3f6b38\" stroke-width=\"2.5\"/></g><g transform=\"translate(92 96) scale(1)\"><path d=\"M6 34C2 14 18 4 36 4C38 24 26 38 6 34z\" fill=\"#6a9a3f\"/><path d=\"M8 33L28 12\" stroke=\"#3f6b38\" stroke-width=\"2.5\"/></g></svg>",
   "rep": "2 chose fish, 5 chose boat and 3 chose leaf. Which was chosen most?",
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "How many fish weigh from 1 to 1.99 kg?",
   "ans": 5,
   "hint": "Find that row.",
   "sol": [
    "The row says 5."
   ],
   "fig": "<table class=\"dt\"><tr><th>weight (kg)</th><th>fish</th></tr><tr><td>0–0.99</td><td>2</td></tr><tr><td>1–1.99</td><td>5</td></tr><tr><td>2–2.99</td><td>8</td></tr><tr><td>3–3.99</td><td>3</td></tr></table>",
   "rep": "A table says 5 fish weigh from 1 to 1.99 kg. How many is that?",
   "id": "p1",
   "concept": "statistics.y5.reading"
  },
  {
   "k": "num",
   "text": "How many fish weigh 2 kg or more?",
   "ans": 11,
   "hint": "Which rows are 2 or more?",
   "sol": [
    "8 + 3 = 11."
   ],
   "fig": "<table class=\"dt\"><tr><th>weight (kg)</th><th>fish</th></tr><tr><td>0–0.99</td><td>2</td></tr><tr><td>1–1.99</td><td>5</td></tr><tr><td>2–2.99</td><td>8</td></tr><tr><td>3–3.99</td><td>3</td></tr></table>",
   "rep": "8 fish weigh 2 to 2.99 kg and 3 weigh 3 to 3.99 kg. How many weigh 2 kg or more?",
   "why": {
    "8": [
     "Some weigh even more. Add the last row.",
     "left some out"
    ],
    "13": [
     "That counts the 1 to 1.99 row and stops too soon.",
     "added the wrong rows"
    ]
   },
   "id": "p2",
   "concept": "statistics.y5.reading"
  },
  {
   "k": "cmp",
   "text": "Which group has the fewest fish?",
   "opts": [
    "3–3.99",
    "0–0.99",
    "2–2.99"
   ],
   "ans": 1,
   "hint": "Look at the “fish” column.",
   "sol": [
    "Only 2 fish weigh less than 1 kg."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<table class=\"dt\"><tr><th>weight (kg)</th><th>fish</th></tr><tr><td>0–0.99</td><td>2</td></tr><tr><td>1–1.99</td><td>5</td></tr><tr><td>2–2.99</td><td>8</td></tr><tr><td>3–3.99</td><td>3</td></tr></table>",
   "rep": "The groups have 2, 5, 8 and 3 fish. Which has the fewest?",
   "why": {
    "0": [
     "That has 3.",
     "mixed up the biggest weight and the smallest count"
    ],
    "2": [
     "That has the most.",
     "mixed up most and fewest"
    ]
   },
   "id": "p3",
   "concept": "statistics.y5.reading"
  },
  {
   "k": "cmp",
   "text": "What do sea dragons like doing most?",
   "opts": [
    "reading",
    "swimming",
    "napping"
   ],
   "ans": 0,
   "hint": "Find the sea dragon colour.",
   "sol": [
    "The tallest sea dragon bar is read, at 5."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 452 178\" style=\"max-width:452px\" role=\"img\" aria-label=\"Bar graph with two bars for each group: What dragons do at lunch. read: sea dragons 5, sky dragons 2, swim: sea dragons 3, sky dragons 6, nap: sea dragons 2, sky dragons 4\"><rect x=\"60\" y=\"28\" width=\"380\" height=\"88\" fill=\"#fff\"/><path d=\"M60 116.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"121\" font-size=\"15\" text-anchor=\"end\" >0</text><path d=\"M60 94.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"99\" font-size=\"15\" text-anchor=\"end\" >2</text><path d=\"M60 72.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"77\" font-size=\"15\" text-anchor=\"end\" >4</text><path d=\"M60 50.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"55\" font-size=\"15\" text-anchor=\"end\" >6</text><path d=\"M60 28.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"33\" font-size=\"15\" text-anchor=\"end\" >8</text><path d=\"M60 28V116H440\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><g transform=\"translate(18 72.0) rotate(-90)\"><text x=\"0\" y=\"0\" font-size=\"15\" text-anchor=\"middle\" >dragons</text></g><text x=\"250\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">What dragons do at lunch</text><rect x=\"77.7\" y=\"61.0\" width=\"45.6\" height=\"55.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"123.3\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"123.333\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >read</text><rect x=\"204.4\" y=\"83.0\" width=\"45.6\" height=\"33.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"250.0\" y=\"50.0\" width=\"45.6\" height=\"66.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"250\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >swim</text><rect x=\"331.1\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"376.7\" y=\"72.0\" width=\"45.6\" height=\"44.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"376.667\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >nap</text><rect x=\"80\" y=\"152\" width=\"18\" height=\"18\" fill=\"#1f8a8a\" stroke=\"#14283c\"/><text x=\"104\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sea dragons</text><rect x=\"230\" y=\"152\" width=\"18\" height=\"18\" fill=\"#f6b93b\" stroke=\"#14283c\"/><text x=\"254\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sky dragons</text></svg>",
   "rep": "5 sea dragons read, 3 swim and 2 nap. What do they like most?",
   "why": {
    "1": [
     "That is the sky dragons. Check the key.",
     "read the wrong bar"
    ],
    "2": [
     "That is their shortest bar.",
     "mixed up most and fewest"
    ]
   },
   "id": "p4",
   "concept": "statistics.y5.reading"
  },
  {
   "k": "num",
   "text": "How many more sky dragons than sea dragons swim?",
   "ans": 3,
   "hint": "Look at the two bars for swim.",
   "sol": [
    "6 − 3 = 3."
   ],
   "fig": "<svg viewBox=\"0 0 452 178\" style=\"max-width:452px\" role=\"img\" aria-label=\"Bar graph with two bars for each group: What dragons do at lunch. read: sea dragons 5, sky dragons 2, swim: sea dragons 3, sky dragons 6, nap: sea dragons 2, sky dragons 4\"><rect x=\"60\" y=\"28\" width=\"380\" height=\"88\" fill=\"#fff\"/><path d=\"M60 116.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"121\" font-size=\"15\" text-anchor=\"end\" >0</text><path d=\"M60 94.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"99\" font-size=\"15\" text-anchor=\"end\" >2</text><path d=\"M60 72.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"77\" font-size=\"15\" text-anchor=\"end\" >4</text><path d=\"M60 50.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"55\" font-size=\"15\" text-anchor=\"end\" >6</text><path d=\"M60 28.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"33\" font-size=\"15\" text-anchor=\"end\" >8</text><path d=\"M60 28V116H440\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><g transform=\"translate(18 72.0) rotate(-90)\"><text x=\"0\" y=\"0\" font-size=\"15\" text-anchor=\"middle\" >dragons</text></g><text x=\"250\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">What dragons do at lunch</text><rect x=\"77.7\" y=\"61.0\" width=\"45.6\" height=\"55.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"123.3\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"123.333\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >read</text><rect x=\"204.4\" y=\"83.0\" width=\"45.6\" height=\"33.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"250.0\" y=\"50.0\" width=\"45.6\" height=\"66.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"250\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >swim</text><rect x=\"331.1\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"376.7\" y=\"72.0\" width=\"45.6\" height=\"44.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"376.667\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >nap</text><rect x=\"80\" y=\"152\" width=\"18\" height=\"18\" fill=\"#1f8a8a\" stroke=\"#14283c\"/><text x=\"104\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sea dragons</text><rect x=\"230\" y=\"152\" width=\"18\" height=\"18\" fill=\"#f6b93b\" stroke=\"#14283c\"/><text x=\"254\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sky dragons</text></svg>",
   "rep": "6 sky dragons and 3 sea dragons swim. How many more sky dragons is that?",
   "why": {
    "9": [
     "That is all the swimmers.",
     "added instead of subtracting"
    ],
    "6": [
     "That is just the sky dragons.",
     "stopped one step early"
    ]
   },
   "id": "p5",
   "concept": "statistics.y5.reading"
  },
  {
   "k": "num",
   "text": "How many dragons nap altogether?",
   "ans": 6,
   "hint": "Add both colours.",
   "sol": [
    "2 + 4 = 6."
   ],
   "fig": "<svg viewBox=\"0 0 452 178\" style=\"max-width:452px\" role=\"img\" aria-label=\"Bar graph with two bars for each group: What dragons do at lunch. read: sea dragons 5, sky dragons 2, swim: sea dragons 3, sky dragons 6, nap: sea dragons 2, sky dragons 4\"><rect x=\"60\" y=\"28\" width=\"380\" height=\"88\" fill=\"#fff\"/><path d=\"M60 116.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"121\" font-size=\"15\" text-anchor=\"end\" >0</text><path d=\"M60 94.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"99\" font-size=\"15\" text-anchor=\"end\" >2</text><path d=\"M60 72.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"77\" font-size=\"15\" text-anchor=\"end\" >4</text><path d=\"M60 50.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"55\" font-size=\"15\" text-anchor=\"end\" >6</text><path d=\"M60 28.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"33\" font-size=\"15\" text-anchor=\"end\" >8</text><path d=\"M60 28V116H440\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><g transform=\"translate(18 72.0) rotate(-90)\"><text x=\"0\" y=\"0\" font-size=\"15\" text-anchor=\"middle\" >dragons</text></g><text x=\"250\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">What dragons do at lunch</text><rect x=\"77.7\" y=\"61.0\" width=\"45.6\" height=\"55.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"123.3\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"123.333\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >read</text><rect x=\"204.4\" y=\"83.0\" width=\"45.6\" height=\"33.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"250.0\" y=\"50.0\" width=\"45.6\" height=\"66.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"250\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >swim</text><rect x=\"331.1\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"376.7\" y=\"72.0\" width=\"45.6\" height=\"44.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"376.667\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >nap</text><rect x=\"80\" y=\"152\" width=\"18\" height=\"18\" fill=\"#1f8a8a\" stroke=\"#14283c\"/><text x=\"104\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sea dragons</text><rect x=\"230\" y=\"152\" width=\"18\" height=\"18\" fill=\"#f6b93b\" stroke=\"#14283c\"/><text x=\"254\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sky dragons</text></svg>",
   "rep": "2 sea dragons and 4 sky dragons nap. How many nap altogether?",
   "why": {
    "4": [
     "That is one kind. Add the other.",
     "left one number out"
    ],
    "2": [
     "That is one kind. Add the other.",
     "left one number out"
    ]
   },
   "id": "p6",
   "concept": "statistics.y5.reading"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "How many fish weigh less than 3 kg?",
   "ans": 15,
   "hint": "",
   "sol": [
    "2 + 5 + 8 = 15."
   ],
   "fig": "<table class=\"dt\"><tr><th>weight (kg)</th><th>fish</th></tr><tr><td>0–0.99</td><td>2</td></tr><tr><td>1–1.99</td><td>5</td></tr><tr><td>2–2.99</td><td>8</td></tr><tr><td>3–3.99</td><td>3</td></tr></table>",
   "rep": "The groups up to 3 kg have 2, 5 and 8 fish. How many weigh less than 3 kg?",
   "why": {
    "8": [
     "Add all the rows below 3 kg.",
     "left some out"
    ],
    "18": [
     "That is all of them.",
     "added the wrong rows"
    ]
   },
   "skill": "Reading grouped data",
   "id": "c1",
   "concept": "statistics.y5.reading"
  },
  {
   "k": "num",
   "text": "How many more sea dragons than sky dragons read?",
   "ans": 3,
   "hint": "",
   "sol": [
    "5 − 2 = 3."
   ],
   "fig": "<svg viewBox=\"0 0 452 178\" style=\"max-width:452px\" role=\"img\" aria-label=\"Bar graph with two bars for each group: What dragons do at lunch. read: sea dragons 5, sky dragons 2, swim: sea dragons 3, sky dragons 6, nap: sea dragons 2, sky dragons 4\"><rect x=\"60\" y=\"28\" width=\"380\" height=\"88\" fill=\"#fff\"/><path d=\"M60 116.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"121\" font-size=\"15\" text-anchor=\"end\" >0</text><path d=\"M60 94.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"99\" font-size=\"15\" text-anchor=\"end\" >2</text><path d=\"M60 72.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"77\" font-size=\"15\" text-anchor=\"end\" >4</text><path d=\"M60 50.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"55\" font-size=\"15\" text-anchor=\"end\" >6</text><path d=\"M60 28.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"33\" font-size=\"15\" text-anchor=\"end\" >8</text><path d=\"M60 28V116H440\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><g transform=\"translate(18 72.0) rotate(-90)\"><text x=\"0\" y=\"0\" font-size=\"15\" text-anchor=\"middle\" >dragons</text></g><text x=\"250\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">What dragons do at lunch</text><rect x=\"77.7\" y=\"61.0\" width=\"45.6\" height=\"55.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"123.3\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"123.333\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >read</text><rect x=\"204.4\" y=\"83.0\" width=\"45.6\" height=\"33.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"250.0\" y=\"50.0\" width=\"45.6\" height=\"66.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"250\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >swim</text><rect x=\"331.1\" y=\"94.0\" width=\"45.6\" height=\"22.0\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"376.7\" y=\"72.0\" width=\"45.6\" height=\"44.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"376.667\" y=\"137\" font-size=\"15\" text-anchor=\"middle\" >nap</text><rect x=\"80\" y=\"152\" width=\"18\" height=\"18\" fill=\"#1f8a8a\" stroke=\"#14283c\"/><text x=\"104\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sea dragons</text><rect x=\"230\" y=\"152\" width=\"18\" height=\"18\" fill=\"#f6b93b\" stroke=\"#14283c\"/><text x=\"254\" y=\"166\" font-size=\"15\" text-anchor=\"start\" >sky dragons</text></svg>",
   "rep": "5 sea dragons and 2 sky dragons read. How many more sea dragons is that?",
   "why": {
    "7": [
     "That is all the readers.",
     "added instead of subtracting"
    ]
   },
   "skill": "Comparing two groups",
   "id": "c2",
   "concept": "statistics.y5.reading"
  },
  {
   "k": "cmp",
   "text": "What is the most common weight?",
   "opts": [
    "3 to 3.99 kg",
    "0 to 0.99 kg",
    "2 to 2.99 kg"
   ],
   "ans": 2,
   "hint": "",
   "sol": [
    "That group has 8 fish, the most of any."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<table class=\"dt\"><tr><th>weight (kg)</th><th>fish</th></tr><tr><td>0–0.99</td><td>2</td></tr><tr><td>1–1.99</td><td>5</td></tr><tr><td>2–2.99</td><td>8</td></tr><tr><td>3–3.99</td><td>3</td></tr></table>",
   "rep": "The groups 0–0.99, 1–1.99, 2–2.99 and 3–3.99 have 2, 5, 8 and 3 fish. Which weight is most common?",
   "why": {
    "0": [
     "That is the heaviest group, but it has only 3.",
     "mixed up the biggest and the most common"
    ],
    "1": [
     "That has only 2.",
     "mixed up most and fewest"
    ]
   },
   "skill": "Saying what a table shows",
   "id": "c3",
   "concept": "statistics.y5.reading"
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
   "t": "Tables in groups",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Graphs with a key",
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
