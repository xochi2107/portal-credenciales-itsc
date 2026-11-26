
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface EstadoBackend {
  conectado: boolean;
  servicio: string;
  mensaje: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private readonly API_URL = 'https://localhost:3000/api';

  constructor(private http: HttpClient) {}

  probarConexion(): Observable<EstadoBackend> {
    return this.http.get<EstadoBackend>(
      `${this.API_URL}/portal/estado`
    );
  }
}
