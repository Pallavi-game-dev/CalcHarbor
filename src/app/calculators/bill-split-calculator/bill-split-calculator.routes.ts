import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Bill split Calculator | CalcHarbor',
  loadComponent: () => import('./bill-split-calculator.component').then(m => m.BillSplitCalculatorComponent)
}]
