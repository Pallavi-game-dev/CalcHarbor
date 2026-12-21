import {readFileSync, writeFileSync, mkdirSync} from 'node:fs'
import {build} from 'esbuild'
import {tools, fmt, calc} from './tools.mjs'

// Supply route-specific content on direct loads, even on static hosts.
const html = readFileSync('dist/index.html','utf8')
for (const t of tools) {
  const title = t.name + ' Calculator'
  const example = t.fields.map((f,i)=>f+' = '+fmt(t.values[i])).join(' · ')
  const page = html.replace('Free Online Calculators |',title+' |')
    .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="'+t.desc+'">')
    .replace('<calc-app></calc-app>',`<calc-app><main><h1>${title}</h1><p>${t.desc}</p>
      <article><h2>How it works</h2><p>${t.guide}</p>
      <h2>Worked example</h2><p>${example}</p><p>${t.label} = ${fmt(calc(t,t.values))}</p></article>
      </main></calc-app>`)
  mkdirSync('dist/'+t.path,{recursive:true})
  writeFileSync('dist/'+t.path+'/index.html',page)
  writeFileSync('dist/'+t.slug,'<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=/'+t.path+'/"><a href="/'+t.path+'/">'+title+'</a>')
}

// An offline copy avoids browser restrictions on loading local JS modules.
const main = html.match(/<script src="(main-[^"]+\.js)"/)[1]
const result=await build({entryPoints:['dist/'+main],bundle:true,write:false,minify:true,format:'iife'})
const js=result.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
const svg=readFileSync('hero.svg').toString('base64')
const offline=html.replace('<base href="/">','').replace(/<link [^>]*>/g,'')
 .replace('</head>',()=>'<style>'+readFileSync('style.css','utf8')+'</style></head>')
 .replace(/<script src="main-[^>]+><\/script>/,()=>'<script>'+js.replaceAll('"hero.svg"','"data:image/svg+xml;base64,'+svg+'"')+'</script>')
writeFileSync('CalcHarbor-offline.html',offline)
