import { Routes } from '@angular/router';
import { ClienteDashboardComponent } from './components/cliente-dashboard/cliente-dashboard.component';
import { VacanteSearchListComponent } from './components/vacante-search-list/vacante-search-list.component';
import { VacanteDetailClienteComponent } from './components/vacante-detail-cliente/vacante-detail-cliente.component';
import { SolicitudClienteFormComponent } from './components/solicitud-cliente-form/solicitud-cliente-form.component';
import { MisSolicitudesListComponent } from './components/mis-solicitudes-list/mis-solicitudes-list.component';

export const CLIENT_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'dashboard', // O a 'vacantes/buscar'
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: ClienteDashboardComponent,
    title: 'Mi Espacio - Candidato'
  },
  {
    path: 'vacantes/buscar', // Ruta para la búsqueda y lista
    component: VacanteSearchListComponent,
    title: 'Buscar Vacantes'
  },
  {
    path: 'vacantes/:id', // Detalle de la vacante
    component: VacanteDetailClienteComponent,
    title: 'Detalle de Vacante'
  },
  {
    path: 'vacantes/:id/postular', // Formulario de postulación
    component: SolicitudClienteFormComponent,
    title: 'Postular a Vacante'
  },
  {
    path: 'mis-solicitudes',
    component: MisSolicitudesListComponent,
    title: 'Mis Postulaciones'
  }
];