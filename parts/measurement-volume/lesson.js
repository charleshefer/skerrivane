// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "How Many Boxes Fit?",
 "hosts": [
  "sprocket",
  "fennimore",
  "dot"
 ],
 "story": {},
 "examples": [
  {
   "t": "Count one layer, then the layers",
   "ask": "How many cubes are in this block?",
   "steps": [
    "Look at one layer. It has 2 rows of 4 cubes: 2 × 4 = 8.",
    "There are 3 layers: 3 × 8 = 24 cubes.",
    "If each cube is 1 cm on every side, that is 24 cubic centimetres, written 24 cm³.",
    "You can’t see all the cubes. The hidden ones still count."
   ],
   "say": "The ones at the back are always the ones that fall on you.",
   "fig": "<svg viewBox=\"0 0 211.6 182.8\" style=\"max-width:211.6px\" role=\"img\" aria-label=\"A block of cubes, 4 long, 2 deep and 3 high\"><path d=\"M14.0 150.8L158.0 150.8L158.0 42.8L14.0 42.8Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M14.0 42.8L158.0 42.8L197.6 14.0L53.6 14.0Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M158.0 150.8L197.6 122.0L197.6 14.0L158.0 42.8Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M50.0 150.8L50.0 42.8M50.0 42.8L89.6 14.0M86.0 150.8L86.0 42.8M86.0 42.8L125.6 14.0M122.0 150.8L122.0 42.8M122.0 42.8L161.6 14.0M14.0 114.8L158.0 114.8M158.0 114.8L197.6 86.0M14.0 78.8L158.0 78.8M158.0 78.8L197.6 50.0M33.8 28.4L177.8 28.4M177.8 136.4L177.8 28.4\" stroke=\"#14283c\" stroke-width=\"1.5\" fill=\"none\"/></svg>"
  },
  {
   "t": "Multiply all three sides",
   "ask": "What is the volume of a crate 5 m long, 2 m deep and 3 m high?",
   "steps": [
    "Length times depth gives one layer: 5 × 2 = 10.",
    "Times the height gives them all: 10 × 3 = 30 m³.",
    "You can multiply in any order. Pick the easy pair first."
   ],
   "say": "Three numbers, two sums, one crate.",
   "fig": "<svg viewBox=\"0 0 279.2 167.6\" style=\"max-width:279.2px\" role=\"img\" aria-label=\"A crate 5 m long, 2 m deep and 3 m high\"><path d=\"M14.0 135.6L174.0 135.6L174.0 39.6L14.0 39.6Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M14.0 39.6L174.0 39.6L209.2 14.0L49.2 14.0Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M174.0 135.6L209.2 110.0L209.2 14.0L174.0 39.6Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"94\" y=\"157.6\" font-size=\"17\" text-anchor=\"middle\" >5 m</text><text x=\"201.6\" y=\"138.8\" font-size=\"17\" text-anchor=\"start\" >2 m</text><text x=\"217.2\" y=\"68\" font-size=\"17\" text-anchor=\"start\" >3 m</text></svg>"
  }
 ],
 "alt": {
  "t": "Another way: slice it like a loaf",
  "ask": "How many cubes are in this block?",
  "steps": [
   "Forget the layers. Look at the front: 4 along and 2 up, so 8 cubes.",
   "The block is 3 slices deep, and every slice is the same as the front.",
   "3 × 8 = 24 cubes. You can slice it any way you like and the answer stays the same."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 231.4 161.2\" style=\"max-width:231.4px\" role=\"img\" aria-label=\"A block of cubes, 4 long, 3 deep and 2 high\"><path d=\"M14.0 129.2L158.0 129.2L158.0 57.2L14.0 57.2Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M14.0 57.2L158.0 57.2L217.4 14.0L73.4 14.0Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M158.0 129.2L217.4 86.0L217.4 14.0L158.0 57.2Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M50.0 129.2L50.0 57.2M50.0 57.2L109.4 14.0M86.0 129.2L86.0 57.2M86.0 57.2L145.4 14.0M122.0 129.2L122.0 57.2M122.0 57.2L181.4 14.0M14.0 93.2L158.0 93.2M158.0 93.2L217.4 50.0M33.8 42.8L177.8 42.8M177.8 114.8L177.8 42.8M53.6 28.4L197.6 28.4M197.6 100.4L197.6 28.4\" stroke=\"#14283c\" stroke-width=\"1.5\" fill=\"none\"/></svg>"
 },
 "practice": [
  {
   "k": "num",
   "text": "How many cubes are there?",
   "ans": 4,
   "hint": "Count them along the row.",
   "sol": [
    "There are 4 cubes in the row."
   ],
   "fig": "<svg viewBox=\"0 0 191.8 96.4\" style=\"max-width:191.8px\" role=\"img\" aria-label=\"A row of 4 cubes\"><path d=\"M14.0 64.4L158.0 64.4L158.0 28.4L14.0 28.4Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M14.0 28.4L158.0 28.4L177.8 14.0L33.8 14.0Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M158.0 64.4L177.8 50.0L177.8 14.0L158.0 28.4Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M50.0 64.4L50.0 28.4M50.0 28.4L69.8 14.0M86.0 64.4L86.0 28.4M86.0 28.4L105.8 14.0M122.0 64.4L122.0 28.4M122.0 28.4L141.8 14.0\" stroke=\"#14283c\" stroke-width=\"1.5\" fill=\"none\"/></svg>",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "One layer has 4 cubes. How many are in 2 layers?",
   "ans": 8,
   "hint": "Two lots of 4.",
   "sol": [
    "4 + 4 = 8 cubes."
   ],
   "fig": "<svg viewBox=\"0 0 139.6 146.8\" style=\"max-width:139.6px\" role=\"img\" aria-label=\"A block 2 cubes along each side\"><path d=\"M14.0 114.8L86.0 114.8L86.0 42.8L14.0 42.8Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M14.0 42.8L86.0 42.8L125.6 14.0L53.6 14.0Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M86.0 114.8L125.6 86.0L125.6 14.0L86.0 42.8Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M50.0 114.8L50.0 42.8M50.0 42.8L89.6 14.0M14.0 78.8L86.0 78.8M86.0 78.8L125.6 50.0M33.8 28.4L105.8 28.4M105.8 100.4L105.8 28.4\" stroke=\"#14283c\" stroke-width=\"1.5\" fill=\"none\"/></svg>",
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "How many cubes are in this block?",
   "ans": 30,
   "hint": "How many cubes are in one layer? How many layers?",
   "sol": [
    "One layer is 5 × 3 = 15 cubes. There are 2 layers: 2 × 15 = 30."
   ],
   "fig": "<svg viewBox=\"0 0 267.4 161.2\" style=\"max-width:267.4px\" role=\"img\" aria-label=\"A block of cubes, 5 long, 3 deep and 2 high\"><path d=\"M14.0 129.2L194.0 129.2L194.0 57.2L14.0 57.2Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M14.0 57.2L194.0 57.2L253.4 14.0L73.4 14.0Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M194.0 129.2L253.4 86.0L253.4 14.0L194.0 57.2Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M50.0 129.2L50.0 57.2M50.0 57.2L109.4 14.0M86.0 129.2L86.0 57.2M86.0 57.2L145.4 14.0M122.0 129.2L122.0 57.2M122.0 57.2L181.4 14.0M158.0 129.2L158.0 57.2M158.0 57.2L217.4 14.0M14.0 93.2L194.0 93.2M194.0 93.2L253.4 50.0M33.8 42.8L213.8 42.8M213.8 114.8L213.8 42.8M53.6 28.4L233.6 28.4M233.6 100.4L233.6 28.4\" stroke=\"#14283c\" stroke-width=\"1.5\" fill=\"none\"/></svg>",
   "rep": "A block of cubes is 5 long, 3 deep and 2 high. How many cubes?",
   "why": {
    "15": [
     "That is one layer. There are 2.",
     "counted only one layer"
    ],
    "10": [
     "That is just the front. It is 3 cubes deep.",
     "counted only the front cubes"
    ]
   },
   "id": "p1",
   "concept": "measurement.volume"
  },
  {
   "k": "num",
   "text": "How many cubes are in this block?",
   "ans": 27,
   "hint": "Each layer is a 3 by 3 square.",
   "sol": [
    "One layer is 3 × 3 = 9. There are 3 layers: 3 × 9 = 27."
   ],
   "fig": "<svg viewBox=\"0 0 195.4 197.2\" style=\"max-width:195.4px\" role=\"img\" aria-label=\"A block of cubes, 3 long, 3 deep and 3 high\"><path d=\"M14.0 165.2L122.0 165.2L122.0 57.2L14.0 57.2Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M14.0 57.2L122.0 57.2L181.4 14.0L73.4 14.0Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M122.0 165.2L181.4 122.0L181.4 14.0L122.0 57.2Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M50.0 165.2L50.0 57.2M50.0 57.2L109.4 14.0M86.0 165.2L86.0 57.2M86.0 57.2L145.4 14.0M14.0 129.2L122.0 129.2M122.0 129.2L181.4 86.0M14.0 93.2L122.0 93.2M122.0 93.2L181.4 50.0M33.8 42.8L141.8 42.8M141.8 150.8L141.8 42.8M53.6 28.4L161.6 28.4M161.6 136.4L161.6 28.4\" stroke=\"#14283c\" stroke-width=\"1.5\" fill=\"none\"/></svg>",
   "rep": "A block of cubes is 3 long, 3 deep and 3 high. How many cubes?",
   "why": {
    "9": [
     "That is one layer. There are 3.",
     "counted only one layer"
    ],
    "19": [
     "Those are the ones you can see. Some are hidden behind.",
     "counted only the cubes that show"
    ]
   },
   "id": "p2",
   "concept": "measurement.volume"
  },
  {
   "k": "num",
   "text": "What is the volume of this crate?",
   "ans": 120,
   "hint": "Multiply all three sides. 5 × 4 is an easy pair to start with.",
   "sol": [
    "5 × 4 = 20, and 20 × 6 = 120. The volume is 120 cm³."
   ],
   "fig": "<svg viewBox=\"0 0 297.2 217.6\" style=\"max-width:297.2px\" role=\"img\" aria-label=\"A crate 6 cm long, 4 cm deep and 5 cm high\"><path d=\"M14.0 185.6L170.0 185.6L170.0 55.6L14.0 55.6Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M14.0 55.6L170.0 55.6L227.2 14.0L71.2 14.0Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M170.0 185.6L227.2 144.0L227.2 14.0L170.0 55.6Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"92\" y=\"207.6\" font-size=\"17\" text-anchor=\"middle\" >6 cm</text><text x=\"208.6\" y=\"180.8\" font-size=\"17\" text-anchor=\"start\" >4 cm</text><text x=\"235.2\" y=\"85\" font-size=\"17\" text-anchor=\"start\" >5 cm</text></svg>",
   "unit": "cm³",
   "rep": "What is the volume of a crate 6 cm long, 4 cm deep and 5 cm high?",
   "why": {
    "15": [
     "Multiply the sides, don’t add them.",
     "added the sides instead of multiplying"
    ],
    "24": [
     "That is one layer. Now multiply by the height.",
     "stopped one step early"
    ]
   },
   "id": "p3",
   "concept": "measurement.volume"
  },
  {
   "k": "num",
   "text": "A cube has sides of 4 m. What is its volume?",
   "ans": 64,
   "hint": "Every side of a cube is the same length.",
   "sol": [
    "4 × 4 = 16, and 16 × 4 = 64. The volume is 64 m³."
   ],
   "unit": "m³",
   "why": {
    "12": [
     "Multiply 4 × 4 × 4, don’t add.",
     "added the sides instead of multiplying"
    ],
    "16": [
     "That is one layer. Multiply by 4 once more.",
     "stopped one step early"
    ]
   },
   "id": "p4",
   "concept": "measurement.volume"
  },
  {
   "k": "cmp",
   "text": "Which crate holds the most?",
   "opts": [
    "10 by 3 by 2",
    "4 by 4 by 4",
    "6 by 5 by 2"
   ],
   "ans": 1,
   "hint": "The longest one isn’t always the biggest.",
   "sol": [
    "4 × 4 × 4 = 64. The other two both hold 60."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "10 × 3 × 2 = 60. The cube is 4 × 4 × 4 = 64.",
     "compared lengths instead of volumes"
    ],
    "2": [
     "6 × 5 × 2 = 60. The cube is 4 × 4 × 4 = 64.",
     "compared lengths instead of volumes"
    ]
   },
   "id": "p5",
   "concept": "measurement.volume"
  },
  {
   "k": "cmp",
   "text": "Which unit would you use for the space inside a water tank?",
   "opts": [
    "m²",
    "m",
    "m³"
   ],
   "ans": 2,
   "hint": "You multiply three lengths. What does that do to the unit?",
   "sol": [
    "Volume counts cubes, so the unit is cubed: m³."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "m² measures a flat surface. A tank has space inside.",
     "mixed up area and volume units"
    ],
    "1": [
     "m measures a length.",
     "mixed up length and volume units"
    ]
   },
   "id": "p6",
   "concept": "measurement.volume"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "How many cubes are in this block?",
   "ans": 40,
   "hint": "",
   "sol": [
    "One layer is 5 × 2 = 10. There are 4 layers: 4 × 10 = 40."
   ],
   "fig": "<svg viewBox=\"0 0 223.2 199.6\" style=\"max-width:223.2px\" role=\"img\" aria-label=\"A block of cubes, 5 long, 2 deep and 4 high\"><path d=\"M14.0 167.6L174.0 167.6L174.0 39.6L14.0 39.6Z\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M14.0 39.6L174.0 39.6L209.2 14.0L49.2 14.0Z\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M174.0 167.6L209.2 142.0L209.2 14.0L174.0 39.6Z\" fill=\"#1f8a8a\" stroke=\"#14283c\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M46.0 167.6L46.0 39.6M46.0 39.6L81.2 14.0M78.0 167.6L78.0 39.6M78.0 39.6L113.2 14.0M110.0 167.6L110.0 39.6M110.0 39.6L145.2 14.0M142.0 167.6L142.0 39.6M142.0 39.6L177.2 14.0M14.0 135.6L174.0 135.6M174.0 135.6L209.2 110.0M14.0 103.6L174.0 103.6M174.0 103.6L209.2 78.0M14.0 71.6L174.0 71.6M174.0 71.6L209.2 46.0M31.6 26.8L191.6 26.8M191.6 154.8L191.6 26.8\" stroke=\"#14283c\" stroke-width=\"1.5\" fill=\"none\"/></svg>",
   "rep": "A block of cubes is 5 long, 2 deep and 4 high. How many cubes?",
   "why": {
    "20": [
     "That is just the front. It is 2 cubes deep.",
     "counted only the front cubes"
    ],
    "10": [
     "That is one layer. There are 4.",
     "counted only one layer"
    ]
   },
   "skill": "Counting cubes in layers",
   "id": "c1",
   "concept": "measurement.volume"
  },
  {
   "k": "num",
   "text": "What is the volume of a box 10 cm long, 7 cm deep and 3 cm high?",
   "ans": 210,
   "hint": "",
   "sol": [
    "7 × 3 = 21, and 21 × 10 = 210. The volume is 210 cm³."
   ],
   "unit": "cm³",
   "why": {
    "20": [
     "Multiply the sides, don’t add them.",
     "added the sides instead of multiplying"
    ],
    "70": [
     "That is one layer. Now multiply by the height.",
     "stopped one step early"
    ]
   },
   "skill": "Multiplying three sides",
   "id": "c2",
   "concept": "measurement.volume"
  },
  {
   "k": "num",
   "text": "Box A is 5 by 4 by 3 cm. Box B is 6 by 3 by 3 cm. How many cubic centimetres more does box A hold?",
   "ans": 6,
   "hint": "",
   "sol": [
    "Box A: 5 × 4 × 3 = 60. Box B: 6 × 3 × 3 = 54.",
    "60 − 54 = 6 cm³ more."
   ],
   "unit": "cm³",
   "skill": "Comparing volumes",
   "id": "c3",
   "concept": "measurement.volume"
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
   "t": "Layers",
   "steps": [
    "e0",
    "p1",
    "p2"
   ]
  },
  {
   "t": "Multiplying",
   "steps": [
    "e1",
    "p3",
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
