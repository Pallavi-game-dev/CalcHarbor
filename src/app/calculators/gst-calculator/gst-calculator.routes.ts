import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'GST Calculator | CalcHarbor',
  loadComponent: () => import('./gst-calculator.component').then(m => m.GstCalculatorComponent)
}]
