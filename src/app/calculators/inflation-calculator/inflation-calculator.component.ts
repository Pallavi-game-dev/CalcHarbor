import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './inflation-calculator.model.mjs'

@Component({
  selector: 'app-inflation-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './inflation-calculator.component.html'
})
export class InflationCalculatorComponent {
  readonly calculator = model
}
