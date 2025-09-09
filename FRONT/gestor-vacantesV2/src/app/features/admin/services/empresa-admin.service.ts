import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../shared/services/api.service';
import { Empresa, EmpresaRequest, EmpresaUpdateRequest } from '../../../shared/models/empresa.model';

@Injectable({
  providedIn: 'root'
})
export class EmpresaAdminService {
  private apiService = inject(ApiService);
  private basePath = '/admin/empresas'; // Ruta base en tu API para empresas (admin)

  getAllEmpresas(): Observable<Empresa[]> {
    return this.apiService.get<Empresa[]>(this.basePath);
  }

  getEmpresaById(id: number): Observable<Empresa> {
    return this.apiService.get<Empresa>(`${this.basePath}/${id}`);
  }

  createEmpresa(empresaData: EmpresaRequest): Observable<Empresa> {
    // El backend se encargará de crear la empresa y el usuario asociado
    return this.apiService.post<Empresa>(this.basePath, empresaData);
  }

  updateEmpresa(id: number, empresaData: EmpresaUpdateRequest): Observable<Empresa> {
    // Este request actualiza solo los datos de la tabla 'empresas'
    // La gestión del usuario asociado (si su email o datos cambian) es más compleja
    // y podría requerir otros endpoints o lógica de negocio en el backend.
    return this.apiService.put<Empresa>(`${this.basePath}/${id}`, empresaData);
  }

  deleteEmpresa(id: number): Observable<void> {
    // El backend decidirá qué hacer con el usuario asociado (eliminar, desactivar)
    // y con las vacantes/solicitudes asociadas.
    return this.apiService.delete<void>(`${this.basePath}/${id}`);
  }
}