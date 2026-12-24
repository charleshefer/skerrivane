# Independent check of the picture questions: every answer is worked out again in Python from the wording and the picture's data only.
import json,re,sys,statistics as st
from fractions import Fraction as F
Q=json.load(open(sys.argv[1] if len(sys.argv)>1 else '/tmp/pics.json'))
def C(t): return re.sub(r'(?<=\d),(?=\d{3})','',t).replace('−','-')
def num(s):
    s=C(s); s=re.sub(r' (glims|cm²|m²|cm|kg|mL|m|L|°C)$|[%°]$','',s); s=re.sub(r'^x = ','',s); s=re.sub(r'^\$','',s)
    m=re.fullmatch(r'(-?\d+) (\d+)/(\d+)',s)
    if m: return int(m[1])+F(int(m[2]),int(m[3]))
    m=re.fullmatch(r'(-?\d+)/(\d+)',s)
    if m: return F(int(m[1]),int(m[2]))
    return F(s) if re.fullmatch(r'-?\d+(\.\d+)?',s) else s
D=lambda x:F(str(x))
opts=lambda x:[x['o'][0]]+[o[0] for o in x['o'][1:]]
def one(x,ok):
    l=[o for o in opts(x) if ok(o)]; assert len(l)==1,('not exactly one right option',l); return l[0]
def ev(s): return eval(re.sub(r'\d+(\.\d+)?',lambda m:f'F("{m[0]}")',C(s).replace('×','*').replace('÷','/').replace('²','**2').replace('³','**3')))
def text(x):
    t=x['t']
    c=C(t)
    m=re.match(r'What is (\d+) × (\d+)\?',c) or re.match(r'Work out (\d+) × (\d+)\.',c)
    if m: return F(m[1])*F(m[2])
    m=re.match(r'Work out (\d+) - (\d+)\.',c)
    if m: return F(m[1])-F(m[2])
    m=re.match(r'(\d+) eggs are shared equally between (\d+) nests',c)
    if m: return F(int(m[1]),int(m[2]))
    m=re.match(r'What is (\d+)% of (\d+) glims',c)
    if m: return F(int(m[1])*int(m[2]),100)
    return more(x,c)
POLY=dict(triangle=3,square=4,rectangle=4,quadrilateral=4,pentagon=5,hexagon=6,heptagon=7,octagon=8,nonagon=9,decagon=10,dodecagon=12)
def mn(t): h,m=map(int,t.split(':')); return h*60+m
def hm(d): return f'{d//60} h {d%60} min'
LK=['Impossible','Unlikely','Even chance','Likely','Certain']
def likely(p): return 'Impossible' if p==0 else 'Certain' if p==1 else 'Even chance' if p==F(1,2) else 'Unlikely' if p<F(1,2) else 'Likely'
def ang(a): return 'Acute' if a<90 else 'Right' if a==90 else 'Obtuse' if a<180 else 'Straight' if a==180 else 'Reflex'
def near(n,p): lo=n//p*p; assert n-lo!=F(p)/2; return lo+p if n-lo>F(p)/2 else lo
def seq(e):
    a=[F(z) for z in C(e).split(', ')[:-1]]; d={y-z for z,y in zip(a,a[1:])}
    if len(d)==1: return a[-1]+d.pop()
    r={y/z for z,y in zip(a,a[1:])}; assert len(r)==1; return a[-1]*r.pop()
def true(o):
    l,g,r=re.match(r'(.*) ([<>=]) (.*)',C(o)).groups(); l,r=ev(l),ev(r); return {'<':l<r,'>':l>r,'=':l==r}[g]
WORD={'Which is closest to the height of a door?':'2 m','Which is closest to the length of a new pencil?':'18 cm','Which is closest to the width of your little finger?':'1 cm','Which is closest to the mass of an apple?':'150 g','Which is closest to the mass of a house cat?':'4 kg','Which is closest to how much a drinking glass holds?':'250 mL','Which is closest to how much a bucket holds?':'9 L','Which is closest to how long it takes to brush your teeth?':'2 minutes','Which is closest to the temperature on a hot summer day?':'28 °C','Which is closest to the length of a car?':'4 m','Which is closest to the mass of a teaspoon of sugar?':'4 g','Which is closest to the length of a football field?':'100 m',
'Two lines are always the same distance apart and never meet. What are they?':'Parallel','Two lines cross at a square corner. What are they?':'Perpendicular','What do we call the opposite sides of a rectangle?':'Parallel','What do we call two sides of a square that meet at a corner?':'Perpendicular',
'A shape is slid along without being turned.':'Translation','A shape is flipped over a line to make a mirror image.':'Reflection','A shape is turned around a fixed point.':'Rotation','A clock hand moves from 12 to 3.':'Rotation','A drawer slides straight out.':'Translation','A mountain shows upside down in a still lake.':'Reflection','A lift goes up three floors.':'Translation','A wheel spins on its hub.':'Rotation'} # meaning, not arithmetic: read through by hand
def more(x,c):
    t=x['t'];g=lambda p:re.search(p,c);I=lambda z:F(z)
    if t in WORD: return WORD[t]
    if t.endswith('What kind of move is that?'): return WORD[t[:-27]]
    if x.get('e'):
        e=C(x['e'])
        if 'comes next' in t: return seq(e)
        l=[o for o in opts(x) if true(re.sub('☐',C(o),e))]; assert len(l)==1; return l[0]
    if t=='Which number sentence is true?': return one(x,true)
    if t=='Which fraction is the largest?': return max(num(o) for o in opts(x))
    m=g(r'What is the (\d) worth in (\d+)\?')
    if m: return I(m[1])*10**(len(m[2])-1-m[2].index(m[1]))
    m=g(r'Start at (\d+) and count on in (\d+)s. Where are you after (\d) steps')
    if m: return I(m[1])+I(m[2])*I(m[3])
    m=g(r'Count in (\d+)s from (\d+). What is the (\d)')
    if m: return list(range(int(m[2]),999,int(m[1])))[int(m[3])-1]
    m=g(r'Start at (\d+) and count back (\d+)')
    if m: return I(m[1])-I(m[2])
    m=g(r'Work out ([^.]*(?:\.\d+[^.]*)*)\.$')
    if m: return ev(re.sub(r'(\d+)/(\d+)',r'(\1/\2)',m[1]).replace('−','-'))
    m=g(r'What is (\d+) ÷ (\d+)')
    if m: return I(m[1])/I(m[2])
    m=g(r'(\d+) glims are shared equally between (\d+)')
    if m: return I(m[1])/I(m[2])
    m=g(r'Round (\$?)([\d.]+) to the nearest (.*)\.')
    if m: return near(F(m[2]),{'ten':10,'hundred':100,'thousand':1000,'ten thousand':10**4,'hundred thousand':10**5,'whole number':1,'dollar':1}[m[3]])
    m=g(r'measured to the nearest centimetre. One is ([\d.]+) cm')
    if m: return near(F(m[1]),1)
    m=g(r'Which decimal is the same as (\d+)/(\d+)')
    if m: return F(int(m[1]),int(m[2]))
    m=g(r'Which (?:decimal|fraction) is the same as (\d+)%')
    if m: return F(int(m[1]),100)
    m=g(r'What is 1/(\d+) of (\d+)')
    if m: return I(m[2])/I(m[1])
    m=g(r'1/(\d) of the eggs in a nest is (\d+)')
    if m: return I(m[1])*I(m[2])
    m=g(r'Buns cost \$(\d+) a box. Toggle buys (\d+) boxes and pays with \$(\d+)')
    if m: return I(m[3])-I(m[1])*I(m[2])
    m=g(r'A lamp costs \$(\d+) and a rope costs \$(\d+)')
    if m: return I(m[1])+I(m[2])
    m=g(r'costs \$([\d.]+) and oil costs \$([\d.]+)\. .* from \$(\d+)')
    if m: return I(m[3])-F(m[1])-F(m[2])
    m=g(r'(?:rug|garden) is (\d+) m long and (\d+) m wide. What is its (\w+)')
    if m: a,b=int(m[1]),int(m[2]); return 2*(a+b) if m[3]=='perimeter' else a*b
    m=g(r'A rug is (\d+) m by (\d+) m')
    if m: return one(x,lambda o:(lambda p,q:p*q==int(m[1])*int(m[2]))(*map(int,re.findall(r'\d+',o))))
    m=g(r'Every side of a (\w+) is (\d+)')
    if m: return POLY[m[1]]*I(m[2])
    m=g(r'takes (\d+) blocks. The box holds (\d+) layers')
    if m: return I(m[1])*I(m[2])
    m=g(r'(\d+) cubes long, (\d+) cubes wide and (\d+) cubes high')
    if m: return I(m[1])*I(m[2])*I(m[3])
    m=g(r'How many degrees is (a|three|two) (full|half|quarter) turn')
    if m: return F({'a':1,'two':2,'three':3}[m[1]]*{'full':360,'half':180,'quarter':90}[m[2]])
    m=g(r'How many right angles do (\d) (square|rectangle)s')
    if m: return I(m[1])*4
    m=g(r'How many (\w+) are in (\d) (\w+)\?')
    if m: S=dict(seconds=1,minutes=60,hours=3600,days=86400,weeks=604800); return I(m[2])*F(S[m[3]],S[m[1]])
    m=g(r'starts reading at ([\d:]+) and stops at ([\d:]+)')
    if m: return hm((mn(m[2])-mn(m[1]))%720)
    m=g(r'leaves at ([\d:]+) am and lands at ([\d:]+) pm')
    if m: a,b=mn(m[1]),mn(m[2]); assert a<720; return hm(b%720+720-a)
    m=g(r'What is (\d\d):(\d\d) on a 12-hour clock')
    if m: h=int(m[1]); assert h>12; return f'{h-12}:{m[2]} pm'
    m=g(r'How many (?:sides|corners) does an? (\w+) have')
    if m: return POLY[m[1]]
    m=g(r'arrow points (\w+)\. It makes (.*) turns? (clockwise|anticlockwise)')
    if m: P=['up','right','down','left']; k={'a quarter':1,'a half':2,'three quarter':3}[m[2]]*(1 if m[3]=='clockwise' else -1); return P[(P.index(m[1])+k)%4].capitalize()
    m=g(r'Start at ([A-F])(\d) and go (.*)\. Where')
    if m:
        u,w='ABCDEF'.index(m[1]),int(m[2])
        for n,d in re.findall(r'(\d) squares? (\w+)',m[3]): n=int(n); u+={'right':n,'east':n,'left':-n,'west':-n}.get(d,0); w+={'north':n,'south':-n}.get(d,0)
        assert 0<=u<6 and 1<=w<=5; return 'ABCDEF'[u]+str(w)
    m=g(r'each boat caught: ([\d, ]+)\. In a dot plot, how many dots go above (\d)')
    if m: return m[1].split(', ').count(m[2])
    m=g(r'lengths in metres: ([\d., ]+)\. How many go in the group ([\d.]+) to ([\d.]+)')
    if m: return sum(F(m[2])<=F(z)<=F(m[3]) for z in m[1].split(', '))
    m=g(r'starts at (\d+) and goes up by (\d+) each time. What is the (\d+)th')
    if m: return list(range(int(m[1]),9999,int(m[2])))[int(m[3])-1]
    m=g(r'How many centimetres are in ([\d.]+) m')
    if m: return F(m[1])*100
    m=g(r'Which is the same as (\d+) cm')
    if m:
        def ok(o): z=re.fullmatch(r'(\d+) m(?: and (\d+) cm)?',o); return int(z[1])*100+int(z[2] or 0)==int(m[1])
        return one(x,ok)
    m=g(r'An angle measures (\d+)')
    if m: return ang(int(m[1]))
    m=g(r'net of a (\w+) prism')
    if m: return {'triangular':3,'square':4,'pentagonal':5,'hexagonal':6}[m[1]]+2
    m=g(r'dice .* How likely is (.*)\?')
    if m:
        w=m[1]; k=[int(z) for z in re.findall(r'\d',w)]
        f=(lambda n:n%2==0) if 'even' in w else (lambda n:n%2==1) if 'odd' in w else (lambda n:n<k[0]) if 'less' in w else (lambda n:n>k[0]) if 'bigger' in w else (lambda n:k[0]<=n<=k[1]) if 'from' in w else (lambda n:n in k)
        return likely(F(sum(map(f,range(1,7))),6))
    raise Exception('no solver')
def solve(x):
    t=x['t']
    if t=='Which number is the largest?': return max(num(o) for o in opts(x))
    if not x.get('f'): return text(x)
    k,*a=x['f'];i=x['id']
    if k=='picto':
        _,key,rows=a; v={n:D(c)*(num(key) if isinstance(key,str) else key or 1) for n,c in rows}
        if 'no key' in t:
            big=max(v,key=v.get); return one(x,lambda o:o.startswith('The exact number') and o.endswith(big))
        if 'washed off' in t: return F(int(re.search(r'were (\d+)',t)[1]))/sum(v.values())
        who=[n for n in v if n in t]; who.sort(key=t.index)
        if 'altogether' in t: return sum(v.values())
        if 'range' in t: return max(v.values())-min(v.values())
        if 'How many more' in t: return v[who[0]]-v[who[1]]
        assert len(who)==1; return v[who[0]]
    if k=='bars':
        labs,ys,unit,mx=a
        m=re.match(r'(\d+) dragons chose .* bar for (\w+) is not drawn',t)
        if m: assert ys[labs.index(m[2].capitalize())]==0 and ys.count(0)==1; return int(m[1])-sum(ys)
        v=dict(zip(map(str.lower,labs),ys))
        assert max(ys)<=mx
        if 'spinner' in t: assert f'{sum(ys)} times' in t; return F(v[re.search(r'probability of (\w+)',t)[1]],sum(ys))
        p,q=re.search(r'sell (\w+) than (\w+)',t).groups(); return D(v[p]-v[q])
    if k=='towers': return F(sum(a[0]),len(a[0]))
    if k=='dots':
        m=re.search(r'How many dragons caught (\d+)',t)
        if m: return a[0].count(int(m[1]))
        if 'any one dragon' in t: return max(a[0])
        if 'mode' in t: m=st.multimode(a[0]); assert len(m)==1; return D(m[0])
        return D(st.median(a[0]))
    if k=='chart':
        w={'M':6,'HTh':5,'TTh':4,'Th':3,'H':2,'T':1,'O':0,'10⁴':4,'10³':3,'10²':2,'10':1,'1':0}; return D(sum(n*10**w[h] for h,n in zip(*a)))
    if k=='numline':
        lo,hi,n,at=map(D,a[:4]); s=(at-lo)*n/(hi-lo); assert abs(s-round(s))<F(1,1000); at=lo+round(s)*(hi-lo)/n
        m=re.search(r'rounded to the nearest (.*)\?',t)
        if m: return near(at,{'hundred':100,'thousand':1000,'ten thousand':10**4,'hundred thousand':10**5}[m[1]])
        return at
    if k=='items':
        _,r,c=a
        if 'equal rows' in t: return one(x,lambda o:(lambda p,q:p*q==r*c)(*map(int,re.findall(r'\d+',o))))
        if 'square' in t: assert r==c; return one(x,lambda o:ev(o)==r*c)
        if 'bakes' in t: n=int(re.search(r'bakes (\d+)',t)[1]); return f'{n//(r*c)} trays, {n%(r*c)} left over'
        return D(r*c)
    if k=='table':
        r1,xs,r2,ys=a
        if '1 m or longer' in t: return sum(y for z,y in zip(xs,ys) if F(z.split('–')[0])>=1)
        return ys[xs.index(int(re.search(r'have (\d) pet',t)[1]))]
    if k=='coins': return F(sum(a[0]),100)
    if k=='ruler': return D(a[1]-a[0])
    if k=='angle':
        if 'kind' in t: return ang(a[0])
        near2=sorted(opts(x),key=lambda o:abs(num(o)-a[0])); assert num(near2[0])==a[0] and abs(num(near2[1])-a[0])>=60; return D(a[0])
    if k=='poly':
        n,reg,_=a
        if 'called' in t: return {v:k2 for k2,v in POLY.items() if k2 not in('square','rectangle')}[n].capitalize()
        assert reg
        if 'symmetry' in t: return D(n)
        return n*D(re.search(r'is (\d+) cm',t)[1])
    if k=='outline': return D({'rect':2,'heart':1,'arrow':1,'cross':4,'oval':2,'ell':0,'para':0,'kite':1}[a[0]])
    if k=='move':
        M={'flip':'It was flipped|Reflection','slide':'It was slid|Translation','turn':'It was turned|Rotation'}[a[1]].split('|'); return one(x,lambda o:o in M)
    if k=='cbars':
        labs,nm,d,mx=a; w=re.search(r'“(\w+)”',t)[1]; i2=labs.index(w); p=[r[i2] for r in d]
        m=re.search(r'How many more (\w+) than (\w+)',t)
        if m: return p[nm.index(m[1])]-p[nm.index(m[2])]
        m=re.match(r'(\d+) dragons .* bar for (\w+) is not',t); assert p[nm.index(m[2])]==0; return int(m[1])-sum(p)
    if k=='thermo' and 'does the thermometer show' in t: return D(a[0])
    if k=='thermo': return D(a[0])-int(re.search(r'drops (\d+)',t)[1])
    if k=='boxes':
        n,lab,_,l,*m=a
        if lab!='b': return one(x,lambda o:ev(o)==n*int(lab)+l)
        if m: # the same total for several values of b
            f=lambda o,b:eval(re.sub(r'(\d)b',r'\1*b',o),{'b':b}); return one(x,lambda o:all(f(o,b)==(n+m[0])*b+l+m[1] for b in(2,5,11)))
        return D(n*int(re.search(r'b = (\d+)',t)[1])+l)
    if k=='split': return num(a[2])+num(a[3]) if a[1]=='?' else num(a[1])-num(a[2])
    if k=='area':
        c,r,cell=a; j,q=[(j,q) for j in range(len(r)) for q in range(len(c)) if cell[j][q]=='?'][0]
        assert all(cell[y][z] in('?',r[y]*c[z]) for y in range(len(r)) for z in range(len(c))); m=re.search(r'works out ([\d,]+) × (\d+)',t); assert num(m[1])==sum(c) and int(m[2])==sum(r); return D(c[q]*r[j])
    if k=='hundred': return D(a[0]) if 'percentage' in t else F(a[0],100)
    if k=='parcels': return sum(map(num,a[0]))
    if k in('fbar','pie'):
        s=F(*a) if k=='pie' else sum(F(*p) for p in a[0]); v=num(opts(x)[0]); assert sum(num(o)==s for o in opts(x))==1; return s
    if k=='model':
        n,d,top=a[:3]
        if 'one part worth' in t: assert n==1; return num(top)/d
        assert C(top).split()[0] in C(t) or 'worth' in t; return num(top)*F(n,d)
    if k=='beads':
        s=a[0]; r=re.match(r'r+b+',s)[0]; assert s==r*(len(s)//len(r)); return int(re.search(r'(\d+) red',t)[1])*F(r.count('b'),r.count('r'))
    if k=='jump':
        def ok(o): l,r=C(o).split(' = '); assert ev(l)==ev(r); return int(l.split()[0])==a[0] and int(r)==a[1]
        return one(x,ok)
    if k=='jugs': return a[0]*num(a[1])
    if k=='tag' and a[1]=='each': return num(a[0])*int(re.search(r'do (\d)',t)[1])
    if k=='tag': return num(a[0])*(100-int(re.match(r'\d+',a[1])[0]))/100
    if k=='balance':
        L,R=a
        if '?' in R: return sum(map(int,L))-sum(int(r) for r in R if r!='?')
        n=L.count('x'); return F(int(R[0])-sum(int(l) for l in L if l!='x'),n)
    if k=='tiles':
        p,b,_=a; seq=[p*n+b for n in range(1,30)]
        if 'rule' in t: return one(x,lambda o:all(eval(re.sub(r'(\d)n',r'\1*n',o[4:]),{'n':n})==seq[n-1] for n in range(1,9)))
        return D(seq[int(re.search(r'shape (\d+)',t)[1])-1])
    if k=='grid': p=list(map(int,re.findall(r'\d+',t))); l=[z for u,v,z in a[0] if [u,v]==p]; assert len(l)==1; return 'Point '+l[0]
    if k=='scale': cap,step,lab,v=a; assert v%step==0 and v<cap; return F(v,1000) if 'litres' in t else D(v)
    if k=='shape': return D(sum(r.count('#') for r in a[0]))
    if k=='cubes': return D(sum(1 for _ in range(a[0]) for _ in range(a[1]) for _ in range(a[2])))
    if k=='clocks': 
        if '24-hour' in t: z=a[0][0][0]+720; return f'{z//60:02d}:{z%60:02d}'
        if len(a[0])==1: z=a[0][0][0]; return f'{z//60%12 or 12}:{z%60:02d}'
        d=a[0][1][0]-a[0][0][0]; assert 0<d<720 and a[0][0][0]<720; return f'{d//60} h {d%60} min'
    if k=='box':
        
        if a[1]!='?': l,w=num(a[0]),num(a[1]); return 2*(l+w) if 'around' in t else l*w
        l=num(a[0]); n=int(re.search(r'\d+',a[2])[0]); return F(n,2)-l if 'Perimeter' in a[2] else n/l
    if k=='solid': # build the solid's faces, then count
        n,pyr=a
        if 'cut face' in t: return {3:'Triangle',4:'Square',5:'Pentagon',6:'Hexagon'}[n]
        fs=[frozenset(range(n))]+([frozenset([j,(j+1)%n,'top']) for j in range(n)] if pyr else [frozenset(range(n,2*n))]+[frozenset([j,(j+1)%n,n+j,n+(j+1)%n]) for j in range(n)])
        V=set().union(*fs); E=sum(1 for i1,p in enumerate(fs) for q in fs[:i1] if len(p&q)==2); assert len(V)-E+len(fs)==2; return D(len(fs) if 'faces' in t else E if re.search('many edges',t) else len(V))
    if k=='petals': n=a[0]; s={360*j/n for j in range(n)}; return D(sum(1 for m in range(1,n+1) if {round((z+360*m/n)%360,6)%360 for z in s}=={round(z,6) for z in s}))
    if k=='map':
        if 'Which square' in t: w=re.search(r'is the (\w+) in',t)[1]; l=[(u,v) for n,u,v in a[0] if n==w]; assert len(l)==1; return 'ABCDEF'[l[0][0]]+str(l[0][1]+1)
        N=['zero','one','two','three','four','five']; (_,u,v),(_,u2,v2)=a[0]
        def ok(o):
            (n1,d1),(n2,d2)=re.findall(r'(\w+) (east|west|north|south)',o.lower()); s={'east':(1,0),'west':(-1,0),'north':(0,1),'south':(0,-1)}; n1,n2=N.index(n1),N.index(n2); return (u+n1*s[d1][0]+n2*s[d2][0],v+n1*s[d1][1]+n2*s[d2][1])==(u2,v2)
        return one(x,ok)
    if k=='tri':
        assert sum(a)==180; M=max(a); return ('Obtuse' if M>90 else 'Right-angled' if M==90 else 'Acute')+' and '+{1:'equilateral',2:'isosceles',3:'scalene'}[len(set(a))]
    if k=='bag':
        c=dict(zip(('red','blue','yellow'),a)); m=re.search(r'it is (not )?(\w+)',t) or re.search(r'to be (not )?(\w+)',t); p=F(c[m[2]],sum(a))
        if 'How likely' in t: return likely(p)
        return 1-p if m[1] else p
    raise Exception('no solver for '+k)
bad=0
for x in Q:
    try:
        s=solve(x); o=opts(x); v=[num(z) for z in o]
        if x['t'].startswith('Which is closest'): v=o
        if len(o)!=4 or len(set(v))!=4 or (num(s) if isinstance(s,str) and v is not o else s)!=v[0]: raise Exception(f'expected {s}')
    except Exception as e:
        bad+=1
        if bad<14: print('BAD',x['id'],x['t'],x.get('f'),o if 'o' in dir() else '',repr(e))
print(len(Q),'picture questions recomputed,',bad,'problems,',len({x['f'][0] for x in Q if x.get('f')}),'kinds of picture')
