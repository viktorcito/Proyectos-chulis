import { Component, OnInit, inject, signal, WritableSignal } from '@angular/core';
import { CommonModule, DatePipe, CurrencyPipe } from '@angular/common';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { VacanteClienteService, VacanteSearchParams } from '../../services/vacante-cliente.service';
import { Vacante } from '../../../../shared/models/vacante.model';
import { Categoria } from '../../../../shared/models/categoria.model';
import { Observable, of, Subject } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, switchMap, tap } from 'rxjs/operators';
// import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-vacante-search-list',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe, CurrencyPipe, ReactiveFormsModule],
  templateUrl: './vacante-search-list.component.html',
  styleUrls: ['./vacante-search-list.component.scss']
})
export class VacanteSearchListComponent implements OnInit {
  private vacanteService = inject(VacanteClienteService);
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  // private toastr = inject(ToastrService);

  public vacantes: WritableSignal<Vacante[]> = signal([]);
  public isLoading: WritableSignal<boolean> = signal(false);
  public errorCarga: WritableSignal<string | null> = signal(null);
  public noResultados: WritableSignal<boolean> = signal(false);

  public categorias$: Observable<Categoria[]> = of([]);
  public searchForm!: FormGroup;

  private searchTerms = new Subject<VacanteSearchParams>();

  ngOnInit(): void {
    this.searchForm = this.fb.group({
      q: [''], // Término de búsqueda general
      categoriaId: [null]
      // Puedes añadir más campos de filtro aquí (tipoContrato, ubicacion, etc.)
    });

    this.loadCategoriasParaFiltro();

    // Cargar filtros iniciales desde queryParams
    this.route.queryParams.pipe(take(1)).subscribe(params => {
        this.searchForm.patchValue({
            q: params['q'] || '',
            categoriaId: params['categoriaId'] ? +params['categoriaId'] : null
        });
        // Disparar búsqueda inicial con los parámetros de la URL
        this.performSearch(this.searchForm.value);
    });


    // Búsqueda reactiva a cambios en el formulario
    this.searchForm.valueChanges.pipe(
      debounceTime(500), // Esperar medio segundo después del último cambio
      distinctUntilChanged((prev, curr) => JSON.stringify(prev) === JSON.stringify(curr)), // Solo emitir si el valor cambia
      tap(filters => this.updateUrlWithFilters(filters)), // Actualizar URL con filtros
      switchMap(filters => {
        this.isLoading.set(true);
        this.noResultados.set(false);
        this.errorCarga.set(null);
        return this.vacanteService.getAllVacantesPublicas(filters).pipe(
          catchError(err => {
            this.errorCarga.set('Error al buscar vacantes.');
            // this.toastr.error('Error al buscar vacantes.', 'Error');
            this.isLoading.set(false);
            return of([]); // Devolver array vacío en caso de error para que el stream no muera
          })
        );
      })
    ).subscribe(data => {
      this.vacantes.set(data.sort((a,b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime() ));
      this.noResultados.set(data.length === 0 && !this.errorCarga());
      this.isLoading.set(false);
    });
  }

  loadCategoriasParaFiltro(): void {
    this.categorias$ = this.vacanteService.getAllCategorias().pipe(
      catchError(() => {
        // this.toastr.error('No se pudieron cargar las categorías para el filtro.', 'Error');
        return of([]);
      })
    );
  }

  performSearch(filters: VacanteSearchParams): void {
     this.updateUrlWithFilters(filters); // Actualiza la URL
     // El valueChanges del form se encargará de la búsqueda real
     // Forzar la emisión si los filtros no han cambiado pero se necesita recargar (ej. al inicio)
     this.isLoading.set(true);
     this.noResultados.set(false);
     this.errorCarga.set(null);
     this.vacanteService.getAllVacantesPublicas(filters).pipe(
        catchError(err => {
            this.errorCarga.set('Error al buscar vacantes.');
            this.isLoading.set(false);
            return of([]);
        })
     ).subscribe(data => {
        this.vacantes.set(data.sort((a,b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime() ));
        this.noResultados.set(data.length === 0 && !this.errorCarga());
        this.isLoading.set(false);
     });
  }

  updateUrlWithFilters(filters: VacanteSearchParams): void {
    const queryParams: any = {};
    if (filters.q) queryParams.q = filters.q;
    if (filters.categoriaId) queryParams.categoriaId = filters.categoriaId;
    // Añadir otros filtros a queryParams

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: queryParams,
      queryParamsHandling: 'merge', // o 'replace' si quieres que solo estos filtros se apliquen
      replaceUrl: true // Evitar añadir al historial del navegador cada cambio de filtro
    });
  }

  resetFilters(): void {
    this.searchForm.reset({ q: '', categoriaId: null });
    // La búsqueda se disparará por el valueChanges
  }
}