import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Paint Calculator | CalcHarbor',
  loadComponent: () => import('./paint-calculator.component').then(m => m.PaintCalculatorComponent)
}]
