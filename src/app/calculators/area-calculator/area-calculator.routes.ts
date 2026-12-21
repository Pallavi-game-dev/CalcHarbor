import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Area Calculator | CalcHarbor',
  loadComponent: () => import('./area-calculator.component').then(m => m.AreaCalculatorComponent)
}]
