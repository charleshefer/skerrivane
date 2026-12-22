# Recomputes each answer from the numbers in the question text (or figure), without looking at the key.
import json,re,math,statistics as st
from fractions import Fraction as F
from itertools import product
C=json.load(open('/tmp/q.json'))+json.load(open('/tmp/f.json'))
def val(s):
    s=s.replace(',','').replace('−','-').replace('$','').strip()
    m=re.fullmatch(r'(-?\d+) (\d+)/(\d+)',s)
    if m:return int(m[1])+F(int(m[2]),int(m[3]))
    m=re.fullmatch(r'(?:[a-z] = )?(-?[\d.]+)(?:/(\d+))?\s*(%|°C|°|cm²|cm³|cm|g|cups|glims)?',s)
    if not m:return s
    v=F(m[1])/int(m[2] or 1); return v/100 if m[3]=='%' else v
def nums(q):
    if 'n' in q:return [F(x) for x in q['n']]
    t=(q['t']+' '+q.get('e','')).replace(',','') if not re.search(r'\d, \d',q['t']) else (q['t']+' '+q.get('e',''))
    t=t.replace('−','-'); t=re.sub(r'(?<=\w) - (?=\w)',' ~ ',t)
    return [F(x) for x in re.findall(r'-?\d+/\d+|-?\d+\.\d+|-?\d+',t)]
def ev(s):
    s=s.replace('−','-').replace('×','*').replace('÷','/')
    return eval(re.sub(r'\d+(\.\d+)?',lambda m:f'F("{m[0]}")',s))
def expr(q): return ev(re.search(r'Work out (.*?)\.(?: |$)',q['t'])[1])
def fracexpr(q):
    s=re.search(r'Work out (.*?)\.$',q['t'])[1]
    return ev(re.sub(r'(\d+)/(\d+)',r'(\1/\2)',s))
def solve(lhs,r=range(-500,500)): return [F(x) for x in r if lhs(x)]
def one(l): assert len(l)==1,l; return l[0]
def opts(q): return [q['o'][0]]+[o[0] for o in q['o'][1:]]
def true_sentences(q):
    out=[]
    for o in opts(q):
        a,op,b=re.match(r'(.*) ([<>]) (.*)',o).groups(); a,b=ev(a),ev(b)
        if (a<b if op=='<' else a>b): out.append(o)
    return one(out)
def fit(q,f):  # rule options tested on the table
    xs,ys=q['f'][2],q['f'][4]; return one([o for o in opts(q) if all(f(o,x)==y for x,y in zip(xs,ys))])
def words(o,x):
    a=re.match(r'Add (\d+)',o)
    if a:return x+int(a[1])
    n=[int(k) for k in re.findall(r'\d+',o)]; return x*n[0]+(n[1] if len(n)>1 else 0)
def eqn(o,n): return eval(re.sub(r'(\d)n',r'\1*n',o.split('=')[1]),{'n':n})
def poly(s,x): return eval(re.sub(r'(\d)([a-z])',r'\1*\2',s.replace('−','-').replace('²','**2').replace('³','**3')),{'x':x,'b':x})
def same_poly(q):
    e=re.search(r'Simplify (.*)\.$',q['t'])[1]; return one([o for o in opts(q) if all(poly(o,x)==poly(e,x) for x in (2,3,7,11))])
def mins(s): h,m=map(int,s.split(':'));return h*60+m
def lcm_scan(a,b): return next(k for k in range(1,9999) if k%a==0 and k%b==0)
def hcf_scan(a,b): return max(k for k in range(1,100) if a%k==0 and b%k==0)
def rot_cw(x,y): z=complex(x,y)*complex(0,-1); return f'({int(z.real)}, {int(z.imag)})'.replace('-','−')
def tri(a,b,c):
    A='Obtuse' if max(a,b,c)>90 else 'Right-angled' if max(a,b,c)==90 else 'Acute'
    return A+' and '+{1:'equilateral',2:'isosceles',3:'scalene'}[len({a,b,c})]
def frac_out(s,good): return F(sum(1 for x in s if good(x)),len(s))
A={
'Y6-N1':[lambda q:max(map(val,opts(q))),lambda q:F(math.floor(nums(q)[0]*10+F(1,2)),10),lambda q:'7 '+['tenths','hundredths','thousandths'][str(float(nums(q)[1])).split('.')[1].index('7')]],
'Y6-N2':[expr,lambda q:'%d each, %d left over'%divmod(*map(int,nums(q)[:2])),lambda q:F(min(v for v in range(200) if v*nums(q)[1]>=nums(q)[0]))],
'Y6-N3':[expr]*3,
'Y6-N4':[fracexpr,fracexpr,lambda q:nums(q)[0]+nums(q)[1]],
'Y6-N5':[lambda q:nums(q)[0]*nums(q)[1],lambda q:nums(q)[0]*nums(q)[1]/100,lambda q:nums(q)[0]],
'Y6-A1':[lambda q:(lambda n:one(solve(lambda b:n[0]+n[1]==b+n[2])))(nums(q)),true_sentences,lambda q:(lambda n:one(solve(lambda b:F(b)/n[0]==n[1])))(nums(q))],
'Y6-A2':[lambda q:F(len({(x,0,'h') for x in range(10)}|{(x,1,'h') for x in range(10)}|{(x,0,'v') for x in range(11)})),lambda q:fit(q,words),lambda q:F(list(range(8,999,6))[10-1])],
'Y6-M1':[lambda q:nums(q)[0]*1000,lambda q:'%d h %d min'%divmod(mins('13:20')-mins('10:45'),60),lambda q:'%02d:%02d'%divmod(mins('19:50')+95,60)],
'Y6-M2':[lambda q:nums(q)[0]*nums(q)[1]/2,lambda q:F(len(list(product(range(6),range(4),range(3))))),lambda q:one([F(2*(8+w)) for w in range(1,99) if 8*w==48])],
'Y6-G1':[lambda q:180-nums(q)[0],lambda q:360-sum(nums(q)),lambda q:180-(180-nums(q)[0])],
'Y6-G2':[lambda q:F(sum(1 for k in range(4) if (lambda w,h:(w,h) if k%2==0 else (h,w))(3,2)==(3,2))),None,None],
'Y6-S1':[lambda q:F(sum(nums(q)),4),lambda q:max(nums(q))-min(nums(q)),lambda q:(lambda x,y:max((y[i+1]-y[i],f'Day {x[i]} to day {x[i+1]}') for i in range(4))[1])(q['f'][1],q['f'][2])],
'Y6-P1':[lambda q:frac_out(q['f'][1],lambda c:c=='r'),lambda q:F(len(list(product('HT',range(1,7))))),lambda q:frac_out('rrgggbbbbb',lambda c:c!='g')],
'Y7-N1':[lambda q:nums(q)[0]+nums(q)[1],lambda q:one([o for o in opts(q) if (lambda v:v==sorted(v))([int(x.replace('−','-')) for x in o.split(', ')])]),expr],
'Y7-N2':[lambda q:one([val(o) for o in opts(q) if sum(1 for k in range(1,200) if val(o)%k==0)==2]),lambda q:F(hcf_scan(*nums(q))),lambda q:F(lcm_scan(*nums(q)))],
'Y7-N3':[fracexpr]*3,'Y7-N4':[expr]*3,
'Y7-N5':[lambda q:nums(q)[0]*(100-nums(q)[1])/100,lambda q:one([F(x) for x in range(1,999) if F(40*x,100)==28]),lambda q:nums(q)[0]],
'Y7-N6':[lambda q:nums(q)[2]/nums(q)[0]*nums(q)[1],lambda q:one([F(3*g) for g in range(99) if 7*g==28]),lambda q:nums(q)[1]/nums(q)[0]*nums(q)[2]],
'Y7-A1':[lambda q:one(solve(lambda x:4*x+7==31)),lambda q:one(solve(lambda n:n-9==15)),
  lambda q:one([o for o in opts(q) if all((eval(re.sub(r'(\d)([n(])',r'\1*\2',o.split(' = ')[0].replace('−','-').replace('²','**2')),{'n':n}))==(n+n)-5 for n in (1,4,9,10))])],
'Y7-A2':[same_poly,lambda q:F(sum([5]*3)+4),same_poly],
'Y7-A3':[lambda q:fit(q,eqn),lambda q:'(%d, %d)'.replace('%d','%s')%tuple(str(v).replace('-','−') for v in q['f'][1][0][:2]),lambda q:F(20-6-6-6)],
'Y7-M1':[lambda q:one(solve(lambda s:s+s+s+s==36)),lambda q:one(solve(lambda h:F(8*h,2)==24)),lambda q:one(solve(lambda e:e*e*e==64))],
'Y7-G1':[lambda q:180-nums(q)[0],lambda q:one(solve(lambda x:3*x==75)),lambda q:90-nums(q)[0]],
'Y7-G2':[lambda q:tri(*nums(q)),lambda q:'(−%d, %d)'%tuple(nums(q)),lambda q:rot_cw(*map(int,nums(q)))],
'Y7-S1':[lambda q:st.median(nums(q)),None,lambda q:st.mode(nums(q))],
'Y7-P1':[lambda q:1-nums(q)[0],None,lambda q:nums(q)[1]/nums(q)[0]],
}
P='number.y5.'
A.update({P+'place-value':[lambda q:max(map(val,opts(q))),lambda q:F(7*10**(len('472305')-1-'472305'.index('7')))],
P+'add-subtract':[lambda q:nums(q)[0]+nums(q)[1],lambda q:F(40200-3650)],
P+'times-tables':[lambda q:F(sum([7]*8)),lambda q:one([F(x) for x in range(99) if x*12==108])],
P+'multiply':[expr2:=lambda q:ev(re.search(r'Work out (.*?)\.(?: |$)',q['t'].replace(',',''))[1]),expr2],
P+'divide':[lambda q:'%d bags, %d left over'%divmod(*map(int,nums(q))),expr2],
P+'decimals':[lambda q:max(map(val,opts(q))),expr],
P+'fractions':[lambda q:one([val(o) for o in opts(q) if val(o)==F(2,3)]),fracexpr],
P+'parts-of-amounts':[lambda q:nums(q)[0]*nums(q)[1],lambda q:nums(q)[0]*nums(q)[1]/100]})
bad=0;man=[];n=0
for c in C:
    for i,q in enumerate(c['q']):
        f=A[c['id']][i];vs=[val(o) for o in opts(q)]
        if len({str(v) for v in vs})<4: print('DUP',c['id'],i,opts(q));bad+=1
        if f is None: man.append((c['id'],i));continue
        got=f(q);got=val(got) if isinstance(got,str) else got;hit=[k for k,v in enumerate(vs) if v==got];n+=1
        if hit!=[0]: print('MISMATCH',c['id'],i,'computed',got,'options',opts(q));bad+=1
print('recomputed',n,'problems',bad,'reasoned by hand',man)
assert st.mean([10,11,12,12,13,60])>19 and st.median([10,11,12,12,13,60])==12
# selected distractor arithmetic
assert 346*2+346*3==1730 and 346*20+18==6938 and 14//4*100+7//4*10+5//4==311
