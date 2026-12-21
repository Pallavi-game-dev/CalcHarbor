import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './reverse-gst-calculator.model.mjs'

@Component({
  selector: 'app-reverse-gst-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './reverse-gst-calculator.component.html'
})
export class ReverseGstCalculatorComponent {
  readonly calculator = model
}
