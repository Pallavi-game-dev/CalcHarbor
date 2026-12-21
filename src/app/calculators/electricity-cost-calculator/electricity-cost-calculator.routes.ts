import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Electricity cost Calculator | CalcHarbor',
  loadComponent: () => import('./electricity-cost-calculator.component').then(m => m.ElectricityCostCalculatorComponent)
}]
