import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Travel time Calculator | CalcHarbor',
  loadComponent: () => import('./travel-time-calculator.component').then(m => m.TravelTimeCalculatorComponent)
}]
