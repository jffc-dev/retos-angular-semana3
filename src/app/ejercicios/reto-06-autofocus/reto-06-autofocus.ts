import { NgClass } from '@angular/common';
import { Component, computed, effect, ElementRef, signal, viewChild } from '@angular/core';

@Component({
  selector: 'app-reto-06-autofocus',
  standalone: true,
  imports: [NgClass],
  templateUrl: './reto-06-autofocus.html',
})
export class Reto06Autofocus {
  inputRef = viewChild<ElementRef<HTMLInputElement>>('inputRef');
  nombre = signal('');

  esValido = computed(() => this.nombre().trim().length >= 3);
  mostrarError = computed(() => this.nombre().length > 0 && !this.esValido());

  constructor() {
    effect(() => this.inputRef()?.nativeElement.focus());
  }

  actualizarNombre(event: Event): void {
    this.nombre.set((event.target as HTMLInputElement).value);
  }

  seleccionarTodo(): void {
    this.inputRef()?.nativeElement.select();
  }

  limpiar(): void {
    this.nombre.set('');
    this.inputRef()?.nativeElement.focus();
  }
}
