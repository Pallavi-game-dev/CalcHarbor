import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './sales-tax-calculator.model.mjs'

@Component({
  selector: 'app-sales-tax-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './sales-tax-calculator.component.html'
})
export class SalesTaxCalculatorComponent {
  readonly calculator = model
}
