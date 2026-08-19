import { Component, input, model, output } from '@angular/core';
import { EstadoStockPipe } from '../../../pipes/estado-stock-pipe';
import { IProductoCarrito } from '../../../interfaces/producto-carrito.interface';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [EstadoStockPipe],
  templateUrl: './product-card.html',
})
export class ProductCardComponent {
  readonly id = input.required<number>();
  readonly nombre = input.required<string>();
  readonly precio = input.required<number>();
  readonly imagen = input.required<string>();
  readonly stock = input.required<number>();

  readonly cantidad = model<number>(1);

  readonly addToCart = output<IProductoCarrito>();

  incrementar(): void {
    this.cantidad.update((valor) => valor + 1);
  }

  reducir(): void {
    this.cantidad.update((valor) => Math.max(1, valor - 1));
  }

  agregarAlCarrito(): void {
    this.addToCart.emit({
      id: this.id(),
      nombre: this.nombre(),
      precio: this.precio(),
      cantidad: this.cantidad(),
      imagen: this.imagen(),
    });
  }
}
