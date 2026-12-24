// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "The Map That Got Lost",
 "hosts": [
  "quillan",
  "toggle",
  "dot"
 ],
 "story": {},
 "examples": [
  {
   "t": "Letter for the row, number for the column",
   "ask": "Which square is the boat in?",
   "steps": [
    "Find the letter at the side: the boat is in row B.",
    "Find the number at the top: it is in column 2.",
    "So the boat is in B2."
   ],
   "say": "This is the bit of map I’m good at. The rest is mostly guessing.",
   "fig": "<svg viewBox=\"0 0 400 290\" style=\"max-width:400px\" role=\"img\" aria-label=\"A map with lettered rows and numbered columns\"><rect x=\"34\" y=\"34\" width=\"310\" height=\"248\" fill=\"#cfe3d2\"/><text x=\"16\" y=\"72\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">A</text><text x=\"16\" y=\"134\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">B</text><text x=\"16\" y=\"196\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">C</text><text x=\"16\" y=\"258\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">D</text><text x=\"65\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">1</text><text x=\"127\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">2</text><text x=\"189\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">3</text><text x=\"251\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">4</text><text x=\"313\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">5</text><path d=\"M34 34H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 96H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 158H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 220H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 282H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M96 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M158 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M220 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M282 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M344 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><g transform=\"translate(107.0 107.0) scale(1)\"><path d=\"M3 26h34l-6 11H9z\" fill=\"#a8622a\"/><path d=\"M19 3v21H6z\" fill=\"#fff\"/><path d=\"M22 8v16h11z\" fill=\"#d9633b\"/></g><g transform=\"translate(293.0 169.0) scale(1)\"><path d=\"M12 10C2 18 2 36 8 37H32C38 36 38 18 28 10z\" fill=\"#c9a36a\"/><path d=\"M11 5q9 6 18 0l-2 6H13z\" fill=\"#a8824c\"/></g><g transform=\"translate(169.0 231.0) scale(1)\"><path d=\"M12 8a8 6 0 0 1 16 0\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M9 9h22v5H9zM8 32h24v5H8z\" fill=\"#14283c\"/><path d=\"M11 14h18v18H11z\" fill=\"#f6b93b\"/></g><g transform=\"translate(231.0 45.0) scale(1)\"><path d=\"M4 20Q18 4 30 20Q18 36 4 20z\" fill=\"#1f8a8a\"/><path d=\"M28 20l10 -9v18z\" fill=\"#1f8a8a\"/><circle cx=\"12\" cy=\"18\" r=\"2.5\" fill=\"#fff\"/></g><path d=\"M378 96V46M369 58L378 42L387 58\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"378\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">N</text></svg>"
  },
  {
   "t": "Turns and scales",
   "ask": "I face north and turn 90° clockwise. Which way am I facing?",
   "steps": [
    "Clockwise is the way a clock’s hands go. A quarter turn is 90°.",
    "From north, a quarter turn clockwise points you east.",
    "The halfway points are 45° from their neighbours. NE is halfway between north and east.",
    "A scale changes map lengths to real ones. If 1 cm stands for 2 km, then 3 cm stands for 3 × 2 = 6 km."
   ],
   "say": "Never Eat Soggy Waffles. That’s north, east, south, west.",
   "fig": "<svg viewBox=\"0 0 220 220\" style=\"max-width:220px\" role=\"img\" aria-label=\"A compass\"><path d=\"M110 110L110.0 48.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"110\" y=\"33\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">N</text><path d=\"M110 110L143.9 76.1\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"169.397\" y=\"57.603\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">NE</text><path d=\"M110 110L172.0 110.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"194\" y=\"117\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">E</text><path d=\"M110 110L143.9 143.9\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"169.397\" y=\"176.397\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">SE</text><path d=\"M110 110L110.0 172.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"110\" y=\"201\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">S</text><path d=\"M110 110L76.1 143.9\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"50.603\" y=\"176.397\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">SW</text><path d=\"M110 110L48.0 110.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"26\" y=\"117\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">W</text><path d=\"M110 110L76.1 76.1\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"50.603\" y=\"57.603\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">NW</text><circle cx=\"110\" cy=\"110\" r=\"8\" fill=\"#f6b93b\"/></svg>"
  }
 ],
 "alt": {
  "t": "Another way: walk it",
  "ask": "Start at B2. Go 3 east and 1 south.",
  "steps": [
   "Put a finger on B2. Say each step aloud as you move: B3, B4, B5.",
   "East changes the number. South changes the letter.",
   "Now one step down: C5. If you remember which part changes, you don’t even need the map."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 400 290\" style=\"max-width:400px\" role=\"img\" aria-label=\"A map with lettered rows and numbered columns\"><rect x=\"34\" y=\"34\" width=\"310\" height=\"248\" fill=\"#cfe3d2\"/><text x=\"16\" y=\"72\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">A</text><text x=\"16\" y=\"134\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">B</text><text x=\"16\" y=\"196\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">C</text><text x=\"16\" y=\"258\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">D</text><text x=\"65\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">1</text><text x=\"127\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">2</text><text x=\"189\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">3</text><text x=\"251\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">4</text><text x=\"313\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">5</text><path d=\"M34 34H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 96H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 158H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 220H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 282H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M96 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M158 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M220 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M282 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M344 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><g transform=\"translate(107.0 107.0) scale(1)\"><path d=\"M3 26h34l-6 11H9z\" fill=\"#a8622a\"/><path d=\"M19 3v21H6z\" fill=\"#fff\"/><path d=\"M22 8v16h11z\" fill=\"#d9633b\"/></g><g transform=\"translate(293.0 169.0) scale(1)\"><path d=\"M12 10C2 18 2 36 8 37H32C38 36 38 18 28 10z\" fill=\"#c9a36a\"/><path d=\"M11 5q9 6 18 0l-2 6H13z\" fill=\"#a8824c\"/></g><path d=\"M378 96V46M369 58L378 42L387 58\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"378\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">N</text></svg>"
 },
 "practice": [
  {
   "k": "cmp",
   "text": "On a map, north is at the top. Which way is south?",
   "opts": [
    "down",
    "up",
    "left"
   ],
   "ans": 0,
   "hint": "South is the opposite of north.",
   "sol": [
    "South is the opposite of north, so it is down."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 220 220\" style=\"max-width:220px\" role=\"img\" aria-label=\"A compass\"><path d=\"M110 110L110.0 48.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"110\" y=\"33\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">N</text><path d=\"M110 110L172.0 110.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"194\" y=\"117\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">E</text><path d=\"M110 110L110.0 172.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"110\" y=\"201\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">S</text><path d=\"M110 110L48.0 110.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"26\" y=\"117\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">W</text><circle cx=\"110\" cy=\"110\" r=\"8\" fill=\"#f6b93b\"/></svg>",
   "id": "u1",
   "concept": null
  },
  {
   "k": "cmp",
   "hot": 1,
   "text": "Tap square A1.",
   "fig": "<svg viewBox=\"0 0 276 166\" style=\"max-width:276px\" role=\"group\" aria-label=\"A map with lettered rows and numbered columns\"><rect x=\"34\" y=\"34\" width=\"186\" height=\"124\" fill=\"#cfe3d2\"/><text x=\"16\" y=\"72\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">A</text><text x=\"16\" y=\"134\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">B</text><text x=\"65\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">1</text><text x=\"127\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">2</text><text x=\"189\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">3</text><path d=\"M34 34H220\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 96H220\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 158H220\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 34V158\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M96 34V158\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M158 34V158\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M220 34V158\" stroke=\"#14283c\" stroke-width=\"1.5\"/><g transform=\"translate(169.0 107.0) scale(1)\"><path d=\"M3 26h34l-6 11H9z\" fill=\"#a8622a\"/><path d=\"M19 3v21H6z\" fill=\"#fff\"/><path d=\"M22 8v16h11z\" fill=\"#d9633b\"/></g><path d=\"M254 96V46M245 58L254 42L263 58\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"254\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">N</text><g data-c=\"0\" role=\"button\" tabindex=\"0\" aria-label=\"A1\"><rect class=\"hit\" x=\"36\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"1\" role=\"button\" tabindex=\"0\" aria-label=\"A2\"><rect class=\"hit\" x=\"98\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"2\" role=\"button\" tabindex=\"0\" aria-label=\"A3\"><rect class=\"hit\" x=\"160\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"3\" role=\"button\" tabindex=\"0\" aria-label=\"B1\"><rect class=\"hit\" x=\"36\" y=\"98\" width=\"58\" height=\"58\"/></g><g data-c=\"4\" role=\"button\" tabindex=\"0\" aria-label=\"B2\"><rect class=\"hit\" x=\"98\" y=\"98\" width=\"58\" height=\"58\"/></g><g data-c=\"5\" role=\"button\" tabindex=\"0\" aria-label=\"B3\"><rect class=\"hit\" x=\"160\" y=\"98\" width=\"58\" height=\"58\"/></g></svg>",
   "names": [
    "A1",
    "A2",
    "A3",
    "B1",
    "B2",
    "B3"
   ],
   "ans": 0,
   "hint": "A is the top row. 1 is the first column.",
   "sol": [
    "Row A, column 1 is the top left square."
   ],
   "no": "Not there. Have another look at the picture.",
   "rep": "Tap square A1 on a map",
   "id": "u2",
   "concept": null
  },
  {
   "k": "cmp",
   "hot": 1,
   "text": "Tap square D3.",
   "fig": "<svg viewBox=\"0 0 400 290\" style=\"max-width:400px\" role=\"group\" aria-label=\"A map with lettered rows and numbered columns\"><rect x=\"34\" y=\"34\" width=\"310\" height=\"248\" fill=\"#cfe3d2\"/><text x=\"16\" y=\"72\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">A</text><text x=\"16\" y=\"134\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">B</text><text x=\"16\" y=\"196\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">C</text><text x=\"16\" y=\"258\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">D</text><text x=\"65\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">1</text><text x=\"127\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">2</text><text x=\"189\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">3</text><text x=\"251\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">4</text><text x=\"313\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">5</text><path d=\"M34 34H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 96H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 158H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 220H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 282H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M96 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M158 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M220 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M282 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M344 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><g transform=\"translate(107.0 107.0) scale(1)\"><path d=\"M3 26h34l-6 11H9z\" fill=\"#a8622a\"/><path d=\"M19 3v21H6z\" fill=\"#fff\"/><path d=\"M22 8v16h11z\" fill=\"#d9633b\"/></g><path d=\"M378 96V46M369 58L378 42L387 58\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"378\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">N</text><g data-c=\"0\" role=\"button\" tabindex=\"0\" aria-label=\"A1\"><rect class=\"hit\" x=\"36\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"1\" role=\"button\" tabindex=\"0\" aria-label=\"A2\"><rect class=\"hit\" x=\"98\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"2\" role=\"button\" tabindex=\"0\" aria-label=\"A3\"><rect class=\"hit\" x=\"160\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"3\" role=\"button\" tabindex=\"0\" aria-label=\"A4\"><rect class=\"hit\" x=\"222\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"4\" role=\"button\" tabindex=\"0\" aria-label=\"A5\"><rect class=\"hit\" x=\"284\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"5\" role=\"button\" tabindex=\"0\" aria-label=\"B1\"><rect class=\"hit\" x=\"36\" y=\"98\" width=\"58\" height=\"58\"/></g><g data-c=\"6\" role=\"button\" tabindex=\"0\" aria-label=\"B2\"><rect class=\"hit\" x=\"98\" y=\"98\" width=\"58\" height=\"58\"/></g><g data-c=\"7\" role=\"button\" tabindex=\"0\" aria-label=\"B3\"><rect class=\"hit\" x=\"160\" y=\"98\" width=\"58\" height=\"58\"/></g><g data-c=\"8\" role=\"button\" tabindex=\"0\" aria-label=\"B4\"><rect class=\"hit\" x=\"222\" y=\"98\" width=\"58\" height=\"58\"/></g><g data-c=\"9\" role=\"button\" tabindex=\"0\" aria-label=\"B5\"><rect class=\"hit\" x=\"284\" y=\"98\" width=\"58\" height=\"58\"/></g><g data-c=\"10\" role=\"button\" tabindex=\"0\" aria-label=\"C1\"><rect class=\"hit\" x=\"36\" y=\"160\" width=\"58\" height=\"58\"/></g><g data-c=\"11\" role=\"button\" tabindex=\"0\" aria-label=\"C2\"><rect class=\"hit\" x=\"98\" y=\"160\" width=\"58\" height=\"58\"/></g><g data-c=\"12\" role=\"button\" tabindex=\"0\" aria-label=\"C3\"><rect class=\"hit\" x=\"160\" y=\"160\" width=\"58\" height=\"58\"/></g><g data-c=\"13\" role=\"button\" tabindex=\"0\" aria-label=\"C4\"><rect class=\"hit\" x=\"222\" y=\"160\" width=\"58\" height=\"58\"/></g><g data-c=\"14\" role=\"button\" tabindex=\"0\" aria-label=\"C5\"><rect class=\"hit\" x=\"284\" y=\"160\" width=\"58\" height=\"58\"/></g><g data-c=\"15\" role=\"button\" tabindex=\"0\" aria-label=\"D1\"><rect class=\"hit\" x=\"36\" y=\"222\" width=\"58\" height=\"58\"/></g><g data-c=\"16\" role=\"button\" tabindex=\"0\" aria-label=\"D2\"><rect class=\"hit\" x=\"98\" y=\"222\" width=\"58\" height=\"58\"/></g><g data-c=\"17\" role=\"button\" tabindex=\"0\" aria-label=\"D3\"><rect class=\"hit\" x=\"160\" y=\"222\" width=\"58\" height=\"58\"/></g><g data-c=\"18\" role=\"button\" tabindex=\"0\" aria-label=\"D4\"><rect class=\"hit\" x=\"222\" y=\"222\" width=\"58\" height=\"58\"/></g><g data-c=\"19\" role=\"button\" tabindex=\"0\" aria-label=\"D5\"><rect class=\"hit\" x=\"284\" y=\"222\" width=\"58\" height=\"58\"/></g></svg>",
   "names": [
    "A1",
    "A2",
    "A3",
    "A4",
    "A5",
    "B1",
    "B2",
    "B3",
    "B4",
    "B5",
    "C1",
    "C2",
    "C3",
    "C4",
    "C5",
    "D1",
    "D2",
    "D3",
    "D4",
    "D5"
   ],
   "ans": 17,
   "hint": "D is the row. 3 is the column.",
   "sol": [
    "Go down to row D, then across to column 3."
   ],
   "no": "Not there. Have another look at the picture.",
   "rep": "Tap square D3 on a map",
   "why": {
    "13": [
     "The letter gives the row, and the number gives the column.",
     "swapped the row and the column"
    ]
   },
   "id": "p1",
   "concept": "geometry.maps"
  },
  {
   "k": "cmp",
   "text": "What is in square A4?",
   "opts": [
    "the boat",
    "the lamp",
    "the fish",
    "the sack"
   ],
   "ans": 2,
   "hint": "Go to row A, along the top.",
   "sol": [
    "Row A is the top row. Column 4 holds the fish."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 400 290\" style=\"max-width:400px\" role=\"img\" aria-label=\"A map with lettered rows and numbered columns\"><rect x=\"34\" y=\"34\" width=\"310\" height=\"248\" fill=\"#cfe3d2\"/><text x=\"16\" y=\"72\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">A</text><text x=\"16\" y=\"134\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">B</text><text x=\"16\" y=\"196\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">C</text><text x=\"16\" y=\"258\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">D</text><text x=\"65\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">1</text><text x=\"127\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">2</text><text x=\"189\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">3</text><text x=\"251\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">4</text><text x=\"313\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">5</text><path d=\"M34 34H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 96H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 158H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 220H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 282H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M96 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M158 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M220 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M282 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M344 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><g transform=\"translate(107.0 107.0) scale(1)\"><path d=\"M3 26h34l-6 11H9z\" fill=\"#a8622a\"/><path d=\"M19 3v21H6z\" fill=\"#fff\"/><path d=\"M22 8v16h11z\" fill=\"#d9633b\"/></g><g transform=\"translate(293.0 169.0) scale(1)\"><path d=\"M12 10C2 18 2 36 8 37H32C38 36 38 18 28 10z\" fill=\"#c9a36a\"/><path d=\"M11 5q9 6 18 0l-2 6H13z\" fill=\"#a8824c\"/></g><g transform=\"translate(169.0 231.0) scale(1)\"><path d=\"M12 8a8 6 0 0 1 16 0\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"3\"/><path d=\"M9 9h22v5H9zM8 32h24v5H8z\" fill=\"#14283c\"/><path d=\"M11 14h18v18H11z\" fill=\"#f6b93b\"/></g><g transform=\"translate(231.0 45.0) scale(1)\"><path d=\"M4 20Q18 4 30 20Q18 36 4 20z\" fill=\"#1f8a8a\"/><path d=\"M28 20l10 -9v18z\" fill=\"#1f8a8a\"/><circle cx=\"12\" cy=\"18\" r=\"2.5\" fill=\"#fff\"/></g><path d=\"M378 96V46M369 58L378 42L387 58\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"378\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">N</text></svg>",
   "rep": "What is in square A4 on the map?",
   "why": {
    "0": [
     "The boat is in B2."
    ],
    "1": [
     "The lamp is in D3."
    ],
    "3": [
     "The sack is in C5."
    ]
   },
   "id": "p2",
   "concept": "geometry.maps"
  },
  {
   "k": "cmp",
   "hot": 1,
   "text": "Start at the boat in B2. Go 3 squares east, then 1 square south. Tap where you end up.",
   "fig": "<svg viewBox=\"0 0 400 290\" style=\"max-width:400px\" role=\"group\" aria-label=\"A map with lettered rows and numbered columns\"><rect x=\"34\" y=\"34\" width=\"310\" height=\"248\" fill=\"#cfe3d2\"/><text x=\"16\" y=\"72\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">A</text><text x=\"16\" y=\"134\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">B</text><text x=\"16\" y=\"196\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">C</text><text x=\"16\" y=\"258\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">D</text><text x=\"65\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">1</text><text x=\"127\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">2</text><text x=\"189\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">3</text><text x=\"251\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">4</text><text x=\"313\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">5</text><path d=\"M34 34H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 96H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 158H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 220H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 282H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M96 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M158 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M220 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M282 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M344 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><g transform=\"translate(107.0 107.0) scale(1)\"><path d=\"M3 26h34l-6 11H9z\" fill=\"#a8622a\"/><path d=\"M19 3v21H6z\" fill=\"#fff\"/><path d=\"M22 8v16h11z\" fill=\"#d9633b\"/></g><path d=\"M378 96V46M369 58L378 42L387 58\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"378\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">N</text><g data-c=\"0\" role=\"button\" tabindex=\"0\" aria-label=\"A1\"><rect class=\"hit\" x=\"36\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"1\" role=\"button\" tabindex=\"0\" aria-label=\"A2\"><rect class=\"hit\" x=\"98\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"2\" role=\"button\" tabindex=\"0\" aria-label=\"A3\"><rect class=\"hit\" x=\"160\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"3\" role=\"button\" tabindex=\"0\" aria-label=\"A4\"><rect class=\"hit\" x=\"222\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"4\" role=\"button\" tabindex=\"0\" aria-label=\"A5\"><rect class=\"hit\" x=\"284\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"5\" role=\"button\" tabindex=\"0\" aria-label=\"B1\"><rect class=\"hit\" x=\"36\" y=\"98\" width=\"58\" height=\"58\"/></g><g data-c=\"6\" role=\"button\" tabindex=\"0\" aria-label=\"B2\"><rect class=\"hit\" x=\"98\" y=\"98\" width=\"58\" height=\"58\"/></g><g data-c=\"7\" role=\"button\" tabindex=\"0\" aria-label=\"B3\"><rect class=\"hit\" x=\"160\" y=\"98\" width=\"58\" height=\"58\"/></g><g data-c=\"8\" role=\"button\" tabindex=\"0\" aria-label=\"B4\"><rect class=\"hit\" x=\"222\" y=\"98\" width=\"58\" height=\"58\"/></g><g data-c=\"9\" role=\"button\" tabindex=\"0\" aria-label=\"B5\"><rect class=\"hit\" x=\"284\" y=\"98\" width=\"58\" height=\"58\"/></g><g data-c=\"10\" role=\"button\" tabindex=\"0\" aria-label=\"C1\"><rect class=\"hit\" x=\"36\" y=\"160\" width=\"58\" height=\"58\"/></g><g data-c=\"11\" role=\"button\" tabindex=\"0\" aria-label=\"C2\"><rect class=\"hit\" x=\"98\" y=\"160\" width=\"58\" height=\"58\"/></g><g data-c=\"12\" role=\"button\" tabindex=\"0\" aria-label=\"C3\"><rect class=\"hit\" x=\"160\" y=\"160\" width=\"58\" height=\"58\"/></g><g data-c=\"13\" role=\"button\" tabindex=\"0\" aria-label=\"C4\"><rect class=\"hit\" x=\"222\" y=\"160\" width=\"58\" height=\"58\"/></g><g data-c=\"14\" role=\"button\" tabindex=\"0\" aria-label=\"C5\"><rect class=\"hit\" x=\"284\" y=\"160\" width=\"58\" height=\"58\"/></g><g data-c=\"15\" role=\"button\" tabindex=\"0\" aria-label=\"D1\"><rect class=\"hit\" x=\"36\" y=\"222\" width=\"58\" height=\"58\"/></g><g data-c=\"16\" role=\"button\" tabindex=\"0\" aria-label=\"D2\"><rect class=\"hit\" x=\"98\" y=\"222\" width=\"58\" height=\"58\"/></g><g data-c=\"17\" role=\"button\" tabindex=\"0\" aria-label=\"D3\"><rect class=\"hit\" x=\"160\" y=\"222\" width=\"58\" height=\"58\"/></g><g data-c=\"18\" role=\"button\" tabindex=\"0\" aria-label=\"D4\"><rect class=\"hit\" x=\"222\" y=\"222\" width=\"58\" height=\"58\"/></g><g data-c=\"19\" role=\"button\" tabindex=\"0\" aria-label=\"D5\"><rect class=\"hit\" x=\"284\" y=\"222\" width=\"58\" height=\"58\"/></g></svg>",
   "names": [
    "A1",
    "A2",
    "A3",
    "A4",
    "A5",
    "B1",
    "B2",
    "B3",
    "B4",
    "B5",
    "C1",
    "C2",
    "C3",
    "C4",
    "C5",
    "D1",
    "D2",
    "D3",
    "D4",
    "D5"
   ],
   "ans": 14,
   "hint": "North is up the page, so east is to the right.",
   "sol": [
    "3 squares east of B2 is B5.",
    "1 square south of B5 is C5."
   ],
   "no": "Not there. Have another look at the picture.",
   "rep": "Start at B2. Go 3 east, then 1 south. Where do you end up?",
   "why": {
    "4": [
     "South is down the map, not up.",
     "mixed up north and south"
    ],
    "9": [
     "That is the first part. Now go 1 south.",
     "stopped one step early"
    ]
   },
   "id": "p3",
   "concept": "geometry.maps"
  },
  {
   "k": "cmp",
   "text": "You face south and turn 90° clockwise. Which way are you facing?",
   "opts": [
    "east",
    "west",
    "north"
   ],
   "ans": 1,
   "hint": "Put your finger on S and move it the way a clock’s hands go.",
   "sol": [
    "Clockwise goes north, east, south, west. After south comes west."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 220 220\" style=\"max-width:220px\" role=\"img\" aria-label=\"A compass\"><path d=\"M110 110L110.0 48.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"110\" y=\"33\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">N</text><path d=\"M110 110L172.0 110.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"194\" y=\"117\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">E</text><path d=\"M110 110L110.0 172.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"110\" y=\"201\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">S</text><path d=\"M110 110L48.0 110.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"26\" y=\"117\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">W</text><circle cx=\"110\" cy=\"110\" r=\"8\" fill=\"#f6b93b\"/></svg>",
   "why": {
    "0": [
     "That is a quarter turn the other way. From south, clockwise goes to west.",
     "turned the wrong way"
    ],
    "2": [
     "That is a half turn, 180°.",
     "turned too far"
    ]
   },
   "id": "p4",
   "concept": "geometry.maps"
  },
  {
   "k": "num",
   "text": "Start facing north. How many degrees do you turn clockwise to face south-east (SE)?",
   "ans": 135,
   "hint": "Each step round the eight points is 45°.",
   "sol": [
    "North to NE is 45°, to E is 90°, and to SE is 135°.",
    "That is 3 × 45 = 135."
   ],
   "fig": "<svg viewBox=\"0 0 220 220\" style=\"max-width:220px\" role=\"img\" aria-label=\"A compass\"><path d=\"M110 110L110.0 48.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"110\" y=\"33\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">N</text><path d=\"M110 110L143.9 76.1\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"169.397\" y=\"57.603\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">NE</text><path d=\"M110 110L172.0 110.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"194\" y=\"117\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">E</text><path d=\"M110 110L143.9 143.9\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"169.397\" y=\"176.397\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">SE</text><path d=\"M110 110L110.0 172.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"110\" y=\"201\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">S</text><path d=\"M110 110L76.1 143.9\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"50.603\" y=\"176.397\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">SW</text><path d=\"M110 110L48.0 110.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"26\" y=\"117\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">W</text><path d=\"M110 110L76.1 76.1\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"50.603\" y=\"57.603\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">NW</text><circle cx=\"110\" cy=\"110\" r=\"8\" fill=\"#f6b93b\"/></svg>",
   "unit": "°",
   "why": {
    "45": "That gets you to NE. Keep turning.",
    "90": "That gets you to E. Go one more step.",
    "225": [
     "That is the turn the other way round. Go clockwise.",
     "turned the wrong way"
    ]
   },
   "id": "p5",
   "concept": "geometry.maps"
  },
  {
   "k": "num",
   "text": "On a map, 1 cm stands for 2 km. The path to the lighthouse is 6 cm long on the map. How long is it really?",
   "ans": 12,
   "hint": "Each centimetre is 2 km. How many centimetres are there?",
   "sol": [
    "6 × 2 = 12, so it is 12 km."
   ],
   "unit": "km",
   "why": {
    "3": [
     "Each centimetre stands for 2 km, so multiply.",
     "divided instead of multiplying"
    ],
    "8": [
     "Multiply by the scale, don’t add it.",
     "added instead of multiplying"
    ]
   },
   "id": "p6",
   "concept": "geometry.maps"
  }
 ],
 "check": [
  {
   "k": "cmp",
   "hot": 1,
   "text": "Start at D1. Go 2 squares north, then 2 squares east. Tap where you end up.",
   "fig": "<svg viewBox=\"0 0 400 290\" style=\"max-width:400px\" role=\"group\" aria-label=\"A map with lettered rows and numbered columns\"><rect x=\"34\" y=\"34\" width=\"310\" height=\"248\" fill=\"#cfe3d2\"/><text x=\"16\" y=\"72\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">A</text><text x=\"16\" y=\"134\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">B</text><text x=\"16\" y=\"196\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">C</text><text x=\"16\" y=\"258\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">D</text><text x=\"65\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">1</text><text x=\"127\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">2</text><text x=\"189\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">3</text><text x=\"251\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">4</text><text x=\"313\" y=\"24\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">5</text><path d=\"M34 34H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 96H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 158H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 220H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 282H344\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M34 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M96 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M158 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M220 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M282 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><path d=\"M344 34V282\" stroke=\"#14283c\" stroke-width=\"1.5\"/><g transform=\"translate(107.0 107.0) scale(1)\"><path d=\"M3 26h34l-6 11H9z\" fill=\"#a8622a\"/><path d=\"M19 3v21H6z\" fill=\"#fff\"/><path d=\"M22 8v16h11z\" fill=\"#d9633b\"/></g><path d=\"M378 96V46M369 58L378 42L387 58\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"378\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">N</text><g data-c=\"0\" role=\"button\" tabindex=\"0\" aria-label=\"A1\"><rect class=\"hit\" x=\"36\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"1\" role=\"button\" tabindex=\"0\" aria-label=\"A2\"><rect class=\"hit\" x=\"98\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"2\" role=\"button\" tabindex=\"0\" aria-label=\"A3\"><rect class=\"hit\" x=\"160\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"3\" role=\"button\" tabindex=\"0\" aria-label=\"A4\"><rect class=\"hit\" x=\"222\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"4\" role=\"button\" tabindex=\"0\" aria-label=\"A5\"><rect class=\"hit\" x=\"284\" y=\"36\" width=\"58\" height=\"58\"/></g><g data-c=\"5\" role=\"button\" tabindex=\"0\" aria-label=\"B1\"><rect class=\"hit\" x=\"36\" y=\"98\" width=\"58\" height=\"58\"/></g><g data-c=\"6\" role=\"button\" tabindex=\"0\" aria-label=\"B2\"><rect class=\"hit\" x=\"98\" y=\"98\" width=\"58\" height=\"58\"/></g><g data-c=\"7\" role=\"button\" tabindex=\"0\" aria-label=\"B3\"><rect class=\"hit\" x=\"160\" y=\"98\" width=\"58\" height=\"58\"/></g><g data-c=\"8\" role=\"button\" tabindex=\"0\" aria-label=\"B4\"><rect class=\"hit\" x=\"222\" y=\"98\" width=\"58\" height=\"58\"/></g><g data-c=\"9\" role=\"button\" tabindex=\"0\" aria-label=\"B5\"><rect class=\"hit\" x=\"284\" y=\"98\" width=\"58\" height=\"58\"/></g><g data-c=\"10\" role=\"button\" tabindex=\"0\" aria-label=\"C1\"><rect class=\"hit\" x=\"36\" y=\"160\" width=\"58\" height=\"58\"/></g><g data-c=\"11\" role=\"button\" tabindex=\"0\" aria-label=\"C2\"><rect class=\"hit\" x=\"98\" y=\"160\" width=\"58\" height=\"58\"/></g><g data-c=\"12\" role=\"button\" tabindex=\"0\" aria-label=\"C3\"><rect class=\"hit\" x=\"160\" y=\"160\" width=\"58\" height=\"58\"/></g><g data-c=\"13\" role=\"button\" tabindex=\"0\" aria-label=\"C4\"><rect class=\"hit\" x=\"222\" y=\"160\" width=\"58\" height=\"58\"/></g><g data-c=\"14\" role=\"button\" tabindex=\"0\" aria-label=\"C5\"><rect class=\"hit\" x=\"284\" y=\"160\" width=\"58\" height=\"58\"/></g><g data-c=\"15\" role=\"button\" tabindex=\"0\" aria-label=\"D1\"><rect class=\"hit\" x=\"36\" y=\"222\" width=\"58\" height=\"58\"/></g><g data-c=\"16\" role=\"button\" tabindex=\"0\" aria-label=\"D2\"><rect class=\"hit\" x=\"98\" y=\"222\" width=\"58\" height=\"58\"/></g><g data-c=\"17\" role=\"button\" tabindex=\"0\" aria-label=\"D3\"><rect class=\"hit\" x=\"160\" y=\"222\" width=\"58\" height=\"58\"/></g><g data-c=\"18\" role=\"button\" tabindex=\"0\" aria-label=\"D4\"><rect class=\"hit\" x=\"222\" y=\"222\" width=\"58\" height=\"58\"/></g><g data-c=\"19\" role=\"button\" tabindex=\"0\" aria-label=\"D5\"><rect class=\"hit\" x=\"284\" y=\"222\" width=\"58\" height=\"58\"/></g></svg>",
   "names": [
    "A1",
    "A2",
    "A3",
    "A4",
    "A5",
    "B1",
    "B2",
    "B3",
    "B4",
    "B5",
    "C1",
    "C2",
    "C3",
    "C4",
    "C5",
    "D1",
    "D2",
    "D3",
    "D4",
    "D5"
   ],
   "ans": 7,
   "hint": "",
   "sol": [
    "2 squares north of D1 is B1. 2 squares east of B1 is B3."
   ],
   "no": "Not there. Have another look at the picture.",
   "rep": "Start at D1. Go 2 north, then 2 east. Where do you end up?",
   "why": {
    "5": [
     "That is the first part. Now go 2 east.",
     "stopped one step early"
    ]
   },
   "skill": "Following directions on a map",
   "id": "c1",
   "concept": "geometry.maps"
  },
  {
   "k": "cmp",
   "text": "You face east and turn 45° anticlockwise. Which way are you facing?",
   "opts": [
    "NE",
    "SE",
    "N"
   ],
   "ans": 0,
   "hint": "",
   "sol": [
    "Anticlockwise from east goes back towards north. 45° is halfway, so it is NE."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "fig": "<svg viewBox=\"0 0 220 220\" style=\"max-width:220px\" role=\"img\" aria-label=\"A compass\"><path d=\"M110 110L110.0 48.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"110\" y=\"33\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">N</text><path d=\"M110 110L143.9 76.1\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"169.397\" y=\"57.603\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">NE</text><path d=\"M110 110L172.0 110.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"194\" y=\"117\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">E</text><path d=\"M110 110L143.9 143.9\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"169.397\" y=\"176.397\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">SE</text><path d=\"M110 110L110.0 172.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"110\" y=\"201\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">S</text><path d=\"M110 110L76.1 143.9\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"50.603\" y=\"176.397\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">SW</text><path d=\"M110 110L48.0 110.0\" stroke=\"#14283c\" stroke-width=\"4\"/><text x=\"26\" y=\"117\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\">W</text><path d=\"M110 110L76.1 76.1\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"50.603\" y=\"57.603\" font-size=\"16\" text-anchor=\"middle\" font-weight=\"700\">NW</text><circle cx=\"110\" cy=\"110\" r=\"8\" fill=\"#f6b93b\"/></svg>",
   "why": {
    "1": [
     "That is 45° clockwise.",
     "turned the wrong way"
    ],
    "2": [
     "That is 90°, a whole quarter turn.",
     "turned too far"
    ]
   },
   "skill": "Turning with a compass",
   "id": "c2",
   "concept": "geometry.maps"
  },
  {
   "k": "num",
   "text": "On a map, 1 cm stands for 5 km. Two islands are 35 km apart. How far apart are they on the map?",
   "ans": 7,
   "hint": "",
   "sol": [
    "35 ÷ 5 = 7, so they are 7 cm apart on the map."
   ],
   "unit": "cm",
   "why": {
    "175": [
     "You are going from real life to the map, so divide.",
     "multiplied instead of dividing"
    ]
   },
   "skill": "Using a map scale",
   "id": "c3",
   "concept": "geometry.maps"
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
   "t": "Finding a square",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Directions and distance",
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
