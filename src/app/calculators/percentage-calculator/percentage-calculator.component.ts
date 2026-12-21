import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './percentage-calculator.model.mjs'

@Component({
  selector: 'app-percentage-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './percentage-calculator.component.html'
})
export class PercentageCalculatorComponent {
  readonly calculator = model
}
