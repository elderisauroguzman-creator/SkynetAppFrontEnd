import { Injectable } from "@angular/core";
import { environment } from "../../../environments/environment";
import { HttpClient } from "@angular/common/http";
import { Empleado } from "../models/empleado.model";
import { Observable } from "rxjs";

@Injectable({ providedIn: 'root' })
export class EmpleadoService {
  private base = `${environment.apiBusinessUrl}/empleados`;

  constructor(private http: HttpClient) {}

  obtenerEmpleados(): Observable<Empleado[]> {
    return this.http.get<Empleado[]>(this.base);
  }

  crearEmpleado(payload: Partial<Empleado>): Observable<Empleado> {
    return this.http.post<Empleado>(this.base, payload);
  }

  actualizarEmpleado(id: number, payload: Partial<Empleado>): Observable<Empleado> {
    return this.http.put<Empleado>(`${this.base}/${id}`, payload);
  }

  eliminarEmpleado(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
