import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Simple interest Calculator | CalcHarbor',
  loadComponent: () => import('./simple-interest-calculator.component').then(m => m.SimpleInterestCalculatorComponent)
}]
