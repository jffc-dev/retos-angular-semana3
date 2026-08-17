import { NgClass, NgStyle } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

type EstadoSemaforo = 'rojo' | 'amarillo' | 'verde';

interface ILuzSemaforo {
  estado: EstadoSemaforo;
  color: string;
  etiqueta: string;
}

@Component({
  selector: 'app-reto-04-semaforo',
  standalone: true,
  imports: [NgClass, NgStyle],
  templateUrl: './reto-04-semaforo.html',
  styleUrl: './reto-04-semaforo.css'
})
export class Reto04Semaforo {
  luces: ILuzSemaforo[] = [
    { estado: 'rojo', color: '#ef4444', etiqueta: 'Alto' },
    { estado: 'amarillo', color: '#eab308', etiqueta: 'Precaución' },
    { estado: 'verde', color: '#22c55e', etiqueta: 'Siga' },
  ];

  estadoActual = signal<EstadoSemaforo>('rojo');
  luzActiva = computed(() =>
    this.luces.find((luz) => luz.estado === this.estadoActual()),
  );

  siguienteEstado(): void {
    this.estadoActual.update((actual) => {
      const indiceActual = this.luces.findIndex((luz) => luz.estado === actual);
      const siguienteIndice = (indiceActual + 1) % this.luces.length;
      return this.luces[siguienteIndice].estado;
    });
  }
}
