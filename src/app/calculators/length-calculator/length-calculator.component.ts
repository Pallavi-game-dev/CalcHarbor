import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './length-calculator.model.mjs'

@Component({
  selector: 'app-length-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './length-calculator.component.html'
})
export class LengthCalculatorComponent {
  readonly calculator = model
}
