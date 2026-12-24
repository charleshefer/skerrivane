// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Dot Would Like a Word",
 "hosts": [
  "dot",
  "toggle",
  "quillan"
 ],
 "story": {},
 "examples": [
  {
   "t": "Chance is a number",
   "ask": "How likely is it?",
   "steps": [
    "Probability is a number from 0 to 1.",
    "0 means impossible. 1 means certain. 0.5, or [1/2], means it is just as likely to happen as not.",
    "Less than 0.5 is unlikely. More than 0.5 is likely.",
    "A probability can never be bigger than 1. Nothing is more certain than certain."
   ],
   "say": "I’ve been certain before. I was wrong, but I was certain.",
   "fig": "<svg viewBox=\"0 0 530 110\" style=\"max-width:530px\" role=\"img\" aria-label=\"A line from 0, impossible, to 1, certain, with 0.5 as an even chance\"><path d=\"M46 50H486\" stroke=\"#14283c\" stroke-width=\"4\"/><path d=\"M46 38v24\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"46\" y=\"28\" font-size=\"17\" text-anchor=\"middle\" >0</text><text x=\"46\" y=\"86\" font-size=\"15\" text-anchor=\"middle\" >impossible</text><path d=\"M156 38v24\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"156\" y=\"28\" font-size=\"17\" text-anchor=\"middle\" >0.25</text><text x=\"156\" y=\"86\" font-size=\"15\" text-anchor=\"middle\" >unlikely</text><path d=\"M266 38v24\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"266\" y=\"28\" font-size=\"17\" text-anchor=\"middle\" >0.5</text><text x=\"266\" y=\"86\" font-size=\"15\" text-anchor=\"middle\" >even chance</text><path d=\"M376 38v24\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"376\" y=\"28\" font-size=\"17\" text-anchor=\"middle\" >0.75</text><text x=\"376\" y=\"86\" font-size=\"15\" text-anchor=\"middle\" >likely</text><path d=\"M486 38v24\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"486\" y=\"28\" font-size=\"17\" text-anchor=\"middle\" >1</text><text x=\"486\" y=\"86\" font-size=\"15\" text-anchor=\"middle\" >certain</text></svg>"
  },
  {
   "t": "Ways it can happen, out of all the ways",
   "ask": "What is the chance of picking a red ball?",
   "steps": [
    "List everything that could happen. That is called the sample space. Here it is any of 10 balls.",
    "Count the ones you want: 3 are red.",
    "If every ball is equally likely, the chance is [3/10].",
    "The chances of all the colours together add up to 1: [3/10] + [5/10] + [2/10] = 1."
   ],
   "say": "Three out of ten. I’d still bet on it.",
   "fig": "<svg viewBox=\"0 0 226 100\" style=\"max-width:226px\" role=\"img\" aria-label=\"A bag with 3 red, 5 blue and 2 yellow balls\"><rect x=\"2\" y=\"2\" width=\"222\" height=\"96\" rx=\"16\" fill=\"#e9dcc3\" stroke=\"#14283c\" stroke-width=\"2.5\"/><circle cx=\"29\" cy=\"29\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"29\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"71\" cy=\"29\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"71\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"113\" cy=\"29\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"113\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"155\" cy=\"29\" r=\"17\" fill=\"#3f7fc1\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"155\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">B</text><circle cx=\"197\" cy=\"29\" r=\"17\" fill=\"#3f7fc1\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"197\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">B</text><circle cx=\"29\" cy=\"71\" r=\"17\" fill=\"#3f7fc1\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"29\" y=\"77\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">B</text><circle cx=\"71\" cy=\"71\" r=\"17\" fill=\"#3f7fc1\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"71\" y=\"77\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">B</text><circle cx=\"113\" cy=\"71\" r=\"17\" fill=\"#3f7fc1\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"113\" y=\"77\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">B</text><circle cx=\"155\" cy=\"71\" r=\"17\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"155\" y=\"77\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">Y</text><circle cx=\"197\" cy=\"71\" r=\"17\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"197\" y=\"77\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">Y</text></svg>"
  }
 ],
 "alt": {
  "t": "Another way: picture 100 goes",
  "ask": "What does a chance of [3/10] look like?",
  "steps": [
   "Imagine doing it 100 times. A chance of [3/10] means about 30 of them work.",
   "So it happens less than half the time. It is unlikely, but not rare.",
   "If the chance was 0, it would never happen. If it was 1, it would happen all 100 times."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 176 176\" style=\"max-width:176px\" role=\"img\" aria-label=\"A square of 100 small squares with 30 coloured\"><rect x=\"3\" y=\"3\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"20\" y=\"3\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"37\" y=\"3\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"54\" y=\"3\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"71\" y=\"3\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"88\" y=\"3\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"105\" y=\"3\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"122\" y=\"3\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"139\" y=\"3\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"156\" y=\"3\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"3\" y=\"20\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"20\" y=\"20\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"37\" y=\"20\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"54\" y=\"20\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"71\" y=\"20\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"88\" y=\"20\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"105\" y=\"20\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"122\" y=\"20\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"139\" y=\"20\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"156\" y=\"20\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"3\" y=\"37\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"20\" y=\"37\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"37\" y=\"37\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"54\" y=\"37\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"71\" y=\"37\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"88\" y=\"37\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"105\" y=\"37\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"122\" y=\"37\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"139\" y=\"37\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"156\" y=\"37\" width=\"17\" height=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"3\" y=\"54\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"20\" y=\"54\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"37\" y=\"54\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"54\" y=\"54\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"71\" y=\"54\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"88\" y=\"54\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"105\" y=\"54\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"122\" y=\"54\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"139\" y=\"54\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"156\" y=\"54\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"3\" y=\"71\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"20\" y=\"71\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"37\" y=\"71\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"54\" y=\"71\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"71\" y=\"71\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"88\" y=\"71\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"105\" y=\"71\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"122\" y=\"71\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"139\" y=\"71\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"156\" y=\"71\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"3\" y=\"88\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"20\" y=\"88\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"37\" y=\"88\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"54\" y=\"88\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"71\" y=\"88\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"88\" y=\"88\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"105\" y=\"88\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"122\" y=\"88\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"139\" y=\"88\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"156\" y=\"88\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"3\" y=\"105\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"20\" y=\"105\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"37\" y=\"105\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"54\" y=\"105\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"71\" y=\"105\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"88\" y=\"105\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"105\" y=\"105\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"122\" y=\"105\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"139\" y=\"105\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"156\" y=\"105\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"3\" y=\"122\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"20\" y=\"122\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"37\" y=\"122\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"54\" y=\"122\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"71\" y=\"122\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"88\" y=\"122\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"105\" y=\"122\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"122\" y=\"122\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"139\" y=\"122\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"156\" y=\"122\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"3\" y=\"139\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"20\" y=\"139\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"37\" y=\"139\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"54\" y=\"139\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"71\" y=\"139\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"88\" y=\"139\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"105\" y=\"139\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"122\" y=\"139\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"139\" y=\"139\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"156\" y=\"139\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"3\" y=\"156\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"20\" y=\"156\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"37\" y=\"156\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"54\" y=\"156\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"71\" y=\"156\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"88\" y=\"156\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"105\" y=\"156\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"122\" y=\"156\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"139\" y=\"156\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"156\" y=\"156\" width=\"17\" height=\"17\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\".8\"/><rect x=\"3\" y=\"3\" width=\"170\" height=\"170\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"2.5\"/></svg>"
 },
 "practice": [
  {
   "k": "cmp",
   "text": "The sun is shining and you flip a coin. Can it land on heads?",
   "opts": [
    "no, never",
    "yes, maybe",
    "yes, always"
   ],
   "ans": 1,
   "hint": "What are the two sides?",
   "sol": [
    "It could be heads or tails, so maybe."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "id": "u1",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "Which colour are you more likely to pick?",
   "opts": [
    "red",
    "blue"
   ],
   "ans": 0,
   "hint": "Which colour are there more of?",
   "sol": [
    "There are 4 red and 1 blue, so red is more likely."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 226 58\" style=\"max-width:226px\" role=\"img\" aria-label=\"A bag with 4 red balls and 1 blue ball\"><rect x=\"2\" y=\"2\" width=\"222\" height=\"54\" rx=\"16\" fill=\"#e9dcc3\" stroke=\"#14283c\" stroke-width=\"2.5\"/><circle cx=\"29\" cy=\"29\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"29\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"71\" cy=\"29\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"71\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"113\" cy=\"29\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"113\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"155\" cy=\"29\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"155\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"197\" cy=\"29\" r=\"17\" fill=\"#3f7fc1\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"197\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">B</text></svg>",
   "id": "u2",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "A probability is 0.9. How would you describe it?",
   "opts": [
    "certain",
    "very likely",
    "unlikely"
   ],
   "ans": 1,
   "hint": "Is it closer to 0 or to 1?",
   "sol": [
    "0.9 is close to 1, so it is very likely, but not certain."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 530 110\" style=\"max-width:530px\" role=\"img\" aria-label=\"A line from 0, impossible, to 1, certain, with 0.5 as an even chance\"><path d=\"M46 50H486\" stroke=\"#14283c\" stroke-width=\"4\"/><path d=\"M46 38v24\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"46\" y=\"28\" font-size=\"17\" text-anchor=\"middle\" >0</text><text x=\"46\" y=\"86\" font-size=\"15\" text-anchor=\"middle\" >impossible</text><path d=\"M156 38v24\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"156\" y=\"28\" font-size=\"17\" text-anchor=\"middle\" >0.25</text><text x=\"156\" y=\"86\" font-size=\"15\" text-anchor=\"middle\" >unlikely</text><path d=\"M266 38v24\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"266\" y=\"28\" font-size=\"17\" text-anchor=\"middle\" >0.5</text><text x=\"266\" y=\"86\" font-size=\"15\" text-anchor=\"middle\" >even chance</text><path d=\"M376 38v24\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"376\" y=\"28\" font-size=\"17\" text-anchor=\"middle\" >0.75</text><text x=\"376\" y=\"86\" font-size=\"15\" text-anchor=\"middle\" >likely</text><path d=\"M486 38v24\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"486\" y=\"28\" font-size=\"17\" text-anchor=\"middle\" >1</text><text x=\"486\" y=\"86\" font-size=\"15\" text-anchor=\"middle\" >certain</text></svg>",
   "why": {
    "0": [
     "Certain is exactly 1.",
     "mixed up likely and certain"
    ],
    "2": [
     "0.9 is close to 1, not to 0.",
     "read the probability line backwards"
    ]
   },
   "id": "p1",
   "concept": "probability.chance"
  },
  {
   "k": "cmp",
   "text": "Which of these can’t be a probability?",
   "opts": [
    "0",
    "[3/8]",
    "1.4",
    "0.02"
   ],
   "ans": 2,
   "hint": "What is the biggest a probability can be?",
   "sol": [
    "A probability is never more than 1."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "0 means impossible. That is allowed."
    ],
    "1": [
     "[3/8] is between 0 and 1."
    ],
    "3": [
     "0.02 is very unlikely, but it is allowed."
    ]
   },
   "id": "p2",
   "concept": "probability.chance"
  },
  {
   "k": "num",
   "text": "You roll an ordinary dice. How many outcomes are in the sample space?",
   "ans": 6,
   "hint": "List every number you could roll.",
   "sol": [
    "You could roll 1, 2, 3, 4, 5 or 6. That is 6 outcomes."
   ],
   "why": {
    "1": [
     "You get one of them, but how many could it be?",
     "gave the number of rolls instead of outcomes"
    ],
    "21": [
     "Count the outcomes. Don’t add them up.",
     "added the outcomes instead of counting them"
    ]
   },
   "id": "p3",
   "concept": "probability.chance"
  },
  {
   "k": "pair",
   "text": "What is the chance that this spinner lands on blue?",
   "ans": [
    3,
    8
   ],
   "lab": [
    "top",
    "bottom"
   ],
   "hint": "How many slices are there? How many are blue?",
   "sol": [
    "3 of the 8 equal slices are blue, so the chance is [3/8]."
   ],
   "fig": "<svg viewBox=\"0 0 190 190\" style=\"max-width:190px\" role=\"img\" aria-label=\"A spinner with 8 equal slices: 3 blue marked B, 4 red marked R and 1 yellow marked Y\"><path d=\"M95.0 95.0L95.0 6.0A89.0 89.0 0 0 1 157.9 32.1Z\" fill=\"#7fb2e5\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"117.479\" y=\"46.7313\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">B</text><path d=\"M95.0 95.0L157.9 32.1A89.0 89.0 0 0 1 184.0 95.0Z\" fill=\"#7fb2e5\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"149.269\" y=\"78.5212\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">B</text><path d=\"M95.0 95.0L184.0 95.0A89.0 89.0 0 0 1 157.9 157.9Z\" fill=\"#7fb2e5\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"149.269\" y=\"123.479\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">B</text><path d=\"M95.0 95.0L157.9 157.9A89.0 89.0 0 0 1 95.0 184.0Z\" fill=\"#ef8f73\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"117.479\" y=\"155.269\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">R</text><path d=\"M95.0 95.0L95.0 184.0A89.0 89.0 0 0 1 32.1 157.9Z\" fill=\"#ef8f73\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"72.5212\" y=\"155.269\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">R</text><path d=\"M95.0 95.0L32.1 157.9A89.0 89.0 0 0 1 6.0 95.0Z\" fill=\"#ef8f73\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"40.7313\" y=\"123.479\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">R</text><path d=\"M95.0 95.0L6.0 95.0A89.0 89.0 0 0 1 32.1 32.1Z\" fill=\"#ef8f73\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"40.7313\" y=\"78.5212\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">R</text><path d=\"M95.0 95.0L32.1 32.1A89.0 89.0 0 0 1 95.0 6.0Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"72.5212\" y=\"46.7313\" font-size=\"17\" text-anchor=\"middle\" font-weight=\"700\">Y</text><path d=\"M95.0 95.0L108.8 52.7\" stroke=\"#14283c\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"95.0\" cy=\"95.0\" r=\"8\" fill=\"#14283c\"/></svg>",
   "rep": "A spinner has 8 equal slices: 3 blue, 4 red, 1 yellow. What is the chance of blue?",
   "why": {
    "6,16": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "9,24": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "12,32": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "15,40": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "18,48": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "21,56": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "24,64": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "27,72": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "30,80": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "33,88": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "36,96": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "8,3": [
     "Those have swapped places. Which one goes on top?",
     "swapped the top and bottom numbers"
    ],
    "3,5": [
     "That compares blue with the rest. Use all 8 slices.",
     "compared the part with the rest instead of the whole"
    ],
    "1,8": [
     "That is just one slice. There are 3 blue ones.",
     "counted only one of the ways"
    ],
    "1,3": [
     "Three colours, but they don’t take up the same amount of space.",
     "counted colours instead of slices"
    ]
   },
   "id": "p4",
   "concept": "probability.chance"
  },
  {
   "k": "pair",
   "text": "You roll an ordinary dice. What is the chance of an even number? Give the simplest form.",
   "ans": [
    1,
    2
   ],
   "lab": [
    "top",
    "bottom"
   ],
   "hint": "Which numbers on a dice are even?",
   "sol": [
    "2, 4 and 6 are even. That is 3 out of 6, which is [1/2]."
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
    "1,6": [
     "That is the chance of one number. There are 3 even ones.",
     "counted only one of the ways"
    ]
   },
   "id": "p5",
   "concept": "probability.chance"
  },
  {
   "k": "pair",
   "text": "What is the chance of not picking a blue ball?",
   "ans": [
    5,
    9
   ],
   "lab": [
    "top",
    "bottom"
   ],
   "hint": "How many balls are not blue?",
   "sol": [
    "4 of the 9 are blue, so 5 are not. The chance is [5/9]."
   ],
   "fig": "<svg viewBox=\"0 0 226 100\" style=\"max-width:226px\" role=\"img\" aria-label=\"A bag with 4 blue, 3 red and 2 yellow balls\"><rect x=\"2\" y=\"2\" width=\"222\" height=\"96\" rx=\"16\" fill=\"#e9dcc3\" stroke=\"#14283c\" stroke-width=\"2.5\"/><circle cx=\"29\" cy=\"29\" r=\"17\" fill=\"#3f7fc1\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"29\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">B</text><circle cx=\"71\" cy=\"29\" r=\"17\" fill=\"#3f7fc1\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"71\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">B</text><circle cx=\"113\" cy=\"29\" r=\"17\" fill=\"#3f7fc1\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"113\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">B</text><circle cx=\"155\" cy=\"29\" r=\"17\" fill=\"#3f7fc1\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"155\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">B</text><circle cx=\"197\" cy=\"29\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"197\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"29\" cy=\"71\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"29\" y=\"77\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"71\" cy=\"71\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"71\" y=\"77\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"113\" cy=\"71\" r=\"17\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"113\" y=\"77\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">Y</text><circle cx=\"155\" cy=\"71\" r=\"17\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"155\" y=\"77\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">Y</text></svg>",
   "rep": "A bag has 4 blue, 3 red and 2 yellow balls. What is the chance of not picking blue?",
   "why": {
    "10,18": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "15,27": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "20,36": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "25,45": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "30,54": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "35,63": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "40,72": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "45,81": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "50,90": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "55,99": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "60,108": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "9,5": [
     "Those have swapped places. Which one goes on top?",
     "swapped the top and bottom numbers"
    ],
    "4,9": [
     "That is the chance of blue. The question says not blue.",
     "answered the opposite question"
    ],
    "5,4": [
     "Compare with all 9 balls.",
     "compared the part with the rest instead of the whole"
    ]
   },
   "id": "p6",
   "concept": "probability.chance"
  }
 ],
 "check": [
  {
   "k": "cmp",
   "text": "Which one has a probability of 0.5?",
   "opts": [
    "rolling a 6 on a dice",
    "flipping a coin and getting heads",
    "the sun rising tomorrow"
   ],
   "ans": 1,
   "hint": "",
   "sol": [
    "Heads is 1 of 2 equal outcomes, so it is [1/2], or 0.5."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "That is [1/6], which is unlikely.",
     "thought every chance is 50-50"
    ],
    "2": [
     "That is as good as certain, very close to 1."
    ]
   },
   "skill": "Placing chance on the line",
   "id": "c1",
   "concept": "probability.chance"
  },
  {
   "k": "pair",
   "text": "What is the chance of picking a yellow ball?",
   "ans": [
    3,
    10
   ],
   "lab": [
    "top",
    "bottom"
   ],
   "hint": "",
   "sol": [
    "3 of the 10 balls are yellow, so the chance is [3/10]."
   ],
   "fig": "<svg viewBox=\"0 0 226 100\" style=\"max-width:226px\" role=\"img\" aria-label=\"A bag with 3 yellow, 6 red and 1 blue ball\"><rect x=\"2\" y=\"2\" width=\"222\" height=\"96\" rx=\"16\" fill=\"#e9dcc3\" stroke=\"#14283c\" stroke-width=\"2.5\"/><circle cx=\"29\" cy=\"29\" r=\"17\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"29\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">Y</text><circle cx=\"71\" cy=\"29\" r=\"17\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"71\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">Y</text><circle cx=\"113\" cy=\"29\" r=\"17\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"113\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">Y</text><circle cx=\"155\" cy=\"29\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"155\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"197\" cy=\"29\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"197\" y=\"35\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"29\" cy=\"71\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"29\" y=\"77\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"71\" cy=\"71\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"71\" y=\"77\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"113\" cy=\"71\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"113\" y=\"77\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"155\" cy=\"71\" r=\"17\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"155\" y=\"77\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">R</text><circle cx=\"197\" cy=\"71\" r=\"17\" fill=\"#3f7fc1\" stroke=\"#14283c\" stroke-width=\"1.5\"/><text x=\"197\" y=\"77\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">B</text></svg>",
   "rep": "A bag has 3 yellow, 6 red and 1 blue ball. What is the chance of yellow?",
   "why": {
    "6,20": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "9,30": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "12,40": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "15,50": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "18,60": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "21,70": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "24,80": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "27,90": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "30,100": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "33,110": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "36,120": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "10,3": [
     "Those have swapped places. Which one goes on top?",
     "swapped the top and bottom numbers"
    ],
    "3,7": [
     "Compare with all 10 balls.",
     "compared the part with the rest instead of the whole"
    ],
    "1,3": [
     "Count balls, not colours.",
     "counted colours instead of slices"
    ]
   },
   "skill": "Working out a probability",
   "id": "c2",
   "concept": "probability.chance"
  },
  {
   "k": "num",
   "text": "A spinner can land on red, green or blue. The chance of red is 0.5 and green is 0.3. What is the chance of blue?",
   "ans": 0.2,
   "hint": "",
   "sol": [
    "They add up to 1. 0.5 + 0.3 = 0.8, and 1 − 0.8 = 0.2."
   ],
   "why": {
    "0.8": [
     "That is red and green together. What is left to make 1?",
     "stopped one step early"
    ]
   },
   "dec": 1,
   "skill": "Knowing chances add up to 1",
   "id": "c3",
   "concept": "probability.chance"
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
   "t": "From 0 to 1",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Counting the ways",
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
