// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Counting Sides and Corners",
 "hosts": [
  "quillan",
  "toggle",
  "marguerite"
 ],
 "story": {},
 "examples": [
  {
   "t": "Named by their sides",
   "ask": "What is a shape with 5 straight sides called?",
   "steps": [
    "Shapes with straight sides are called polygons. Count the sides to find the name.",
    "3: triangle. 4: quadrilateral. 5: pentagon. 6: hexagon. 8: octagon.",
    "A regular one has all its sides the same length and all its angles the same.",
    "This one has 5 equal sides, so it is a regular pentagon."
   ],
   "say": "Five sides, five corners. They always match.",
   "fig": "<svg viewBox=\"0 0 130 128\" style=\"max-width:130px\" role=\"img\" aria-label=\"A regular pentagon\"><path d=\"M65.0 14.0L110.7 47.2L93.2 100.8L36.8 100.8L19.3 47.2Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>"
  },
  {
   "t": "Lines of symmetry",
   "ask": "How many ways can you fold a rectangle so the halves match?",
   "steps": [
    "Fold it top to bottom. The halves match.",
    "Fold it left to right. They match again.",
    "Fold it corner to corner. They don’t match.",
    "So a rectangle has 2 lines of symmetry. A circle has too many to count."
   ],
   "say": "Fold it. If it fits, it counts.",
   "fig": "<svg viewBox=\"0 0 130 120\" style=\"max-width:130px\" role=\"img\" aria-label=\"A rectangle with 2 fold lines\"><path d=\"M15.0 32.0L115.0 32.0L115.0 88.0L15.0 88.0Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M65 20L65 100\" stroke=\"#d9633b\" stroke-width=\"3\" stroke-dasharray=\"6 5\"/><path d=\"M5 60L125 60\" stroke=\"#d9633b\" stroke-width=\"3\" stroke-dasharray=\"6 5\"/></svg>"
  }
 ],
 "alt": {
  "t": "Another way: mark as you count",
  "ask": "How many sides does this have?",
  "steps": [
   "Put a dot on one side so you know where you started.",
   "Go round and count each side: 1, 2, 3, 4, 5, 6.",
   "Stop when you are back at the dot. 6 sides: a hexagon."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 130 128\" style=\"max-width:130px\" role=\"img\" aria-label=\"A hexagon\"><path d=\"M65.0 12.0L106.6 36.0L106.6 84.0L65.0 108.0L23.4 84.0L23.4 36.0Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>"
 },
 "practice": [
  {
   "k": "num",
   "text": "How many sides does this have?",
   "ans": 4,
   "hint": "Count along the edges.",
   "sol": [
    "It has 4 sides."
   ],
   "fig": "<svg viewBox=\"0 0 130 128\" style=\"max-width:130px\" role=\"img\" aria-label=\"A square\"><path d=\"M23.0 18.0L107.0 18.0L107.0 102.0L23.0 102.0Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
   "rep": "How many sides does a square have?",
   "id": "u1",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "Which one is round?",
   "opts": [
    "a circle",
    "a square",
    "a triangle"
   ],
   "ans": 0,
   "hint": "It has no corners.",
   "sol": [
    "A circle has no corners."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "id": "u2",
   "concept": null
  },
  {
   "k": "cmp",
   "hot": 1,
   "text": "Tap the hexagon.",
   "fig": "<svg viewBox=\"0 0 520 128\" style=\"max-width:520px\" role=\"group\" aria-label=\"Four shapes, A to D\"><g data-c=\"0\" role=\"button\" tabindex=\"0\" aria-label=\"shape A\"><rect x=\"3\" y=\"2\" width=\"124\" height=\"116\" fill=\"transparent\"/><path d=\"M65.0 20.0L108.3 95.0L21.7 95.0Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path class=\"hit\" d=\"M65.0 20.0L108.3 95.0L21.7 95.0Z\"/></g><g data-c=\"1\" role=\"button\" tabindex=\"0\" aria-label=\"shape B\"><rect x=\"133\" y=\"2\" width=\"124\" height=\"116\" fill=\"transparent\"/><path d=\"M195.0 12.0L236.6 36.0L236.6 84.0L195.0 108.0L153.4 84.0L153.4 36.0Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path class=\"hit\" d=\"M195.0 12.0L236.6 36.0L236.6 84.0L195.0 108.0L153.4 84.0L153.4 36.0Z\"/></g><g data-c=\"2\" role=\"button\" tabindex=\"0\" aria-label=\"shape C\"><rect x=\"263\" y=\"2\" width=\"124\" height=\"116\" fill=\"transparent\"/><path d=\"M325.0 14.0L370.7 47.2L353.2 100.8L296.8 100.8L279.3 47.2Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path class=\"hit\" d=\"M325.0 14.0L370.7 47.2L353.2 100.8L296.8 100.8L279.3 47.2Z\"/></g><g data-c=\"3\" role=\"button\" tabindex=\"0\" aria-label=\"shape D\"><rect x=\"393\" y=\"2\" width=\"124\" height=\"116\" fill=\"transparent\"/><path d=\"M413.0 18.0L497.0 18.0L497.0 102.0L413.0 102.0Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path class=\"hit\" d=\"M413.0 18.0L497.0 18.0L497.0 102.0L413.0 102.0Z\"/></g></svg>",
   "names": [
    "triangle",
    "hexagon",
    "pentagon",
    "square"
   ],
   "ans": 1,
   "hint": "It has 6 sides.",
   "sol": [
    "The hexagon has 6 sides."
   ],
   "no": "Not there. Have another look at the picture.",
   "rep": "Tap the hexagon (choices: triangle, hexagon, pentagon, square)",
   "why": {
    "2": [
     "That one has 5 sides.",
     "miscounted the sides"
    ],
    "3": "That one has 4 sides.",
    "0": "That one has 3 sides."
   },
   "id": "p1",
   "concept": "geometry.y4.shapes"
  },
  {
   "k": "num",
   "text": "How many corners does an octagon have?",
   "ans": 8,
   "hint": "It has 8 sides.",
   "sol": [
    "8 sides and 8 corners."
   ],
   "fig": "<svg viewBox=\"0 0 130 128\" style=\"max-width:130px\" role=\"img\" aria-label=\"An octagon\"><path d=\"M109.3 78.4L83.4 104.3L46.6 104.3L20.7 78.4L20.7 41.6L46.6 15.7L83.4 15.7L109.3 41.6Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
   "id": "p2",
   "concept": "geometry.y4.shapes"
  },
  {
   "k": "cmp",
   "text": "Is this a regular shape?",
   "opts": [
    "yes",
    "no"
   ],
   "ans": 1,
   "hint": "Look at the lengths of the sides.",
   "sol": [
    "The sides are different lengths, so it is irregular."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 130 128\" style=\"max-width:130px\" role=\"img\" aria-label=\"A shape with 5 sides of different lengths\"><path d=\"M20.0 40.0L110.0 18.0L110.0 60.0L75.0 105.0L35.0 90.0Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
   "rep": "A shape has 5 sides of different lengths. Is it regular?",
   "why": {
    "0": [
     "Are all the sides the same length?",
     "thought every straight-sided shape is regular"
    ]
   },
   "id": "p3",
   "concept": "geometry.y4.shapes"
  },
  {
   "k": "num",
   "text": "How many lines of symmetry does a square have?",
   "ans": 4,
   "hint": "Try corner to corner as well.",
   "sol": [
    "Top to bottom, left to right, and both corners: 4."
   ],
   "fig": "<svg viewBox=\"0 0 130 128\" style=\"max-width:130px\" role=\"img\" aria-label=\"A square\"><path d=\"M23.0 18.0L107.0 18.0L107.0 102.0L23.0 102.0Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
   "why": {
    "2": [
     "Try folding corner to corner too.",
     "missed some fold lines"
    ]
   },
   "id": "p4",
   "concept": "geometry.y4.shapes"
  },
  {
   "k": "num",
   "text": "This triangle has 3 equal sides. How many lines of symmetry?",
   "ans": 3,
   "hint": "Fold from each corner.",
   "sol": [
    "One from each corner: 3."
   ],
   "fig": "<svg viewBox=\"0 0 130 128\" style=\"max-width:130px\" role=\"img\" aria-label=\"A triangle with 3 equal sides\"><path d=\"M65.0 20.0L108.3 95.0L21.7 95.0Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
   "rep": "How many lines of symmetry does a triangle with 3 equal sides have?",
   "why": {
    "1": [
     "Turn it and try the other corners.",
     "missed some fold lines"
    ]
   },
   "id": "p5",
   "concept": "geometry.y4.shapes"
  },
  {
   "k": "cmp",
   "text": "You look straight down on this box. What shape do you see?",
   "opts": [
    "a triangle",
    "a cube",
    "a rectangle"
   ],
   "ans": 2,
   "hint": "You only see the top.",
   "sol": [
    "The top of the box is a rectangle."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 224 130\" style=\"max-width:224px\" role=\"img\" aria-label=\"A solid like a brick\"><path d=\"M20 50h120v65H20z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M20 50l40 -30h120l-40 30z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M140 50l40 -30v65l-40 30z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
   "rep": "You look straight down on a box. What shape do you see?",
   "why": {
    "0": [
     "The top has 4 sides."
    ],
    "1": [
     "A cube is solid. You see one flat face.",
     "named the solid, not the face"
    ]
   },
   "id": "p6",
   "concept": "geometry.y4.shapes"
  }
 ],
 "check": [
  {
   "k": "cmp",
   "hot": 1,
   "text": "Tap the pentagon.",
   "fig": "<svg viewBox=\"0 0 390 128\" style=\"max-width:390px\" role=\"group\" aria-label=\"Three shapes, A to C\"><g data-c=\"0\" role=\"button\" tabindex=\"0\" aria-label=\"shape A\"><rect x=\"3\" y=\"2\" width=\"124\" height=\"116\" fill=\"transparent\"/><path d=\"M109.3 78.4L83.4 104.3L46.6 104.3L20.7 78.4L20.7 41.6L46.6 15.7L83.4 15.7L109.3 41.6Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path class=\"hit\" d=\"M109.3 78.4L83.4 104.3L46.6 104.3L20.7 78.4L20.7 41.6L46.6 15.7L83.4 15.7L109.3 41.6Z\"/></g><g data-c=\"1\" role=\"button\" tabindex=\"0\" aria-label=\"shape B\"><rect x=\"133\" y=\"2\" width=\"124\" height=\"116\" fill=\"transparent\"/><path d=\"M195.0 14.0L240.7 47.2L223.2 100.8L166.8 100.8L149.3 47.2Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path class=\"hit\" d=\"M195.0 14.0L240.7 47.2L223.2 100.8L166.8 100.8L149.3 47.2Z\"/></g><g data-c=\"2\" role=\"button\" tabindex=\"0\" aria-label=\"shape C\"><rect x=\"263\" y=\"2\" width=\"124\" height=\"116\" fill=\"transparent\"/><path d=\"M325.0 12.0L366.6 36.0L366.6 84.0L325.0 108.0L283.4 84.0L283.4 36.0Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path class=\"hit\" d=\"M325.0 12.0L366.6 36.0L366.6 84.0L325.0 108.0L283.4 84.0L283.4 36.0Z\"/></g></svg>",
   "names": [
    "octagon",
    "pentagon",
    "hexagon"
   ],
   "ans": 1,
   "hint": "",
   "sol": [
    "The pentagon has 5 sides."
   ],
   "no": "Not there. Have another look at the picture.",
   "rep": "Tap the pentagon (choices: octagon, pentagon, hexagon)",
   "why": {
    "2": [
     "That one has 6 sides.",
     "miscounted the sides"
    ],
    "0": [
     "That one has 8 sides.",
     "miscounted the sides"
    ]
   },
   "skill": "Naming shapes",
   "id": "c1",
   "concept": "geometry.y4.shapes"
  },
  {
   "k": "num",
   "text": "How many lines of symmetry does this triangle have?",
   "ans": 1,
   "hint": "",
   "sol": [
    "It is taller than it is wide, so only one fold works: down the middle."
   ],
   "fig": "<svg viewBox=\"0 0 130 128\" style=\"max-width:130px\" role=\"img\" aria-label=\"A tall triangle with 2 equal sides\"><path d=\"M65.0 12.0L97.0 108.0L33.0 108.0Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
   "rep": "How many lines of symmetry does a tall triangle with 2 equal sides have?",
   "why": {
    "3": [
     "The sides aren’t all equal.",
     "counted fold lines that do not match"
    ]
   },
   "skill": "Finding lines of symmetry",
   "id": "c2",
   "concept": "geometry.y4.shapes"
  },
  {
   "k": "cmp",
   "text": "What makes a shape regular?",
   "opts": [
    "all sides and angles are equal",
    "it has 4 sides",
    "it has a line of symmetry"
   ],
   "ans": 0,
   "hint": "",
   "sol": [
    "All the sides are the same length, and all the angles are the same size."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "1": [
     "A regular shape can have 3, 5 or more sides."
    ],
    "2": [
     "A rectangle has two, but its sides aren’t all equal.",
     "mixed up regular and symmetrical"
    ]
   },
   "skill": "Knowing regular shapes",
   "id": "c3",
   "concept": "geometry.y4.shapes"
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
   "t": "Names and sides",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Fold lines and solids",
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
