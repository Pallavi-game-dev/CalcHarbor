import type { Routes } from '@angular/router'

export const routes: Routes = [{
  path: '',
  title: 'Exam score Calculator | CalcHarbor',
  loadComponent: () => import('./exam-score-calculator.component').then(m => m.ExamScoreCalculatorComponent)
}]
