import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './walking-distance-calculator.model.mjs'

@Component({
  selector: 'app-walking-distance-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './walking-distance-calculator.component.html'
})
export class WalkingDistanceCalculatorComponent {
  readonly calculator = model
}
