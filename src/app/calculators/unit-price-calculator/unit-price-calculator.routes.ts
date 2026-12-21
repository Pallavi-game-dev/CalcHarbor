import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Unit price Calculator | CalcHarbor',
  loadComponent: () => import('./unit-price-calculator.component').then(m => m.UnitPriceCalculatorComponent)
}]
