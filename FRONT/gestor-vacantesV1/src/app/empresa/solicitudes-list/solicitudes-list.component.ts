// src/app/empresa/solicitudes-list/solicitudes-empresa-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule }      from '@angular/common';
import { ActivatedRoute }    from '@angular/router';
import { SolicitudService }  from '../../core/services/solicitud.service';
import { SolicitudResponse } from '../../shared/models/solicitud.model';
import { Observable }        from 'rxjs';

@Component({
  selector:   'app-solicitudes-empresa-list',
  standalone: true,
  imports:    [ CommonModule ],
  templateUrl:'./solicitudes-empresa-list.component.html',
  styleUrls: ['../empresa.styles.scss']
})
export class SolicitudesEmpresaListComponent implements OnInit {
  solicitudes$!: Observable<SolicitudResponse[]>;
  vacanteId!: number;

  constructor(
    private route: ActivatedRoute,
    private srv:   SolicitudService
  ) {}

  ngOnInit() {
    this.vacanteId = Number(this.route.snapshot.paramMap.get('vacanteId'));
    this.solicitudes$ = this.srv.listarPorVacante(this.vacanteId);
  }
}
