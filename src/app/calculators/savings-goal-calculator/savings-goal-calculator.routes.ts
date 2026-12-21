import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Savings goal Calculator | CalcHarbor',
  loadComponent: () => import('./savings-goal-calculator.component').then(m => m.SavingsGoalCalculatorComponent)
}]
