import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './fixed-deposit-calculator.model.mjs'

@Component({
  selector: 'app-fixed-deposit-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './fixed-deposit-calculator.component.html'
})
export class FixedDepositCalculatorComponent {
  readonly calculator = model
}
