import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Time Calculator | CalcHarbor',
  loadComponent: () => import('./time-calculator.component').then(m => m.TimeCalculatorComponent)
}]
