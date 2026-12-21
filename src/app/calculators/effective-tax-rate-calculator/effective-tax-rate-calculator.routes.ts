import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Effective tax rate Calculator | CalcHarbor',
  loadComponent: () => import('./effective-tax-rate-calculator.component').then(m => m.EffectiveTaxRateCalculatorComponent)
}]
