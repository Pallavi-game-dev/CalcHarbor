import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './cylinder-volume-calculator.model.mjs'

@Component({
  selector: 'app-cylinder-volume-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './cylinder-volume-calculator.component.html'
})
export class CylinderVolumeCalculatorComponent {
  readonly calculator = model
}
