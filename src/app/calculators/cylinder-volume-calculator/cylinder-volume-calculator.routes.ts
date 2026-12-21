import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Cylinder volume Calculator | CalcHarbor',
  loadComponent: () => import('./cylinder-volume-calculator.component').then(m => m.CylinderVolumeCalculatorComponent)
}]
