import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Visita } from '../models/visita.model';

@Injectable({
  providedIn: 'root'
})
export class ReportesService {
  private baseUrl = `${environment.apiBusinessUrl}/Dashboard`;

  constructor(private http: HttpClient) {}

  // 🔹 Obtener visitas por técnico
  getVisitasPorTecnico(idTecnico: number): Observable<Visita[]> {
    return this.http.get<Visita[]>(`${this.baseUrl}/tecnico/${idTecnico}`);
  }

  // 🔹 Obtener todas las visitas (para reporte general)
  getTodasLasVisitas(): Observable<Visita[]> {
    return this.http.get<Visita[]>(this.baseUrl);
  }

  // 🔹 Generar reporte PDF (si lo implementas en backend)
  descargarReportePDF(): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/reporte`, { responseType: 'blob' });
  }
}
