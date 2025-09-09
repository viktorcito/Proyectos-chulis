import { Component, OnInit, inject, signal, WritableSignal, effect } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { SolicitudClienteService } from '../../services/solicitud-cliente.service';
import { Solicitud, SolicitudEstado } from '../../../../shared/models/solicitud.model';
// import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-mis-solicitudes-list',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe],
  templateUrl: './mis-solicitudes-list.component.html',
  styleUrls: ['./mis-solicitudes-list.component.scss']
})
export class MisSolicitudesListComponent implements OnInit {
  private solicitudService = inject(SolicitudClienteService);
  private route = inject(ActivatedRoute);
  // private toastr = inject(ToastrService);

  public misSolicitudes: WritableSignal<Solicitud[]> = signal([]);
  public isLoading: WritableSignal<boolean> = signal(false);
  public errorCarga: WritableSignal<string | null> = signal(null);
  public highlightSolicitudId: WritableSignal<number | null> = signal(null);

  constructor() {
    // Efecto para resaltar una nueva solicitud si viene de la postulación
    effect(() => {
        const nuevaSolicitudFlag = this.route.snapshot.queryParamMap.get('nuevaSolicitud');
        const solicitudIdParam = this.route.snapshot.queryParamMap.get('solicitudId');

        if (nuevaSolicitudFlag === 'true' && this.misSolicitudes().length > 0) {
            // Asumimos que la nueva es la primera de la lista ordenada por fecha
            this.highlightSolicitudId.set(this.misSolicitudes()[0].id_solicitud);
            setTimeout(() => this.highlightSolicitudId.set(null), 5000); // Quitar resaltado después de 5s
        } else if (solicitudIdParam) {
            this.highlightSolicitudId.set(+solicitudIdParam);
            setTimeout(() => this.highlightSolicitudId.set(null), 5000);
        }
    });
  }

  ngOnInit(): void {
    this.loadMisSolicitudes();
  }

  loadMisSolicitudes(): void {
    this.isLoading.set(true);
    this.errorCarga.set(null);
    this.solicitudService.getMisSolicitudes().subscribe({
      next: (data) => {
        this.misSolicitudes.set(data.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()));
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorCarga.set('No se pudieron cargar tus solicitudes.');
        // this.toastr.error('No se pudieron cargar tus solicitudes.', 'Error');
        this.isLoading.set(false);
      }
    });
  }

  getSolicitudEstadoTexto(estado: SolicitudEstado): string {
    switch (estado) {
      case 0: return 'Presentada (En revisión)';
      case 1: return '¡Adjudicada!';
      // Añadir otros estados si los implementas (ej. "Rechazada", "Cancelada por usuario")
      default: return 'Desconocido';
    }
  }

  getSolicitudEstadoBadgeClass(estado: SolicitudEstado): string {
    switch (estado) {
      case 0: return 'badge bg-info text-dark';
      case 1: return 'badge bg-success';
      default: return 'badge bg-secondary';
    }
  }

  puedeCancelarSolicitud(solicitud: Solicitud): boolean {
    // Solo se puede cancelar si está 'Presentada' (0) y la vacante aún está 'CREADA'
    return solicitud.estado === 0 && solicitud.vacante?.estatus === 'CREADA';
  }

  cancelarMiSolicitud(solicitud: Solicitud): void {
    if (!this.puedeCancelarSolicitud(solicitud)) {
      // this.toastr.warning('Esta solicitud ya no se puede cancelar.', 'Acción no permitida');
      this.errorCarga.set('Esta solicitud ya no se puede cancelar.');
      setTimeout(() => this.errorCarga.set(null), 3000);
      return;
    }

    if (confirm(`¿Está seguro de que desea cancelar su postulación a la vacante "${solicitud.vacante?.nombre || 'desconocida'}"?`)) {
      this.isLoading.set(true); // O un loading específico
      this.solicitudService.cancelarSolicitud(solicitud.id_solicitud).subscribe({
        next: () => {
          // this.toastr.success('Tu postulación ha sido cancelada.', 'Solicitud Cancelada');
          // Actualizar la lista o marcarla como cancelada visualmente
          this.misSolicitudes.update(sols =>
            sols.map(s => s.id_solicitud === solicitud.id_solicitud ? { ...s, estado_visual: 'CANCELADA_POR_USUARIO' } as any : s)
            // O simplemente recargar: this.loadMisSolicitudes();
          );
           this.loadMisSolicitudes(); // Es más simple recargar por ahora
        },
        error: (err) => {
          this.errorCarga.set(err.message || 'Error al cancelar la solicitud.');
          // this.toastr.error(err.message || 'Error al cancelar la solicitud.', 'Error');
          this.isLoading.set(false);
        },
        complete: () => this.isLoading.set(false)
      });
    }
  }
}