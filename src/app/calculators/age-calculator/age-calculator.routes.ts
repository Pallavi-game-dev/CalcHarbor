import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Age Calculator | CalcHarbor',
  loadComponent: () => import('./age-calculator.component').then(m => m.AgeCalculatorComponent)
}]
