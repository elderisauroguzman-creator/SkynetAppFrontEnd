import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Empleado } from '../../../core/models/empleado.model';
import { EmpleadoService } from '../../../core/services/empleado.service';

@Component({
  selector: 'app-empleados',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatExpansionModule,
    MatIconModule,
    MatTableModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule
  ],
  templateUrl: './empleados.html',
  styleUrls: ['./empleados.css']
})
export class EmpleadosComponent implements OnInit {

  empleados: Empleado[] = [];
  form: FormGroup;
  submitting = false;
  loading = false;
  error = '';
  editingEmpleadoId: number | null = null;

  constructor(private fb: FormBuilder, private empleadoSvc: EmpleadoService) {
    this.form = this.fb.group({
      codigo: ['', Validators.required],
      nombre: ['', Validators.required],
      idPuesto: [null, Validators.required],
      telefono: [''],
      email: [''],
      activo: [true]
    });
  }

  ngOnInit(): void {
    //this.loadEmpleados();
  }

  loadEmpleados() {
    this.empleadoSvc.obtenerEmpleados().subscribe({
      next: (data) => this.empleados = data,
      error: (e) => { console.error(e); this.error = 'No se pudieron cargar empleados'; }
    });
  }

  saveEmpleado() {
    if (this.form.invalid) return;
    this.submitting = true;

    const payload: Partial<Empleado> = {
      codigo: this.form.value.codigo,
      nombre: this.form.value.nombre,
      idPuesto: this.form.value.idPuesto,
      telefono: this.form.value.telefono,
      email: this.form.value.email,
      activo: this.form.value.activo
    };

    if (this.editingEmpleadoId) {
      // Editar
      this.empleadoSvc.actualizarEmpleado(this.editingEmpleadoId, payload as Empleado).subscribe({
        next: () => { this.submitting = false; this.form.reset({ activo: true }); this.editingEmpleadoId = null; this.loadEmpleados(); },
        error: (err) => { console.error(err); this.submitting = false; this.error = 'Error actualizando empleado'; }
      });
    } else {
      // Crear
      this.empleadoSvc.crearEmpleado(payload as Empleado).subscribe({
        next: () => { this.submitting = false; this.form.reset({ activo: true }); this.loadEmpleados(); },
        error: (err) => { console.error(err); this.submitting = false; this.error = 'Error creando empleado'; }
      });
    }
  }

  editEmpleado(e: Empleado) {
    this.editingEmpleadoId = e.idEmpleado;
    this.form.patchValue({
      codigo: e.codigo,
      nombre: e.nombre,
      idPuesto: e.idPuesto,
      telefono: e.telefono,
      email: e.email,
      activo: e.activo
    });
  }

  deleteEmpleado(id: number) {
    if (!confirm('¿Eliminar este empleado?')) return;
    this.empleadoSvc.eliminarEmpleado(id).subscribe({
      next: () => this.loadEmpleados(),
      error: (err) => { console.error(err); this.error = 'Error eliminando empleado'; }
    });
  }

  cancelEdit() {
    this.editingEmpleadoId = null;
    this.form.reset({ activo: true });
  }
  CargarRegistrosemp(){
  this.loadEmpleados();
}
}
