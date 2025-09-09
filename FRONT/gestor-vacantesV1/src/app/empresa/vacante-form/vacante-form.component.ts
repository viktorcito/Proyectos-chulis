// src/app/empresa/vacante-form/vacante-form.component.ts
import { Component, OnInit }           from '@angular/core';
import { CommonModule }                from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterModule, Router }        from '@angular/router';
import { VacanteService }              from '../../core/services/vacante.service';
import { CategoriaService }            from '../../core/services/categoria.service';
import { Categoria }                   from '../../shared/models/categoria.model';
import { VacanteRequest }              from '../../shared/models/vacante.model';
import { Observable }                  from 'rxjs';

@Component({
  selector:   'app-vacante-form',
  standalone: true,
  imports:    [ CommonModule, ReactiveFormsModule, RouterModule ],
  templateUrl:'./vacante-form.component.html',
  styleUrls: ['../empresa.styles.scss']
})
export class VacanteFormComponent implements OnInit {
  form = this.fb.group({
    nombre:      ['', Validators.required],
    descripcion: ['', Validators.required],
    fecha:       ['', Validators.required],
    destacado:   [false],
    salario:     [0, Validators.required],
    empresaId:   [null, Validators.required],  // mientras no depender de JWT
    categoriaId: [null, Validators.required],
    imagen:      ['', Validators.required],
    detalles:    ['', Validators.required]
  });
  categorias$!: Observable<Categoria[]>;

  constructor(
    private fb:      FormBuilder,
    private vacSvc:  VacanteService,
    private catSvc:  CategoriaService,
    private router:  Router
  ) {}

  ngOnInit() {
    this.categorias$ = this.catSvc.listarTodas();
  }

  submit() {
    if (this.form.invalid) return;
    const req: VacanteRequest = this.form.value as any;
    this.vacSvc.crearVacante(req).subscribe({
      next: () => this.router.navigate(['/empresa/vacantes']),
      error: err => console.error(err)
    });
  }
}

