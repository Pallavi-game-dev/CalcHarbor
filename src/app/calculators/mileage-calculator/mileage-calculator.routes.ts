import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Mileage Calculator | CalcHarbor',
  loadComponent: () => import('./mileage-calculator.component').then(m => m.MileageCalculatorComponent)
}]
