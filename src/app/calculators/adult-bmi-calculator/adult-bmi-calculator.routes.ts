import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Adult BMI Calculator | CalcHarbor',
  loadComponent: () => import('./adult-bmi-calculator.component').then(m => m.AdultBmiCalculatorComponent)
}]
