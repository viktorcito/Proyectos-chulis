// src/app/admin/categorias-list/categorias-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule }      from '@angular/common';
import { CategoriaService }  from '../../core/services/categoria.service';
import { CategoriaDTO }      from '../../shared/models/categoria.model';
import { Observable }        from 'rxjs';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector:   'app-categorias-list',
  standalone: true,
  imports:    [ CommonModule, RouterModule ],
  templateUrl:'./categorias-list.component.html',
})
export class CategoriasListComponent implements OnInit {
  categorias$!: Observable<CategoriaDTO[]>;

  constructor(
    private svc: CategoriaService,
    private router: Router
  ) {}

  ngOnInit() {
    this.categorias$ = this.svc.listarTodas();
  }

  editar(id: number) {
    this.router.navigate(['/admin/categorias', 'editar', id]);
  }

  borrar(id: number) {
    if (!confirm('¿Seguro que quieres borrar esta categoría?')) return;
    this.svc.eliminar(id).subscribe(() => this.ngOnInit());
  }
}
