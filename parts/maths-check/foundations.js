// Groundwork from Year 5, asked only when a Year 6 topic was missed. Ids match curriculum/foundations.json.
// First option is correct. `needs` is asked next if this one is missed too.
const FOUNDATIONS = [
{id:"number.y5.place-value",s:"Number",t:"Reading big numbers",needs:[],tip:"Write the numbers in place value columns. The one that reaches furthest left is the largest.",
 m:{dig:"looking at the first digits before counting the places",col:"naming the wrong column",face:"giving the digit and not what it is worth"},
 q:[{t:"Which number is the largest?",o:["103,200",["99,999","dig"],["98,765","dig"],["100,900",""]],w:"103,200 and 100,900 both reach the hundred thousands. 3 thousands is more than 0 thousands."},
    {t:"What is the 7 worth in 472,305?",o:["70,000",["7,000","col"],["700,000","col"],["7","face"]],w:"From the right the columns are ones, tens, hundreds, thousands, ten thousands. The 7 is in the ten thousands."}]},
{id:"number.y5.add-subtract",s:"Number",t:"Adding and subtracting big numbers",needs:["number.y5.place-value"],tip:"Line the ones up under the ones. Go one column at a time, from the right.",
 m:{carry:"losing a carried or exchanged amount",line:"lining the numbers up on the left instead of the right",swap:"taking the smaller digit from the larger one, whichever is on top"},
 q:[{t:"Work out 23,480 + 6,750.",o:["30,230",["29,230","carry"],["29,130","carry"],["90,980","line"]],w:"23,480 + 6,000 = 29,480, and 750 more is 30,230."},
    {t:"Work out 40,200 − 3,650.",o:["36,550",["43,450","swap"],["37,550","carry"],["3,700","line"]],w:"40,200 − 3,000 = 37,200, and 650 less is 36,550."}]},
{id:"number.y5.times-tables",s:"Number",t:"Times tables to 12",needs:[],tip:"Pick two tricky facts a day. Build each one from a fact you already know, such as 7 × 8 from 7 × 4 doubled.",
 m:{near:"landing on a neighbouring fact",sub:"subtracting instead of dividing"},
 q:[{t:"What is 7 × 8?",o:["56",["48","near"],["63","near"],["54",""]],w:"7 × 4 = 28, and double 28 is 56."},
    {t:"What number goes in the box?",e:"☐ × 12 = 108",o:["9",["8","near"],["10","near"],["96","sub"]],w:"10 × 12 = 120, and one 12 less is 108. So it is 9."}]},
{id:"number.y5.multiply",s:"Number",t:"Multiplying two-digit numbers",needs:["number.y5.times-tables"],tip:"Draw a box split into tens and ones both ways. Fill in all four parts, then add them.",
 m:{zero:"treating the tens digit as if it were ones",part:"multiplying only tens by tens and ones by ones",carry:"losing a carried amount",skip:"skipping the zero in the middle of a number"},
 q:[{t:"Work out 34 × 26.",o:["884",["272","zero"],["624","part"],["874","carry"]],w:"34 × 20 = 680 and 34 × 6 = 204. Together that is 884."},
    {t:"Work out 1,206 × 4.",o:["4,824",["4,804","carry"],["504","skip"],["4,864",""]],w:"1,200 × 4 = 4,800 and 6 × 4 = 24. Together that is 4,824."}]},
{id:"number.y5.divide",s:"Number",t:"Dividing by one digit",needs:["number.y5.times-tables"],tip:"Ask how many whole groups fit, then check the leftover is smaller than the number you divide by.",
 m:{round:"rounding up and losing the remainder",rem:"leaving a remainder big enough for another group",carry:"not carrying the leftover into the next column",zero:"losing or misplacing a zero in the answer"},
 q:[{t:"Toggle packs 295 buns into bags of 4. How many full bags, and how many buns are left over?",o:["73 bags, 3 left over",["74 bags, 0 left over","round"],["72 bags, 7 left over","rem"],["71 bags, 1 left over","carry"]],w:"4 × 73 = 292, and 295 − 292 = 3."},
    {t:"Work out 816 ÷ 8.",o:["102",["12","zero"],["120","zero"],["101",""]],w:"800 ÷ 8 = 100 and 16 ÷ 8 = 2. Together that is 102."}]},
{id:"number.y5.decimals",s:"Number",t:"Tenths and hundredths",needs:["number.y5.place-value"],tip:"Think of money: 0.3 of a glim is 30 sparks, and 0.27 is 27 sparks.",
 m:{long:"thinking a decimal with more digits is bigger",line:"not lining up the decimal points"},
 q:[{t:"Which number is the largest?",o:["0.3",["0.27","long"],["0.19","long"],["0.08",""]],w:"0.3 is 30 hundredths, which is more than 27 hundredths."},
    {t:"Work out 1.4 + 0.25.",o:["1.65",["1.29","line"],["0.39","line"],["3.9","line"]],w:"1.4 is the same as 1.40, and 1.40 + 0.25 = 1.65."}]},
{id:"number.y5.fractions",s:"Number",t:"Fraction families",needs:["number.y5.times-tables"],tip:"Fold a strip of paper into thirds, then fold it again. The same amount now has a new name.",
 m:{add:"adding the same number to the top and bottom instead of multiplying",both:"adding or multiplying the bottoms when the pieces are already the same size"},
 q:[{t:"Which fraction is equal to 2/3?",o:["8/12",["3/4","add"],["5/6","add"],["4/9",""]],w:"Multiply the top and bottom by 4: 2 × 4 = 8 and 3 × 4 = 12."},
    {t:"Work out 2/5 + 1/5.",o:["3/5",["3/10","both"],["3/25","both"],["1/5",""]],w:"2 fifths and 1 more fifth make 3 fifths."}]},
{id:"number.y5.parts-of-amounts",s:"Number",t:"Finding part of an amount",needs:["number.y5.divide","number.y5.fractions"],tip:"Share the amount into equal parts first. Then count how many of those parts you need.",
 m:{one:"finding one part and stopping there",half:"dividing by the top number of the fraction",sub:"treating a percentage as a plain number"},
 q:[{t:"What is 2/3 of 24?",o:["16",["8","one"],["12","half"],["36","half"]],w:"24 ÷ 3 = 8, and two of those parts make 16."},
    {t:"What is 10% of 90 glims?",o:["9 glims",["80 glims","sub"],["10 glims","sub"],["45 glims",""]],w:"10% is one tenth, and 90 ÷ 10 = 9."}]}
];
// Which groundwork to look at when a Year 6 topic is missed (our inference).
const STEP_BACK = {"Y6-N1":["number.y5.decimals"],"Y6-N2":["number.y5.multiply","number.y5.divide"],"Y6-N3":["number.y5.times-tables"],"Y6-N4":["number.y5.fractions"],"Y6-N5":["number.y5.parts-of-amounts"],"Y6-A1":["number.y5.add-subtract"],"Y6-A2":["number.y5.times-tables"],"Y6-M1":["number.y5.decimals"],"Y6-M2":["number.y5.multiply"],"Y6-G1":["number.y5.add-subtract"],"Y6-S1":["number.y5.divide"],"Y6-P1":["number.y5.fractions"]};
for (const f of FOUNDATIONS) { f.y = 5; f.pre = f.needs; f.q.forEach((q) => { q.c = f.id; }); }
if (typeof module !== "undefined") module.exports = { FOUNDATIONS, STEP_BACK };
