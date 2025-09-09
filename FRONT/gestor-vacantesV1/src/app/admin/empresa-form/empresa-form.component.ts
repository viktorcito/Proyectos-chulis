// src/app/admin/empresa-form/empresa-form.component.ts
import { Component }       from '@angular/core';
import { CommonModule }    from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AdminEmpresaService }  from '../../core/services/admin-empresa.service';
import { EmpresaRequest }       from '../../shared/models/admin-empresa.model';

@Component({
  selector:   'app-empresa-form',
  standalone: true,
  imports:    [ CommonModule, ReactiveFormsModule, RouterModule ],
  templateUrl:'./empresa-form.component.html',
})
export class EmpresaFormComponent {
  form = this.fb.group({
    email:            ['', [Validators.required, Validators.email]],
    password:         ['', Validators.required],
    nombreContacto:   ['', Validators.required],
    apellidosContacto:['', Validators.required],
    cif:              ['', Validators.required],
    nombreEmpresa:    ['', Validators.required],
    direccion:        [''],
    pais:             ['']
  });

  constructor(
    private fb:   FormBuilder,
    private svc:  AdminEmpresaService,
    private router: Router
  ) {}

  submit() {
    if (this.form.invalid) return;
    const req = this.form.value as EmpresaRequest;
    this.svc.crear(req).subscribe({
      next: () => this.router.navigate(['/admin/empresas']),
      error: e   => console.error(e)
    });
  }
}
