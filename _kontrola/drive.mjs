import fs from "fs"; import path from "path"; import {execFileSync, spawnSync} from "child_process"; import {pathToFileURL} from "url"
const root=import.meta.dirname
export function run(name, steps, {locales=["en","de"],fopts="",show="de",variants=["base","fix"],quiet=false}={}){
  const out={}
  for(const v of variants){
    const d=path.join(root,"w",name.replace(/\W+/g,"_")+"_"+v); fs.rmSync(d,{recursive:true,force:true}); fs.mkdirSync(d+"/src",{recursive:true})
    fs.writeFileSync(d+"/package.json",'{"type":"module"}')
    fs.writeFileSync(d+"/lingui.config.js",`import {formatter} from "${root}/${v}.mjs"
export default {locales:${JSON.stringify(locales)},sourceLocale:"en",catalogs:[{path:"<rootDir>/l/{locale}",include:["src"]}],format:formatter({mergePlurals:true,${fopts}})}`)
    const po=l=>fs.readFileSync(`${d}/l/${l}.po`,"utf8"); const res=[]
    for(const s of steps){
      if(s.src!=null) fs.writeFileSync(d+"/src/a.js",`import {plural,msg,t} from "@lingui/core/macro"\n`+s.src)
      if(s.edit) for(const [l,f] of Object.entries(s.edit)) fs.writeFileSync(`${d}/l/${l}.po`,f(po(l)))
      if(s.cfg){}
      const cmd=s.cmd||["extract"]
      const r=spawnSync("node",[root+"/node_modules/@lingui/cli/dist/lingui-"+cmd[0]+".js",...cmd.slice(1),...(cmd[0]=="extract"||cmd[0]=="compile"?["--workers","1"]:[])],{cwd:d,encoding:"utf8"})
      const rec={cmd:cmd.join(" "),code:r.status,log:(r.stdout+r.stderr).split("\n").filter(x=>/│|issing|rror|arn|ound/.test(x)).join("\n")}
      for(const l of locales) rec[l]=po(l).split("\n\n").slice(1).join("\n\n").trim()
      res.push(rec)
    }
    out[v]=res
  }
  if(!quiet){ console.log("\n######## "+name)
   steps.forEach((s,i)=>{const same=variants.length==2&&JSON.stringify(out.base[i])==JSON.stringify(out.fix[i]); console.log(`--- krok ${i+1} ${out[variants[0]][i].cmd} ${same?"[STEJNÉ]":""}`); for(const v of same?["fix"]:variants){const r=out[v][i]; console.log(`[${v}] exit=${r.code}\n`+r[show]+(r.log?"\n"+r.log:""))}})}
  return out}
export const P=(v,o='one:"# book",other:"# books"')=>`export const _${Math.random().toString(36).slice(2)}=(${v})=>plural(${v},{${o}})\n`
export const tr=(a,b)=>s=>{let i=0;return s.replace(/msgstr\[0\] ""\nmsgstr\[1\] ""/,`msgstr[0] "${a}"\nmsgstr[1] "${b}"`)}
