// Works out whether an answer is right and, if not, which mistake was made.
window.makeMarking = (D, get) => {
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b),same=(p,q)=>p[0]*q[1]===q[0]*p[1];
const read=q=>{const g=p=>(get(`${q.id}-${p}`)||'').trim();if(q.k==='cmp'){const c=get(q.id+'-c');return c==null?{empty:1}:{choice:c}}
 const n=g('n').replace(/[, ]/g,'');const N=x=>/^-?\d+(\.\d+)?$/.test(x.replace('−','-'))?+x.replace('−','-'):null;if(q.k==='num')return n===''?{empty:1}:N(n)===null?{bad:'Use digits only.'}:{num:N(n)};
 if(q.k==='pair'){const e=g('d').replace(/[, ]/g,'');return n===''&&e===''?{empty:1}:n===''||e===''?{bad:'Fill in both boxes.'}:N(n)===null||N(e)===null?{bad:'Use digits only.'}:{num:N(n),b:N(e)}}
 if(q.k==='div'){const e=g('d');return n===''&&e===''?{empty:1}:n===''?{bad:'Fill in the first box too.'}:/^\d+$/.test(n)&&/^\d*$/.test(e)?{num:+n,rem:+e}:{bad:'Use digits only.'}}
 if(q.k==='miss')return n===''?{empty:1}:/^\d+$/.test(n)?{num:+n}:{bad:'Use a whole number in the box.'};
 const w=g('w'),d=g('d');if(!w&&!n&&!d)return{empty:1};if(![w,n,d].every(x=>/^\d*$/.test(x)))return{bad:'Use whole numbers only, one in each box.'};
 if((n==='')!==(d===''))return{bad:'A fraction needs a top number and a bottom number.'};if(n===''){return{p:[+w,1],w:+w,n:0,d:1}}
 if(+d===0)return{bad:'The bottom number can’t be 0. You can’t cut something into 0 pieces.'};return{p:[+w*+d+ +n,+d],w:+w,n:+n,d:+d}};
// returns [status, message]; status ok | part | no
const judge=(q,a)=>{
 if(q.k==='miss'){if(a.num===q.ans)return['ok',''];const top=q.y[0]===null,add=top?q.x[0]+q.y[1]-q.x[1]:q.x[1]+q.y[0]-q.x[0];
  return['no',a.num===add?'It looks like you added the same amount to the top and bottom. That changes the size of the fraction. You need to multiply both by the same number.':'Not quite. Work out what one number was multiplied by, then multiply the other number by the same thing.']}
 if(q.k==='num'){const v=a.num,A=q.ans;if(v===A)return['ok',''];if(Math.abs(v-A)<1e-9)return['ok',''];if(q.why&&q.why[v])return['no',...[].concat(q.why[v])];
  if(q.mul){const[x,y]=q.mul;if(v===x+y)return['no','You added them. This one needs multiplying.'];if([(x+1)*y,(x-1)*y,x*(y+1),x*(y-1)].includes(v))return['no','So close. You are one group out. Count the groups again.'];
   if(x>9&&y>9&&v===(x-x%10)*(y-y%10)+(x%10)*(y%10))return['no','You multiplied the tens together and the ones together. There are two more parts: tens times ones, both ways.'];
   if(Math.max(x,y)>9&&v>0&&(v*10===A||v===A*10))return['no','The digits are right but the size is out by ten times. Check your zeros.']}
  if(q.col){const[x,o,y]=q.col,X=String(x).padStart(8,'0'),Y=String(y).padStart(8,'0'),dig=f=>+[...X].map((c,i)=>f(+c,+Y[i])).join('');
   if(o==='+'&&v===dig((c,d)=>(c+d)%10))return['no','Every column is added correctly, but the carried ones went missing. When a column makes 10 or more, carry 1 to the next column.'];
   if(o==='−'&&v===dig((c,d)=>Math.abs(c-d)))return['no','In some columns you took the top digit away from the bottom one. When the top digit is too small, swap 1 from the column to its left for 10.'];
   if(v===(o==='+'?x-y:x+y))return['no',o==='+'?'You subtracted. This one needs adding.':'You added. This one needs subtracting.'];
   if(o==='+'&&v<Math.max(x,y))return['no','You are adding, so the answer must be bigger than both numbers.'];if(o==='−'&&v>x)return['no','You are taking away, so the answer must be smaller than the number you started with.'];
   if([10,100,1000,10000].includes(Math.abs(v-A)))return['no','Just one column is out by 1. Check your carrying and swapping.']}
  return['no',q.fix||'Not quite. Go back through it one step at a time.']}
 if(q.k==='div'){const[T,d]=q.div,Z=Math.floor(T/d),W=T%d;if(a.num===Z&&a.rem===W)return['ok',''];if(a.num*d+a.rem===T&&a.rem>=d)return['no',`There is enough left over for another share. The leftover has to be smaller than ${d}.`];
  if(a.num===Z)return['no','The first number is right. Now check how many are left over.'];if(q.why&&q.why[a.num])return['no',q.why[a.num]];
  return['no',`Test it: ${a.num} × ${d}${a.rem?` + ${a.rem}`:''} makes ${a.num*d+a.rem}, but you started with ${T}.`]}
 if(q.k==='pair'){const[x,y]=q.ans;if(a.num===x&&a.b===y)return['ok',''];if(q.why&&q.why[a.num+','+a.b])return['no',...[].concat(q.why[a.num+','+a.b])];
  if(q.xy){if(a.num===y&&a.b===x)return['no','You have the right two numbers the other way round. Go along first, then up or down.','swapped x and y'];if(Math.abs(a.num)===Math.abs(x)&&Math.abs(a.b)===Math.abs(y))return['no','The sizes are right. Check the signs: left of 0 and below 0 are negative.','got a negative sign wrong'];if(a.num===x||a.b===y)return['no',`The ${a.num===x?'first':'second'} number is right. Count the other one again from 0.`]}
  return['no',q.fix||'Not quite. Go back through it one step at a time.']}
 if(q.k==='cmp'&&q.why&&a.choice!==q.ans&&q.why[a.choice])return['no',...[].concat(q.why[a.choice])];
 if(q.k==='cmp'&&q.xy&&a.choice!==q.ans){const P=i=>q.names[i].replace(/[()]/g,'').replace(/−/g,'-').split(', ').map(Number),[x,y]=P(q.ans),[u,v]=P(a.choice);if(u===y&&v===x)return['no','You went up first. The first number is how far along to go, and the second is how far up or down.','swapped x and y'];if(Math.abs(u)===Math.abs(x)&&Math.abs(v)===Math.abs(y))return['no','Right distance, wrong direction. A negative first number means left, and a negative second number means down.','got a negative sign wrong'];return['no',`You tapped ${q.names[a.choice]}. Start at 0 each time. Go along by the first number, then up or down by the second.`]}
 if(q.k==='cmp'){if(a.choice===q.ans)return['ok',''];return['no',q.no?q.no:a.choice===2?'They are close, but not equal. Give them the same bottom number and compare the tops.':'Bigger numbers don’t always make a bigger fraction. Give them the same bottom number, then compare the tops.']}
 if(q.rule==='between'){const[n,d]=a.p;if(2*n<=d)return['no',2*n===d?'That is exactly [1/2]. It has to be bigger.':'That is smaller than [1/2].'];if(3*n>=2*d)return['no',3*n===2*d?'That is exactly [2/3]. It has to be smaller.':'That is bigger than [2/3].'];return['ok','']}
 const simple=gcd(a.n,a.d)===1&&!(a.w&&a.n>=a.d);
 if(same(a.p,q.ans)){if(simple)return['ok',''];return['part',q.k==='simp'&&same(a.p,q.x)&&a.n===q.x[0]?'That is the fraction you started with. Divide the top and bottom by the same number.':'Right amount! It isn’t in its simplest form yet, so tidy it up.']}
 if(q.k==='name'){const[n,d]=q.shade;return['no',same(a.p,[d,n])?'Those are the right two numbers, but they have swapped places. The number of slices altogether goes on the bottom.':same(a.p,[n,d-n])?'You compared the coloured slices with the plain ones. The bottom number counts every slice, coloured and plain.':same(a.p,[d-n,d])?'That is the part that is not coloured.':'Not quite. Count all the slices, then count the coloured ones.']}
 const v=a.p[0]/a.p[1],t=q.ans[0]/q.ans[1];
 if(q.k==='simp')return['no','That is a different amount. Make sure you divide the top and the bottom by the same number.'];
 if(q.rule==='small')return['no',same(a.p,[11,12])?'Very close! That is one of the two best pairings. Try swapping the bottom numbers.':v<t?'That is smaller than any total you can make. Check your adding.':'You can get a smaller total than that. Which digits should go on the bottom?'];
 if(q.rule==='tank')return['no',same(a.p,[11,12])?'You added the two fractions. The part they used is the difference between them.':'Not quite. Compare how full the tank was before and after, using twelfths.'];
 const[x,y]=[q.x,q.y],s=q.o==='+'?1:-1,m=lcm(x[1],y[1]),plain=(n,d)=>d>0&&n>0&&same(a.p,[n,d]);
 const oth=[x[0]*y[1]-s*y[0]*x[1],x[1]*y[1]];
 const wx=Math.floor(x[0]/x[1]),wy=Math.floor(y[0]/y[1]),fx=x[0]%x[1],fy=y[0]%y[1];
 if(oth[0]>0&&same(a.p,oth))return['no',s>0?'It looks like you subtracted. This one is an adding question.':'It looks like you added. This one is a subtracting question.'];
 if(plain(x[0]+s*y[0],x[1]+s*y[1])||(s>0&&(wx||wy)&&plain((wx+wy)*(x[1]+y[1])+fx+fy,x[1]+y[1])))return['no',s>0?D.story.mistake:'It looks like you subtracted the tops and subtracted the bottoms. Make the pieces the same size first.'];
 if([m,x[1]*y[1]].some(z=>plain(x[0]+s*y[0],z)||((wx||wy)&&plain((wx+s*wy)*z+fx+s*fy,z))))return['no','You found a good bottom number, but the tops need to change too. When you multiply the bottom, multiply the top by the same number.'];
 if(v<t&&Number.isInteger(+(t-v).toFixed(9)))return['no','The fraction part is right, but a whole has gone missing. Count the wholes again.'];
 if(s>0&&v<=Math.max(x[0]/x[1],y[0]/y[1]))return['no','You are adding, so the answer must be bigger than both numbers you started with. Yours isn’t.'];
 if(s<0&&v>=x[0]/x[1])return['no','You are subtracting, so the answer must be smaller than the number you started with. Yours isn’t.'];
 return['no','Not quite. Check that you gave both fractions the same bottom number, and that you changed the tops to match.']};
// plain-text record of an answer for the grown-up report
const plain_=s=>s.replace(/⬜/g,'?').replace(/\[([^\]]+)\]/g,'$1'),f2=([n,d])=>{const g=gcd(n,d),w=Math.floor(n/d);n=n%d/g;d/=g;return n?(w?w+' ':'')+n+'/'+d:''+w};
const SLIPS=[['added the same amount to the top','added to the top and bottom instead of multiplying'],['D.mistake','added the bottom numbers'],['subtracted the bottoms','subtracted the bottom numbers'],
['the tops need to change too','changed the bottom number but not the top'],['a whole has gone missing','lost a whole'],['You subtracted. This one needs adding','subtracted instead of adding'],['It looks like you subtracted. This','subtracted instead of adding'],['You added. This one needs subtracting','added instead of subtracting'],['It looks like you added. This','added instead of subtracting'],['You added the two fractions','added instead of subtracting'],
['fraction you started with','did not simplify'],['isn’t in its simplest form','did not finish simplifying'],['have swapped places','swapped the top and bottom numbers'],['compared the coloured slices','compared the part with the rest instead of the whole'],['part that is not coloured','gave the part that was not coloured'],
['makes smaller slices','thought a bigger bottom number means a bigger fraction'],['makes smaller pieces','thought a bigger bottom number means a bigger fraction'],
['You added them. This one needs multiplying','added instead of multiplying'],['one group out','was one group out in a times table'],['You need one more','was one group out in a times table'],['That is one too many on','was one group out in a times table'],['one 9 too many','was one group out in a times table'],['two more parts','left out two of the four parts when multiplying'],['out by ten times','was out by ten times'],
['carried ones went missing','forgot to carry'],['took the top digit away','took the smaller digit from the bigger one instead of swapping'],['column is out by 1','was out by one in a single column'],['enough left over for another','left a remainder that was too big'],['Two tens were left over','did not share the leftover tens'],['check how many are left over','got the remainder wrong'],
['got nothing, so it needs a 0','left out a zero'],['The hundreds place is empty','left out a zero'],['skip it.','left out a zero'],['That is the digit.','gave the digit, not what it is worth'],['one place out','was one place out in place value'],['Ten thousands are one place','was one place out in place value'],['The 9 turned over','forgot to carry'],['The 45 goes inside','wrote each part of the number out in full'],['Line the numbers up','lined up the wrong columns']];
const detail=(q,a,ok,msg,slip)=>{const F=x=>f2(x),t=plain_(q.text||''),o={};
 o.question=q.rep?plain_(q.rep):q.k==='miss'?`${F(q.x)} = ${q.y[0]??'?'}/${q.y[1]??'?'}`:q.k==='simp'?`Write ${q.x.join('/')} in its simplest form`:q.k==='name'?`What fraction is coloured, when ${q.shade[0]} of ${q.shade[1]} equal slices are?`:q.k==='cmp'?`${t} (${q.opts?q.opts.map(plain_).join(' or '):[...[q.x,q.y].map(x=>x.join('/')),'equal'].join(' or ')})`:q.k==='op'&&(!t||/^\d/.test(t))?`${t||`${q.x.join('/')} ${q.o} ${q.y.join('/')}`} = ?`:t;
 const ch=i=>q.names?q.names[i]:q.opts?plain_(q.opts[i]):i===2?'equal':(i?q.y:q.x).join('/');
 o.given=a.empty?'left blank':a.bad?'not a complete answer':q.k==='cmp'?ch(a.choice):q.k==='pair'?`${a.num}, ${a.b}`:q.k==='div'?`${a.num} remainder ${a.rem}`:'num'in a?''+a.num:a.n?`${a.w?a.w+' ':''}${a.n}/${a.d}`:''+a.w;
 o.expected=q.rule==='between'?'any fraction between them, such as 7/12':q.k==='cmp'?ch(q.ans):q.k==='div'?`${q.ans[0]} remainder ${q.ans[1]}`:q.k==='pair'?q.ans.join(', '):Array.isArray(q.ans)?F(q.ans):''+q.ans;
 if(!ok&&slip)o.slip=slip;else if(!ok&&msg){const s=msg===D.story.mistake?SLIPS[1]:SLIPS.find(x=>msg.includes(x[0]));if(s)o.slip=s[1]}return o};
return {read,judge,gcd,detail};
};
