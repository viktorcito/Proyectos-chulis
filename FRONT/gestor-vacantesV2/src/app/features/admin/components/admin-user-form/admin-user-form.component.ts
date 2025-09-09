import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { UsuarioAdminService } from '../../services/usuario-admin.service';
import { AdminUsuario, AdminUsuarioCreateRequest, AdminUsuarioUpdateRequest } from '../../../../shared/models/usuario.model';
// import { ToastrService } from 'ngx-toastr';
import { switchMap, filter, tap } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-admin-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './admin-user-form.component.html',
  styleUrls: ['./admin-user-form.component.scss']
})
export class AdminUserFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private usuarioAdminService = inject(UsuarioAdminService);
  // private toastr = inject(ToastrService);

  adminForm!: FormGroup;
  isEditMode = false;
  adminEmail: string | null = null; // El email es el ID para los admins
  isLoading = signal(false);
  pageTitle = signal('Crear Nuevo Administrador');
  submitButtonText = signal('Guardar Administrador');
  errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.adminForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(45)]],
      apellidos: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(45)]],
      password_var: ['', []], // Requerido solo en creación
      confirmPassword: ['', []], // Requerido solo en creación si hay password_var
      enabled: [1, Validators.required] // Default a habilitado (1)
    });

    this.route.paramMap.pipe(
      tap(() => this.isLoading.set(true)),
      switchMap(params => {
        const emailParam = params.get('email');
        if (emailParam) {
          this.isEditMode = true;
          this.adminEmail = emailParam;
          this.pageTitle.set('Editar Administrador');
          this.submitButtonText.set('Actualizar Administrador');
          this.adminForm.get('email')?.disable(); // No se edita el email
          // La contraseña no se carga ni se muestra, solo se puede establecer al crear.
          // Si se quisiera cambiar, sería un flujo/endpoint aparte.
          this.adminForm.get('password_var')?.clearValidators();
          this.adminForm.get('password_var')?.updateValueAndValidity();
          this.adminForm.get('confirmPassword')?.clearValidators();
          this.adminForm.get('confirmPassword')?.updateValueAndValidity();
          return this.usuarioAdminService.getAdminByEmail(this.adminEmail);
        } else {
          // Modo creación: password es requerida
          this.adminForm.get('password_var')?.setValidators([Validators.required, Validators.minLength(6), Validators.maxLength(100)]);
          this.adminForm.get('password_var')?.updateValueAndValidity();
          this.adminForm.get('confirmPassword')?.setValidators(Validators.required);
          this.adminForm.get('confirmPassword')?.updateValueAndValidity();
          this.adminForm.setValidators(this.passwordMatchValidator); // Validador a nivel de form
          this.adminForm.updateValueAndValidity();
        }
        this.isLoading.set(false);
        return of(null);
      }),
      filter(admin => admin !== null)
    ).subscribe({
      next: (admin) => {
        if (admin) {
          this.adminForm.patchValue({
            nombre: admin.nombre,
            apellidos: admin.apellidos,
            email: admin.email, // Aunque deshabilitado, para mostrarlo
            enabled: admin.enabled
            // No se rellena password_var ni confirmPassword
          });
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorMessage.set('No se pudo cargar el administrador para editar.');
        // this.toastr.error('No se pudo cargar el administrador para editar.', 'Error');
        this.isLoading.set(false);
      }
    });
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    // Solo aplicar si no estamos en modo edición (ya que en edición no manejamos password)
    const isEditMode = control.get('email')?.disabled; // Un truco para saber si estamos en edición
    if (isEditMode) return null;

    const password = control.get('password_var')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { mismatch: true };
  }


  // Getters
  get nombre() { return this.adminForm.get('nombre'); }
  get apellidos() { return this.adminForm.get('apellidos'); }
  get email() { return this.adminForm.get('email'); }
  get password_var_getter() { return this.adminForm.get('password_var'); }
  get confirmPassword() { return this.adminForm.get('confirmPassword'); }
  get enabled() { return this.adminForm.get('enabled'); }


  onSubmit(): void {
    this.errorMessage.set(null);
    if (this.adminForm.invalid) {
      this.adminForm.markAllAsTouched();
      // this.toastr.warning('Por favor, corrija los errores del formulario.', 'Formulario Inválido');
      return;
    }

    this.isLoading.set(true);

    if (this.isEditMode && this.adminEmail) {
      const adminUpdateData: AdminUsuarioUpdateRequest = {
        nombre: this.nombre?.value,
        apellidos: this.apellidos?.value,
        enabled: this.enabled?.value ? 1 : 0 // Asegurar que sea 0 o 1
      };
      this.usuarioAdminService.updateAdmin(this.adminEmail, adminUpdateData).subscribe({
        next: () => {
          // this.toastr.success('Administrador actualizado correctamente.', 'Actualización Exitosa');
          this.router.navigate(['/admin/administradores']);
        },
        error: (err) => {
          this.errorMessage.set(err.message || 'Error al actualizar el administrador.');
          // this.toastr.error(err.message || 'Error al actualizar el administrador.', 'Error');
          this.isLoading.set(false);
        }
      });
    } else { // Modo Creación
      const { confirmPassword, enabled, ...rest } = this.adminForm.value; // Excluye confirmPassword
      const adminCreateData: AdminUsuarioCreateRequest = rest;

      this.usuarioAdminService.createAdmin(adminCreateData).subscribe({
        next: () => {
          // this.toastr.success('Administrador creado correctamente.', 'Creación Exitosa');
          this.router.navigate(['/admin/administradores']);
        },
        error: (err) => {
          this.errorMessage.set(err.message || 'Error al crear el administrador.');
          // this.toastr.error(err.message || 'Error al crear el administrador.', 'Error');
          if (err.message && err.message.toLowerCase().includes('email ya existe')) {
            this.errorMessage.set('El email proporcionado ya está registrado.');
          }
          this.isLoading.set(false);
        }
      });
    }
  }
}