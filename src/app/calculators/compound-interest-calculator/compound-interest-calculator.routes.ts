import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Compound interest Calculator | CalcHarbor',
  loadComponent: () => import('./compound-interest-calculator.component').then(m => m.CompoundInterestCalculatorComponent)
}]
