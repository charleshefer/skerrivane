const fs=require("fs");global.BANK=require("../bank.js");const D=__dirname+"/../";eval(fs.readFileSync(D+"picbank.js","utf8"));eval(fs.readFileSync(D+"easybank.js","utf8"));
const ids=BANK.ids;console.log("no picture maker:",ids.filter(i=>!BANK.pics[i]).join(" "));
const all=(P)=>{const out=[];for(const id in P){if(!ids.includes(id))throw id;const u=new Set;P[id].forEach((f,k)=>{let n=0,t=0;while(n<200&&t++<300000){const x=f();if(x){n++;u.add(BANK.sig(x));out.push({id,k,pic:1,...x})}}if(n<200)console.log("few",id,k,n)});if(u.size<20)console.log(id,"distinct",u.size)}
return out};const easy=all(BANK.easy);fs.writeFileSync("/tmp/easy.json",JSON.stringify(easy));console.log("easy",easy.length);const out=all(BANK.pics);fs.writeFileSync("/tmp/pics.json",JSON.stringify(out));console.log(out.length);
for(const x of [...easy,...out])if(/undefined|NaN|null/.test(JSON.stringify([x.t,x.o,x.w]))){console.log("BAD",x);break}
