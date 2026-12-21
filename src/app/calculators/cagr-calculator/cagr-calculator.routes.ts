import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'CAGR Calculator | CalcHarbor',
  loadComponent: () => import('./cagr-calculator.component').then(m => m.CagrCalculatorComponent)
}]
