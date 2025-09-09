import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const expectedRole = route.data['expectedRole'] as string;

  if (!authService.isAuthenticated() || authService.isTokenExpired()) {
    authService.logout();
    router.navigate(['/auth/login'], { queryParams: { returnUrl: state.url } });
    return false;
  }

  const userRole = authService.getUserRole();

  if (userRole === expectedRole) {
    return true;
  }
  // import { ToastrService } from 'ngx-toastr'; // Si usas notificaciones
  // const toastr = inject(ToastrService);
  // toastr.error('No tiene permisos para acceder a esta sección.', 'Acceso Denegado');
  router.navigate(['/']); // Redirigir a la home o a una página de acceso denegado
  return false;
};