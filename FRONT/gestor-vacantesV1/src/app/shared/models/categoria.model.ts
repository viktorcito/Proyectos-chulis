// src/app/shared/models/categoria.model.ts
export interface CategoriaDTO {
  idCategoria: number;
  nombre:      string;
  descripcion: string;
}

export interface CategoriaRequest {
  nombre:      string;
  descripcion: string;
}
