import {tools,calc} from './tools.mjs'
import assert from 'node:assert/strict'
let expected=[1161695.38,10379.18,127.5,2000,1180,3000,14693.28,2700,25,520,200,25,153.938,5,660,15,3,15,85,84,24,7,5,22.85714,5.5,6,180,1000,20,20,15,10824.3216,10,20,3000,1102.5,4,6,1,100,3.048,105,1076.391,480,12,88,96,6.283185,72,500]
tools.forEach((t,i)=>{let n=calc(t,t.values);assert(Math.abs(n-expected[i])<.01,t.name+' '+n);assert(Number.isNaN(calc(t,[-1,...t.values.slice(1)])))})
assert.equal(calc(tools[1],[1000,0,10]),100)
assert.equal(calc(tools[0],[100,0,2]),2400)

assert.equal(tools.length,50)
assert.equal(new Set(tools.map(t=>t.slug)).size,50)
const cases=[
[20,['2000-02-29','2023-02-28'],22],[20,['2000-02-29','2023-03-01'],23],
[20,['2000-02-29','2024-02-29'],24],[20,['2025-01-01','2024-01-01'],NaN],
[21,['2023-02-29','2024-03-01'],NaN],[21,['2024-03-10','2024-03-11'],1],
[22,['2024-03-02','2024-03-04'],0],[22,['2024-03-01','2024-03-02'],1],
[23,[0,175],NaN],[23,[70,0],NaN],[27,[999,0],999],[28,[120,0],0],
[32,[100,0,3],-100],[33,[0,1],NaN],[34,[20,40,3],0],[43,[1000,25,1,1],NaN],
[44,[10,1,0],NaN],[45,[10,0,10,0],NaN],[49,[10,0],NaN]]
for(const [i,v,result] of cases)assert.equal(calc(tools[i],v),result,tools[i].name)
import {readFileSync} from 'node:fs'
const routes=readFileSync('src/app/app.routes.ts','utf8')
for(const t of tools){
 const p=t.path
 assert.ok(routes.includes("path: '"+p+"', loadChildren: () => import('./calculators/"+p+"/"+p+".routes')") && readFileSync('src/app/calculators/'+p+'/'+p+'.routes.ts','utf8').includes("import('./"+p+".component')"),p)
}
console.log(154+cases.length,'checks passed')
