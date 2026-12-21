import {Component,Input,OnChanges} from '@angular/core'
import {calc,fmt,tools} from '../../../tools.mjs'
@Component({selector:'app-calculator-panel', standalone:true, templateUrl:'./calculator-panel.component.html'})
export class CalculatorPanelComponent implements OnChanges {
@Input({required:true}) t!: typeof tools[number]
fmt=fmt
example=0
isDate=false
elapsed=0
v:any[]=[]
axis=0
point=3
rows:{x:number,y:number,height?:number}[]=[]
answer=0
valid=true
ngOnChanges(){
 this.isDate=this.t.group==='Dates'
 this.example=calc(this.t,this.t.values)
 this.reset()
}

reset(){this.v=[...this.t.values];if(this.t.name==='Age'){let d=new Date();this.v[1]=new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}this.update()}
change(i:number,event:Event){const e=event as Event & {target: HTMLInputElement};this.v[i]=this.isDate?e.target.value:e.target.value===''?null:e.target.valueAsNumber;this.update()}
update(){
const t=this.t;this.answer=calc(t,this.v);this.valid=Number.isFinite(this.answer);if(!this.valid)return
if(this.isDate){this.elapsed=calc(tools.find(t=>t.name==='Date difference'),this.v);return}
this.point=3
this.rows=Array.from({length:7},(_,i)=>{let x=this.v[0]*(7+i)/10;if(t.fields[0]==='Steps')x=Math.round(x);if(i===3)x=this.v[0];if(t.i===18)x=Math.min(x,this.v[1]);if(t.i===19)x=Math.min(100,x);let y=calc(t,[x,...this.v.slice(1)]);return Number.isFinite(y)?{x,y}:{x:this.v[0],y:this.answer}})
let ys=this.rows.map(r=>r.y),min=Math.min(0,...ys),max=Math.max(0,...ys)
this.rows.forEach(r=>r.height=3+97*(r.y-min)/(max-min||1))
}}
