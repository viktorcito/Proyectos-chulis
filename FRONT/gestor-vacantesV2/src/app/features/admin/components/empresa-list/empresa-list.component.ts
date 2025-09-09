import { Component, OnInit, inject, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EmpresaAdminService } from '../../services/empresa-admin.service';
import { Empresa } from '../../../../shared/models/empresa.model';
// import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-empresa-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './empresa-list.component.html',
  styleUrls: ['./empresa-list.component.scss']
})
export class EmpresaListComponent implements OnInit {
  private empresaAdminService = inject(EmpresaAdminService);
  // private toastr = inject(ToastrService);

  public empresas: WritableSignal<Empresa[]> = signal([]);
  public isLoading: WritableSignal<boolean> = signal(false);
  public errorCarga: WritableSignal<string | null> = signal(null);

  ngOnInit(): void {
    this.loadEmpresas();
  }

  loadEmpresas(): void {
    this.isLoading.set(true);
    this.errorCarga.set(null);
    this.empresaAdminService.getAllEmpresas().subscribe({
      next: (data) => {
        this.empresas.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error al cargar empresas:', err);
        this.errorCarga.set('No se pudieron cargar las empresas. Intente más tarde.');
        // this.toastr.error('No se pudieron cargar las empresas.', 'Error de Carga');
        this.isLoading.set(false);
      }
    });
  }

  deleteEmpresa(empresa: Empresa): void {
    if (confirm(`¿Está seguro de que desea eliminar la empresa "${empresa.nombre_empresa}" (CIF: ${empresa.cif})? Esta acción no se puede deshacer y podría afectar al usuario asociado y sus vacantes.`)) {
      this.isLoading.set(true); // Podrías tener un loading específico para la fila
      this.empresaAdminService.deleteEmpresa(empresa.id_empresa).subscribe({
        next: () => {
          this.empresas.update(emps => emps.filter(e => e.id_empresa !== empresa.id_empresa));
          // this.toastr.success(`Empresa "${empresa.nombre_empresa}" eliminada correctamente.`, 'Eliminada');
          this.isLoading.set(false);
        },
        error: (err) => {
          console.error('Error al eliminar empresa:', err);
          this.errorCarga.set(err.message || `Error al eliminar la empresa "${empresa.nombre_empresa}".`);
          // this.toastr.error(err.message || `Error al eliminar la empresa "${empresa.nombre_empresa}".`, 'Error');
          this.isLoading.set(false);
          // Podrías verificar si el error es por FK y dar un mensaje más específico
          if (err.status === 409 || err.error?.message?.toLowerCase().includes('constraint')) {
             this.errorCarga.set('No se puede eliminar la empresa porque tiene vacantes u otras dependencias.');
             // this.toastr.error('No se puede eliminar la empresa porque tiene vacantes u otras dependencias.', 'Error de Eliminación');
          }
        }
      });
    }
  }
}