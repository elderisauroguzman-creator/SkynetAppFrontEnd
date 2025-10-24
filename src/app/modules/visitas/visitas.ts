import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatExpansionModule} from '@angular/material/expansion';
import {MatIconModule} from '@angular/material/icon';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms'; 
import { VisitaService } from '../../core/services/visita.service';
import { ClienteService } from '../../core/services/cliente.service';
import { EmpleadoService } from '../../core/services/empleado.service';
import { Visita } from '../../core/models/visita.model';
import { Cliente } from '../../core/models/cliente.model';
import { Empleado } from '../../core/models/empleado.model';


@Component({
  selector: 'app-visitas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatExpansionModule, MatIconModule],
  templateUrl: './visitas.html',
  styleUrls: ['./visitas.css']
})
export class VisitasComponent implements OnInit {
  visitas: Visita[] = [];
  clientes: Cliente[] = [];
  empleados: Empleado[] = [];

  form: FormGroup;
  
  loading = false;
  error = '';
submitting: any;
  listaVisitas: Visita[];

  constructor(
    private fb: FormBuilder, //  'fb' 
    private visitaSvc: VisitaService,
    private clienteSvc: ClienteService,
    private empleadoSvc: EmpleadoService
  ) {

    this.form = this.fb.group({
   
      idCliente: [null, Validators.required],
      idEmpleado: [null, Validators.required],
      fechaVisita: ['', Validators.required],
      incidencia: ['', [Validators.required, Validators.maxLength(500)]],
      prioridad: [3],
      costoServicio: [0]
    });
  }

  ngOnInit(): void {
    this.loadCatalogs();
    //this.loadVisitas();
  }

  loadCatalogs() {
    this.clienteSvc.obtenerClientes().subscribe({ next: c => this.clientes = c, error: e => console.error(e) });
    this.empleadoSvc.obtenerEmpleados().subscribe({
    next: e => { this.empleados = e; console.log('Empleados cargados:', e); },
    error: e => console.error('Error cargando empleados', e)
  });
  }

loadVisitas() {
  this.visitaSvc.getTodasVisitas().subscribe({
    next: visitas => {
      this.listaVisitas = visitas;
      console.log('Visitas cargadas:', visitas);
    },
    error: err => {
      console.error('Error cargando visitas', err);
      this.listaVisitas = []; 
  });


  }

crearVisita() {
  if (this.form.invalid) return; // Validación del formulario
  this.loading = true;
  this.error = '';

  // objeto Visita
  const pay: Visita = {
    idCliente: this.form.value.idCliente!,
    idEmpleado: this.form.value.idEmpleado!,
    fechaVisita: new Date(this.form.value.fechaVisita!).toISOString(),
    incidencia: this.form.value.incidencia!,
    prioridad: this.form.value.prioridad!,
    costoServicio: this.form.value.costoServicio!,
    solventado: false,
    latitud: 0,
    longitud: 0
  };

  // Llamada al servicio
  this.visitaSvc.createVisita(pay).subscribe({
    next: () => {
    
      this.form.reset({ prioridad: 3, costoServicio: 0 });
      this.loading = false;

      this.loadVisitas();
    },
    error: (err) => {
      console.error('Error creando visita:', err);
      this.loading = false;
      this.error = 'Error creando visita';
    }
  });
}

abrirMaps(c: { id: number, nombre: string, latitud: number, longitud: number }) {
  console.log('Intentando abrir mapa con:', c);

  if (!c.latitud || !c.longitud || c.latitud === 0 || c.longitud === 0) {
    alert(`Cliente "${c.nombre}" no tiene coordenadas válidas`);
    return;
  }

  const url = `https://www.google.com/maps?q=${c.latitud},${c.longitud}`;
  window.open(url, '_blank');
}


registrarEgreso(v: Visita) {
  if (!navigator.geolocation) { 
    alert('Geolocalización no soportada'); 
    return; 
  }

  navigator.geolocation.getCurrentPosition(pos => {
   
    const payload: EgresoPayload = {
      latitudVisita: pos.coords.latitude,
      longitudVisita: pos.coords.longitude,
      fechaEgreso: new Date().toISOString(),
      observaciones: 'Egreso registrado desde app',
      solventado: true
    };

    // Llamada al servicio
    this.visitaSvc.registrarEgreso(v.idVisita!, payload)
      .subscribe({
        next: () => {
          // lista de visitas para reflejar el cambio
          this.loadVisitas();
        },
        error: e => console.error('Error en registrarEgreso', e)
      });
  }, err => {
    alert('Error al obtener ubicación');
  });
}
  CargarRegistrosv(){
  this.loadVisitas();
}
}