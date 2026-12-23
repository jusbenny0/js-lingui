import {run as R,P,tr} from "./drive.mjs"
import fs from "fs"
const run=(n,s,o={})=>{const out=R(n,s,{...o,quiet:true}); console.log("\n#### "+n); s.forEach((st,i)=>{const f=v=>{const r=out[v][i];return `exit=${r.code} | `+(o.show||"de").split(",").map(l=>r[l].split("\n").filter(x=>!/^#: /.test(x)||o.refs).map(x=>x.startsWith("#. js-lingui:")?decodeURIComponent(x.slice(13).replace(/\+/g," ")):x).join(" ¦ ")).join("\n      || ")+(/Missing \d|warn|rror/.test(r.log)||r.cmd?"\n      "+r.log.split("\n").filter(x=>/│ de|│ pl|Missing \d|rror|arn/.test(x)).join(" ; "):"")}
 const b=f("base"),x=f("fix"); console.log(` ${i+1} ${out.fix[i].cmd} `+(b===x?"[=] "+x:"\n   B "+b+"\n   F "+x))}); return out}
const e={de:tr("# Buch","# Bücher")}
const X='"=1":"# book",other:"# books"', M='one:"# book",few:"# bookz",other:"# books"', O='offset:0,one:"# book",other:"# books"'
run("A =1 prelozeno -> one ve zdroji",[{src:P("count",X)},{edit:e,src:P("count")},{},{edit:{de:tr("X","Y")}},{cmd:["compile","--strict"]}])
run("A2 one prelozeno -> =1",[{src:P("count")},{edit:e,src:P("count",X)},{},{cmd:["compile","--strict"]}])
run("B pridany few",[{src:P("count")},{edit:e,src:P("count",M)},{},{cmd:["compile","--strict"]}])
run("B2 odebrany few",[{src:P("count",M)},{edit:e,src:P("count")},{},{cmd:["compile","--strict"]}])
run("B3 odebrany few + jina promenna",[{src:P("total",M)},{edit:e,src:P("count")},{},{cmd:["compile","--strict"]}])
run("B4 pridany few + jina promenna",[{src:P("total")},{edit:e,src:P("count",M)},{},{cmd:["compile","--strict"]}])
run("C oba zive ruzne ICU",[{src:P("total",M)},{edit:e,src:P("total",M)+P("count")},{},{cmd:["compile","--strict"]}])
run("C2 stejna promenna oba zive",[{src:P("count")},{edit:e,src:P("count")+P("count",M)},{},{cmd:["compile","--strict"]}])
