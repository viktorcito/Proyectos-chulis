import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { EmpresaProfileService } from '../../services/empresa-profile.service';
import { Empresa, EmpresaUpdateRequest } from '../../../../shared/models/empresa.model';
// import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-empresa-profile-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './empresa-profile-form.component.html',
  // styleUrls: ['./empresa-profile-form.component.scss']
})
export class EmpresaProfileFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private empresaProfileService = inject(EmpresaProfileService);
  // private toastr = inject(ToastrService);

  profileForm!: FormGroup;
  empresaOriginal: Empresa | null = null;
  isLoading = signal(true); // Inicia cargando
  isSaving = signal(false);
  errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.profileForm = this.fb.group({
      // El email del usuario asociado a la empresa no se edita aquí
      // id_empresa: [{ value: null, disabled: true }], // No es necesario en el form
      nombre_empresa: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      cif: [{ value: '', disabled: true }, [Validators.required, Validators.pattern(/^[A-HJNP-SUVW]{1}[0-9]{7}[0-9A-J]$|^[0-9]{8}[A-Z]$|^[KLMXYZ]{1}[0-9]{7}[A-Z]$/i)]], // CIF no editable
      direccion_fiscal: ['', Validators.maxLength(100)],
      pais: ['', Validators.maxLength(45)],
      email_contacto_informativo: [{value: '', disabled: true}] // Para mostrar el email del usuario de la empresa
    });

    this.loadProfile();
  }

  loadProfile(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);
    this.empresaProfileService.getEmpresaProfile().subscribe({
      next: (empresa) => {
        this.empresaOriginal = empresa;
        this.profileForm.patchValue({
          nombre_empresa: empresa.nombre_empresa,
          cif: empresa.cif, // Se setea pero está disabled
          direccion_fiscal: empresa.direccion_fiscal,
          pais: empresa.pais,
          email_contacto_informativo: empresa.email // Email del usuario asociado
        });
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error al cargar perfil de empresa:', err);
        this.errorMessage.set('No se pudo cargar el perfil de la empresa.');
        // this.toastr.error('No se pudo cargar el perfil de la empresa.', 'Error');
        this.isLoading.set(false);
      }
    });
  }

  get nombre_empresa() { return this.profileForm.get('nombre_empresa'); }
  get direccion_fiscal() { return this.profileForm.get('direccion_fiscal'); }
  get pais() { return this.profileForm.get('pais'); }

  onSubmit(): void {
    this.errorMessage.set(null);
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      // this.toastr.warning('Por favor, corrija los errores.', 'Formulario Inválido');
      return;
    }
    if (!this.empresaOriginal) {
      this.errorMessage.set('No se ha cargado la información original de la empresa.');
      // this.toastr.error('Error: No se ha cargado la información original.', 'Error');
      return;
    }

    this.isSaving.set(true);
    const formData = this.profileForm.getRawValue(); // getRawValue para incluir campos deshabilitados (CIF)

    const updateRequest: EmpresaUpdateRequest = {
      nombre_empresa: formData.nombre_empresa,
      cif: this.empresaOriginal.cif, // El CIF no se modifica, se toma del original
      direccion_fiscal: formData.direccion_fiscal,
      pais: formData.pais
    };

    this.empresaProfileService.updateEmpresaProfile(updateRequest).subscribe({
      next: (updatedEmpresa) => {
        // this.toastr.success('Perfil de empresa actualizado correctamente.', 'Actualización Exitosa');
        this.empresaOriginal = updatedEmpresa; // Actualizar datos originales
        // this.profileForm.reset(updatedEmpresa); // Opcional: resetear el form con nuevos datos
        this.isSaving.set(false);
        this.router.navigate(['/empresa/dashboard']); // O a donde prefieras
      },
      error: (err) => {
        console.error('Error al actualizar perfil:', err);
        this.errorMessage.set(err.message || 'Error al actualizar el perfil.');
        // this.toastr.error(err.message || 'Error al actualizar el perfil.', 'Error');
        this.isSaving.set(false);
      }
    });
  }
}