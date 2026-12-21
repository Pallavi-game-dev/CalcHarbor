import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './time-calculator.model.mjs'

@Component({
  selector: 'app-time-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './time-calculator.component.html'
})
export class TimeCalculatorComponent {
  readonly calculator = model
}
