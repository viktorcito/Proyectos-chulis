// src/app/shared/services/admin-empresa.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AdminEmpresa, EmpresaRequest } from '../models/admin-empresa.model';

@Injectable({ providedIn: 'root' })
export class AdminEmpresaService {
  private base = `${environment.apiUrl}/api/admin/empresas`;
  private authBase = `${environment.apiUrl}/auth`;

  constructor(private http: HttpClient) {}

  listarTodas(): Observable<AdminEmpresa[]> {
    return this.http.get<AdminEmpresa[]>(this.base);
  }
  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
  /** Para dar de alta usamos el endpoint de AuthController */
  crear(req: EmpresaRequest): Observable<any> {
    return this.http.post(`${this.authBase}/registerEmpresa`, req);
  }
}
