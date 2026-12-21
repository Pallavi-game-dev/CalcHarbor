import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './markup-calculator.model.mjs'

@Component({
  selector: 'app-markup-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './markup-calculator.component.html'
})
export class MarkupCalculatorComponent {
  readonly calculator = model
}
