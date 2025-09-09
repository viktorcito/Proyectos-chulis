export interface Categoria {
  id_categoria: number;
  nombre: string;
  descripcion?: string | null; // Permitir null si la BBDD lo hace
}

// Para POST/PUT requests, a menudo no se envía el ID
export interface CategoriaRequest {
  nombre: string;
  descripcion?: string | null;
}