import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './right-triangle-calculator.model.mjs'

@Component({
  selector: 'app-right-triangle-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './right-triangle-calculator.component.html'
})
export class RightTriangleCalculatorComponent {
  readonly calculator = model
}
