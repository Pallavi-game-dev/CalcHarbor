import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Floor tiles Calculator | CalcHarbor',
  loadComponent: () => import('./floor-tiles-calculator.component').then(m => m.FloorTilesCalculatorComponent)
}]
