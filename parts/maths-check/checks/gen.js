const B=require("../bank.js"),fs=require("fs"),out=[];
for(const id of B.ids){const u=new Set;B.makers[id].forEach((f,k)=>{let n=0,t=0;while(n<200&&t++<200000){const x=f();if(x){n++;u.add(B.sig(x));out.push({id,k,...x})}}if(n<200)console.log('few',id,k,n)});if(u.size<18)console.log(id,u.size)}
fs.writeFileSync("/tmp/bank.json",JSON.stringify(out));
fs.writeFileSync("/tmp/q.json",JSON.stringify(require("../questions.js")));fs.writeFileSync("/tmp/f.json",JSON.stringify(require("../foundations.js").FOUNDATIONS));
// then run: python3 verify.py && python3 verify_bank.py
