import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Circle area Calculator | CalcHarbor',
  loadComponent: () => import('./circle-area-calculator.component').then(m => m.CircleAreaCalculatorComponent)
}]
