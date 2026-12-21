import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Break-even Calculator | CalcHarbor',
  loadComponent: () => import('./break-even-calculator.component').then(m => m.BreakEvenCalculatorComponent)
}]
