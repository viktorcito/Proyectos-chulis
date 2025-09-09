// src/app/admin/categoria-form/categoria-form.component.ts
import { Component, OnInit, inject  }       from '@angular/core';
import { CommonModule }            from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { CategoriaService }        from '../../core/services/categoria.service';
import { CategoriaRequest }        from '../../shared/models/categoria.model';

@Component({
  selector:   'app-categoria-form',
  standalone: true,
  imports:    [ CommonModule, ReactiveFormsModule, RouterModule ],
  templateUrl:'./categoria-form.component.html',
})
export class CategoriaFormComponent implements OnInit {
  form = this.fb.group({
    nombre:      ['', Validators.required],
    descripcion: ['']
  });
  editingId: number | null = null;

  constructor(
    private fb:       FormBuilder,
    private svc:      CategoriaService,
    private router:   Router,
    private route:    ActivatedRoute
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editingId = +id;
      this.svc.listarTodas().subscribe(list => {
        const cat = list.find(c=>c.idCategoria===this.editingId)!;
        this.form.patchValue(cat);
      });
    }
  }

  submit() {
    if (this.form.invalid) return;
    const req: CategoriaRequest = this.form.value;
    const obs = this.editingId
      ? this.svc.actualizar(this.editingId, req)
      : this.svc.crear(req);

    obs.subscribe(() => this.router.navigate(['/admin/categorias']));
  }
}
