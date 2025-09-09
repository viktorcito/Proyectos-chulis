import type { Routes } from '@angular/router';
import { AuthGuard }               from '../shared/guards/auth.guard';
import { VacantesListComponent }   from './vacantes-list/vacantes-list.component';
import { SolicitudFormComponent }  from './solicitud-form/solicitud-form.component';
import { SolicitudesListComponent }from './solicitudes-list/solicitudes-list.component';

export const clienteRoutes: Routes = [
  { path: 'cliente/vacantes',      component: VacantesListComponent,   canActivate: [AuthGuard] },
  { path: 'cliente/solicitar/:vacanteId', component: SolicitudFormComponent, canActivate: [AuthGuard] },
  { path: 'cliente/solicitudes',   component: SolicitudesListComponent,canActivate: [AuthGuard] },
];
