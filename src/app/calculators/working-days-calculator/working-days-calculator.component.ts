import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './working-days-calculator.model.mjs'

@Component({
  selector: 'app-working-days-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './working-days-calculator.component.html'
})
export class WorkingDaysCalculatorComponent {
  readonly calculator = model
}
