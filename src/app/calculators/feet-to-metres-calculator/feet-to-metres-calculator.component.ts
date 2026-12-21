import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './feet-to-metres-calculator.model.mjs'

@Component({
  selector: 'app-feet-to-metres-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './feet-to-metres-calculator.component.html'
})
export class FeetToMetresCalculatorComponent {
  readonly calculator = model
}
