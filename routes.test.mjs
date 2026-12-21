import {build} from 'esbuild'
import {tools} from './tools.mjs'
import assert from 'node:assert/strict'
import {mkdirSync,writeFileSync} from 'node:fs'
import '@angular/compiler'
mkdirSync('.angular',{recursive:true})
const out=await build({entryPoints:['src/app/app.routes.ts'],write:false,bundle:true,platform:'node',format:'esm',packages:'external'})
writeFileSync('.angular/test-routes.mjs',out.outputFiles[0].contents)
const {routes}=await import('./.angular/test-routes.mjs')
const components=new Set()
for(const tool of tools){
  const route=routes.find(r=>r.path===tool.path)
  const [child]=await route.loadChildren()
  assert.equal(child.path,'')
  assert.equal(child.title,tool.name+' Calculator | CalcHarbor')
  const Component=await child.loadComponent()
  assert.equal(new Component().calculator.path,tool.path)
  assert.equal(routes.find(r=>r.path===tool.slug).redirectTo,tool.path)
  components.add(Component)
}
assert.equal(components.size,50)
console.log('50 distinct component classes and legacy redirects verified')
