import type { Routes } from '@angular/router';
import { AuthGuard }                            from '../shared/guards/auth.guard';
import { VacantesEmpresaListComponent }         from './vacantes-list/vacantes-empresa-list.component';
import { VacanteFormComponent }                 from './vacante-form/vacante-form.component';
import { SolicitudesEmpresaListComponent }      from './solicitudes-list/solicitudes-empresa-list.component';

export const empresaRoutes: Routes = [
  {
    path: 'empresa/vacantes',
    component: VacantesEmpresaListComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'empresa/vacantes/nuevo',
    component: VacanteFormComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'empresa/solicitudes/:vacanteId',
    component: SolicitudesEmpresaListComponent,
    canActivate: [AuthGuard]
  }
];
