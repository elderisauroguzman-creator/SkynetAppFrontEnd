import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms'; // 👈 Importar FormGroup
import { ClienteService } from '../../core/services/cliente.service';
import { Cliente } from '../../core/models/cliente.model'; 
import {MatExpansionModule} from '@angular/material/expansion';
import {MatIconModule} from '@angular/material/icon';



@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatExpansionModule, MatIconModule],
  templateUrl: './clientes.html',
  styleUrls: ['./clientes.css']
})
export class ClientesComponent implements OnInit {
  
  clientes: Cliente[] = [];
  form: FormGroup; // 👈 Declaración de la propiedad 'form'
  
  submitting = false;
  error = '';

  // 1. EL CONSTRUCTOR AHORA INICIALIZA EL FORMULARIO
  constructor(private fb: FormBuilder, private clienteSvc: ClienteService) {
    // ✅ CORRECCIÓN: Inicialización movida dentro del constructor
    // Aquí, 'this.fb' ya está inicializado y se puede usar.
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      direccion: [''],
      latitud: [null],
      longitud: [null],
      telefono: [''],
      email: [''],
      NIT: [''] // El NIT no está en el payload, pero se deja en el form group
    });
  }

  ngOnInit(): void {
   // this.loadClientes();
  }

  loadClientes() {
    this.clienteSvc.obtenerClientes().subscribe({
      next: (c) => this.clientes = c,
      error: (e) => { console.error(e); this.error = 'No se pudieron cargar clientes'; }
    });
  }

crearCliente() {
  // Verificamos que el formulario sea válido antes de continuar
  if (this.form.invalid) return; 
  this.submitting = true;
  
  // ✅ CORRECCIÓN: Usamos aserciones de tipo ('as string' y 'as number | null')
  // para eliminar la posibilidad de 'undefined' del FormValue, 
  // confiando en que la validación lo garantiza.
  const payload: Partial<Cliente> = { 
    // Usamos 'as string' para decirle a TypeScript que confíe en la validación 'required'.
    nombre: this.form.get('nombre')!.value as string,
    
    // Usamos 'as string | undefined' o 'as string | null' para los campos opcionales,
    // o simplemente permitimos la inferencia del formulario si el modelo Cliente permite 'undefined' o 'null'.
    direccion: this.form.value.direccion as string | undefined, 
    latitud: this.form.value.latitud as number | undefined, 
    longitud: this.form.value.longitud as number | undefined,
    telefono: this.form.value.telefono as string | undefined,
    email: this.form.value.email as string | undefined,
     NIT: this.form.value.NIT as string | undefined,
    // NIT no se incluye en el payload
  };

  // ✅ ¡IMPORTANTE! Asegúrate de que el servicio acepte Partial<Cliente>.
  this.clienteSvc.crearCliente(payload).subscribe({
    next: () => { this.submitting = false; this.form.reset(); this.loadClientes(); },
    error: (err) => { console.error(err); this.submitting = false; this.error = 'Error creando cliente'; }
  });
}
CargarRegistros(){
  this.loadClientes();
}
}