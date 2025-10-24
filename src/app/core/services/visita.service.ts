import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Visita } from '../models/visita.model';

export interface EgresoPayload {
  latitudVisita: number;
  longitudVisita: number;
  fechaEgreso: string;
  observaciones?: string;
  solventado: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class VisitaService {

 registrarEgreso(idVisita: number, payload: EgresoPayload): Observable<any> {
  const url = `${this.baseUrl}/finalizar/${idVisita}`;
  return this.http.post(url, payload, { responseType: 'text' }); //  indicar text
}
  private baseUrl = `${environment.apiBusinessUrl}/visitas`;   // Endpoint del microservicio BusinessService
  private clientesUrl = `${environment.apiBusinessUrl}/clientes`;

  constructor(private http: HttpClient) {}

  // Obtener todas las visitas
  getVisitas(idEmpleado: number): Observable<Visita[]> {
  return this.http.get<Visita[]>(`${this.baseUrl}/tecnico/${idEmpleado}`);
}

  getTodasVisitas(): Observable<Visita[]> {
  return this.http.get<Visita[]>(`${this.baseUrl}`);
}

  // Obtener una visita por ID
  getVisitaById(id: number): Observable<Visita> {
    return this.http.get<Visita>(`${this.baseUrl}/${id}`);
  }

  // Crear nueva visita
  createVisita(visita: Visita): Observable<Visita> {
    return this.http.post<Visita>(this.baseUrl+"/planificar", visita);
  }

  // Actualizar visita existente
  updateVisita(id: number, visita: Visita): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, visita);
  }

  //  Eliminar visita - no implementada aun
  deleteVisita(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  // Listar clientes (para seleccionar en creación/edición de visita)
  getClientes(): Observable<any[]> {
    return this.http.get<any[]>(this.clientesUrl);
  }

  // Crear nuevo cliente
  createCliente(cliente: any): Observable<any> {
    return this.http.post<any>(this.clientesUrl, cliente);
  }

  // Obtener visitas asignadas a un técnico
  getVisitasPorTecnico(idEmpleado: number): Observable<Visita[]> {
  return this.http.get<Visita[]>(`${this.baseUrl}/tecnico/${idEmpleado}`);
}

  // Generar reporte de visitas (puede devolver PDF o JSON según backend)
  getReporteVisitas(): Observable<any> {
    return this.http.get(`${this.baseUrl}/reporte`, { responseType: 'blob' });
  }
}
