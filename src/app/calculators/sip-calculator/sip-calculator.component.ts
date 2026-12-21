import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './sip-calculator.model.mjs'

@Component({
  selector: 'app-sip-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './sip-calculator.component.html'
})
export class SipCalculatorComponent {
  readonly calculator = model
}
