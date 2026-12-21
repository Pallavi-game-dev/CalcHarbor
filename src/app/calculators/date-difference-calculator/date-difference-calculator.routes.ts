import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Date difference Calculator | CalcHarbor',
  loadComponent: () => import('./date-difference-calculator.component').then(m => m.DateDifferenceCalculatorComponent)
}]
