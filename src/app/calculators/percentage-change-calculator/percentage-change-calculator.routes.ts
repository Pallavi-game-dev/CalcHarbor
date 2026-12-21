import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Percentage change Calculator | CalcHarbor',
  loadComponent: () => import('./percentage-change-calculator.component').then(m => m.PercentageChangeCalculatorComponent)
}]
