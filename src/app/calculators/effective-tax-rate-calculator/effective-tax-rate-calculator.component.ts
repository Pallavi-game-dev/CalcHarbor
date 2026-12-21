import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './effective-tax-rate-calculator.model.mjs'

@Component({
  selector: 'app-effective-tax-rate-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './effective-tax-rate-calculator.component.html'
})
export class EffectiveTaxRateCalculatorComponent {
  readonly calculator = model
}
