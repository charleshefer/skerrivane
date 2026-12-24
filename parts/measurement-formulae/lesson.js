// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "The Captain’s Rulebook",
 "hosts": [
  "sprocket",
  "marguerite",
  "quillan"
 ],
 "story": {},
 "examples": [
  {
   "t": "Swap the letters for numbers",
   "ask": "What are the perimeter and area of a rectangle 9 m long and 4 m wide?",
   "steps": [
    "A formula tells you what to do. Letters side by side mean multiply.",
    "Perimeter of a rectangle: P = 2(l + w). Do the brackets first: 9 + 4 = 13, and 2 × 13 = 26 m.",
    "Area: A = lw. That is 9 × 4 = 36 m².",
    "For any triangle, A = bh ÷ 2. The height is straight up from the base, never along the slope."
   ],
   "say": "It’s written on the wall so I can’t lose it. I lost the wall once.",
   "fig": "<svg viewBox=\"0 0 355 146\" style=\"max-width:355px\" role=\"img\" aria-label=\"A rectangle with length 9 m and width 4 m\"><rect x=\"30\" y=\"14\" width=\"225\" height=\"100\" fill=\"#1f8a8a\" fill-opacity=\"0.55\" stroke=\"#14283c\" stroke-width=\"3\" /><text x=\"142.5\" y=\"138\" font-size=\"18\" text-anchor=\"middle\" >l = 9 m</text><text x=\"265\" y=\"70\" font-size=\"18\" text-anchor=\"start\" >w = 4 m</text></svg>"
  },
  {
   "t": "Work backwards",
   "ask": "A cube holds 125 cm³. How long is each side?",
   "steps": [
    "The volume of a box is V = lwh. For a cube all three are the same, so V = l × l × l.",
    "Which number, used three times, makes 125? 5 × 5 = 25 and 25 × 5 = 125.",
    "So each side is 5 cm.",
    "To undo a formula, do the opposite steps in the opposite order."
   ],
   "say": "Forwards is cooking. Backwards is detective work.",
   "fig": "<svg viewBox=\"0 0 254.5 200.0\" style=\"max-width:254.5px\" role=\"img\" aria-label=\"A cube with every side marked l\"><path d=\"M14.0 168.0L124.0 168.0L124.0 58.0L14.0 58.0Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M14.0 58.0L124.0 58.0L184.5 14.0L74.5 14.0Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M124.0 168.0L184.5 124.0L184.5 14.0L124.0 58.0Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"69\" y=\"190\" font-size=\"17\" text-anchor=\"middle\" >l</text><text x=\"164.25\" y=\"162\" font-size=\"17\" text-anchor=\"start\" >l</text><text x=\"192.5\" y=\"75\" font-size=\"17\" text-anchor=\"start\" >l</text></svg>"
  }
 ],
 "alt": {
  "t": "Another way: draw it and label it",
  "ask": "A rectangle has a perimeter of 26 m and is 8 m long. How wide is it?",
  "steps": [
   "Draw the rectangle and write 8 on the top and the bottom.",
   "That uses up 16 of the 26 metres. 10 are left for the two short sides.",
   "Share them: 10 ÷ 2 = 5, so it is 5 m wide. No formula needed, just a good drawing."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 338 176\" style=\"max-width:338px\" role=\"img\" aria-label=\"A rectangle 8 m long with an unknown width\"><rect x=\"30\" y=\"14\" width=\"208\" height=\"130\" fill=\"#1f8a8a\" fill-opacity=\"0.55\" stroke=\"#14283c\" stroke-width=\"3\" /><text x=\"134\" y=\"168\" font-size=\"18\" text-anchor=\"middle\" >8 m</text><text x=\"248\" y=\"85\" font-size=\"18\" text-anchor=\"start\" >?</text></svg>"
 },
 "practice": [
  {
   "k": "num",
   "text": "How far is it all the way round this square?",
   "ans": 12,
   "hint": "Add up all four sides.",
   "sol": [
    "3 + 3 + 3 + 3 = 12 m."
   ],
   "fig": "<svg viewBox=\"0 0 240 156\" style=\"max-width:240px\" role=\"img\" aria-label=\"A square with sides of 3 m\"><rect x=\"30\" y=\"14\" width=\"110\" height=\"110\" fill=\"#1f8a8a\" fill-opacity=\"0.55\" stroke=\"#14283c\" stroke-width=\"3\" /><text x=\"85\" y=\"148\" font-size=\"18\" text-anchor=\"middle\" >3 m</text><text x=\"150\" y=\"75\" font-size=\"18\" text-anchor=\"start\" >3 m</text></svg>",
   "unit": "m",
   "rep": "How far is it round a square with sides of 3 m?",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "2 × (3 + 1) = ? Do the brackets first.",
   "ans": 8,
   "hint": "3 + 1 is 4.",
   "sol": [
    "3 + 1 = 4, and 2 × 4 = 8."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "Use P = 2(l + w) to find the perimeter.",
   "ans": 34,
   "hint": "Add the length and the width first. Then double it.",
   "sol": [
    "12 + 5 = 17, and 2 × 17 = 34 m."
   ],
   "fig": "<svg viewBox=\"0 0 358 141\" style=\"max-width:358px\" role=\"img\" aria-label=\"A rectangle 12 m long and 5 m wide\"><rect x=\"30\" y=\"14\" width=\"228\" height=\"95\" fill=\"#1f8a8a\" fill-opacity=\"0.55\" stroke=\"#14283c\" stroke-width=\"3\" /><text x=\"144\" y=\"133\" font-size=\"18\" text-anchor=\"middle\" >12 m</text><text x=\"268\" y=\"67.5\" font-size=\"18\" text-anchor=\"start\" >5 m</text></svg>",
   "pre": "P =",
   "unit": "m",
   "rep": "Use P = 2(l + w) to find the perimeter of a 12 m by 5 m rectangle.",
   "why": {
    "17": [
     "Now double it. There are two of each side.",
     "stopped one step early"
    ],
    "60": [
     "That is the area.",
     "found the area instead of the perimeter"
    ],
    "29": [
     "The 2 doubles the whole bracket, not just the first number.",
     "doubled only one side"
    ]
   },
   "id": "p1",
   "concept": "measurement.formulae"
  },
  {
   "k": "num",
   "text": "What is the area of this triangle?",
   "ans": 42,
   "hint": "Use A = bh ÷ 2. The height is the dashed line.",
   "sol": [
    "12 × 7 = 84, and 84 ÷ 2 = 42 cm²."
   ],
   "fig": "<svg viewBox=\"0 0 330 228\" style=\"max-width:330px\" role=\"img\" aria-label=\"A triangle with base 12 cm, height 7 cm and a sloping side of 8 cm\"><path d=\"M120.0 50.0L40.0 190.0L280.0 190.0Z\" fill=\"#b8cad2\" stroke=\"#14283c\" stroke-width=\"4\" stroke-linejoin=\"round\"/><text x=\"169.341\" y=\"214.307\" font-size=\"18\" text-anchor=\"middle\" >12 cm</text><text x=\"47.9088\" y=\"121.054\" font-size=\"18\" text-anchor=\"middle\" >8 cm</text><path d=\"M120 50V190\" stroke=\"#d9633b\" stroke-width=\"3\" stroke-dasharray=\"6 5\"/><path d=\"M120 178h12v12\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"130\" y=\"140\" font-size=\"18\" text-anchor=\"start\" >7 cm</text></svg>",
   "unit": "cm²",
   "rep": "A triangle has a base of 12 cm, a height of 7 cm and a sloping side of 8 cm. What is its area?",
   "why": {
    "84": [
     "That is the whole rectangle. Halve it for a triangle.",
     "forgot to halve for a triangle"
    ],
    "48": [
     "Use the height, not the sloping side.",
     "used the slope instead of the height"
    ]
   },
   "id": "p2",
   "concept": "measurement.formulae"
  },
  {
   "k": "num",
   "text": "What is the area of this deck?",
   "ans": 42,
   "hint": "Cut it into two rectangles along the dashed line.",
   "sol": [
    "The dashed line makes two rectangles. The left one is 5 × 6 = 30.",
    "The right one is 3 × 4 = 12.",
    "30 + 12 = 42 m²."
   ],
   "fig": "<svg viewBox=\"0 0 330 244\" style=\"max-width:330px\" role=\"img\" aria-label=\"An L-shaped deck. The left part is 5 m by 6 m. The right part is 3 m by 4 m\"><path d=\"M30.0 30.0L180.0 30.0L180.0 90.0L270.0 90.0L270.0 210.0L30.0 210.0Z\" fill=\"#1f8a8a\" fill-opacity=\".55\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M180 90V210\" stroke=\"#d9633b\" stroke-width=\"3\" stroke-dasharray=\"6 5\"/><text x=\"150\" y=\"238.5\" font-size=\"17\" text-anchor=\"middle\" >8 m</text><text x=\"15\" y=\"126\" font-size=\"17\" text-anchor=\"middle\" >6 m</text><text x=\"105\" y=\"22.5\" font-size=\"17\" text-anchor=\"middle\" >5 m</text><text x=\"300\" y=\"156\" font-size=\"17\" text-anchor=\"middle\" >4 m</text></svg>",
   "unit": "m²",
   "rep": "An L-shaped deck is 8 m by 6 m with a 3 m by 2 m corner missing. What is its area?",
   "why": {
    "48": [
     "That includes the missing corner.",
     "forgot the missing part"
    ],
    "30": [
     "That is one part. Add the other one.",
     "stopped one step early"
    ],
    "54": [
     "The part on the right is 3 wide and 4 high.",
     "added the missing part instead of leaving it out"
    ]
   },
   "id": "p3",
   "concept": "measurement.formulae"
  },
  {
   "k": "cmp",
   "text": "Which formula gives the volume of a box?",
   "opts": [
    "V = 2(l + w)",
    "V = lw",
    "V = lwh"
   ],
   "ans": 2,
   "hint": "How many directions does a box go in?",
   "sol": [
    "A box has a length, a width and a height, so you multiply all three."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "That is the distance round a rectangle.",
     "mixed up perimeter and volume formulae"
    ],
    "1": [
     "That gives the area of one layer. You need the height as well.",
     "mixed up area and volume formulae"
    ]
   },
   "id": "p4",
   "concept": "measurement.formulae"
  },
  {
   "k": "num",
   "text": "A square has a perimeter of 52 cm. How long is each side?",
   "ans": 13,
   "hint": "P = 4l. What is the opposite of multiplying by 4?",
   "sol": [
    "4 × l = 52, so l = 52 ÷ 4 = 13 cm."
   ],
   "pre": "l =",
   "unit": "cm",
   "why": {
    "208": [
     "That multiplies by 4. You need to undo it.",
     "multiplied instead of dividing"
    ],
    "26": [
     "A square has 4 equal sides, not 2.",
     "divided by 2 instead of 4"
    ]
   },
   "id": "p5",
   "concept": "measurement.formulae"
  },
  {
   "k": "num",
   "text": "A triangle has an area of 20 cm² and a height of 5 cm. How long is its base?",
   "ans": 8,
   "hint": "A = bh ÷ 2. Undo the halving first.",
   "sol": [
    "The area is half of base times height, so base times height is 2 × 20 = 40.",
    "40 ÷ 5 = 8, so the base is 8 cm."
   ],
   "pre": "b =",
   "unit": "cm",
   "why": {
    "4": [
     "The triangle is only half. Double the area before you divide.",
     "forgot the half when working backwards"
    ],
    "2": "Double the area, then divide by the height."
   },
   "id": "p6",
   "concept": "measurement.formulae"
  },
  {
   "k": "num",
   "text": "This box holds 72 cm³. How high is it?",
   "ans": 3,
   "hint": "What is the area of the bottom layer? How many layers make 72?",
   "sol": [
    "The bottom layer is 6 × 4 = 24. Then 72 ÷ 24 = 3, so it is 3 cm high."
   ],
   "fig": "<svg viewBox=\"0 0 330.0 184.0\" style=\"max-width:330.0px\" role=\"img\" aria-label=\"A box 6 cm long, 4 cm deep, with an unknown height\"><path d=\"M14.0 152.0L194.0 152.0L194.0 62.0L14.0 62.0Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M14.0 62.0L194.0 62.0L260.0 14.0L80.0 14.0Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M194.0 152.0L260.0 104.0L260.0 14.0L194.0 62.0Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"104\" y=\"174\" font-size=\"17\" text-anchor=\"middle\" >6 cm</text><text x=\"237\" y=\"144\" font-size=\"17\" text-anchor=\"start\" >4 cm</text><text x=\"268\" y=\"65\" font-size=\"17\" text-anchor=\"start\" >h</text></svg>",
   "pre": "h =",
   "unit": "cm",
   "rep": "A box is 6 cm long and 4 cm deep and holds 72 cm³. How high is it?",
   "why": {
    "12": [
     "That divides by just one side. Divide by 6 and by 4.",
     "stopped one step early"
    ],
    "18": [
     "That divides by just one side. Divide by 6 and by 4.",
     "stopped one step early"
    ]
   },
   "id": "p7",
   "concept": "measurement.formulae"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "A triangle has a base of 9 m and a height of 8 m. What is its area?",
   "ans": 36,
   "hint": "",
   "sol": [
    "9 × 8 = 72, and 72 ÷ 2 = 36 m²."
   ],
   "unit": "m²",
   "why": {
    "72": [
     "That is the whole rectangle. Halve it for a triangle.",
     "forgot to halve for a triangle"
    ]
   },
   "skill": "Using an area formula",
   "id": "c1",
   "concept": "measurement.formulae"
  },
  {
   "k": "num",
   "text": "A rectangle has a perimeter of 30 cm. It is 11 cm long. How wide is it?",
   "ans": 4,
   "hint": "",
   "sol": [
    "Half of 30 is 15, so length + width = 15.",
    "15 − 11 = 4, so it is 4 cm wide."
   ],
   "unit": "cm",
   "why": {
    "19": [
     "There are two lengths and two widths.",
     "took away only one side"
    ],
    "8": [
     "That is two widths together. Halve it.",
     "stopped one step early"
    ]
   },
   "skill": "Working backwards from a perimeter",
   "id": "c2",
   "concept": "measurement.formulae"
  },
  {
   "k": "num",
   "text": "A cube has a volume of 27 m³. How long is each side?",
   "ans": 3,
   "hint": "",
   "sol": [
    "3 × 3 × 3 = 27, so each side is 3 m."
   ],
   "unit": "m",
   "why": {
    "9": [
     "9 × 9 × 9 is much bigger. What number used three times makes 27?",
     "divided by 3 instead of finding the side"
    ]
   },
   "skill": "Working backwards from a volume",
   "id": "c3",
   "concept": "measurement.formulae"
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
   "t": "Round and across",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3",
    "p4"
   ]
  },
  {
   "t": "Working backwards",
   "steps": [
    "e1",
    "p5",
    "p6",
    "p7"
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
