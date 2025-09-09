import { Component, OnInit, inject, signal, WritableSignal, computed, effect } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SolicitudEmpresaService } from '../../services/solicitud-empresa.service';
import { VacanteEmpresaService, UpdateVacanteStatusRequest } from '../../services/vacante-empresa.service';
import { Solicitud, SolicitudEstado } from '../../../../shared/models/solicitud.model';
import { Vacante, VacanteEstatus } from '../../../../shared/models/vacante.model';
import { environment } from '../../../../../environments/environment'; // Para la URL base de descarga
// import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms'; // Para el filtro de vacantes si usas ngModel

@Component({
  selector: 'app-solicitud-empresa-list',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe, FormsModule],
  templateUrl: './solicitud-empresa-list.component.html',
  styleUrls: ['./solicitud-empresa-list.component.scss']
})
export class SolicitudEmpresaListComponent implements OnInit {
  private solicitudService = inject(SolicitudEmpresaService);
  private vacanteService = inject(VacanteEmpresaService); // Para marcar vacante como cubierta
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  // private toastr = inject(ToastrService);

  public solicitudes: WritableSignal<Solicitud[]> = signal([]);
  public todasLasVacantesConSolicitudes: WritableSignal<Vacante[]> = signal([]); // Para el filtro
  public vacantesUnicas = computed(() => { // Para el dropdown de filtro
    const vacantesMap = new Map<number, { id_vacante: number, nombre: string }>();
    this.todasLasVacantesConSolicitudes().forEach(sol => {
      if (sol.vacante && !vacantesMap.has(sol.vacante.id_vacante)) {
        vacantesMap.set(sol.vacante.id_vacante, { id_vacante: sol.vacante.id_vacante, nombre: sol.vacante.nombre });
      }
    });
    return Array.from(vacantesMap.values());
  });

  public filtroVacanteId: number | null = null; // Para el ngModel del select
  public isLoading: WritableSignal<boolean> = signal(false);
  public errorCarga: WritableSignal<string | null> = signal(null);

  public readonly baseUrlApi = environment.apiUrl; // ej: http://localhost:8080/api

  constructor() {
    // Reaccionar a cambios en queryParams para filtrar
    effect(() => {
      const vacanteIdParam = this.route.snapshot.queryParamMap.get('vacanteId');
      if (vacanteIdParam) {
        this.filtroVacanteId = +vacanteIdParam;
      }
      this.loadSolicitudes(); // Cargar inicialmente o al cambiar filtro por URL
    });
  }

  ngOnInit(): void {
    // La carga inicial se hace en el constructor a través del effect.
    // Se podría también hacer aquí si no se depende de queryParams iniciales leídos en el effect.
  }

  loadSolicitudes(): void {
    this.isLoading.set(true);
    this.errorCarga.set(null);
    this.solicitudService.getSolicitudesByEmpresa(this.filtroVacanteId ?? undefined).subscribe({
      next: (data) => {
        this.solicitudes.set(data.sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()));
        // Si es la primera carga sin filtro, popular las vacantes para el dropdown
        if (this.filtroVacanteId === null && this.todasLasVacantesConSolicitudes().length === 0) {
            this.todasLasVacantesConSolicitudes.set(
                data.map(s => s.vacante).filter(v => v !== undefined) as Vacante[]
            );
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorCarga.set('No se pudieron cargar las solicitudes.');
        // this.toastr.error('No se pudieron cargar las solicitudes.', 'Error');
        this.isLoading.set(false);
      }
    });
  }

  onFilterChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const vacanteId = selectElement.value ? Number(selectElement.value) : null;
    this.filtroVacanteId = vacanteId;
    // Actualizar queryParams para que el filtro persista en URL y permita deep linking
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { vacanteId: this.filtroVacanteId },
      queryParamsHandling: 'merge', // Conservar otros queryParams si los hubiera
    });
    // El effect se encargará de recargar las solicitudes.
  }

  getSolicitudEstadoTexto(estado: SolicitudEstado): string {
    return estado === 1 ? 'Adjudicada' : 'Presentada';
  }

  getSolicitudEstadoBadgeClass(estado: SolicitudEstado): string {
    return estado === 1 ? 'badge bg-success' : 'badge bg-info text-dark';
  }

  // El backend debería construir la URL completa y segura para descargar.
  // Aquí solo simulamos la ruta si el backend devuelve el nombre del archivo.
  // Es MEJOR si el backend devuelve una URL de descarga directa y firmada (si es de un S3 o similar)
  // o si el endpoint `/api/empresa/solicitudes/${solicitud.id_solicitud}/archivo` directamente sirve el archivo.
  getArchivoUrl(solicitud: Solicitud): string {
    // Si tu backend sirve el archivo directamente desde un endpoint específico para ello:
    return `${this.baseUrlApi}/empresa/solicitudes/${solicitud.id_solicitud}/archivo`;
    // Si 'archivo' es solo el nombre y tienes una ruta base para archivos (ej. servidos por FTP via backend):
    // return `${this.baseUrlApi}/archivos/cvs/${solicitud.archivo}`;
  }

  adjudicarVacanteASolicitud(solicitud: Solicitud): void {
    if (!solicitud.vacante) {
      // this.toastr.error('Información de la vacante no disponible para esta solicitud.', 'Error');
      this.errorCarga.set('Información de la vacante no disponible.');
      return;
    }
    if (solicitud.vacante.estatus === 'CUBIERTA') {
        // this.toastr.info(`La vacante "${solicitud.vacante.nombre}" ya está cubierta.`, 'Información');
        this.errorCarga.set(`La vacante "${solicitud.vacante.nombre}" ya está cubierta.`);
        setTimeout(() => this.errorCarga.set(null), 4000);
        return;
    }
    if (solicitud.vacante.estatus === 'CANCELADA') {
        // this.toastr.warning(`La vacante "${solicitud.vacante.nombre}" está cancelada.`, 'Acción no permitida');
         this.errorCarga.set(`La vacante "${solicitud.vacante.nombre}" está cancelada.`);
         setTimeout(() => this.errorCarga.set(null), 4000);
        return;
    }

    const confirmacion = confirm(
      `¿Está seguro de adjudicar la vacante "${solicitud.vacante.nombre}" ` +
      `al candidato ${solicitud.usuario?.nombre || ''} ${solicitud.usuario?.apellidos || ''} (${solicitud.email})?\n` +
      `Esto marcará la vacante como "CUBIERTA" y esta solicitud como "Adjudicada".`
    );

    if (confirmacion) {
      this.isLoading.set(true); // Podrías usar un loading específico para la fila/botón
      const payload: UpdateVacanteStatusRequest = {
        estatus: 'CUBIERTA',
        id_solicitud_adjudicada: solicitud.id_solicitud
      };

      this.vacanteService.updateVacanteStatus(solicitud.id_vacante, payload).subscribe({
        next: (updatedVacante) => {
          // this.toastr.success(`Vacante "${updatedVacante.nombre}" adjudicada a ${solicitud.email}.`, 'Adjudicación Exitosa');
          // Recargar solicitudes para ver el estado actualizado de esta y otras
          this.loadSolicitudes();
          // Opcional: actualizar la lista de vacantes si está visible en otro componente
          // Podrías usar un servicio de eventos o BehaviorSubject para comunicar entre componentes no relacionados
        },
        error: (err) => {
          this.errorCarga.set(err.message || 'Error al adjudicar la vacante.');
          // this.toastr.error(err.message || 'Error al adjudicar la vacante.', 'Error');
          this.isLoading.set(false);
        }
      });
    }
  }
}