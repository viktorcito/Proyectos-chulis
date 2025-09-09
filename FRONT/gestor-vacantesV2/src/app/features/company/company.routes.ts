import { Routes } from '@angular/router';
import { CompanyDashboardComponent } from './components/company-dashboard/company-dashboard.component';
import { EmpresaProfileFormComponent } from './components/empresa-profile-form/empresa-profile-form.component';
import { VacanteEmpresaListComponent } from './components/vacante-empresa-list/vacante-empresa-list.component';
import { VacanteEmpresaFormComponent } from './components/vacante-empresa-form/vacante-empresa-form.component';
import { SolicitudEmpresaListComponent } from './components/solicitud-empresa-list/solicitud-empresa-list.component'; // NUEVO

export const COMPANY_ROUTES: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: CompanyDashboardComponent, title: 'Empresa - Dashboard' },
  { path: 'perfil', component: EmpresaProfileFormComponent, title: 'Empresa - Editar Perfil' },
  // Vacantes
  { path: 'vacantes', component: VacanteEmpresaListComponent, title: 'Empresa - Mis Vacantes' },
  { path: 'vacantes/nueva', component: VacanteEmpresaFormComponent, title: 'Empresa - Nueva Vacante' },
  { path: 'vacantes/editar/:id', component: VacanteEmpresaFormComponent, title: 'Empresa - Editar Vacante' },
  // Solicitudes  <-- NUEVO
  {
    path: 'solicitudes', // Puede recibir ?vacanteId=X como queryParam
    component: SolicitudEmpresaListComponent,
    title: 'Empresa - Solicitudes Recibidas'
  },
];