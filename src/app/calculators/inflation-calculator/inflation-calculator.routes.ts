import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Inflation Calculator | CalcHarbor',
  loadComponent: () => import('./inflation-calculator.component').then(m => m.InflationCalculatorComponent)
}]
