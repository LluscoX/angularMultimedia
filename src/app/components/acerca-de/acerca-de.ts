import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-acerca-de',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './acerca-de.html',
  styleUrls: ['./acerca-de.css']
})
export class AcercaDeComponent {
  // Historia de la pizzería
  historia = {
    titulo: 'Nuestra Historia',
    contenido: `Fundada en 1985 por la familia Rossi, Pizzería La Italiana nació del sueño de traer 
                la auténtica pizza napolitana a nuestra comunidad. Comenzamos como un pequeño local 
                familiar y hoy somos un referente en la ciudad, manteniendo siempre nuestras recetas 
                tradicionales y el amor por la buena comida.`,
    anioFundacion: 1985,
    fundador: 'Familia Rossi'
  };

  // Misión, Visión y Valores
  misionVision = {
    mision: 'Ofrecer auténtica pizza italiana con ingredientes frescos y recetas tradicionales, creando experiencias memorables para nuestros clientes.',
    vision: 'Ser la pizzería de referencia en la ciudad, reconocida por nuestra calidad, tradición y servicio excepcional.',
    valores: [
      {
        icono: 'fas fa-heart',
        titulo: 'Pasión',
        descripcion: 'Amor por la auténtica cocina italiana'
      },
      {
        icono: 'fas fa-seedling',
        titulo: 'Frescura',
        descripcion: 'Ingredientes frescos y de calidad'
      },
      {
        icono: 'fas fa-users',
        titulo: 'Familia',
        descripcion: 'Trato familiar y servicio cálido'
      },
      {
        icono: 'fas fa-history',
        titulo: 'Tradición',
        descripcion: 'Recetas transmitidas por generaciones'
      }
    ]
  };

  // Equipo
  equipo = [
    {
      nombre: 'Giuseppe Rossi',
      puesto: 'Fundador & Chef Ejecutivo',
      experiencia: '40+ años de experiencia',
      descripcion: 'Maestro pizzero formado en Nápoles, Italia',
      especialidad: 'Pizza Napolitana Tradicional'
    },
    {
      nombre: 'Maria Rossi',
      puesto: 'Co-Fundadora & Pastelera',
      experiencia: '35+ años de experiencia',
      descripcion: 'Especialista en postres italianos tradicionales',
      especialidad: 'Tiramisú y Cannoli'
    },
    {
      nombre: 'Marco Rossi',
      puesto: 'Chef de Cocina',
      experiencia: '15+ años de experiencia',
      descripcion: 'Segunda generación continuando el legado familiar',
      especialidad: 'Pizzas Creativas'
    },
    {
      nombre: 'Sofia Martínez',
      puesto: 'Gerente de Servicio',
      experiencia: '8+ años de experiencia',
      descripcion: 'Encargada de que cada cliente tenga una experiencia excepcional',
      especialidad: 'Atención al Cliente'
    }
  ];

  // Logros y Reconocimientos
  reconocimientos = [
    {
      anio: 2023,
      titulo: 'Mejor Pizzería de la Ciudad',
      otorgado: 'Premios Gastronómicos Locales'
    },
    {
      anio: 2022,
      titulo: 'Certificación Auténtica Pizza Napolitana',
      otorgado: 'Associazione Verace Pizza Napoletana'
    },
    {
      anio: 2021,
      titulo: 'Excelencia en Servicio al Cliente',
      otorgado: 'Asociación de Restaurantes'
    },
    {
      anio: 2020,
      titulo: 'Premio a la Tradición Familiar',
      otorgado: 'Cámara de Comercio Local'
    }
  ];

  // Estadísticas
  estadisticas = [
    {
      numero: '38+',
      texto: 'Años de Experiencia',
      icono: 'fas fa-calendar-alt'
    },
    {
      numero: '50,000+',
      texto: 'Pizzas Servidas',
      icono: 'fas fa-pizza-slice'
    },
    {
      numero: '15+',
      texto: 'Premios y Reconocimientos',
      icono: 'fas fa-trophy'
    },
    {
      numero: '3',
      texto: 'Generaciones Familiares',
      icono: 'fas fa-users'
    }
  ];

  // Proceso de elaboración
  procesoElaboracion = [
    {
      paso: 1,
      titulo: 'Masa Artesanal',
      descripcion: 'Preparamos nuestra masa diariamente con harina 00 italiana y fermentación lenta de 48 horas.',
      icono: 'fas fa-kneading-dough'
    },
    {
      paso: 2,
      titulo: 'Ingredientes Frescos',
      descripcion: 'Seleccionamos los mejores ingredientes: tomates San Marzano, mozzarella di bufala y albahaca fresca.',
      icono: 'fas fa-seedling'
    },
    {
      paso: 3,
      titulo: 'Horno de Leña',
      descripcion: 'Cocinamos nuestras pizzas en horno de leña tradicional a 485°C por 90 segundos.',
      icono: 'fas fa-fire'
    },
    {
      paso: 4,
      titulo: 'Servicio Tradicional',
      descripcion: 'Servimos inmediatamente para garantizar la experiencia auténtica napolitana.',
      icono: 'fas fa-concierge-bell'
    }
  ];

  // Métodos de utilidad
  getAniosExperiencia(): number {
    return new Date().getFullYear() - this.historia.anioFundacion;
  }
}