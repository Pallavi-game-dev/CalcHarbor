import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'VAT amount Calculator | CalcHarbor',
  loadComponent: () => import('./vat-amount-calculator.component').then(m => m.VatAmountCalculatorComponent)
}]
