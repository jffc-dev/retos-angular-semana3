
import { NgClass, NgStyle } from '@angular/common';
import { Component, signal } from '@angular/core';

type EstadoSemaforo = 'rojo' | 'amarillo' | 'verde';

interface ILuzSemaforo {
  estado: EstadoSemaforo;
  color: string;
  etiqueta: string;
}

@Component({
  selector: 'app-reto-04-semaforo',
  standalone: true,
  imports: [NgStyle, NgClass],
  templateUrl: './reto-04-semaforo.html',
  styleUrl: './reto-04-semaforo.css'
})
export class Reto04Semaforo {
  readonly luces: ILuzSemaforo[] = [
    { estado: 'rojo', color: '#dc2626', etiqueta: 'Detente' },
    { estado: 'amarillo', color: '#f59e0b', etiqueta: 'Precaución' },
    { estado: 'verde', color: '#16a34a', etiqueta: 'Avanza' },
  ];

  readonly estadoActual = signal<EstadoSemaforo>('rojo');

  siguienteEstado(): void {
    this.estadoActual.update((actual) => {
      const indiceActual = this.luces.findIndex(
        (luz) => luz.estado === actual,
      );
      const indiceSiguiente = (indiceActual + 1) % this.luces.length;
      return this.luces[indiceSiguiente].estado;
    });
  }
}
