import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpParams } from '@angular/common/http';
import { ApiService } from '../../../shared/services/api.service';
import { Solicitud } from '../../../shared/models/solicitud.model';

@Injectable({
  providedIn: 'root'
})
export class SolicitudEmpresaService {
  private apiService = inject(ApiService);
  private basePath = '/empresa/solicitudes'; // El backend identifica la empresa por el token

  // Obtener todas las solicitudes para las vacantes de la empresa,
  // opcionalmente filtradas por id_vacante
  getSolicitudesByEmpresa(idVacante?: number): Observable<Solicitud[]> {
    let params = new HttpParams();
    if (idVacante) {
      params = params.set('id_vacante', idVacante.toString());
    }
    return this.apiService.get<Solicitud[]>(this.basePath, params);
  }

  getSolicitudById(idSolicitud: number): Observable<Solicitud> {
    return this.apiService.get<Solicitud>(`${this.basePath}/${idSolicitud}`);
  }

  // (Opcional) Actualizar estado de una solicitud si la empresa puede hacerlo directamente
  // (ej. "Revisada", "Contactado"). El estado "Adjudicada" se maneja al asignar la vacante.
  // updateSolicitudStatus(idSolicitud: number, nuevoEstado: any): Observable<Solicitud> {
  //   return this.apiService.patch<Solicitud>(`${this.basePath}/${idSolicitud}/estado`, { estado: nuevoEstado });
  // }
}