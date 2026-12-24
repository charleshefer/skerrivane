// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Every Way It Could Go",
 "hosts": [
  "dot",
  "marguerite",
  "quillan"
 ],
 "story": {},
 "examples": [
  {
   "t": "Use a table or a tree",
   "ask": "How many ways can Dot get dressed?",
   "steps": [
    "Dot has a red hat and a blue hat, and a gold, green or white scarf.",
    "Draw a branch for each hat. From each one, draw a branch for each scarf.",
    "Count the ends: 2 × 3 = 6 different outfits.",
    "If Dot picks without looking, each one has a chance of [1/6]."
   ],
   "say": "Six outfits. I wore the same one all week.",
   "fig": "<svg viewBox=\"0 0 400 240\" style=\"max-width:400px\" role=\"img\" aria-label=\"A tree with branches red and blue, each splitting into gold, green and white\"><path d=\"M30 125.0L130 81.0\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"140\" y=\"87\" font-size=\"17\" text-anchor=\"start\" font-weight=\"700\">red</text><path d=\"M206 81.0L290 47.0\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"300\" y=\"53\" font-size=\"17\" text-anchor=\"start\" >gold</text><path d=\"M206 81.0L290 81.0\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"300\" y=\"87\" font-size=\"17\" text-anchor=\"start\" >green</text><path d=\"M206 81.0L290 115.0\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"300\" y=\"121\" font-size=\"17\" text-anchor=\"start\" >white</text><path d=\"M30 125.0L130 183.0\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"140\" y=\"189\" font-size=\"17\" text-anchor=\"start\" font-weight=\"700\">blue</text><path d=\"M206 183.0L290 149.0\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"300\" y=\"155\" font-size=\"17\" text-anchor=\"start\" >gold</text><path d=\"M206 183.0L290 183.0\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"300\" y=\"189\" font-size=\"17\" text-anchor=\"start\" >green</text><path d=\"M206 183.0L290 217.0\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"300\" y=\"223\" font-size=\"17\" text-anchor=\"start\" >white</text></svg>"
  },
  {
   "t": "What is left over makes 1",
   "ask": "The chance of rain is 0.35. What is the chance of no rain?",
   "steps": [
    "Either it rains or it doesn’t. One of those is certain to happen, so together they make 1.",
    "1 − 0.35 = 0.65.",
    "“Rain” and “no rain” are called complementary events.",
    "You can write a chance as a fraction, a decimal or a percentage: [1/4], 0.25 and 25% are all the same."
   ],
   "say": "If it isn’t raining, it’s not raining. That took me ages.",
   "fig": "<svg viewBox=\"0 0 500 104\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar of 1 split into 0.35 and 0.65\"><rect x=\"4\" y=\"6\" width=\"489.0\" height=\"42\" rx=\"6\" fill=\"#f6b93b\"/><text x=\"249\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">certain: 1</text><rect x=\"4\" y=\"54\" width=\"169.2\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"89.1\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">rain 0.35</text><rect x=\"176.2\" y=\"54\" width=\"316.8\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"335.1\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">no rain 0.65</text></svg>"
  }
 ],
 "alt": {
  "t": "Another way: use a grid",
  "ask": "How many ways can 2 hats go with 3 scarves?",
  "steps": [
   "Draw a grid. Write the hats down the side and the scarves along the top.",
   "Every square is one outfit. 2 rows of 3 makes 6 squares.",
   "A grid makes it hard to miss one or count one twice."
  ],
  "say": null,
  "fig": "<table class=\"dt\"><tr><th></th><th>gold</th><th>green</th><th>white</th></tr><tr><td>red</td><td>red, gold</td><td>red, green</td><td>red, white</td></tr><tr><td>blue</td><td>blue, gold</td><td>blue, green</td><td>blue, white</td></tr></table>"
 },
 "practice": [
  {
   "k": "num",
   "text": "You flip a coin. How many ways can it land?",
   "ans": 2,
   "hint": "Heads or…",
   "sol": [
    "Heads or tails: 2 ways."
   ],
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "There are 2 red balls and 3 blue ones. How many balls are there?",
   "ans": 5,
   "hint": "Add them.",
   "sol": [
    "2 + 3 = 5."
   ],
   "fig": "<svg viewBox=\"0 0 226 58\" style=\"max-width:226px\" role=\"img\" aria-label=\"A bag with 2 red and 3 blue balls\"><rect x=\"2\" y=\"2\" width=\"222\" height=\"54\" rx=\"16\" fill=\"#e9dcc3\" stroke=\"#14283c\" stroke-width=\"2.5\"/><circle cx=\"29\" cy=\"29\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"29\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"71\" cy=\"29\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"71\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"113\" cy=\"29\" r=\"17\" fill=\"#3f7fc1\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"113\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">B</text><circle cx=\"155\" cy=\"29\" r=\"17\" fill=\"#3f7fc1\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"155\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">B</text><circle cx=\"197\" cy=\"29\" r=\"17\" fill=\"#3f7fc1\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"197\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">B</text></svg>",
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "Fennimore sells 4 kinds of bun and 3 kinds of drink. How many different pairs of one bun and one drink are there?",
   "ans": 12,
   "hint": "For each bun, how many drinks could go with it?",
   "sol": [
    "Each of the 4 buns goes with 3 drinks: 4 × 3 = 12."
   ],
   "why": {
    "7": [
     "That adds them. Each bun can go with every drink.",
     "added the choices instead of multiplying"
    ]
   },
   "id": "p1",
   "concept": "probability.calculate"
  },
  {
   "k": "pair",
   "text": "You flip two coins. What is the chance that both are heads?",
   "ans": [
    1,
    4
   ],
   "lab": [
    "top",
    "bottom"
   ],
   "hint": "List them: heads then heads, heads then tails…",
   "sol": [
    "The four outcomes are HH, HT, TH and TT. Only one is both heads, so the chance is [1/4]."
   ],
   "fig": "<svg viewBox=\"0 0 400 172\" style=\"max-width:400px\" role=\"img\" aria-label=\"A tree with heads and tails, each splitting into heads and tails\"><path d=\"M30 91.0L130 64.0\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"140\" y=\"70\" font-size=\"17\" text-anchor=\"start\" font-weight=\"700\">heads</text><path d=\"M206 64.0L290 47.0\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"300\" y=\"53\" font-size=\"17\" text-anchor=\"start\" >heads</text><path d=\"M206 64.0L290 81.0\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"300\" y=\"87\" font-size=\"17\" text-anchor=\"start\" >tails</text><path d=\"M30 91.0L130 132.0\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"140\" y=\"138\" font-size=\"17\" text-anchor=\"start\" font-weight=\"700\">tails</text><path d=\"M206 132.0L290 115.0\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"300\" y=\"121\" font-size=\"17\" text-anchor=\"start\" >heads</text><path d=\"M206 132.0L290 149.0\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"300\" y=\"155\" font-size=\"17\" text-anchor=\"start\" >tails</text></svg>",
   "why": {
    "2,8": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "3,12": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "4,16": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "5,20": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "6,24": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "7,28": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "8,32": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "9,36": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "10,40": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "11,44": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "12,48": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "4,1": [
     "Those have swapped places. Which one goes on top?",
     "swapped the top and bottom numbers"
    ],
    "1,3": [
     "Heads then tails and tails then heads are two different outcomes.",
     "missed an outcome when listing"
    ],
    "1,2": [
     "That is the chance for one coin.",
     "used only one of the two coins"
    ]
   },
   "id": "p2",
   "concept": "probability.calculate"
  },
  {
   "k": "pair",
   "text": "You roll two dice and add them. What is the chance of getting 7? Give the simplest form.",
   "ans": [
    1,
    6
   ],
   "lab": [
    "top",
    "bottom"
   ],
   "hint": "How many squares are in the table? How many are coloured?",
   "sol": [
    "There are 36 squares and 6 of them are 7. [6/36] is [1/6]."
   ],
   "fig": "<svg viewBox=\"0 0 330 232\" style=\"max-width:330px\" role=\"img\" aria-label=\"A table of every total from two dice. The six 7s are coloured\"><text x=\"24\" y=\"22\" font-size=\"17\" text-anchor=\"middle\" >+</text><text x=\"70\" y=\"22\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">1</text><text x=\"14\" y=\"54\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">1</text><text x=\"116\" y=\"22\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">2</text><text x=\"14\" y=\"86\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">2</text><text x=\"162\" y=\"22\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">3</text><text x=\"14\" y=\"118\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">3</text><text x=\"208\" y=\"22\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">4</text><text x=\"14\" y=\"150\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">4</text><text x=\"254\" y=\"22\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">5</text><text x=\"14\" y=\"182\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">5</text><text x=\"300\" y=\"22\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">6</text><text x=\"14\" y=\"214\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">6</text><rect x=\"48\" y=\"32\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"70\" y=\"54\" font-size=\"16\" text-anchor=\"middle\" >2</text><rect x=\"94\" y=\"32\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"116\" y=\"54\" font-size=\"16\" text-anchor=\"middle\" >3</text><rect x=\"140\" y=\"32\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"162\" y=\"54\" font-size=\"16\" text-anchor=\"middle\" >4</text><rect x=\"186\" y=\"32\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"208\" y=\"54\" font-size=\"16\" text-anchor=\"middle\" >5</text><rect x=\"232\" y=\"32\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"254\" y=\"54\" font-size=\"16\" text-anchor=\"middle\" >6</text><rect x=\"278\" y=\"32\" width=\"44\" height=\"30\" fill=\"#f6b93b\"/><text x=\"300\" y=\"54\" font-size=\"16\" text-anchor=\"middle\" >7</text><rect x=\"48\" y=\"64\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"70\" y=\"86\" font-size=\"16\" text-anchor=\"middle\" >3</text><rect x=\"94\" y=\"64\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"116\" y=\"86\" font-size=\"16\" text-anchor=\"middle\" >4</text><rect x=\"140\" y=\"64\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"162\" y=\"86\" font-size=\"16\" text-anchor=\"middle\" >5</text><rect x=\"186\" y=\"64\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"208\" y=\"86\" font-size=\"16\" text-anchor=\"middle\" >6</text><rect x=\"232\" y=\"64\" width=\"44\" height=\"30\" fill=\"#f6b93b\"/><text x=\"254\" y=\"86\" font-size=\"16\" text-anchor=\"middle\" >7</text><rect x=\"278\" y=\"64\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"300\" y=\"86\" font-size=\"16\" text-anchor=\"middle\" >8</text><rect x=\"48\" y=\"96\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"70\" y=\"118\" font-size=\"16\" text-anchor=\"middle\" >4</text><rect x=\"94\" y=\"96\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"116\" y=\"118\" font-size=\"16\" text-anchor=\"middle\" >5</text><rect x=\"140\" y=\"96\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"162\" y=\"118\" font-size=\"16\" text-anchor=\"middle\" >6</text><rect x=\"186\" y=\"96\" width=\"44\" height=\"30\" fill=\"#f6b93b\"/><text x=\"208\" y=\"118\" font-size=\"16\" text-anchor=\"middle\" >7</text><rect x=\"232\" y=\"96\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"254\" y=\"118\" font-size=\"16\" text-anchor=\"middle\" >8</text><rect x=\"278\" y=\"96\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"300\" y=\"118\" font-size=\"16\" text-anchor=\"middle\" >9</text><rect x=\"48\" y=\"128\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"70\" y=\"150\" font-size=\"16\" text-anchor=\"middle\" >5</text><rect x=\"94\" y=\"128\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"116\" y=\"150\" font-size=\"16\" text-anchor=\"middle\" >6</text><rect x=\"140\" y=\"128\" width=\"44\" height=\"30\" fill=\"#f6b93b\"/><text x=\"162\" y=\"150\" font-size=\"16\" text-anchor=\"middle\" >7</text><rect x=\"186\" y=\"128\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"208\" y=\"150\" font-size=\"16\" text-anchor=\"middle\" >8</text><rect x=\"232\" y=\"128\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"254\" y=\"150\" font-size=\"16\" text-anchor=\"middle\" >9</text><rect x=\"278\" y=\"128\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"300\" y=\"150\" font-size=\"16\" text-anchor=\"middle\" >10</text><rect x=\"48\" y=\"160\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"70\" y=\"182\" font-size=\"16\" text-anchor=\"middle\" >6</text><rect x=\"94\" y=\"160\" width=\"44\" height=\"30\" fill=\"#f6b93b\"/><text x=\"116\" y=\"182\" font-size=\"16\" text-anchor=\"middle\" >7</text><rect x=\"140\" y=\"160\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"162\" y=\"182\" font-size=\"16\" text-anchor=\"middle\" >8</text><rect x=\"186\" y=\"160\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"208\" y=\"182\" font-size=\"16\" text-anchor=\"middle\" >9</text><rect x=\"232\" y=\"160\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"254\" y=\"182\" font-size=\"16\" text-anchor=\"middle\" >10</text><rect x=\"278\" y=\"160\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"300\" y=\"182\" font-size=\"16\" text-anchor=\"middle\" >11</text><rect x=\"48\" y=\"192\" width=\"44\" height=\"30\" fill=\"#f6b93b\"/><text x=\"70\" y=\"214\" font-size=\"16\" text-anchor=\"middle\" >7</text><rect x=\"94\" y=\"192\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"116\" y=\"214\" font-size=\"16\" text-anchor=\"middle\" >8</text><rect x=\"140\" y=\"192\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"162\" y=\"214\" font-size=\"16\" text-anchor=\"middle\" >9</text><rect x=\"186\" y=\"192\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"208\" y=\"214\" font-size=\"16\" text-anchor=\"middle\" >10</text><rect x=\"232\" y=\"192\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"254\" y=\"214\" font-size=\"16\" text-anchor=\"middle\" >11</text><rect x=\"278\" y=\"192\" width=\"44\" height=\"30\" fill=\"#fff\"/><text x=\"300\" y=\"214\" font-size=\"16\" text-anchor=\"middle\" >12</text></svg>",
   "rep": "You roll two dice and add them. What is the chance of getting 7?",
   "why": {
    "2,12": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "3,18": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "4,24": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "5,30": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "6,36": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "7,42": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "8,48": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "9,54": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "10,60": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "11,66": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "12,72": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "6,1": [
     "Those have swapped places. Which one goes on top?",
     "swapped the top and bottom numbers"
    ],
    "1,11": [
     "The totals aren’t equally likely. Count the squares.",
     "treated every total as equally likely"
    ],
    "1,12": [
     "Count the squares in the table: there are 36.",
     "used the wrong number of outcomes"
    ]
   },
   "id": "p3",
   "concept": "probability.calculate"
  },
  {
   "k": "num",
   "text": "A bag has 20 balls and 7 of them are green. What is the chance of green, as a percentage?",
   "ans": 35,
   "hint": "Make it out of 100.",
   "sol": [
    "[7/20] is [35/100], which is 35%."
   ],
   "unit": "%",
   "why": {
    "7": [
     "Make it out of 100. There are only 20 balls.",
     "left the amount as a percentage without changing it"
    ],
    "0.35": [
     "That is the decimal. Write it as a percentage.",
     "gave the decimal instead of the percentage"
    ]
   },
   "dec": 1,
   "id": "p4",
   "concept": "probability.calculate"
  },
  {
   "k": "num",
   "text": "The chance that Dot wins is 0.62. What is the chance that Dot doesn’t win?",
   "ans": 0.38,
   "hint": "The two chances add up to 1.",
   "sol": [
    "1 − 0.62 = 0.38."
   ],
   "why": {
    "0.48": [
     "Check the tenths: one was swapped away.",
     "slipped in the subtraction"
    ],
    "0.62": [
     "That is the chance of winning.",
     "answered the opposite question"
    ],
    "38": [
     "That is the percentage. As a decimal it is less than 1.",
     "gave the percentage instead of the decimal"
    ]
   },
   "dec": 1,
   "id": "p5",
   "concept": "probability.calculate"
  },
  {
   "k": "cmp",
   "text": "Which is the most likely?",
   "opts": [
    "rolling less than 4 on a dice",
    "an event with a chance of 0.45",
    "picking a red ball when 3 out of 5 are red"
   ],
   "ans": 2,
   "hint": "Turn them all into percentages.",
   "sol": [
    "3 out of 5 is 60%. The dice is 50%. The last one is 45%."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "That is 3 out of 6, which is 50%.",
     "compared the counts without thinking about the totals"
    ],
    "1": [
     "0.45 is 45%.",
     "compared without changing to the same form"
    ]
   },
   "id": "p6",
   "concept": "probability.calculate"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "You flip a coin and roll an ordinary dice. How many different outcomes are there?",
   "ans": 12,
   "hint": "",
   "sol": [
    "Each of the 2 sides of the coin goes with 6 numbers: 2 × 6 = 12."
   ],
   "why": {
    "8": [
     "That adds them. Each side goes with every number.",
     "added the choices instead of multiplying"
    ]
   },
   "skill": "Listing every outcome",
   "id": "c1",
   "concept": "probability.calculate"
  },
  {
   "k": "pair",
   "text": "You flip two coins. What is the chance of getting one head and one tail? Give the simplest form.",
   "ans": [
    1,
    2
   ],
   "lab": [
    "top",
    "bottom"
   ],
   "hint": "",
   "sol": [
    "The outcomes are HH, HT, TH and TT. Two of them have one of each: [2/4], which is [1/2]."
   ],
   "why": {
    "2,4": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "3,6": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "4,8": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "5,10": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "6,12": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "7,14": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "8,16": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "9,18": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "10,20": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "11,22": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "12,24": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "2,1": [
     "Those have swapped places. Which one goes on top?",
     "swapped the top and bottom numbers"
    ],
    "1,3": [
     "Heads then tails and tails then heads are two different outcomes.",
     "missed an outcome when listing"
    ],
    "1,4": [
     "It can happen two ways: heads first or tails first.",
     "counted only one of the ways"
    ]
   },
   "skill": "Working out a chance with two steps",
   "id": "c2",
   "concept": "probability.calculate"
  },
  {
   "k": "pair",
   "text": "The chance of a yellow boat is [2/9]. What is the chance that the boat isn’t yellow?",
   "ans": [
    7,
    9
   ],
   "lab": [
    "top",
    "bottom"
   ],
   "hint": "",
   "sol": [
    "The two chances add up to 1. [9/9] take away [2/9] is [7/9]."
   ],
   "why": {
    "14,18": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "21,27": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "28,36": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "35,45": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "42,54": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "49,63": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "56,72": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "63,81": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "70,90": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "77,99": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "84,108": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "9,7": [
     "Those have swapped places. Which one goes on top?",
     "swapped the top and bottom numbers"
    ],
    "2,9": [
     "That is the chance of yellow.",
     "answered the opposite question"
    ],
    "7,1": [
     "Keep the ninths. The answer is less than 1.",
     "left off the bottom number"
    ]
   },
   "skill": "Using what is left",
   "id": "c3",
   "concept": "probability.calculate"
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
   "t": "Listing everything",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "And if it doesn’t happen?",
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
