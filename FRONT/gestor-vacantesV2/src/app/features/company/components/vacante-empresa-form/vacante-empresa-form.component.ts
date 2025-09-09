import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { VacanteEmpresaService } from '../../services/vacante-empresa.service';
import { CategoriaAdminService } from '../../../admin/services/categoria-admin.service'; // O CategoriaService genérico
import { Categoria } from '../../../../shared/models/categoria.model';
import { Vacante, VacanteRequest } from '../../../../shared/models/vacante.model';
// import { ToastrService } from 'ngx-toastr';
import { switchMap, filter, tap, catchError } from 'rxjs/operators';
import { of, Observable } from 'rxjs';

@Component({
  selector: 'app-vacante-empresa-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './vacante-empresa-form.component.html',
  styleUrls: ['./vacante-empresa-form.component.scss']
})
export class VacanteEmpresaFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private vacanteService = inject(VacanteEmpresaService);
  // Si usas un servicio de categorías genérico:
  // private categoriaService = inject(CategoriaService);
  // Si puedes usar el de admin para leer:
  private categoriaService = inject(CategoriaAdminService);
  // private toastr = inject(ToastrService);

  vacanteForm!: FormGroup;
  isEditMode = false;
  vacanteId: number | null = null;
  isLoading = signal(false); // Para la carga inicial en modo edición
  isSaving = signal(false); // Para el proceso de guardado
  pageTitle = signal('Publicar Nueva Vacante');
  submitButtonText = signal('Publicar Vacante');
  errorMessage = signal<string | null>(null);

  categorias$: Observable<Categoria[]> = of([]);

  ngOnInit(): void {
    this.vacanteForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(200)]],
      descripcion: ['', [Validators.required, Validators.minLength(50)]], // text, sin max length en BBDD
      salario: [null, [Validators.required, Validators.min(0)]],
      destacado: [0, Validators.required], // 0 o 1
      imagen: ['default.png', [Validators.required, Validators.maxLength(250)]], // Podría ser un campo de subida de archivo
      detalles: ['', [Validators.required, Validators.minLength(50)]], // text
      id_categoria: [null, Validators.required]
      // id_empresa y estatus se manejan en el backend
      // fecha se maneja en el backend
    });

    this.loadCategorias();

    this.route.paramMap.pipe(
      tap(() => this.isLoading.set(true)),
      switchMap(params => {
        const id = params.get('id');
        if (id) {
          this.isEditMode = true;
          this.vacanteId = +id;
          this.pageTitle.set('Editar Vacante');
          this.submitButtonText.set('Actualizar Vacante');
          return this.vacanteService.getVacanteById(this.vacanteId);
        }
        this.isLoading.set(false);
        return of(null);
      }),
      filter(vacante => vacante !== null),
      catchError(err => {
         console.error('Error al cargar vacante para editar:', err);
         this.errorMessage.set('No se pudo cargar la vacante para editar.');
         // this.toastr.error('No se pudo cargar la vacante.', 'Error de Carga');
         this.isLoading.set(false);
         this.router.navigate(['/empresa/vacantes']); // Redirigir si hay error cargando
         return of(null); // Para que el pipe no falle y el subscribe no se ejecute
      })
    ).subscribe(vacante => {
      if (vacante) {
        // No se puede editar una vacante CUBIERTA o CANCELADA
        if (vacante.estatus === 'CUBIERTA' || vacante.estatus === 'CANCELADA') {
            // this.toastr.warning(`La vacante "${vacante.nombre}" no se puede editar porque está ${vacante.estatus.toLowerCase()}.`, 'Edición no permitida');
            this.errorMessage.set(`Esta vacante no se puede editar (estado: ${vacante.estatus}).`);
            this.vacanteForm.disable(); // Deshabilitar todo el formulario
            this.submitButtonText.set('No editable');
        } else {
            this.vacanteForm.patchValue(vacante);
        }
      }
      this.isLoading.set(false);
    });
  }

  loadCategorias(): void {
    // Usar el servicio de categorías apropiado
    this.categorias$ = this.categoriaService.getAllCategorias().pipe(
      catchError(err => {
        console.error('Error al cargar categorías para el formulario:', err);
        this.errorMessage.set('No se pudieron cargar las categorías.');
        // this.toastr.error('No se pudieron cargar las categorías para el formulario.', 'Error');
        return of([]); // Devolver array vacío para que el select no falle
      })
    );
  }

  // Getters
  get nombre() { return this.vacanteForm.get('nombre'); }
  get descripcion() { return this.vacanteForm.get('descripcion'); }
  get salario() { return this.vacanteForm.get('salario'); }
  get destacado() { return this.vacanteForm.get('destacado'); }
  get imagen() { return this.vacanteForm.get('imagen'); }
  get detalles() { return this.vacanteForm.get('detalles'); }
  get id_categoria() { return this.vacanteForm.get('id_categoria'); }

  onSubmit(): void {
    this.errorMessage.set(null);
    if (this.vacanteForm.invalid || this.vacanteForm.disabled) {
      this.vacanteForm.markAllAsTouched();
      // this.toastr.warning('Por favor, corrija los errores o verifique el estado de la vacante.', 'Formulario Inválido');
      return;
    }

    this.isSaving.set(true);
    const vacanteData = this.vacanteForm.value as VacanteRequest;
    // Asegurarse que 'destacado' sea 0 o 1
    vacanteData.destacado = this.destacado?.value ? 1 : 0;


    if (this.isEditMode && this.vacanteId !== null) {
      this.vacanteService.updateVacante(this.vacanteId, vacanteData).subscribe({
        next: () => {
          // this.toastr.success('Vacante actualizada correctamente.', 'Actualización Exitosa');
          this.router.navigate(['/empresa/vacantes']);
        },
        error: (err) => {
          this.errorMessage.set(err.message || 'Error al actualizar la vacante.');
          // this.toastr.error(err.message || 'Error al actualizar la vacante.', 'Error');
          this.isSaving.set(false);
        }
      });
    } else {
      this.vacanteService.createVacante(vacanteData).subscribe({
        next: () => {
          // this.toastr.success('Vacante publicada correctamente.', 'Publicación Exitosa');
          this.router.navigate(['/empresa/vacantes']);
        },
        error: (err) => {
          this.errorMessage.set(err.message || 'Error al publicar la vacante.');
          // this.toastr.error(err.message || 'Error al publicar la vacante.', 'Error');
          this.isSaving.set(false);
        }
      });
    }
  }
}