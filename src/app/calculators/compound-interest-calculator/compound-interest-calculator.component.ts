import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './compound-interest-calculator.model.mjs'

@Component({
  selector: 'app-compound-interest-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './compound-interest-calculator.component.html'
})
export class CompoundInterestCalculatorComponent {
  readonly calculator = model
}
