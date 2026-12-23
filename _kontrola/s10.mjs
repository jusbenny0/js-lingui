import {run,P,tr} from "./drive.mjs"
const e={de:tr("# Buch","# Bücher")}
for (const c of [["check","sync"],["check","missing"]]){
const o=run("chk "+c[1],[{src:P("total")},{edit:e,src:P("total")+P("count")},{cmd:c},{},{cmd:c}],{quiet:true});for(const v of ["base","fix"])console.log(c.join(" "),v,o[v].map(r=>r.code),o[v][2].log)}
const a=run("amount",[{src:P("count")},{edit:e,src:P("count")+P("amount")},{}],{quiet:true}); console.log("amount přidaný ZA count v souboru",/Buch/.test(a.base[2].de),/Buch/.test(a.fix[2].de))
const z=run("zeta",[{src:P("count")},{edit:e,src:P("zeta")+P("count")},{}],{quiet:true}); console.log("zeta dřív v souboru: base zachová",/Buch/.test(z.base[2].de))
