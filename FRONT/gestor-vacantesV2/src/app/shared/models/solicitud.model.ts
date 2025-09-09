import { Vacante } from "./vacante.model";
import { User } from "../../core/models/auth.model";

export type SolicitudEstado = 0 | 1; // 0: presentada, 1: adjudicada

export interface Solicitud {
  id_solicitud: number;
  fecha: string | Date;
  archivo: string; // Nombre/ruta del CV
  comentarios?: string | null;
  estado: SolicitudEstado;
  // curriculum: string | null; // Parece redundante si archivo es el CV. Eliminar si no se usa.
  id_vacante: number;
  email: string; // Email del Usuario que postula

  // Opcional: objetos completos
  vacante?: Vacante;
  usuario?: User; // Datos del solicitante
}

export interface SolicitudRequest {
  // fecha: string; // El backend debería manejarla
  archivo: string; // Nombre del archivo subido
  comentarios?: string | null;
  id_vacante: number;
  // email: string; // El backend debería tomarlo del usuario autenticado (cliente)
}