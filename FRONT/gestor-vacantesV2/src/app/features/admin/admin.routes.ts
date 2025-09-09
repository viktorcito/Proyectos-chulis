import { Routes } from '@angular/router';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { CategoriaListComponent } from './components/categoria-list/categoria-list.component';
import { CategoriaFormComponent } from './components/categoria-form/categoria-form.component';
import { EmpresaListComponent } from './components/empresa-list/empresa-list.component';
import { EmpresaFormComponent } from './components/empresa-form/empresa-form.component';
import { UserListComponent } from './components/user-list/user-list.component'; // NUEVO
import { AdminUserListComponent } from './components/admin-user-list/admin-user-list.component'; // NUEVO
import { AdminUserFormComponent } from './components/admin-user-form/admin-user-form.component'; // NUEVO

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminDashboardComponent,
    title: 'Admin Dashboard',
  },
  // Categorías
  { path: 'categorias', component: CategoriaListComponent, title: 'Admin - Categorías' },
  { path: 'categorias/nueva', component: CategoriaFormComponent, title: 'Admin - Nueva Categoría' },
  { path: 'categorias/editar/:id', component: CategoriaFormComponent, title: 'Admin - Editar Categoría' },

  // Empresas
  { path: 'empresas', component: EmpresaListComponent, title: 'Admin - Empresas' },
  { path: 'empresas/nueva', component: EmpresaFormComponent, title: 'Admin - Nueva Empresa' },
  { path: 'empresas/editar/:id', component: EmpresaFormComponent, title: 'Admin - Editar Empresa' },

  // Gestión General de Usuarios  <-- NUEVO
  { path: 'usuarios', component: UserListComponent, title: 'Admin - Gestión de Usuarios' },

  // CRUD de Administradores <-- NUEVO
  { path: 'administradores', component: AdminUserListComponent, title: 'Admin - Administradores' },
  { path: 'administradores/nuevo', component: AdminUserFormComponent, title: 'Admin - Nuevo Administrador' },
  { path: 'administradores/editar/:email', component: AdminUserFormComponent, title: 'Admin - Editar Administrador' },
];