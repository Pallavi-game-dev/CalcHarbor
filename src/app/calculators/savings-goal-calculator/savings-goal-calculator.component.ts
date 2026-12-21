import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './savings-goal-calculator.model.mjs'

@Component({
  selector: 'app-savings-goal-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './savings-goal-calculator.component.html'
})
export class SavingsGoalCalculatorComponent {
  readonly calculator = model
}
