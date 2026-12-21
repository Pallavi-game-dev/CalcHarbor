import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './mileage-calculator.model.mjs'

@Component({
  selector: 'app-mileage-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './mileage-calculator.component.html'
})
export class MileageCalculatorComponent {
  readonly calculator = model
}
