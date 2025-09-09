// src/app/empresa/vacantes-list/vacantes-empresa-list.component.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule }      from '@angular/common';
import { VacanteService }    from '../../core/services/vacante.service';
import { Vacante }           from '../../shared/models/vacante.model';
import { Observable }        from 'rxjs';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector:   'app-vacantes-empresa-list',
  standalone: true,
  imports:    [ CommonModule, RouterModule ],
  templateUrl:'./vacantes-list.component.html',
  styleUrls: ['./vacantes-list.component.scss']
})
export class VacantesEmpresaListComponent implements OnInit {
  private svc = inject(VacanteService);
  vacantes$!: Observable<Vacante[]>;

  ngOnInit() {
    this.vacantes$ = this.svc.listarMisVacantes();
  }
}
