// src/app/cliente/solicitud-form/solicitud-form.component.ts
import { Component, OnInit }       from '@angular/core';
import { CommonModule }            from '@angular/common';
import { ReactiveFormsModule,
         FormBuilder,
         Validators }              from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { SolicitudService }       from '../../core/services/solicitud.service';
import { SolicitudRequest }       from '../../shared/models/solicitud.model';

@Component({
  selector:   'app-solicitud-form',
  standalone: true,
  imports:    [ CommonModule, ReactiveFormsModule, RouterModule ],
  templateUrl:'./solicitud-form.component.html',
  styleUrls: ['../cliente.styles.scss']
})
export class SolicitudFormComponent implements OnInit {
  form = this.fb.group({
    archivo:    ['', Validators.required],
    comentarios:[''],
    curriculum: ['', Validators.required]
  });
  vacanteId!: number;

  constructor(
    private fb: FormBuilder,
    private svc: SolicitudService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.vacanteId = Number(this.route.snapshot.paramMap.get('vacanteId'));
  }

  submit() {
    if (this.form.invalid) return;
    const req: SolicitudRequest = {
      vacanteId:   this.vacanteId,
      archivo:     this.form.value.archivo!,
      comentarios: this.form.value.comentarios,
      curriculum:  this.form.value.curriculum!
    };
    this.svc.crear(req).subscribe({
      next: () => this.router.navigate(['/cliente/solicitudes']),
      error: err => console.error(err)
    });
  }
}
