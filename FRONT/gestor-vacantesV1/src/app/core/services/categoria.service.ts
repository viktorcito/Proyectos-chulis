// src/app/shared/services/categoria.service.ts
import { Injectable }   from '@angular/core';
import { HttpClient }   from '@angular/common/http';
import { Observable }   from 'rxjs';
import { environment }  from '../../../environments/environment';
import { CategoriaDTO, CategoriaRequest } from '../models/categoria.model';

@Injectable({ providedIn: 'root' })
export class CategoriaService {
  private base = `${environment.apiUrl}/api/admin/categorias`;

  constructor(private http: HttpClient) {}

  listarTodas(): Observable<CategoriaDTO[]> {
    return this.http.get<CategoriaDTO[]>(this.base);
  }
  crear(req: CategoriaRequest): Observable<CategoriaDTO> {
    return this.http.post<CategoriaDTO>(this.base, req);
  }
  actualizar(id: number, req: CategoriaRequest): Observable<CategoriaDTO> {
    return this.http.put<CategoriaDTO>(`${this.base}/${id}`, req);
  }
  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
