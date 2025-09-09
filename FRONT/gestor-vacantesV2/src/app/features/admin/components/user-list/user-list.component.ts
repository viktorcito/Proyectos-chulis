import { Component, OnInit, inject, signal, WritableSignal, computed } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UsuarioAdminService } from '../../services/usuario-admin.service';
import { UsuarioListaItem } from '../../../../shared/models/usuario.model';
import { AuthService } from '../../../../core/services/auth.service';
// import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
  private usuarioAdminService = inject(UsuarioAdminService);
  private authService = inject(AuthService);
  // private toastr = inject(ToastrService);

  public usuarios: WritableSignal<UsuarioListaItem[]> = signal([]);
  public isLoading: WritableSignal<boolean> = signal(false);
  public errorCarga: WritableSignal<string | null> = signal(null);

  // Para no poder deshabilitar al usuario admin actual
  public currentAdminEmail = computed(() => this.authService.currentUser()?.email);

  ngOnInit(): void {
    this.loadUsuarios();
  }

  loadUsuarios(): void {
    this.isLoading.set(true);
    this.errorCarga.set(null);
    this.usuarioAdminService.getAllUsuarios().subscribe({
      next: (data) => {
        this.usuarios.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.errorCarga.set('No se pudieron cargar los usuarios.');
        // this.toastr.error('No se pudieron cargar los usuarios.', 'Error de Carga');
        this.isLoading.set(false);
      }
    });
  }

  toggleUserStatus(usuario: UsuarioListaItem): void {
    if (usuario.rol === 'ADMON' && usuario.email === this.currentAdminEmail()) {
      // this.toastr.warning('No puedes deshabilitarte a ti mismo.', 'Acción no permitida');
      this.errorCarga.set('No puedes deshabilitarte a ti mismo como administrador.');
      setTimeout(() => this.errorCarga.set(null), 5000);
      return;
    }

    const nuevoEstado = usuario.enabled === 1 ? 0 : 1;
    const accion = nuevoEstado === 1 ? 'habilitar' : 'deshabilitar';

    if (confirm(`¿Está seguro de que desea ${accion} al usuario "${usuario.nombre} ${usuario.apellidos}" (${usuario.email})?`)) {
      this.isLoading.set(true); // O un loading específico para la fila
      this.usuarioAdminService.updateUsuarioEnableStatus(usuario.email, { enabled: nuevoEstado }).subscribe({
        next: (updatedUser) => {
          this.usuarios.update(users =>
            users.map(u => u.email === updatedUser.email ? updatedUser : u)
          );
          // this.toastr.success(`Usuario ${accion}do correctamente.`, 'Estado Actualizado');
          this.isLoading.set(false);
        },
        error: (err) => {
          this.errorCarga.set(`Error al ${accion} el usuario.`);
          // this.toastr.error(err.message || `Error al ${accion} el usuario.`, 'Error');
          this.isLoading.set(false);
        }
      });
    }
  }

  getRolBadgeClass(rol: string): string {
    switch (rol) {
      case 'ADMON': return 'badge bg-danger';
      case 'EMPRESA': return 'badge bg-info text-dark';
      case 'CLIENTE': return 'badge bg-secondary';
      default: return 'badge bg-light text-dark';
    }
  }
}