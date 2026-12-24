// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Counting Slices",
 "hosts": [
  "toggle",
  "fennimore",
  "dot"
 ],
 "story": {},
 "examples": [
  {
   "t": "Only count the slices",
   "ask": "[2/8] + [3/8] = ?",
   "steps": [
    "The slices are all eighths, so they are the same size.",
    "2 slices and 3 slices is 5 slices.",
    "They are still eighths. The bottom number stays the same.",
    "[2/8] + [3/8] = [5/8]"
   ],
   "say": "Five slices. Still eighths. Still mine.",
   "fig": "<svg viewBox=\"0 0 500 56\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar in 8 parts with 5 coloured\"><rect x=\"4\" y=\"6\" width=\"58.5\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"33.75\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/8</text><rect x=\"65.5\" y=\"6\" width=\"58.5\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"95.25\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/8</text><rect x=\"127.0\" y=\"6\" width=\"58.5\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"156.75\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/8</text><rect x=\"188.5\" y=\"6\" width=\"58.5\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"218.25\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/8</text><rect x=\"250.0\" y=\"6\" width=\"58.5\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"279.75\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/8</text><rect x=\"311.5\" y=\"6\" width=\"58.5\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"341.25\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">1/8</text><rect x=\"373.0\" y=\"6\" width=\"58.5\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"402.75\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">1/8</text><rect x=\"434.5\" y=\"6\" width=\"58.5\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"464.25\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">1/8</text></svg>"
  },
  {
   "t": "When there is more than a whole",
   "ask": "[3/4] + [2/4] = ?",
   "steps": [
    "3 quarters and 2 quarters is 5 quarters: [5/4].",
    "4 quarters make a whole.",
    "1 quarter is left over, so it is [1 1/4]."
   ],
   "say": "You’ll need a second plate.",
   "fig": "<svg viewBox=\"0 0 500 104\" style=\"max-width:500px\" role=\"img\" aria-label=\"5 quarters: one full bar and 1 more quarter\"><rect x=\"4\" y=\"6\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"64.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/4</text><rect x=\"127.0\" y=\"6\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"187.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/4</text><rect x=\"250.0\" y=\"6\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"310.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/4</text><rect x=\"373.0\" y=\"6\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"433.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/4</text><rect x=\"4\" y=\"54\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"64.5\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/4</text><rect x=\"127.0\" y=\"54\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"187.5\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">1/4</text><rect x=\"250.0\" y=\"54\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"310.5\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">1/4</text><rect x=\"373.0\" y=\"54\" width=\"120.0\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"433.5\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">1/4</text></svg>"
  }
 ],
 "alt": {
  "t": "Another way: hop along a line",
  "ask": "[2/5] + [2/5] = ?",
  "steps": [
   "Draw a line from 0 to 1 and cut it into 5 equal steps.",
   "Start at 0 and hop 2 steps. Hop 2 more.",
   "You land on 4 fifths: [4/5]. The steps never changed size."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 560 120\" style=\"max-width:560px\" role=\"img\" aria-label=\"Two hops of 2 fifths, landing on 4 fifths\"><path d=\"M12 80H548\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M34.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"34\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >0</text><path d=\"M132.4 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"132.4\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >1/5</text><path d=\"M230.8 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"230.8\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >2/5</text><path d=\"M329.2 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"329.2\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >3/5</text><path d=\"M427.6 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"427.6\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >4/5</text><path d=\"M526.0 70V90\" stroke=\"#14283c\" stroke-width=\"3\"/><text x=\"526\" y=\"112\" font-size=\"17\" text-anchor=\"middle\" >1</text><path d=\"M34.0 70Q132.4 18 230.8 70\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><path d=\"M224.8 58L230.8 70l-10 0\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"132.4\" y=\"34\" font-size=\"17\" text-anchor=\"middle\" ></text><path d=\"M230.8 70Q329.2 18 427.6 70\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><path d=\"M421.6 58L427.6 70l-10 0\" fill=\"none\" stroke=\"#d9633b\" stroke-width=\"3\"/><text x=\"329.2\" y=\"34\" font-size=\"17\" text-anchor=\"middle\" ></text></svg>"
 },
 "practice": [
  {
   "k": "num",
   "text": "2 slices and 1 slice. How many slices?",
   "ans": 3,
   "hint": "Just count.",
   "sol": [
    "2 + 1 = 3."
   ],
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "A pie has 6 slices. 2 are eaten. How many are left?",
   "ans": 4,
   "hint": "Take 2 from 6.",
   "sol": [
    "6 − 2 = 4."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "[1/5] + [2/5] = ?",
   "opts": [
    "[3/10]",
    "[3/5]"
   ],
   "ans": 1,
   "hint": "1 slice and 2 slices.",
   "sol": [
    "3 slices, and they are still fifths."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 500 56\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar in 5 parts with 3 coloured\"><rect x=\"4\" y=\"6\" width=\"95.4\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"52.2\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"102.4\" y=\"6\" width=\"95.4\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"150.6\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"200.8\" y=\"6\" width=\"95.4\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"249\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"299.20000000000005\" y=\"6\" width=\"95.4\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"347.4\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\"></text><rect x=\"397.6\" y=\"6\" width=\"95.4\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"445.8\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\"></text></svg>",
   "why": {
    "0": [
     "The slices are still fifths.",
     "added the tops and the bottoms"
    ]
   },
   "id": "p1",
   "concept": "number.y4.fractions-add"
  },
  {
   "k": "pair",
   "text": "[3/7] + [2/7] = ?",
   "ans": [
    5,
    7
   ],
   "lab": [
    "top",
    "bottom"
   ],
   "hint": "How many sevenths?",
   "sol": [
    "3 + 2 = 5, and they are still sevenths: [5/7]."
   ],
   "fig": "<svg viewBox=\"0 0 500 56\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar in 7 parts with 3 coloured\"><rect x=\"4\" y=\"6\" width=\"67.28571428571429\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"38.1429\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"74.28571428571429\" y=\"6\" width=\"67.28571428571429\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"108.429\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"144.57142857142858\" y=\"6\" width=\"67.28571428571429\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"178.714\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"214.8571428571429\" y=\"6\" width=\"67.28571428571429\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"249\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\"></text><rect x=\"285.14285714285717\" y=\"6\" width=\"67.28571428571429\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"319.286\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\"></text><rect x=\"355.42857142857144\" y=\"6\" width=\"67.28571428571429\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"389.571\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\"></text><rect x=\"425.7142857142857\" y=\"6\" width=\"67.28571428571429\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"459.857\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\"></text></svg>",
   "why": {
    "10,14": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "15,21": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "20,28": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "25,35": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "30,42": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "35,49": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "40,56": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "45,63": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "50,70": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "55,77": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "60,84": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "7,5": [
     "Those have swapped places. Which one goes on top?",
     "swapped the top and bottom numbers"
    ],
    "5,14": [
     "The slices are still sevenths.",
     "added the tops and the bottoms"
    ]
   },
   "id": "p2",
   "concept": "number.y4.fractions-add"
  },
  {
   "k": "pair",
   "text": "[4/5] − [1/5] = ?",
   "ans": [
    3,
    5
   ],
   "lab": [
    "top",
    "bottom"
   ],
   "hint": "Eat 1 of the 4 slices.",
   "sol": [
    "4 − 1 = 3, and they are still fifths: [3/5]."
   ],
   "fig": "<svg viewBox=\"0 0 500 56\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar in 5 parts with 4 coloured\"><rect x=\"4\" y=\"6\" width=\"95.4\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"52.2\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"102.4\" y=\"6\" width=\"95.4\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"150.6\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"200.8\" y=\"6\" width=\"95.4\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"249\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"299.20000000000005\" y=\"6\" width=\"95.4\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"347.4\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\"></text><rect x=\"397.6\" y=\"6\" width=\"95.4\" height=\"42\" rx=\"6\" fill=\"#b8cad2\"/><text x=\"445.8\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\"></text></svg>",
   "why": {
    "6,10": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "9,15": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "12,20": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "15,25": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "18,30": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "21,35": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "24,40": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "27,45": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "30,50": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "33,55": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "36,60": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "5,3": [
     "Those have swapped places. Which one goes on top?",
     "swapped the top and bottom numbers"
    ],
    "3,0": [
     "The slices are still fifths.",
     "took away the bottoms as well"
    ]
   },
   "id": "p3",
   "concept": "number.y4.fractions-add"
  },
  {
   "k": "cmp",
   "text": "[1/3] + [2/3] = ?",
   "opts": [
    "1 whole",
    "[3/6]",
    "[2/3]"
   ],
   "ans": 0,
   "hint": "How many thirds make a whole?",
   "sol": [
    "3 thirds make 1 whole."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 500 56\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar in 3 parts, all coloured\"><rect x=\"4\" y=\"6\" width=\"161.0\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"85\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/3</text><rect x=\"168.0\" y=\"6\" width=\"161.0\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"249\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/3</text><rect x=\"332.0\" y=\"6\" width=\"161.0\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"413\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/3</text></svg>",
   "why": {
    "1": [
     "The slices are still thirds.",
     "added the tops and the bottoms"
    ],
    "2": [
     "Add the other third too."
    ]
   },
   "id": "p4",
   "concept": "number.y4.fractions-add"
  },
  {
   "k": "cmp",
   "text": "[5/6] + [2/6] = ?",
   "opts": [
    "[7/12]",
    "[1 2/6]",
    "[1 1/6]"
   ],
   "ans": 2,
   "hint": "7 sixths. 6 of them make a whole.",
   "sol": [
    "7 sixths is 1 whole and 1 more sixth."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "The slices are still sixths.",
     "added the tops and the bottoms"
    ],
    "1": [
     "6 sixths make a whole. How many of the 7 are left?",
     "made a slip changing it to a mixed number"
    ]
   },
   "id": "p5",
   "concept": "number.y4.fractions-add"
  },
  {
   "k": "pair",
   "text": "1 − [3/8] = ?",
   "ans": [
    5,
    8
   ],
   "lab": [
    "top",
    "bottom"
   ],
   "hint": "1 whole is 8 eighths.",
   "sol": [
    "8 eighths take away 3 eighths is [5/8]."
   ],
   "fig": "<svg viewBox=\"0 0 500 56\" style=\"max-width:500px\" role=\"img\" aria-label=\"A bar in 8 parts, all coloured\"><rect x=\"4\" y=\"6\" width=\"58.5\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"33.75\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/8</text><rect x=\"65.5\" y=\"6\" width=\"58.5\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"95.25\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/8</text><rect x=\"127.0\" y=\"6\" width=\"58.5\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"156.75\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/8</text><rect x=\"188.5\" y=\"6\" width=\"58.5\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"218.25\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/8</text><rect x=\"250.0\" y=\"6\" width=\"58.5\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"279.75\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/8</text><rect x=\"311.5\" y=\"6\" width=\"58.5\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"341.25\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/8</text><rect x=\"373.0\" y=\"6\" width=\"58.5\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"402.75\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/8</text><rect x=\"434.5\" y=\"6\" width=\"58.5\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"464.25\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1/8</text></svg>",
   "why": {
    "10,16": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "15,24": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "20,32": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "25,40": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "30,48": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "35,56": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "40,64": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "45,72": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "50,80": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "55,88": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "60,96": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "8,5": [
     "Those have swapped places. Which one goes on top?",
     "swapped the top and bottom numbers"
    ],
    "2,8": [
     "Cut the whole into 8 eighths first.",
     "forgot to turn the whole into parts"
    ]
   },
   "id": "p6",
   "concept": "number.y4.fractions-add"
  }
 ],
 "check": [
  {
   "k": "pair",
   "text": "[2/9] + [5/9] = ?",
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
    "2 + 5 = 7, and they are still ninths: [7/9]."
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
    "7,18": [
     "The slices are still ninths.",
     "added the tops and the bottoms"
    ]
   },
   "skill": "Adding fractions with matching parts",
   "id": "c1",
   "concept": "number.y4.fractions-add"
  },
  {
   "k": "pair",
   "text": "[6/7] − [2/7] = ?",
   "ans": [
    4,
    7
   ],
   "lab": [
    "top",
    "bottom"
   ],
   "hint": "",
   "sol": [
    "6 − 2 = 4, and they are still sevenths: [4/7]."
   ],
   "why": {
    "8,14": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "12,21": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "16,28": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "20,35": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "24,42": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "28,49": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "32,56": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "36,63": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "40,70": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "44,77": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "48,84": [
     "That is the right amount. Now make the numbers as small as you can.",
     "did not simplify"
    ],
    "7,4": [
     "Those have swapped places. Which one goes on top?",
     "swapped the top and bottom numbers"
    ],
    "8,7": [
     "That is adding.",
     "added instead of subtracting"
    ]
   },
   "skill": "Taking away fractions with matching parts",
   "id": "c2",
   "concept": "number.y4.fractions-add"
  },
  {
   "k": "cmp",
   "text": "[2/3] + [2/3] = ?",
   "opts": [
    "[4/6]",
    "[1 1/3]",
    "[1 2/3]"
   ],
   "ans": 1,
   "hint": "",
   "sol": [
    "4 thirds is 1 whole and 1 third."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "The slices are still thirds.",
     "added the tops and the bottoms"
    ],
    "2": [
     "3 thirds make a whole. How many of the 4 are left?",
     "made a slip changing it to a mixed number"
    ]
   },
   "skill": "Going past one whole",
   "id": "c3",
   "concept": "number.y4.fractions-add"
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
   "t": "Adding slices",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Past a whole, and back",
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
