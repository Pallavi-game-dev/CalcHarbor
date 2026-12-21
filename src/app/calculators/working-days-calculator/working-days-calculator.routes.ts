import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Working days Calculator | CalcHarbor',
  loadComponent: () => import('./working-days-calculator.component').then(m => m.WorkingDaysCalculatorComponent)
}]
