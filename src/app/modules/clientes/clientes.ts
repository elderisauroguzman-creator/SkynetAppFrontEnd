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
  form: FormGroup; 
  
  submitting = false;
  error = '';

  // CONSTRUCTOR INICIALIZA EL FORMULARIO
  constructor(private fb: FormBuilder, private clienteSvc: ClienteService) {
    
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      direccion: [''],
      latitud: [null],
      longitud: [null],
      telefono: [''],
      email: [''],
      NIT: [''] 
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
  
  if (this.form.invalid) return; 
  this.submitting = true;
  
  const payload: Partial<Cliente> = { 

    nombre: this.form.get('nombre')!.value as string,
    

    direccion: this.form.value.direccion as string | undefined, 
    latitud: this.form.value.latitud as number | undefined, 
    longitud: this.form.value.longitud as number | undefined,
    telefono: this.form.value.telefono as string | undefined,
    email: this.form.value.email as string | undefined,
     NIT: this.form.value.NIT as string | undefined,
    // NIT no se incluye en el payload
  };


  this.clienteSvc.crearCliente(payload).subscribe({
    next: () => { this.submitting = false; this.form.reset(); this.loadClientes(); },
    error: (err) => { console.error(err); this.submitting = false; this.error = 'Error creando cliente'; }
  });
}
CargarRegistros(){
  this.loadClientes();
}
}