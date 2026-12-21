import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Running pace Calculator | CalcHarbor',
  loadComponent: () => import('./running-pace-calculator.component').then(m => m.RunningPaceCalculatorComponent)
}]
