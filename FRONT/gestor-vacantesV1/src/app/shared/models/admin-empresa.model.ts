// src/app/shared/models/admin-empresa.model.ts
export interface AdminEmpresa {
  idEmpresa:      number;
  cif:            string;
  nombreEmpresa:  string;
  direccionFiscal:string;
  pais:           string;
  usuario: {
    email:     string;
    nombre:    string;
    apellidos: string;
  };
}

export interface EmpresaRequest {
  email:           string;
  password:        string;
  nombreContacto:  string;
  apellidosContacto:string;
  cif:             string;
  nombreEmpresa:   string;
  direccion:       string;
  pais:            string;
}
