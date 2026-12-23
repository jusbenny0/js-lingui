import {generateMessageId as g} from "@lingui/message-utils/generateMessageId"; import {formatter as B} from "./base.mjs"; import {formatter as F} from "./fix.mjs"; import {formatter as N} from "./sug.mjs"
// náhodná matice
const log=console.warn; console.warn=()=>{}; console.error=()=>{}
let s=7; const r=n=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return ((t^(t>>>14))>>>0)%n}
const vars=["count","total","n","a"],forms=[["one {# book} few {# bookz} other {# books}","one {# Buch} other {# Bücher}"],["one {# book} other {# books}","one {# Buch} other {# Bücher}"],["one {# rock} other {# rocks}","one {# Stein} other {# Steine}"]]
let cnt={falseDiff:0,allTransDiff:0,nonPlural:0,lossB:0,lossF:0,wrongF:0,idemF:0,idemB:0,n:0,liveObsB:0,liveObsF:0,missLiveF:0}
for(let k=0;k<4000;k++){const c={};let all=true; for(const i of [...Array(1+r(7)).keys()]){const f=forms[r(3)],v=vars[r(4)],ctx=[undefined,"x"][r(2)];const m=`{${v}, plural, ${f[0]}}`;const t=[``,`{${v}, plural, ${f[1]}}`,`{${v}, plural, one {ALT} other {ALTS}}`][r(3)];if(!t)all=false;if(r(6)==0)c["Hello"+i]={message:"Hello"+i,translation:r(2)?"Hallo":"",context:ctx,...(r(2)?{obsolete:true}:{})};c[g(m,ctx)]={message:m,translation:t,context:ctx,origin:[["a.js",i+1]],comments:r(2)?["c"+i]:[],...(r(3)==0?{obsolete:true}:{})}}
 for(const key in c) if(key.startsWith("Hello")){const m=c[key];delete c[key];c[g(m.message,m.context)]=m}
 const x={locale:"de",sourceLocale:"en",existing:undefined}; const cp=()=>structuredClone(c); cnt.n++
 const strip=q=>q.replace(/POT-Creation-Date.*/,"")
 const f0=strip(B({}).serialize(cp(),x)),f1=strip(F({}).serialize(cp(),x)); if(f0!==f1||JSON.stringify(B({}).parse(f0+"",x))!==JSON.stringify(F({}).parse(f1+"",x)))cnt.falseDiff++
 const b=strip(B({mergePlurals:true}).serialize(cp(),x)),n=strip(F({mergePlurals:true}).serialize(cp(),x)); 
 const np=q=>q.split("\n\n").filter(z=>!/msgid_plural/.test(z)).join("\n\n").trim(); if(np(b)!==np(n))cnt.nonPlural++
 if(all&&!Object.values(c).some(z=>z.obsolete)&&b!==n)cnt.allTransDiff++
 const pb=B({mergePlurals:true}).parse(b,x),pn=F({mergePlurals:true}).parse(n,x)
 for(const id in c){const z=c[id]; if(z.translation&&z.message.startsWith("{")){ if(!pb[id]?.translation)cnt.lossB++; if(!pn[id]?.translation)cnt.lossF++ } if(!z.obsolete){if(pb[id]?.obsolete)cnt.liveObsB++; if(pn[id]?.obsolete)cnt.liveObsF++; if(!pn[id])cnt.missLiveF++}
  if(pn[id]?.translation&&z.message.startsWith("{")){const v=z.message.match(/{(\w+)/)[1];const ok=Object.values(c).some(q=>q.context===z.context&&q.translation&&q.message.replace(/{\w+/,"{V")===z.message.replace(/{\w+/,"{V")&&q.translation.replace(/{\w+/,"{"+v)===pn[id].translation);if(!ok)cnt.wrongF++}}
 if(strip(F({mergePlurals:true}).serialize(pn,x)).replace(/^#[:.] .*\n|^#~ /gm,"")!==n.replace(/^#[:.] .*\n|^#~ /gm,""))cnt.idemF++; if(strip(B({mergePlurals:true}).serialize(pb,x)).replace(/^#[:.] .*\n|^#~ /gm,"")!==b.replace(/^#[:.] .*\n|^#~ /gm,""))cnt.idemB++}
console.log(cnt)
