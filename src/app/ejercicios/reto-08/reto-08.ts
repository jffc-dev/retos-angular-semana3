import { Component, model } from '@angular/core';
import { BloqueIf } from './bloque-if/bloque-if';
import { BloqueElse } from './bloque-else/bloque-else';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reto-08',
  imports: [BloqueIf, BloqueElse, FormsModule],
  templateUrl: './reto-08.html',
  styleUrl: './reto-08.css',
})
export class Reto08 {
  readonly mostrarBloquePrincipal = model(false);

  ngOnInit(): void {
    console.log('Reto 8: componente inicializado');
  }

  ngOnDestroy(): void {
    console.log('Reto 8: componente destruido');
  }
}
