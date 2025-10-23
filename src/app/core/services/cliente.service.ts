import { HttpClient } from "@angular/common/http";
import { Cliente } from "../models/cliente.model";
import { environment } from "../../../environments/environment";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs"; // 👈 Importar Observable

@Injectable({ providedIn: 'root' })
export class ClienteService {

  private base = `${environment.apiBusinessUrl}/clientes`;

  constructor(private http: HttpClient) {}

  // 1. Método para OBTENER Clientes
  // Retorna explícitamente Observable<Cliente[]>
  obtenerClientes(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.base);
  }

  // 2. Método para CREAR Cliente (el que estaba causando el error)
  // Ahora debe devolver un Observable, típicamente Observable<any> o Observable<Cliente> (si el backend devuelve el objeto creado).
  crearCliente(payload: Partial<Cliente>): Observable<any> {
    // Si aún no implementas la lógica, devuelve un Observable dummy para que el compilador no falle:
    // return of({}); 
    console.log('mostrarError')
    // Implementación correcta con HTTP POST:
    return this.http.post(this.base, payload);
  }
}