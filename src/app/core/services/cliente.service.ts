import { HttpClient } from "@angular/common/http";
import { Cliente } from "../models/cliente.model";
import { environment } from "../../../environments/environment";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs"; // 

@Injectable({ providedIn: 'root' })
export class ClienteService {

  private base = `${environment.apiBusinessUrl}/clientes`;

  constructor(private http: HttpClient) {}

  // Retorna explícitamente Observable<Cliente[]>
  obtenerClientes(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.base);
  }

  crearCliente(payload: Partial<Cliente>): Observable<any> {
 
    console.log('mostrarError')
    // Implementación con HTTP POST:
    return this.http.post(this.base, payload);
  }
}