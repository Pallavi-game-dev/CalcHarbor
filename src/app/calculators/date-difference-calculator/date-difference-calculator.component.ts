import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './date-difference-calculator.model.mjs'

@Component({
  selector: 'app-date-difference-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './date-difference-calculator.component.html'
})
export class DateDifferenceCalculatorComponent {
  readonly calculator = model
}
