import { Component, OnInit, inject, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CategoriaAdminService } from '../../services/categoria-admin.service';
import { Categoria } from '../../../../shared/models/categoria.model';
// import { ToastrService } from 'ngx-toastr'; // Si usas notificaciones

@Component({
  selector: 'app-categoria-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './categoria-list.component.html',
  styleUrls: ['./categoria-list.component.scss']
})
export class CategoriaListComponent implements OnInit {
  private categoriaAdminService = inject(CategoriaAdminService);
  // private toastr = inject(ToastrService); // Si usas notificaciones

  public categorias: WritableSignal<Categoria[]> = signal([]);
  public isLoading: WritableSignal<boolean> = signal(false);
  public errorCarga: WritableSignal<string | null> = signal(null);

  ngOnInit(): void {
    this.loadCategorias();
  }

  loadCategorias(): void {
    this.isLoading.set(true);
    this.errorCarga.set(null);
    this.categoriaAdminService.getAllCategorias().subscribe({
      next: (data) => {
        this.categorias.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error al cargar categorías:', err);
        this.errorCarga.set('No se pudieron cargar las categorías. Intente más tarde.');
        // this.toastr.error('No se pudieron cargar las categorías.', 'Error de Carga');
        this.isLoading.set(false);
      }
    });
  }

  deleteCategoria(id: number): void {
    if (confirm('¿Está seguro de que desea eliminar esta categoría? Esta acción no se puede deshacer.')) {
      this.isLoading.set(true); // Podrías tener un loading específico para la fila
      this.categoriaAdminService.deleteCategoria(id).subscribe({
        next: () => {
          this.categorias.update(cats => cats.filter(cat => cat.id_categoria !== id));
          // this.toastr.success('Categoría eliminada correctamente.', 'Eliminada');
          this.isLoading.set(false);
        },
        error: (err) => {
          console.error('Error al eliminar categoría:', err);
          // this.toastr.error(err.message || 'Error al eliminar la categoría.', 'Error');
          this.isLoading.set(false);
          // Podrías verificar si el error es por FK y dar un mensaje más específico
          if (err.status === 409 || err.error?.message?.toLowerCase().includes('constraint')) {
             // this.toastr.error('No se puede eliminar la categoría porque está en uso.', 'Error de Eliminación');
             this.errorCarga.set('No se puede eliminar la categoría porque está en uso.');
          } else {
             this.errorCarga.set(err.message || 'Error al eliminar la categoría.');
          }
        }
      });
    }
  }
}