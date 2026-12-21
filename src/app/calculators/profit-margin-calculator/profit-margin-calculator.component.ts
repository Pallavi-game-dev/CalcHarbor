import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './profit-margin-calculator.model.mjs'

@Component({
  selector: 'app-profit-margin-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './profit-margin-calculator.component.html'
})
export class ProfitMarginCalculatorComponent {
  readonly calculator = model
}
