import { Component, OnInit, inject, signal, WritableSignal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VacanteEmpresaService, UpdateVacanteStatusRequest } from '../../services/vacante-empresa.service';
import { Vacante, VacanteEstatus } from '../../../../shared/models/vacante.model';
// import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-vacante-empresa-list',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe],
  templateUrl: './vacante-empresa-list.component.html',
  styleUrls: ['./vacante-empresa-list.component.scss']
})
export class VacanteEmpresaListComponent implements OnInit {
  private vacanteService = inject(VacanteEmpresaService);
  // private toastr = inject(ToastrService);

  public vacantes: WritableSignal<Vacante[]> = signal([]);
  public isLoading: WritableSignal<boolean> = signal(false);
  public errorCarga: WritableSignal<string | null> = signal(null);

  // Para el modal de asignación (simplificado por ahora, solo cambio de estado)
  public selectedVacanteToAssign: WritableSignal<Vacante | null> = signal(null);

  ngOnInit(): void {
    this.loadVacantes();
  }

  loadVacantes(): void {
    this.isLoading.set(true);
    this.errorCarga.set(null);
    this.vacanteService.getAllVacantesByEmpresa().subscribe({
      next: (data) => {
        this.vacantes.set(data.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())); // Ordenar por fecha desc
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorCarga.set('No se pudieron cargar las vacantes.');
        // this.toastr.error('No se pudieron cargar las vacantes.', 'Error');
        this.isLoading.set(false);
      }
    });
  }

  getEstatusBadgeClass(estatus: VacanteEstatus): string {
    switch (estatus) {
      case 'CREADA': return 'badge bg-primary';
      case 'CUBIERTA': return 'badge bg-success'; // O 'ASIGNADA' si tu backend usa ese término
      case 'CANCELADA': return 'badge bg-danger';
      default: return 'badge bg-secondary';
    }
  }

  // "Eliminar" es cambiar estado a CANCELADA
  cancelarVacante(vacante: Vacante): void {
    if (vacante.estatus === 'CANCELADA') {
        // this.toastr.info('La vacante ya está cancelada.', 'Información');
        return;
    }
    if (vacante.estatus === 'CUBIERTA') {
        // this.toastr.warning('No se puede cancelar una vacante que ya ha sido cubierta.', 'Acción no permitida');
        this.errorCarga.set('No se puede cancelar una vacante cubierta.');
        setTimeout(()=> this.errorCarga.set(null), 3000);
        return;
    }

    if (confirm(`¿Está seguro de que desea cancelar la vacante "${vacante.nombre}"? Esto la marcará como "CANCELADA" y no será visible para los candidatos.`)) {
      const payload: UpdateVacanteStatusRequest = { estatus: 'CANCELADA' };
      this.vacanteService.updateVacanteStatus(vacante.id_vacante, payload).subscribe({
        next: (updatedVacante) => {
          this.vacantes.update(vacs =>
            vacs.map(v => v.id_vacante === updatedVacante.id_vacante ? updatedVacante : v)
          );
          // this.toastr.success('Vacante cancelada correctamente.', 'Vacante Cancelada');
        },
        error: (err) => {
          this.errorCarga.set(err.message || 'Error al cancelar la vacante.');
          // this.toastr.error(err.message || 'Error al cancelar la vacante.', 'Error');
        }
      });
    }
  }

  // Marcar como CUBIERTA/ASIGNADA (simplificado, sin seleccionar candidato específico desde aquí)
  // Una implementación completa requeriría un modal para seleccionar la solicitud/candidato.
  // Por ahora, solo cambiaremos el estado a CUBIERTA.
  // El backend debería manejar la lógica de actualizar la solicitud del candidato a 'adjudicada (1)'.
  marcarComoCubierta(vacante: Vacante): void {
    if (vacante.estatus === 'CUBIERTA') {
        // this.toastr.info('La vacante ya está marcada como cubierta.', 'Información');
        return;
    }
    if (vacante.estatus === 'CANCELADA') {
        // this.toastr.warning('No se puede cubrir una vacante cancelada. Primero debe reactivarla (si la lógica lo permite).', 'Acción no permitida');
        this.errorCarga.set('No se puede cubrir una vacante cancelada.');
        setTimeout(()=> this.errorCarga.set(null), 3000);
        return;
    }

    // Aquí, en una app real, abrirías un modal para seleccionar la solicitud/candidato.
    // El ID de esa solicitud se enviaría en el payload.
    // const idSolicitudAdjudicada = prompt("Ingrese el ID de la solicitud adjudicada (simulación):");
    // if (!idSolicitudAdjudicada) return;

    if (confirm(`¿Está seguro de marcar la vacante "${vacante.nombre}" como CUBIERTA? Esto podría implicar la adjudicación a un candidato.`)) {
      const payload: UpdateVacanteStatusRequest = {
        estatus: 'CUBIERTA',
        // id_solicitud_adjudicada: +idSolicitudAdjudicada // Descomentar y adaptar si se gestiona la selección aquí
      };
      this.vacanteService.updateVacanteStatus(vacante.id_vacante, payload).subscribe({
        next: (updatedVacante) => {
          this.vacantes.update(vacs =>
            vacs.map(v => v.id_vacante === updatedVacante.id_vacante ? updatedVacante : v)
          );
          // this.toastr.success('Vacante marcada como cubierta.', 'Vacante Cubierta');
        },
        error: (err) => {
           this.errorCarga.set(err.message || 'Error al marcar la vacante como cubierta.');
          // this.toastr.error(err.message || 'Error al marcar la vacante como cubierta.', 'Error');
        }
      });
    }
  }
}