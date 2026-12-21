import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Percentage Calculator | CalcHarbor',
  loadComponent: () => import('./percentage-calculator.component').then(m => m.PercentageCalculatorComponent)
}]
