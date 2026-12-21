import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Exercise duration Calculator | CalcHarbor',
  loadComponent: () => import('./exercise-duration-calculator.component').then(m => m.ExerciseDurationCalculatorComponent)
}]
