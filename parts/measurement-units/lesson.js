// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "Captain Sprocket Measures Everything",
 "hosts": [
  "sprocket",
  "fennimore",
  "dot"
 ],
 "story": {},
 "examples": [
  {
   "t": "Read the scale before the number",
   "ask": "How much is in the jug?",
   "steps": [
    "Find out what one small mark is worth. From 0 to 500 there are 5 steps, so each step is 100 mL.",
    "The liquid is 2 steps above 500: 500 + 100 + 100 = 700 mL.",
    "To estimate, compare with something you know. A big step is about 1 m. A litre is a big bottle of milk. A small paper clip is about 1 g."
   ],
   "say": "Measure twice, spill once.",
   "fig": "<svg viewBox=\"0 0 200 216\" style=\"max-width:200px\" role=\"img\" aria-label=\"A jug with marks every 100 mL, filled to 700 mL\"><rect x=\"41\" y=\"89.5\" width=\"108\" height=\"115.5\" fill=\"#1f8a8a\" opacity=\".7\"/><path d=\"M40 22V206H150V22M150 60c44 -6 44 96 0 92\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M40 188.5h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 172.0h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 155.5h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 139.0h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 122.5h34\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"80\" y=\"128.5\" font-size=\"16\" text-anchor=\"start\" >500</text><path d=\"M40 106.0h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 89.5h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 73.0h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 56.5h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 40.0h34\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"80\" y=\"46\" font-size=\"16\" text-anchor=\"start\" >1000</text><text x=\"112\" y=\"20\" font-size=\"16\" text-anchor=\"middle\" >mL</text></svg>"
  },
  {
   "t": "The start of the word tells you the size",
   "ask": "How many grams are in 2.5 kg?",
   "steps": [
    "Kilo means 1000 of something: 1 kg = 1000 g and 1 km = 1000 m.",
    "Centi means a hundredth: 1 m = 100 cm. Milli means a thousandth: 1 m = 1000 mm and 1 L = 1000 mL.",
    "Going to a smaller unit, you need more of them, so multiply: 2.5 × 1000 = 2500 g.",
    "Going to a bigger unit, you need fewer of them, so divide."
   ],
   "say": "Small spoons, more scoops.",
   "fig": "<table class=\"dt\"><tr><th>bigger unit</th><th>is the same as</th></tr><tr><td>1 kg</td><td>1000 g</td></tr><tr><td>1 L</td><td>1000 mL</td></tr><tr><td>1 m</td><td>100 cm</td></tr><tr><td>1 cm</td><td>10 mm</td></tr></table>"
  }
 ],
 "alt": {
  "t": "Another way: line up the pieces",
  "ask": "How many centimetres are in 2.4 m?",
  "steps": [
   "Picture 1 m as a stick made of 100 tiny pieces. Each piece is 1 cm.",
   "2 whole sticks make 200 pieces. 0.4 of a stick is 40 more.",
   "200 + 40 = 240 cm. If you ended up with fewer than 2, you would have gone the wrong way."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 500 104\" style=\"max-width:500px\" role=\"img\" aria-label=\"2.4 m shown as 100 cm, 100 cm and 40 cm\"><rect x=\"4\" y=\"6\" width=\"202.0\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"105.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1 m</text><rect x=\"209.0\" y=\"6\" width=\"202.0\" height=\"42\" rx=\"6\" fill=\"#1f8a8a\"/><text x=\"310.5\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">1 m</text><rect x=\"414.0\" y=\"6\" width=\"79.0\" height=\"42\" rx=\"6\" fill=\"#d9633b\"/><text x=\"454\" y=\"34\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#fff\">0.4 m</text><rect x=\"4\" y=\"54\" width=\"202.0\" height=\"42\" rx=\"6\" fill=\"#f6b93b\"/><text x=\"105.5\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">100 cm</text><rect x=\"209.0\" y=\"54\" width=\"202.0\" height=\"42\" rx=\"6\" fill=\"#f6b93b\"/><text x=\"310.5\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">100 cm</text><rect x=\"414.0\" y=\"54\" width=\"79.0\" height=\"42\" rx=\"6\" fill=\"#f6b93b\"/><text x=\"454\" y=\"82\" font-size=\"20\" text-anchor=\"middle\" font-weight=\"700\" style=\"fill:#14283c\">40 cm</text></svg>"
 },
 "practice": [
  {
   "k": "cmp",
   "text": "Which one would you use to measure a pencil?",
   "opts": [
    "a jug",
    "a ruler",
    "a clock"
   ],
   "ans": 1,
   "hint": "You want to know how long it is.",
   "sol": [
    "A ruler measures length."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "How long is the ribbon?",
   "ans": 4,
   "hint": "It starts at 0. Where does it end?",
   "sol": [
    "It starts at 0 and ends at 4, so it is 4 cm."
   ],
   "fig": "<svg viewBox=\"0 0 480 120\" style=\"max-width:480px\" role=\"img\" aria-label=\"A ribbon above a ruler, from 0 to 4 cm\"><rect x=\"6\" y=\"62\" width=\"468\" height=\"52\" rx=\"4\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M20.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M25.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M31.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M36.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M42.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M47.5 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M53.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M58.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M64.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M69.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M75.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M80.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M86.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M91.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M97.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M102.5 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M108.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M113.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M119.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M124.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M130.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M135.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M141.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M146.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M152.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M157.5 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M163.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M168.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M174.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M179.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M185.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M190.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M196.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M201.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M207.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M212.5 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M218.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M223.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M229.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M234.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M240.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M245.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M251.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M256.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M262.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M267.5 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M273.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M278.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M284.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M289.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M295.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M300.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M306.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M311.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M317.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M322.5 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M328.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M333.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M339.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M344.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M350.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M355.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M361.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M366.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M372.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M377.5 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M383.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M388.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M394.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M399.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M405.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M410.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M416.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M421.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M427.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M432.5 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M438.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M443.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M449.0 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M454.5 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M460.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><text x=\"20\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >0</text><text x=\"75\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >1</text><text x=\"130\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >2</text><text x=\"185\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >3</text><text x=\"240\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >4</text><text x=\"295\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >5</text><text x=\"350\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >6</text><text x=\"405\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >7</text><text x=\"460\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >8</text><rect x=\"20.0\" y=\"26\" width=\"220.0\" height=\"22\" rx=\"6\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M20.0 50v12M240.0 50v12\" stroke=\"#14283c\" stroke-dasharray=\"3 3\"/></svg>",
   "unit": "cm",
   "rep": "A ribbon goes from 0 to 4 cm on a ruler. How long is it?",
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "How much is in the jug?",
   "ans": 300,
   "hint": "From 0 to 500 there are 5 steps. What is each step worth?",
   "sol": [
    "Each step is 100 mL. The liquid is at the 3rd step: 3 × 100 = 300 mL."
   ],
   "fig": "<svg viewBox=\"0 0 200 216\" style=\"max-width:200px\" role=\"img\" aria-label=\"A jug with marks every 100 mL. The liquid is at the third mark\"><rect x=\"41\" y=\"155.5\" width=\"108\" height=\"49.5\" fill=\"#1f8a8a\" opacity=\".7\"/><path d=\"M40 22V206H150V22M150 60c44 -6 44 96 0 92\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M40 188.5h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 172.0h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 155.5h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 139.0h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 122.5h34\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"80\" y=\"128.5\" font-size=\"16\" text-anchor=\"start\" >500</text><path d=\"M40 106.0h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 89.5h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 73.0h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 56.5h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 40.0h34\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"80\" y=\"46\" font-size=\"16\" text-anchor=\"start\" >1000</text><text x=\"112\" y=\"20\" font-size=\"16\" text-anchor=\"middle\" >mL</text></svg>",
   "unit": "mL",
   "rep": "A jug has marks every 100 mL. The liquid is at the third mark. How much is in it?",
   "why": {
    "3": [
     "That is the number of steps. Each step is worth 100 mL.",
     "read the marks without the scale"
    ],
    "30": [
     "Each step is worth 100 mL.",
     "misread the scale"
    ]
   },
   "id": "p1",
   "concept": "measurement.units"
  },
  {
   "k": "num",
   "text": "How long is the bolt?",
   "ans": 5.5,
   "hint": "It doesn’t start at 0. How far is it from one end to the other?",
   "sol": [
    "It starts at 2 cm and ends at 7.5 cm: 7.5 − 2 = 5.5 cm."
   ],
   "fig": "<svg viewBox=\"0 0 480 120\" style=\"max-width:480px\" role=\"img\" aria-label=\"A bolt above a ruler. It starts at 2 cm and ends at 7.5 cm\"><rect x=\"6\" y=\"62\" width=\"468\" height=\"52\" rx=\"4\" fill=\"#f6b93b\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M20.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M24.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M28.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M33.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M37.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M42.0 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M46.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M50.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M55.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M59.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M64.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M68.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M72.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M77.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M81.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M86.0 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M90.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M94.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M99.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M103.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M108.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M112.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M116.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M121.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M125.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M130.0 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M134.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M138.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M143.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M147.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M152.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M156.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M160.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M165.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M169.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M174.0 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M178.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M182.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M187.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M191.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M196.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M200.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M204.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M209.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M213.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M218.0 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M222.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M226.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M231.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M235.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M240.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M244.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M248.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M253.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M257.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M262.0 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M266.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M270.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M275.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M279.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M284.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M288.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M292.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M297.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M301.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M306.0 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M310.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M314.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M319.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M323.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M328.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M332.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M336.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M341.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M345.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M350.0 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M354.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M358.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M363.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M367.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M372.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M376.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M380.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M385.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M389.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M394.0 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M398.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M402.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M407.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M411.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M416.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><path d=\"M420.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M424.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M429.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M433.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M438.0 62v13\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M442.4 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M446.8 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M451.2 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M455.6 62v8\" stroke=\"#14283c\" stroke-width=\"1\"/><path d=\"M460.0 62v18\" stroke=\"#14283c\" stroke-width=\"1.8\"/><text x=\"20\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >0</text><text x=\"64\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >1</text><text x=\"108\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >2</text><text x=\"152\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >3</text><text x=\"196\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >4</text><text x=\"240\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >5</text><text x=\"284\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >6</text><text x=\"328\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >7</text><text x=\"372\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >8</text><text x=\"416\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >9</text><text x=\"460\" y=\"102\" font-size=\"17\" text-anchor=\"middle\" >10</text><rect x=\"108.0\" y=\"26\" width=\"242.0\" height=\"22\" rx=\"6\" fill=\"#d9633b\" stroke=\"#14283c\" stroke-width=\"2\"/><path d=\"M108.0 50v12M350.0 50v12\" stroke=\"#14283c\" stroke-dasharray=\"3 3\"/></svg>",
   "unit": "cm",
   "rep": "A bolt lies along a ruler from 2 cm to 7.5 cm. How long is it?",
   "why": {
    "7.5": [
     "That is where it ends. It starts at 2, not 0.",
     "measured from 0 instead of the start"
    ],
    "9.5": "It goes from 2 to 7.5. Take away the start."
   },
   "dec": 1,
   "id": "p2",
   "concept": "measurement.units"
  },
  {
   "k": "cmp",
   "text": "About how heavy is a full bucket of water?",
   "opts": [
    "9 g",
    "9 kg",
    "900 kg"
   ],
   "ans": 1,
   "hint": "A litre of water weighs 1 kg. How many litres fit in a bucket?",
   "sol": [
    "A bucket holds about 9 L, and each litre of water weighs 1 kg. So it is about 9 kg."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "9 g is about as heavy as 9 paper clips.",
     "chose the wrong size of unit"
    ],
    "2": [
     "900 kg is about as heavy as a small car.",
     "estimated far too big"
    ]
   },
   "id": "p3",
   "concept": "measurement.units"
  },
  {
   "k": "cmp",
   "text": "Which unit would you use for the distance between two islands?",
   "opts": [
    "mm",
    "cm",
    "km",
    "kg"
   ],
   "ans": 2,
   "hint": "Pick the unit that keeps the number small enough to say.",
   "sol": [
    "Kilo means 1000. Kilometres suit long distances."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "There are a million millimetres in a kilometre. That’s a lot of counting."
    ],
    "1": [
     "That works for a table, not for a sea."
    ],
    "3": [
     "That measures how heavy something is.",
     "mixed up mass and length"
    ]
   },
   "id": "p4",
   "concept": "measurement.units"
  },
  {
   "k": "num",
   "text": "How many centimetres are in 3.2 m?",
   "ans": 320,
   "hint": "1 m is 100 cm. Are you going to need more centimetres or fewer?",
   "sol": [
    "3.2 × 100 = 320 cm."
   ],
   "unit": "cm",
   "why": {
    "32": [
     "That is 10 times too small. There are 100 cm in 1 m.",
     "multiplied by 10 instead of 100"
    ],
    "3200": [
     "That would be millimetres. There are 100 cm in 1 m.",
     "multiplied by 1000 instead of 100"
    ]
   },
   "id": "p5",
   "concept": "measurement.units"
  },
  {
   "k": "num",
   "text": "A sack of flour weighs 10 kg and a bag of sugar weighs 500 g. How many kilograms is that altogether?",
   "ans": 10.5,
   "hint": "What is 500 g as a part of a kilogram?",
   "sol": [
    "1000 g is 1 kg, so 500 g is 0.5 kg.",
    "10 + 0.5 = 10.5 kg."
   ],
   "unit": "kg",
   "why": {
    "510": [
     "The units are different. Change 500 g into kilograms first.",
     "added different units without changing them"
    ],
    "15": [
     "500 g is half a kilogram, not 5.",
     "changed the units wrongly"
    ],
    "10.05": [
     "500 g is 0.5 kg, not 0.05.",
     "changed the units wrongly"
    ]
   },
   "dec": 1,
   "id": "p6",
   "concept": "measurement.units"
  },
  {
   "k": "cmp",
   "text": "Which is the heaviest?",
   "opts": [
    "1200 g",
    "1 kg 30 g",
    "1.25 kg",
    "0.9 kg"
   ],
   "ans": 2,
   "hint": "Change them all to grams first.",
   "sol": [
    "1.25 kg = 1250 g, 1 kg 30 g = 1030 g and 0.9 kg = 900 g. The other one is 1200 g.",
    "1250 g is the most."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "Change them all to grams. 1.25 kg is 1250 g.",
     "compared without changing units"
    ],
    "1": [
     "That is 1030 g. 1.25 kg is 1250 g.",
     "compared without changing units"
    ],
    "3": [
     "That is less than one whole kilogram."
    ]
   },
   "id": "p7",
   "concept": "measurement.units"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "How much is in the jug?",
   "ans": 800,
   "hint": "",
   "sol": [
    "Each step is 100 mL. The liquid is 3 steps above 500: 500 + 300 = 800 mL."
   ],
   "fig": "<svg viewBox=\"0 0 200 216\" style=\"max-width:200px\" role=\"img\" aria-label=\"A jug with marks every 100 mL. The liquid is three marks above 500\"><rect x=\"41\" y=\"73.0\" width=\"108\" height=\"132.0\" fill=\"#1f8a8a\" opacity=\".7\"/><path d=\"M40 22V206H150V22M150 60c44 -6 44 96 0 92\" fill=\"none\" stroke=\"#14283c\" stroke-width=\"4\" stroke-linejoin=\"round\"/><path d=\"M40 188.5h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 172.0h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 155.5h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 139.0h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 122.5h34\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"80\" y=\"128.5\" font-size=\"16\" text-anchor=\"start\" >500</text><path d=\"M40 106.0h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 89.5h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 73.0h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 56.5h18\" stroke=\"#14283c\" stroke-width=\"2.5\"/><path d=\"M40 40.0h34\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"80\" y=\"46\" font-size=\"16\" text-anchor=\"start\" >1000</text><text x=\"112\" y=\"20\" font-size=\"16\" text-anchor=\"middle\" >mL</text></svg>",
   "unit": "mL",
   "rep": "A jug has marks every 100 mL. The liquid is three marks above 500. How much is in it?",
   "why": {
    "530": [
     "Each step is worth 100 mL.",
     "misread the scale"
    ],
    "503": [
     "Each step is worth 100 mL.",
     "misread the scale"
    ]
   },
   "skill": "Reading a scale",
   "id": "c1",
   "concept": "measurement.units"
  },
  {
   "k": "num",
   "text": "How many millilitres are in 1.75 L?",
   "ans": 1750,
   "hint": "",
   "sol": [
    "1.75 × 1000 = 1750 mL."
   ],
   "unit": "mL",
   "why": {
    "175": [
     "There are 1000 mL in a litre, not 100.",
     "multiplied by 100 instead of 1000"
    ]
   },
   "skill": "Changing to a smaller unit",
   "id": "c2",
   "concept": "measurement.units"
  },
  {
   "k": "num",
   "text": "A rope is 4 m long. Another is 35 cm long. How many metres is that altogether?",
   "ans": 4.35,
   "hint": "",
   "sol": [
    "35 cm is 0.35 m, because 100 cm is 1 m.",
    "4 + 0.35 = 4.35 m."
   ],
   "unit": "m",
   "why": {
    "39": [
     "The units are different. Change 35 cm into metres first.",
     "added different units without changing them"
    ],
    "7.5": [
     "35 cm is 0.35 m, not 3.5 m.",
     "changed the units wrongly"
    ]
   },
   "dec": 1,
   "skill": "Changing to a bigger unit",
   "id": "c3",
   "concept": "measurement.units"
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
   "t": "Reading and estimating",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3",
    "p4"
   ]
  },
  {
   "t": "Changing units",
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
