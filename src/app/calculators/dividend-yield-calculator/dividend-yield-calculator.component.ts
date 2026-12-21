import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './dividend-yield-calculator.model.mjs'

@Component({
  selector: 'app-dividend-yield-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './dividend-yield-calculator.component.html'
})
export class DividendYieldCalculatorComponent {
  readonly calculator = model
}
