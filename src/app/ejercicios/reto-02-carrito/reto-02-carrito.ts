import { Component, computed, signal } from '@angular/core';
import { IProductoCarrito, IProductoTienda } from '../../interfaces/producto-carrito.interface';
import { ProductCardComponent } from './product-card/product-card';

@Component({
  selector: 'app-reto-02-carrito',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './reto-02-carrito.html',
})
export class Reto02Carrito {
  readonly carrito = signal<IProductoCarrito[]>([]);

  readonly productos = signal<IProductoTienda[]>([
    { id: 1, nombre: 'Notebook Pro 16"', precio: 3799, imagen: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop&auto=format', stock: 12 },
    { id: 2, nombre: 'Mouse Ergonómico', precio: 95, imagen: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop&auto=format', stock: 60 },
    { id: 3, nombre: 'Teclado Mecánico RGB', precio: 289, imagen: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop&auto=format', stock: 0 },
    { id: 4, nombre: 'Audífonos Over-Ear', precio: 329, imagen: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&auto=format', stock: 15 },
    { id: 5, nombre: 'Smartphone Ultra', precio: 3099, imagen: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop&auto=format', stock: 7 },
    { id: 6, nombre: 'Reloj Inteligente', precio: 549, imagen: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop&auto=format', stock: 40 },
    { id: 7, nombre: 'Monitor 27" 2K', precio: 1299, imagen: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop&auto=format', stock: 9 },
    { id: 8, nombre: 'Tablet 11"', precio: 1149, imagen: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop&auto=format', stock: 6 },
    { id: 9, nombre: 'Cámara Compacta', precio: 2399, imagen: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop&auto=format', stock: 25 },
    { id: 10, nombre: 'Bocina Portátil', precio: 219, imagen: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop&auto=format', stock: 80 },
  ]);

  agregarAlCarrito(nuevoItem: IProductoCarrito): void {
    this.carrito.update((actual) => {
      const indiceExistente = actual.findIndex(
        (item) => item.id === nuevoItem.id,
      );

      if (indiceExistente === -1) return [...actual, nuevoItem];

      return actual.map((item, indice) =>
        indice === indiceExistente
          ? { ...item, cantidad: item.cantidad + nuevoItem.cantidad }
          : item,
      );
    });
  }

  readonly cantidadDeItems = computed(() =>
    this.carrito().reduce((total, item) => total + item.cantidad, 0),
  );

  readonly precioTotal = computed(() =>
    this.carrito().reduce(
      (total, item) => total + item.cantidad * item.precio,
      0,
    ),
  );
}
