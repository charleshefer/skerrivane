// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "The Locked Observatory",
 "hosts": [
  "quillan",
  "sprocket",
  "toggle"
 ],
 "story": {},
 "examples": [
  {
   "t": "Angles on lines",
   "ask": "Two lines are parallel. One angle is 65°. What is the angle at “?”",
   "steps": [
    "Angles that make a right angle add up to 90°. Angles on a straight line add up to 180°.",
    "When one line crosses two parallel lines, it makes the same angles at both crossings.",
    "So the angle in the matching position is 65° too. The angle beside it on the straight line is 180 − 65 = 115°."
   ],
   "say": "Once you know one angle, the rest fall over like dominoes.",
   "fig": "<svg viewBox=\"0 0 360 240\" style=\"max-width:360px\" role=\"img\" aria-label=\"A line crossing two parallel lines. The angle at the top right of the first crossing is 65°. The same position at the second crossing is marked with a question mark\"><path d=\"M20 70H340M20 170H340\" stroke=\"#14283c\" stroke-width=\"4\"/><path d=\"M170 64l12 6l-12 6M170 164l12 6l-12 6\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\" transform=\"translate(-120 0)\"/><path d=\"M229.0 15L131.0 225\" stroke=\"#1f8a8a\" stroke-width=\"4\"/><circle cx=\"203.3\" cy=\"70\" r=\"5\" fill=\"#14283c\"/><text x=\"240.425\" y=\"58.7318\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">65°</text><circle cx=\"156.7\" cy=\"170\" r=\"5\" fill=\"#14283c\"/><text x=\"193.794\" y=\"158.732\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">?</text></svg>"
  },
  {
   "t": "Angles inside shapes",
   "ask": "What do the angles of a pentagon add up to?",
   "steps": [
    "Any triangle’s angles add up to 180°.",
    "Pick one corner of a pentagon and draw lines to the others. You get 3 triangles: 2 fewer than the number of sides.",
    "So the angles add up to 3 × 180 = 540°.",
    "Walk round the outside of any shape and you turn 360° in all. In a regular shape, each outside turn is 360 ÷ the number of sides."
   ],
   "say": "Everything is triangles if you look long enough.",
   "fig": "<svg viewBox=\"0 0 200 190\" style=\"max-width:200px\" role=\"img\" aria-label=\"A pentagon split into three triangles\"><path d=\"M100.0 15.0L180.8 73.7L150.0 168.8L50.0 168.8L19.2 73.7Z\" fill=\"#b8cad2\" stroke=\"#14283c\" stroke-width=\"4\"/><path d=\"M100 15L150.0 168.8\" stroke=\"#d9633b\" stroke-width=\"3\"/><path d=\"M100 15L50.0 168.8\" stroke=\"#d9633b\" stroke-width=\"3\"/></svg>"
  }
 ],
 "alt": {
  "t": "Another way: tear the corners off",
  "ask": "Why do a triangle’s angles make 180°?",
  "steps": [
   "Cut out any paper triangle and tear off its three corners.",
   "Push the corners together, points touching. They always make a straight line: 180°.",
   "A four-sided shape is two triangles stuck together, so it gets 2 × 180 = 360°. Every extra side adds one more triangle."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 360 190\" style=\"max-width:360px\" role=\"img\" aria-label=\"Three corners pushed together to make a straight line\"><path d=\"M180 160L240.0 160.0A60 60 0 0 0 218.6 114.0Z\" fill=\"#1f8a8a\" fill-opacity=\".55\"/><text x=\"257.942\" y=\"130.655\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">50°</text><path d=\"M180 160L218.6 114.0A60 60 0 0 0 154.6 105.6Z\" fill=\"#d9633b\" fill-opacity=\".55\"/><text x=\"191.225\" y=\"81.7357\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">65°</text><path d=\"M180 160L154.6 105.6A60 60 0 0 0 120.0 160.0Z\" fill=\"#f6b93b\" fill-opacity=\".55\"/><text x=\"107.468\" y=\"120.792\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">65°</text><path d=\"M180 160L310.0 160.0\" stroke=\"#14283c\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M180 160L263.6 60.4\" stroke=\"#14283c\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M180 160L125.1 42.2\" stroke=\"#14283c\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M180 160L50.0 160.0\" stroke=\"#14283c\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"180\" cy=\"160\" r=\"5\" fill=\"#14283c\"/></svg>"
 },
 "practice": [
  {
   "k": "cmp",
   "text": "Which corner is a right angle?",
   "opts": [
    "the corner of a page",
    "the tip of a pencil",
    "the edge of a coin"
   ],
   "ans": 0,
   "hint": "A right angle is a square corner.",
   "sol": [
    "The corner of a page is a square corner, 90°."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "90 + 90 = ?",
   "ans": 180,
   "hint": "9 + 9 is 18.",
   "sol": [
    "9 tens and 9 tens are 18 tens: 180."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "These two angles make a right angle. What is the missing angle?",
   "ans": 55,
   "hint": "A right angle is 90°.",
   "sol": [
    "90 − 35 = 55, so the angle is 55°."
   ],
   "fig": "<svg viewBox=\"0 0 300 220\" style=\"max-width:300px\" role=\"img\" aria-label=\"A right angle split into 35° and an unknown angle\"><path d=\"M90 190L150.0 190.0A60 60 0 0 0 139.1 155.6Z\" fill=\"#1f8a8a\" fill-opacity=\".55\"/><text x=\"172.02\" y=\"171.139\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">35°</text><path d=\"M90 190L131.0 161.3A50 50 0 0 0 90.0 140.0Z\" fill=\"#d9633b\" fill-opacity=\".55\"/><text x=\"125.093\" y=\"129.587\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">?</text><path d=\"M90 190L250.0 190.0\" stroke=\"#14283c\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M90 190L221.1 98.2\" stroke=\"#14283c\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M90 190L90.0 30.0\" stroke=\"#14283c\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"90\" cy=\"190\" r=\"5\" fill=\"#14283c\"/></svg>",
   "unit": "°",
   "rep": "Two angles make a right angle. One is 35°. What is the other?",
   "why": {
    "145": [
     "These make a right angle, 90°, not a straight line.",
     "used 180° instead of 90°"
    ]
   },
   "id": "p1",
   "concept": "geometry.angle-puzzles"
  },
  {
   "k": "num",
   "text": "The two level lines are parallel. What is the angle at “?”",
   "ans": 70,
   "hint": "It is in the matching position at the other crossing.",
   "sol": [
    "The angles are in the same position at each crossing, so they are equal: 70°."
   ],
   "fig": "<svg viewBox=\"0 0 360 240\" style=\"max-width:360px\" role=\"img\" aria-label=\"A line crossing two parallel lines, with matching angles marked 70° and ?\"><path d=\"M20 70H340M20 170H340\" stroke=\"#14283c\" stroke-width=\"4\"/><path d=\"M170 64l12 6l-12 6M170 164l12 6l-12 6\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\" transform=\"translate(-120 0)\"/><path d=\"M218.2 15L141.8 225\" stroke=\"#1f8a8a\" stroke-width=\"4\"/><circle cx=\"198.2\" cy=\"70\" r=\"5\" fill=\"#14283c\"/><text x=\"234.241\" y=\"57.4984\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">70°</text><circle cx=\"161.8\" cy=\"170\" r=\"5\" fill=\"#14283c\"/><text x=\"197.844\" y=\"157.498\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">?</text></svg>",
   "unit": "°",
   "rep": "A line crosses two parallel lines. One angle is 70°. What is the matching angle at the other crossing?",
   "why": {
    "110": [
     "That is the angle beside it. This one is in the matching position.",
     "used the angle beside it instead of the matching one"
    ]
   },
   "id": "p2",
   "concept": "geometry.angle-puzzles"
  },
  {
   "k": "num",
   "text": "The two level lines are parallel. What is the angle at “?”",
   "ans": 120,
   "hint": "First find the matching angle at the bottom crossing. Then use the straight line.",
   "sol": [
    "The matching angle at the bottom crossing is 60°.",
    "It sits beside “?” on a straight line, so ? = 180 − 60 = 120°."
   ],
   "fig": "<svg viewBox=\"0 0 360 240\" style=\"max-width:360px\" role=\"img\" aria-label=\"A line crossing two parallel lines. 60° is at the top right of the first crossing. The question mark is at the top left of the second\"><path d=\"M20 70H340M20 170H340\" stroke=\"#14283c\" stroke-width=\"4\"/><path d=\"M170 64l12 6l-12 6M170 164l12 6l-12 6\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\" transform=\"translate(-120 0)\"/><path d=\"M240.6 15L119.4 225\" stroke=\"#1f8a8a\" stroke-width=\"4\"/><circle cx=\"208.9\" cy=\"70\" r=\"5\" fill=\"#14283c\"/><text x=\"246.973\" y=\"60\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">60°</text><circle cx=\"151.1\" cy=\"170\" r=\"5\" fill=\"#14283c\"/><text x=\"129.132\" y=\"147.555\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">?</text></svg>",
   "unit": "°",
   "rep": "A line crosses two parallel lines. One angle is 60°. What is the angle beside its match?",
   "why": {
    "60": [
     "That is the matching angle. The one you want is next to it.",
     "stopped one step early"
    ]
   },
   "id": "p3",
   "concept": "geometry.angle-puzzles"
  },
  {
   "k": "num",
   "text": "The angles x and 3x sit together on a straight line. What is x?",
   "ans": 45,
   "hint": "x + 3x is 4x. What do the two angles add up to?",
   "sol": [
    "x + 3x = 4x, and a straight line is 180°. So 4x = 180.",
    "180 ÷ 4 = 45, so x = 45°."
   ],
   "fig": "<svg viewBox=\"0 0 360 200\" style=\"max-width:360px\" role=\"img\" aria-label=\"A straight line split into angles x and 3x\"><path d=\"M180 170L230.0 170.0A50 50 0 0 0 144.6 134.6Z\" fill=\"#1f8a8a\" fill-opacity=\".55\"/><text x=\"209.084\" y=\"106.785\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">3x</text><path d=\"M180 170L137.6 127.6A60 60 0 0 0 120.0 170.0Z\" fill=\"#d9633b\" fill-opacity=\".55\"/><text x=\"100.546\" y=\"144.089\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">x</text><path d=\"M180 170L310.0 170.0\" stroke=\"#14283c\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M180 170L88.1 78.1\" stroke=\"#14283c\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M180 170L50.0 170.0\" stroke=\"#14283c\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"180\" cy=\"170\" r=\"5\" fill=\"#14283c\"/></svg>",
   "pre": "x =",
   "unit": "°",
   "why": {
    "60": [
     "There are 4 lots of x altogether: one x and three more.",
     "divided by 3 instead of 4"
    ],
    "135": [
     "That is 3x. The question asks for x.",
     "found the wrong angle"
    ]
   },
   "id": "p4",
   "concept": "geometry.angle-puzzles"
  },
  {
   "k": "num",
   "text": "What is the missing angle in this triangle?",
   "ans": 65,
   "hint": "All three angles add up to 180°.",
   "sol": [
    "50 + 65 = 115, and 180 − 115 = 65. The missing angle is 65°."
   ],
   "fig": "<svg viewBox=\"0 0 340 230\" style=\"max-width:340px\" role=\"img\" aria-label=\"A triangle with angles 50° and 65° and one unknown\"><path d=\"M130.0 25.0L46.0 205.0L278.0 205.0Z\" fill=\"#b8cad2\" stroke=\"#14283c\" stroke-width=\"4\" stroke-linejoin=\"round\"/><text x=\"138.052\" y=\"72.7609\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\">65°</text><text x=\"85.9703\" y=\"191.509\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\">?</text><text x=\"228.454\" y=\"190.878\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\">50°</text></svg>",
   "unit": "°",
   "rep": "A triangle has angles of 65° and 50°. What is the third?",
   "why": {
    "115": [
     "That is the two you know. Take it from 180.",
     "stopped one step early"
    ],
    "245": "A triangle’s angles only add up to 180°."
   },
   "id": "p5",
   "concept": "geometry.angle-puzzles"
  },
  {
   "k": "num",
   "text": "What do the angles of a hexagon add up to?",
   "ans": 720,
   "hint": "How many triangles can you split it into from one corner?",
   "sol": [
    "A hexagon has 6 sides, so it splits into 6 − 2 = 4 triangles.",
    "4 × 180 = 720, so the angles add up to 720°."
   ],
   "fig": "<svg viewBox=\"0 0 130 128\" style=\"max-width:130px\" role=\"img\" aria-label=\"A hexagon\"><path d=\"M65.0 10.0L108.3 35.0L108.3 85.0L65.0 110.0L21.7 85.0L21.7 35.0Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
   "unit": "°",
   "why": {
    "1080": [
     "From one corner you get 2 fewer triangles than sides.",
     "used the number of sides instead of 2 fewer"
    ],
    "360": [
     "That is the outside turns. The inside angles add up to more.",
     "mixed up inside and outside angles"
    ]
   },
   "id": "p6",
   "concept": "geometry.angle-puzzles"
  },
  {
   "k": "num",
   "text": "A regular shape has 5 equal sides. How big is each outside turn as you walk round it?",
   "ans": 72,
   "hint": "You turn 360° altogether. Share it between the corners.",
   "sol": [
    "360 ÷ 5 = 72, so each turn is 72°."
   ],
   "fig": "<svg viewBox=\"0 0 130 128\" style=\"max-width:130px\" role=\"img\" aria-label=\"A regular pentagon\"><path d=\"M65.0 12.0L112.6 46.5L94.4 102.5L35.6 102.5L17.4 46.5Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
   "unit": "°",
   "why": {
    "108": [
     "That is the inside angle.",
     "mixed up inside and outside angles"
    ]
   },
   "id": "p7",
   "concept": "geometry.angle-puzzles"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "The two level lines are parallel. What is the angle at “?”",
   "ans": 105,
   "hint": "",
   "sol": [
    "The matching angle at the bottom crossing is 75°, and 180 − 75 = 105."
   ],
   "fig": "<svg viewBox=\"0 0 360 240\" style=\"max-width:360px\" role=\"img\" aria-label=\"A line crossing two parallel lines. 75° is at the top right of the first crossing. The question mark is at the top left of the second\"><path d=\"M20 70H340M20 170H340\" stroke=\"#14283c\" stroke-width=\"4\"/><path d=\"M170 64l12 6l-12 6M170 164l12 6l-12 6\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\" transform=\"translate(-120 0)\"/><path d=\"M208.1 15L151.9 225\" stroke=\"#1f8a8a\" stroke-width=\"4\"/><circle cx=\"193.4\" cy=\"70\" r=\"5\" fill=\"#14283c\"/><text x=\"228.305\" y=\"56.3021\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">75°</text><circle cx=\"166.6\" cy=\"170\" r=\"5\" fill=\"#14283c\"/><text x=\"139.817\" y=\"150.026\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">?</text></svg>",
   "unit": "°",
   "rep": "A line crosses two parallel lines. One angle is 75°. What is the angle beside its match?",
   "why": {
    "75": [
     "That is the matching angle. The one you want is next to it.",
     "stopped one step early"
    ]
   },
   "skill": "Angles and parallel lines",
   "id": "c1",
   "concept": "geometry.angle-puzzles"
  },
  {
   "k": "num",
   "text": "The angles x and x + 40 make a straight line. What is x?",
   "ans": 70,
   "hint": "",
   "sol": [
    "2x + 40 = 180, so 2x = 140 and x = 70."
   ],
   "pre": "x =",
   "unit": "°",
   "why": {
    "140": [
     "That is 2x. Now halve it.",
     "stopped one step early"
    ],
    "110": [
     "That is x + 40. The question asks for x.",
     "found the wrong angle"
    ],
    "90": [
     "Take off the extra 40 before you halve.",
     "did the steps in the wrong order"
    ]
   },
   "skill": "Using an equation to find an angle",
   "id": "c2",
   "concept": "geometry.angle-puzzles"
  },
  {
   "k": "num",
   "text": "Three angles of a four-sided shape are 80°, 95° and 110°. What is the fourth?",
   "ans": 75,
   "hint": "",
   "sol": [
    "Four sides make 2 triangles, so the angles add up to 360°.",
    "80 + 95 + 110 = 285, and 360 − 285 = 75."
   ],
   "unit": "°",
   "why": {
    "285": [
     "That is the three you know. Take it from 360.",
     "stopped one step early"
    ]
   },
   "skill": "Adding up the angles in a shape",
   "id": "c3",
   "concept": "geometry.angle-puzzles"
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
   "t": "Lines",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3",
    "p4"
   ]
  },
  {
   "t": "Shapes",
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
