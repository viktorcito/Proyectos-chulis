import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../shared/services/api.service';
import { Empresa, EmpresaUpdateRequest } from '../../../shared/models/empresa.model';

@Injectable({
  providedIn: 'root' // O en CompanyModule/CompanyRoutes
})
export class EmpresaProfileService {
  private apiService = inject(ApiService);
  private basePath = '/empresa/perfil'; // El backend identifica la empresa por el token JWT

  getEmpresaProfile(): Observable<Empresa> {
    return this.apiService.get<Empresa>(this.basePath);
  }

  updateEmpresaProfile(empresaData: EmpresaUpdateRequest): Observable<Empresa> {
    return this.apiService.put<Empresa>(this.basePath, empresaData);
  }
}