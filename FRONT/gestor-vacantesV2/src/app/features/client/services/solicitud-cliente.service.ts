import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../shared/services/api.service';
import { Solicitud } from '../../../shared/models/solicitud.model';

@Injectable({
  providedIn: 'root'
})
export class SolicitudClienteService {
  private apiService = inject(ApiService);
  private basePath = '/cliente/solicitudes'; // El backend usa el token para identificar al cliente

  // Crear una nueva solicitud (postularse)
  // El backend debe manejar la subida del archivo (cvFile)
  createSolicitud(formData: FormData): Observable<Solicitud> {
    // FormData contendrá: id_vacante, comentarios, cvFile (el archivo)
    // El backend tomará el email del usuario del token JWT
    return this.apiService.postWithFile<Solicitud>(this.basePath, formData);
  }

  // Obtener las solicitudes del usuario logueado
  getMisSolicitudes(): Observable<Solicitud[]> {
    return this.apiService.get<Solicitud[]>(`${this.basePath}/mis-solicitudes`);
  }

  // Cancelar una solicitud (si el backend lo permite según su estado)
  cancelarSolicitud(idSolicitud: number): Observable<void> {
    return this.apiService.delete<void>(`${this.basePath}/${idSolicitud}`);
  }
}