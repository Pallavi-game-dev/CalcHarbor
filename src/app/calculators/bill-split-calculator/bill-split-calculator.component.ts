import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './bill-split-calculator.model.mjs'

@Component({
  selector: 'app-bill-split-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './bill-split-calculator.component.html'
})
export class BillSplitCalculatorComponent {
  readonly calculator = model
}
