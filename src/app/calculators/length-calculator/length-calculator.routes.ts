import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Length Calculator | CalcHarbor',
  loadComponent: () => import('./length-calculator.component').then(m => m.LengthCalculatorComponent)
}]
