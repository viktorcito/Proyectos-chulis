import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpParams } from '@angular/common/http';
import { ApiService } from '../../../shared/services/api.service';
import { Vacante } from '../../../shared/models/vacante.model';
import { Categoria } from '../../../shared/models/categoria.model'; // Para el tipo de retorno de categorías

export interface VacanteSearchParams {
  q?: string; // Término de búsqueda general (título, descripción)
  categoriaId?: number;
  // Añade más filtros según tu BBDD y necesidades:
  // tipoContrato?: string;
  // ubicacion?: string;
  // empresaId?: number; // Si permites filtrar por empresa
  // ...otros filtros que definas
  page?: number; // Para paginación
  size?: number; // Para paginación
}

@Injectable({
  providedIn: 'root' // O en ClientModule/ClientRoutes
})
export class VacanteClienteService {
  private apiService = inject(ApiService);
  private basePathVacantes = '/vacantes'; // Endpoint público para vacantes (filtradas por 'CREADA' en backend)
  private basePathCategorias = '/categorias'; // Endpoint público para categorías

  // Obtener todas las vacantes (estado 'CREADA') con filtros opcionales
  getAllVacantesPublicas(params?: VacanteSearchParams): Observable<Vacante[]> { // O un objeto PagedResponse<Vacante> si hay paginación
    let httpParams = new HttpParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') { // Solo añadir si tiene valor
          httpParams = httpParams.set(key, String(value));
        }
      });
    }
    return this.apiService.get<Vacante[]>(this.basePathVacantes, httpParams);
  }

  getVacantePublicaById(idVacante: number): Observable<Vacante> {
    return this.apiService.get<Vacante>(`${this.basePathVacantes}/${idVacante}`);
  }

  // Para los filtros de búsqueda
  getAllCategorias(): Observable<Categoria[]> {
    return this.apiService.get<Categoria[]>(this.basePathCategorias);
  }
}