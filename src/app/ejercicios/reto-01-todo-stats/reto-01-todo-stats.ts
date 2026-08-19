import { Component, computed, effect, signal } from '@angular/core';
import { ITarea } from '../../interfaces/tarea.interface';
import { TareaItemComponent } from './tarea-item/tarea-item';

@Component({
  selector: 'app-reto-01-todo-stats',
  standalone: true,
  imports: [TareaItemComponent],
  templateUrl: './reto-01-todo-stats.html',
})
export class Reto01TodoStats {
  readonly tareas = signal<ITarea[]>([
    { id: 1, texto: 'Repasar signal()', completada: true },
    { id: 2, texto: 'Practicar computed()', completada: false },
    { id: 3, texto: 'Dominar effect()', completada: false },
    { id: 4, texto: 'Crear un proyecto nuevo', completada: false },
  ]);

  constructor() {
    effect(() => {
      document.title = `Tienes ${this.pendientes()} tareas pendientes`;
    });
  }

  readonly total = computed(() => this.tareas().length);

  readonly completadas = computed(
    () => this.tareas().filter((tarea) => tarea.completada).length,
  );

  readonly pendientes = computed(
    () => this.tareas().filter((tarea) => !tarea.completada).length,
  );

  readonly porcentajeAvance = computed(() => {
    if (this.total() === 0) return 0;
    return Math.round((this.completadas() / this.total()) * 100);
  });

  agregarTarea(input: HTMLInputElement): void {
    const texto = input.value.trim();
    if (!texto) return;

    const nuevaTarea: ITarea = { id: Date.now(), texto, completada: false };
    this.tareas.update((previas) => [...previas, nuevaTarea]);
    input.value = '';
  }

  alternarCompletada(id: number): void {
    this.tareas.update((previas) =>
      previas.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea,
      ),
    );
  }

  eliminarTarea(id: number): void {
    this.tareas.update((previas) => previas.filter((tarea) => tarea.id !== id));
  }
}
