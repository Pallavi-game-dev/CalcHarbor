import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Rental yield Calculator | CalcHarbor',
  loadComponent: () => import('./rental-yield-calculator.component').then(m => m.RentalYieldCalculatorComponent)
}]
