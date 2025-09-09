import { Categoria } from "./categoria.model";
import { Empresa } from "./empresa.model";

export type VacanteEstatus = 'CREADA' | 'CUBIERTA' | 'CANCELADA';

export interface Vacante {
  id_vacante: number;
  nombre: string; // Título del puesto
  descripcion: string; // Descripción del trabajo
  fecha: string | Date; // Fecha de publicación
  salario: number;
  estatus: VacanteEstatus;
  destacado: number; // 0 o 1 (boolean)
  imagen: string; // URL o nombre de archivo
  detalles: string; // Requisitos, etc.
  id_categoria: number;
  id_empresa: number;

  // Opcional: objetos completos si tu API los devuelve anidados
  categoria?: Categoria;
  empresa?: Empresa;
}

export interface VacanteRequest {
  nombre: string;
  descripcion: string;
  // fecha: string; // El backend debería manejar la fecha de creación
  salario: number;
  // estatus: VacanteEstatus; // El backend debería poner 'CREADA' por defecto
  destacado: number; // 0 o 1
  imagen: string; // Podría ser manejado de forma diferente si es subida de archivo
  detalles: string;
  id_categoria: number;
  // id_empresa: number; // El backend debería tomarlo del usuario autenticado (empresa)
}