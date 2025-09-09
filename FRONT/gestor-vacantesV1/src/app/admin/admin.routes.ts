// src/app/admin/admin.routes.ts
import type { Routes } from '@angular/router';
import { AuthGuard } from '../shared/guards/auth.guard';
import { CategoriasListComponent }  from './categorias-list/categorias-list.component';
import { CategoriaFormComponent }   from './categoria-form/categoria-form.component';
import { EmpresasListComponent }    from './empresas-list/empresas-list.component';
import { EmpresaFormComponent }     from './empresa-form/empresa-form.component';

export const adminRoutes: Routes = [
  { path: 'admin/categorias',      component: CategoriasListComponent, canActivate: [AuthGuard] },
  { path: 'admin/categorias/nuevo',component: CategoriaFormComponent,  canActivate: [AuthGuard] },
  { path: 'admin/categorias/editar/:id', component: CategoriaFormComponent, canActivate: [AuthGuard] },

  { path: 'admin/empresas',        component: EmpresasListComponent,  canActivate: [AuthGuard] },
  { path: 'admin/empresas/nuevo',  component: EmpresaFormComponent,   canActivate: [AuthGuard] },
];
