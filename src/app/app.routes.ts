import { Routes } from '@angular/router';
import { LoginComponent } from './modules/auth/login/login.component';
import { DashboardComponent } from './modules/dashboard/dashboard.component';
import { ClientesComponent } from './modules/clientes/clientes';
import { VisitasComponent } from './modules/visitas/visitas';
import {  ReportesComponent } from './modules/reportes/reportes';
import { AuthGuard } from './core/guards/auth-guard';
import { HomeComponent } from './modules/home-component/home-component';
import { EmpleadosComponent } from './modules/empleados/empleados/empleados';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'visitas', component: VisitasComponent },
      { path: 'reportes', component: ReportesComponent },
      { path: 'clientes', component: ClientesComponent },
      { path: 'empleados', component: EmpleadosComponent },
      { path: '', redirectTo: 'home', pathMatch: 'full' } // redirige a clientes por defecto
    ],
  },
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: 'login' },
];
