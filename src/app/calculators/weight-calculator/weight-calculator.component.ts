import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './weight-calculator.model.mjs'

@Component({
  selector: 'app-weight-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './weight-calculator.component.html'
})
export class WeightCalculatorComponent {
  readonly calculator = model
}
