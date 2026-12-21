import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './unit-price-calculator.model.mjs'

@Component({
  selector: 'app-unit-price-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './unit-price-calculator.component.html'
})
export class UnitPriceCalculatorComponent {
  readonly calculator = model
}
