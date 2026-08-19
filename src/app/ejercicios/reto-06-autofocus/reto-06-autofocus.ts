import { NgClass } from '@angular/common';
import { Component, computed, signal, ElementRef, viewChild, effect } from '@angular/core';

@Component({
  selector: 'app-reto-06-autofocus',
  standalone: true,
  imports: [NgClass],
  templateUrl: './reto-06-autofocus.html',
})
export class Reto06Autofocus {
  readonly inputRef = viewChild<ElementRef<HTMLInputElement>>('inputRef');

  readonly nombre = signal('');

  readonly esValido = computed(() => this.nombre().trim().length >= 4);
  readonly mostrarError = computed(() => this.nombre().length > 0 && !this.esValido());

  constructor() {
    effect(() => this.inputRef()?.nativeElement.focus());
  }

  actualizarNombre(event: Event): void {
    const valor = (event.target as HTMLInputElement).value;
    this.nombre.set(valor);
  }

  seleccionarTodo(): void {
    this.inputRef()?.nativeElement.select();
  }

  limpiar(): void {
    this.nombre.set('');
    this.inputRef()?.nativeElement.focus();
  }
}
