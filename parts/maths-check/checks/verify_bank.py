# Independent check of the generated questions: answers are recomputed in Python from the wording and figure only.
import json,re,statistics as st,sys
from fractions import Fraction as F
from itertools import product
from math import gcd,isqrt
Q=json.load(open('/tmp/bank.json'))
UN=r'(glims|cm²|cm³|m²|cm|km|kg|mL|L|m|°C|°|%)'
def val(s):
    s=re.sub(r',(?=\d{3})','',s).replace('−','-').strip()
    s=re.sub(r'\s*'+UN+'$','',s) if re.match(r'-?[\d.]+\s*'+UN+'$',s) else s
    s=re.sub(r'^[xn] = ','',s)
    m=re.fullmatch(r'(-?\d+) (\d+)/(\d+)',s)
    if m:return int(m[1])+F(int(m[2]),int(m[3]))
    m=re.fullmatch(r'(-?[\d.]+)(?:/(\d+))?',s)
    return F(m[1])/int(m[2] or 1) if m else s
def C(t): return re.sub(r'(?<=\d),(?=\d{3})','',t).replace('−','-')
def ev(s): return eval(re.sub(r'\d+(\.\d+)?',lambda m:f'F("{m[0]}")',s.replace('×','*').replace('÷','/')))
def only(l): assert len(l)==1,l; return l[0]
def nm(s): return [F(x) for x in re.findall(r'\d+(?:\.\d+)?',s)]
O=lambda x:[x['o'][0]]+[o[0] for o in x['o'][1:]]
def rnd(n,p): q=n/p; f=q.numerator//q.denominator; return (f+(1 if q-f>=F(1,2) else 0))*p
P={'hundred':100,'thousand':1000,'ten thousand':10000}
pl=['tenths','hundredths','thousandths']
def poly(s,L,v):
    s=C(s).replace('²','**2').replace('³','**3'); s=re.sub(r'(\d)'+L,r'\1*'+L,s); return eval(s,{L:v})
def same(x,e):
    L=re.search(r'[a-z]',e)[0]; return only([o for o in O(x) if all(poly(o,L,v)==poly(e,L,v) for v in(2,3,7,11))])
def mins(s):
    m=re.match(r'(\d+):(\d+)(?: (am|pm))?',s);h=int(m[1])
    if m[3]: h=h%12+(12 if m[3]=='pm' else 0)
    return h*60+int(m[2])
def fig(x): return x['f']
def pt(x): return x['f'][1][0][:2]
xy=lambda a,b:f'({a}, {b})'
R=[]
def r(p,f): R.append((re.compile(p),f))
r(r'What is the (\d) worth in (\d+)\?',lambda m,x:F(int(m[1])*10**(len(m[2])-1-m[2].index(m[1]))))
r(r'What is the (\d) worth in \d\.(\d+)\?',lambda m,x:f'{m[1]} {pl[m[2].index(m[1])]}')
r(r'Which number is (\d) million, (\d+) thousand and (\d+)\?',lambda m,x:F(f'{m[1]}{int(m[2]):03d}{int(m[3]):03d}'))
r(r'Which number is the largest',lambda m,x:max(map(val,O(x))))
r(r'Round ([\d.]+) to the nearest tenth',lambda m,x:rnd(F(m[1]),F(1,10)))
r(r'Round ([\d.]+) to the nearest (.*)\.',lambda m,x:rnd(F(m[1]),F(P[m[2]])))
r(r'Which is a factor pair of (\d+)',lambda m,x:only([o for o in O(x) if eval(o.replace(' and ','*'))==int(m[1])]))
r(r'Which number is not a factor of (\d+)',lambda m,x:only([val(o) for o in O(x) if int(m[1])%int(o)]))
r(r'What is (\d+)²',lambda m,x:F(m[1])**2); r(r'What is (\d+)³',lambda m,x:F(m[1])**3)
r(r'Which number times itself makes (\d+)',lambda m,x:F(isqrt(int(m[1]))))
r(r'Start at (-?\d+) and count backwards in (\d)s. Where are you after (\d) steps',lambda m,x:F(list(range(int(m[1]),-999,-int(m[2])))[int(m[3])]))
r(r'At dusk it is (\d+) °C.* it is (\d+) degrees colder',lambda m,x:F(m[1])-F(m[2]))
r(r'Work out (\d+) ÷ 1/(\d+)\.',lambda m,x:F(m[1])*F(m[2]))
r(r'Work out (.*/.*)\.$',lambda m,x:ev(re.sub(r'(\d+)/(\d+)',r'(\1/\2)',m[1])))
r(r'Work out (\d+) ÷ (\d)\.$',lambda m,x:'%s remainder %d'%(f'{int(m[1])//int(m[2]):,}',int(m[1])%int(m[2])))
r(r'Work out (.*)\.$',lambda m,x:ev(m[1]))
r(r'(\d+) dragons are going.*Each raft holds (\d)',lambda m,x:F(next(k for k in range(999) if k*int(m[2])>=int(m[1]))))
r(r'Which fraction is equal to (\d+)/(\d+)',lambda m,x:only([val(o) for o in O(x) if val(o)==F(int(m[1]),int(m[2]))]))
r(r'Which fraction is the same as (\d+) (\d+)/(\d+)',lambda m,x:F(m[1])+F(int(m[2]),int(m[3])))
r(r'What is (\d+)/(\d+) of (\d+)',lambda m,x:F(m[3])*F(int(m[1]),int(m[2])))
r(r'(\d)/(\d) of Toggle.* is (\d+) buns',lambda m,x:only([F(k) for k in range(1,500) if F(k*int(m[1]),int(m[2]))==int(m[3])]))
r(r'What is (\d+)% of (\d+)',lambda m,x:F(m[1])*F(m[2])/100)
r(r'(\d+)% of a number is (\d+)',lambda m,x:only([F(k) for k in range(1,9999) if k*int(m[1])==100*int(m[2])]))
r(r'Write (\d+)/(\d+) as a percentage',lambda m,x:F(int(m[1])*100,int(m[2])))
r(r'Write ([\d.]+) as a percentage',lambda m,x:F(m[1])*100)
r(r'has (\d) red beads for every (\d) blue beads. It has (\d+) red',lambda m,x:F(m[3])+F(m[3])/F(m[1])*F(m[2]))
r(r'Which number is equal to 10(.)\?',lambda m,x:F('1'+'0'*'⁰¹²³⁴⁵⁶⁷'.index(m[1])))
r(r'Which number is (\d) × 10⁴ \+ (\d) × 10² \+ (\d)',lambda m,x:F(f'{m[1]}0{m[2]}0{m[3]}'))
r(r'Which number is prime',lambda m,x:only([val(o) for o in O(x) if int(o)>1 and all(int(o)%k for k in range(2,int(o)))]))
r(r'highest common factor of (\d+) and (\d+)',lambda m,x:F(max(k for k in range(1,100) if int(m[1])%k==0==int(m[2])%k)))
r(r'least common multiple of (\d+) and (\d+)',lambda m,x:F(next(k for k in range(1,999) if k%int(m[1])==0==k%int(m[2]))))
r(r'lamp for (\d+) glims. Today it is (\d+)% off',lambda m,x:F(m[1])*(1-F(m[2])/100))
r(r'(\d) ropes cost ([\d.]+) glims each. You pay with (\d+)',lambda m,x:F(m[3])-F(m[1])*F(m[2]))
r(r'What number goes in the box',lambda m,x:(lambda n:n[0]+n[1]-n[2])(nm(C(x['e']))))
r(r'Which number sentence is true',lambda m,x:only([o for o in O(x) if eval(o.replace('×','*'))]))
r(r'A pattern starts (\d+), (\d+), .*What is the (\d+)th',lambda m,x:F(list(range(int(m[1]),9999,int(m[2])-int(m[1])))[int(m[3])-1]))
r(r'coordinates of point P',lambda m,x:xy(*pt(x)))
r(r'What is the value of (\d+)[a-z] \+ (\d+) when . = (\d+)',lambda m,x:F(sum([int(m[3])]*int(m[1]))+int(m[2])))
r(r'What is P when l = (\d+) and w = (\d+)',lambda m,x:F(int(m[1])+int(m[2])+int(m[1])+int(m[2])))
r(r'Solve the equation',lambda m,x:only([F(k) for k in range(-300,300) if poly(C(x['e']).split(' = ')[0],'x' if 'x' in x['e'] else 'n',k)==int(x['e'].split(' = ')[1])]))
r(r'Simplify (.*)\.$',lambda m,x:same(x,m[1]))
r(r'Which equation fits the table',lambda m,x:only([o for o in O(x) if all(poly(o[4:],'n',n)==t for n,t in zip(x['f'][2],x['f'][4]))]))
r(r'Write (\d+) (kg|L) and (\d+) (g|mL) in',lambda m,x:F(m[1])+F(int(m[3]),1000))
r(r'How many metres is (\d+) cm',lambda m,x:F(int(m[1]),100))
r(r'area of this right-angled triangle',lambda m,x:nm(x['f'][1])[0]*nm(x['f'][2])[0]/2)
r(r'rectangle (\d+) m long and (\d+) m wide',lambda m,x:F(m[1])*F(m[2]))
r(r'A box is (\d+) cm long, (\d+) cm wide and (\d+) cm high',lambda m,x:F(m[1])*F(m[2])*F(m[3]))
def rays(x):
    d,l=x['f'][1],x['f'][2]
    gap=[(d[(i+1)%len(d)]-d[i])%360 for i in range(len(l))]
    for t,g in zip(l,gap):
        if re.fullmatch(r'\d+°',t): assert int(t[:-1])==g,(t,g)
    return l,gap
r(r'sit on a straight line|all the way around a point|lines cross. What is x',lambda m,x:(lambda l,g:F(g[l.index('x')]))(*rays(x)))
r(r'lines cross. What is the value of x',lambda m,x:(lambda l,g:F(g[0],int(l[0].split('x')[0])))(*rays(x)))
r(r'lines are parallel. What is x',lambda m,x:180-F(x['f'][2][:-1]))
r(r'leaves at (.*m) and arrives at (.*m)\.',lambda m,x:'%d h %d min'%divmod(mins(m[2])-mins(m[1]),60))
r(r'starts at (\d+:\d+) and runs for (\d+) min',lambda m,x:'%02d:%02d'%divmod(mins(m[1])+int(m[2]),60))
r(r'perimeter of (\d+) cm. It is (\d+) cm long',lambda m,x:only([F(w) for w in range(1,99) if int(m[2])*2+w*2==int(m[1])]))
r(r'triangle has an area of (\d+) cm² and a base of (\d+)',lambda m,x:only([F(h) for h in range(1,99) if int(m[2])*h==2*int(m[1])]))
S={'triangular':3,'square':4,'pentagonal':5,'hexagonal':6}
def solid(m,x):
    n=S[m[2]]
    if m[3]=='pyramid': fs=[frozenset(range(n))]+[frozenset([i,(i+1)%n,'t']) for i in range(n)]
    else: fs=[frozenset((i,0) for i in range(n)),frozenset((i,1) for i in range(n))]+[frozenset([(i,0),((i+1)%n,0),(i,1),((i+1)%n,1)]) for i in range(n)]
    V=len(set().union(*fs)); f=len(fs); return F({'faces':f,'edges':V+f-2,'vertices':V}[m[1].split()[0]])
r(r'How many (.*) does a (\w+)-based (\w+) have',solid)
r(r'Which shape has (.*)\?',lambda m,x:{'exactly one':'A trapezium','four equal':'A rhombus','two pairs':'A kite','four right':'A rectangle'}[' '.join(m[1].split()[:2])])
r(r'how many times does an? (?:regular )?(\w+)',lambda m,x:F({'equilateral':3,'square':4,'pentagon':5,'hexagon':6,'octagon':8}[m[1]]))
r(r'A wing-shaped tile is (\w+)',lambda m,x:{'slid':'Translation','flipped':'Reflection','turned':'Rotation'}[m[1]])
r(r'symmetry of order (\d+)',lambda m,x:F(360,int(m[1])))
Dn=['North','East','South','West']
r(r'faces (\w+) and turns (\d+)° (\w+)\.',lambda m,x:Dn[(Dn.index(m[1].title())+(1 if m[3]=='clockwise' else -1)*int(m[2])//90)%4])
r(r'1 cm stands for (\d+) km.* are (\d+) cm',lambda m,x:F(m[1])*F(m[2]))
def tri(m,x):
    a=[int(m[i]) for i in(1,2,3)]; assert sum(a)==180
    return ('Obtuse' if max(a)>90 else 'Right-angled' if max(a)==90 else 'Acute')+' and '+{1:'equilateral',2:'isosceles',3:'scalene'}[len(set(a))]
r(r'angles of (\d+)°, (\d+)° and (\d+)°',tri)
r(r'angles are (\w+)\. One is (\d+)°',lambda m,x:F({'complementary':90,'supplementary':180}[m[1]]-int(m[2])))
def cx(z): return xy(int(z.real),int(z.imag))
r(r'reflected in the (.)-axis',lambda m,x:(lambda z:cx(z.conjugate() if m[1]=='x' else -z.conjugate()))(complex(*pt(x))))
r(r'slides (\d) to the (\w+) and (\d) (\w+)\.',lambda m,x:xy(pt(x)[0]+int(m[1])*(1 if m[2]=='right' else -1),pt(x)[1]+int(m[3])*(1 if m[4]=='up' else -1)))
r(r'rotated 90° (\w+) about',lambda m,x:cx(complex(*pt(x))*(-1j if m[1]=='clockwise' else 1j)))
def grew(m,x):
    X,Y=x['f'][1:]; g=[b-a for a,b in zip(Y,Y[1:])]; assert g.count(max(g))==1; i=g.index(max(g)); return f'Day {X[i]} to day {X[i+1]}'
r(r'grow the most',grew)
r(r'How tall was the plant on day (\d)',lambda m,x:F(x['f'][2][x['f'][1].index(int(m[1]))]))
r(r'mean of (.*)\?',lambda m,x:F(sum(nm(m[1])),len(nm(m[1]))))
r(r'range of (.*)\?',lambda m,x:max(nm(m[1]))-min(nm(m[1])))
r(r'median of (.*)\?',lambda m,x:st.median(nm(m[1])))
r(r'mode of (.*)\?',lambda m,x:only(st.multimode(nm(m[1]))))
r(r'The spinner has 8 equal sections. What is the probability of (\w)',lambda m,x:F(x['f'][1].count(m[1]),8))
r(r'has (\d) different colours, and a dice has (\d) sides',lambda m,x:F(len(list(product(range(int(m[1])),range(int(m[2])))))))
r(r'dice (\d+) times and gets a two (\d+) times',lambda m,x:F(int(m[2]),int(m[1])))
r(r'tests .* (\d+) times, then (\d+) times',lambda m,x:'The %s tests'%f'{max(int(m[1]),int(m[2])):,}')
r(r'chance of fog tomorrow is (\d+)%',lambda m,x:100-F(m[1])); r(r'chance of fog tomorrow is ([\d.]+)\.',lambda m,x:1-F(m[1]))
r(r'has (\d) gold, (\d) green and (\d) white',lambda m,x:F(100*int(m[1]),sum(int(m[i]) for i in(1,2,3))))
r(r'What is (\d+) × (\d+)\?',lambda m,x:F(m[1])*F(m[2])); r(r'What is (\d+) ÷ (\d+)\?',lambda m,x:F(m[1])/F(m[2]))
K={'measured':['wingspan','time each','mass','temperature'],'counted':['the number of'],'category':['colour','favourite','type of','flavour']}
def kind(m,x):
    k=next(k for k in K if k in m[1]); return only([o for o in O(x) if any(w in o.lower() for w in K[k])])
r(r'recorded as (.*)\?',kind)
r(r'want to show (.*)\. Which display',lambda m,x:'Time-series graph' if 'changes over' in m[1] else 'Bar graph')
r(r'there are no (.*)\. What',lambda m,x:'How much each bar is worth' if 'numbers' in m[1] else 'What each bar stands for')
bad=0;un={};cnt=0
for x in Q:
    t=C(x['t'])
    for p,f in R:
        m=p.search(t)
        if m: break
    else: un[x['id']]=t; continue
    o=O(x); vs=[val(s) for s in o]; g=f(m,x); g=val(g) if isinstance(g,str) else F(g); cnt+=1
    if [i for i,v in enumerate(vs) if v==g]!=[0] and not (x['t'].startswith('Which fraction is equal') and vs[0]==g and vs.count(g)==1) or len({str(v) for v in vs})!=4:
        bad+=1
        if bad<12: print('BAD',x['id'],x['t'],x.get('e'),o,'computed',g)
    if any(isinstance(v,F) and v<0 for v in vs) and x['id'] not in('number.negatives','number.integers.add-subtract','algebra.equations'): print('neg',x['id'],o)
print('checked',cnt,'bad',bad,'unmatched',un)
