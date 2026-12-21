import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Rectangle area Calculator | CalcHarbor',
  loadComponent: () => import('./rectangle-area-calculator.component').then(m => m.RectangleAreaCalculatorComponent)
}]
