// src/app/shared/services/vacante.service.ts
import { Injectable }     from '@angular/core';
import { HttpClient }     from '@angular/common/http';
import { Observable }     from 'rxjs';
import { environment }    from '../../../environments/environment';
import { Vacante, VacanteRequest } from '../models/vacante.model';

@Injectable({ providedIn: 'root' })
export class VacanteService {
  private base = `${environment.apiUrl}/api/empresa/vacantes`;

  constructor(private http: HttpClient) {}

  /** Lista sólo las vacantes de la empresa autenticada */
  listarMisVacantes(): Observable<Vacante[]> {
    return this.http.get<Vacante[]>(this.base);
  }

  /** Crea una nueva vacante (requiere empresaId en el body) */
  crearVacante(req: VacanteRequest): Observable<Vacante> {
    return this.http.post<Vacante>(this.base, req);
  }
}
