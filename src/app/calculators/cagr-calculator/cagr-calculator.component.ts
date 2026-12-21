import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './cagr-calculator.model.mjs'

@Component({
  selector: 'app-cagr-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './cagr-calculator.component.html'
})
export class CagrCalculatorComponent {
  readonly calculator = model
}
