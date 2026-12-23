// překlad s doslovnou proměnnou, počet tvarů
import {generateMessageId as g} from "@lingui/message-utils/generateMessageId"
import {formatter as B} from "./base.mjs"; import {formatter as F} from "./fix.mjs"
const w=[];console.warn=(...a)=>w.push(a.join(" "));console.error=(...a)=>w.push(a.join(" "))
const go=(n,locale,items)=>{const x={locale,sourceLocale:"en",existing:undefined};for(const [k,M] of [["base",B],["fix",F]]){w.length=0;const c={};for(const [m,t,o] of items)c[g(m)]={message:m,translation:t,origin:[],...(o?{obsolete:true}:{})};const f=M({mergePlurals:true});const s=f.serialize(c,x);const p=f.parse(s,x);console.log(`\n[${n}] ${k}\n`+Object.values(p).map(z=>`  ${z.obsolete?"zast":"ŽIVÁ"} ${z.message} => ${z.translation}`).join("\n")+(w.length?"\n  VAROVÁNÍ "+w.join(" | "):""))}}
const m=(v,mid="")=>`{${v}, plural, one {# book}${mid} other {# books}}`
const t="{count, plural, one {{count} Buch} other {{count} Bücher}}"
go("doslovné {count}, přeložená první","de",[[m("count"),t],[m("total"),""]])
go("doslovné {count}, nepřeložená první","de",[[m("amount"),""],[m("count"),t]])
go("doslovné {count}, zastaralá","de",[[m("count"),t,1],[m("total"),""]])
go("pl, přidaný few","pl",[[m("count"),"{count, plural, one {k1} few {k2} many {k5} other {kx}}",1],[m("count"," few {# bookz}"),""]])
go("odebraný few","de",[[m("count"," few {# bookz}"),"{count, plural, one {E} other {O}}",1],[m("count"),""]])
