// src/app/shared/services/solicitud.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { SolicitudRequest, SolicitudResponse } from '../models/solicitud.model';

@Injectable({ providedIn: 'root' })
export class SolicitudService {
  private base = `${environment.apiUrl}/api`;

  constructor(private http: HttpClient) {}

  /* Cliente */
  crear(req: SolicitudRequest): Observable<SolicitudResponse> {
    return this.http.post<SolicitudResponse>(
      `${this.base}/cliente/solicitudes`, req
    );
  }
  listarPorUsuario(): Observable<SolicitudResponse[]> {
    return this.http.get<SolicitudResponse[]>(
      `${this.base}/cliente/solicitudes`
    );
  }

  /* Empresa */
  listarPorVacante(vacanteId: number): Observable<SolicitudResponse[]> {
    return this.http.get<SolicitudResponse[]>(
      `${this.base}/empresa/solicitudes/${vacanteId}`
    );
  }
}
