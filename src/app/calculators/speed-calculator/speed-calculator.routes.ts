import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Speed Calculator | CalcHarbor',
  loadComponent: () => import('./speed-calculator.component').then(m => m.SpeedCalculatorComponent)
}]
