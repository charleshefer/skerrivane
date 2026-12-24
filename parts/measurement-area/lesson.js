// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Carpet for a Dragon",
 "hosts": [
  "sprocket",
  "fennimore",
  "dot"
 ],
 "story": {},
 "examples": [
  {
   "t": "Rows of squares",
   "ask": "What is the area of a rug 6 m long and 4 m wide?",
   "steps": [
    "Area is how many squares cover something.",
    "There are 4 rows with 6 squares in each: 4 × 6 = 24 squares.",
    "Each square is 1 m on every side, so the area is 24 square metres, written 24 m².",
    "That is different from the distance round the edge, which is 6 + 4 + 6 + 4 = 20 m."
   ],
   "say": "Counting squares is fine. Multiplying is just quicker.",
   "fig": "<svg viewBox=\"0 0 340 186\" style=\"max-width:340px\" role=\"img\" aria-label=\"A 6 by 4 rectangle split into squares\"><rect x=\"30\" y=\"14\" width=\"210\" height=\"140\" fill=\"#1f8a8a\" fill-opacity=\"0.55\" stroke=\"#14283c\" stroke-width=\"3\" /><path d=\"M65.0 14V154\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M100.0 14V154\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M135.0 14V154\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M170.0 14V154\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M205.0 14V154\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M30 49.0H240\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M30 84.0H240\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M30 119.0H240\" stroke=\"#14283c\" stroke-width=\"1\"/><text x=\"135\" y=\"178\" font-size=\"18\" text-anchor=\"middle\" >6 m</text><text x=\"250\" y=\"90\" font-size=\"18\" text-anchor=\"start\" >4 m</text></svg>"
  },
  {
   "t": "Half a rectangle",
   "ask": "What is the area of this triangle?",
   "steps": [
    "A right-angled triangle is half of a rectangle.",
    "The whole rectangle would be 8 × 5 = 40 cm².",
    "Half of 40 is 20, so the triangle is 20 cm²."
   ],
   "say": "Cut a sandwich corner to corner. Same idea, more crumbs.",
   "fig": "<svg viewBox=\"0 0 314 186\" style=\"max-width:314px\" role=\"img\" aria-label=\"A right-angled triangle that is half of an 8 by 5 rectangle\"><rect x=\"30\" y=\"14\" width=\"224\" height=\"140\" fill=\"#b8cad2\" fill-opacity=\"1\" stroke=\"#14283c\" stroke-width=\"3\" stroke-dasharray=\"6 5\"/><path d=\"M30 14V154H254Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M30 140h14v14\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"142\" y=\"178\" font-size=\"18\" text-anchor=\"middle\" >8 cm</text><text x=\"262\" y=\"84\" font-size=\"18\" text-anchor=\"start\" >5 cm</text></svg>"
  }
 ],
 "alt": {
  "t": "Another way: count one row",
  "ask": "What is the area of a 5 by 3 rectangle?",
  "steps": [
   "Lay squares along the bottom. 5 fit in one row.",
   "How many rows stack up to the top? 3. So 5 + 5 + 5 = 15 squares.",
   "For a right-angled triangle, find the rectangle around it the same way. Then take half."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 330 166\" style=\"max-width:330px\" role=\"img\" aria-label=\"A 5 by 3 rectangle split into squares\"><rect x=\"30\" y=\"14\" width=\"200\" height=\"120\" fill=\"#1f8a8a\" fill-opacity=\"0.55\" stroke=\"#14283c\" stroke-width=\"3\" /><path d=\"M70.0 14V134\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M110.0 14V134\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M150.0 14V134\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M190.0 14V134\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M30 54.0H230\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M30 94.0H230\" stroke=\"#14283c\" stroke-width=\"1\"/><text x=\"130\" y=\"158\" font-size=\"18\" text-anchor=\"middle\" >5 cm</text><text x=\"240\" y=\"80\" font-size=\"18\" text-anchor=\"start\" >3 cm</text></svg>"
 },
 "practice": [
  {
   "k": "num",
   "text": "How many squares cover this rug?",
   "ans": 6,
   "hint": "Count them.",
   "sol": [
    "2 rows of 3 makes 6 squares."
   ],
   "fig": "<svg viewBox=\"0 0 250 126\" style=\"max-width:250px\" role=\"img\" aria-label=\"A rectangle made of 2 rows of 3 squares\"><rect x=\"30\" y=\"14\" width=\"120\" height=\"80\" fill=\"#1f8a8a\" fill-opacity=\"0.55\" stroke=\"#14283c\" stroke-width=\"3\" /><path d=\"M70.0 14V94\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M110.0 14V94\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M30 54.0H150\" stroke=\"#14283c\" stroke-width=\"1\"/><text x=\"90\" y=\"118\" font-size=\"18\" text-anchor=\"middle\" ></text><text x=\"160\" y=\"60\" font-size=\"18\" text-anchor=\"start\" ></text></svg>",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "4 rows of 5 tiles. How many tiles is that?",
   "ans": 20,
   "hint": "Count in fives.",
   "sol": [
    "5, 10, 15, 20."
   ],
   "fig": "<svg viewBox=\"0 0 280 166\" style=\"max-width:280px\" role=\"img\" aria-label=\"A rectangle made of 4 rows of 5 squares\"><rect x=\"30\" y=\"14\" width=\"150\" height=\"120\" fill=\"#1f8a8a\" fill-opacity=\"0.55\" stroke=\"#14283c\" stroke-width=\"3\" /><path d=\"M60.0 14V134\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M90.0 14V134\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M120.0 14V134\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M150.0 14V134\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M30 44.0H180\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M30 74.0H180\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M30 104.0H180\" stroke=\"#14283c\" stroke-width=\"1\"/><text x=\"105\" y=\"158\" font-size=\"18\" text-anchor=\"middle\" ></text><text x=\"190\" y=\"80\" font-size=\"18\" text-anchor=\"start\" ></text></svg>",
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "What is the area of this rug?",
   "ans": 35,
   "hint": "How many squares in each row? How many rows?",
   "sol": [
    "7 × 5 = 35, so the area is 35 m²."
   ],
   "fig": "<svg viewBox=\"0 0 340 196\" style=\"max-width:340px\" role=\"img\" aria-label=\"A rectangle 7 m long and 5 m wide\"><rect x=\"30\" y=\"14\" width=\"210\" height=\"150\" fill=\"#1f8a8a\" fill-opacity=\"0.55\" stroke=\"#14283c\" stroke-width=\"3\" /><text x=\"135\" y=\"188\" font-size=\"18\" text-anchor=\"middle\" >7 m</text><text x=\"250\" y=\"95\" font-size=\"18\" text-anchor=\"start\" >5 m</text></svg>",
   "unit": "m²",
   "rep": "What is the area of a 7 m by 5 m rug?",
   "why": {
    "24": [
     "That is the distance round the edge. Area is the squares inside.",
     "found the perimeter instead of the area"
    ],
    "12": [
     "Multiply the sides to count the squares inside.",
     "added the sides instead of multiplying"
    ]
   },
   "id": "p1",
   "concept": "measurement.area"
  },
  {
   "k": "num",
   "text": "A deck is 20 m long and 14 m wide. What is its area?",
   "ans": 280,
   "hint": "2 × 14 is a good place to start.",
   "sol": [
    "2 × 14 = 28, so 20 × 14 = 280. The area is 280 m²."
   ],
   "unit": "m²",
   "why": {
    "68": [
     "That is the distance round the edge.",
     "found the perimeter instead of the area"
    ],
    "28": [
     "20 is ten times bigger than 2.",
     "lost a zero when multiplying"
    ],
    "34": [
     "Multiply the sides to count the squares inside.",
     "added the sides instead of multiplying"
    ]
   },
   "id": "p2",
   "concept": "measurement.area"
  },
  {
   "k": "cmp",
   "text": "About how big is the front of this iPad?",
   "opts": [
    "400 cm²",
    "4 cm²",
    "4 m²"
   ],
   "ans": 0,
   "hint": "It is a bit less than 25 cm long and 20 cm wide.",
   "sol": [
    "25 × 20 = 500, and an iPad is a little smaller than that. So about 400 cm² is the closest."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "1": [
     "4 cm² is about the size of a big stamp.",
     "estimated far too small"
    ],
    "2": [
     "4 m² is bigger than a bed.",
     "chose the wrong size of unit"
    ]
   },
   "id": "p3",
   "concept": "measurement.area"
  },
  {
   "k": "num",
   "text": "What is the area of this triangle?",
   "ans": 27,
   "hint": "What is the area of the whole rectangle, dashed lines included?",
   "sol": [
    "The rectangle is 9 × 6 = 54 cm². Half of that is 27 cm²."
   ],
   "fig": "<svg viewBox=\"0 0 315 196\" style=\"max-width:315px\" role=\"img\" aria-label=\"A right-angled triangle that is half of a 9 by 6 rectangle\"><rect x=\"30\" y=\"14\" width=\"225\" height=\"150\" fill=\"#b8cad2\" fill-opacity=\"1\" stroke=\"#14283c\" stroke-width=\"3\" stroke-dasharray=\"6 5\"/><path d=\"M30 14V164H255Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M30 150h14v14\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"142.5\" y=\"188\" font-size=\"18\" text-anchor=\"middle\" >9 cm</text><text x=\"263\" y=\"89\" font-size=\"18\" text-anchor=\"start\" >6 cm</text></svg>",
   "unit": "cm²",
   "rep": "A right-angled triangle has a base of 9 cm and a height of 6 cm. What is its area?",
   "why": {
    "54": [
     "That is the whole rectangle. The triangle is half of it.",
     "forgot to halve for a triangle"
    ],
    "15": [
     "Multiply the two sides, then halve.",
     "added the sides instead of multiplying"
    ]
   },
   "id": "p4",
   "concept": "measurement.area"
  },
  {
   "k": "num",
   "text": "What is the area of this sail?",
   "ans": 30,
   "hint": "Find the rectangle first. Then halve it.",
   "sol": [
    "5 × 12 = 60, and half of 60 is 30. The sail is 30 m²."
   ],
   "fig": "<svg viewBox=\"0 0 170 238\" style=\"max-width:170px\" role=\"img\" aria-label=\"A right-angled triangle that is half of a 5 by 12 rectangle\"><rect x=\"30\" y=\"14\" width=\"80\" height=\"192\" fill=\"#b8cad2\" fill-opacity=\"1\" stroke=\"#14283c\" stroke-width=\"3\" stroke-dasharray=\"6 5\"/><path d=\"M30 14V206H110Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M30 192h14v14\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"70\" y=\"230\" font-size=\"18\" text-anchor=\"middle\" >5 m</text><text x=\"118\" y=\"110\" font-size=\"18\" text-anchor=\"start\" >12 m</text></svg>",
   "unit": "m²",
   "rep": "A right-angled triangle sail is 5 m wide and 12 m tall. What is its area?",
   "why": {
    "60": [
     "That is the whole rectangle. The sail is half of it.",
     "forgot to halve for a triangle"
    ]
   },
   "id": "p5",
   "concept": "measurement.area"
  },
  {
   "k": "cmp",
   "text": "Which one has the biggest area?",
   "opts": [
    "a rectangle 11 cm by 3 cm",
    "a right-angled triangle, base 10 cm and height 7 cm",
    "a square with sides of 6 cm"
   ],
   "ans": 2,
   "hint": "Work out all three. Watch the triangle.",
   "sol": [
    "Square: 6 × 6 = 36. Rectangle: 11 × 3 = 33. Triangle: half of 70 is 35.",
    "The square is biggest, just."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "11 × 3 = 33. The square is 6 × 6 = 36.",
     "compared lengths instead of areas"
    ],
    "1": [
     "10 × 7 = 70, but a triangle is half of that: 35.",
     "forgot to halve for a triangle"
    ]
   },
   "id": "p6",
   "concept": "measurement.area"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "What is the area of a rectangle 12 cm long and 8 cm wide?",
   "ans": 96,
   "hint": "",
   "sol": [
    "12 × 8 = 96, so the area is 96 cm²."
   ],
   "unit": "cm²",
   "why": {
    "40": [
     "That is the distance round the edge.",
     "found the perimeter instead of the area"
    ],
    "20": [
     "Multiply the sides to count the squares inside.",
     "added the sides instead of multiplying"
    ]
   },
   "skill": "Area of a rectangle",
   "id": "c1",
   "concept": "measurement.area"
  },
  {
   "k": "num",
   "text": "What is the area of this triangle?",
   "ans": 28,
   "hint": "",
   "sol": [
    "The rectangle is 8 × 7 = 56 cm². Half of that is 28 cm²."
   ],
   "fig": "<svg viewBox=\"0 0 274 207\" style=\"max-width:274px\" role=\"img\" aria-label=\"A right-angled triangle that is half of an 8 by 7 rectangle\"><rect x=\"30\" y=\"14\" width=\"184\" height=\"161\" fill=\"#b8cad2\" fill-opacity=\"1\" stroke=\"#14283c\" stroke-width=\"3\" stroke-dasharray=\"6 5\"/><path d=\"M30 14V175H214Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M30 161h14v14\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"2\"/><text x=\"122\" y=\"199\" font-size=\"18\" text-anchor=\"middle\" >8 cm</text><text x=\"222\" y=\"94.5\" font-size=\"18\" text-anchor=\"start\" >7 cm</text></svg>",
   "unit": "cm²",
   "rep": "A right-angled triangle has a base of 8 cm and a height of 7 cm. What is its area?",
   "why": {
    "56": [
     "That is the whole rectangle. The triangle is half of it.",
     "forgot to halve for a triangle"
    ]
   },
   "skill": "Area of a right-angled triangle",
   "id": "c2",
   "concept": "measurement.area"
  },
  {
   "k": "cmp",
   "text": "You are putting a rope round the edge of a pen. What do you need to work out?",
   "opts": [
    "the area, in square metres",
    "the perimeter, in metres",
    "the volume, in cubic metres"
   ],
   "ans": 1,
   "hint": "",
   "sol": [
    "The edge all the way round is the perimeter. It is a length, so it is in metres."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "Area is the ground inside. A rope goes round the outside.",
     "mixed up area and perimeter"
    ],
    "2": [
     "Volume is the space inside a solid shape."
    ]
   },
   "skill": "Knowing area from perimeter",
   "id": "c3",
   "concept": "measurement.area"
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
   "t": "Rectangles",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Triangles",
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
