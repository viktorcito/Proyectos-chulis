export interface AuthRequest {
  email: string;
  password_var: string; // O 'password' si tu backend lo espera así
}

export interface AuthResponse {
  token: string;
  // Si tu backend devuelve más info al loguear:
  // email?: string;
  // rol?: string;
  // nombre?: string;
}

export interface DecodedToken {
  sub: string; // email
  roles: string[]; // o rol: string;  Ajusta según tu backend JWT
  exp: number;
  iat?: number;
  nombre?: string;
  apellidos?: string;
}

export interface User { // Modelo de usuario para el frontend
  email: string;
  nombre: string;
  apellidos: string;
  rol: 'EMPRESA' | 'ADMON' | 'CLIENTE';
  // enabled: number; // Puedes añadir más campos si los necesitas en el frontend
}

export interface RegisterClientRequest {
  nombre: string;
  apellidos: string;
  email: string;
  password_var: string; // O 'password'
}