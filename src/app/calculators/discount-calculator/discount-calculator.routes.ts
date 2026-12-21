import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Discount Calculator | CalcHarbor',
  loadComponent: () => import('./discount-calculator.component').then(m => m.DiscountCalculatorComponent)
}]
