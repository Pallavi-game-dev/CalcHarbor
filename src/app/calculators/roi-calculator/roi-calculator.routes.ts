import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'ROI Calculator | CalcHarbor',
  loadComponent: () => import('./roi-calculator.component').then(m => m.RoiCalculatorComponent)
}]
