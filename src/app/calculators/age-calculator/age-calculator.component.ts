import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './age-calculator.model.mjs'

@Component({
  selector: 'app-age-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './age-calculator.component.html'
})
export class AgeCalculatorComponent {
  readonly calculator = model
}
