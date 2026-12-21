import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './gst-calculator.model.mjs'

@Component({
  selector: 'app-gst-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './gst-calculator.component.html'
})
export class GstCalculatorComponent {
  readonly calculator = model
}
