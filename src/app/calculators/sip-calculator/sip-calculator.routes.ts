import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'SIP Calculator | CalcHarbor',
  loadComponent: () => import('./sip-calculator.component').then(m => m.SipCalculatorComponent)
}]
