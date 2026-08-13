import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-bloque-else',
  imports: [],
  templateUrl: './bloque-else.html',
  styleUrl: './bloque-else.css'
})
export class BloqueElse {

  private referenciaIntervalo?: number
  private referenciaTimeOut?: number

  ngOnInit(){
    console.log('se lanza el on init')

    this.referenciaIntervalo = setInterval(()=>{
      console.log('Imprimiendo en intervalo cada 2 segundos')
    }, 2000)

    this.referenciaTimeOut = setTimeout(()=>{
      console.log('Imprimiendo despues de 5 segundos')
    }, 5000)
  }

  ngOnDestroy(){

    clearInterval(this.referenciaIntervalo)
    clearTimeout(this.referenciaTimeOut)

    console.log('se lanza el on destroy')
  }
}
