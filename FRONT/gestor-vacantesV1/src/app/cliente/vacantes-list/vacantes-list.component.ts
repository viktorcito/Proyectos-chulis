// src/app/cliente/vacantes-list/vacantes-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VacanteService } from '../../core/services/vacante.service';
import { Vacante } from '../../shared/models/vacante.model';
import { Observable } from 'rxjs';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-vacantes-list',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './vacantes-list.component.html',
  styleUrls: ['./vacantes-list.component.scss']
})
export class VacantesListComponent implements OnInit {
  vacantes$!: Observable<Vacante[]>;

  constructor(private vacService: VacanteService) {}

  ngOnInit() {
    this.vacantes$ = this.vacService.listarMisVacantes();
  }
}
