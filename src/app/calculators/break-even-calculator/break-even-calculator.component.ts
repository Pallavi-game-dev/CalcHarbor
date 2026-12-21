import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './break-even-calculator.model.mjs'

@Component({
  selector: 'app-break-even-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './break-even-calculator.component.html'
})
export class BreakEvenCalculatorComponent {
  readonly calculator = model
}
