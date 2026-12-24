// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Fennimore’s Sale",
 "hosts": [
  "toggle",
  "fennimore",
  "dot"
 ],
 "story": {},
 "examples": [
  {
   "t": "Find what comes off. Then take it off.",
   "ask": "A $60 cloak is 20% off. What does it cost now?",
   "steps": [
    "10% of 60 is 6, so 20% is 12.",
    "$12 comes off: 60 − 12 = 48. The cloak costs $48.",
    "Quick way: if 20% comes off, 80% is left. 80% of 60 is 48."
   ],
   "say": "Don’t stop at the $12. That’s the bit you don’t pay.",
   "fig": "<svg viewBox=\"0 0 500 104\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar of $60 split into $48 to pay and $12 off\"><rect x=\"4\" y=\"6\" width=\"489.0\" height=\"42\" rx=\"6\" fill=\"#f6b93b\"/><text x=\"249\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">$60</text><rect x=\"4\" y=\"54\" width=\"390.6\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"199.8\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">$48 to pay</text><rect x=\"397.6\" y=\"54\" width=\"95.4\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"445.8\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">$12 off</text></svg>"
  },
  {
   "t": "Paying with coins",
   "ask": "The total is $13.87. You pay cash with a $20 note.",
   "steps": [
    "New Zealand’s smallest coin is 10 cents, so a cash total is rounded to the nearest 10 cents.",
    "$13.87 is closer to $13.90 than to $13.80, so you pay $13.90.",
    "Change: 20 − 13.90 = 6.10, so you get $6.10.",
    "If you pay by card, you pay exactly $13.87."
   ],
   "say": "I used to have a jar of 5 cent coins. Now I have a jar.",
   "fig": "<svg viewBox=\"0 0 560 120\" style=\"max-width:560px\" role=\"img\" aria-label=\"A number line from $13.80 to $13.90 with $13.87 marked\"><path d=\"M12 80H548\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M34.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"34\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >$13.80</text><path d=\"M280.0 74V86\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M526.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"526\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >$13.90</text><circle cx=\"378.4\" cy=\"80\" r=\"8\" fill=\"#d9633b\"/><text x=\"378.4\" y=\"56\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\">$13.87</text></svg>"
  }
 ],
 "alt": {
  "t": "Another way: think about what is left",
  "ask": "A $50 hat is 30% off. What does it cost?",
  "steps": [
   "The full price is 100%. Take off 30% and 70% is left.",
   "10% of 50 is 5, so 70% is 7 × 5 = 35.",
   "The hat costs $35. You only needed one step after finding 10%."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 500 56\" style=\"max-width:500px\" role=\"img\" aria-label=\"10 parts of $5, with 7 coloured\"><rect x=\"4\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"27.6\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">$5</text><rect x=\"53.2\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"76.8\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">$5</text><rect x=\"102.4\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"126\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">$5</text><rect x=\"151.60000000000002\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"175.2\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">$5</text><rect x=\"200.8\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"224.4\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">$5</text><rect x=\"250.0\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"273.6\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">$5</text><rect x=\"299.2\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"322.8\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">$5</text><rect x=\"348.4\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"372\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">$5</text><rect x=\"397.59999999999997\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"421.2\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">$5</text><rect x=\"446.79999999999995\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"470.4\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">$5</text></svg>"
 },
 "practice": [
  {
   "k": "num",
   "text": "A $10 hat is $2 off. What does it cost now?",
   "ans": 8,
   "hint": "Take 2 away.",
   "sol": [
    "10 − 2 = 8, so it costs $8."
   ],
   "pre": "$",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "A $20 scarf is half price. What does it cost now?",
   "ans": 10,
   "hint": "What is half of 20?",
   "sol": [
    "Half of 20 is 10, so it costs $10."
   ],
   "pre": "$",
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "A $40 lamp is 25% off. What does it cost now?",
   "ans": 30,
   "hint": "25% is a quarter. How much comes off?",
   "sol": [
    "A quarter of 40 is 10. 40 − 10 = 30, so it costs $30."
   ],
   "pre": "$",
   "why": {
    "10": [
     "That is how much comes off. What is left to pay?",
     "gave the discount instead of the new price"
    ],
    "15": [
     "25% off is not $25 off.",
     "subtracted the percentage as a number"
    ]
   },
   "id": "p1",
   "concept": "number.percentages.discounts"
  },
  {
   "k": "num",
   "text": "A $150 telescope is 30% off. What does it cost now?",
   "ans": 105,
   "hint": "Find 10%, then 30%.",
   "sol": [
    "10% is 15, so 30% is 45. 150 − 45 = 105, so it costs $105."
   ],
   "pre": "$",
   "why": {
    "45": [
     "That is how much comes off. What is left to pay?",
     "gave the discount instead of the new price"
    ],
    "120": [
     "30% off is not $30 off.",
     "subtracted the percentage as a number"
    ]
   },
   "id": "p2",
   "concept": "number.percentages.discounts"
  },
  {
   "k": "cmp",
   "text": "Which is the best deal on an $80 coat?",
   "opts": [
    "$20 off",
    "30% off",
    "[1/4] off"
   ],
   "ans": 1,
   "hint": "Work out how many dollars come off each time.",
   "sol": [
    "30% of $80 is $24. The other two both take off $20."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "30% of 80 is $24, which is more than $20.",
     "compared a percentage with dollars without working it out"
    ],
    "2": [
     "A quarter of 80 is $20, and 30% of 80 is $24.",
     "compared without changing to the same form"
    ]
   },
   "id": "p3",
   "concept": "number.percentages.discounts"
  },
  {
   "k": "num",
   "text": "40% of a number is 28. What is the number?",
   "ans": 70,
   "hint": "What is 10%?",
   "sol": [
    "10% is 28 ÷ 4 = 7. So 100% is 70."
   ],
   "fig": "<svg viewBox=\"0 0 500 104\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar in 10 parts. Four parts together make 28\"><rect x=\"4\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"27.6\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">?</text><rect x=\"53.2\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"76.8\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">?</text><rect x=\"102.4\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"126\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">?</text><rect x=\"151.60000000000002\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"175.2\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">?</text><rect x=\"200.8\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"224.4\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">?</text><rect x=\"250.0\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"273.6\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">?</text><rect x=\"299.2\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"322.8\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">?</text><rect x=\"348.4\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"372\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">?</text><rect x=\"397.59999999999997\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"421.2\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">?</text><rect x=\"446.79999999999995\" y=\"6\" width=\"46.2\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"470.4\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">?</text><rect x=\"4\" y=\"54\" width=\"193.8\" height=\"42\" rx=\"6\" fill=\"#f6b93b\"/><text x=\"101.4\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">28</text><rect x=\"200.8\" y=\"54\" width=\"292.2\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"347.4\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\"></text></svg>",
   "why": {
    "11.2": [
     "That finds 40% of 28. Here, 28 is the part.",
     "found the percentage of the part instead of the whole"
    ],
    "7": [
     "That is 10%. You want 100%.",
     "stopped one step early"
    ]
   },
   "dec": 1,
   "id": "p4",
   "concept": "number.percentages.discounts"
  },
  {
   "k": "num",
   "text": "You buy 3 pies at $4.65 each and pay by card. How much is that?",
   "ans": 13.95,
   "hint": "3 × 4.60, then add the extra 5 cents each time.",
   "sol": [
    "3 × 4.60 = 13.80, and 3 × 0.05 = 0.15. Together that is $13.95."
   ],
   "pre": "$",
   "fig": "<svg viewBox=\"0 0 150 58\" style=\"max-width:150px\" role=\"img\" aria-label=\"3 pies\"><g transform=\"translate(6 10) scale(1)\"><path d=\"M2 20h36l-5 16H7z\" fill=\"#a8622a\"/><path d=\"M0 20C4 8 36 8 40 20z\" fill=\"#e0a04e\"/><path d=\"M14 15l3 3M24 15l-3 3\" stroke=\"#8a4a1e\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(52 10) scale(1)\"><path d=\"M2 20h36l-5 16H7z\" fill=\"#a8622a\"/><path d=\"M0 20C4 8 36 8 40 20z\" fill=\"#e0a04e\"/><path d=\"M14 15l3 3M24 15l-3 3\" stroke=\"#8a4a1e\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(98 10) scale(1)\"><path d=\"M2 20h36l-5 16H7z\" fill=\"#a8622a\"/><path d=\"M0 20C4 8 36 8 40 20z\" fill=\"#e0a04e\"/><path d=\"M14 15l3 3M24 15l-3 3\" stroke=\"#8a4a1e\" stroke-width=\"3\" stroke-linecap=\"round\"/></g></svg>",
   "why": {
    "12.95": [
     "3 lots of 65 cents is nearly two dollars. Check the carrying.",
     "forgot to carry"
    ],
    "7.65": [
     "You added 3. Multiply by 3 instead.",
     "added instead of multiplying"
    ]
   },
   "dec": 1,
   "id": "p5",
   "concept": "number.percentages.discounts"
  },
  {
   "k": "num",
   "text": "The total is $8.62. You pay cash with a $10 note. How much change do you get?",
   "ans": 1.4,
   "hint": "Round to the nearest 10 cents first.",
   "sol": [
    "$8.62 rounds to $8.60. 10 − 8.60 = 1.40, so you get $1.40."
   ],
   "pre": "$",
   "why": {
    "1.38": [
     "There is no 2 cent coin. Round the total to the nearest 10 cents first.",
     "did not round a cash total to 10 cents"
    ],
    "1.3": [
     "$8.62 is closer to $8.60 than to $8.70.",
     "rounded the wrong way"
    ],
    "2.4": [
     "10 take away 8.60 is less than 2.",
     "slipped in the subtraction"
    ]
   },
   "dec": 1,
   "id": "p6",
   "concept": "number.percentages.discounts"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "A $90 kite is 20% off. What does it cost now?",
   "ans": 72,
   "hint": "",
   "sol": [
    "10% is 9, so 20% is 18. 90 − 18 = 72, so it costs $72."
   ],
   "pre": "$",
   "why": {
    "18": [
     "That is how much comes off.",
     "gave the discount instead of the new price"
    ],
    "70": [
     "20% off is not $20 off.",
     "subtracted the percentage as a number"
    ]
   },
   "skill": "Taking off a discount",
   "id": "c1",
   "concept": "number.percentages.discounts"
  },
  {
   "k": "num",
   "text": "30% of a number is 12. What is the number?",
   "ans": 40,
   "hint": "",
   "sol": [
    "10% is 12 ÷ 3 = 4. So 100% is 40."
   ],
   "why": {
    "4": [
     "That is 10%.",
     "stopped one step early"
    ],
    "3.6": [
     "That finds 30% of 12.",
     "found the percentage of the part instead of the whole"
    ]
   },
   "dec": 1,
   "skill": "Working back to 100%",
   "id": "c2",
   "concept": "number.percentages.discounts"
  },
  {
   "k": "num",
   "text": "The total is $16.38. You pay cash with a $20 note. How much change do you get?",
   "ans": 3.6,
   "hint": "",
   "sol": [
    "$16.38 rounds to $16.40. 20 − 16.40 = 3.60, so you get $3.60."
   ],
   "pre": "$",
   "why": {
    "3.62": [
     "Round the total to the nearest 10 cents first.",
     "did not round a cash total to 10 cents"
    ],
    "3.7": [
     "$16.38 is closer to $16.40 than to $16.30.",
     "rounded the wrong way"
    ],
    "4.4": [
     "20 take away 16.40 is less than 4.",
     "slipped in the subtraction"
    ]
   },
   "dec": 1,
   "skill": "Rounding cash and giving change",
   "id": "c3",
   "concept": "number.percentages.discounts"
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
   "t": "Money off",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Change and rounding",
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
