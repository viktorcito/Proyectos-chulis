// src/app/admin/empresas-list/empresas-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule }      from '@angular/common';
import { AdminEmpresaService } from '../../core/services/admin-empresa.service';
import { AdminEmpresa }      from '../../shared/models/admin-empresa.model';
import { Observable }        from 'rxjs';

@Component({
  selector:   'app-empresas-list',
  standalone: true,
  imports:    [ CommonModule ],
  templateUrl:'./empresas-list.component.html',
})
export class EmpresasListComponent implements OnInit {
  empresas$!: Observable<AdminEmpresa[]>;

  constructor(private svc: AdminEmpresaService) {}

  ngOnInit() {
    this.empresas$ = this.svc.listarTodas();
  }

  borrar(id: number) {
    if (!confirm('¿Borrar empresa y su usuario?')) return;
    this.svc.eliminar(id).subscribe(() => this.ngOnInit());
  }
}
