import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-opciones',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './opciones.html',
  styleUrls: ['./opciones.css']
})
export class OpcionesComponent {
  opcionSeleccionada = signal<any>(null);

  // Datos de ejemplo tipo pizzas
  opciones = [
    {
      id: 1,
      nombre: 'Pizza Margherita',
      descripcion: 'Salsa de tomate, mozzarella fresca, albahaca y aceite de oliva',
      precio: 12.99,
      imagen: "assets/margherita.jpg",
      ingredientes: ['Tomate', 'Mozzarella', 'Albahaca'],
      popular: true,
      activa: true
    },
    {
      id: 2,
      nombre: 'Pizza Astagioni',
      descripcion: 'Astagioni, queso mozzarella y salsa de tomate',
      precio: 14.99,
      imagen: 'assets/4stagioni.jpg',
      ingredientes: ['Astagioni', 'Mozzarella', 'Tomate'],
      popular: true,
      activa: true
    },
    {
      id: 3,
      nombre: 'Pizza capriccionsa',
      descripcion: 'Jamón, piña, queso mozzarella y salsa de tomate',
      precio: 13.99,
      imagen: 'assets/capricciosa.jpg',
      ingredientes: ['Jamón', 'Piña', 'Mozzarella'],
      popular: false,
      activa: true
    },
    {
      id: 4,
      nombre: 'Pizza Marinara',
      descripcion: 'Mezcla de mozzarella, gorgonzola, parmesano y fontina',
      precio: 15.99,
      imagen: 'assets/marinara.jpg',
      ingredientes: ['Mozzarella', 'Gorgonzola', 'Parmesano', 'Fontina'],
      popular: false,
      activa: true
    },
    {
      id: 5,
      nombre: 'Pizza Ortalana',
      descripcion: 'Pimientos, champiñones, cebolla, aceitunas y mozzarella',
      precio: 13.49,
      imagen: 'assets/ortolana.jpg',
      ingredientes: ['Pimientos', 'Champiñones', 'Cebolla', 'Aceitunas'],
      popular: true,
      activa: true
    },
    {
      id: 6,
      nombre: 'Pizza Diavola',
      descripcion: 'Pollo a la barbacoa, cebolla caramelizada y maíz',
      precio: 16.99,
      imagen: 'assets/diavola.jpg',
      ingredientes: ['Pollo BBQ', 'Cebolla Caramelizada', 'Maíz'],
      popular: false,
      activa: true
    }
  ];

  seleccionarOpcion(opcion: any) {
    this.opcionSeleccionada.set(opcion);
  }

  toggleActiva(opcion: any) {
    opcion.activa = !opcion.activa;
  }

  agregarOpcion() {
    const nuevaOpcion = {
      id: this.opciones.length + 1,
      nombre: `Pizza Especial ${this.opciones.length + 1}`,
      descripcion: 'Nueva pizza agregada al menú',
      precio: 14.99,
      imagen: 'assets/pizza-default.jpg',
      ingredientes: ['Ingrediente 1', 'Ingrediente 2'],
      popular: false,
      activa: true
    };
    this.opciones.push(nuevaOpcion);
  }

  eliminarOpcion(id: number) {
    this.opciones = this.opciones.filter(opcion => opcion.id !== id);
    if (this.opcionSeleccionada() && this.opcionSeleccionada().id === id) {
      this.opcionSeleccionada.set(null);
    }
  }

  getOpcionesActivas(): number {
    return this.opciones.filter(opcion => opcion.activa).length;
  }

  getOpcionesPopulares(): number {
    return this.opciones.filter(opcion => opcion.popular).length;
  }

  getPrecioPromedio(): string {
    const total = this.opciones.reduce((sum, opcion) => sum + opcion.precio, 0);
    return (total / this.opciones.length).toFixed(2);
  }
}