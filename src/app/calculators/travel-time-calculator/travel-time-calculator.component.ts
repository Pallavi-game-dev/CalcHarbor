import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './travel-time-calculator.model.mjs'

@Component({
  selector: 'app-travel-time-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './travel-time-calculator.component.html'
})
export class TravelTimeCalculatorComponent {
  readonly calculator = model
}
