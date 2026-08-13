import { Component, DestroyRef, inject, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-bloque-if',
  imports: [],
  templateUrl: './bloque-if.html',
  styleUrl: './bloque-if.css'
})
export class BloqueIf {
  ngOnInit(){
    console.log('se lanza el on init')
  }

  ngOnDestroy(){
    console.log('se lanza el on destroy')
  }
}
