// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Triangles Have Two Names",
 "hosts": [
  "quillan",
  "toggle",
  "dot"
 ],
 "story": {},
 "examples": [
  {
   "t": "Name it by its sides",
   "ask": "What do you call a triangle with sides 5 cm, 5 cm and 8 cm?",
   "steps": [
    "All three sides equal: equilateral. Its angles are all 60°.",
    "At least two sides equal: isosceles. The two angles at the bottom of the equal sides match as well.",
    "No sides equal: scalene.",
    "Two of these sides are 5 cm, so it is isosceles."
   ],
   "say": "Isosceles is the hardest one to spell. I’ve given up.",
   "fig": "<svg viewBox=\"0 0 340 230\" style=\"max-width:340px\" role=\"img\" aria-label=\"A triangle with sides 5, 5 and 8 cm\"><path d=\"M170.0 30.0L50.0 190.0L290.0 190.0Z\" fill=\"#b8cad2\" stroke=\"#14283c\" stroke-width=\"4\" stroke-linejoin=\"round\"/><text x=\"170\" y=\"215\" font-size=\"18\" text-anchor=\"middle\" >8 cm</text><text x=\"261.07\" y=\"109.69\" font-size=\"18\" text-anchor=\"middle\" >5 cm</text><text x=\"78.9304\" y=\"109.69\" font-size=\"18\" text-anchor=\"middle\" >5 cm</text></svg>"
  },
  {
   "t": "Name it by its biggest angle",
   "ask": "What do you call a triangle with angles 30°, 40° and 110°?",
   "steps": [
    "Look at the biggest angle.",
    "Exactly 90°: a right-angled triangle. Bigger than 90°: obtuse. If all three are less than 90°: acute.",
    "110° is bigger than 90°, so this one is obtuse.",
    "A triangle’s angles always add up to 180°: 30 + 40 + 110 = 180."
   ],
   "say": "Check the biggest corner first. It’s the bossy one."
  }
 ],
 "alt": {
  "t": "Another way: fold it",
  "ask": "How can you tell without measuring?",
  "steps": [
   "Fold a paper triangle down the middle. If two sides land on each other, it is isosceles.",
   "If that works from all three corners, it is equilateral.",
   "For the angles, hold the corner of a book against the biggest corner. If it fits exactly, the triangle is right-angled. If the triangle opens wider, it is obtuse. If it is narrower, it is acute."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 130 128\" style=\"max-width:130px\" role=\"img\" aria-label=\"An isosceles triangle\"><path d=\"M65.0 15.0L95.0 105.0L35.0 105.0Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>"
 },
 "practice": [
  {
   "k": "num",
   "text": "How many corners does a triangle have?",
   "ans": 3,
   "hint": "Count the points.",
   "sol": [
    "A triangle has 3 corners."
   ],
   "fig": "<svg viewBox=\"0 0 130 128\" style=\"max-width:130px\" role=\"img\" aria-label=\"A triangle\"><path d=\"M65.0 18.0L110.0 98.0L20.0 98.0Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>",
   "id": "u1",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "Two sticks are the same length and one is shorter. How many are equal?",
   "opts": [
    "3",
    "2",
    "0"
   ],
   "ans": 1,
   "hint": "Which ones match?",
   "sol": [
    "2 of the sticks match."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 200 86\" style=\"max-width:200px\" role=\"img\" aria-label=\"Two long sticks and a short one\"><path d=\"M12 16H180M12 43H180\" stroke=\"#1f8a8a\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M12 70H110\" stroke=\"#d9633b\" stroke-width=\"9\" stroke-linecap=\"round\"/></svg>",
   "id": "u2",
   "concept": null
  },
  {
   "k": "cmp",
   "hot": 1,
   "text": "Tap the isosceles triangle.",
   "fig": "<svg viewBox=\"0 0 390 128\" style=\"max-width:390px\" role=\"group\" aria-label=\"Three triangles, A to C\"><g data-c=\"0\" role=\"button\" tabindex=\"0\" aria-label=\"shape A\"><rect x=\"3\" y=\"2\" width=\"124\" height=\"116\" fill=\"transparent\"/><path d=\"M30.0 30.0L115.0 80.0L15.0 102.0Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path class=\"hit\" d=\"M30.0 30.0L115.0 80.0L15.0 102.0Z\"/></g><g data-c=\"1\" role=\"button\" tabindex=\"0\" aria-label=\"shape B\"><rect x=\"133\" y=\"2\" width=\"124\" height=\"116\" fill=\"transparent\"/><path d=\"M195.0 15.0L225.0 105.0L165.0 105.0Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path class=\"hit\" d=\"M195.0 15.0L225.0 105.0L165.0 105.0Z\"/></g><g data-c=\"2\" role=\"button\" tabindex=\"0\" aria-label=\"shape C\"><rect x=\"263\" y=\"2\" width=\"124\" height=\"116\" fill=\"transparent\"/><path d=\"M325.0 17.0L372.6 99.5L277.4 99.5Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path class=\"hit\" d=\"M325.0 17.0L372.6 99.5L277.4 99.5Z\"/></g></svg>",
   "names": [
    "scalene",
    "isosceles",
    "equilateral"
   ],
   "ans": 1,
   "hint": "Look for exactly two sides that match.",
   "sol": [
    "Its two long sides are the same length, so it is isosceles."
   ],
   "no": "Not there. Have another look at the picture.",
   "rep": "Tap the isosceles triangle (choices: scalene, isosceles, equilateral)",
   "why": {
    "2": [
     "All three of its sides match. Look for one with just two.",
     "mixed up isosceles and equilateral"
    ],
    "0": [
     "None of its sides match.",
     "mixed up isosceles and scalene"
    ]
   },
   "id": "p1",
   "concept": "geometry.triangles"
  },
  {
   "k": "cmp",
   "text": "A triangle’s sides are 6 cm, 7 cm and 9 cm. What kind is it?",
   "opts": [
    "isosceles",
    "equilateral",
    "scalene"
   ],
   "ans": 2,
   "hint": "Are any of the sides equal?",
   "sol": [
    "No two sides are equal, so it is scalene."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "Isosceles needs two sides the same.",
     "mixed up isosceles and scalene"
    ],
    "1": [
     "Equilateral needs all three sides the same."
    ]
   },
   "id": "p2",
   "concept": "geometry.triangles"
  },
  {
   "k": "num",
   "text": "Every angle in an equilateral triangle is the same. How big is each one?",
   "ans": 60,
   "hint": "The three angles add up to 180°. Share it equally.",
   "sol": [
    "180 ÷ 3 = 60, so each angle is 60°."
   ],
   "unit": "°",
   "why": {
    "180": [
     "That is all three together.",
     "stopped one step early"
    ],
    "90": "Three of those would make 270°. They have to add up to 180°."
   },
   "id": "p3",
   "concept": "geometry.triangles"
  },
  {
   "k": "cmp",
   "hot": 1,
   "text": "Tap the obtuse triangle.",
   "fig": "<svg viewBox=\"0 0 390 128\" style=\"max-width:390px\" role=\"group\" aria-label=\"Three triangles, A to C\"><g data-c=\"0\" role=\"button\" tabindex=\"0\" aria-label=\"shape A\"><rect x=\"3\" y=\"2\" width=\"124\" height=\"116\" fill=\"transparent\"/><path d=\"M25.0 20.0L25.0 100.0L110.0 100.0Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path class=\"hit\" d=\"M25.0 20.0L25.0 100.0L110.0 100.0Z\"/></g><g data-c=\"1\" role=\"button\" tabindex=\"0\" aria-label=\"shape B\"><rect x=\"133\" y=\"2\" width=\"124\" height=\"116\" fill=\"transparent\"/><path d=\"M190.0 18.0L237.0 98.0L153.0 90.0Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path class=\"hit\" d=\"M190.0 18.0L237.0 98.0L153.0 90.0Z\"/></g><g data-c=\"2\" role=\"button\" tabindex=\"0\" aria-label=\"shape C\"><rect x=\"263\" y=\"2\" width=\"124\" height=\"116\" fill=\"transparent\"/><path d=\"M275.0 95.0L320.0 95.0L375.0 30.0Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path class=\"hit\" d=\"M275.0 95.0L320.0 95.0L375.0 30.0Z\"/></g></svg>",
   "names": [
    "right-angled",
    "acute",
    "obtuse"
   ],
   "ans": 2,
   "hint": "Look for a corner that opens wider than a square corner.",
   "sol": [
    "One of its angles is wider than 90°, so it is obtuse."
   ],
   "no": "Not there. Have another look at the picture.",
   "rep": "Tap the obtuse triangle (choices: right-angled, acute, obtuse)",
   "why": {
    "1": [
     "All of its angles are less than 90°.",
     "mixed up acute and obtuse"
    ],
    "0": "Its biggest angle is exactly 90°."
   },
   "id": "p4",
   "concept": "geometry.triangles"
  },
  {
   "k": "num",
   "text": "This triangle is isosceles. How big is each angle at the bottom?",
   "ans": 70,
   "hint": "The two bottom angles match. What is left after you take 40 from 180?",
   "sol": [
    "The two bottom angles share 180 − 40 = 140.",
    "They are equal, so each one is 140 ÷ 2 = 70°."
   ],
   "fig": "<svg viewBox=\"0 0 340 230\" style=\"max-width:340px\" role=\"img\" aria-label=\"An isosceles triangle with a top angle of 40°\"><path d=\"M170.0 25.0L104.0 206.0L236.0 206.0Z\" fill=\"#b8cad2\" stroke=\"#14283c\" stroke-width=\"4\" stroke-linejoin=\"round\"/><text x=\"170\" y=\"91.743\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\">40°</text><text x=\"137.952\" y=\"185.067\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\">?</text><text x=\"202.048\" y=\"185.067\" font-size=\"18\" text-anchor=\"middle\" font-weight=\"700\">?</text></svg>",
   "unit": "°",
   "rep": "An isosceles triangle has a top angle of 40°. How big is each bottom angle?",
   "why": {
    "140": [
     "That is both of them together. Share it between the two.",
     "stopped one step early"
    ],
    "40": "The two bottom angles match each other, not the top one."
   },
   "id": "p5",
   "concept": "geometry.triangles"
  },
  {
   "k": "cmp",
   "text": "A triangle has angles of 45°, 45° and 90°. Which two names fit?",
   "opts": [
    "right-angled and scalene",
    "right-angled and isosceles",
    "acute and isosceles"
   ],
   "ans": 1,
   "hint": "Name it by its biggest angle. Then ask whether any angles match.",
   "sol": [
    "The biggest angle is 90°, so it is right-angled.",
    "Two angles match, so two sides match. It is isosceles too."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "Two of its angles match, so two of its sides match too.",
     "missed that equal angles mean equal sides"
    ],
    "2": [
     "One angle is exactly 90°, so it isn’t acute.",
     "mixed up acute and right-angled"
    ]
   },
   "id": "p6",
   "concept": "geometry.triangles"
  }
 ],
 "check": [
  {
   "k": "cmp",
   "text": "A triangle’s sides are 4 cm, 9 cm and 9 cm. What kind is it?",
   "opts": [
    "isosceles",
    "scalene",
    "equilateral"
   ],
   "ans": 0,
   "hint": "",
   "sol": [
    "Two sides are 9 cm, so it is isosceles."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "1": [
     "Two of the sides match.",
     "mixed up isosceles and scalene"
    ],
    "2": [
     "Only two sides match, not all three.",
     "mixed up isosceles and equilateral"
    ]
   },
   "skill": "Naming a triangle by its sides",
   "id": "c1",
   "concept": "geometry.triangles"
  },
  {
   "k": "cmp",
   "text": "A triangle’s angles are 50°, 60° and 70°. What kind is it?",
   "opts": [
    "obtuse",
    "acute",
    "right-angled"
   ],
   "ans": 1,
   "hint": "",
   "sol": [
    "All three angles are less than 90°, so it is acute."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "Obtuse needs an angle bigger than 90°.",
     "mixed up acute and obtuse"
    ],
    "2": [
     "That needs an angle of exactly 90°."
    ]
   },
   "skill": "Naming a triangle by its angles",
   "id": "c2",
   "concept": "geometry.triangles"
  },
  {
   "k": "num",
   "text": "An isosceles triangle has two angles of 50° at the bottom. How big is the top angle?",
   "ans": 80,
   "hint": "",
   "sol": [
    "50 + 50 = 100, and 180 − 100 = 80. The top angle is 80°."
   ],
   "unit": "°",
   "why": {
    "50": [
     "Only the two bottom angles match.",
     "thought all three angles match"
    ],
    "130": [
     "There are two angles of 50°, so take them both away.",
     "took away only one of the two angles"
    ]
   },
   "skill": "Angles in an isosceles triangle",
   "id": "c3",
   "concept": "geometry.triangles"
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
   "t": "Sides",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Angles",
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
