import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './exam-score-calculator.model.mjs'

@Component({
  selector: 'app-exam-score-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './exam-score-calculator.component.html'
})
export class ExamScoreCalculatorComponent {
  readonly calculator = model
}
