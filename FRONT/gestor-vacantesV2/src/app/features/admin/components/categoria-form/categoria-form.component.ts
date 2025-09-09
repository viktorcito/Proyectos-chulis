import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { CategoriaAdminService } from '../../services/categoria-admin.service';
import { Categoria, CategoriaRequest } from '../../../../shared/models/categoria.model';
// import { ToastrService } from 'ngx-toastr'; // Si usas notificaciones
import { switchMap, filter, tap } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-categoria-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './categoria-form.component.html',
  styleUrls: ['./categoria-form.component.scss']
})
export class CategoriaFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private categoriaAdminService = inject(CategoriaAdminService);
  // private toastr = inject(ToastrService); // Si usas notificaciones

  categoriaForm!: FormGroup;
  isEditMode = false;
  categoriaId: number | null = null;
  isLoading = signal(false);
  pageTitle = signal('Crear Nueva Categoría');
  submitButtonText = signal('Guardar Categoría');
  errorMessage = signal<string | null>(null);

  ngOnInit(): void {
    this.categoriaForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      descripcion: ['', Validators.maxLength(2000)]
    });

    this.route.paramMap.pipe(
      tap(() => this.isLoading.set(true)), // Empezar a cargar al detectar cambio de params
      switchMap(params => {
        const id = params.get('id');
        if (id) {
          this.isEditMode = true;
          this.categoriaId = +id; // Convertir string a número
          this.pageTitle.set('Editar Categoría');
          this.submitButtonText.set('Actualizar Categoría');
          return this.categoriaAdminService.getCategoriaById(this.categoriaId);
        }
        this.isLoading.set(false); // No hay ID, no cargamos nada, terminamos el loading
        return of(null); // No estamos en modo edición
      }),
      filter(categoria => categoria !== null) // Solo continuar si categoria no es null (modo edición)
    ).subscribe({
      next: (categoria) => {
        if (categoria) {
          this.categoriaForm.patchValue(categoria);
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error al cargar categoría para editar:', err);
        // this.toastr.error('No se pudo cargar la categoría para editar.', 'Error');
        this.errorMessage.set('No se pudo cargar la categoría.');
        this.isLoading.set(false);
        // Opcional: redirigir si no se puede cargar la categoría en modo edición
        // this.router.navigate(['/admin/categorias']);
      }
    });
  }

  get nombre() { return this.categoriaForm.get('nombre'); }
  get descripcion() { return this.categoriaForm.get('descripcion'); }

  onSubmit(): void {
    this.errorMessage.set(null);
    if (this.categoriaForm.invalid) {
      this.categoriaForm.markAllAsTouched();
      // this.toastr.warning('Por favor, corrija los errores del formulario.', 'Formulario Inválido');
      return;
    }

    this.isLoading.set(true);
    const categoriaData = this.categoriaForm.value as CategoriaRequest;

    if (this.isEditMode && this.categoriaId !== null) {
      this.categoriaAdminService.updateCategoria(this.categoriaId, categoriaData).subscribe({
        next: () => {
          // this.toastr.success('Categoría actualizada correctamente.', 'Actualización Exitosa');
          this.router.navigate(['/admin/categorias']);
        },
        error: (err) => {
          console.error('Error al actualizar categoría:', err);
          // this.toastr.error(err.message || 'Error al actualizar la categoría.', 'Error');
          this.errorMessage.set(err.message || 'Error al actualizar.');
          this.isLoading.set(false);
        }
      });
    } else {
      this.categoriaAdminService.createCategoria(categoriaData).subscribe({
        next: () => {
          // this.toastr.success('Categoría creada correctamente.', 'Creación Exitosa');
          this.router.navigate(['/admin/categorias']);
        },
        error: (err) => {
          console.error('Error al crear categoría:', err);
          // this.toastr.error(err.message || 'Error al crear la categoría.', 'Error');
          this.errorMessage.set(err.message || 'Error al crear.');
          this.isLoading.set(false);
        }
      });
    }
  }
}