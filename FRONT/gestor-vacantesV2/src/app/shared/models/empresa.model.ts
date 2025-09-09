import { User, RegisterClientRequest } from "../../core/models/auth.model"; // O una versión específica de UsuarioEmpresa

export interface Empresa {
  id_empresa: number;
  cif: string;
  nombre_empresa: string;
  direccion_fiscal?: string | null;
  pais?: string | null;
  email: string; // Este es el email del Usuario asociado
  // Podrías añadir aquí los datos del usuario si tu API los devuelve juntos
  usuario?: User;
}

export interface EmpresaRequest {
  cif: string;
  nombre_empresa: string;
  direccion_fiscal?: string | null;
  pais?: string | null;
  // Datos del usuario a crear para esta empresa
  // El email del usuario será el mismo que el de la empresa si el backend lo maneja así,
  // o podrías tener un campo separado para el email del contacto.
  // El backend se encargará de la contraseña y el rol 'EMPRESA'.
  usuario_nombre: string;
  usuario_apellidos: string;
  usuario_email: string; // Este email se usará para crear el Usuario
}

// Para actualizar datos de la empresa (sin crear usuario)
export interface EmpresaUpdateRequest {
  cif: string;
  nombre_empresa: string;
  direccion_fiscal?: string | null;
  pais?: string | null;
  // No se actualiza el email de la empresa (que es la FK al usuario) directamente aquí usualmente.
  // La actualización del email del usuario sería otra operación.
}