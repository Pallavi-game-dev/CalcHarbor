import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './running-pace-calculator.model.mjs'

@Component({
  selector: 'app-running-pace-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './running-pace-calculator.component.html'
})
export class RunningPaceCalculatorComponent {
  readonly calculator = model
}
