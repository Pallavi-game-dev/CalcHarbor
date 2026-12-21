import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Hourly pay Calculator | CalcHarbor',
  loadComponent: () => import('./hourly-pay-calculator.component').then(m => m.HourlyPayCalculatorComponent)
}]
