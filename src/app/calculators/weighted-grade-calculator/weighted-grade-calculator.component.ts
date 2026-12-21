import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './weighted-grade-calculator.model.mjs'

@Component({
  selector: 'app-weighted-grade-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './weighted-grade-calculator.component.html'
})
export class WeightedGradeCalculatorComponent {
  readonly calculator = model
}
