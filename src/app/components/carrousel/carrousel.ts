import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carrousel.html',
  styleUrls: ['./carrousel.css']
})
export class CarouselComponent {
  // Usamos signals para mejor rendimiento (Angular 16+)
  currentSlide = signal(0);
  
  // Array de imágenes - MODIFICA ESTAS RUTAS
  images = [
    {
      id: 1,
      src: 'assets/slide1.jpg',
      alt: 'Imagen 1',
      title: 'Pizza peperoni',
      description: 'Descripción de la primera imagen'
    },
    {
      id: 2,
      src: 'assets/slide2.jpg', 
      alt: 'Imagen 2',
      title: 'Pizza mantequilla',
      description: 'Descripción de la segunda imagen'
    },
    {
      id: 3,
      src: 'assets/slide3.jpg',
      alt: 'Imagen 3',
      title: 'Pizza chorizo',
      description: 'Descripción de la tercera imagen'
    }
  ];

  // Navegación simple sin dependencias de Bootstrap JS
  nextSlide(): void {
    const next = (this.currentSlide() + 1) % this.images.length;
    this.currentSlide.set(next);
  }

  prevSlide(): void {
    const prev = (this.currentSlide() - 1 + this.images.length) % this.images.length;
    this.currentSlide.set(prev);
  }

  goToSlide(index: number): void {
    this.currentSlide.set(index);
  }

  // Auto-rotación opcional
  startAutoRotation(): void {
    setInterval(() => {
      this.nextSlide();
    }, 4000);
  }

  ngOnInit(): void {
    // Descomenta si quieres auto-rotación
    // this.startAutoRotation();
  }
}