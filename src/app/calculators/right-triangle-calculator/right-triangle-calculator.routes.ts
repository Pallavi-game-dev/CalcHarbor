import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Right triangle Calculator | CalcHarbor',
  loadComponent: () => import('./right-triangle-calculator.component').then(m => m.RightTriangleCalculatorComponent)
}]
