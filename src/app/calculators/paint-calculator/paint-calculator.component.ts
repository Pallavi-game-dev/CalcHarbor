import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './paint-calculator.model.mjs'

@Component({
  selector: 'app-paint-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './paint-calculator.component.html'
})
export class PaintCalculatorComponent {
  readonly calculator = model
}
