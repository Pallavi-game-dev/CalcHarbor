import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Weighted grade Calculator | CalcHarbor',
  loadComponent: () => import('./weighted-grade-calculator.component').then(m => m.WeightedGradeCalculatorComponent)
}]
