import {dates} from './more.mjs'
export {tools} from './registry.mjs'
export function calc(t,v){
if(v.length!==t.fields.length)return NaN
if(t.group==="Dates")return dates(t,v)
if(t.name==="Adult BMI"&&v.includes(0))return NaN
if(v.some((n,i)=>!Number.isFinite(n)||n<0||n>1e12||(/^(Years|Months|People)$/.test(t.fields[i])&&(!Number.isInteger(n)||n<1))||(/^(Efficiency|Average speed|Maximum marks|Quantity|Fuel used|Sales|Original value)/.test(t.fields[i])&&!n)||([3,19].includes(t.i)&&t.fields[i].includes('%')&&n>100)))return NaN
let x=t.fn(...v);return Number.isFinite(x)?x:NaN
}
export const fmt=n=>typeof n==="string"?n:n!==0&&Math.abs(n)<0.0001?n.toExponential(3):n.toLocaleString('en-IN',{maximumFractionDigits:4})
