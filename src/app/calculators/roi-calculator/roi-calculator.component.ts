import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './roi-calculator.model.mjs'

@Component({
  selector: 'app-roi-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './roi-calculator.component.html'
})
export class RoiCalculatorComponent {
  readonly calculator = model
}
