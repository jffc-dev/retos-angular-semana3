import { Component } from '@angular/core';

@Component({
  selector: 'app-bloque-else',
  imports: [],
  templateUrl: './bloque-else.html',
  styleUrl: './bloque-else.css',
})
export class BloqueElse {
  private referenciaIntervalo?: number;
  private referenciaTimeOut?: number;

  ngOnInit(): void {
    console.log('Bloque ELSE: se lanza el on init');

    this.referenciaIntervalo = setInterval(() => {
      console.log('Intervalo activo cada 3 segundos');
    }, 3000);

    this.referenciaTimeOut = setTimeout(() => {
      console.log('Mensaje único después de 6 segundos');
    }, 6000);
  }

  ngOnDestroy(): void {
    clearInterval(this.referenciaIntervalo);
    clearTimeout(this.referenciaTimeOut);

    console.log('Bloque ELSE: se lanza el on destroy');
  }
}
