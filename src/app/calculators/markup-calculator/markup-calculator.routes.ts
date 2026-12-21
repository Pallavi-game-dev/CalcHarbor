import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Markup Calculator | CalcHarbor',
  loadComponent: () => import('./markup-calculator.component').then(m => m.MarkupCalculatorComponent)
}]
