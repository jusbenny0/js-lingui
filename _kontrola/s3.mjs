import {run as R,P,tr} from "./drive.mjs"
import fs from "fs"
const run=(n,s,o={})=>{const out=R(n,s,{...o,quiet:true}); console.log("\n#### "+n); s.forEach((st,i)=>{const f=v=>{const r=out[v][i];return `exit=${r.code} | `+(o.show||"de").split(",").map(l=>r[l].split("\n").filter(x=>!/^#: /.test(x)||o.refs).map(x=>x.startsWith("#. js-lingui:")?decodeURIComponent(x.slice(13).replace(/\+/g," ")):x).join(" ¦ ")).join("\n      || ")+(/Missing \d|warn|rror/.test(r.log)||r.cmd?"\n      "+r.log.split("\n").filter(x=>/│ de|│ pl|Missing \d|rror|arn/.test(x)).join(" ; "):"")}
 const b=f("base"),x=f("fix"); console.log(` ${i+1} ${out.fix[i].cmd} `+(b===x?"[=] "+x:"\n   B "+b+"\n   F "+x))}); return out}
const e={de:tr("# Buch","# Bücher")}
const X='"=1":"# book",other:"# books"', M='one:"# book",few:"# bookz",other:"# books"', O='offset:0,one:"# book",other:"# books"'
const C=(v,c,extra="")=>`export const _${v}=(${v})=>t({${c?`comment:"${c}",`:""}${extra}message:plural(${v},{one:"# book",other:"# books"})})\n`
const S=s=>["compile","--strict"]
run("R zmena one->=1 a prekladatel prelozi",[{src:P("count")},{edit:e,src:P("count",X)},{},{edit:e},{cmd:S()},{cmd:["extract","--clean"]},{cmd:["extract","--clean"]}])
run("R2 one->=1, extract --clean hned",[{src:P("count")},{edit:e,src:P("count",X),cmd:["extract","--clean"]},{cmd:["extract","--clean"]}])
run("K komentare prejmenovani",[{src:C("total","old hint")},{edit:e,src:C("count","new hint")},{}])
run("K2 komentare oba zive",[{src:C("total","hint T")},{edit:e,src:C("total","hint T")+C("count","hint C")},{}])
run("F fuzzy + poznamka prekladatele",[{src:P("total")},{edit:{de:s=>tr("# Buch","# Bücher")(s).replace("#: src","# pozn\n#, fuzzy\n#: src")},src:P("total")+P("count")},{}],{refs:true})
run("X kontexty",[{src:C("total","",'context:"a",')},{edit:e,src:C("total","",'context:"a",')+C("count","",'context:"b",')+C("alfa","",'context:"a",')},{}])
run("I vlastni ID",[{src:C("total","",'id:"my.id",')},{edit:e,src:C("total","",'id:"my.id",')+C("count","",'id:"my.other",')+P("alfa")},{}],{show:"de,en"})
run("T tri a vice, zdrojovy jazyk",[{src:P("m")},{edit:e,src:P("m")+P("a")+P("z")+P("b")},{},{src:P("a")},{},{cmd:["extract","--clean"]},{cmd:S()}],{show:"de,en",refs:true})
const pl=s=>s.replace(/msgstr\[0\] ""\nmsgstr\[1\] ""\nmsgstr\[2\] ""(\nmsgstr\[3\] "")?/,(m,x)=>'msgstr[0] "# k1"\nmsgstr[1] "# k2"\nmsgstr[2] "# k5"'+(x?'\nmsgstr[3] "# kx"':""))
run("L jazyky pl ja",[{src:P("m")},{edit:{pl,ja:s=>s.replace('msgstr[0] ""','msgstr[0] "# hon"')},src:P("m")+P("a")},{},{cmd:S()}],{locales:["en","pl","ja"],show:"pl,ja"})
run("D prekladatel vymaze preklad slouceneho",[{src:P("m")},{edit:e,src:P("m")+P("a")},{},{edit:{de:s=>s.replace('"# Buch"','""').replace('"# Bücher"','""')}},{}])
run("D2 smazana zprava, pozdeji jina promenna",[{src:P("m")},{edit:e,src:"export const q=1\n"},{src:P("a")},{}])
run("O castecny preklad",[{src:P("m")},{edit:{de:s=>s.replace('msgstr[1] ""','msgstr[1] "# Bücher"')},src:P("m")+P("a")},{}])
run("FILES jen a.js",[{src:P("m")},{edit:e,src:P("a"),cmd:["extract","src/a.js"]},{}])
