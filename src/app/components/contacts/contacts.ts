import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contactos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacts.html',
  styleUrls: ['./contacts.css']
})
export class ContactosComponent {
  // Información de la pizzería
  pizzeriaInfo = {
    nombre: 'Pizzería La Italiana',
    slogan: 'Auténtica pizza italiana desde 1985',
    telefono: '+1 (555) 123-4567',
    whatsapp: '+1 (555) 123-4567',
    email: 'info@pizzeriaitaliana.com',
    direccion: '123 Calle Principal, Ciudad, Estado 12345',
    horario: [
      { dias: 'Lunes - Jueves', horas: '11:00 AM - 10:00 PM' },
      { dias: 'Viernes - Sábado', horas: '11:00 AM - 11:00 PM' },
      { dias: 'Domingo', horas: '12:00 PM - 9:00 PM' }
    ]
  };

  // Sucursales
  sucursales = [
    {
      id: 1,
      nombre: 'Sucursal Centro',
      direccion: '123 Calle Principal, Centro',
      telefono: '+1 (555) 123-4567',
      horario: '11:00 AM - 10:00 PM'
    },
    {
      id: 2,
      nombre: 'Sucursal Norte',
      direccion: '456 Avenida Norte, Zona Norte',
      telefono: '+1 (555) 123-4568',
      horario: '11:00 AM - 11:00 PM'
    },
    {
      id: 3,
      nombre: 'Sucursal Sur',
      direccion: '789 Boulevard Sur, Zona Sur',
      telefono: '+1 (555) 123-4569',
      horario: '12:00 PM - 9:00 PM'
    }
  ];

  // Formulario de contacto
  contactoForm = {
    nombre: '',
    email: '',
    telefono: '',
    asunto: '',
    mensaje: '',
    sucursal: '',
    tipoConsulta: 'general'
  };

  // Estados
  formEnviado = signal(false);
  enviando = signal(false);

  // Tipos de consulta
  tiposConsulta = [
    { value: 'general', label: 'Consulta General' },
    { value: 'pedido', label: 'Problema con Pedido' },
    { value: 'queja', label: 'Queja o Sugerencia' },
    { value: 'trabajo', label: 'Solicitud de Trabajo' },
    { value: 'eventos', label: 'Eventos y Catering' }
  ];

  // Métodos de contacto rápido
  llamar(telefono: string) {
    window.open(`tel:${telefono}`, '_self');
  }

  enviarWhatsapp(telefono: string) {
    const mensaje = `Hola, me gustaría hacer una consulta sobre sus pizzas.`;
    window.open(`https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`, '_blank');
  }

  enviarEmail(email: string) {
    window.open(`mailto:${email}`, '_self');
  }

  abrirMapa(direccion: string) {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direccion)}`, '_blank');
  }

  // Envío del formulario
  enviarFormulario() {
    if (this.validarFormulario()) {
      this.enviando.set(true);
      
      // Simular envío
      setTimeout(() => {
        console.log('Formulario enviado:', this.contactoForm);
        this.enviando.set(false);
        this.formEnviado.set(true);
        this.limpiarFormulario();
        
        // Resetear después de 5 segundos
        setTimeout(() => {
          this.formEnviado.set(false);
        }, 5000);
      }, 2000);
    }
  }

  validarFormulario(): boolean {
    return this.contactoForm.nombre.trim() !== '' && 
           this.contactoForm.email.trim() !== '' && 
           this.contactoForm.mensaje.trim() !== '';
  }

  limpiarFormulario() {
    this.contactoForm = {
      nombre: '',
      email: '',
      telefono: '',
      asunto: '',
      mensaje: '',
      sucursal: '',
      tipoConsulta: 'general'
    };
  }

  // Métodos de utilidad
  getIconoTipoConsulta(tipo: string): string {
    const iconos: { [key: string]: string } = {
      general: 'fas fa-question-circle',
      pedido: 'fas fa-pizza-slice',
      queja: 'fas fa-comment-alt',
      trabajo: 'fas fa-briefcase',
      eventos: 'fas fa-calendar-alt'
    };
    return iconos[tipo] || 'fas fa-envelope';
  }
}