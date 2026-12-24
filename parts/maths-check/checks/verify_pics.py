# Independent check of the picture questions: every answer is worked out again in Python from the wording and the picture's data only.
import json,re,sys,statistics as st
from fractions import Fraction as F
Q=json.load(open(sys.argv[1] if len(sys.argv)>1 else '/tmp/pics.json'))
def C(t): return re.sub(r'(?<=\d),(?=\d{3})','',t).replace('−','-')
def num(s):
    s=C(s); s=re.sub(r' (glims|cm²|cm|kg|L|°C)$|%$','',s); s=re.sub(r'^x = ','',s)
    m=re.fullmatch(r'(-?\d+) (\d+)/(\d+)',s)
    if m: return int(m[1])+F(int(m[2]),int(m[3]))
    m=re.fullmatch(r'(-?\d+)/(\d+)',s)
    if m: return F(int(m[1]),int(m[2]))
    return F(s) if re.fullmatch(r'-?\d+(\.\d+)?',s) else s
D=lambda x:F(str(x))
opts=lambda x:[x['o'][0]]+[o[0] for o in x['o'][1:]]
def one(x,ok):
    l=[o for o in opts(x) if ok(o)]; assert len(l)==1,('not exactly one right option',l); return l[0]
def ev(s): return eval(re.sub(r'\d+(\.\d+)?',lambda m:f'F("{m[0]}")',C(s).replace('×','*').replace('²','**2').replace('³','**3')))
def text(t):
    c=C(t)
    m=re.match(r'What is (\d+) × (\d+)\?',c) or re.match(r'Work out (\d+) × (\d+)\.',c)
    if m: return F(m[1])*F(m[2])
    m=re.match(r'Work out (\d+) - (\d+)\.',c)
    if m: return F(m[1])-F(m[2])
    m=re.match(r'(\d+) eggs are shared equally between (\d+) nests',c)
    if m: return F(int(m[1]),int(m[2]))
    m=re.match(r'What is (\d+)% of (\d+) glims',c)
    if m: return F(int(m[1])*int(m[2]),100)
    raise Exception('no solver')
def solve(x):
    t=x['t']
    if t=='Which number is the largest?' : return max(num(o) for o in opts(x))
    if not x.get('f'): return text(t)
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
        labs,ys,unit,mx=a; v=dict(zip(map(str.lower,labs),ys))
        assert max(ys)<=mx
        if 'spinner' in t: assert f'{sum(ys)} times' in t; return F(v[re.search(r'probability of (\w+)',t)[1]],sum(ys))
        p,q=re.search(r'sell (\w+) than (\w+)',t).groups(); return D(v[p]-v[q])
    if k=='towers': return F(sum(a[0]),len(a[0]))
    if k=='dots':
        if 'mode' in t: m=st.multimode(a[0]); assert len(m)==1; return D(m[0])
        return D(st.median(a[0]))
    if k=='chart':
        w={'M':6,'HTh':5,'TTh':4,'Th':3,'H':2,'T':1,'O':0,'10⁴':4,'10³':3,'10²':2,'10':1,'1':0}; return D(sum(n*10**w[h] for h,n in zip(*a)))
    if k=='numline':
        lo,hi,n,at=map(D,a[:4]); s=(at-lo)*n/(hi-lo); assert s.denominator==1
        if 'thousand' in t: assert at%1000!=500; return (at+500)//1000*1000
        return at
    if k=='items':
        _,r,c=a
        if 'equal rows' in t: return one(x,lambda o:(lambda p,q:p*q==r*c)(*map(int,re.findall(r'\d+',o))))
        if 'square' in t: assert r==c; return one(x,lambda o:ev(o)==r*c)
        if 'bakes' in t: n=int(re.search(r'bakes (\d+)',t)[1]); return f'{n//(r*c)} trays, {n%(r*c)} left over'
        return D(r*c)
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
    if k=='scale': cap,step,lab,v=a; assert v%step==0 and v<cap; return F(v,1000)
    if k=='shape': return D(sum(r.count('#') for r in a[0]))
    if k=='cubes': return D(sum(1 for _ in range(a[0]) for _ in range(a[1]) for _ in range(a[2])))
    if k=='clocks': d=a[0][1][0]-a[0][0][0]; assert 0<d<720 and a[0][0][0]<720; return f'{d//60} h {d%60} min'
    if k=='box':
        l=num(a[0]); n=int(re.search(r'\d+',a[2])[0]); return F(n,2)-l if 'Perimeter' in a[2] else n/l
    if k=='solid': # build the solid's faces, then count
        n,pyr=a; fs=[frozenset(range(n))]+([frozenset([j,(j+1)%n,'top']) for j in range(n)] if pyr else [frozenset(range(n,2*n))]+[frozenset([j,(j+1)%n,n+j,n+(j+1)%n]) for j in range(n)])
        V=set().union(*fs); E=sum(1 for i1,p in enumerate(fs) for q in fs[:i1] if len(p&q)==2); assert len(V)-E+len(fs)==2; return D(len(fs) if 'faces' in t else E if 'edges does' in t else len(V))
    if k=='petals': n=a[0]; s={360*j/n for j in range(n)}; return D(sum(1 for m in range(1,n+1) if {round((z+360*m/n)%360,6)%360 for z in s}=={round(z,6) for z in s}))
    if k=='map':
        if 'Which square' in t: w=re.search(r'is the (\w+) in',t)[1]; l=[(u,v) for n,u,v in a[0] if n==w]; assert len(l)==1; return 'ABCDEF'[l[0][0]]+str(l[0][1]+1)
        N=['zero','one','two','three','four','five']; (_,u,v),(_,u2,v2)=a[0]
        def ok(o):
            (n1,d1),(n2,d2)=re.findall(r'(\w+) (east|west|north|south)',o.lower()); s={'east':(1,0),'west':(-1,0),'north':(0,1),'south':(0,-1)}; n1,n2=N.index(n1),N.index(n2); return (u+n1*s[d1][0]+n2*s[d2][0],v+n1*s[d1][1]+n2*s[d2][1])==(u2,v2)
        return one(x,ok)
    if k=='tri':
        assert sum(a)==180; M=max(a); return ('Obtuse' if M>90 else 'Right-angled' if M==90 else 'Acute')+' and '+{1:'equilateral',2:'isosceles',3:'scalene'}[len(set(a))]
    if k=='bag': c=dict(zip(('red','blue','yellow'),a)); m=re.search(r'it is (not )?(\w+)',t); p=F(c[m[2]],sum(a)); return 1-p if m[1] else p
    raise Exception('no solver for '+k)
bad=0
for x in Q:
    try:
        s=solve(x); o=opts(x); v=[num(z) for z in o]
        if len(o)!=4 or len(set(v))!=4 or (num(s) if isinstance(s,str) else s)!=v[0]: raise Exception(f'expected {s}')
    except Exception as e:
        bad+=1
        if bad<9: print('BAD',x['id'],x['t'],x.get('f'),o if 'o' in dir() else '',repr(e))
print(len(Q),'picture questions recomputed,',bad,'problems,',len({x['f'][0] for x in Q if x.get('f')}),'kinds of picture')
