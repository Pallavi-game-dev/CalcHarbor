import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Weight Calculator | CalcHarbor',
  loadComponent: () => import('./weight-calculator.component').then(m => m.WeightCalculatorComponent)
}]
