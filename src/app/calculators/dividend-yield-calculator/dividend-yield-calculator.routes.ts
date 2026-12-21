import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Dividend yield Calculator | CalcHarbor',
  loadComponent: () => import('./dividend-yield-calculator.component').then(m => m.DividendYieldCalculatorComponent)
}]
