import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../shared/services/api.service';
import { Vacante, VacanteRequest, VacanteEstatus } from '../../../shared/models/vacante.model';

export interface UpdateVacanteStatusRequest {
  estatus: VacanteEstatus;
  id_solicitud_adjudicada?: number; // Opcional, solo si estatus es 'CUBIERTA'/'ASIGNADA'
}

@Injectable({
  providedIn: 'root'
})
export class VacanteEmpresaService {
  private apiService = inject(ApiService);
  private basePath = '/empresa/vacantes'; // El backend identifica la empresa por el token

  getAllVacantesByEmpresa(): Observable<Vacante[]> {
    return this.apiService.get<Vacante[]>(this.basePath);
  }

  getVacanteById(idVacante: number): Observable<Vacante> {
    return this.apiService.get<Vacante>(`${this.basePath}/${idVacante}`);
  }

  createVacante(vacanteData: VacanteRequest): Observable<Vacante> {
    // El backend asignará id_empresa y estado 'CREADA'
    return this.apiService.post<Vacante>(this.basePath, vacanteData);
  }

  updateVacante(idVacante: number, vacanteData: VacanteRequest): Observable<Vacante> {
    return this.apiService.put<Vacante>(`${this.basePath}/${idVacante}`, vacanteData);
  }

  // Para "eliminar" lógicamente (cambiar estado a CANCELADA)
  // o para marcar como CUBIERTA/ASIGNADA
  updateVacanteStatus(idVacante: number, payload: UpdateVacanteStatusRequest): Observable<Vacante> {
    return this.apiService.patch<Vacante>(`${this.basePath}/${idVacante}/estado`, payload);
  }

  // Si tienes un DELETE físico real (no recomendado por el enunciado para vacantes "eliminadas")
  // deleteVacante(idVacante: number): Observable<void> {
  //   return this.apiService.delete<void>(`${this.basePath}/${idVacante}`);
  // }
}