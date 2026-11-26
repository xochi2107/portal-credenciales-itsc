
import { Component, OnInit } from '@angular/core';
import { ApiService } from './services/api';

type TipoUsuario =
  | 'ESTUDIANTE'
  | 'DOCENTE'
  | 'ADMINISTRATIVO'
  | 'VISITANTE';

type EstadoConexion =
  | 'verificando'
  | 'conectado'
  | 'desconectado';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  tipoSeleccionado: TipoUsuario | null = null;

  estadoConexion: EstadoConexion = 'verificando';

  mensajeConexion = 'Comprobando conexión...';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.probarConexion();
  }

  probarConexion(): void {
    this.estadoConexion = 'verificando';
    this.mensajeConexion = 'Comprobando conexión...';

    this.apiService.probarConexion().subscribe({
      next: (respuesta) => {
        if (respuesta.conectado) {
          this.estadoConexion = 'conectado';
          this.mensajeConexion = 'Backend conectado';
        } else {
          this.estadoConexion = 'desconectado';
          this.mensajeConexion = 'Backend no disponible';
        }
      },
      error: (error) => {
        console.error(
          'Error al conectar con el backend ITSC:',
          error
        );

        this.estadoConexion = 'desconectado';
        this.mensajeConexion = 'Sin conexión con el backend';
      }
    });
  }

  seleccionarTipo(tipo: TipoUsuario): void {
    this.tipoSeleccionado = tipo;
  }

  volverInicio(): void {
    this.tipoSeleccionado = null;
  }

  obtenerNombreTipo(): string {
    switch (this.tipoSeleccionado) {
      case 'ESTUDIANTE':
        return 'Estudiante';

      case 'DOCENTE':
        return 'Docente';

      case 'ADMINISTRATIVO':
        return 'Personal administrativo';

      case 'VISITANTE':
        return 'Visitante';

      default:
        return '';
    }
  }
}
