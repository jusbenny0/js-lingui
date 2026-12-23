import {run as R,P,tr} from "./drive.mjs"
import fs from "fs"
const run=(n,s,o={})=>{const out=R(n,s,{...o,quiet:true}); console.log("\n#### "+n); s.forEach((st,i)=>{const f=v=>{const r=out[v][i];return `exit=${r.code} | `+(o.show||"de").split(",").map(l=>r[l].split("\n").filter(x=>!/^#: /.test(x)||o.refs).map(x=>x.startsWith("#. js-lingui:")?decodeURIComponent(x.slice(13).replace(/\+/g," ")):x).join(" ¦ ")).join("\n      || ")+(/Missing \d|warn|rror/.test(r.log)||r.cmd?"\n      "+r.log.split("\n").filter(x=>/│ de|│ pl|Missing \d|rror|arn/.test(x)).join(" ; "):"")}
 const b=f("base"),x=f("fix"); console.log(` ${i+1} ${out.fix[i].cmd} `+(b===x?"[=] "+x:"\n   B "+b+"\n   F "+x))}); return out}
const e={de:tr("# Buch","# Bücher")}
const X='"=1":"# book",other:"# books"', M='one:"# book",few:"# bookz",other:"# books"', O='offset:0,one:"# book",other:"# books"'
const C=(v,c,extra="")=>`export const _${v}=(${v})=>t({${c?`comment:"${c}",`:""}${extra}message:plural(${v},{one:"# book",other:"# books"})})\n`
const S=s=>["compile","--strict"]
run("R zmena one->=1 a prekladatel prelozi",[{src:P("count")},{edit:e,src:P("count",X)},{},{edit:e},{cmd:S()},{cmd:["extract","--clean"]},{cmd:["extract","--clean"]}])
run("few po prekladu",[{src:P("count")},{edit:e,src:P("count",M)},{},{edit:e},{cmd:S()}])
