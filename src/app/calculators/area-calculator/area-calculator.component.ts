import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './area-calculator.model.mjs'

@Component({
  selector: 'app-area-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './area-calculator.component.html'
})
export class AreaCalculatorComponent {
  readonly calculator = model
}
