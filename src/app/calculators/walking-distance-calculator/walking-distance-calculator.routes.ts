import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Walking distance Calculator | CalcHarbor',
  loadComponent: () => import('./walking-distance-calculator.component').then(m => m.WalkingDistanceCalculatorComponent)
}]
