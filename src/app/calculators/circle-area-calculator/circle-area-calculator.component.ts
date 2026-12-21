import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './circle-area-calculator.model.mjs'

@Component({
  selector: 'app-circle-area-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './circle-area-calculator.component.html'
})
export class CircleAreaCalculatorComponent {
  readonly calculator = model
}
