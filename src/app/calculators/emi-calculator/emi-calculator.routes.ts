import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'EMI Calculator | CalcHarbor',
  loadComponent: () => import('./emi-calculator.component').then(m => m.EmiCalculatorComponent)
}]
