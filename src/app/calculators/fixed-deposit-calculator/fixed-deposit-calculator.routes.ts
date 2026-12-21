import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Fixed deposit Calculator | CalcHarbor',
  loadComponent: () => import('./fixed-deposit-calculator.component').then(m => m.FixedDepositCalculatorComponent)
}]
