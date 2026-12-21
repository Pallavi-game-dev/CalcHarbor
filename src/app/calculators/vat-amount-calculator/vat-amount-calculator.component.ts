import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './vat-amount-calculator.model.mjs'

@Component({
  selector: 'app-vat-amount-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './vat-amount-calculator.component.html'
})
export class VatAmountCalculatorComponent {
  readonly calculator = model
}
