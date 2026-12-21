import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './rectangle-area-calculator.model.mjs'

@Component({
  selector: 'app-rectangle-area-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './rectangle-area-calculator.component.html'
})
export class RectangleAreaCalculatorComponent {
  readonly calculator = model
}
