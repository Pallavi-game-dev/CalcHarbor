import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './floor-tiles-calculator.model.mjs'

@Component({
  selector: 'app-floor-tiles-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './floor-tiles-calculator.component.html'
})
export class FloorTilesCalculatorComponent {
  readonly calculator = model
}
