import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './emi-calculator.model.mjs'

@Component({
  selector: 'app-emi-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './emi-calculator.component.html'
})
export class EmiCalculatorComponent {
  readonly calculator = model
}
