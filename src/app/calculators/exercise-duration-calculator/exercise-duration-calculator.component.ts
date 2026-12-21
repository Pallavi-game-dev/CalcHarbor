import { Component } from '@angular/core'
import { CalculatorPanelComponent } from '../../shared/calculator-panel.component'
import { model } from './exercise-duration-calculator.model.mjs'

@Component({
  selector: 'app-exercise-duration-calculator',
  standalone: true,
  imports: [CalculatorPanelComponent],
  templateUrl: './exercise-duration-calculator.component.html'
})
export class ExerciseDurationCalculatorComponent {
  readonly calculator = model
}
