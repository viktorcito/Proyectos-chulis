import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService, User } from '../../../../core/services/auth.service';
import { EmpresaProfileService } from '../../services/empresa-profile.service';
import { Empresa } from '../../../../shared/models/empresa.model';

@Component({
  selector: 'app-company-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './company-dashboard.component.html',
  // styleUrls: ['./company-dashboard.component.scss'] // Puedes usar estilos del admin-dashboard si son similares
})
export class CompanyDashboardComponent implements OnInit {
  authService = inject(AuthService);
  empresaProfileService = inject(EmpresaProfileService);

  currentUser = this.authService.currentUser;
  empresa = signal<Empresa | null>(null);
  isLoading = signal(true);

  ngOnInit(): void {
    this.empresaProfileService.getEmpresaProfile().subscribe({
      next: (data) => {
        this.empresa.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }
}