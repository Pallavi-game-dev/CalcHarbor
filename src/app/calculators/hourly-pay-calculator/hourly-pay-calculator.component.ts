import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './hourly-pay-calculator.model.mjs'

@Component({
  selector: 'app-hourly-pay-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './hourly-pay-calculator.component.html'
})
export class HourlyPayCalculatorComponent {
  readonly calculator = model
}
