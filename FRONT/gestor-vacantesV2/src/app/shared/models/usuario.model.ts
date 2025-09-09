

export type UserRole = 'EMPRESA' | 'ADMON' | 'CLIENTE';

export interface UsuarioListaItem { // Para la lista general de usuarios
  email: string;
  nombre: string;
  apellidos: string;
  rol: UserRole;
  enabled: number; // 0 o 1
  fecha_Registro: string | Date | null;
}

export interface UsuarioEnableRequest {
  enabled: number; // 0 o 1
}

// Para el CRUD de Administradores
export interface AdminUsuario { // Similar a UsuarioListaItem pero específicamente para Admins
  email: string;
  nombre: string;
  apellidos: string;
  rol: 'ADMON'; // Rol fijo
  enabled: number;
  fecha_Registro: string | Date | null;
}

export interface AdminUsuarioCreateRequest {
  nombre: string;
  apellidos: string;
  email: string;
  password_var: string; // O 'password'
  // El rol 'ADMON' y enabled=1 se asignan en el backend
}

export interface AdminUsuarioUpdateRequest {
  nombre: string;
  apellidos: string;
  enabled: number;
  // No se cambia el email (PK) ni el rol desde este formulario
  // La contraseña se gestionaría por separado si se permite cambiarla.
}