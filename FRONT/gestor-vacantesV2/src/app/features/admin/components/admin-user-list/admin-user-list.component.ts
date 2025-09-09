import { Component, OnInit, inject, signal, WritableSignal, computed } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UsuarioAdminService } from '../../services/usuario-admin.service';
import { AdminUsuario } from '../../../../shared/models/usuario.model';
import { AuthService } from '../../../../core/services/auth.service';
// import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-admin-user-list',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe],
  templateUrl: './admin-user-list.component.html',
  styleUrls: ['./admin-user-list.component.scss']
})
export class AdminUserListComponent implements OnInit {
  private usuarioAdminService = inject(UsuarioAdminService);
  private authService = inject(AuthService);
  // private toastr = inject(ToastrService);

  public admins: WritableSignal<AdminUsuario[]> = signal([]);
  public isLoading: WritableSignal<boolean> = signal(false);
  public errorCarga: WritableSignal<string | null> = signal(null);

  public currentAdminEmail = computed(() => this.authService.currentUser()?.email);

  ngOnInit(): void {
    this.loadAdmins();
  }

  loadAdmins(): void {
    this.isLoading.set(true);
    this.errorCarga.set(null);
    this.usuarioAdminService.getAllAdmins().subscribe({
      next: (data) => {
        this.admins.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorCarga.set('No se pudieron cargar los administradores.');
        // this.toastr.error('No se pudieron cargar los administradores.', 'Error de Carga');
        this.isLoading.set(false);
      }
    });
  }

  deleteAdmin(admin: AdminUsuario): void {
    if (admin.email === this.currentAdminEmail()) {
      // this.toastr.error('No puedes eliminarte a ti mismo.', 'Acción no permitida');
      this.errorCarga.set('No puedes eliminarte a ti mismo como administrador.');
      setTimeout(() => this.errorCarga.set(null), 5000);
      return;
    }
    // Podrías añadir una lógica para no eliminar el único admin si solo queda uno
    if (this.admins().length <= 1) {
        // this.toastr.warning('No se puede eliminar el único administrador del sistema.', 'Advertencia');
        this.errorCarga.set('No se puede eliminar el único administrador del sistema.');
        setTimeout(() => this.errorCarga.set(null), 5000);
        return;
    }


    if (confirm(`¿Está seguro de que desea eliminar al administrador "${admin.nombre} ${admin.apellidos}" (${admin.email})? Esta acción no se puede deshacer.`)) {
      this.isLoading.set(true);
      this.usuarioAdminService.deleteAdmin(admin.email).subscribe({
        next: () => {
          this.admins.update(ads => ads.filter(a => a.email !== admin.email));
          // this.toastr.success('Administrador eliminado correctamente.', 'Eliminado');
          this.isLoading.set(false);
        },
        error: (err) => {
          this.errorCarga.set(err.message || 'Error al eliminar el administrador.');
          // this.toastr.error(err.message || 'Error al eliminar el administrador.', 'Error');
          this.isLoading.set(false);
        }
      });
    }
  }
}