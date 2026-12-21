import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './electricity-cost-calculator.model.mjs'

@Component({
  selector: 'app-electricity-cost-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './electricity-cost-calculator.component.html'
})
export class ElectricityCostCalculatorComponent {
  readonly calculator = model
}
