import { Component, OnInit, inject, signal, WritableSignal, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { SolicitudClienteService } from '../../services/solicitud-cliente.service';
import { VacanteClienteService } from '../../services/vacante-cliente.service'; // Para cargar datos de la vacante
import { Vacante } from '../../../../shared/models/vacante.model';
// import { ToastrService } from 'ngx-toastr';
import { catchError, tap } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-solicitud-cliente-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './solicitud-cliente-form.component.html',
  styleUrls: ['./solicitud-cliente-form.component.scss']
})
export class SolicitudClienteFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private solicitudService = inject(SolicitudClienteService);
  private vacanteService = inject(VacanteClienteService);
  // private toastr = inject(ToastrService);

  solicitudForm!: FormGroup;
  @Input('id') vacanteIdFromRoute!: string; // Recibido por el router

  public vacante: WritableSignal<Vacante | null> = signal(null);
  public isLoadingVacante: WritableSignal<boolean> = signal(true);
  public isSubmitting: WritableSignal<boolean> = signal(false);
  public errorMessage: WritableSignal<string | null> = signal(null);
  public selectedFile: File | null = null;
  public fileName: WritableSignal<string | null> = signal(null);

  ngOnInit(): void {
    this.solicitudForm = this.fb.group({
      comentarios: ['', Validators.maxLength(2000)],
      cvFile: [null, Validators.required] // Para el input de archivo
    });

    if (this.vacanteIdFromRoute) {
      const id = parseInt(this.vacanteIdFromRoute, 10);
      this.loadVacanteInfo(id);
    } else {
      this.errorMessage.set('ID de vacante no especificado para la postulación.');
      this.isLoadingVacante.set(false);
    }
  }

  loadVacanteInfo(idVacante: number): void {
    this.isLoadingVacante.set(true);
    this.vacanteService.getVacantePublicaById(idVacante).pipe(
      tap(vac => {
          if (vac.estatus !== 'CREADA') {
            this.errorMessage.set(`No puedes postularte. La vacante "${vac.nombre}" ya no está activa (Estado: ${vac.estatus}).`);
            // this.toastr.error(`La vacante "${vac.nombre}" ya no está activa (Estado: ${vac.estatus}). No puedes postularte.`, 'Postulación no permitida');
            this.solicitudForm.disable(); // Deshabilitar formulario
            throw new Error('Vacante no activa para postulación');
          }
      }),
      catchError(err => {
        if (err.message !== 'Vacante no activa para postulación') {
             this.errorMessage.set('Error al cargar la información de la vacante.');
            // this.toastr.error('Error al cargar la información de la vacante.', 'Error');
        }
        this.isLoadingVacante.set(false);
        return of(null);
      })
    ).subscribe(data => {
      if (data) {
        this.vacante.set(data);
      }
      this.isLoadingVacante.set(false);
    });
  }

  onFileSelected(event: Event): void {
    const element = event.currentTarget as HTMLInputElement;
    let fileList: FileList | null = element.files;
    if (fileList && fileList.length > 0) {
      this.selectedFile = fileList[0];
      this.fileName.set(this.selectedFile.name);
      this.solicitudForm.patchValue({ cvFile: this.selectedFile }); // Actualizar el valor del control
      this.solicitudForm.get('cvFile')?.updateValueAndValidity(); // Forzar revalidación
    } else {
      this.selectedFile = null;
      this.fileName.set(null);
      this.solicitudForm.patchValue({ cvFile: null });
      this.solicitudForm.get('cvFile')?.updateValueAndValidity();
    }
  }

  get comentarios() { return this.solicitudForm.get('comentarios'); }
  get cvFile() { return this.solicitudForm.get('cvFile'); }

  onSubmit(): void {
    this.errorMessage.set(null);
    if (this.solicitudForm.invalid || !this.selectedFile || !this.vacante() || this.solicitudForm.disabled) {
      this.solicitudForm.markAllAsTouched();
      if (!this.selectedFile) {
        // this.toastr.warning('Por favor, adjunte su currículum.', 'Archivo Requerido');
        this.cvFile?.setErrors({'required': true}); // Marcar error si no hay archivo
      }
      return;
    }

    this.isSubmitting.set(true);
    const formData = new FormData();
    formData.append('id_vacante', this.vacanteIdFromRoute);
    if (this.comentarios?.value) {
      formData.append('comentarios', this.comentarios.value);
    }
    formData.append('cvFile', this.selectedFile, this.selectedFile.name); // El tercer argumento es el nombre del archivo

    this.solicitudService.createSolicitud(formData).subscribe({
      next: () => {
        // this.toastr.success('¡Postulación enviada con éxito!', 'Solicitud Enviada');
        this.router.navigate(['/cliente/mis-solicitudes'], { queryParams: { nuevaSolicitud: 'true' } });
      },
      error: (err) => {
        this.errorMessage.set(err.message || 'Error al enviar la postulación.');
        // this.toastr.error(err.message || 'Error al enviar la postulación. Es posible que ya te hayas postulado a esta vacante.', 'Error');
        if (err.message && err.message.toLowerCase().includes('ya existe una solicitud')) {
            this.errorMessage.set('Ya te has postulado a esta vacante anteriormente.');
        }
        this.isSubmitting.set(false);
      },
      complete: () => {
        this.isSubmitting.set(false);
      }
    });
  }
}