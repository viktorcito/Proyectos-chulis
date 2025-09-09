import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { EmpresaAdminService } from '../../services/empresa-admin.service';
import { Empresa, EmpresaRequest, EmpresaUpdateRequest } from '../../../../shared/models/empresa.model';
// import { ToastrService } from 'ngx-toastr';
import { switchMap, filter, tap } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-empresa-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './empresa-form.component.html',
  styleUrls: ['./empresa-form.component.scss']
})
export class EmpresaFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private empresaAdminService = inject(EmpresaAdminService);
  // private toastr = inject(ToastrService);

  empresaForm!: FormGroup;
  isEditMode = false;
  empresaId: number | null = null;
  isLoading = signal(false);
  pageTitle = signal('Registrar Nueva Empresa');
  submitButtonText = signal('Guardar Empresa y Crear Usuario');
  errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    // Campos para la empresa y para el usuario asociado
    this.empresaForm = this.fb.group({
      // Datos de la Empresa
      nombre_empresa: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      cif: ['', [Validators.required, Validators.pattern(/^[A-HJNP-SUVW]{1}[0-9]{7}[0-9A-J]$|^[0-9]{8}[A-Z]$|^[KLMXYZ]{1}[0-9]{7}[A-Z]$/i), Validators.maxLength(10)]], // Regex básica para CIF/NIF español
      direccion_fiscal: ['', Validators.maxLength(100)],
      pais: ['', Validators.maxLength(45)],

      // Datos para el Usuario de la Empresa (solo en modo creación)
      usuario_email: ['', [Validators.required, Validators.email, Validators.maxLength(45)]],
      usuario_nombre: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(45)]],
      usuario_apellidos: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    });

    this.route.paramMap.pipe(
      tap(() => this.isLoading.set(true)),
      switchMap(params => {
        const id = params.get('id');
        if (id) {
          this.isEditMode = true;
          this.empresaId = +id;
          this.pageTitle.set('Editar Empresa');
          this.submitButtonText.set('Actualizar Datos de Empresa');
          // En modo edición, deshabilitamos los campos de creación de usuario, ya que el usuario ya existe
          this.empresaForm.get('usuario_email')?.disable();
          this.empresaForm.get('usuario_nombre')?.disable();
          this.empresaForm.get('usuario_apellidos')?.disable();
          return this.empresaAdminService.getEmpresaById(this.empresaId);
        }
        this.isLoading.set(false);
        return of(null);
      }),
      filter(empresa => empresa !== null)
    ).subscribe({
      next: (empresa) => {
        if (empresa) {
          // Solo hacemos patch de los datos de la empresa, no los de usuario_... que son para creación
          this.empresaForm.patchValue({
            nombre_empresa: empresa.nombre_empresa,
            cif: empresa.cif,
            direccion_fiscal: empresa.direccion_fiscal,
            pais: empresa.pais,
            // El email del usuario asociado se podría mostrar como informativo, pero no editable aquí
             usuario_email: empresa.email // Mostrar el email del usuario existente
          });
           if(this.isEditMode) { // Si estamos editando, el campo de email de usuario toma el valor del email de la empresa y se deshabilita.
             this.empresaForm.get('usuario_email')?.setValue(empresa.email);
             // Los campos de nombre y apellidos del usuario no se cargan para editar aquí.
             // Se asume que se editan en otra sección de "gestión de usuarios".
           }
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error al cargar empresa para editar:', err);
        this.errorMessage.set('No se pudo cargar la empresa.');
        // this.toastr.error('No se pudo cargar la empresa para editar.', 'Error');
        this.isLoading.set(false);
      }
    });
  }

  // Getters para los campos del formulario
  get nombre_empresa() { return this.empresaForm.get('nombre_empresa'); }
  get cif() { return this.empresaForm.get('cif'); }
  get direccion_fiscal() { return this.empresaForm.get('direccion_fiscal'); }
  get pais() { return this.empresaForm.get('pais'); }
  get usuario_email() { return this.empresaForm.get('usuario_email'); }
  get usuario_nombre() { return this.empresaForm.get('usuario_nombre'); }
  get usuario_apellidos() { return this.empresaForm.get('usuario_apellidos'); }


  onSubmit(): void {
    this.errorMessage.set(null);
    // Habilitar campos de usuario temporalmente para obtener sus valores si están deshabilitados y es modo creación
    // Esto no es necesario si la lógica es no enviar estos campos en modo edición.
    // if (!this.isEditMode) {
    //   this.empresaForm.get('usuario_email')?.enable();
    //   this.empresaForm.get('usuario_nombre')?.enable();
    //   this.empresaForm.get('usuario_apellidos')?.enable();
    // }

    if (this.empresaForm.invalid) {
      this.empresaForm.markAllAsTouched();
      // this.toastr.warning('Por favor, corrija los errores del formulario.', 'Formulario Inválido');
      // Si los campos de usuario fueron habilitados, volver a deshabilitarlos si es modo edición
      // if (this.isEditMode) {
      //    this.empresaForm.get('usuario_email')?.disable();
      //    this.empresaForm.get('usuario_nombre')?.disable();
      //    this.empresaForm.get('usuario_apellidos')?.disable();
      // }
      return;
    }

    this.isLoading.set(true);

    if (this.isEditMode && this.empresaId !== null) {
      // Para edición, solo tomamos los campos de EmpresaUpdateRequest
      const empresaUpdateData: EmpresaUpdateRequest = {
        nombre_empresa: this.nombre_empresa?.value,
        cif: this.cif?.value,
        direccion_fiscal: this.direccion_fiscal?.value,
        pais: this.pais?.value
      };
      this.empresaAdminService.updateEmpresa(this.empresaId, empresaUpdateData).subscribe({
        next: () => {
          // this.toastr.success('Datos de la empresa actualizados correctamente.', 'Actualización Exitosa');
          this.router.navigate(['/admin/empresas']);
        },
        error: (err) => {
          console.error('Error al actualizar empresa:', err);
          this.errorMessage.set(err.message || 'Error al actualizar datos de la empresa.');
          // this.toastr.error(err.message || 'Error al actualizar datos de la empresa.', 'Error');
          this.isLoading.set(false);
        }
      });
    } else {
      // Para creación, tomamos todos los campos relevantes para EmpresaRequest
      const empresaCreateData: EmpresaRequest = {
        nombre_empresa: this.nombre_empresa?.value,
        cif: this.cif?.value,
        direccion_fiscal: this.direccion_fiscal?.value,
        pais: this.pais?.value,
        usuario_email: this.usuario_email?.value,
        usuario_nombre: this.usuario_nombre?.value,
        usuario_apellidos: this.usuario_apellidos?.value
      };
      this.empresaAdminService.createEmpresa(empresaCreateData).subscribe({
        next: () => {
          // this.toastr.success('Empresa y usuario asociado creados correctamente.', 'Creación Exitosa');
          this.router.navigate(['/admin/empresas']);
        },
        error: (err) => {
          console.error('Error al crear empresa:', err);
          this.errorMessage.set(err.message || 'Error al crear la empresa.');
           // this.toastr.error(err.message || 'Error al crear la empresa.', 'Error');
          if (err.message && err.message.toLowerCase().includes('email de usuario ya existe')) {
             this.errorMessage.set('El email proporcionado para el usuario ya está registrado.');
          } else if (err.message && err.message.toLowerCase().includes('cif ya existe')) {
             this.errorMessage.set('El CIF proporcionado para la empresa ya está registrado.');
          }
          this.isLoading.set(false);
        }
      });
    }
  }
}