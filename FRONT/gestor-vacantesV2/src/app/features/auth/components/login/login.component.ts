import { Component, inject, OnInit, effect } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../../core/services/auth.service';
import { AuthRequest } from '../../../../core/models/auth.model';
// import { ToastrService } from 'ngx-toastr'; // Si usas notificaciones

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  private fb = inject(FormBuilder);
  public authService = inject(AuthService); // Público para usar isAuthenticated en el template si es necesario
  private router = inject(Router);
  // private toastr = inject(ToastrService); // Si usas notificaciones

  loginForm!: FormGroup;
  errorMessage: string | null = null;
  isLoading = false;

  constructor() {
    // Redirigir si ya está logueado
    effect(() => {
      if (this.authService.isAuthenticated()) {
        this.navigateToDashboard(this.authService.getUserRole());
      }
    });
  }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password_var: ['', Validators.required] // O 'password'
    });
  }

  get email() { return this.loginForm.get('email'); }
  get password_var_getter() { return this.loginForm.get('password_var'); } // O 'password'

  onSubmit(): void {
    this.errorMessage = null;
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    this.isLoading = true;
    const credentials = this.loginForm.value as AuthRequest;

    this.authService.login(credentials).subscribe({
      next: () => {
        this.isLoading = false;
        // El effect se encargará de la redirección
        // this.toastr.success('¡Bienvenido!', 'Login Exitoso');
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.message || 'Error al iniciar sesión.';
        // this.toastr.error(this.errorMessage, 'Error de Login');
      }
    });
  }

  private navigateToDashboard(role: string | null): void {
    switch (role) {
      case 'ADMON': this.router.navigate(['/admin']); break;
      case 'EMPRESA': this.router.navigate(['/empresa']); break;
      case 'CLIENTE': this.router.navigate(['/cliente']); break;
      default: this.router.navigate(['/']); break;
    }
  }
}