import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const appRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/public/home/home.component').then(c => c.HomeComponent),
    title: 'Inicio - Gestor de Vacantes'
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then(r => r.AUTH_ROUTES)
  },
  {
    path: 'admin',
    loadChildren: () => import('./features/admin/admin.routes').then(r => r.ADMIN_ROUTES),
    canActivate: [authGuard, roleGuard],
    data: { expectedRole: 'ADMON' }
  },
  {
    path: 'empresa',
    loadChildren: () => import('./features/company/company.routes').then(r => r.COMPANY_ROUTES),
    canActivate: [authGuard, roleGuard],
    data: { expectedRole: 'EMPRESA' }
  },
  {
    path: 'cliente',
    loadChildren: () => import('./features/client/client.routes').then(r => r.CLIENT_ROUTES),
    canActivate: [authGuard, roleGuard], // Asumimos que un cliente debe estar logueado y tener rol CLIENTE
    data: { expectedRole: 'CLIENTE' }
  },
  {
    path: 'not-found', // Opcional: crea este componente si quieres una página 404 personalizada
    loadComponent: () => import('./features/public/not-found/not-found.component').then(c => c.NotFoundComponent)
  },
  { path: '**', redirectTo: '/not-found' } // O redirige a '' si prefieres
];