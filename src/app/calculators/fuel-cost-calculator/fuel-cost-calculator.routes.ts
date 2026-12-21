import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Fuel cost Calculator | CalcHarbor',
  loadComponent: () => import('./fuel-cost-calculator.component').then(m => m.FuelCostCalculatorComponent)
}]
