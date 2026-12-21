import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Feet to metres Calculator | CalcHarbor',
  loadComponent: () => import('./feet-to-metres-calculator.component').then(m => m.FeetToMetresCalculatorComponent)
}]
