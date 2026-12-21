import {Component, inject} from '@angular/core'
import {Meta} from '@angular/platform-browser'
import {NavigationEnd, Router, RouterLink, RouterOutlet} from '@angular/router'
import {tools} from '../../tools.mjs'
@Component({selector:'calc-app', standalone:true,imports:[RouterLink,RouterOutlet],templateUrl:'./app.component.html'})
export class AppComponent {
 tools=tools
 active=''
 constructor(){
   const meta=inject(Meta)
   inject(Router).events.subscribe(event=>{
     if(event instanceof NavigationEnd){
       this.active=event.urlAfterRedirects.split(/[?#]/)[0].slice(1)
       meta.updateTag({name:'description',content:tools.find(t=>t.path===this.active)?.desc ?? 'Explore 50 free calculators for finance, health, dates, tax, conversions and daily life.'})
     }
   })
   try {document.body.classList.toggle('dark',localStorage.theme==='dark')} catch {}
 }
 toggleTheme(){
   const dark=document.body.classList.toggle('dark')
   try {localStorage.theme=dark?'dark':'light'} catch {}
 }
}
