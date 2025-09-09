import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
// import { ToastrService } from 'ngx-toastr'; // Si usas notificaciones

export const errorInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
) => {
  const authService = inject(AuthService);
  // const toastr = inject(ToastrService); // Si usas notificaciones

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && !req.url.includes('/api/auth/login')) {
        // toastr.error('Su sesión ha expirado o no está autorizado.', 'Error de Autenticación');
        authService.logout();
      } else if (error.status === 403) {
        // toastr.warning('No tiene permisos para realizar esta acción.', 'Acceso Denegado');
      } else {
        // const errorMessage = error.error?.message || error.message || 'Ocurrió un error inesperado.';
        // toastr.error(errorMessage, `Error ${error.status || ''}`);
      }
      return throwError(() => error); // El servicio o componente que llama manejará el error formateado
    })
  );
};