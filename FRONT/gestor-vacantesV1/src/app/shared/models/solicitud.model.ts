// src/app/shared/models/solicitud.model.ts
export interface SolicitudRequest {
  vacanteId:  number;
  archivo:    string;
  comentarios?: string;
  curriculum: string;
}

export interface SolicitudResponse {
  idSolicitud: number;
  fecha:       string;  // ISO date
  archivo:     string;
  comentarios?: string;
  estado:      number;  // 0 = presentada, 1 = adjudicada
  curriculum:  string;
  vacante:     { idVacante: number; nombre: string };
  usuario:     { email: string; nombre: string; apellidos: string };
}
