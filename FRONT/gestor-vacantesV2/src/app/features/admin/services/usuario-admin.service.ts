import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../shared/services/api.service';
import {
  UsuarioListaItem,
  UsuarioEnableRequest,
  AdminUsuario,
  AdminUsuarioCreateRequest,
  AdminUsuarioUpdateRequest
} from '../../../shared/models/usuario.model';

@Injectable({
  providedIn: 'root'
})
export class UsuarioAdminService {
  private apiService = inject(ApiService);
  private basePathGeneral = '/admin/usuarios';
  private basePathAdmins = '/admin/administradores';

  // Gestión General de Usuarios
  getAllUsuarios(): Observable<UsuarioListaItem[]> {
    return this.apiService.get<UsuarioListaItem[]>(this.basePathGeneral);
  }

  updateUsuarioEnableStatus(email: string, payload: UsuarioEnableRequest): Observable<UsuarioListaItem> {
    // Asumiendo un endpoint como PATCH /api/admin/usuarios/{email}/status o similar
    return this.apiService.patch<UsuarioListaItem>(`${this.basePathGeneral}/${email}/status`, payload);
  }


  // CRUD de Administradores
  getAllAdmins(): Observable<AdminUsuario[]> {
    return this.apiService.get<AdminUsuario[]>(this.basePathAdmins);
  }

  getAdminByEmail(email: string): Observable<AdminUsuario> {
    return this.apiService.get<AdminUsuario>(`${this.basePathAdmins}/${email}`);
  }

  createAdmin(adminData: AdminUsuarioCreateRequest): Observable<AdminUsuario> {
    return this.apiService.post<AdminUsuario>(this.basePathAdmins, adminData);
  }

  updateAdmin(email: string, adminData: AdminUsuarioUpdateRequest): Observable<AdminUsuario> {
    return this.apiService.put<AdminUsuario>(`${this.basePathAdmins}/${email}`, adminData);
  }

  deleteAdmin(email: string): Observable<void> {
    // Esto podría ser un borrado lógico (cambiar enabled) o físico, según el backend.
    // Si es borrado lógico y ya tenemos updateUsuarioEnableStatus, este podría no ser necesario
    // o ser un alias a un borrado lógico específico para admins.
    return this.apiService.delete<void>(`${this.basePathAdmins}/${email}`);
  }
}