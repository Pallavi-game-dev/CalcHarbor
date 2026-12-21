import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './percentage-change-calculator.model.mjs'

@Component({
  selector: 'app-percentage-change-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './percentage-change-calculator.component.html'
})
export class PercentageChangeCalculatorComponent {
  readonly calculator = model
}
