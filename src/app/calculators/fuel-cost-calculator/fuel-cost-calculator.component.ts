import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './fuel-cost-calculator.model.mjs'

@Component({
  selector: 'app-fuel-cost-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './fuel-cost-calculator.component.html'
})
export class FuelCostCalculatorComponent {
  readonly calculator = model
}
