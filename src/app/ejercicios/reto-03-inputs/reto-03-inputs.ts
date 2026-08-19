import { Component, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reto-03-inputs',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './reto-03-inputs.html',
})
export class Reto03Inputs {
  readonly inputModel = model('');

  readonly inputSignal = signal('');

  actualizarInputSignal(event: Event): void {
    const valor = (event.target as HTMLInputElement).value;
    this.inputSignal.set(valor);
  }
}
