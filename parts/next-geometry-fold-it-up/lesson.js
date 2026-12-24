// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Lines, Boxes and Folding",
 "hosts": [
  "quillan",
  "marguerite",
  "sprocket"
 ],
 "story": {},
 "examples": [
  {
   "t": "Two kinds of pairs",
   "ask": "What is special about these lines?",
   "steps": [
    "Parallel lines stay the same distance apart. They never meet, like train tracks.",
    "Perpendicular lines meet at a square corner, 90°.",
    "These lines are parallel.",
    "In a rectangle, opposite sides are parallel. Sides next to each other are perpendicular."
   ],
   "say": "Train tracks. If they met, there would be complaints.",
   "fig": "<svg viewBox=\"0 0 150 96\" style=\"max-width:150px\" role=\"img\" aria-label=\"Two lines side by side, always the same distance apart\"><path d=\"M12 30L138 30\" stroke=\"#1f8a8a\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M12 68L138 68\" stroke=\"#d9633b\" stroke-width=\"6\" stroke-linecap=\"round\"/></svg>"
  },
  {
   "t": "What is a prism?",
   "ask": "How many faces does this box have?",
   "steps": [
    "A prism has two ends that match, with flat sides joining them.",
    "Cut it anywhere along its length and you get the same shape as the end.",
    "Faces are the flat parts: 2 ends and 4 sides make 6.",
    "Edges are where faces meet. Corners are called vertices. Unfold it and you get a net."
   ],
   "say": "Two ends the same. Like a good sandwich.",
   "fig": "<svg viewBox=\"0 0 224 130\" style=\"max-width:224px\" role=\"img\" aria-label=\"A solid like a brick\"><path d=\"M20 50h120v65H20z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M20 50l40 -30h120l-40 30z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M140 50l40 -30v65l-40 30z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>"
  }
 ],
 "alt": {
  "t": "Another way: open a real box",
  "ask": "What does a cereal box look like flat?",
  "steps": [
   "Find an empty box. Count its faces: front, back, two sides, top and bottom. That is 6.",
   "Cut along some edges until it lies flat. That is its net.",
   "Fold it up again. The 6 faces go back where they were."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 150 120\" style=\"max-width:150px\" role=\"img\" aria-label=\"Six squares in a cross shape\"><rect x=\"32\" y=\"6\" width=\"26\" height=\"26\" fill=\"#f6b93b\" fill-opacity=\".8\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"6\" y=\"32\" width=\"26\" height=\"26\" fill=\"#f6b93b\" fill-opacity=\".8\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"32\" y=\"32\" width=\"26\" height=\"26\" fill=\"#f6b93b\" fill-opacity=\".8\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"58\" y=\"32\" width=\"26\" height=\"26\" fill=\"#f6b93b\" fill-opacity=\".8\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"84\" y=\"32\" width=\"26\" height=\"26\" fill=\"#f6b93b\" fill-opacity=\".8\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"32\" y=\"58\" width=\"26\" height=\"26\" fill=\"#f6b93b\" fill-opacity=\".8\" stroke=\"#14283c\" stroke-width=\"2\"/></svg>"
 },
 "practice": [
  {
   "k": "num",
   "text": "How many corners does a square have?",
   "ans": 4,
   "hint": "Count them.",
   "sol": [
    "A square has 4 corners."
   ],
   "fig": "<svg viewBox=\"0 0 130 128\" style=\"max-width:130px\" role=\"img\" aria-label=\"A square\"><path d=\"M23.0 18.0L107.0 18.0L107.0 102.0L23.0 102.0Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
   "id": "u1",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "Which one is a solid shape?",
   "opts": [
    "a box",
    "a drawing of a square"
   ],
   "ans": 0,
   "hint": "Which one could you hold?",
   "sol": [
    "A box is solid. A drawing is flat."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "id": "u2",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "Which lines are parallel?",
   "opts": [
    "<svg viewBox=\"0 0 150 96\" style=\"max-width:150px\" role=\"img\" aria-label=\"Two lines crossing at a square corner\"><path d=\"M12 60L138 60\" stroke=\"#1f8a8a\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M75 8L75 90\" stroke=\"#d9633b\" stroke-width=\"6\" stroke-linecap=\"round\"/></svg>",
    "<svg viewBox=\"0 0 150 96\" style=\"max-width:150px\" role=\"img\" aria-label=\"Two lines side by side, always the same distance apart\"><path d=\"M12 30L138 30\" stroke=\"#1f8a8a\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M12 68L138 68\" stroke=\"#d9633b\" stroke-width=\"6\" stroke-linecap=\"round\"/></svg>",
    "<svg viewBox=\"0 0 150 96\" style=\"max-width:150px\" role=\"img\" aria-label=\"Two lines that get closer together\"><path d=\"M12 84L138 54\" stroke=\"#1f8a8a\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M12 10L138 48\" stroke=\"#d9633b\" stroke-width=\"6\" stroke-linecap=\"round\"/></svg>"
   ],
   "ans": 1,
   "hint": "Which ones will never meet?",
   "sol": [
    "They stay the same distance apart."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "names": [
    "always the same distance apart",
    "crossing at a square corner",
    "getting closer together"
   ],
   "rep": "Which lines are parallel?",
   "why": {
    "0": [
     "Those cross.",
     "mixed up parallel and perpendicular"
    ],
    "2": [
     "Those get closer. They will meet.",
     "thought lines that do not touch yet are parallel"
    ]
   },
   "id": "p1",
   "concept": "geometry.y5.shapes"
  },
  {
   "k": "cmp",
   "text": "What do we call lines that meet at a square corner?",
   "opts": [
    "parallel",
    "curved",
    "perpendicular"
   ],
   "ans": 2,
   "hint": "90°.",
   "sol": [
    "Lines that meet at 90° are perpendicular."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 150 96\" style=\"max-width:150px\" role=\"img\" aria-label=\"Two lines crossing at a square corner\"><path d=\"M12 60L138 60\" stroke=\"#1f8a8a\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M75 8L75 90\" stroke=\"#d9633b\" stroke-width=\"6\" stroke-linecap=\"round\"/></svg>",
   "why": {
    "0": [
     "Parallel lines never meet.",
     "mixed up parallel and perpendicular"
    ],
    "1": [
     "They are both straight."
    ]
   },
   "id": "p2",
   "concept": "geometry.y5.shapes"
  },
  {
   "k": "num",
   "text": "How many pairs of parallel sides does a rectangle have?",
   "ans": 2,
   "hint": "Check top and bottom. Then the other two.",
   "sol": [
    "Top and bottom, left and right: 2 pairs."
   ],
   "fig": "<svg viewBox=\"0 0 130 128\" style=\"max-width:130px\" role=\"img\" aria-label=\"A rectangle\"><path d=\"M15.0 32.0L115.0 32.0L115.0 88.0L15.0 88.0Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
   "why": {
    "4": [
     "That is how many sides. Count pairs.",
     "counted sides instead of pairs"
    ],
    "1": [
     "Check the other two sides.",
     "missed a pair"
    ]
   },
   "id": "p3",
   "concept": "geometry.y5.shapes"
  },
  {
   "k": "num",
   "text": "How many faces does this prism have?",
   "ans": 5,
   "hint": "2 ends. How many sides join them?",
   "sol": [
    "2 triangle ends and 3 rectangles: 5."
   ],
   "fig": "<svg viewBox=\"0 0 224 130\" style=\"max-width:224px\" role=\"img\" aria-label=\"A solid with two triangle ends joined by rectangles\"><path d=\"M20 110L60 40L100 110Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M60 40L170 20L210 90L100 110Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M20 110L130 90L210 90M130 90L170 20\" stroke=\"#14283c\" stroke-width=\"2\" stroke-dasharray=\"5 5\" fill=\"none\"/></svg>",
   "rep": "How many faces does a triangular prism have?",
   "why": {
    "3": [
     "Count the two ends too.",
     "forgot the ends"
    ],
    "2": [
     "Count the sides too.",
     "counted only the ends"
    ]
   },
   "id": "p4",
   "concept": "geometry.y5.shapes"
  },
  {
   "k": "cmp",
   "text": "What does this net fold up into?",
   "opts": [
    "a cube",
    "a pyramid",
    "a triangular prism"
   ],
   "ans": 0,
   "hint": "Six squares.",
   "sol": [
    "Six square faces make a cube."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 150 120\" style=\"max-width:150px\" role=\"img\" aria-label=\"Six squares in a cross shape\"><rect x=\"32\" y=\"6\" width=\"26\" height=\"26\" fill=\"#f6b93b\" fill-opacity=\".8\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"6\" y=\"32\" width=\"26\" height=\"26\" fill=\"#f6b93b\" fill-opacity=\".8\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"32\" y=\"32\" width=\"26\" height=\"26\" fill=\"#f6b93b\" fill-opacity=\".8\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"58\" y=\"32\" width=\"26\" height=\"26\" fill=\"#f6b93b\" fill-opacity=\".8\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"84\" y=\"32\" width=\"26\" height=\"26\" fill=\"#f6b93b\" fill-opacity=\".8\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"32\" y=\"58\" width=\"26\" height=\"26\" fill=\"#f6b93b\" fill-opacity=\".8\" stroke=\"#14283c\" stroke-width=\"2\"/></svg>",
   "rep": "What does a net of six squares in a cross fold up into?",
   "why": {
    "1": [
     "A pyramid needs triangles."
    ],
    "2": [
     "That needs two triangles."
    ]
   },
   "id": "p5",
   "concept": "geometry.y5.shapes"
  },
  {
   "k": "cmp",
   "text": "You slice a triangular prism straight across. What shape is the cut?",
   "opts": [
    "a triangle",
    "a rectangle"
   ],
   "ans": 0,
   "hint": "It matches the ends.",
   "sol": [
    "Every slice across a prism is the same shape as its ends."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 224 130\" style=\"max-width:224px\" role=\"img\" aria-label=\"A solid with two triangle ends joined by rectangles\"><path d=\"M20 110L60 40L100 110Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M60 40L170 20L210 90L100 110Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M20 110L130 90L210 90M130 90L170 20\" stroke=\"#14283c\" stroke-width=\"2\" stroke-dasharray=\"5 5\" fill=\"none\"/></svg>",
   "why": {
    "1": [
     "That is a side. The cut matches the ends.",
     "mixed up the sides and the ends"
    ]
   },
   "id": "p6",
   "concept": "geometry.y5.shapes"
  }
 ],
 "check": [
  {
   "k": "cmp",
   "text": "Which capital letter has a pair of parallel lines?",
   "opts": [
    "T",
    "H",
    "V"
   ],
   "ans": 1,
   "hint": "",
   "sol": [
    "The two tall lines of the H never meet."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "Those two lines meet.",
     "mixed up parallel and perpendicular"
    ],
    "2": [
     "Those two lines meet."
    ]
   },
   "skill": "Spotting parallel lines",
   "id": "c1",
   "concept": "geometry.y5.shapes"
  },
  {
   "k": "num",
   "text": "How many edges does this box have?",
   "ans": 12,
   "hint": "",
   "sol": [
    "4 round the top, 4 round the bottom and 4 joining them: 12."
   ],
   "fig": "<svg viewBox=\"0 0 224 130\" style=\"max-width:224px\" role=\"img\" aria-label=\"A solid like a brick\"><path d=\"M20 50h120v65H20z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M20 50l40 -30h120l-40 30z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M140 50l40 -30v65l-40 30z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
   "rep": "How many edges does a box have?",
   "why": {
    "6": [
     "That is how many faces.",
     "mixed up faces and edges"
    ],
    "8": [
     "That is how many corners.",
     "mixed up corners and edges"
    ],
    "9": [
     "Count the hidden ones too.",
     "forgot the hidden edges"
    ]
   },
   "skill": "Counting parts of a solid",
   "id": "c2",
   "concept": "geometry.y5.shapes"
  },
  {
   "k": "cmp",
   "text": "What does this net fold up into?",
   "opts": [
    "a cube",
    "a pyramid",
    "a triangular prism"
   ],
   "ans": 2,
   "hint": "",
   "sol": [
    "Three rectangles wrap round, and two triangles close the ends."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 150 120\" style=\"max-width:150px\" role=\"img\" aria-label=\"Three rectangles in a row with a triangle above and below the middle one\"><rect x=\"6\" y=\"32\" width=\"31.2\" height=\"41.6\" fill=\"#f6b93b\" fill-opacity=\".8\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"37.2\" y=\"32\" width=\"31.2\" height=\"41.6\" fill=\"#f6b93b\" fill-opacity=\".8\" stroke=\"#14283c\" stroke-width=\"2\"/><rect x=\"68.4\" y=\"32\" width=\"31.2\" height=\"41.6\" fill=\"#f6b93b\" fill-opacity=\".8\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M37.2 32.0L68.4 32.0L52.8 6.0Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M37.2 73.6L68.4 73.6L52.8 99.6Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"2\"/></svg>",
   "rep": "What does a net of three rectangles and two triangles fold up into?",
   "why": {
    "0": [
     "A cube is all squares."
    ],
    "1": [
     "A pyramid has only one base. This has two ends that match.",
     "mixed up prisms and pyramids"
    ]
   },
   "skill": "Matching a net",
   "id": "c3",
   "concept": "geometry.y5.shapes"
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
    "p3"
   ]
  },
  {
   "t": "Solids and nets",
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
