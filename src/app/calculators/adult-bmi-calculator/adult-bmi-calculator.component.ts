import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './adult-bmi-calculator.model.mjs'

@Component({
  selector: 'app-adult-bmi-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './adult-bmi-calculator.component.html'
})
export class AdultBmiCalculatorComponent {
  readonly calculator = model
}
