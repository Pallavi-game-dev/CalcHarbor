import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Profit margin Calculator | CalcHarbor',
  loadComponent: () => import('./profit-margin-calculator.component').then(m => m.ProfitMarginCalculatorComponent)
}]
