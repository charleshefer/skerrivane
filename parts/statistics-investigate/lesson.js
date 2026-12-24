// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "The Graph That Told a Fib",
 "hosts": [
  "ottoline",
  "fennimore",
  "quillan"
 ],
 "story": {},
 "examples": [
  {
   "t": "What kind of data is it?",
   "ask": "Eye colour, number of toes, wing length. How are they different?",
   "steps": [
    "A variable is the thing you are finding out about.",
    "Eye colour puts dragons into groups. That is a categorical variable.",
    "Number of toes is counted, so it goes up in whole steps. That is a discrete variable.",
    "Wing length is measured, so it can be anything, such as 2.37 m. That is a continuous variable."
   ],
   "say": "Groups, counts and measures. Everything in my garden is one of the three.",
   "fig": "<table class=\"dt\"><tr><th>variable</th><th>kind</th><th>good graph</th></tr><tr><td>eye colour</td><td>categorical</td><td>bar graph</td></tr><tr><td>number of toes</td><td>discrete</td><td>dot plot</td></tr><tr><td>height each week</td><td>continuous, over time</td><td>line graph</td></tr></table>"
  },
  {
   "t": "Before you believe a graph",
   "ask": "Are Fennimore’s buns twice as popular?",
   "steps": [
    "Look at the side first. It starts at 48, not at 0.",
    "His bar looks twice as tall, but the numbers are 52 and 50. That is a difference of 2.",
    "Check for a title, labels, units and an even scale. If something is missing, ask why.",
    "Say what the graph shows using its numbers, not just its shape."
   ],
   "say": "He’s a good baker. He’s a sneaky artist.",
   "fig": "<svg viewBox=\"0 0 372 185\" style=\"max-width:372px\" role=\"img\" aria-label=\"Buns sold. The side starts at 48, not 0. Fennimore 52, Marguerite 50\"><rect x=\"60\" y=\"28\" width=\"300\" height=\"125\" fill=\"#fff\"/><path d=\"M60 28V153H360\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"210\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">Buns sold</text><path d=\"M60 153.0h300\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"158\" font-size=\"15\" text-anchor=\"end\" >48</text><path d=\"M60 128.0h300\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"133\" font-size=\"15\" text-anchor=\"end\" >49</text><path d=\"M60 103.0h300\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"108\" font-size=\"15\" text-anchor=\"end\" >50</text><path d=\"M60 78.0h300\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"83\" font-size=\"15\" text-anchor=\"end\" >51</text><path d=\"M60 53.0h300\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"58\" font-size=\"15\" text-anchor=\"end\" >52</text><path d=\"M60 28.0h300\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"33\" font-size=\"15\" text-anchor=\"end\" >53</text><rect x=\"90.0\" y=\"53.0\" width=\"90.0\" height=\"100.0\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"135\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >Fennimore</text><rect x=\"240.0\" y=\"103.0\" width=\"90.0\" height=\"50.0\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"285\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >Marguerite</text></svg>"
  }
 ],
 "alt": {
  "t": "Another way: draw it again from zero",
  "ask": "Is one bar really twice the other?",
  "steps": [
   "Draw the same two bars on a side that starts at 0.",
   "52 and 50 now look almost the same, because they are almost the same.",
   "Whenever a bar graph surprises you, imagine it with the bottom put back."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 432 185\" style=\"max-width:432px\" role=\"img\" aria-label=\"Bar graph: Buns sold. Fennimore 52, Marguerite 50\"><rect x=\"60\" y=\"28\" width=\"360\" height=\"125\" fill=\"#fff\"/><path d=\"M60 153.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"158\" font-size=\"15\" text-anchor=\"end\" >0</text><path d=\"M60 132.2h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"137.167\" font-size=\"15\" text-anchor=\"end\" >10</text><path d=\"M60 111.3h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"116.333\" font-size=\"15\" text-anchor=\"end\" >20</text><path d=\"M60 90.5h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"95.5\" font-size=\"15\" text-anchor=\"end\" >30</text><path d=\"M60 69.7h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"74.6667\" font-size=\"15\" text-anchor=\"end\" >40</text><path d=\"M60 48.8h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"53.8333\" font-size=\"15\" text-anchor=\"end\" >50</text><path d=\"M60 28.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"33\" font-size=\"15\" text-anchor=\"end\" >60</text><path d=\"M60 28V153H420\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><g transform=\"translate(18 90.5) rotate(-90)\"><text x=\"0\" y=\"0\" font-size=\"15\" text-anchor=\"middle\" >buns</text></g><text x=\"240\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">Buns sold</text><rect x=\"92.4\" y=\"44.7\" width=\"115.2\" height=\"108.3\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"150\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >Fennimore</text><rect x=\"272.4\" y=\"48.8\" width=\"115.2\" height=\"104.2\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"330\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >Marguerite</text></svg>"
 },
 "practice": [
  {
   "k": "cmp",
   "text": "How many dragons chose blue?",
   "opts": [
    "2",
    "3",
    "4"
   ],
   "ans": 2,
   "hint": "Look at the bar above blue.",
   "sol": [
    "The blue bar goes up to 4."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 432 185\" style=\"max-width:432px\" role=\"img\" aria-label=\"Bar graph: Favourite colour. red 2, blue 4, gold 3\"><rect x=\"60\" y=\"28\" width=\"360\" height=\"125\" fill=\"#fff\"/><path d=\"M60 153.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"158\" font-size=\"15\" text-anchor=\"end\" >0</text><path d=\"M60 128.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"133\" font-size=\"15\" text-anchor=\"end\" >1</text><path d=\"M60 103.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"108\" font-size=\"15\" text-anchor=\"end\" >2</text><path d=\"M60 78.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"83\" font-size=\"15\" text-anchor=\"end\" >3</text><path d=\"M60 53.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"58\" font-size=\"15\" text-anchor=\"end\" >4</text><path d=\"M60 28.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"33\" font-size=\"15\" text-anchor=\"end\" >5</text><path d=\"M60 28V153H420\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><g transform=\"translate(18 90.5) rotate(-90)\"><text x=\"0\" y=\"0\" font-size=\"15\" text-anchor=\"middle\" >dragons</text></g><text x=\"240\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">Favourite colour</text><rect x=\"81.6\" y=\"103.0\" width=\"76.8\" height=\"50.0\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"120\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >red</text><rect x=\"201.6\" y=\"53.0\" width=\"76.8\" height=\"100.0\" fill=\"#3f7fc1\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"240\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >blue</text><rect x=\"321.6\" y=\"78.0\" width=\"76.8\" height=\"75.0\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"360\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >gold</text></svg>",
   "id": "u1",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "You want to know everyone’s favourite pie. What do you do?",
   "opts": [
    "ask them",
    "guess",
    "weigh the pies"
   ],
   "ans": 0,
   "hint": "Who knows the answer?",
   "sol": [
    "Asking is a way of collecting data."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "id": "u2",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "Which one is a categorical variable?",
   "opts": [
    "height in centimetres",
    "number of pets",
    "favourite kind of pie"
   ],
   "ans": 2,
   "hint": "Which one puts dragons into groups?",
   "sol": [
    "Kinds of pie are groups, so that one is categorical."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "Height is measured, so it is continuous.",
     "mixed up kinds of data"
    ],
    "1": [
     "That is counted, so it is discrete.",
     "mixed up kinds of data"
    ]
   },
   "id": "p1",
   "concept": "statistics.investigate"
  },
  {
   "k": "cmp",
   "text": "Which question could you answer by collecting data?",
   "opts": [
    "How long do dragons in Tallygarden sleep?",
    "What is 7 × 8?",
    "How long did I sleep last night?"
   ],
   "ans": 0,
   "hint": "Will different dragons give different answers?",
   "sol": [
    "Different dragons sleep for different times, so you need to collect data from a lot of them."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "1": [
     "That has one fixed answer. You don’t need data for it.",
     "chose a question that does not need data"
    ],
    "2": [
     "That is just one answer. The data has to vary.",
     "chose a question that does not need data"
    ]
   },
   "id": "p2",
   "concept": "statistics.investigate"
  },
  {
   "k": "cmp",
   "text": "You ask some dragons their favourite season and also which island they live on. Which graph shows both?",
   "opts": [
    "a line graph over time",
    "a bar graph with a bar for each island in every season",
    "a dot plot of heights"
   ],
   "ans": 1,
   "hint": "You have two sets of groups.",
   "sol": [
    "Two categorical variables together suit a clustered bar graph: bars side by side in each group."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "Neither variable is time.",
     "chose a graph that does not fit the data"
    ],
    "2": [
     "Nobody measured any heights.",
     "chose a graph that does not fit the data"
    ]
   },
   "id": "p3",
   "concept": "statistics.investigate"
  },
  {
   "k": "num",
   "text": "How many more dragons from Maybe Rock than from Highcorner chose summer?",
   "ans": 6,
   "hint": "Look at the two bars above summer.",
   "sol": [
    "Maybe Rock is 10 and Highcorner is 4. 10 − 4 = 6."
   ],
   "fig": "<svg viewBox=\"0 0 452 215\" style=\"max-width:452px\" role=\"img\" aria-label=\"Bar graph with two bars for each group: Favourite season. spring: Maybe Rock 6, Highcorner 6, summer: Maybe Rock 10, Highcorner 4, autumn: Maybe Rock 4, Highcorner 8, winter: Maybe Rock 2, Highcorner 2\"><rect x=\"60\" y=\"28\" width=\"380\" height=\"125\" fill=\"#fff\"/><path d=\"M60 153.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"158\" font-size=\"15\" text-anchor=\"end\" >0</text><path d=\"M60 132.2h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"137.167\" font-size=\"15\" text-anchor=\"end\" >2</text><path d=\"M60 111.3h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"116.333\" font-size=\"15\" text-anchor=\"end\" >4</text><path d=\"M60 90.5h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"95.5\" font-size=\"15\" text-anchor=\"end\" >6</text><path d=\"M60 69.7h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"74.6667\" font-size=\"15\" text-anchor=\"end\" >8</text><path d=\"M60 48.8h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"53.8333\" font-size=\"15\" text-anchor=\"end\" >10</text><path d=\"M60 28.0h380\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"33\" font-size=\"15\" text-anchor=\"end\" >12</text><path d=\"M60 28V153H440\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><g transform=\"translate(18 90.5) rotate(-90)\"><text x=\"0\" y=\"0\" font-size=\"15\" text-anchor=\"middle\" >dragons</text></g><text x=\"250\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">Favourite season</text><rect x=\"73.3\" y=\"90.5\" width=\"34.2\" height=\"62.5\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"107.5\" y=\"90.5\" width=\"34.2\" height=\"62.5\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"107.5\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >spring</text><rect x=\"168.3\" y=\"48.8\" width=\"34.2\" height=\"104.2\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"202.5\" y=\"111.3\" width=\"34.2\" height=\"41.7\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"202.5\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >summer</text><rect x=\"263.3\" y=\"111.3\" width=\"34.2\" height=\"41.7\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"297.5\" y=\"69.7\" width=\"34.2\" height=\"83.3\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"297.5\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >autumn</text><rect x=\"358.3\" y=\"132.2\" width=\"34.2\" height=\"20.8\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"392.5\" y=\"132.2\" width=\"34.2\" height=\"20.8\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"392.5\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >winter</text><rect x=\"80\" y=\"189\" width=\"18\" height=\"18\" fill=\"#1f8a8a\" stroke=\"#14283c\"/><text x=\"104\" y=\"203\" font-size=\"15\" text-anchor=\"start\" >Maybe Rock</text><rect x=\"230\" y=\"189\" width=\"18\" height=\"18\" fill=\"#f6b93b\" stroke=\"#14283c\"/><text x=\"254\" y=\"203\" font-size=\"15\" text-anchor=\"start\" >Highcorner</text></svg>",
   "rep": "In a graph, 10 dragons from Maybe Rock and 4 from Highcorner chose summer. How many more?",
   "why": {
    "14": [
     "That is the total for summer.",
     "added instead of subtracting"
    ],
    "10": [
     "That is just Maybe Rock.",
     "stopped one step early"
    ]
   },
   "id": "p4",
   "concept": "statistics.investigate"
  },
  {
   "k": "cmp",
   "text": "What is missing from this graph?",
   "opts": [
    "the bars",
    "the names of the days",
    "what the numbers on the side mean"
   ],
   "ans": 2,
   "hint": "What do the bars count?",
   "sol": [
    "The side has numbers but no label. It could be boats, buns or bees."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 432 185\" style=\"max-width:432px\" role=\"img\" aria-label=\"Bar graph: This week. Mon 4, Tue 8, Wed 6, Thu 2, Fri 10\"><rect x=\"60\" y=\"28\" width=\"360\" height=\"125\" fill=\"#fff\"/><path d=\"M60 153.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"158\" font-size=\"15\" text-anchor=\"end\" >0</text><path d=\"M60 132.2h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"137.167\" font-size=\"15\" text-anchor=\"end\" >2</text><path d=\"M60 111.3h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"116.333\" font-size=\"15\" text-anchor=\"end\" >4</text><path d=\"M60 90.5h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"95.5\" font-size=\"15\" text-anchor=\"end\" >6</text><path d=\"M60 69.7h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"74.6667\" font-size=\"15\" text-anchor=\"end\" >8</text><path d=\"M60 48.8h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"53.8333\" font-size=\"15\" text-anchor=\"end\" >10</text><path d=\"M60 28.0h360\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"33\" font-size=\"15\" text-anchor=\"end\" >12</text><path d=\"M60 28V153H420\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"240\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">This week</text><rect x=\"73.0\" y=\"111.3\" width=\"46.1\" height=\"41.7\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"96\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >Mon</text><rect x=\"145.0\" y=\"69.7\" width=\"46.1\" height=\"83.3\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"168\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >Tue</text><rect x=\"217.0\" y=\"90.5\" width=\"46.1\" height=\"62.5\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"240\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >Wed</text><rect x=\"289.0\" y=\"132.2\" width=\"46.1\" height=\"20.8\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"312\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >Thu</text><rect x=\"361.0\" y=\"48.8\" width=\"46.1\" height=\"104.2\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"384\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >Fri</text></svg>",
   "rep": "A graph has day names and numbers but no label on the side. What is missing?",
   "why": {
    "0": [
     "The bars are there. Look at the words."
    ],
    "1": [
     "Those are along the bottom."
    ]
   },
   "id": "p5",
   "concept": "statistics.investigate"
  },
  {
   "k": "cmp",
   "text": "Most of the dots are on the left, with a long tail to the right. What is a fair thing to say?",
   "opts": [
    "Most dragons have 9 socks",
    "Most dragons have between 1 and 4 socks",
    "Every dragon has the same number of socks"
   ],
   "ans": 1,
   "hint": "Where are the tall piles?",
   "sol": [
    "14 of the 19 dots are from 1 to 4. The tail to the right is only a few dragons. A shape like that is called skewed."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 480.0 174\" style=\"max-width:480.0px\" role=\"img\" aria-label=\"Dot plot: Odd socks owned. Values 1, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 5, 5, 6, 7, 9\"><text x=\"240\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">Odd socks owned</text><path d=\"M16 140H464.0\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M40.0 140v7\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"40\" y=\"164\" font-size=\"15\" text-anchor=\"middle\" >0</text><path d=\"M80.0 140v7\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"80\" y=\"164\" font-size=\"15\" text-anchor=\"middle\" >1</text><path d=\"M120.0 140v7\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"120\" y=\"164\" font-size=\"15\" text-anchor=\"middle\" >2</text><path d=\"M160.0 140v7\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"160\" y=\"164\" font-size=\"15\" text-anchor=\"middle\" >3</text><path d=\"M200.0 140v7\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"200\" y=\"164\" font-size=\"15\" text-anchor=\"middle\" >4</text><path d=\"M240.0 140v7\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"240\" y=\"164\" font-size=\"15\" text-anchor=\"middle\" >5</text><path d=\"M280.0 140v7\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"280\" y=\"164\" font-size=\"15\" text-anchor=\"middle\" >6</text><path d=\"M320.0 140v7\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"320\" y=\"164\" font-size=\"15\" text-anchor=\"middle\" >7</text><path d=\"M360.0 140v7\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"360\" y=\"164\" font-size=\"15\" text-anchor=\"middle\" >8</text><path d=\"M400.0 140v7\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"400\" y=\"164\" font-size=\"15\" text-anchor=\"middle\" >9</text><path d=\"M440.0 140v7\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"440\" y=\"164\" font-size=\"15\" text-anchor=\"middle\" >10</text><circle cx=\"80.0\" cy=\"128\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"80.0\" cy=\"108\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"120.0\" cy=\"128\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"120.0\" cy=\"108\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"120.0\" cy=\"88\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"120.0\" cy=\"68\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"120.0\" cy=\"48\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"160.0\" cy=\"128\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"160.0\" cy=\"108\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"160.0\" cy=\"88\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"160.0\" cy=\"68\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"200.0\" cy=\"128\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"200.0\" cy=\"108\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"200.0\" cy=\"88\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"240.0\" cy=\"128\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"240.0\" cy=\"108\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"280.0\" cy=\"128\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"320.0\" cy=\"128\" r=\"8\" fill=\"#d9633b\"/><circle cx=\"400.0\" cy=\"128\" r=\"8\" fill=\"#d9633b\"/></svg>",
   "rep": "A dot plot of socks owned has most dots from 1 to 4 and a long tail to 9. What is fair to say?",
   "why": {
    "0": [
     "Only one dragon has 9. Look at the tall piles.",
     "read the end of the graph instead of the biggest group"
    ],
    "2": [
     "The dots are spread out from 1 to 9.",
     "missed the spread in the data"
    ]
   },
   "id": "p6",
   "concept": "statistics.investigate"
  }
 ],
 "check": [
  {
   "k": "cmp",
   "text": "Which one is measured, so it can be any value in between?",
   "opts": [
    "the number of eggs in a nest",
    "the time taken to fly to Highcorner",
    "the colour of a boat"
   ],
   "ans": 1,
   "hint": "",
   "sol": [
    "Time is measured, so it is continuous."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "Eggs are counted in whole numbers.",
     "mixed up kinds of data"
    ],
    "2": [
     "Colours are groups.",
     "mixed up kinds of data"
    ]
   },
   "skill": "Knowing kinds of data",
   "id": "c1",
   "concept": "statistics.investigate"
  },
  {
   "k": "cmp",
   "text": "You weigh the same pumpkin every week. Which graph fits best?",
   "opts": [
    "a line graph",
    "a bar graph of colours",
    "a pictogram of islands"
   ],
   "ans": 0,
   "hint": "",
   "sol": [
    "It is one thing measured over time, so a line graph fits."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "1": [
     "There are no colours in this data.",
     "chose a graph that does not fit the data"
    ],
    "2": [
     "There are no islands in this data.",
     "chose a graph that does not fit the data"
    ]
   },
   "skill": "Choosing a graph",
   "id": "c2",
   "concept": "statistics.investigate"
  },
  {
   "k": "cmp",
   "text": "Why might this graph mislead you?",
   "opts": [
    "It has no title",
    "It has too many bars",
    "The side doesn’t start at 0"
   ],
   "ans": 2,
   "hint": "",
   "sol": [
    "The side starts at 90, so a difference of 2 looks enormous."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 372 185\" style=\"max-width:372px\" role=\"img\" aria-label=\"Points scored. The side starts at 90, not 0. Red team 93, Blue team 95\"><rect x=\"60\" y=\"28\" width=\"300\" height=\"125\" fill=\"#fff\"/><path d=\"M60 28V153H360\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"210\" y=\"16\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">Points scored</text><path d=\"M60 153.0h300\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"158\" font-size=\"15\" text-anchor=\"end\" >90</text><path d=\"M60 132.2h300\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"137.167\" font-size=\"15\" text-anchor=\"end\" >91</text><path d=\"M60 111.3h300\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"116.333\" font-size=\"15\" text-anchor=\"end\" >92</text><path d=\"M60 90.5h300\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"95.5\" font-size=\"15\" text-anchor=\"end\" >93</text><path d=\"M60 69.7h300\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"74.6667\" font-size=\"15\" text-anchor=\"end\" >94</text><path d=\"M60 48.8h300\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"53.8333\" font-size=\"15\" text-anchor=\"end\" >95</text><path d=\"M60 28.0h300\" stroke=\"#b8cad2\" stroke-width=\"1.5\"/><text x=\"52\" y=\"33\" font-size=\"15\" text-anchor=\"end\" >96</text><rect x=\"90.0\" y=\"90.5\" width=\"90.0\" height=\"62.5\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"135\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >Red team</text><rect x=\"240.0\" y=\"48.8\" width=\"90.0\" height=\"104.2\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"285\" y=\"174\" font-size=\"15\" text-anchor=\"middle\" >Blue team</text></svg>",
   "rep": "A bar graph’s side starts at 90, so 93 and 95 look very different. Why might it mislead you?",
   "why": {
    "0": [
     "The title is at the top."
    ],
    "1": [
     "Two bars is fine. Look at the numbers on the side."
    ]
   },
   "skill": "Spotting a misleading graph",
   "id": "c3",
   "concept": "statistics.investigate"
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
   "t": "Asking and choosing",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Reading and doubting",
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
