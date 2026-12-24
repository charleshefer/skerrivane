// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "The Numbers That Won’t Share",
 "hosts": [
  "toggle",
  "dot",
  "marguerite"
 ],
 "story": {},
 "examples": [
  {
   "t": "Only two factors",
   "ask": "Is 51 a prime number?",
   "steps": [
    "A prime number has exactly two factors: 1 and itself. 2, 3, 5, 7, 11 and 13 are prime. 1 isn’t, because it has only one factor.",
    "To test a number, try dividing by 2, 3, 5 and 7. There are quick checks.",
    "Even numbers divide by 2. If the digits add up to a multiple of 3, the number divides by 3. If it ends in 0 or 5, it divides by 5.",
    "51: the digits add up to 5 + 1 = 6, so it divides by 3. 51 = 3 × 17, so it isn’t prime."
   ],
   "say": "51 looks prime. It is very good at looking prime.",
   "fig": "<table class=\"dt\"><tr><th>divides by</th><th>quick check</th></tr><tr><td>2</td><td>it is even</td></tr><tr><td>3</td><td>digits add up to a multiple of 3</td></tr><tr><td>5</td><td>ends in 0 or 5</td></tr><tr><td>9</td><td>digits add up to a multiple of 9</td></tr><tr><td>10</td><td>ends in 0</td></tr></table>"
  },
  {
   "t": "Biggest shared factor, smallest shared multiple",
   "ask": "What do 12 and 18 share?",
   "steps": [
    "Factors of 12: 1, 2, 3, 4, 6, 12. Factors of 18: 1, 2, 3, 6, 9, 18.",
    "The biggest number in both lists is 6. That is the highest common factor, or HCF.",
    "Multiples of 12: 12, 24, 36, 48… Multiples of 18: 18, 36, 54…",
    "The first number in both lists is 36. That is the least common multiple, or LCM."
   ],
   "say": "Factors are small and few. Multiples go on forever.",
   "fig": "<table class=\"dt\"><tr><th>number</th><th>factors</th><th>multiples</th></tr><tr><td>12</td><td>1, 2, 3, 4, 6, 12</td><td>12, 24, 36, 48…</td></tr><tr><td>18</td><td>1, 2, 3, 6, 9, 18</td><td>18, 36, 54, 72…</td></tr></table>"
  }
 ],
 "alt": {
  "t": "Another way: try to make rows",
  "ask": "Is 13 prime? Is 15?",
  "steps": [
   "Try to put 15 buns in equal rows. 3 rows of 5 works, so 15 isn’t prime.",
   "Try 13. 2 rows leaves 1 over. 3 rows leaves 1 over. 4, 5 and 6 rows don’t work either.",
   "The only way is one long line of 13. That is what makes it prime."
  ],
  "say": null,
  "fig": "<svg viewBox=\"0 0 222 138\" style=\"max-width:222px\" role=\"img\" aria-label=\"3 rows of 5 buns\"><g transform=\"translate(6 6) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(48 6) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(90 6) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(132 6) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(174 6) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(6 48) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(48 48) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(90 48) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(132 48) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(174 48) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(6 90) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(48 90) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(90 90) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(132 90) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(174 90) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g></svg>"
 },
 "practice": [
  {
   "k": "num",
   "text": "How many buns are there in 3 rows of 5?",
   "ans": 15,
   "hint": "5, 10…",
   "sol": [
    "5, 10, 15."
   ],
   "fig": "<svg viewBox=\"0 0 222 138\" style=\"max-width:222px\" role=\"img\" aria-label=\"3 rows of 5\"><g transform=\"translate(6 6) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(48 6) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(90 6) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(132 6) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(174 6) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(6 48) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(48 48) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(90 48) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(132 48) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(174 48) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(6 90) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(48 90) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(90 90) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(132 90) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"translate(174 90) scale(0.9545454545454546)\"><path d=\"M2 26C2 6 38 6 38 26z\" fill=\"#c9803a\"/><path d=\"M4 28h32v5q0 3 -4 3H8q-4 0 -4 -3z\" fill=\"#f0c98a\"/><path d=\"M12 17l4 3M22 14l4 3\" stroke=\"#f7e2b8\" stroke-width=\"3\" stroke-linecap=\"round\"/></g></svg>",
   "id": "u1",
   "concept": null
  },
  {
   "k": "cmp",
   "text": "Which number is even?",
   "opts": [
    "7",
    "8",
    "9"
   ],
   "ans": 1,
   "hint": "Even numbers can be shared by 2.",
   "sol": [
    "8 ÷ 2 = 4 with none left over."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "id": "u2",
   "concept": null
  },
  {
   "k": "cmp",
   "hot": 1,
   "text": "Tap the prime number.",
   "fig": "<svg viewBox=\"0 0 372 64\" style=\"max-width:372px\" role=\"group\" aria-label=\"Six number cards\"><g data-c=\"0\" role=\"button\" tabindex=\"0\" aria-label=\"21\"><rect x=\"3\" y=\"4\" width=\"54\" height=\"54\" rx=\"8\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"30\" y=\"39\" font-size=\"24\" text-anchor=\"middle\" >21</text><rect class=\"hit\" x=\"3\" y=\"4\" width=\"54\" height=\"54\" rx=\"8\"/></g><g data-c=\"1\" role=\"button\" tabindex=\"0\" aria-label=\"27\"><rect x=\"65\" y=\"4\" width=\"54\" height=\"54\" rx=\"8\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"92\" y=\"39\" font-size=\"24\" text-anchor=\"middle\" >27</text><rect class=\"hit\" x=\"65\" y=\"4\" width=\"54\" height=\"54\" rx=\"8\"/></g><g data-c=\"2\" role=\"button\" tabindex=\"0\" aria-label=\"29\"><rect x=\"127\" y=\"4\" width=\"54\" height=\"54\" rx=\"8\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"154\" y=\"39\" font-size=\"24\" text-anchor=\"middle\" >29</text><rect class=\"hit\" x=\"127\" y=\"4\" width=\"54\" height=\"54\" rx=\"8\"/></g><g data-c=\"3\" role=\"button\" tabindex=\"0\" aria-label=\"33\"><rect x=\"189\" y=\"4\" width=\"54\" height=\"54\" rx=\"8\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"216\" y=\"39\" font-size=\"24\" text-anchor=\"middle\" >33</text><rect class=\"hit\" x=\"189\" y=\"4\" width=\"54\" height=\"54\" rx=\"8\"/></g><g data-c=\"4\" role=\"button\" tabindex=\"0\" aria-label=\"39\"><rect x=\"251\" y=\"4\" width=\"54\" height=\"54\" rx=\"8\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"278\" y=\"39\" font-size=\"24\" text-anchor=\"middle\" >39</text><rect class=\"hit\" x=\"251\" y=\"4\" width=\"54\" height=\"54\" rx=\"8\"/></g><g data-c=\"5\" role=\"button\" tabindex=\"0\" aria-label=\"49\"><rect x=\"313\" y=\"4\" width=\"54\" height=\"54\" rx=\"8\" fill=\"#fff\" stroke=\"#14283c\" stroke-width=\"2.5\"/><text x=\"340\" y=\"39\" font-size=\"24\" text-anchor=\"middle\" >49</text><rect class=\"hit\" x=\"313\" y=\"4\" width=\"54\" height=\"54\" rx=\"8\"/></g></svg>",
   "names": [
    "21",
    "27",
    "29",
    "33",
    "39",
    "49"
   ],
   "ans": 2,
   "hint": "Test each one with 3 first, then 7.",
   "sol": [
    "21, 27, 33 and 39 all divide by 3. 49 is 7 × 7.",
    "29 doesn’t divide by 2, 3, 5 or 7, so it is prime."
   ],
   "no": "Not there. Have another look at the picture.",
   "rep": "Tap the prime number (choices: 21, 27, 29, 33, 39, 49)",
   "why": {
    "5": [
     "49 is 7 × 7.",
     "thought a number was prime when it is not"
    ],
    "0": [
     "21 is 3 × 7.",
     "thought a number was prime when it is not"
    ],
    "1": [
     "27 is 3 × 9.",
     "thought a number was prime when it is not"
    ],
    "3": [
     "33 is 3 × 11.",
     "thought a number was prime when it is not"
    ],
    "4": [
     "39 is 3 × 13.",
     "thought a number was prime when it is not"
    ]
   },
   "id": "p1",
   "concept": "number.primes"
  },
  {
   "k": "cmp",
   "text": "Why isn’t 1 a prime number?",
   "opts": [
    "It is odd",
    "It has only one factor",
    "It is too small"
   ],
   "ans": 1,
   "hint": "How many factors does a prime need?",
   "sol": [
    "A prime has exactly two factors. 1 has only one: itself."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "Lots of odd numbers are prime, like 3, 5 and 7.",
     "mixed up prime and odd"
    ],
    "2": [
     "2 is small too, and it is prime."
    ]
   },
   "id": "p2",
   "concept": "number.primes"
  },
  {
   "k": "cmp",
   "text": "Which number divides exactly by 3?",
   "opts": [
    "471",
    "313",
    "523"
   ],
   "ans": 0,
   "hint": "Add up the digits of each number.",
   "sol": [
    "4 + 7 + 1 = 12, and 12 is a multiple of 3. So 471 divides by 3."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "1": [
     "3 + 1 + 3 = 7, and 7 isn’t a multiple of 3.",
     "looked at the last digit instead of adding the digits"
    ],
    "2": [
     "5 + 2 + 3 = 10, and 10 isn’t a multiple of 3.",
     "looked at the last digit instead of adding the digits"
    ]
   },
   "id": "p3",
   "concept": "number.primes"
  },
  {
   "k": "num",
   "text": "How many prime numbers are there between 20 and 30?",
   "ans": 2,
   "hint": "You can skip the even numbers straight away.",
   "sol": [
    "The odd ones are 21, 23, 25, 27 and 29.",
    "21 and 27 divide by 3, and 25 divides by 5. That leaves 23 and 29, so there are 2."
   ],
   "why": {
    "5": [
     "That is all the odd numbers. Some of them have more factors.",
     "mixed up prime and odd"
    ],
    "3": [
     "One of those isn’t prime. Check 21, 25 and 27.",
     "thought a number was prime when it is not"
    ]
   },
   "id": "p4",
   "concept": "number.primes"
  },
  {
   "k": "num",
   "text": "What is the highest common factor of 16 and 24?",
   "ans": 8,
   "hint": "List the factors of 16. Which is the biggest that goes into 24 as well?",
   "sol": [
    "Factors of 16: 1, 2, 4, 8, 16. The biggest that goes into 24 is 8."
   ],
   "why": {
    "4": [
     "4 goes into both, but there is a bigger one.",
     "found a common factor but not the highest"
    ],
    "2": [
     "2 goes into both, but there is a bigger one.",
     "found a common factor but not the highest"
    ],
    "48": [
     "That is the least common multiple.",
     "mixed up HCF and LCM"
    ]
   },
   "id": "p5",
   "concept": "number.primes"
  },
  {
   "k": "num",
   "text": "What is the least common multiple of 6 and 8?",
   "ans": 24,
   "hint": "Say the 8 times table. Stop at the first one that 6 goes into.",
   "sol": [
    "8, 16, 24. 6 goes into 24, so it is 24."
   ],
   "why": {
    "48": [
     "48 is in both tables, but there is a smaller one.",
     "multiplied the numbers instead of finding the least"
    ],
    "2": [
     "That is the highest common factor.",
     "mixed up HCF and LCM"
    ]
   },
   "id": "p6",
   "concept": "number.primes"
  },
  {
   "k": "num",
   "text": "One lamp flashes every 4 minutes and another every 10 minutes. They flash together now. In how many minutes will they next flash together?",
   "ans": 20,
   "hint": "You need the first number in both times tables.",
   "sol": [
    "4, 8, 12, 16, 20. 10, 20. The first number in both is 20."
   ],
   "unit": "minutes",
   "why": {
    "40": [
     "They do flash together then, but it happens sooner too.",
     "multiplied the numbers instead of finding the least"
    ],
    "14": [
     "Adding doesn’t find when they match. List when each one flashes.",
     "added instead of finding a common multiple"
    ]
   },
   "id": "p7",
   "concept": "number.primes"
  }
 ],
 "check": [
  {
   "k": "cmp",
   "text": "Which number is prime?",
   "opts": [
    "57",
    "35",
    "31",
    "91"
   ],
   "ans": 2,
   "hint": "",
   "sol": [
    "31 doesn’t divide by 2, 3 or 5, so it is prime."
   ],
   "no": "Not that one. Read the question again and test each choice.",
   "why": {
    "0": [
     "5 + 7 = 12, so 57 divides by 3.",
     "thought a number was prime when it is not"
    ],
    "1": [
     "35 ends in 5, so it divides by 5.",
     "thought a number was prime when it is not"
    ],
    "3": [
     "91 is 7 × 13. That one catches everybody.",
     "thought a number was prime when it is not"
    ]
   },
   "skill": "Spotting primes",
   "id": "c1",
   "concept": "number.primes"
  },
  {
   "k": "num",
   "text": "What is the highest common factor of 20 and 30?",
   "ans": 10,
   "hint": "",
   "sol": [
    "Factors of 20: 1, 2, 4, 5, 10, 20. The biggest that goes into 30 is 10."
   ],
   "why": {
    "5": [
     "5 goes into both, but there is a bigger one.",
     "found a common factor but not the highest"
    ],
    "60": [
     "That is the least common multiple.",
     "mixed up HCF and LCM"
    ]
   },
   "skill": "Finding the highest common factor",
   "id": "c2",
   "concept": "number.primes"
  },
  {
   "k": "num",
   "text": "What is the least common multiple of 9 and 6?",
   "ans": 18,
   "hint": "",
   "sol": [
    "9, 18. 6 goes into 18, so it is 18."
   ],
   "why": {
    "54": [
     "54 is in both tables, but there is a smaller one.",
     "multiplied the numbers instead of finding the least"
    ],
    "3": [
     "That is the highest common factor.",
     "mixed up HCF and LCM"
    ]
   },
   "skill": "Finding the least common multiple",
   "id": "c3",
   "concept": "number.primes"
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
   "t": "Prime or not?",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3",
    "p4"
   ]
  },
  {
   "t": "Shared factors and multiples",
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
