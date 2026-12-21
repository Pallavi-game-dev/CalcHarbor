import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './simple-interest-calculator.model.mjs'

@Component({
  selector: 'app-simple-interest-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './simple-interest-calculator.component.html'
})
export class SimpleInterestCalculatorComponent {
  readonly calculator = model
}
