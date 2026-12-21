import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './rental-yield-calculator.model.mjs'

@Component({
  selector: 'app-rental-yield-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './rental-yield-calculator.component.html'
})
export class RentalYieldCalculatorComponent {
  readonly calculator = model
}
