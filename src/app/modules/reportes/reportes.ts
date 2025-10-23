import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VisitaService } from '../../core/services/visita.service';
import { EmpleadoService } from '../../core/services/empleado.service';
import { Visita } from '../../core/models/visita.model';
import { Empleado } from '../../core/models/empleado.model';
import { ReportesService } from '../../core/services/reportes.service';
import { MatIcon } from '@angular/material/icon';


@Component({
  selector: 'app-reportes',
  standalone: true,
  imports: [CommonModule, MatIcon],
  templateUrl: './reportes.html',
  styleUrls: ['./reportes.css']
})
export class ReportesComponent implements OnInit {
  empleados: Empleado[] = [];
  visitasPorTecnico: { empleado: Empleado, visitas: Visita[] }[] = [];
  loading = false;

  constructor( private reportesSvc: ReportesService, private empleadoSvc: EmpleadoService,) {}

  ngOnInit(): void {
    this.loadEmpleados();
  }

  loadEmpleados() {
    this.empleadoSvc.obtenerEmpleados().subscribe({ next: e => this.empleados = e, error: err => console.error(err) });
  }

  verVisitas(tecnico: Empleado) {
    this.loading = true;
    this.reportesSvc.getVisitasPorTecnico(tecnico.idEmpleado).subscribe({
      next: v => {console.log('Visitas recibidas:', v);
        this.loading = false;
        const index = this.visitasPorTecnico.findIndex(x => x.empleado.idEmpleado === tecnico.idEmpleado);
        if (index >= 0) this.visitasPorTecnico[index].visitas = v;
        else this.visitasPorTecnico.push({ empleado: tecnico, visitas: v });
      },
      error: err => { this.loading = false; console.error(err); }
    });
  }

  descargarCSV(visitas: Visita[], nombre = 'reporte.csv') {
    const headers = ['Id', 'Cliente', 'Tecnico', 'Fecha', 'Incidencia', 'Estado', 'Costo'];
    const rows = visitas.map(v => [
      v.idVisita,
      v.clienteNombre ?? v.idCliente,
      v.empleadoNombre ?? v.idEmpleado,
      v.fechaVisita,
      v.incidencia.replace(/\n/g, ' '),
      v.solventado ? 'Resuelto' : 'Pendiente',
      v.costoServicio ?? ''
    ]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = nombre; a.click();
    URL.revokeObjectURL(url);
  }
}
