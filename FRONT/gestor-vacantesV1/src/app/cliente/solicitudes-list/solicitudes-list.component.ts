// src/app/cliente/solicitudes-list/solicitudes-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule }      from '@angular/common';
import { SolicitudService }  from '../../core/services/solicitud.service';
import { SolicitudResponse } from '../../shared/models/solicitud.model';
import { Observable }        from 'rxjs';

@Component({
  selector:   'app-solicitudes-list',
  standalone: true,
  imports:    [ CommonModule ],
  templateUrl:'./solicitudes-list.component.html',
  styleUrls: ['../cliente.styles.scss']
})
export class SolicitudesListComponent implements OnInit {
  solicitudes$!: Observable<SolicitudResponse[]>;

  constructor(private svc: SolicitudService) {}

  ngOnInit() {
    this.solicitudes$ = this.svc.listarPorUsuario();
  }
}
