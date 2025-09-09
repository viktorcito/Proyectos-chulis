import { Component, OnInit, inject, signal, WritableSignal, Input } from '@angular/core';
import { CommonModule, DatePipe, CurrencyPipe } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { VacanteClienteService } from '../../services/vacante-cliente.service';
import { Vacante } from '../../../../shared/models/vacante.model';
import { AuthService } from '../../../../core/services/auth.service';
import { SolicitudClienteService } from '../../services/solicitud-cliente.service';
import { Solicitud } from '../../../../shared/models/solicitud.model';
// import { ToastrService } from 'ngx-toastr';
import { switchMap, catchError, tap } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-vacante-detail-cliente',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe, CurrencyPipe],
  templateUrl: './vacante-detail-cliente.component.html',
  styleUrls: ['./vacante-detail-cliente.component.scss']
})
export class VacanteDetailClienteComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private vacanteService = inject(VacanteClienteService);
  public authService = inject(AuthService); // Público para el template
  private solicitudClienteService = inject(SolicitudClienteService);
  // private toastr = inject(ToastrService);

  @Input('id') vacanteIdFromRoute!: string; // Recibido por el router (withComponentInputBinding)

  public vacante: WritableSignal<Vacante | null> = signal(null);
  public isLoading: WritableSignal<boolean> = signal(true);
  public errorCarga: WritableSignal<string | null> = signal(null);
  public yaPostulado: WritableSignal<boolean> = signal(false);
  public miSolicitudId: WritableSignal<number | null> = signal(null);

  ngOnInit(): void {
    if (this.vacanteIdFromRoute) {
      const id = parseInt(this.vacanteIdFromRoute, 10);
      this.loadVacanteDetalle(id);
    } else {
      this.errorCarga.set('ID de vacante no proporcionado.');
      this.isLoading.set(false);
    }
  }

  loadVacanteDetalle(id: number): void {
    this.isLoading.set(true);
    this.errorCarga.set(null);
    this.vacanteService.getVacantePublicaById(id).pipe(
      tap(vac => {
        if (vac.estatus !== 'CREADA') {
          this.errorCarga.set(`Esta vacante ya no está disponible (Estado: ${vac.estatus}).`);
          // this.toastr.warning(`La vacante "${vac.nombre}" ya no está disponible.`, 'Vacante no activa');
          this.vacante.set(vac); // Mostrarla aunque no se pueda postular
          this.isLoading.set(false);
          throw new Error('Vacante no activa'); // Para cortar el pipe y no verificar postulación
        }
      }),
      switchMap(vac => {
        this.vacante.set(vac);
        if (this.authService.isAuthenticated() && this.authService.currentUser()?.rol === 'CLIENTE') {
          return this.verificarSiYaPostulo(id); // Retorna un observable
        }
        return of(false); // No está logueado como cliente, no puede haber postulado
      }),
      catchError(err => {
        if (err.message !== 'Vacante no activa') { // Si el error no fue el que lanzamos
          this.errorCarga.set('No se pudo cargar el detalle de la vacante.');
          // this.toastr.error('No se pudo cargar el detalle de la vacante.', 'Error');
        }
        this.isLoading.set(false);
        return of(null); // Terminar el observable
      })
    ).subscribe(yaPostulo => {
      if (yaPostulo !== null) { // Solo si el observable no fue terminado por error
        this.yaPostulado.set(yaPostulo as boolean);
      }
      this.isLoading.set(false);
    });
  }

  verificarSiYaPostulo(idVacante: number): Observable<boolean> {
    return this.solicitudClienteService.getMisSolicitudes().pipe(
      map(misSolicitudes => {
        const solicitudExistente = misSolicitudes.find(s => s.id_vacante === idVacante);
        if (solicitudExistente) {
            this.miSolicitudId.set(solicitudExistente.id_solicitud);
            return true;
        }
        return false;
      }),
      catchError(() => of(false)) // Si hay error al cargar mis solicitudes, asumir que no ha postulado
    );
  }

  navegarAPostulacion(): void {
    if (this.vacante() && this.vacante()?.id_vacante) {
      this.router.navigate(['/cliente/vacantes', this.vacante()?.id_vacante, 'postular']);
    }
  }
}