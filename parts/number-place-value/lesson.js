// Story words, questions and drawings. JSON after the equals sign.
window.LESSON = {
 "title": "The Biggest Bread Order",
 "story": {},
 "examples": [
  {
   "t": "Every place has a value",
   "ask": "What is the 5 worth in 352,407?",
   "steps": [
    "Each place is worth 10 times as much as the place on its right.",
    "The 5 sits in the ten thousands place, so it is worth 50,000.",
    "There are no tens here. The 0 holds that place open. Leave it out and you get 35,247, which is a very different bill."
   ],
   "say": "A zero is nothing, and it still got me fired from the till.",
   "vis": {
    "t": "pv",
    "n": "352407"
   }
  },
  {
   "t": "Compare from the left",
   "ask": "Which is bigger, 408,915 or 408,951?",
   "steps": [
    "Both have 6 digits, so start at the left, where the digits are worth most.",
    "4, 0, 8 and 9 all match. Keep going.",
    "In the tens place there is a 1 and a 5. So 408,951 is bigger, and the ones don’t matter."
   ],
   "say": "I used to start from the right. It took ages and was wrong."
  }
 ],
 "alt": {
  "t": "Another way: pull it apart",
  "ask": "What is inside 48,365?",
  "steps": [
   "Say it out loud: forty-eight thousand, three hundred and sixty-five.",
   "Now pull it apart: 40,000 + 8,000 + 300 + 60 + 5 = 48,365.",
   "To find what a digit is worth, look for its piece. To compare two numbers, compare their biggest pieces first."
  ],
  "say": null
 },
 "practice": [
  {
   "k": "num",
   "text": "In 64, how many tens are there?",
   "ans": 6,
   "hint": "64 is sixty-four.",
   "sol": [
    "The 6 is in the tens place, so there are 6 tens."
   ],
   "id": "u1",
   "concept": null
  },
  {
   "k": "num",
   "text": "300 + 20 + 5 = ?",
   "ans": 325,
   "hint": "Put the hundreds, tens and ones together.",
   "sol": [
    "3 hundreds, 2 tens and 5 ones is 325."
   ],
   "id": "u2",
   "concept": null
  },
  {
   "k": "num",
   "text": "In 48,365, what is the 8 worth?",
   "ans": 8000,
   "hint": "Put the number into the table. Which column is the 8 in?",
   "sol": [
    "The 8 is in the thousands place, so it is worth 8,000."
   ],
   "vis": {
    "t": "pv",
    "n": "48365"
   },
   "why": {
    "8": "That is the digit. Which place is it sitting in?",
    "800": "You are one place out. Count from the right: ones, tens, hundreds, thousands.",
    "80000": "You are one place out. Count from the right: ones, tens, hundreds, thousands."
   },
   "id": "p1",
   "concept": "number.y5.place-value"
  },
  {
   "k": "num",
   "text": "An order comes in for sixty-two thousand and forty-five pies. Write it in digits.",
   "ans": 62045,
   "hint": "There are thousands, tens and ones, but no hundreds. What holds an empty place?",
   "sol": [
    "Sixty-two thousand is 62 in front of the comma.",
    "Forty-five has no hundreds, so a 0 holds that place: 62,045."
   ],
   "why": {
    "6245": "The hundreds place is empty, so it needs a 0 to hold it open.",
    "62450": "Forty-five is 4 tens and 5 ones. Check which places they are in.",
    "6200045": "You wrote 62,000 and then 45 after it. The 45 goes inside the last three places."
   },
   "id": "p2",
   "concept": "number.y5.place-value"
  },
  {
   "k": "num",
   "text": "What is 10,000 more than 396,120?",
   "ans": 406120,
   "hint": "Which digit counts the ten thousands? What happens when a 9 goes up by one?",
   "sol": [
    "The 9 counts ten thousands. One more makes 10 of them.",
    "10 ten thousands is another hundred thousand, so 396,120 + 10,000 = 406,120."
   ],
   "why": {
    "397120": "That is 1,000 more. Ten thousands are one place further left.",
    "496120": "That is 100,000 more. Ten thousands are one place further right.",
    "306120": "The 9 turned over to 0, but the 10 ten thousands need to go somewhere. They make one more hundred thousand."
   },
   "id": "p3",
   "concept": "number.y5.place-value"
  },
  {
   "k": "cmp",
   "text": "Which is bigger?",
   "opts": [
    "71,098",
    "70,989"
   ],
   "ans": 0,
   "no": "Those 9s are eye-catching, but look at the thousands place first.",
   "hint": "Start at the left. Which is the first place where the digits are different?",
   "sol": [
    "Both start with 7 ten thousands.",
    "In the thousands place, 1 beats 0. So 71,098 is bigger."
   ],
   "id": "p4",
   "concept": "number.y5.place-value"
  },
  {
   "k": "cmp",
   "text": "Three bills arrive. Which is the smallest?",
   "opts": [
    "305,410",
    "350,140",
    "305,401"
   ],
   "ans": 2,
   "no": "Compare one place at a time from the left. Two of them match for quite a while.",
   "hint": "Two of them start with 305. Compare the rest of those two.",
   "sol": [
    "350,140 has 5 ten thousands, so it is the biggest.",
    "305,410 and 305,401 match until the tens. 0 tens is less than 1 ten, so 305,401 is the smallest."
   ],
   "id": "p5",
   "concept": "number.y5.place-value"
  }
 ],
 "check": [
  {
   "k": "num",
   "text": "In 264,100, what is the 6 worth?",
   "ans": 60000,
   "hint": "",
   "sol": [
    "The 6 is in the ten thousands place, so it is worth 60,000."
   ],
   "why": {
    "6": "That is the digit. Its place makes it worth much more.",
    "6000": "You are one place out.",
    "600000": "You are one place out."
   },
   "skill": "Knowing what a digit is worth",
   "id": "c1",
   "concept": "number.y5.place-value"
  },
  {
   "k": "num",
   "text": "Write three hundred and seven thousand and twenty in digits.",
   "ans": 307020,
   "hint": "",
   "sol": [
    "307 thousands, no hundreds, 2 tens and no ones: 307,020."
   ],
   "fix": "Check the empty places. Each one needs a 0.",
   "skill": "Writing big numbers in digits",
   "id": "c2",
   "concept": "number.y5.place-value"
  },
  {
   "k": "cmp",
   "text": "Which is the biggest?",
   "opts": [
    "98,999",
    "100,020",
    "100,002"
   ],
   "ans": 1,
   "no": "Count the digits first, then compare from the left.",
   "hint": "",
   "sol": [
    "98,999 only has 5 digits, so it is the smallest.",
    "100,020 has 2 tens and 100,002 has none, so 100,020 is the biggest."
   ],
   "skill": "Comparing big numbers",
   "id": "c3",
   "concept": "number.y5.place-value"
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
   "t": "Places",
   "steps": [
    "e0",
    "p1",
    "p2",
    "p3"
   ]
  },
  {
   "t": "Which is bigger?",
   "steps": [
    "e1",
    "p4",
    "p5"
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
