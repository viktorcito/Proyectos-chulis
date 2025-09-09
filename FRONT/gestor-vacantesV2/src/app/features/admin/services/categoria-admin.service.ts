import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../shared/services/api.service';
import { Categoria, CategoriaRequest } from '../../../shared/models/categoria.model';

@Injectable({
  providedIn: 'root' // O proveer en AdminModule/AdminRoutes si no es standalone y quieres limitar el alcance
})
export class CategoriaAdminService {
  private apiService = inject(ApiService);
  private basePath = '/admin/categorias'; // Ruta base en tu API para categorías (admin)

  getAllCategorias(): Observable<Categoria[]> {
    return this.apiService.get<Categoria[]>(this.basePath);
  }

  getCategoriaById(id: number): Observable<Categoria> {
    return this.apiService.get<Categoria>(`${this.basePath}/${id}`);
  }

  createCategoria(categoria: CategoriaRequest): Observable<Categoria> {
    return this.apiService.post<Categoria>(this.basePath, categoria);
  }

  updateCategoria(id: number, categoria: CategoriaRequest): Observable<Categoria> {
    return this.apiService.put<Categoria>(`${this.basePath}/${id}`, categoria);
  }

  deleteCategoria(id: number): Observable<void> { // Asumimos que el backend devuelve 204 No Content o similar
    return this.apiService.delete<void>(`${this.basePath}/${id}`);
  }
}