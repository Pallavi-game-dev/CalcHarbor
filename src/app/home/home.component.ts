import {Component, HostListener} from '@angular/core'
import {RouterLink} from '@angular/router'
import {tools} from '../../../tools.mjs'
@Component({selector:'app-home', standalone:true, imports:[RouterLink],templateUrl:'./home.component.html'})
export class HomeComponent {
symbols={Health:'♡',Tax:'%',Dates:'31',Finance:'↗',Conversion:'⇄',Home:'⌂',Math:'π',Business:'÷',Travel:'km'};tools=tools;icons=['↗','₹','%','−','+','⛽','∑','%','÷','+','=','Δ','π','△','÷','×','◷','km','%','A']
groups=['All',...new Set(tools.map(t=>t.group))];group='All';q='';

get filtered(){return tools.filter(t=>(this.group==='All'||this.group===t.group)&&[t.name,t.desc,t.group,...t.fields].join(' ').toLowerCase().includes(this.q.trim().toLowerCase()))}

@HostListener('document:keydown',['$event'])
focusSearch(e:KeyboardEvent){
 if(e.key==='/' && document.activeElement?.tagName!=='INPUT'){
   e.preventDefault()
   document.querySelector('input')?.focus()
 }
}
}
