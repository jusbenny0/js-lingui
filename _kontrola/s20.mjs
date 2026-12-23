// úplný výčet malých katalogů se stejným klíčem slučování
import {generateMessageId as g} from "@lingui/message-utils/generateMessageId"
import {formatter as B} from "./base.mjs"; import {formatter as O} from "./old.mjs"; import {formatter as F} from "./fix.mjs"
console.warn=()=>{}; console.error=()=>{}
const x={locale:"de",sourceLocale:"en",existing:undefined}, V={base:B,old:O,fix:F}
const f={}; for(const k in V)f[k]=V[k]({mergePlurals:true})
const icu=["one {# book} few {# bookz} other {# books}","one {# book} other {# books}","one {# book} two {# bookz} other {# books}"]
function test(items){const mk=()=>{const c={};items.forEach(([i,v,obs,t],n)=>{const m=`{${v}, plural, ${icu[i]}}`;c[g(m)]={message:m,translation:t?`{${v}, plural, one {# T${n}} other {# T${n}s}}`:"",origin:[["a.js",n+1]],...(obs?{obsolete:true}:{})}});return c}
 const r={}; const c=mk(); const anyT=items.some(i=>i[3])
 for(const k in f){const s=f[k].serialize(mk(),x),p=f[k].parse(s,x); let miss=0,un=0,obs=0,lost=0
  for(const id in c){const z=c[id]; if(z.obsolete)continue; if(!p[id])miss++; else {if(p[id].obsolete)obs++; if(!p[id].translation&&anyT)un++; }
   if(z.translation&&!p[id]?.translation)lost++}
  const s2=f[k].serialize(p,x), d=q=>q.replace(/POT-Creation-Date.*/,"")
  r[k]={miss,un,obs,lost,idem:d(s2)!==d(s)?1:0}}
 return r}
const show=i=>i.map(([a,v,o,t])=>`${"XYZ"[a]}/${v}/${o?"zast":"ŽIVÁ"}/${t?"přel":"nepř"}`).join("  ")
function enumr(name,n,icus,vars,ts){const msgs=[];for(let i=0;i<icus;i++)for(const v of vars)msgs.push([i,v]);const S=[];for(const o of[0,1])for(const t of ts)S.push([o,t])
 const st={n:0,sum:{},worseMiss:0,betterMiss:0,worseMissZive:0,worseLost:0,worseUn:0,worseObs:0,bezZastarale:0};const ex=[],exl=[]
 const go=(it,used)=>{if(it.length===n){const r=test(it);st.n++;for(const k in r){st.sum[k]??={miss:0,un:0,obs:0,lost:0,idem:0};for(const q in r[k])st.sum[k][q]+=r[k][q]}
   if(r.fix.miss>r.base.miss){st.worseMiss++;if(!it.some(i=>i[2]))st.bezZastarale++;if(ex.length<3)ex.push(show(it)+"  "+JSON.stringify({base:r.base,fix:r.fix}))} if(r.fix.miss<r.base.miss)st.betterMiss++
   if(r.fix.lost>r.base.lost){st.worseLost++;if(exl.length<3)exl.push(show(it)+"  "+JSON.stringify({base:r.base,fix:r.fix}))} if(r.fix.un>r.base.un)st.worseUn++; if(r.fix.obs>r.base.obs)st.worseObs++; return}
  msgs.forEach((m,i)=>{if(used&(1<<i))return;for(const s of S)go([...it,[...m,...s]],used|(1<<i))})}
 go([],0);console.log("\n== "+name,JSON.stringify(st));ex.forEach(e=>console.log("  víc chybějících:",e));exl.forEach(e=>console.log("  víc ztracených překladů:",e))}
enumr("1 ICU, n=2",2,1,["a","b","c"],[0,1]); enumr("1 ICU, n=3",3,1,["a","b","c"],[0,1])
enumr("3 ICU, n=2",2,3,["a","b"],[0,1]); enumr("3 ICU, n=3",3,3,["a","b"],[0,1]); enumr("2 ICU, n=3, 3 prom.",3,2,["a","b","c"],[0,1]); enumr("2 ICU, n=4, 4 prom.",4,2,["a","b","c","d"],[0])
