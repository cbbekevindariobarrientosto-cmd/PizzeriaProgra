import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class MenuComponent {
  // Categorías de pizzas
  categorias = [
    { id: 'clasicas', nombre: 'Pizzas Clásicas', icono: 'fas fa-star' },
    { id: 'especiales', nombre: 'Pizzas Especiales', icono: 'fas fa-crown' },
    { id: 'picantes', nombre: 'Pizzas Picantes', icono: 'fas fa-fire' }
  ];

  categoriaActiva = signal('clasicas');

  // Menú de pizzas
  pizzas = [
    // Pizzas Clásicas
    {
      id: 1,
      nombre: 'Margherita',
      descripcion: 'Salsa de tomate, mozzarella fresca, albahaca y aceite de oliva',
      precio: 12.99,
      precioGrande: 18.99,
      imagen: 'assets/margherita.jpg',
      ingredientes: ['Tomate', 'Mozzarella', 'Albahaca'],
      categoria: 'clasicas',
      popular: true,
      vegetariana: true
    },
    {
      id: 2,
      nombre: 'Marinara',
      descripcion: 'Salsa de tomate, ajo, orégano y aceite de oliva',
      precio: 10.99,
      precioGrande: 15.99,
      imagen: 'assets/marinara.jpg',
      ingredientes: ['Tomate', 'Ajo', 'Orégano'],
      categoria: 'clasicas',
      popular: false,
      vegetariana: true
    },
    {
      id: 3,
      nombre: '4 Stagioni',
      descripcion: 'Cuatro secciones con jamón, champiñones, alcachofas y aceitunas',
      precio: 16.99,
      precioGrande: 23.99,
      imagen: 'assets/4stagioni.jpg',
      ingredientes: ['Jamón', 'Champiñones', 'Alcachofas', 'Aceitunas'],
      categoria: 'clasicas',
      popular: true,
      vegetariana: false
    },
    {
      id: 4,
      nombre: 'Capricciosa',
      descripcion: 'Jamón, champiñones, alcachofas, aceitunas y huevo',
      precio: 15.99,
      precioGrande: 22.99,
      imagen: 'assets/capricciosa.jpg',
      ingredientes: ['Jamón', 'Champiñones', 'Alcachofas', 'Aceitunas', 'Huevo'],
      categoria: 'clasicas',
      popular: false,
      vegetariana: false
    },

    // Pizzas Especiales
    {
      id: 5,
      nombre: 'Ortolana',
      descripcion: 'Verduras de temporada a la parrilla con mozzarella di bufala',
      precio: 14.99,
      precioGrande: 21.99,
      imagen: 'assets/ortolana.jpg',
      ingredientes: ['Verduras de Temporada', 'Mozzarella di Bufala', 'Albahaca'],
      categoria: 'especiales',
      popular: true,
      vegetariana: true
    },
    {
      id: 6,
      nombre: 'Quattro Formaggi',
      descripcion: 'Mezcla de mozzarella, gorgonzola, parmesano y fontina',
      precio: 15.99,
      precioGrande: 22.99,
      imagen: 'assets/4stagioni.jpg', // Usando misma imagen temporal
      ingredientes: ['Mozzarella', 'Gorgonzola', 'Parmesano', 'Fontina'],
      categoria: 'especiales',
      popular: true,
      vegetariana: true
    },
    {
      id: 7,
      nombre: 'Prosciutto e Funghi',
      descripcion: 'Jamón crudo, champiñones y mozzarella',
      precio: 15.49,
      precioGrande: 22.49,
      imagen: 'assets/capricciosa.jpg', // Usando misma imagen temporal
      ingredientes: ['Jamón Crudo', 'Champiñones', 'Mozzarella'],
      categoria: 'especiales',
      popular: false,
      vegetariana: false
    },

    // Pizzas Picantes
    {
      id: 8,
      nombre: 'Diavola',
      descripcion: 'Salame picante, pepperoni y chiles jalapeños',
      precio: 16.49,
      precioGrande: 23.49,
      imagen: 'assets/diavola.jpg',
      ingredientes: ['Salame Picante', 'Pepperoni', 'Jalapeños'],
      categoria: 'picantes',
      popular: true,
      vegetariana: false
    },
    {
      id: 9,
      nombre: 'Calabrese',
      descripcion: 'Salchicha calabresa, cebolla roja y pimientos picantes',
      precio: 15.99,
      precioGrande: 22.99,
      imagen: 'assets/marinara.jpg', // Usando misma imagen temporal
      ingredientes: ['Salchicha Calabresa', 'Cebolla Roja', 'Pimientos Picantes'],
      categoria: 'picantes',
      popular: false,
      vegetariana: false
    }
  ];

  // Filtros
  filtroVegetariana = signal(false);
  soloPopulares = signal(false);
  terminoBusqueda = signal('');

  // Carrito
  carrito = signal<any[]>([]);
  mostrarCarrito = signal(false);

  // Métodos de filtrado
  get pizzasFiltradas() {
    return this.pizzas.filter(pizza => {
      const coincideCategoria = pizza.categoria === this.categoriaActiva();
      const coincideVegetariana = !this.filtroVegetariana() || pizza.vegetariana;
      const coincidePopular = !this.soloPopulares() || pizza.popular;
      const coincideBusqueda = pizza.nombre.toLowerCase().includes(this.terminoBusqueda().toLowerCase()) ||
                             pizza.ingredientes.some(ing => ing.toLowerCase().includes(this.terminoBusqueda().toLowerCase()));

      return coincideCategoria && coincideVegetariana && coincidePopular && coincideBusqueda;
    });
  }

  cambiarCategoria(categoriaId: string) {
    this.categoriaActiva.set(categoriaId);
  }

  // Métodos del carrito
  agregarAlCarrito(pizza: any, tamanio: 'normal' | 'grande' = 'normal') {
    const item = {
      ...pizza,
      tamanio,
      precio: tamanio === 'normal' ? pizza.precio : pizza.precioGrande,
      cantidad: 1
    };

    const carritoActual = this.carrito();
    const itemExistente = carritoActual.find(item => 
      item.id === pizza.id && item.tamanio === tamanio
    );

    if (itemExistente) {
      itemExistente.cantidad++;
    } else {
      carritoActual.push(item);
    }

    this.carrito.set([...carritoActual]);
  }

  eliminarDelCarrito(index: number) {
    const carritoActual = this.carrito();
    carritoActual.splice(index, 1);
    this.carrito.set([...carritoActual]);
  }

  actualizarCantidad(index: number, cantidad: number) {
    const carritoActual = this.carrito();
    if (cantidad <= 0) {
      this.eliminarDelCarrito(index);
    } else {
      carritoActual[index].cantidad = cantidad;
      this.carrito.set([...carritoActual]);
    }
  }

  get totalCarrito() {
    return this.carrito().reduce((total, item) => total + (item.precio * item.cantidad), 0);
  }

  get cantidadItemsCarrito() {
    return this.carrito().reduce((total, item) => total + item.cantidad, 0);
  }

  limpiarCarrito() {
    this.carrito.set([]);
    this.mostrarCarrito.set(false);
  }

  realizarPedido() {
    if (this.carrito().length > 0) {
      alert(`¡Pedido realizado! Total: $${this.totalCarrito.toFixed(2)}`);
      this.limpiarCarrito();
    }
  }

  // Métodos de utilidad
  getPizzasPorCategoria(categoriaId: string) {
    return this.pizzas.filter(pizza => pizza.categoria === categoriaId);
  }

  getIconoCategoria(categoriaId: string): string {
    const categoria = this.categorias.find(cat => cat.id === categoriaId);
    return categoria ? categoria.icono : 'fas fa-pizza-slice';
  }
}