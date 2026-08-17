import { Component } from '@angular/core';
import { Reto04Semaforo } from './ejercicios/reto-04-semaforo/reto-04-semaforo';
import { Reto06Autofocus } from './ejercicios/reto-06-autofocus/reto-06-autofocus';

@Component({
  selector: 'app-root',
  imports: [Reto04Semaforo, Reto06Autofocus],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
