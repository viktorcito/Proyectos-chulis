// src/app/shared/models/vacante.model.ts
export interface CategoriaSummary {
  idCategoria: number;
  nombre:      string;
  descripcion: string;
}

export interface EmpresaSummary {
  idEmpresa:        number;
  cif:              string;
  nombreEmpresa:    string;
  direccionFiscal:  string;
  pais:             string;
  contactoEmail?:   string;
  contactoNombre?:  string;
  contactoApellidos?: string;
}

export interface Vacante {
  idVacante: number;
  nombre:    string;
  descripcion:string;
  fecha:     string;  // ISO date
  salario:   number;
  estatus:   string;
  destacado: boolean;
  imagen:    string;
  detalles:  string;
  categoria: CategoriaSummary;
  empresa:   EmpresaSummary;
}

export interface VacanteRequest {
  nombre:      string;
  descripcion: string;
  fecha:       string;   // "YYYY-MM-DD"
  destacado:   boolean;
  salario:     number;
  empresaId:   number;   // por ahora seguimos enviándolo
  categoriaId: number;
  imagen:      string;
  detalles:    string;
}
