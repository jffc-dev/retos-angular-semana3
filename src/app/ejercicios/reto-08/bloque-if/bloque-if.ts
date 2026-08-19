import { Component } from '@angular/core';

@Component({
  selector: 'app-bloque-if',
  imports: [],
  templateUrl: './bloque-if.html',
  styleUrl: './bloque-if.css',
})
export class BloqueIf {
  ngOnInit(): void {
    console.log('Bloque IF: se lanza el on init');
  }

  ngOnDestroy(): void {
    console.log('Bloque IF: se lanza el on destroy');
  }
}
