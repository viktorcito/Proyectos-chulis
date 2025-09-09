import { Injectable, inject, signal, WritableSignal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { tap, catchError, map } from 'rxjs/operators';
import { AuthRequest, AuthResponse, DecodedToken, User, RegisterClientRequest } from '../../core/models/auth.model';
import { jwtDecode } from "jwt-decode";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private API_URL = 'http://localhost:8080/api/auth'; // Reemplaza con tu URL de backend
  private tokenKey = 'authToken_gestor_vacantes_v2'; // Cambia si necesitas resetear tokens antiguos

  public currentUser: WritableSignal<User | null> = signal(null);
  public isAuthenticated: WritableSignal<boolean> = signal(false);

  constructor() {
    this.loadUserFromToken();
  }

  private loadUserFromToken(): void {
    const token = this.getToken();
    if (token && !this.isTokenExpired(token)) {
      try {
        const decodedToken: DecodedToken = jwtDecode<DecodedToken>(token);
        this.updateCurrentUserState(decodedToken);
      } catch (error) {
        this.clearSession();
      }
    } else {
      this.clearSession();
    }
  }

  private updateCurrentUserState(decodedToken: DecodedToken): void {
    let userRol: 'EMPRESA' | 'ADMON' | 'CLIENTE' = 'CLIENTE'; // Default

    if (decodedToken.roles && decodedToken.roles.length > 0) {
      const roleClaim = decodedToken.roles[0].replace('ROLE_', '').toUpperCase();
      if (['ADMON', 'EMPRESA', 'CLIENTE'].includes(roleClaim)) {
          userRol = roleClaim as 'EMPRESA' | 'ADMON' | 'CLIENTE';
      }
    } // Puedes añadir más lógica si el claim de rol tiene otro nombre en tu JWT

    const user: User = {
      email: decodedToken.sub,
      rol: userRol,
      nombre: decodedToken.nombre || decodedToken.sub.split('@')[0], // O lo que venga en el token
      apellidos: decodedToken.apellidos || '' // O lo que venga en el token
    };
    this.currentUser.set(user);
    this.isAuthenticated.set(true);
  }

  login(credentials: AuthRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/login`, credentials)
      .pipe(
        tap(response => {
          this.setToken(response.token);
          const decodedToken: DecodedToken = jwtDecode<DecodedToken>(response.token);
          this.updateCurrentUserState(decodedToken);
        }),
        catchError(this.handleError)
      );
  }

  register(userData: RegisterClientRequest): Observable<any> {
    return this.http.post<any>(`${this.API_URL}/register/cliente`, userData)
      .pipe(catchError(this.handleError));
  }

  logout(): void {
    this.clearSession();
    this.router.navigate(['/auth/login']);
  }

  private clearSession(): void {
    localStorage.removeItem(this.tokenKey);
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
  }

  private setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isTokenExpired(tokenToCheck?: string | null): boolean {
    const token = tokenToCheck || this.getToken();
    if (!token) return true;
    try {
      const decoded: DecodedToken = jwtDecode<DecodedToken>(token);
      return decoded.exp * 1000 < Date.now();
    } catch (error) {
      return true;
    }
  }

  getUserRole(): string | null {
    return this.currentUser()?.rol || null;
  }

  private handleError = (error: HttpErrorResponse) => {
    let errorMessage = 'Ocurrió un error. Inténtelo de nuevo.';
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error del cliente: ${error.error.message}`;
    } else if (error.status) {
      const serverError = error.error;
      if (serverError && typeof serverError.message === 'string') {
        errorMessage = serverError.message;
      } else if (typeof serverError === 'string') {
        errorMessage = serverError;
      } else if (error.status === 401 && !error.url?.includes('/login')) { // Evitar logout si el 401 es del login
        errorMessage = 'Credenciales incorrectas o sesión expirada.';
        this.logout(); // Forzar logout si el token es rechazado por el backend
      } else {
         errorMessage = `Error ${error.status}: ${error.message || 'Error del servidor.'}`;
      }
    }
    return throwError(() => new Error(errorMessage));
  }
}