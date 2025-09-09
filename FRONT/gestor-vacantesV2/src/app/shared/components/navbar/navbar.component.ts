import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService, User } from '../../../core/services/auth.service'; // Asegúrate que User esté exportado

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  public authService = inject(AuthService);

  // Usamos signals para reactividad en el template
  isAuthenticated = this.authService.isAuthenticated;
  currentUser = this.authService.currentUser;

  // Roles computados para mostrar/ocultar enlaces
  isAdmon = computed(() => this.currentUser()?.rol === 'ADMON');
  isEmpresa = computed(() => this.currentUser()?.rol === 'EMPRESA');
  isCliente = computed(() => this.currentUser()?.rol === 'CLIENTE');

  logout(): void {
    this.authService.logout();
  }
}