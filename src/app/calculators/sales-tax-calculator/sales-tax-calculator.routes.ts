import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Sales tax Calculator | CalcHarbor',
  loadComponent: () => import('./sales-tax-calculator.component').then(m => m.SalesTaxCalculatorComponent)
}]
