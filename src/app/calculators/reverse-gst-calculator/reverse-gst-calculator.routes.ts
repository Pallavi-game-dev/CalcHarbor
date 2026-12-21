import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Reverse GST Calculator | CalcHarbor',
  loadComponent: () => import('./reverse-gst-calculator.component').then(m => m.ReverseGstCalculatorComponent)
}]
