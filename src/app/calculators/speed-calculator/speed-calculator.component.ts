import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './speed-calculator.model.mjs'

@Component({
  selector: 'app-speed-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './speed-calculator.component.html'
})
export class SpeedCalculatorComponent {
  readonly calculator = model
}
