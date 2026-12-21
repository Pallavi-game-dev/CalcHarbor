import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './discount-calculator.model.mjs'

@Component({
  selector: 'app-discount-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './discount-calculator.component.html'
})
export class DiscountCalculatorComponent {
  readonly calculator = model
}
